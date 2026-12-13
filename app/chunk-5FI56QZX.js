import{B as nc,F as ic,H as No,P as Bf,c as mn,f as Nf,g as Ff,t as Oh,u as Bh,v as zh,w as Uo,x as Tr,y as ec,z as Of}from"./chunk-T6QSSYOX.js";import{c as Wn}from"./chunk-6XVGRQBA.js";import{a as Y0}from"./chunk-BOOT7CG4.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bd=0,Au=1,Sd=2;var Ru=1,pl=2,Zi=3,Yn=0,Qe=1,Le=2,us=0,Zs=1,Cu=2,Pu=3,Iu=4,Td=5,Es=100,wd=101,Ed=102,Ad=103,Rd=104,Cd=200,Pd=201,Id=202,Dd=203,Oc=204,Bc=205,Ld=206,Ud=207,Nd=208,Fd=209,Od=210,Bd=211,zd=212,kd=213,Vd=214,ml=0,gl=1,xl=2,js=3,_l=4,yl=5,vl=6,Ml=7,bl=0,Gd=1,Hd=2,fs=0,Wd=1,Xd=2,qd=3,Yd=4,Zd=5,jd=6,Jd=7;var Du=300,ar=301,cr=302,Sl=303,Tl=304,Ra=306,As=1e3,ws=1001,zc=1002,Dn=1003,$d=1004;var Ca=1005;var un=1006,wl=1007;var ji=1008;var Fn=1009,Lu=1010,Uu=1011,so=1012,El=1013,Ji=1014,Pi=1015,ds=1016,Al=1017,Rl=1018,ro=1020,Nu=35902,Fu=35899,Ou=1021,Bu=1022,di=1023,Wr=1026,oo=1027,Cl=1028,Pl=1029,zu=1030,Il=1031;var Dl=1033,Pa=33776,Ia=33777,Da=33778,La=33779,Ll=35840,Ul=35841,Nl=35842,Fl=35843,Ol=36196,Bl=37492,zl=37496,kl=37808,Vl=37809,Gl=37810,Hl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,jl=37817,Jl=37818,$l=37819,Kl=37820,Ql=37821,th=36492,eh=36494,nh=36495,ih=36283,sh=36284,rh=36285,oh=36286;var $o=2300,kc=2301,Fc=2302,mu=2400,gu=2401,xu=2402;var Kd=3200,Qd=3201;var ah=0,tp=1,Ii="",je="srgb",Js="srgb-linear",Ko="linear",Re="srgb";var Ys=7680;var _u=519,ep=512,np=513,ip=514,ku=515,sp=516,rp=517,op=518,ap=519,Vc=35044,yn=35048;var Vu="300 es",Ei=2e3,Qo=2001;var Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=1234567,Gr=Math.PI/180,Xr=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Gu(i,t){return(i%t+t)%t}function Z0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function j0(i,t,e){return i!==t?(e-i)/(t-i):0}function Zo(i,t,e){return(1-e)*i+e*t}function J0(i,t,e,n){return Zo(i,t,1-Math.exp(-e*n))}function $0(i,t=1){return t-Math.abs(Gu(i,t*2)-t)}function K0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function em(i,t){return i+Math.random()*(t-i)}function nm(i){return i*(.5-Math.random())}function im(i){i!==void 0&&(zf=i);let t=zf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sm(i){return i*Gr}function rm(i){return i*Xr}function om(i){return(i&i-1)===0&&i!==0}function am(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ue={DEG2RAD:Gr,RAD2DEG:Xr,generateUUID:ki,clamp:he,euclideanModulo:Gu,mapLinear:Z0,inverseLerp:j0,lerp:Zo,damp:J0,pingpong:$0,smoothstep:K0,smootherstep:Q0,randInt:tm,randFloat:em,randFloatSpread:nm,seededRandom:im,degToRad:sm,radToDeg:rm,isPowerOfTwo:om,ceilPowerOfTwo:am,floorPowerOfTwo:cm,setQuaternionFromProperEuler:lm,normalize:Ee,denormalize:wi},yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),S=Math.atan2(w,p*b);g=Math.sin(g*S)/w,a=Math.sin(a*S)/w}let _=a*b;if(c=c*g+f*_,l=l*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kh.copy(this).projectOnVector(t),this.sub(kh)}reflect(t){return this.sub(kh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kh=new B,kf=new Ln,ce=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],v=s[4],_=s[7],w=s[2],S=s[5],T=s[8];return r[0]=o*x+a*b+c*w,r[3]=o*g+a*v+c*S,r[6]=o*p+a*_+c*T,r[1]=l*x+h*b+u*w,r[4]=l*g+h*v+u*S,r[7]=l*p+h*_+u*T,r[2]=f*x+d*b+m*w,r[5]=f*g+d*v+m*S,r[8]=f*p+d*_+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vh.makeScale(t,e)),this}rotate(t){return this.premultiply(Vh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vh=new ce;function Hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cp(){let i=ta("canvas");return i.style.display="block",i}var Vf={};function qr(i){i in Vf||(Vf[i]=!0,console.warn(i))}function lp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gf=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hm(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:Ko,toXYZ:Gf,fromXYZ:Hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Gf,fromXYZ:Hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var ye=hm();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,Gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wr===void 0&&(wr=ta("canvas")),wr.width=t.width,wr.height=t.height;let s=wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=wr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cs(e[n]/255)*255):e[n]=cs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},um=0,Yr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fm=0,Hh=new B,En=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ws,s=ws,r=un,o=ji,a=di,c=Fn,l=i.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=ki(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Du;En.DEFAULT_ANISOTROPY=1;var Ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(d+1)/2,w=(p+1)/2,S=(h+f)/4,T=(u+x)/4,C=(m+g)/4;return v>_&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=T/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=C/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends Vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new En(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ea=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sc.copy(n.boundingBox)),sc.applyMatrix4(t.matrixWorld),this.union(sc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fo),rc.subVectors(this.max,Fo),Er.subVectors(t.a,Fo),Ar.subVectors(t.b,Fo),Rr.subVectors(t.c,Fo),ys.subVectors(Ar,Er),vs.subVectors(Rr,Ar),Hs.subVectors(Er,Rr);let e=[0,-ys.z,ys.y,0,-vs.z,vs.y,0,-Hs.z,Hs.y,ys.z,0,-ys.x,vs.z,0,-vs.x,Hs.z,0,-Hs.x,-ys.y,ys.x,0,-vs.y,vs.x,0,-Hs.y,Hs.x,0];return!Wh(e,Er,Ar,Rr,rc)||(e=[1,0,0,0,1,0,0,0,1],!Wh(e,Er,Ar,Rr,rc))?!1:(oc.crossVectors(ys,vs),e=[oc.x,oc.y,oc.z],Wh(e,Er,Ar,Rr,rc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new B,new B,new B,new B,new B,new B,new B,new B],bi=new B,sc=new ui,Er=new B,Ar=new B,Rr=new B,ys=new B,vs=new B,Hs=new B,Fo=new B,rc=new B,oc=new B,Ws=new B;function Wh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),c=t.dot(Ws),l=e.dot(Ws),h=n.dot(Ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var dm=new ui,Oo=new B,Xh=new B,Gi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oo.subVectors(t,this.center);let e=Oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oo.copy(t.center).add(Xh)),this.expandByPoint(Oo.copy(t.center).sub(Xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ss=new B,qh=new B,ac=new B,Ms=new B,Yh=new B,cc=new B,Zh=new B,ls=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qh.copy(t).add(e).multiplyScalar(.5),ac.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(qh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ac),a=Ms.dot(this.direction),c=-Ms.dot(ac),l=Ms.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qh).addScaledVector(ac,f),d}intersectSphere(t,e){ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,s,r){Yh.subVectors(e,t),cc.subVectors(n,t),Zh.crossVectors(Yh,cc);let o=this.direction.dot(Zh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,t);let c=a*this.direction.dot(cc.crossVectors(Ms,cc));if(c<0)return null;let l=a*this.direction.dot(Yh.cross(Ms));if(l<0||c+l>o)return null;let h=-a*Ms.dot(Zh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pm,t,mm)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),bs.crossVectors(n,Xn),bs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),bs.crossVectors(n,Xn)),bs.normalize(),lc.crossVectors(Xn,bs),s[0]=bs.x,s[4]=lc.x,s[8]=Xn.x,s[1]=bs.y,s[5]=lc.y,s[9]=Xn.y,s[2]=bs.z,s[6]=lc.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],v=n[7],_=n[11],w=n[15],S=s[0],T=s[4],C=s[8],y=s[12],M=s[1],A=s[5],P=s[9],O=s[13],E=s[2],z=s[6],X=s[10],V=s[14],k=s[3],Z=s[7],J=s[11],F=s[15];return r[0]=o*S+a*M+c*E+l*k,r[4]=o*T+a*A+c*z+l*Z,r[8]=o*C+a*P+c*X+l*J,r[12]=o*y+a*O+c*V+l*F,r[1]=h*S+u*M+f*E+d*k,r[5]=h*T+u*A+f*z+d*Z,r[9]=h*C+u*P+f*X+d*J,r[13]=h*y+u*O+f*V+d*F,r[2]=m*S+x*M+g*E+p*k,r[6]=m*T+x*A+g*z+p*Z,r[10]=m*C+x*P+g*X+p*J,r[14]=m*y+x*O+g*V+p*F,r[3]=b*S+v*M+_*E+w*k,r[7]=b*T+v*A+_*z+w*Z,r[11]=b*C+v*P+_*X+w*J,r[15]=b*y+v*O+_*V+w*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],b=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,v=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,_=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,w=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,S=e*b+n*v+s*_+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=b*T,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*T,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,t[4]=v*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*T,t[8]=_*T,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*T,t[12]=w*T,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,b=c*l,v=c*h,_=c*u,w=n.x,S=n.y,T=n.z;return s[0]=(1-(x+p))*w,s[1]=(d+_)*w,s[2]=(m-v)*w,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+p))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(m+v)*T,s[9]=(g-b)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),a=Cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Si.copy(this);let l=1/r,h=1/o,u=1/a;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,e.setFromRotationMatrix(Si),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ei,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Ei)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ei,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Ei)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new B,Si=new ge,pm=new B(0,0,0),mm=new B(1,1,1),bs=new B,lc=new B,Xn=new B,Wf=new ge,Xf=new Ln,fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gm=0,qf=new B,Pr=new Ln,rs=new ge,hc=new B,Bo=new B,xm=new B,_m=new Ln,Yf=new B(1,0,0),Zf=new B(0,1,0),jf=new B(0,0,1),Jf={type:"added"},ym={type:"removed"},Ir={type:"childadded",child:null},jh={type:"childremoved",child:null},Fe=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new fi,n=new Ln,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ce}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(Yf,t)}rotateY(t){return this.rotateOnAxis(Zf,t)}rotateZ(t){return this.rotateOnAxis(jf,t)}translateOnAxis(t,e){return qf.copy(t).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yf,t)}translateY(t){return this.translateOnAxis(Zf,t)}translateZ(t){return this.translateOnAxis(jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hc.copy(t):hc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Bo,hc,this.up):rs.lookAt(hc,Bo,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(rs),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jf),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ym),jh.child=t,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jf),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,t,xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,_m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new B(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new B,os=new B,Jh=new B,as=new B,Dr=new B,Lr=new B,$f=new B,$h=new B,Kh=new B,Qh=new B,tu=new Ae,eu=new Ae,nu=new Ae,zi=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ti.subVectors(s,e),os.subVectors(n,e),Jh.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(os),c=Ti.dot(Jh),l=os.dot(os),h=os.dot(Jh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,as.x),c.addScaledVector(o,as.y),c.addScaledVector(a,as.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,n),nu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tu,r.x),o.addScaledVector(eu,r.y),o.addScaledVector(nu,r.z),o}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),os.subVectors(t,e),Ti.cross(os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ti.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Dr.subVectors(s,n),Lr.subVectors(r,n),$h.subVectors(t,n);let c=Dr.dot($h),l=Lr.dot($h);if(c<=0&&l<=0)return e.copy(n);Kh.subVectors(t,s);let h=Dr.dot(Kh),u=Lr.dot(Kh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Dr,o);Qh.subVectors(t,r);let d=Dr.dot(Qh),m=Lr.dot(Qh);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Lr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return $f.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector($f,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Dr,o).addScaledVector(Lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},uc={h:0,s:0,l:0};function iu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Gu(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=iu(o,r,t+1/3),this.g=iu(o,r,t),this.b=iu(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=hp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ye.workingToColorSpace(xn.copy(this),t),Math.round(he(xn.r*255,0,255))*65536+Math.round(he(xn.g*255,0,255))*256+Math.round(he(xn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=je){ye.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(uc);let n=Zo(Ss.h,uc.h,e),s=Zo(Ss.s,uc.s,e),r=Zo(Ss.l,uc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new qt;qt.NAMES=hp;var vm=0,Zn=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Zs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oc&&(n.blendSrc=this.blendSrc),this.blendDst!==Bc&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fe=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new B,fc=new yt,Mm=0,pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fc.fromBufferAttribute(this,e),fc.applyMatrix3(t),this.setXY(e,fc.x,fc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vc&&(t.usage=this.usage),t}};var na=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ia=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},bm=0,ai=new ge,su=new Fe,Ur=new B,qn=new ui,zo=new ui,an=new B,ne=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?ia:na)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return su.lookAt(t),su.updateMatrix(),this.applyMatrix4(su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(qn.min,zo.min),qn.expandByPoint(an),an.addVectors(qn.max,zo.max),qn.expandByPoint(an)):(qn.expandByPoint(zo.min),qn.expandByPoint(zo.max))}qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)an.fromBufferAttribute(a,l),c&&(Ur.fromBufferAttribute(t,l),an.add(Ur)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new B,c[C]=new B;let l=new B,h=new B,u=new B,f=new yt,d=new yt,m=new yt,x=new B,g=new B;function p(C,y,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,y),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[C].add(x),a[y].add(x),a[M].add(x),c[C].add(g),c[y].add(g),c[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,y=b.length;C<y;++C){let M=b[C],A=M.start,P=M.count;for(let O=A,E=A+P;O<E;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new B,_=new B,w=new B,S=new B;function T(C){w.fromBufferAttribute(s,C),S.copy(w);let y=a[C];v.copy(y),v.sub(w.multiplyScalar(w.dot(y))).normalize(),_.crossVectors(S,y);let A=_.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,A)}for(let C=0,y=b.length;C<y;++C){let M=b[C],A=M.start,P=M.count;for(let O=A,E=A+P;O<E;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new pe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kf=new ge,Xs=new ls,dc=new Gi,Qf=new B,pc=new B,mc=new B,gc=new B,ru=new B,xc=new B,td=new B,_c=new B,oe=class extends Fe{constructor(t=new ne,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ru.fromBufferAttribute(u,t),o?xc.addScaledVector(ru,h):xc.addScaledVector(ru.sub(e),h))}e.add(xc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(dc.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(dc,Qf)===null||Xs.origin.distanceToSquared(Qf)>(t.far-t.near)**2))&&(Kf.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(Kf),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,w=v;_<w;_+=3){let S=a.getX(_),T=a.getX(_+1),C=a.getX(_+2);s=yc(this,p,t,n,l,h,u,S,T,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=yc(this,o,t,n,l,h,u,b,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,w=v;_<w;_+=3){let S=_,T=_+1,C=_+2;s=yc(this,p,t,n,l,h,u,S,T,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=g,v=g+1,_=g+2;s=yc(this,o,t,n,l,h,u,b,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Sm(i,t,e,n,s,r,o,a){let c;if(t.side===Qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Yn,a),c===null)return null;_c.copy(a),_c.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_c);return l<e.near||l>e.far?null:{distance:l,point:_c.clone(),object:i}}function yc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,pc),i.getVertexPosition(c,mc),i.getVertexPosition(l,gc);let h=Sm(i,t,e,n,pc,mc,gc,td);if(h){let u=new B;zi.getBarycoord(td,pc,mc,gc,u),s&&(h.uv=zi.getInterpolatedAttribute(s,a,c,l,u,new yt)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,c,l,u,new yt)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new B,materialIndex:0};zi.getNormal(pc,mc,gc,f.normal),h.face=f,h.barycoord=u}return h}var Un=class i extends ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function m(x,g,p,b,v,_,w,S,T,C,y){let M=_/T,A=w/C,P=_/2,O=w/2,E=S/2,z=T+1,X=C+1,V=0,k=0,Z=new B;for(let J=0;J<X;J++){let F=J*A-O;for(let Y=0;Y<z;Y++){let rt=Y*M-P;Z[x]=rt*b,Z[g]=F*v,Z[p]=E,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[p]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Y/T),u.push(1-J/C),V+=1}}for(let J=0;J<C;J++)for(let F=0;F<T;F++){let Y=f+F+z*J,rt=f+F+z*(J+1),it=f+(F+1)+z*(J+1),ut=f+(F+1)+z*J;c.push(Y,rt,ut),c.push(rt,it,ut),k+=6}a.addGroup(d,k,y),d+=k,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function Tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var up={clone:lr,merge:vn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sa=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new B,ed=new yt,nd=new yt,hn=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,ed,nd),e.subVectors(nd,ed)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Nr=-90,Fr=1,jr=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Nr,Fr,t,e);s.layers=this.layers,this.add(s);let r=new hn(Nr,Fr,t,e);r.layers=this.layers,this.add(r);let o=new hn(Nr,Fr,t,e);o.layers=this.layers,this.add(o);let a=new hn(Nr,Fr,t,e);a.layers=this.layers,this.add(a);let c=new hn(Nr,Fr,t,e);c.layers=this.layers,this.add(c);let l=new hn(Nr,Fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ra=class extends En{constructor(t=[],e=ar,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jr=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:us});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=un),new jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},li=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},oa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hi=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new B,aa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rs=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Or,ko=new B,Br=new B,zr=new B,kr=new yt,Vo=new yt,fp=new ge,vc=new B,Go=new B,Mc=new B,id=new yt,ou=new yt,sd=new yt,$s=class extends Fe{constructor(t=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xc(e,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new aa(n,3,0,!1)),Or.setAttribute("uv",new aa(n,2,3,!1))}this.geometry=Or,this.material=t,this.center=new yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;bc(vc.set(-.5,-.5,0),zr,o,Br,s,r),bc(Go.set(.5,-.5,0),zr,o,Br,s,r),bc(Mc.set(.5,.5,0),zr,o,Br,s,r),id.set(0,0),ou.set(1,0),sd.set(1,1);let a=t.ray.intersectTriangle(vc,Go,Mc,!1,ko);if(a===null&&(bc(Go.set(-.5,.5,0),zr,o,Br,s,r),ou.set(0,1),a=t.ray.intersectTriangle(vc,Mc,Go,!1,ko),a===null))return;let c=t.ray.origin.distanceTo(ko);c<t.near||c>t.far||e.push({distance:c,point:ko.clone(),uv:zi.getInterpolation(ko,vc,Go,Mc,id,ou,sd,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function bc(i,t,e,n,s,r){kr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vo.x=r*kr.x-s*kr.y,Vo.y=s*kr.x+r*kr.y):Vo.copy(kr),i.copy(t),i.x+=Vo.x,i.y+=Vo.y,i.applyMatrix4(fp)}var Wi=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Dn,h=Dn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vr=new ge,rd=new ge,Sc=[],od=new ui,Rm=new ge,Ho=new oe,Wo=new Gi,jn=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vr),od.copy(t.boundingBox).applyMatrix4(Vr),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vr),Wo.copy(t.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),t.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),rd.multiplyMatrices(n,Vr),Ho.matrixWorld=rd,Ho.raycast(t,Sc);for(let o=0,a=Sc.length;o<a;o++){let c=Sc[o];c.instanceId=r,c.object=this,e.push(c)}Sc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,Cl,Pi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},au=new B,Cm=new B,Pm=new ce,ci=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=au.subVectors(n,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(au),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pm.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qs=new Gi,Im=new yt(.5,.5),Tc=new B,Kr=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],v=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,d-h,p-m,w-b).normalize(),s[1].setComponents(l+o,d+h,p+m,w+b).normalize(),s[2].setComponents(l+a,d+u,p+x,w+v).normalize(),s[3].setComponents(l-a,d-u,p-x,w-v).normalize(),n)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,d-f,p-g,w-_).normalize();else if(s[4].setComponents(l-c,d-f,p-g,w-_).normalize(),e===Ei)s[5].setComponents(l+c,d+f,p+g,w+_).normalize();else if(e===Qo)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=Im.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Tc.x=s.normal.x>0?t.max.x:t.min.x,Tc.y=s.normal.y>0?t.max.y:t.min.y,Tc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _n=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},qc=new B,Yc=new B,ad=new ge,Xo=new ls,wc=new Gi,cu=new B,cd=new B,Zc=class extends Fe{constructor(t=new ne,e=new _n){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)qc.fromBufferAttribute(e,s-1),Yc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=qc.distanceTo(Yc);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,t.ray.intersectsSphere(wc)===!1)return;ad.copy(s).invert(),Xo.copy(t.ray).applyMatrix4(ad);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),b=h.getX(x+1),v=Ec(this,t,Xo,c,p,b,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Ec(this,t,Xo,c,x,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Ec(this,t,Xo,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Ec(this,t,Xo,c,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ec(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(qc.fromBufferAttribute(a,s),Yc.fromBufferAttribute(a,r),e.distanceSqToSegment(qc,Yc,cu,cd)>n)return;cu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(cu);if(!(l<t.near||l>t.far))return{distance:l,point:cd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ld=new B,hd=new B,Nn=class extends Zc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ld.fromBufferAttribute(e,s),hd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ld.distanceTo(hd);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qr=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ud=new ge,yu=new ls,Ac=new Gi,Rc=new B,Qs=class extends Fe{constructor(t=new ne,e=new Qr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(s),Ac.radius+=r,t.ray.intersectsSphere(Ac)===!1)return;ud.copy(s).invert(),yu.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Rc.fromBufferAttribute(u,g),fd(Rc,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Rc.fromBufferAttribute(u,m),fd(Rc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fd(i,t,e,n,s,r,o){let a=yu.distanceSqToPoint(i);if(a<e){let c=new B;yu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ca=class extends En{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},tr=class extends En{constructor(t,e,n=Ji,s,r,o,a=Dn,c=Dn,l,h=Wr,u=1){if(h!==Wr&&h!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},la=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var hs=class i extends ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,h=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fn=class i extends ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function b(){let _=new B,w=new B,S=0,T=(e-t)/n;for(let C=0;C<=r;C++){let y=[],M=C/r,A=M*(e-t)+t;for(let P=0;P<=s;P++){let O=P/s,E=O*c+a,z=Math.sin(E),X=Math.cos(E);w.x=A*z,w.y=-M*n+g,w.z=A*X,u.push(w.x,w.y,w.z),_.set(z,T,X).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-M),y.push(m++)}x.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){let M=x[y][C],A=x[y+1][C],P=x[y+1][C+1],O=x[y][C+1];(t>0||y!==0)&&(h.push(M,A,O),S+=3),(e>0||y!==r-1)&&(h.push(A,P,O),S+=3)}l.addGroup(p,S,0),p+=S}function v(_){let w=m,S=new yt,T=new B,C=0,y=_===!0?t:e,M=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let A=m;for(let P=0;P<=s;P++){let E=P/s*c+a,z=Math.cos(E),X=Math.sin(E);T.x=y*X,T.y=g*M,T.z=y*z,u.push(T.x,T.y,T.z),f.push(0,M,0),S.x=z*.5+.5,S.y=X*.5*M+.5,d.push(S.x,S.y),m++}for(let P=0;P<s;P++){let O=w+P,E=A+P;_===!0?h.push(E,E+1,O):h.push(E+1,E,O),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},er=class i extends fn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jc=class i extends ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new B,_=new B,w=new B;for(let S=0;S<e.length;S+=3)d(e[S+0],v),d(e[S+1],_),d(e[S+2],w),c(v,_,w,b)}function c(b,v,_,w){let S=w+1,T=[];for(let C=0;C<=S;C++){T[C]=[];let y=b.clone().lerp(_,C/S),M=v.clone().lerp(_,C/S),A=S-C;for(let P=0;P<=A;P++)P===0&&C===S?T[C][P]=y:T[C][P]=y.clone().lerp(M,P/A)}for(let C=0;C<S;C++)for(let y=0;y<2*(S-C)-1;y++){let M=Math.floor(y/2);y%2===0?(f(T[C][M+1]),f(T[C+1][M]),f(T[C][M])):(f(T[C][M+1]),f(T[C+1][M+1]),f(T[C+1][M]))}}function l(b){let v=new B;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(b),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let b=new B;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let _=g(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;o.push(_,1-w)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let v=o[b+0],_=o[b+2],w=o[b+4],S=Math.max(v,_,w),T=Math.min(v,_,w);S>.9&&T<.1&&(v<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,v){let _=b*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let b=new B,v=new B,_=new B,w=new B,S=new yt,T=new yt,C=new yt;for(let y=0,M=0;y<r.length;y+=9,M+=6){b.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),S.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),w.copy(b).add(v).add(_).divideScalar(3);let A=g(w);x(S,M+0,b,A),x(T,M+2,v,A),x(C,M+4,_,A)}}function x(b,v,_,w){w<0&&b.x===1&&(o[v]=b.x-1),_.x===0&&_.z===0&&(o[v]=w/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Cc=new B,Pc=new B,lu=new B,Ic=new zi,ha=class extends ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Gr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=Ic;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Ic.getNormal(lu),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let v=(b+1)%3,_=u[b],w=u[v],S=Ic[h[b]],T=Ic[h[v]],C=`${_}_${w}`,y=`${w}_${_}`;y in f&&f[y]?(lu.dot(f[y].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(T.x,T.y,T.z)),f[y]=null):C in f||(f[C]={index0:l[b],index1:l[v],normal:lu.clone()})}}for(let m in f)if(f[m]){let{index0:x,index1:g}=f[m];Cc.fromBufferAttribute(a,x),Pc.fromBufferAttribute(a,g),d.push(Cc.x,Cc.y,Cc.z),d.push(Pc.x,Pc.y,Pc.z)}this.setAttribute("position",new re(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new yt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new ge;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},to=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jc=class extends to{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Dc=new B,hu=new Xu,uu=new Xu,fu=new Xu,Xi=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Dc.subVectors(s[0],s[1]).add(s[0]),l=Dc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Dc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),hu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),uu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),fu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),uu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),fu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(hu.calc(c),uu.calc(c),fu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Dm(i,t){let e=1-i;return e*e*t}function Lm(i,t){return 2*(1-i)*i*t}function Um(i,t){return i*i*t}function jo(i,t,e,n){return Dm(i,t)+Lm(i,e)+Um(i,n)}function Nm(i,t){let e=1-i;return e*e*e*t}function Fm(i,t){let e=1-i;return 3*e*e*i*t}function Om(i,t){return 3*(1-i)*i*i*t}function Bm(i,t){return i*i*i*t}function Jo(i,t,e,n,s){return Nm(i,t)+Fm(i,e)+Om(i,n)+Bm(i,s)}var ua=class extends Jn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(t,s.x,r.x,o.x,a.x),Jo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$c=class extends Jn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(t,s.x,r.x,o.x,a.x),Jo(t,s.y,r.y,o.y,a.y),Jo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends Jn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends Jn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Jn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jo(t,s.x,r.x,o.x),jo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Jn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jo(t,s.x,r.x,o.x),jo(t,s.y,r.y,o.y),jo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(dd(a,c.x,l.x,h.x,u.x),dd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Xi,CubicBezierCurve:ua,CubicBezierCurve3:$c,EllipseCurve:to,LineCurve:fa,LineCurve3:Kc,QuadraticBezierCurve:da,QuadraticBezierCurve3:pa,SplineCurve:ma}),tl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qc[s.type]().fromJSON(s))}return this}},nr=class extends tl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new da(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ua(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new to(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cs=class extends nr{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new nr().fromJSON(s))}return this}};function zm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Wm(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ga(r,o,e,a,c,l,0),o}function dp(i,t,e,n,s){let r;if(s===e1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=pd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=pd(o/n|0,i[o],i[o+1],r);return r&&eo(r,r.next)&&(_a(r),r=r.next),r}function ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(eo(e,e.next)||Ve(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ga(i,t,e,n,s,r,o){if(!i)return;!o&&r&&jm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Vm(i,n,s,r):km(i)){t.push(c.i,i.i,l.i),_a(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Gm(ir(i),t),ga(i,t,e,n,s,r,2)):o===2&&Hm(i,t,e,n,s,r):ga(ir(i),t,e,n,s,r,1);break}}}function km(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Yo(s,a,r,c,o,l,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=vu(d,m,t,e,n),b=vu(x,g,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Yo(a,h,c,u,l,f,v.x,v.y)&&Ve(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Yo(a,h,c,u,l,f,_.x,_.y)&&Ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Yo(a,h,c,u,l,f,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Yo(a,h,c,u,l,f,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Gm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!eo(n,s)&&mp(n,e,e.next,s)&&xa(n,s)&&xa(s,n)&&(t.push(n.i,e.i,s.i),_a(e),_a(e.next),e=i=s),e=e.next}while(e!==i);return ir(e)}function Hm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Km(o,a)){let c=gp(o,a);o=ir(o,o.next),c=ir(c,c.next),ga(o,t,e,n,s,r,0),ga(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=dp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push($m(l))}s.sort(Xm);for(let r=0;r<s.length;r++)e=qm(s[r],e);return e}function Xm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qm(i,t){let e=Ym(i,t);if(!e)return t;let n=gp(e,i);return ir(n,n.next),ir(e,e.next)}function Ym(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(eo(i,e))return e;do{if(eo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&pp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);xa(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Zm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Zm(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function jm(i,t,e,n){let s=i;do s.z===0&&(s.z=vu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jm(s)}function Jm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $m(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Yo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&pp(i,t,e,n,s,r,o,a)}function Km(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qm(i,t)&&(xa(i,t)&&xa(t,i)&&t1(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||eo(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function eo(i,t){return i.x===t.x&&i.y===t.y}function mp(i,t,e,n){let s=Uc(Ve(i,t,e)),r=Uc(Ve(i,t,n)),o=Uc(Ve(e,n,i)),a=Uc(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Lc(i,e,t)||r===0&&Lc(i,n,t)||o===0&&Lc(e,i,n)||a===0&&Lc(e,t,n))}function Lc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Uc(i){return i>0?1:i<0?-1:0}function Qm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xa(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function t1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gp(i,t){let e=Mu(i.i,i.x,i.y),n=Mu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pd(i,t,e,n){let s=Mu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bu=class{static triangulate(t,e,n=2){return zm(t,e,n)}},Ai=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];md(t),gd(n,t);let o=t.length;e.forEach(md);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,gd(n,e[c]);let a=bu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function md(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var sr=class i extends ne{constructor(t=new Cs([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:n1,v,_=!1,w,S,T,C;p&&(v=p.getSpacedPoints(h),_=!0,f=!1,w=p.computeFrenetFrames(h,!1),S=new B,T=new B,C=new B),f||(g=0,d=0,m=0,x=0);let y=a.extractPoints(l),M=y.shape,A=y.holes;if(!Ai.isClockWise(M)){M=M.reverse();for(let et=0,Q=A.length;et<Q;et++){let $=A[et];Ai.isClockWise($)&&(A[et]=$.reverse())}}function O(et){let $=10000000000000001e-36,K=et[0];for(let gt=1;gt<=et.length;gt++){let ft=gt%et.length,bt=et[ft],mt=bt.x-K.x,lt=bt.y-K.y,L=mt*mt+lt*lt,R=Math.max(Math.abs(bt.x),Math.abs(bt.y),Math.abs(K.x),Math.abs(K.y)),nt=$*R*R;if(L<=nt){et.splice(ft,1),gt--;continue}K=bt}}O(M),A.forEach(O);let E=A.length,z=M;for(let et=0;et<E;et++){let Q=A[et];M=M.concat(Q)}function X(et,Q,$){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(Q,$)}let V=M.length;function k(et,Q,$){let K,gt,ft,bt=et.x-Q.x,mt=et.y-Q.y,lt=$.x-et.x,L=$.y-et.y,R=bt*bt+mt*mt,nt=bt*L-mt*lt;if(Math.abs(nt)>Number.EPSILON){let ht=Math.sqrt(R),_t=Math.sqrt(lt*lt+L*L),ct=Q.x-mt/ht,Ot=Q.y+bt/ht,St=$.x-L/_t,zt=$.y+lt/_t,Lt=((St-ct)*L-(zt-Ot)*lt)/(bt*L-mt*lt);K=ct+bt*Lt-et.x,gt=Ot+mt*Lt-et.y;let Tt=K*K+gt*gt;if(Tt<=2)return new yt(K,gt);ft=Math.sqrt(Tt/2)}else{let ht=!1;bt>Number.EPSILON?lt>Number.EPSILON&&(ht=!0):bt<-Number.EPSILON?lt<-Number.EPSILON&&(ht=!0):Math.sign(mt)===Math.sign(L)&&(ht=!0),ht?(K=-mt,gt=bt,ft=Math.sqrt(R)):(K=bt,gt=mt,ft=Math.sqrt(R/2))}return new yt(K/ft,gt/ft)}let Z=[];for(let et=0,Q=z.length,$=Q-1,K=et+1;et<Q;et++,$++,K++)$===Q&&($=0),K===Q&&(K=0),Z[et]=k(z[et],z[$],z[K]);let J=[],F,Y=Z.concat();for(let et=0,Q=E;et<Q;et++){let $=A[et];F=[];for(let K=0,gt=$.length,ft=gt-1,bt=K+1;K<gt;K++,ft++,bt++)ft===gt&&(ft=0),bt===gt&&(bt=0),F[K]=k($[K],$[ft],$[bt]);J.push(F),Y=Y.concat(F)}let rt;if(g===0)rt=Ai.triangulateShape(z,A);else{let et=[],Q=[];for(let $=0;$<g;$++){let K=$/g,gt=d*Math.cos(K*Math.PI/2),ft=m*Math.sin(K*Math.PI/2)+x;for(let bt=0,mt=z.length;bt<mt;bt++){let lt=X(z[bt],Z[bt],ft);N(lt.x,lt.y,-gt),K===0&&et.push(lt)}for(let bt=0,mt=E;bt<mt;bt++){let lt=A[bt];F=J[bt];let L=[];for(let R=0,nt=lt.length;R<nt;R++){let ht=X(lt[R],F[R],ft);N(ht.x,ht.y,-gt),K===0&&L.push(ht)}K===0&&Q.push(L)}}rt=Ai.triangulateShape(et,Q)}let it=rt.length,ut=m+x;for(let et=0;et<V;et++){let Q=f?X(M[et],Y[et],ut):M[et];_?(T.copy(w.normals[0]).multiplyScalar(Q.x),S.copy(w.binormals[0]).multiplyScalar(Q.y),C.copy(v[0]).add(T).add(S),N(C.x,C.y,C.z)):N(Q.x,Q.y,0)}for(let et=1;et<=h;et++)for(let Q=0;Q<V;Q++){let $=f?X(M[Q],Y[Q],ut):M[Q];_?(T.copy(w.normals[et]).multiplyScalar($.x),S.copy(w.binormals[et]).multiplyScalar($.y),C.copy(v[et]).add(T).add(S),N(C.x,C.y,C.z)):N($.x,$.y,u/h*et)}for(let et=g-1;et>=0;et--){let Q=et/g,$=d*Math.cos(Q*Math.PI/2),K=m*Math.sin(Q*Math.PI/2)+x;for(let gt=0,ft=z.length;gt<ft;gt++){let bt=X(z[gt],Z[gt],K);N(bt.x,bt.y,u+$)}for(let gt=0,ft=A.length;gt<ft;gt++){let bt=A[gt];F=J[gt];for(let mt=0,lt=bt.length;mt<lt;mt++){let L=X(bt[mt],F[mt],K);_?N(L.x,L.y+v[h-1].y,v[h-1].x+$):N(L.x,L.y,u+$)}}}W(),q();function W(){let et=s.length/3;if(f){let Q=0,$=V*Q;for(let K=0;K<it;K++){let gt=rt[K];I(gt[2]+$,gt[1]+$,gt[0]+$)}Q=h+g*2,$=V*Q;for(let K=0;K<it;K++){let gt=rt[K];I(gt[0]+$,gt[1]+$,gt[2]+$)}}else{for(let Q=0;Q<it;Q++){let $=rt[Q];I($[2],$[1],$[0])}for(let Q=0;Q<it;Q++){let $=rt[Q];I($[0]+V*h,$[1]+V*h,$[2]+V*h)}}n.addGroup(et,s.length/3-et,0)}function q(){let et=s.length/3,Q=0;H(z,Q),Q+=z.length;for(let $=0,K=A.length;$<K;$++){let gt=A[$];H(gt,Q),Q+=gt.length}n.addGroup(et,s.length/3-et,1)}function H(et,Q){let $=et.length;for(;--$>=0;){let K=$,gt=$-1;gt<0&&(gt=et.length-1);for(let ft=0,bt=h+g*2;ft<bt;ft++){let mt=V*ft,lt=V*(ft+1),L=Q+K+mt,R=Q+gt+mt,nt=Q+gt+lt,ht=Q+K+lt;G(L,R,nt,ht)}}}function N(et,Q,$){c.push(et),c.push(Q),c.push($)}function I(et,Q,$){j(et),j(Q),j($);let K=s.length/3,gt=b.generateTopUV(n,s,K-3,K-2,K-1);D(gt[0]),D(gt[1]),D(gt[2])}function G(et,Q,$,K){j(et),j(Q),j(K),j(Q),j($),j(K);let gt=s.length/3,ft=b.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);D(ft[0]),D(ft[1]),D(ft[3]),D(ft[1]),D(ft[2]),D(ft[3])}function j(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function D(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return i1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qc[s.type]().fromJSON(s)),new i(n,t.options)}},n1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new yt(r,o),new yt(a,c),new yt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new yt(o,1-c),new yt(l,1-u),new yt(f,1-m),new yt(x,1-p)]:[new yt(a,1-c),new yt(h,1-u),new yt(d,1-m),new yt(g,1-p)]}};function i1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ya=class i extends jc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$n=class i extends ne{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new B,f=new yt,d=new B,m=new B,x=new B,g=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let b=0;b<=e;b++){let v=n+b*h*s,_=Math.sin(v),w=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*w,o.push(u.x,u.y,u.z),f.x=b/e,f.y=S/(t.length-1),a.push(f.x,f.y);let T=c[3*S+0]*_,C=c[3*S+1],y=c[3*S+0]*w;l.push(T,C,y)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){let _=v+b*t.length,w=_,S=_+t.length,T=_+t.length+1,C=_+1;r.push(w,S,C),r.push(T,C,S)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Te=class i extends ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*f-o;for(let v=0;v<l;v++){let _=v*u-r;m.push(_,-b,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let v=b+l*p,_=b+l*(p+1),w=b+1+l*(p+1),S=b+1+l*p;d.push(v,_,S),d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},no=class i extends ne{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new B,m=new yt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let b=p+g,v=b,_=b+n+1,w=b+n+2,S=b+1;a.push(v,_,S),a.push(_,w,S)}}this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ge=class i extends ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,f=new B,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],v=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let S=w/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+_,1-v),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let v=h[p][b+1],_=h[p][b],w=h[p+1][b],S=h[p+1][b+1];(p!==0||o>0)&&d.push(v,_,S),(p!==n-1||c<Math.PI)&&d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var va=class i extends ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qi=class i extends ne{constructor(t=new pa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new yt,h=new B,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),b(),p()}function g(v){h=t.getPointAt(v/e,h);let _=o.normals[v],w=o.binormals[v];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,C=Math.sin(T),y=-Math.cos(T);c.x=y*_.x+C*w.x,c.y=y*_.y+C*w.y,c.z=y*_.z+C*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let w=(s+1)*(v-1)+(_-1),S=(s+1)*v+(_-1),T=(s+1)*v+_,C=(s+1)*(v-1)+_;m.push(w,S,C),m.push(S,T,C)}}function b(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Qc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ma=class extends Zn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var We=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ri=class extends We{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ba=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},el=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var Sa=class extends _n{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Nc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function s1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},il=class extends rr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gu:r=t,a=2*e-n;break;case xu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gu:o=t,c=2*n-e;break;case xu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+b*o[l+w]+v*o[c+w]+_*o[u+w];return r}},sl=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},rl=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nc(e,this.TimeBufferType),this.values=Nc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nc(t.times,Array),values:Nc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case kc:e=this.InterpolantFactoryMethodLinear;break;case Fc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&s1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=kc;var Ps=class extends Kn{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=$o;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="color";var al=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="number";var cl=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ta=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Kn{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=$o;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xp=new hl,ul=class{constructor(t){this.manager=t!==void 0?t:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},or=class extends io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},du=new ge,xd=new B,_d=new B,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(du,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(du)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yd=new ge,qo=new B,pu=new B,Su=class extends fl{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qo.setFromMatrixPosition(t.matrixWorld),n.position.copy(qo),pu.copy(n.position),pu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(pu),n.updateMatrixWorld(),s.makeTranslation(-qo.x,-qo.y,-qo.z),yd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yd,n.coordinateSystem,n.reversedDepth)}},wa=class extends io{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ci=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tu=class extends fl{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Tu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var dl=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var qu="\\[\\]\\.:\\/",r1=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",o1="[^"+qu.replace("\\.","")+"]",a1=/((?:WC+[\/:])*)/.source.replace("WC",Yu),c1=/(WCOD+)?/.source.replace("WCOD",o1),l1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),h1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),u1=new RegExp("^"+a1+c1+l1+h1+"$"),f1=["material","materials","bones","map"],wu=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r1,"")}static parseTrackName(t){let e=u1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=wu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _v=new Float32Array(1);var vd=new ge,Ea=class{constructor(t,e,n=0,s=1/0){this.ray=new ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,n=[]){return Eu(t,this,n,e),n.sort(Md),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Eu(t[s],this,n,e);return n.sort(Md),n}};function Md(i,t){return i.distance-t.distance}function Eu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Eu(r[o],t,e,!0)}}var Ds=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=he(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(he(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Aa=class extends Vi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Zu(i,t,e,n){let s=d1(n);switch(e){case Ou:return i*t;case Cl:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case zu:return i*t*2/s.components*s.byteLength;case Il:return i*t*2/s.components*s.byteLength;case Bu:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Fl:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case th:case eh:case nh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ih:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rh:case oh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d1(i){switch(i){case Fn:case Lu:return{byteLength:1,components:1};case so:case Uu:case ds:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case Ji:case El:case Pi:return{byteLength:4,components:1};case Nu:case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function m1(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var g1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x1=`#ifdef USE_ALPHAHASH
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
#endif`,_1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b1=`#ifdef USE_AOMAP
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
#endif`,S1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T1=`#ifdef USE_BATCHING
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
#endif`,w1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C1=`#ifdef USE_IRIDESCENCE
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
#endif`,P1=`#ifdef USE_BUMPMAP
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z1=`#define PI 3.141592653589793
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
} // validated`,k1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V1=`vec3 transformedNormal = objectNormal;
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
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_FOG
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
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
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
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
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tx=`float getShadowMask() {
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
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Dx=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Nx=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define PHONG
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
}`,zx=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Gx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:g1,alphahash_pars_fragment:x1,alphamap_fragment:_1,alphamap_pars_fragment:y1,alphatest_fragment:v1,alphatest_pars_fragment:M1,aomap_fragment:b1,aomap_pars_fragment:S1,batching_pars_vertex:T1,batching_vertex:w1,begin_vertex:E1,beginnormal_vertex:A1,bsdfs:R1,iridescence_fragment:C1,bumpmap_pars_fragment:P1,clipping_planes_fragment:I1,clipping_planes_pars_fragment:D1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:U1,color_fragment:N1,color_pars_fragment:F1,color_pars_vertex:O1,color_vertex:B1,common:z1,cube_uv_reflection_fragment:k1,defaultnormal_vertex:V1,displacementmap_pars_vertex:G1,displacementmap_vertex:H1,emissivemap_fragment:W1,emissivemap_pars_fragment:X1,colorspace_fragment:q1,colorspace_pars_fragment:Y1,envmap_fragment:Z1,envmap_common_pars_fragment:j1,envmap_pars_fragment:J1,envmap_pars_vertex:$1,envmap_physical_pars_fragment:cg,envmap_vertex:K1,fog_vertex:Q1,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:fg,lights_physical_fragment:dg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:Mg,map_fragment:bg,map_pars_fragment:Sg,map_particle_fragment:Tg,map_particle_pars_fragment:wg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Dg,normal_fragment_begin:Lg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Gg,opaque_fragment:Hg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:Zg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Kg,shadowmap_vertex:Qg,shadowmask_pars_fragment:tx,skinbase_vertex:ex,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ox,tonemapping_fragment:ax,tonemapping_pars_fragment:cx,transmission_fragment:lx,transmission_pars_fragment:hx,uv_pars_fragment:ux,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:_x,cube_vert:yx,cube_frag:vx,depth_vert:Mx,depth_frag:bx,distanceRGBA_vert:Sx,distanceRGBA_frag:Tx,equirect_vert:wx,equirect_frag:Ex,linedashed_vert:Ax,linedashed_frag:Rx,meshbasic_vert:Cx,meshbasic_frag:Px,meshlambert_vert:Ix,meshlambert_frag:Dx,meshmatcap_vert:Lx,meshmatcap_frag:Ux,meshnormal_vert:Nx,meshnormal_frag:Fx,meshphong_vert:Ox,meshphong_frag:Bx,meshphysical_vert:zx,meshphysical_frag:kx,meshtoon_vert:Vx,meshtoon_frag:Gx,points_vert:Hx,points_frag:Wx,shadow_vert:Xx,shadow_frag:qx,sprite_vert:Yx,sprite_frag:Zx},Nt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},$i={basic:{uniforms:vn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:vn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new qt(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:vn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:vn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:vn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new qt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:vn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:vn([Nt.points,Nt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:vn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:vn([Nt.common,Nt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:vn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:vn([Nt.sprite,Nt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:vn([Nt.common,Nt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:vn([Nt.lights,Nt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};$i.physical={uniforms:vn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var ch={r:0,b:0,g:0},hr=new fi,jx=new ge;function Jx(i,t,e,n,s,r,o){let a=new qt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,w=m(v);w===null?p(a,c):w&&w.isColor&&(p(w,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,_){let w=m(_);w&&(w.isCubeTexture||w.mapping===Ra)?(h===void 0&&(h=new oe(new Un(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:lr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hr.copy(_.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(hr)),h.material.toneMapped=ye.getTransfer(w.colorSpace)!==Re,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new oe(new Te(2,2),new Ke({name:"BackgroundMaterial",uniforms:lr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ye.getTransfer(w.colorSpace)!==Re,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(ch,Wu(i)),n.buffers.color.setClear(ch.r,ch.g,ch.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:b}}function $x(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,A,P,O,E){let z=!1,X=u(O,P,A);r!==X&&(r=X,l(r.object)),z=d(M,O,P,E),z&&m(M,O,P,E),E!==null&&t.update(E,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(M,A,P,O),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,A,P){let O=P.wireframe===!0,E=n[M.id];E===void 0&&(E={},n[M.id]=E);let z=E[A.id];z===void 0&&(z={},E[A.id]=z);let X=z[O];return X===void 0&&(X=f(c()),z[O]=X),X}function f(M){let A=[],P=[],O=[];for(let E=0;E<e;E++)A[E]=0,P[E]=0,O[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:O,object:M,attributes:{},index:null}}function d(M,A,P,O){let E=r.attributes,z=A.attributes,X=0,V=P.getAttributes();for(let k in V)if(V[k].location>=0){let J=E[k],F=z[k];if(F===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),J===void 0||J.attribute!==F||F&&J.data!==F.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function m(M,A,P,O){let E={},z=A.attributes,X=0,V=P.getAttributes();for(let k in V)if(V[k].location>=0){let J=z[k];J===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let F={};F.attribute=J,J&&J.data&&(F.data=J.data),E[k]=F,X++}r.attributes=E,r.attributesNum=X,r.index=O}function x(){let M=r.newAttributes;for(let A=0,P=M.length;A<P;A++)M[A]=0}function g(M){p(M,0)}function p(M,A){let P=r.newAttributes,O=r.enabledAttributes,E=r.attributeDivisors;P[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),E[M]!==A&&(i.vertexAttribDivisor(M,A),E[M]=A)}function b(){let M=r.newAttributes,A=r.enabledAttributes;for(let P=0,O=A.length;P<O;P++)A[P]!==M[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function v(M,A,P,O,E,z,X){X===!0?i.vertexAttribIPointer(M,A,P,E,z):i.vertexAttribPointer(M,A,P,O,E,z)}function _(M,A,P,O){x();let E=O.attributes,z=P.getAttributes(),X=A.defaultAttributeValues;for(let V in z){let k=z[V];if(k.location>=0){let Z=E[V];if(Z===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let J=Z.normalized,F=Z.itemSize,Y=t.get(Z);if(Y===void 0)continue;let rt=Y.buffer,it=Y.type,ut=Y.bytesPerElement,W=it===i.INT||it===i.UNSIGNED_INT||Z.gpuType===El;if(Z.isInterleavedBufferAttribute){let q=Z.data,H=q.stride,N=Z.offset;if(q.isInstancedInterleavedBuffer){for(let I=0;I<k.locationSize;I++)p(k.location+I,q.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let I=0;I<k.locationSize;I++)g(k.location+I);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let I=0;I<k.locationSize;I++)v(k.location+I,F/k.locationSize,it,J,H*ut,(N+F/k.locationSize*I)*ut,W)}else{if(Z.isInstancedBufferAttribute){for(let q=0;q<k.locationSize;q++)p(k.location+q,Z.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let q=0;q<k.locationSize;q++)g(k.location+q);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let q=0;q<k.locationSize;q++)v(k.location+q,F/k.locationSize,it,J,F*ut,F/k.locationSize*q*ut,W)}}else if(X!==void 0){let J=X[V];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(k.location,J);break;case 3:i.vertexAttrib3fv(k.location,J);break;case 4:i.vertexAttrib4fv(k.location,J);break;default:i.vertexAttrib1fv(k.location,J)}}}}b()}function w(){C();for(let M in n){let A=n[M];for(let P in A){let O=A[P];for(let E in O)h(O[E].object),delete O[E];delete A[P]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let P in A){let O=A[P];for(let E in O)h(O[E].object),delete O[E];delete A[P]}delete n[M.id]}function T(M){for(let A in n){let P=n[A];if(P[M.id]===void 0)continue;let O=P[M.id];for(let E in O)h(O[E].object),delete O[E];delete P[M.id]}}function C(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Kx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==di&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Pi&&!C)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:S}}function t_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ci,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,v=b*4,_=p.clippingState||null;c.value=_,_=h(m,f,v,d);for(let w=0;w!==v;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function e_(i){let t=new WeakMap;function e(o,a){return a===Sl?o.mapping=ar:a===Tl&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sl||a===Tl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var co=4,_p=[.125,.215,.35,.446,.526,.582],dr=20,ju=new Ci,yp=new qt,Ju=null,$u=0,Ku=0,Qu=!1,fr=(1+Math.sqrt(5))/2,ao=1/fr,vp=[new B(-fr,ao,0),new B(fr,ao,0),new B(-ao,0,fr),new B(ao,0,fr),new B(0,fr,-ao),new B(0,fr,ao),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],n_=new B,Ns=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=n_}=r;Ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ju,$u,Ku),this._renderer.xr.enabled=Qu,t.scissorTest=!1,lh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:ds,format:di,colorSpace:Js,depthBuffer:!1},s=Mp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i_(r)),this._blurMaterial=s_(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,ju)}_sceneToCubeUV(t,e,n,s,r){let c=new hn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(yp),u.toneMapping=fs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new fe({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new oe(new Un,x),p=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,p=!0):(x.color.copy(yp),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;lh(s,_*w,v>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ar||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;lh(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ju)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vp[(s-r-1)%vp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new oe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*dr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):dr;g>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${dr}`);let p=[],b=0;for(let T=0;T<dr;++T){let C=T/x,y=Math.exp(-C*C/2);p.push(y),T===0?b+=y:T<g&&(b+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let _=this._sizeLods[s],w=3*_*(s>v-co?s-v+co:0),S=4*(this._cubeSize-_);lh(e,w,S,3*_,2*_),c.setRenderTarget(e),c.render(u,ju)}};function i_(i){let t=[],e=[],n=[],s=i,r=i-co+1+_p.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-co?c=_p[o-i+co-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),v=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,C=S>2?0:-1,y=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];b.set(y,x*m*S),v.set(f,g*m*S);let M=[S,S,S,S,S,S];_.set(M,p*m*S)}let w=new ne;w.setAttribute("position",new pe(b,x)),w.setAttribute("uv",new pe(v,g)),w.setAttribute("faceIndex",new pe(_,p)),t.push(w),s>co&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mp(i,t,e){let n=new hi(i,t,e);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lh(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function s_(i,t,e){let n=new Float32Array(dr),s=new B(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hf(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function bp(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Sp(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function hf(){return`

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
	`}function r_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sl||c===Tl,h=c===ar||c===cr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ns(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ns(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function o_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a_(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let v=0,_=b.length;v<_;v+=3){let w=b[v+0],S=b[v+1],T=b[v+2];f.push(w,S,S,T,T,w)}}else if(m!==void 0){let b=m.array;x=m.version;for(let v=0,_=b.length/3-1;v<_;v+=3){let w=v+0,S=v+1,T=v+2;f.push(w,S,S,T,T,w)}}else return;let g=new(Hu(f)?ia:na)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function c_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function l_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h_(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*w*4*u),T=new ea(S,_,w,u);T.type=Pi,T.needsUpdate=!0;let C=v*4;for(let M=0;M<u;M++){let A=g[M],P=p[M],O=b[M],E=_*w*4*M;for(let z=0;z<A.count;z++){let X=z*C;d===!0&&(s.fromBufferAttribute(A,z),S[E+X+0]=s.x,S[E+X+1]=s.y,S[E+X+2]=s.z,S[E+X+3]=0),m===!0&&(s.fromBufferAttribute(P,z),S[E+X+4]=s.x,S[E+X+5]=s.y,S[E+X+6]=s.z,S[E+X+7]=0),x===!0&&(s.fromBufferAttribute(O,z),S[E+X+8]=s.x,S[E+X+9]=s.y,S[E+X+10]=s.z,S[E+X+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new yt(_,w)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function u_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Gp=new En,Tp=new tr(1,1),Hp=new ea,Wp=new Wc,Xp=new ra,wp=[],Ep=[],Ap=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fh(i,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function f_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function g_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Cp.set(n),i.uniformMatrix2fv(this.addr,!1,Cp),en(e,n)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Rp.set(n),i.uniformMatrix3fv(this.addr,!1,Rp),en(e,n)}}function __(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Ap.set(n),i.uniformMatrix4fv(this.addr,!1,Ap),en(e,n)}}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function S_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tp.compareFunction=ku,r=Tp):r=Gp,e.setTexture2D(t||r,s)}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wp,s)}function C_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xp,s)}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hp,s)}function I_(i){switch(i){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return y_;case 35667:case 35671:return v_;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return T_;case 36295:return w_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}function D_(i,t){i.uniform1fv(this.addr,t)}function L_(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function U_(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function N_(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function F_(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O_(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B_(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z_(i,t){i.uniform1iv(this.addr,t)}function k_(i,t){i.uniform2iv(this.addr,t)}function V_(i,t){i.uniform3iv(this.addr,t)}function G_(i,t){i.uniform4iv(this.addr,t)}function H_(i,t){i.uniform1uiv(this.addr,t)}function W_(i,t){i.uniform2uiv(this.addr,t)}function X_(i,t){i.uniform3uiv(this.addr,t)}function q_(i,t){i.uniform4uiv(this.addr,t)}function Y_(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gp,r[o])}function Z_(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wp,r[o])}function j_(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xp,r[o])}function J_(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hp,r[o])}function $_(i){switch(i){case 5126:return D_;case 35664:return L_;case 35665:return U_;case 35666:return N_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return k_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return H_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return J_}}var ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}},nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$_(e.type)}},sf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;function Pp(i,t){i.seq.push(t),i.map[t.id]=t}function K_(i,t,e){let n=i.name,s=n.length;for(tf.lastIndex=0;;){let r=tf.exec(n),o=tf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pp(e,l===void 0?new ef(a,i,t):new nf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new sf(a),Pp(e,u)),e=u}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);K_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ip(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Q_=37297,t2=0;function e2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Dp=new ce;function n2(i){ye._getMatrix(Dp,ye.workingColorSpace,i);let t=`mat3( ${Dp.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Ko:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+e2(i.getShaderSource(t),a)}else return r}function i2(i,t){let e=n2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function s2(i,t){let e;switch(t){case Wd:e="Linear";break;case Xd:e="Reinhard";break;case qd:e="Cineon";break;case Yd:e="ACESFilmic";break;case jd:e="AgX";break;case Jd:e="Neutral";break;case Zd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hh=new B;function r2(){ye.getLuminanceCoefficients(hh);let i=hh.x.toFixed(4),t=hh.y.toFixed(4),e=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function a2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ua(i){return i!==""}function Up(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l2=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(i){return i.replace(l2,u2)}var h2=new Map;function u2(i,t){let e=de[t];if(e===void 0){let n=h2.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rf(e)}var f2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(i){return i.replace(f2,d2)}function d2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function p2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zi&&(t="SHADOWMAP_TYPE_VSM"),t}function m2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case cr:t="ENVMAP_TYPE_CUBE";break;case Ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function g2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:t="ENVMAP_MODE_REFRACTION";break}return t}function x2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bl:t="ENVMAP_BLENDING_MULTIPLY";break;case Gd:t="ENVMAP_BLENDING_MIX";break;case Hd:t="ENVMAP_BLENDING_ADD";break}return t}function _2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function y2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=p2(e),l=m2(e),h=g2(e),u=x2(e),f=_2(e),d=o2(e),m=a2(r),x=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ua).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ua).join(`
`),p.length>0&&(p+=`
`)):(g=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),p=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?de.tonemapping_pars_fragment:"",e.toneMapping!==fs?s2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,i2("linearToOutputTexel",e.outputColorSpace),r2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),o=rf(o),o=Up(o,e),o=Np(o,e),a=rf(a),a=Up(a,e),a=Np(a,e),o=Fp(o),a=Fp(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+g+o,_=b+p+a,w=Ip(s,s.VERTEX_SHADER,v),S=Ip(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(w)||"",E=s.getShaderInfoLog(S)||"",z=P.trim(),X=O.trim(),V=E.trim(),k=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,S);else{let J=Lp(s,w,"vertex"),F=Lp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+J+`
`+F)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(X===""||V==="")&&(Z=!1);Z&&(A.diagnostics={runnable:k,programLog:z,vertexShader:{log:X,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(w),s.deleteShader(S),C=new lo(s,x),y=c2(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Q_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var v2=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new af(t),e.set(t,n)),n}},af=class{constructor(t){this.id=v2++,this.code=t,this.usedTimes=0}};function M2(i,t,e,n,s,r,o){let a=new Zr,c=new of,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,A,P,O){let E=P.fog,z=O.geometry,X=y.isMeshStandardMaterial?P.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),k=V&&V.mapping===Ra?V.image.height:null,Z=m[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,F=J!==void 0?J.length:0,Y=0;z.morphAttributes.position!==void 0&&(Y=1),z.morphAttributes.normal!==void 0&&(Y=2),z.morphAttributes.color!==void 0&&(Y=3);let rt,it,ut,W;if(Z){let Ct=$i[Z];rt=Ct.vertexShader,it=Ct.fragmentShader}else rt=y.vertexShader,it=y.fragmentShader,c.update(y),ut=c.getVertexShaderID(y),W=c.getFragmentShaderID(y);let q=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),N=O.isInstancedMesh===!0,I=O.isBatchedMesh===!0,G=!!y.map,j=!!y.matcap,D=!!V,et=!!y.aoMap,Q=!!y.lightMap,$=!!y.bumpMap,K=!!y.normalMap,gt=!!y.displacementMap,ft=!!y.emissiveMap,bt=!!y.metalnessMap,mt=!!y.roughnessMap,lt=y.anisotropy>0,L=y.clearcoat>0,R=y.dispersion>0,nt=y.iridescence>0,ht=y.sheen>0,_t=y.transmission>0,ct=lt&&!!y.anisotropyMap,Ot=L&&!!y.clearcoatMap,St=L&&!!y.clearcoatNormalMap,zt=L&&!!y.clearcoatRoughnessMap,Lt=nt&&!!y.iridescenceMap,Tt=nt&&!!y.iridescenceThicknessMap,Dt=ht&&!!y.sheenColorMap,Yt=ht&&!!y.sheenRoughnessMap,Wt=!!y.specularMap,Pt=!!y.specularColorMap,ee=!!y.specularIntensityMap,tt=_t&&!!y.transmissionMap,wt=_t&&!!y.thicknessMap,It=!!y.gradientMap,Gt=!!y.alphaMap,Et=y.alphaTest>0,Mt=!!y.alphaHash,dt=!!y.extensions,vt=fs;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Rt={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:rt,fragmentShader:it,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:W,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:I,batchingColor:I&&O._colorsTexture!==null,instancing:N,instancingColor:N&&O.instanceColor!==null,instancingMorph:N&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Js,alphaToCoverage:!!y.alphaToCoverage,map:G,matcap:j,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:k,aoMap:et,lightMap:Q,bumpMap:$,normalMap:K,displacementMap:f&&gt,emissiveMap:ft,normalMapObjectSpace:K&&y.normalMapType===tp,normalMapTangentSpace:K&&y.normalMapType===ah,metalnessMap:bt,roughnessMap:mt,anisotropy:lt,anisotropyMap:ct,clearcoat:L,clearcoatMap:Ot,clearcoatNormalMap:St,clearcoatRoughnessMap:zt,dispersion:R,iridescence:nt,iridescenceMap:Lt,iridescenceThicknessMap:Tt,sheen:ht,sheenColorMap:Dt,sheenRoughnessMap:Yt,specularMap:Wt,specularColorMap:Pt,specularIntensityMap:ee,transmission:_t,transmissionMap:tt,thicknessMap:wt,gradientMap:It,opaque:y.transparent===!1&&y.blending===Zs&&y.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Et,alphaHash:Mt,combine:y.combine,mapUv:G&&x(y.map.channel),aoMapUv:et&&x(y.aoMap.channel),lightMapUv:Q&&x(y.lightMap.channel),bumpMapUv:$&&x(y.bumpMap.channel),normalMapUv:K&&x(y.normalMap.channel),displacementMapUv:gt&&x(y.displacementMap.channel),emissiveMapUv:ft&&x(y.emissiveMap.channel),metalnessMapUv:bt&&x(y.metalnessMap.channel),roughnessMapUv:mt&&x(y.roughnessMap.channel),anisotropyMapUv:ct&&x(y.anisotropyMap.channel),clearcoatMapUv:Ot&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:St&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&x(y.sheenRoughnessMap.channel),specularMapUv:Wt&&x(y.specularMap.channel),specularColorMapUv:Pt&&x(y.specularColorMap.channel),specularIntensityMapUv:ee&&x(y.specularIntensityMap.channel),transmissionMapUv:tt&&x(y.transmissionMap.channel),thicknessMapUv:wt&&x(y.thicknessMap.channel),alphaMapUv:Gt&&x(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(K||lt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(G||Gt),fog:!!E,useFog:y.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:O.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Y,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:G&&y.map.isVideoTexture===!0&&ye.getTransfer(y.map.colorSpace)===Re,decodeVideoTextureEmissive:ft&&y.emissiveMap.isVideoTexture===!0&&ye.getTransfer(y.emissiveMap.colorSpace)===Re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Le,flipSided:y.side===Qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:dt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&y.extensions.multiDraw===!0||I)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(b(M,y),v(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function v(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let M=m[y.type],A;if(M){let P=$i[M];A=up.clone(P.uniforms)}else A=y.uniforms;return A}function w(y,M){let A;for(let P=0,O=h.length;P<O;P++){let E=h[P];if(E.cacheKey===M){A=E,++A.usedTimes;break}}return A===void 0&&(A=new y2(i,M,y,r),h.push(A)),A}function S(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function T(y){c.remove(y)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function b2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function S2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||S2),n.length>1&&n.sort(f||Bp),s.length>1&&s.sort(f||Bp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function T2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zp,i.set(n,[o])):s>=r.length?(o=new zp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function w2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new qt};break;case"SpotLight":e={position:new B,direction:new B,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function E2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var A2=0;function R2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C2(i){let t=new w2,e=E2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new ge,o=new ge;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,v=0,_=0,w=0,S=0,T=0;l.sort(R2);for(let y=0,M=l.length;y<M;y++){let A=l[y],P=A.color,O=A.intensity,E=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*O,u+=P.g*O,f+=P.b*O;else if(A.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(A.sh.coefficients[X],O);T++}else if(A.isDirectionalLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,k=e.get(A);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=A.shadow.matrix,b++}n.directional[d]=X,d++}else if(A.isSpotLight){let X=t.get(A);X.position.setFromMatrixPosition(A.matrixWorld),X.color.copy(P).multiplyScalar(O),X.distance=E,X.coneCos=Math.cos(A.angle),X.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),X.decay=A.decay,n.spot[x]=X;let V=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,V.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[x]=V.matrix,A.castShadow){let k=e.get(A);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=z,_++}x++}else if(A.isRectAreaLight){let X=t.get(A);X.color.copy(P).multiplyScalar(O),X.halfWidth.set(A.width*.5,0,0),X.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=X,g++}else if(A.isPointLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),X.distance=A.distance,X.decay=A.decay,A.castShadow){let V=A.shadow,k=e.get(A);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,k.shadowCameraNear=V.camera.near,k.shadowCameraFar=V.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=A.shadow.matrix,v++}n.point[m]=X,m++}else if(A.isHemisphereLight){let X=t.get(A);X.skyColor.copy(A.color).multiplyScalar(O),X.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[p]=X,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==w||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=w,C.numLightProbes=T,n.version=A2++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function kp(i){let t=new C2(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function P2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kp(i),t.set(s,[a])):r>=o.length?(a=new kp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var I2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D2=`uniform sampler2D shadow_pass;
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
}`;function L2(i,t,e){let n=new Kr,s=new yt,r=new yt,o=new Ae,a=new el({depthPacking:Qd}),c=new nl,l={},h=e.maxTextureSize,u={[Yn]:Qe,[Qe]:Yn,[Le]:Le},f=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:I2,fragmentShader:D2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ne;m.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let p=this.type;this.render=function(S,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(us),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=p!==Zi&&this.type===Zi,E=p===Zi&&this.type!==Zi;for(let z=0,X=S.length;z<X;z++){let V=S[z],k=V.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();if(s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y)),k.map===null||O===!0||E===!0){let F=this.type!==Zi?{minFilter:Dn,magFilter:Dn}:{};k.map!==null&&k.map.dispose(),k.map=new hi(s.x,s.y,F),k.map.texture.name=V.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let J=k.getViewportCount();for(let F=0;F<J;F++){let Y=k.getViewport(F);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(o),k.updateMatrices(V,F),n=k.getFrustum(),_(T,C,k.camera,V,this.type)}k.isPointLightShadow!==!0&&this.type===Zi&&b(k,C),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,M,A)};function b(S,T){let C=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,C,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,C,d,x,null)}function v(S,T,C,y){let M=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)M=A;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=M.uuid,O=T.uuid,E=l[P];E===void 0&&(E={},l[P]=E);let z=E[O];z===void 0&&(z=M.clone(),E[O]=z,T.addEventListener("dispose",w)),M=z}if(M.visible=T.visible,M.wireframe=T.wireframe,y===Zi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=i.properties.get(M);P.light=C}return M}function _(S,T,C,y,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Zi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let O=t.update(S),E=S.material;if(Array.isArray(E)){let z=O.groups;for(let X=0,V=z.length;X<V;X++){let k=z[X],Z=E[k.materialIndex];if(Z&&Z.visible){let J=v(S,Z,y,M);S.onBeforeShadow(i,S,T,C,O,J,k),i.renderBufferDirect(C,null,O,J,S,k),S.onAfterShadow(i,S,T,C,O,J,k)}}}else if(E.visible){let z=v(S,E,y,M);S.onBeforeShadow(i,S,T,C,O,z,null),i.renderBufferDirect(C,null,O,z,S,null),S.onAfterShadow(i,S,T,C,O,z,null)}}let P=S.children;for(let O=0,E=P.length;O<E;O++)_(P[O],T,C,y,M)}function w(S){S.target.removeEventListener("dispose",w);for(let C in l){let y=l[C],M=S.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var U2={[ml]:gl,[xl]:vl,[_l]:Ml,[js]:yl,[gl]:ml,[vl]:xl,[Ml]:_l,[yl]:js};function N2(i,t){function e(){let tt=!1,wt=new Ae,It=null,Gt=new Ae(0,0,0,0);return{setMask:function(Et){It!==Et&&!tt&&(i.colorMask(Et,Et,Et,Et),It=Et)},setLocked:function(Et){tt=Et},setClear:function(Et,Mt,dt,vt,Rt){Rt===!0&&(Et*=vt,Mt*=vt,dt*=vt),wt.set(Et,Mt,dt,vt),Gt.equals(wt)===!1&&(i.clearColor(Et,Mt,dt,vt),Gt.copy(wt))},reset:function(){tt=!1,It=null,Gt.set(-1,0,0,0)}}}function n(){let tt=!1,wt=!1,It=null,Gt=null,Et=null;return{setReversed:function(Mt){if(wt!==Mt){let dt=t.get("EXT_clip_control");Mt?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),wt=Mt;let vt=Et;Et=null,this.setClear(vt)}},getReversed:function(){return wt},setTest:function(Mt){Mt?q(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(Mt){It!==Mt&&!tt&&(i.depthMask(Mt),It=Mt)},setFunc:function(Mt){if(wt&&(Mt=U2[Mt]),Gt!==Mt){switch(Mt){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=Mt}},setLocked:function(Mt){tt=Mt},setClear:function(Mt){Et!==Mt&&(wt&&(Mt=1-Mt),i.clearDepth(Mt),Et=Mt)},reset:function(){tt=!1,It=null,Gt=null,Et=null,wt=!1}}}function s(){let tt=!1,wt=null,It=null,Gt=null,Et=null,Mt=null,dt=null,vt=null,Rt=null;return{setTest:function(Ct){tt||(Ct?q(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(Ct){wt!==Ct&&!tt&&(i.stencilMask(Ct),wt=Ct)},setFunc:function(Ct,Zt,jt){(It!==Ct||Gt!==Zt||Et!==jt)&&(i.stencilFunc(Ct,Zt,jt),It=Ct,Gt=Zt,Et=jt)},setOp:function(Ct,Zt,jt){(Mt!==Ct||dt!==Zt||vt!==jt)&&(i.stencilOp(Ct,Zt,jt),Mt=Ct,dt=Zt,vt=jt)},setLocked:function(Ct){tt=Ct},setClear:function(Ct){Rt!==Ct&&(i.clearStencil(Ct),Rt=Ct)},reset:function(){tt=!1,wt=null,It=null,Gt=null,Et=null,Mt=null,dt=null,vt=null,Rt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,v=null,_=null,w=null,S=null,T=new qt(0,0,0),C=0,y=!1,M=null,A=null,P=null,O=null,E=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,V=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=V>=2);let Z=null,J={},F=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),rt=new Ae().fromArray(F),it=new Ae().fromArray(Y);function ut(tt,wt,It,Gt){let Et=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(tt,Mt),i.texParameteri(tt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(tt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<It;dt++)tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(wt+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Mt}let W={};W[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(js),$(!1),K(Au),q(i.CULL_FACE),et(us);function q(tt){h[tt]!==!0&&(i.enable(tt),h[tt]=!0)}function H(tt){h[tt]!==!1&&(i.disable(tt),h[tt]=!1)}function N(tt,wt){return u[tt]!==wt?(i.bindFramebuffer(tt,wt),u[tt]=wt,tt===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=wt),tt===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function I(tt,wt){let It=d,Gt=!1;if(tt){It=f.get(wt),It===void 0&&(It=[],f.set(wt,It));let Et=tt.textures;if(It.length!==Et.length||It[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,dt=Et.length;Mt<dt;Mt++)It[Mt]=i.COLOR_ATTACHMENT0+Mt;It.length=Et.length,Gt=!0}}else It[0]!==i.BACK&&(It[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(It)}function G(tt){return m!==tt?(i.useProgram(tt),m=tt,!0):!1}let j={[Es]:i.FUNC_ADD,[wd]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};j[Ad]=i.MIN,j[Rd]=i.MAX;let D={[Cd]:i.ZERO,[Pd]:i.ONE,[Id]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Nd]:i.DST_COLOR,[Ld]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[Fd]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Vd]:i.ONE_MINUS_CONSTANT_ALPHA};function et(tt,wt,It,Gt,Et,Mt,dt,vt,Rt,Ct){if(tt===us){x===!0&&(H(i.BLEND),x=!1);return}if(x===!1&&(q(i.BLEND),x=!0),tt!==Td){if(tt!==g||Ct!==y){if((p!==Es||_!==Es)&&(i.blendEquation(i.FUNC_ADD),p=Es,_=Es),Ct)switch(tt){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.ONE,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}else switch(tt){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}b=null,v=null,w=null,S=null,T.set(0,0,0),C=0,g=tt,y=Ct}return}Et=Et||wt,Mt=Mt||It,dt=dt||Gt,(wt!==p||Et!==_)&&(i.blendEquationSeparate(j[wt],j[Et]),p=wt,_=Et),(It!==b||Gt!==v||Mt!==w||dt!==S)&&(i.blendFuncSeparate(D[It],D[Gt],D[Mt],D[dt]),b=It,v=Gt,w=Mt,S=dt),(vt.equals(T)===!1||Rt!==C)&&(i.blendColor(vt.r,vt.g,vt.b,Rt),T.copy(vt),C=Rt),g=tt,y=!1}function Q(tt,wt){tt.side===Le?H(i.CULL_FACE):q(i.CULL_FACE);let It=tt.side===Qe;wt&&(It=!It),$(It),tt.blending===Zs&&tt.transparent===!1?et(us):et(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),r.setMask(tt.colorWrite);let Gt=tt.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),ft(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(tt){M!==tt&&(tt?i.frontFace(i.CW):i.frontFace(i.CCW),M=tt)}function K(tt){tt!==bd?(q(i.CULL_FACE),tt!==A&&(tt===Au?i.cullFace(i.BACK):tt===Sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),A=tt}function gt(tt){tt!==P&&(X&&i.lineWidth(tt),P=tt)}function ft(tt,wt,It){tt?(q(i.POLYGON_OFFSET_FILL),(O!==wt||E!==It)&&(i.polygonOffset(wt,It),O=wt,E=It)):H(i.POLYGON_OFFSET_FILL)}function bt(tt){tt?q(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function mt(tt){tt===void 0&&(tt=i.TEXTURE0+z-1),Z!==tt&&(i.activeTexture(tt),Z=tt)}function lt(tt,wt,It){It===void 0&&(Z===null?It=i.TEXTURE0+z-1:It=Z);let Gt=J[It];Gt===void 0&&(Gt={type:void 0,texture:void 0},J[It]=Gt),(Gt.type!==tt||Gt.texture!==wt)&&(Z!==It&&(i.activeTexture(It),Z=It),i.bindTexture(tt,wt||W[tt]),Gt.type=tt,Gt.texture=wt)}function L(){let tt=J[Z];tt!==void 0&&tt.type!==void 0&&(i.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function ht(){try{i.texSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function _t(){try{i.texSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function St(){try{i.texStorage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function zt(){try{i.texStorage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Lt(){try{i.texImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Tt(){try{i.texImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Dt(tt){rt.equals(tt)===!1&&(i.scissor(tt.x,tt.y,tt.z,tt.w),rt.copy(tt))}function Yt(tt){it.equals(tt)===!1&&(i.viewport(tt.x,tt.y,tt.z,tt.w),it.copy(tt))}function Wt(tt,wt){let It=l.get(wt);It===void 0&&(It=new WeakMap,l.set(wt,It));let Gt=It.get(tt);Gt===void 0&&(Gt=i.getUniformBlockIndex(wt,tt.name),It.set(tt,Gt))}function Pt(tt,wt){let Gt=l.get(wt).get(tt);c.get(wt)!==Gt&&(i.uniformBlockBinding(wt,Gt,tt.__bindingPointIndex),c.set(wt,Gt))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,J={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,v=null,_=null,w=null,S=null,T=new qt(0,0,0),C=0,y=!1,M=null,A=null,P=null,O=null,E=null,rt.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:H,bindFramebuffer:N,drawBuffers:I,useProgram:G,setBlending:et,setMaterial:Q,setFlipSided:$,setCullFace:K,setLineWidth:gt,setPolygonOffset:ft,setScissorTest:bt,activeTexture:mt,bindTexture:lt,unbindTexture:L,compressedTexImage2D:R,compressedTexImage3D:nt,texImage2D:Lt,texImage3D:Tt,updateUBOMapping:Wt,uniformBlockBinding:Pt,texStorage2D:St,texStorage3D:zt,texSubImage2D:ht,texSubImage3D:_t,compressedTexSubImage2D:ct,compressedTexSubImage3D:Ot,scissor:Dt,viewport:Yt,reset:ee}}function F2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,R){return d?new OffscreenCanvas(L,R):ta("canvas")}function x(L,R,nt){let ht=1,_t=lt(L);if((_t.width>nt||_t.height>nt)&&(ht=nt/Math.max(_t.width,_t.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ct=Math.floor(ht*_t.width),Ot=Math.floor(ht*_t.height);u===void 0&&(u=m(ct,Ot));let St=R?m(ct,Ot):u;return St.width=ct,St.height=Ot,St.getContext("2d").drawImage(L,0,0,ct,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+ct+"x"+Ot+")."),St}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,R,nt,ht,_t=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ct=R;if(R===i.RED&&(nt===i.FLOAT&&(ct=i.R32F),nt===i.HALF_FLOAT&&(ct=i.R16F),nt===i.UNSIGNED_BYTE&&(ct=i.R8)),R===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ct=i.R8UI),nt===i.UNSIGNED_SHORT&&(ct=i.R16UI),nt===i.UNSIGNED_INT&&(ct=i.R32UI),nt===i.BYTE&&(ct=i.R8I),nt===i.SHORT&&(ct=i.R16I),nt===i.INT&&(ct=i.R32I)),R===i.RG&&(nt===i.FLOAT&&(ct=i.RG32F),nt===i.HALF_FLOAT&&(ct=i.RG16F),nt===i.UNSIGNED_BYTE&&(ct=i.RG8)),R===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ct=i.RG8UI),nt===i.UNSIGNED_SHORT&&(ct=i.RG16UI),nt===i.UNSIGNED_INT&&(ct=i.RG32UI),nt===i.BYTE&&(ct=i.RG8I),nt===i.SHORT&&(ct=i.RG16I),nt===i.INT&&(ct=i.RG32I)),R===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),nt===i.UNSIGNED_INT&&(ct=i.RGB32UI),nt===i.BYTE&&(ct=i.RGB8I),nt===i.SHORT&&(ct=i.RGB16I),nt===i.INT&&(ct=i.RGB32I)),R===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),nt===i.UNSIGNED_INT&&(ct=i.RGBA32UI),nt===i.BYTE&&(ct=i.RGBA8I),nt===i.SHORT&&(ct=i.RGBA16I),nt===i.INT&&(ct=i.RGBA32I)),R===i.RGB&&(nt===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),R===i.RGBA){let Ot=_t?Ko:ye.getTransfer(ht);nt===i.FLOAT&&(ct=i.RGBA32F),nt===i.HALF_FLOAT&&(ct=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(ct=Ot===Re?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(L,R){let nt;return L?R===null||R===Ji||R===ro?nt=i.DEPTH24_STENCIL8:R===Pi?nt=i.DEPTH32F_STENCIL8:R===so&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ji||R===ro?nt=i.DEPTH_COMPONENT24:R===Pi?nt=i.DEPTH_COMPONENT32F:R===so&&(nt=i.DEPTH_COMPONENT16),nt}function w(L,R){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dn&&L.minFilter!==un?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function S(L){let R=L.target;R.removeEventListener("dispose",S),C(R),R.isVideoTexture&&h.delete(R)}function T(L){let R=L.target;R.removeEventListener("dispose",T),M(R)}function C(L){let R=n.get(L);if(R.__webglInit===void 0)return;let nt=L.source,ht=f.get(nt);if(ht){let _t=ht[R.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&y(L),Object.keys(ht).length===0&&f.delete(nt)}n.remove(L)}function y(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let nt=L.source,ht=f.get(nt);delete ht[R.__cacheKey],o.memory.textures--}function M(L){let R=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(R.__webglFramebuffer[ht]))for(let _t=0;_t<R.__webglFramebuffer[ht].length;_t++)i.deleteFramebuffer(R.__webglFramebuffer[ht][_t]);else i.deleteFramebuffer(R.__webglFramebuffer[ht]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ht])}else{if(Array.isArray(R.__webglFramebuffer))for(let ht=0;ht<R.__webglFramebuffer.length;ht++)i.deleteFramebuffer(R.__webglFramebuffer[ht]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ht=0;ht<R.__webglColorRenderbuffer.length;ht++)R.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ht]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let nt=L.textures;for(let ht=0,_t=nt.length;ht<_t;ht++){let ct=n.get(nt[ht]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(nt[ht])}n.remove(L)}let A=0;function P(){A=0}function O(){let L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function E(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function z(L,R){let nt=n.get(L);if(L.isVideoTexture&&bt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&nt.__version!==L.version){let ht=L.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(nt,L,R);return}}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+R)}function X(L,R){let nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){W(nt,L,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+R)}function V(L,R){let nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){W(nt,L,R);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+R)}function k(L,R){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){q(nt,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+R)}let Z={[As]:i.REPEAT,[ws]:i.CLAMP_TO_EDGE,[zc]:i.MIRRORED_REPEAT},J={[Dn]:i.NEAREST,[$d]:i.NEAREST_MIPMAP_NEAREST,[Ca]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[wl]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},F={[ep]:i.NEVER,[ap]:i.ALWAYS,[np]:i.LESS,[ku]:i.LEQUAL,[ip]:i.EQUAL,[op]:i.GEQUAL,[sp]:i.GREATER,[rp]:i.NOTEQUAL};function Y(L,R){if(R.type===Pi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===un||R.magFilter===wl||R.magFilter===Ca||R.magFilter===ji||R.minFilter===un||R.minFilter===wl||R.minFilter===Ca||R.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Z[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Z[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Z[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,J[R.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,J[R.minFilter]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,F[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Dn||R.minFilter!==Ca&&R.minFilter!==ji||R.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function rt(L,R){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",S));let ht=R.source,_t=f.get(ht);_t===void 0&&(_t={},f.set(ht,_t));let ct=E(R);if(ct!==L.__cacheKey){_t[ct]===void 0&&(_t[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),_t[ct].usedTimes++;let Ot=_t[L.__cacheKey];Ot!==void 0&&(_t[L.__cacheKey].usedTimes--,Ot.usedTimes===0&&y(R)),L.__cacheKey=ct,L.__webglTexture=_t[ct].texture}return nt}function it(L,R,nt){return Math.floor(Math.floor(L/nt)/R)}function ut(L,R,nt,ht){let ct=L.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,nt,ht,R.data);else{ct.sort((Tt,Dt)=>Tt.start-Dt.start);let Ot=0;for(let Tt=1;Tt<ct.length;Tt++){let Dt=ct[Ot],Yt=ct[Tt],Wt=Dt.start+Dt.count,Pt=it(Yt.start,R.width,4),ee=it(Dt.start,R.width,4);Yt.start<=Wt+1&&Pt===ee&&it(Yt.start+Yt.count-1,R.width,4)===Pt?Dt.count=Math.max(Dt.count,Yt.start+Yt.count-Dt.start):(++Ot,ct[Ot]=Yt)}ct.length=Ot+1;let St=i.getParameter(i.UNPACK_ROW_LENGTH),zt=i.getParameter(i.UNPACK_SKIP_PIXELS),Lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Tt=0,Dt=ct.length;Tt<Dt;Tt++){let Yt=ct[Tt],Wt=Math.floor(Yt.start/4),Pt=Math.ceil(Yt.count/4),ee=Wt%R.width,tt=Math.floor(Wt/R.width),wt=Pt,It=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(i.TEXTURE_2D,0,ee,tt,wt,It,nt,ht,R.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,St),i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function W(L,R,nt){let ht=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ht=i.TEXTURE_3D);let _t=rt(L,R),ct=R.source;e.bindTexture(ht,L.__webglTexture,i.TEXTURE0+nt);let Ot=n.get(ct);if(ct.version!==Ot.__version||_t===!0){e.activeTexture(i.TEXTURE0+nt);let St=ye.getPrimaries(ye.workingColorSpace),zt=R.colorSpace===Ii?null:ye.getPrimaries(R.colorSpace),Lt=R.colorSpace===Ii||St===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Tt=x(R.image,!1,s.maxTextureSize);Tt=mt(R,Tt);let Dt=r.convert(R.format,R.colorSpace),Yt=r.convert(R.type),Wt=v(R.internalFormat,Dt,Yt,R.colorSpace,R.isVideoTexture);Y(ht,R);let Pt,ee=R.mipmaps,tt=R.isVideoTexture!==!0,wt=Ot.__version===void 0||_t===!0,It=ct.dataReady,Gt=w(R,Tt);if(R.isDepthTexture)Wt=_(R.format===oo,R.type),wt&&(tt?e.texStorage2D(i.TEXTURE_2D,1,Wt,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,Tt.width,Tt.height,0,Dt,Yt,null));else if(R.isDataTexture)if(ee.length>0){tt&&wt&&e.texStorage2D(i.TEXTURE_2D,Gt,Wt,ee[0].width,ee[0].height);for(let Et=0,Mt=ee.length;Et<Mt;Et++)Pt=ee[Et],tt?It&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,Dt,Yt,Pt.data):e.texImage2D(i.TEXTURE_2D,Et,Wt,Pt.width,Pt.height,0,Dt,Yt,Pt.data);R.generateMipmaps=!1}else tt?(wt&&e.texStorage2D(i.TEXTURE_2D,Gt,Wt,Tt.width,Tt.height),It&&ut(R,Tt,Dt,Yt)):e.texImage2D(i.TEXTURE_2D,0,Wt,Tt.width,Tt.height,0,Dt,Yt,Tt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){tt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Wt,ee[0].width,ee[0].height,Tt.depth);for(let Et=0,Mt=ee.length;Et<Mt;Et++)if(Pt=ee[Et],R.format!==di)if(Dt!==null)if(tt){if(It)if(R.layerUpdates.size>0){let dt=Zu(Pt.width,Pt.height,R.format,R.type);for(let vt of R.layerUpdates){let Rt=Pt.data.subarray(vt*dt/Pt.data.BYTES_PER_ELEMENT,(vt+1)*dt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,vt,Pt.width,Pt.height,1,Dt,Rt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Pt.width,Pt.height,Tt.depth,Dt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,Wt,Pt.width,Pt.height,Tt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Pt.width,Pt.height,Tt.depth,Dt,Yt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,Wt,Pt.width,Pt.height,Tt.depth,0,Dt,Yt,Pt.data)}else{tt&&wt&&e.texStorage2D(i.TEXTURE_2D,Gt,Wt,ee[0].width,ee[0].height);for(let Et=0,Mt=ee.length;Et<Mt;Et++)Pt=ee[Et],R.format!==di?Dt!==null?tt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,Dt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,Wt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?It&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,Dt,Yt,Pt.data):e.texImage2D(i.TEXTURE_2D,Et,Wt,Pt.width,Pt.height,0,Dt,Yt,Pt.data)}else if(R.isDataArrayTexture)if(tt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Wt,Tt.width,Tt.height,Tt.depth),It)if(R.layerUpdates.size>0){let Et=Zu(Tt.width,Tt.height,R.format,R.type);for(let Mt of R.layerUpdates){let dt=Tt.data.subarray(Mt*Et/Tt.data.BYTES_PER_ELEMENT,(Mt+1)*Et/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,Tt.width,Tt.height,1,Dt,Yt,dt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Dt,Yt,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,Tt.width,Tt.height,Tt.depth,0,Dt,Yt,Tt.data);else if(R.isData3DTexture)tt?(wt&&e.texStorage3D(i.TEXTURE_3D,Gt,Wt,Tt.width,Tt.height,Tt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Dt,Yt,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,Tt.width,Tt.height,Tt.depth,0,Dt,Yt,Tt.data);else if(R.isFramebufferTexture){if(wt)if(tt)e.texStorage2D(i.TEXTURE_2D,Gt,Wt,Tt.width,Tt.height);else{let Et=Tt.width,Mt=Tt.height;for(let dt=0;dt<Gt;dt++)e.texImage2D(i.TEXTURE_2D,dt,Wt,Et,Mt,0,Dt,Yt,null),Et>>=1,Mt>>=1}}else if(ee.length>0){if(tt&&wt){let Et=lt(ee[0]);e.texStorage2D(i.TEXTURE_2D,Gt,Wt,Et.width,Et.height)}for(let Et=0,Mt=ee.length;Et<Mt;Et++)Pt=ee[Et],tt?It&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Dt,Yt,Pt):e.texImage2D(i.TEXTURE_2D,Et,Wt,Dt,Yt,Pt);R.generateMipmaps=!1}else if(tt){if(wt){let Et=lt(Tt);e.texStorage2D(i.TEXTURE_2D,Gt,Wt,Et.width,Et.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Yt,Tt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Dt,Yt,Tt);g(R)&&p(ht),Ot.__version=ct.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function q(L,R,nt){if(R.image.length!==6)return;let ht=rt(L,R),_t=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+nt);let ct=n.get(_t);if(_t.version!==ct.__version||ht===!0){e.activeTexture(i.TEXTURE0+nt);let Ot=ye.getPrimaries(ye.workingColorSpace),St=R.colorSpace===Ii?null:ye.getPrimaries(R.colorSpace),zt=R.colorSpace===Ii||Ot===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let Lt=R.isCompressedTexture||R.image[0].isCompressedTexture,Tt=R.image[0]&&R.image[0].isDataTexture,Dt=[];for(let Mt=0;Mt<6;Mt++)!Lt&&!Tt?Dt[Mt]=x(R.image[Mt],!0,s.maxCubemapSize):Dt[Mt]=Tt?R.image[Mt].image:R.image[Mt],Dt[Mt]=mt(R,Dt[Mt]);let Yt=Dt[0],Wt=r.convert(R.format,R.colorSpace),Pt=r.convert(R.type),ee=v(R.internalFormat,Wt,Pt,R.colorSpace),tt=R.isVideoTexture!==!0,wt=ct.__version===void 0||ht===!0,It=_t.dataReady,Gt=w(R,Yt);Y(i.TEXTURE_CUBE_MAP,R);let Et;if(Lt){tt&&wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ee,Yt.width,Yt.height);for(let Mt=0;Mt<6;Mt++){Et=Dt[Mt].mipmaps;for(let dt=0;dt<Et.length;dt++){let vt=Et[dt];R.format!==di?Wt!==null?tt?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,dt,0,0,vt.width,vt.height,Wt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,dt,ee,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,dt,0,0,vt.width,vt.height,Wt,Pt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,dt,ee,vt.width,vt.height,0,Wt,Pt,vt.data)}}}else{if(Et=R.mipmaps,tt&&wt){Et.length>0&&Gt++;let Mt=lt(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ee,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Tt){tt?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Dt[Mt].width,Dt[Mt].height,Wt,Pt,Dt[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ee,Dt[Mt].width,Dt[Mt].height,0,Wt,Pt,Dt[Mt].data);for(let dt=0;dt<Et.length;dt++){let Rt=Et[dt].image[Mt].image;tt?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,dt+1,0,0,Rt.width,Rt.height,Wt,Pt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,dt+1,ee,Rt.width,Rt.height,0,Wt,Pt,Rt.data)}}else{tt?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Wt,Pt,Dt[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ee,Wt,Pt,Dt[Mt]);for(let dt=0;dt<Et.length;dt++){let vt=Et[dt];tt?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,dt+1,0,0,Wt,Pt,vt.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,dt+1,ee,Wt,Pt,vt.image[Mt])}}}g(R)&&p(i.TEXTURE_CUBE_MAP),ct.__version=_t.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function H(L,R,nt,ht,_t,ct){let Ot=r.convert(nt.format,nt.colorSpace),St=r.convert(nt.type),zt=v(nt.internalFormat,Ot,St,nt.colorSpace),Lt=n.get(R),Tt=n.get(nt);if(Tt.__renderTarget=R,!Lt.__hasExternalTextures){let Dt=Math.max(1,R.width>>ct),Yt=Math.max(1,R.height>>ct);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,ct,zt,Dt,Yt,R.depth,0,Ot,St,null):e.texImage2D(_t,ct,zt,Dt,Yt,0,Ot,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ft(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,_t,Tt.__webglTexture,0,gt(R)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,_t,Tt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function N(L,R,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let ht=R.depthTexture,_t=ht&&ht.isDepthTexture?ht.type:null,ct=_(R.stencilBuffer,_t),Ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=gt(R);ft(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,ct,R.width,R.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ct,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ct,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,L)}else{let ht=R.textures;for(let _t=0;_t<ht.length;_t++){let ct=ht[_t],Ot=r.convert(ct.format,ct.colorSpace),St=r.convert(ct.type),zt=v(ct.internalFormat,Ot,St,ct.colorSpace),Lt=gt(R);nt&&ft(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,zt,R.width,R.height):ft(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,zt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,zt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function I(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(R.depthTexture);ht.__renderTarget=R,(!ht.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),z(R.depthTexture,0);let _t=ht.__webglTexture,ct=gt(R);if(R.depthTexture.format===Wr)ft(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0);else if(R.depthTexture.format===oo)ft(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function G(L){let R=n.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let ht=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ht){let _t=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ht.removeEventListener("dispose",_t)};ht.addEventListener("dispose",_t),R.__depthDisposeCallback=_t}R.__boundDepthTexture=ht}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");let ht=L.texture.mipmaps;ht&&ht.length>0?I(R.__webglFramebuffer[0],L):I(R.__webglFramebuffer,L)}else if(nt){R.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ht]),R.__webglDepthbuffer[ht]===void 0)R.__webglDepthbuffer[ht]=i.createRenderbuffer(),N(R.__webglDepthbuffer[ht],L,!1);else{let _t=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=R.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,ct)}}else{let ht=L.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),N(R.__webglDepthbuffer,L,!1);else{let _t=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,ct)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(L,R,nt){let ht=n.get(L);R!==void 0&&H(ht.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&G(L)}function D(L){let R=L.texture,nt=n.get(L),ht=n.get(R);L.addEventListener("dispose",T);let _t=L.textures,ct=L.isWebGLCubeRenderTarget===!0,Ot=_t.length>1;if(Ot||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=R.version,o.memory.textures++),ct){nt.__webglFramebuffer=[];for(let St=0;St<6;St++)if(R.mipmaps&&R.mipmaps.length>0){nt.__webglFramebuffer[St]=[];for(let zt=0;zt<R.mipmaps.length;zt++)nt.__webglFramebuffer[St][zt]=i.createFramebuffer()}else nt.__webglFramebuffer[St]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){nt.__webglFramebuffer=[];for(let St=0;St<R.mipmaps.length;St++)nt.__webglFramebuffer[St]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let St=0,zt=_t.length;St<zt;St++){let Lt=n.get(_t[St]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ft(L)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let St=0;St<_t.length;St++){let zt=_t[St];nt.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[St]);let Lt=r.convert(zt.format,zt.colorSpace),Tt=r.convert(zt.type),Dt=v(zt.internalFormat,Lt,Tt,zt.colorSpace,L.isXRRenderTarget===!0),Yt=gt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Dt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,nt.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),N(nt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Y(i.TEXTURE_CUBE_MAP,R);for(let St=0;St<6;St++)if(R.mipmaps&&R.mipmaps.length>0)for(let zt=0;zt<R.mipmaps.length;zt++)H(nt.__webglFramebuffer[St][zt],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,zt);else H(nt.__webglFramebuffer[St],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(R)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let St=0,zt=_t.length;St<zt;St++){let Lt=_t[St],Tt=n.get(Lt),Dt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Dt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,Tt.__webglTexture),Y(Dt,Lt),H(nt.__webglFramebuffer,L,Lt,i.COLOR_ATTACHMENT0+St,Dt,0),g(Lt)&&p(Dt)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(St=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ht.__webglTexture),Y(St,R),R.mipmaps&&R.mipmaps.length>0)for(let zt=0;zt<R.mipmaps.length;zt++)H(nt.__webglFramebuffer[zt],L,R,i.COLOR_ATTACHMENT0,St,zt);else H(nt.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,St,0);g(R)&&p(St),e.unbindTexture()}L.depthBuffer&&G(L)}function et(L){let R=L.textures;for(let nt=0,ht=R.length;nt<ht;nt++){let _t=R[nt];if(g(_t)){let ct=b(L),Ot=n.get(_t).__webglTexture;e.bindTexture(ct,Ot),p(ct),e.unbindTexture()}}}let Q=[],$=[];function K(L){if(L.samples>0){if(ft(L)===!1){let R=L.textures,nt=L.width,ht=L.height,_t=i.COLOR_BUFFER_BIT,ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(L),St=R.length>1;if(St)for(let Lt=0;Lt<R.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);let zt=L.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Lt=0;Lt<R.length;Lt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Lt]);let Tt=n.get(R[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,nt,ht,0,0,nt,ht,_t,i.NEAREST),c===!0&&(Q.length=0,$.length=0,Q.push(i.COLOR_ATTACHMENT0+Lt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Q.push(ct),$.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Lt=0;Lt<R.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Lt]);let Tt=n.get(R[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function gt(L){return Math.min(s.maxSamples,L.samples)}function ft(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function bt(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function mt(L,R){let nt=L.colorSpace,ht=L.format,_t=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Js&&nt!==Ii&&(ye.getTransfer(nt)===Re?(ht!==di||_t!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),R}function lt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=P,this.setTexture2D=z,this.setTexture2DArray=X,this.setTexture3D=V,this.setTextureCube=k,this.rebindTextures=j,this.setupRenderTarget=D,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=H,this.useMultisampledRTT=ft}function O2(i,t){function e(n,s=Ii){let r,o=ye.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lu)return i.BYTE;if(n===Uu)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Pi)return i.FLOAT;if(n===ds)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===di)return i.RGBA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===oo)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===zu)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===Pa||n===Ia||n===Da||n===La)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Ul||n===Nl||n===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===jl||n===Jl||n===$l||n===Kl||n===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===th||n===eh||n===nh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===th)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===sh||n===rh||n===oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ih)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var B2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z2=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new la(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:B2,fragmentShader:z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lf=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new cf,p={},b=e.getContextAttributes(),v=null,_=null,w=[],S=[],T=new yt,C=null,y=new hn;y.viewport=new Ae;let M=new hn;M.viewport=new Ae;let A=[y,M],P=new dl,O=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let q=w[W];return q===void 0&&(q=new $r,w[W]=q),q.getTargetRaySpace()},this.getControllerGrip=function(W){let q=w[W];return q===void 0&&(q=new $r,w[W]=q),q.getGripSpace()},this.getHand=function(W){let q=w[W];return q===void 0&&(q=new $r,w[W]=q),q.getHandSpace()};function z(W){let q=S.indexOf(W.inputSource);if(q===-1)return;let H=w[q];H!==void 0&&(H.update(W.inputSource,W.frame,l||o),H.dispatchEvent({type:W.type,data:W.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",V);for(let W=0;W<w.length;W++){let q=S[W];q!==null&&(S[W]=null,w[W].disconnect(q))}O=null,E=null,g.reset();for(let W in p)delete p[W];t.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,N=null,I=null;b.depth&&(I=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=b.stencil?oo:Wr,N=b.stencil?ro:Ji);let G={colorFormat:e.RGBA8,depthFormat:I,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(G),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new hi(f.textureWidth,f.textureHeight,{format:di,type:Fn,depthTexture:new tr(f.textureWidth,f.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let H={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new hi(d.framebufferWidth,d.framebufferHeight,{format:di,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(W){for(let q=0;q<W.removed.length;q++){let H=W.removed[q],N=S.indexOf(H);N>=0&&(S[N]=null,w[N].disconnect(H))}for(let q=0;q<W.added.length;q++){let H=W.added[q],N=S.indexOf(H);if(N===-1){for(let G=0;G<w.length;G++)if(G>=S.length){S.push(H),N=G;break}else if(S[G]===null){S[G]=H,N=G;break}if(N===-1)break}let I=w[N];I&&I.connect(H)}}let k=new B,Z=new B;function J(W,q,H){k.setFromMatrixPosition(q.matrixWorld),Z.setFromMatrixPosition(H.matrixWorld);let N=k.distanceTo(Z),I=q.projectionMatrix.elements,G=H.projectionMatrix.elements,j=I[14]/(I[10]-1),D=I[14]/(I[10]+1),et=(I[9]+1)/I[5],Q=(I[9]-1)/I[5],$=(I[8]-1)/I[0],K=(G[8]+1)/G[0],gt=j*$,ft=j*K,bt=N/(-$+K),mt=bt*-$;if(q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(mt),W.translateZ(bt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),I[10]===-1)W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let lt=j+bt,L=D+bt,R=gt-mt,nt=ft+(N-mt),ht=et*D/L*lt,_t=Q*D/L*lt;W.projectionMatrix.makePerspective(R,nt,ht,_t,lt,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function F(W,q){q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let q=W.near,H=W.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(H=g.depthFar)),P.near=M.near=y.near=q,P.far=M.far=y.far=H,(O!==P.near||E!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,E=P.far),P.layers.mask=W.layers.mask|6,y.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let N=W.parent,I=P.cameras;F(P,N);for(let G=0;G<I.length;G++)F(I[G],N);I.length===2?J(P,y,M):P.projectionMatrix.copy(y.projectionMatrix),Y(W,P,N)};function Y(W,q,H){H===null?W.matrix.copy(q.matrixWorld):(W.matrix.copy(H.matrixWorld),W.matrix.invert(),W.matrix.multiply(q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Xr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(W){return p[W]};let rt=null;function it(W,q){if(h=q.getViewerPose(l||o),m=q,h!==null){let H=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let N=!1;H.length!==P.cameras.length&&(P.cameras.length=0,N=!0);for(let D=0;D<H.length;D++){let et=H[D],Q=null;if(d!==null)Q=d.getViewport(et);else{let K=u.getViewSubImage(f,et);Q=K.viewport,D===0&&(t.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(_))}let $=A[D];$===void 0&&($=new hn,$.layers.enable(D),$.viewport=new Ae,A[D]=$),$.matrix.fromArray(et.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(et.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(P.matrix.copy($.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),N===!0&&P.cameras.push($)}let I=s.enabledFeatures;if(I&&I.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(H[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(I&&I.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<H.length;D++){let et=H[D].camera;if(et){let Q=p[et];Q||(Q=new la,p[et]=Q);let $=u.getCameraImage(et);Q.sourceTexture=$}}}}for(let H=0;H<w.length;H++){let N=S[H],I=w[H];N!==null&&I!==void 0&&I.update(N,q,l||o)}rt&&rt(W,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}let ut=new Vp;ut.setAnimationLoop(it),this.setAnimationLoop=function(W){rt=W},this.dispose=function(){}}},ur=new fi,k2=new ge;function V2(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Wu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),v=b.envMap,_=b.envMapRotation;v&&(g.envMap.value=v,ur.copy(_),ur.x*=-1,ur.y*=-1,ur.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),g.envMapRotation.value.setFromMatrix4(k2.makeRotationFromEuler(ur)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G2(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let _=v.program;n.uniformBlockBinding(b,_)}function l(b,v){let _=s[b.id];_===void 0&&(m(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(b,w);let S=t.render.frame;r[b.id]!==S&&(f(b),r[b.id]=S)}function h(b){let v=u();b.__bindingPointIndex=v;let _=i.createBuffer(),w=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let v=s[b.id],_=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,T=_.length;S<T;S++){let C=Array.isArray(_[S])?_[S]:[_[S]];for(let y=0,M=C.length;y<M;y++){let A=C[y];if(d(A,S,y,w)===!0){let P=A.__offset,O=Array.isArray(A.value)?A.value:[A.value],E=0;for(let z=0;z<O.length;z++){let X=O[z],V=x(X);typeof X=="number"||typeof X=="boolean"?(A.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,P+E,A.__data)):X.isMatrix3?(A.__data[0]=X.elements[0],A.__data[1]=X.elements[1],A.__data[2]=X.elements[2],A.__data[3]=0,A.__data[4]=X.elements[3],A.__data[5]=X.elements[4],A.__data[6]=X.elements[5],A.__data[7]=0,A.__data[8]=X.elements[6],A.__data[9]=X.elements[7],A.__data[10]=X.elements[8],A.__data[11]=0):(X.toArray(A.__data,E),E+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,v,_,w){let S=b.value,T=v+"_"+_;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let C=w[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return w[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(b){let v=b.uniforms,_=0,w=16;for(let T=0,C=v.length;T<C;T++){let y=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,A=y.length;M<A;M++){let P=y[M],O=Array.isArray(P.value)?P.value:[P.value];for(let E=0,z=O.length;E<z;E++){let X=O[E],V=x(X),k=_%w,Z=k%V.boundary,J=k+Z;_+=Z,J!==0&&w-J<V.storage&&(_+=w-J),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=V.storage}}}let S=_%w;return S>0&&(_+=w-S),b.__size=_,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function g(b){let v=b.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var uh=class{constructor(t={}){let{canvas:e=cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=je;let S=0,T=0,C=null,y=-1,M=null,A=new Ae,P=new Ae,O=null,E=new qt(0),z=0,X=e.width,V=e.height,k=1,Z=null,J=null,F=new Ae(0,0,X,V),Y=new Ae(0,0,X,V),rt=!1,it=new Kr,ut=!1,W=!1,q=new ge,H=new B,N=new Ae,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function j(){return C===null?k:1}let D=n;function et(U,st){return e.getContext(U,st)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),D===null){let st="webgl2";if(D=et(st,U),D===null)throw et(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Q,$,K,gt,ft,bt,mt,lt,L,R,nt,ht,_t,ct,Ot,St,zt,Lt,Tt,Dt,Yt,Wt,Pt,ee;function tt(){Q=new o_(D),Q.init(),Wt=new O2(D,Q),$=new Qx(D,Q,t,Wt),K=new N2(D,Q),$.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),gt=new l_(D),ft=new b2,bt=new F2(D,Q,K,ft,$,Wt,gt),mt=new e_(_),lt=new r_(_),L=new m1(D),Pt=new $x(D,L),R=new a_(D,L,gt,Pt),nt=new u_(D,R,L,gt),Tt=new h_(D,$,bt),St=new t_(ft),ht=new M2(_,mt,lt,Q,$,Pt,St),_t=new V2(_,ft),ct=new T2,Ot=new P2(Q),Lt=new Jx(_,mt,lt,K,nt,d,c),zt=new L2(_,nt,$),ee=new G2(D,gt,$,K),Dt=new Kx(D,Q,gt),Yt=new c_(D,Q,gt),gt.programs=ht.programs,_.capabilities=$,_.extensions=Q,_.properties=ft,_.renderLists=ct,_.shadowMap=zt,_.state=K,_.info=gt}tt();let wt=new lf(_,D);this.xr=wt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let U=Q.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Q.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(U){U!==void 0&&(k=U,this.setSize(X,V,!1))},this.getSize=function(U){return U.set(X,V)},this.setSize=function(U,st,pt=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=U,V=st,e.width=Math.floor(U*k),e.height=Math.floor(st*k),pt===!0&&(e.style.width=U+"px",e.style.height=st+"px"),this.setViewport(0,0,U,st)},this.getDrawingBufferSize=function(U){return U.set(X*k,V*k).floor()},this.setDrawingBufferSize=function(U,st,pt){X=U,V=st,k=pt,e.width=Math.floor(U*pt),e.height=Math.floor(st*pt),this.setViewport(0,0,U,st)},this.getCurrentViewport=function(U){return U.copy(A)},this.getViewport=function(U){return U.copy(F)},this.setViewport=function(U,st,pt,xt){U.isVector4?F.set(U.x,U.y,U.z,U.w):F.set(U,st,pt,xt),K.viewport(A.copy(F).multiplyScalar(k).round())},this.getScissor=function(U){return U.copy(Y)},this.setScissor=function(U,st,pt,xt){U.isVector4?Y.set(U.x,U.y,U.z,U.w):Y.set(U,st,pt,xt),K.scissor(P.copy(Y).multiplyScalar(k).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(U){K.setScissorTest(rt=U)},this.setOpaqueSort=function(U){Z=U},this.setTransparentSort=function(U){J=U},this.getClearColor=function(U){return U.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(U=!0,st=!0,pt=!0){let xt=0;if(U){let ot=!1;if(C!==null){let At=C.texture.format;ot=At===Dl||At===Il||At===Pl}if(ot){let At=C.texture.type,Bt=At===Fn||At===Ji||At===so||At===ro||At===Al||At===Rl,Xt=Lt.getClearColor(),Ht=Lt.getClearAlpha(),Qt=Xt.r,se=Xt.g,Jt=Xt.b;Bt?(m[0]=Qt,m[1]=se,m[2]=Jt,m[3]=Ht,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Qt,x[1]=se,x[2]=Jt,x[3]=Ht,D.clearBufferiv(D.COLOR,0,x))}else xt|=D.COLOR_BUFFER_BIT}st&&(xt|=D.DEPTH_BUFFER_BIT),pt&&(xt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(xt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Lt.dispose(),ct.dispose(),Ot.dispose(),ft.dispose(),mt.dispose(),lt.dispose(),nt.dispose(),Pt.dispose(),ee.dispose(),ht.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",jt),wt.removeEventListener("sessionend",le),_e.stop()};function It(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let U=gt.autoReset,st=zt.enabled,pt=zt.autoUpdate,xt=zt.needsUpdate,ot=zt.type;tt(),gt.autoReset=U,zt.enabled=st,zt.autoUpdate=pt,zt.needsUpdate=xt,zt.type=ot}function Et(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Mt(U){let st=U.target;st.removeEventListener("dispose",Mt),dt(st)}function dt(U){vt(U),ft.remove(U)}function vt(U){let st=ft.get(U).programs;st!==void 0&&(st.forEach(function(pt){ht.releaseProgram(pt)}),U.isShaderMaterial&&ht.releaseShaderCache(U))}this.renderBufferDirect=function(U,st,pt,xt,ot,At){st===null&&(st=I);let Bt=ot.isMesh&&ot.matrixWorld.determinant()<0,Xt=pn(U,st,pt,xt,ot);K.setMaterial(xt,Bt);let Ht=pt.index,Qt=1;if(xt.wireframe===!0){if(Ht=R.getWireframeAttribute(pt),Ht===void 0)return;Qt=2}let se=pt.drawRange,Jt=pt.attributes.position,xe=se.start*Qt,Ce=(se.start+se.count)*Qt;At!==null&&(xe=Math.max(xe,At.start*Qt),Ce=Math.min(Ce,(At.start+At.count)*Qt)),Ht!==null?(xe=Math.max(xe,0),Ce=Math.min(Ce,Ht.count)):Jt!=null&&(xe=Math.max(xe,0),Ce=Math.min(Ce,Jt.count));let He=Ce-xe;if(He<0||He===1/0)return;Pt.setup(ot,xt,Xt,pt,Ht);let Ue,De=Dt;if(Ht!==null&&(Ue=L.get(Ht),De=Yt,De.setIndex(Ue)),ot.isMesh)xt.wireframe===!0?(K.setLineWidth(xt.wireframeLinewidth*j()),De.setMode(D.LINES)):De.setMode(D.TRIANGLES);else if(ot.isLine){let Kt=xt.linewidth;Kt===void 0&&(Kt=1),K.setLineWidth(Kt*j()),ot.isLineSegments?De.setMode(D.LINES):ot.isLineLoop?De.setMode(D.LINE_LOOP):De.setMode(D.LINE_STRIP)}else ot.isPoints?De.setMode(D.POINTS):ot.isSprite&&De.setMode(D.TRIANGLES);if(ot.isBatchedMesh)if(ot._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount,ot._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))De.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Kt=ot._multiDrawStarts,ze=ot._multiDrawCounts,ve=ot._multiDrawCount,Gn=Ht?L.get(Ht).bytesPerElement:1,Sr=ft.get(xt).currentProgram.getUniforms();for(let Hn=0;Hn<ve;Hn++)Sr.setValue(D,"_gl_DrawID",Hn),De.render(Kt[Hn]/Gn,ze[Hn])}else if(ot.isInstancedMesh)De.renderInstances(xe,He,ot.count);else if(pt.isInstancedBufferGeometry){let Kt=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,ze=Math.min(pt.instanceCount,Kt);De.renderInstances(xe,He,ze)}else De.render(xe,He)};function Rt(U,st,pt){U.transparent===!0&&U.side===Le&&U.forceSinglePass===!1?(U.side=Qe,U.needsUpdate=!0,me(U,st,pt),U.side=Yn,U.needsUpdate=!0,me(U,st,pt),U.side=Le):me(U,st,pt)}this.compile=function(U,st,pt=null){pt===null&&(pt=U),p=Ot.get(pt),p.init(st),v.push(p),pt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(st.layers)&&(p.pushLight(ot),ot.castShadow&&p.pushShadow(ot))}),U!==pt&&U.traverseVisible(function(ot){ot.isLight&&ot.layers.test(st.layers)&&(p.pushLight(ot),ot.castShadow&&p.pushShadow(ot))}),p.setupLights();let xt=new Set;return U.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let At=ot.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){let Xt=At[Bt];Rt(Xt,pt,ot),xt.add(Xt)}else Rt(At,pt,ot),xt.add(At)}),p=v.pop(),xt},this.compileAsync=function(U,st,pt=null){let xt=this.compile(U,st,pt);return new Promise(ot=>{function At(){if(xt.forEach(function(Bt){ft.get(Bt).currentProgram.isReady()&&xt.delete(Bt)}),xt.size===0){ot(U);return}setTimeout(At,10)}Q.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Ct=null;function Zt(U){Ct&&Ct(U)}function jt(){_e.stop()}function le(){_e.start()}let _e=new Vp;_e.setAnimationLoop(Zt),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(U){Ct=U,wt.setAnimationLoop(U),U===null?_e.stop():_e.start()},wt.addEventListener("sessionstart",jt),wt.addEventListener("sessionend",le),this.render=function(U,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(st),st=wt.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,st,C),p=Ot.get(U,v.length),p.init(st),v.push(p),q.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),it.setFromProjectionMatrix(q,Ei,st.reversedDepth),W=this.localClippingEnabled,ut=St.init(this.clippingPlanes,W),g=ct.get(U,b.length),g.init(),b.push(g),wt.enabled===!0&&wt.isPresenting===!0){let At=_.xr.getDepthSensingMesh();At!==null&&Me(At,st,-1/0,_.sortObjects)}Me(U,st,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Z,J),G=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,G&&Lt.addToRenderList(g,U),this.info.render.frame++,ut===!0&&St.beginShadows();let pt=p.state.shadowsArray;zt.render(pt,U,st),ut===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let xt=g.opaque,ot=g.transmissive;if(p.setupLights(),st.isArrayCamera){let At=st.cameras;if(ot.length>0)for(let Bt=0,Xt=At.length;Bt<Xt;Bt++){let Ht=At[Bt];Se(xt,ot,U,Ht)}G&&Lt.render(U);for(let Bt=0,Xt=At.length;Bt<Xt;Bt++){let Ht=At[Bt];we(g,U,Ht,Ht.viewport)}}else ot.length>0&&Se(xt,ot,U,st),G&&Lt.render(U),we(g,U,st);C!==null&&T===0&&(bt.updateMultisampleRenderTarget(C),bt.updateRenderTargetMipmap(C)),U.isScene===!0&&U.onAfterRender(_,U,st),Pt.resetDefaultState(),y=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ut===!0&&St.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Me(U,st,pt,xt){if(U.visible===!1)return;if(U.layers.test(st.layers)){if(U.isGroup)pt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(st);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||it.intersectsSprite(U)){xt&&N.setFromMatrixPosition(U.matrixWorld).applyMatrix4(q);let Bt=nt.update(U),Xt=U.material;Xt.visible&&g.push(U,Bt,Xt,pt,N.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||it.intersectsObject(U))){let Bt=nt.update(U),Xt=U.material;if(xt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),N.copy(U.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),N.copy(Bt.boundingSphere.center)),N.applyMatrix4(U.matrixWorld).applyMatrix4(q)),Array.isArray(Xt)){let Ht=Bt.groups;for(let Qt=0,se=Ht.length;Qt<se;Qt++){let Jt=Ht[Qt],xe=Xt[Jt.materialIndex];xe&&xe.visible&&g.push(U,Bt,xe,pt,N.z,Jt)}}else Xt.visible&&g.push(U,Bt,Xt,pt,N.z,null)}}let At=U.children;for(let Bt=0,Xt=At.length;Bt<Xt;Bt++)Me(At[Bt],st,pt,xt)}function we(U,st,pt,xt){let ot=U.opaque,At=U.transmissive,Bt=U.transparent;p.setupLightsView(pt),ut===!0&&St.setGlobalState(_.clippingPlanes,pt),xt&&K.viewport(A.copy(xt)),ot.length>0&&Ut(ot,st,pt),At.length>0&&Ut(At,st,pt),Bt.length>0&&Ut(Bt,st,pt),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Se(U,st,pt,xt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[xt.id]===void 0&&(p.state.transmissionRenderTarget[xt.id]=new hi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ds:Fn,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let At=p.state.transmissionRenderTarget[xt.id],Bt=xt.viewport||A;At.setSize(Bt.z*_.transmissionResolutionScale,Bt.w*_.transmissionResolutionScale);let Xt=_.getRenderTarget(),Ht=_.getActiveCubeFace(),Qt=_.getActiveMipmapLevel();_.setRenderTarget(At),_.getClearColor(E),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),G&&Lt.render(pt);let se=_.toneMapping;_.toneMapping=fs;let Jt=xt.viewport;if(xt.viewport!==void 0&&(xt.viewport=void 0),p.setupLightsView(xt),ut===!0&&St.setGlobalState(_.clippingPlanes,xt),Ut(U,pt,xt),bt.updateMultisampleRenderTarget(At),bt.updateRenderTargetMipmap(At),Q.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ce=0,He=st.length;Ce<He;Ce++){let Ue=st[Ce],De=Ue.object,Kt=Ue.geometry,ze=Ue.material,ve=Ue.group;if(ze.side===Le&&De.layers.test(xt.layers)){let Gn=ze.side;ze.side=Qe,ze.needsUpdate=!0,ie(De,pt,xt,Kt,ze,ve),ze.side=Gn,ze.needsUpdate=!0,xe=!0}}xe===!0&&(bt.updateMultisampleRenderTarget(At),bt.updateRenderTargetMipmap(At))}_.setRenderTarget(Xt,Ht,Qt),_.setClearColor(E,z),Jt!==void 0&&(xt.viewport=Jt),_.toneMapping=se}function Ut(U,st,pt){let xt=st.isScene===!0?st.overrideMaterial:null;for(let ot=0,At=U.length;ot<At;ot++){let Bt=U[ot],Xt=Bt.object,Ht=Bt.geometry,Qt=Bt.group,se=Bt.material;se.allowOverride===!0&&xt!==null&&(se=xt),Xt.layers.test(pt.layers)&&ie(Xt,st,pt,Ht,se,Qt)}}function ie(U,st,pt,xt,ot,At){U.onBeforeRender(_,st,pt,xt,ot,At),U.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ot.onBeforeRender(_,st,pt,xt,U,At),ot.transparent===!0&&ot.side===Le&&ot.forceSinglePass===!1?(ot.side=Qe,ot.needsUpdate=!0,_.renderBufferDirect(pt,st,xt,ot,U,At),ot.side=Yn,ot.needsUpdate=!0,_.renderBufferDirect(pt,st,xt,ot,U,At),ot.side=Le):_.renderBufferDirect(pt,st,xt,ot,U,At),U.onAfterRender(_,st,pt,xt,ot,At)}function me(U,st,pt){st.isScene!==!0&&(st=I);let xt=ft.get(U),ot=p.state.lights,At=p.state.shadowsArray,Bt=ot.state.version,Xt=ht.getParameters(U,ot.state,At,st,pt),Ht=ht.getProgramCacheKey(Xt),Qt=xt.programs;xt.environment=U.isMeshStandardMaterial?st.environment:null,xt.fog=st.fog,xt.envMap=(U.isMeshStandardMaterial?lt:mt).get(U.envMap||xt.environment),xt.envMapRotation=xt.environment!==null&&U.envMap===null?st.environmentRotation:U.envMapRotation,Qt===void 0&&(U.addEventListener("dispose",Mt),Qt=new Map,xt.programs=Qt);let se=Qt.get(Ht);if(se!==void 0){if(xt.currentProgram===se&&xt.lightsStateVersion===Bt)return Be(U,Xt),se}else Xt.uniforms=ht.getUniforms(U),U.onBeforeCompile(Xt,_),se=ht.acquireProgram(Xt,Ht),Qt.set(Ht,se),xt.uniforms=Xt.uniforms;let Jt=xt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Jt.clippingPlanes=St.uniform),Be(U,Xt),xt.needsLights=si(U),xt.lightsStateVersion=Bt,xt.needsLights&&(Jt.ambientLightColor.value=ot.state.ambient,Jt.lightProbe.value=ot.state.probe,Jt.directionalLights.value=ot.state.directional,Jt.directionalLightShadows.value=ot.state.directionalShadow,Jt.spotLights.value=ot.state.spot,Jt.spotLightShadows.value=ot.state.spotShadow,Jt.rectAreaLights.value=ot.state.rectArea,Jt.ltc_1.value=ot.state.rectAreaLTC1,Jt.ltc_2.value=ot.state.rectAreaLTC2,Jt.pointLights.value=ot.state.point,Jt.pointLightShadows.value=ot.state.pointShadow,Jt.hemisphereLights.value=ot.state.hemi,Jt.directionalShadowMap.value=ot.state.directionalShadowMap,Jt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Jt.spotShadowMap.value=ot.state.spotShadowMap,Jt.spotLightMatrix.value=ot.state.spotLightMatrix,Jt.spotLightMap.value=ot.state.spotLightMap,Jt.pointShadowMap.value=ot.state.pointShadowMap,Jt.pointShadowMatrix.value=ot.state.pointShadowMatrix),xt.currentProgram=se,xt.uniformsList=null,se}function Oe(U){if(U.uniformsList===null){let st=U.currentProgram.getUniforms();U.uniformsList=lo.seqWithValue(st.seq,U.uniforms)}return U.uniformsList}function Be(U,st){let pt=ft.get(U);pt.outputColorSpace=st.outputColorSpace,pt.batching=st.batching,pt.batchingColor=st.batchingColor,pt.instancing=st.instancing,pt.instancingColor=st.instancingColor,pt.instancingMorph=st.instancingMorph,pt.skinning=st.skinning,pt.morphTargets=st.morphTargets,pt.morphNormals=st.morphNormals,pt.morphColors=st.morphColors,pt.morphTargetsCount=st.morphTargetsCount,pt.numClippingPlanes=st.numClippingPlanes,pt.numIntersection=st.numClipIntersection,pt.vertexAlphas=st.vertexAlphas,pt.vertexTangents=st.vertexTangents,pt.toneMapping=st.toneMapping}function pn(U,st,pt,xt,ot){st.isScene!==!0&&(st=I),bt.resetTextureUnits();let At=st.fog,Bt=xt.isMeshStandardMaterial?st.environment:null,Xt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Js,Ht=(xt.isMeshStandardMaterial?lt:mt).get(xt.envMap||Bt),Qt=xt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,se=!!pt.attributes.tangent&&(!!xt.normalMap||xt.anisotropy>0),Jt=!!pt.morphAttributes.position,xe=!!pt.morphAttributes.normal,Ce=!!pt.morphAttributes.color,He=fs;xt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(He=_.toneMapping);let Ue=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,De=Ue!==void 0?Ue.length:0,Kt=ft.get(xt),ze=p.state.lights;if(ut===!0&&(W===!0||U!==M)){let Tn=U===M&&xt.id===y;St.setState(xt,U,Tn)}let ve=!1;xt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==ze.state.version||Kt.outputColorSpace!==Xt||ot.isBatchedMesh&&Kt.batching===!1||!ot.isBatchedMesh&&Kt.batching===!0||ot.isBatchedMesh&&Kt.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&Kt.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&Kt.instancing===!1||!ot.isInstancedMesh&&Kt.instancing===!0||ot.isSkinnedMesh&&Kt.skinning===!1||!ot.isSkinnedMesh&&Kt.skinning===!0||ot.isInstancedMesh&&Kt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Kt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Kt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Kt.instancingMorph===!1&&ot.morphTexture!==null||Kt.envMap!==Ht||xt.fog===!0&&Kt.fog!==At||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==St.numPlanes||Kt.numIntersection!==St.numIntersection)||Kt.vertexAlphas!==Qt||Kt.vertexTangents!==se||Kt.morphTargets!==Jt||Kt.morphNormals!==xe||Kt.morphColors!==Ce||Kt.toneMapping!==He||Kt.morphTargetsCount!==De)&&(ve=!0):(ve=!0,Kt.__version=xt.version);let Gn=Kt.currentProgram;ve===!0&&(Gn=me(xt,st,ot));let Sr=!1,Hn=!1,Lo=!1,ke=Gn.getUniforms(),ri=Kt.uniforms;if(K.useProgram(Gn.program)&&(Sr=!0,Hn=!0,Lo=!0),xt.id!==y&&(y=xt.id,Hn=!0),Sr||M!==U){K.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),ke.setValue(D,"projectionMatrix",U.projectionMatrix),ke.setValue(D,"viewMatrix",U.matrixWorldInverse);let In=ke.map.cameraPosition;In!==void 0&&In.setValue(D,H.setFromMatrixPosition(U.matrixWorld)),$.logarithmicDepthBuffer&&ke.setValue(D,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(xt.isMeshPhongMaterial||xt.isMeshToonMaterial||xt.isMeshLambertMaterial||xt.isMeshBasicMaterial||xt.isMeshStandardMaterial||xt.isShaderMaterial)&&ke.setValue(D,"isOrthographic",U.isOrthographicCamera===!0),M!==U&&(M=U,Hn=!0,Lo=!0)}if(ot.isSkinnedMesh){ke.setOptional(D,ot,"bindMatrix"),ke.setOptional(D,ot,"bindMatrixInverse");let Tn=ot.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),ke.setValue(D,"boneTexture",Tn.boneTexture,bt))}ot.isBatchedMesh&&(ke.setOptional(D,ot,"batchingTexture"),ke.setValue(D,"batchingTexture",ot._matricesTexture,bt),ke.setOptional(D,ot,"batchingIdTexture"),ke.setValue(D,"batchingIdTexture",ot._indirectTexture,bt),ke.setOptional(D,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ke.setValue(D,"batchingColorTexture",ot._colorsTexture,bt));let oi=pt.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&Tt.update(ot,pt,Gn),(Hn||Kt.receiveShadow!==ot.receiveShadow)&&(Kt.receiveShadow=ot.receiveShadow,ke.setValue(D,"receiveShadow",ot.receiveShadow)),xt.isMeshGouraudMaterial&&xt.envMap!==null&&(ri.envMap.value=Ht,ri.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),xt.isMeshStandardMaterial&&xt.envMap===null&&st.environment!==null&&(ri.envMapIntensity.value=st.environmentIntensity),Hn&&(ke.setValue(D,"toneMappingExposure",_.toneMappingExposure),Kt.needsLights&&Sn(ri,Lo),At&&xt.fog===!0&&_t.refreshFogUniforms(ri,At),_t.refreshMaterialUniforms(ri,xt,k,V,p.state.transmissionRenderTarget[U.id]),lo.upload(D,Oe(Kt),ri,bt)),xt.isShaderMaterial&&xt.uniformsNeedUpdate===!0&&(lo.upload(D,Oe(Kt),ri,bt),xt.uniformsNeedUpdate=!1),xt.isSpriteMaterial&&ke.setValue(D,"center",ot.center),ke.setValue(D,"modelViewMatrix",ot.modelViewMatrix),ke.setValue(D,"normalMatrix",ot.normalMatrix),ke.setValue(D,"modelMatrix",ot.matrixWorld),xt.isShaderMaterial||xt.isRawShaderMaterial){let Tn=xt.uniformsGroups;for(let In=0,Fh=Tn.length;In<Fh;In++){let Gs=Tn[In];ee.update(Gs,Gn),ee.bind(Gs,Gn)}}return Gn}function Sn(U,st){U.ambientLightColor.needsUpdate=st,U.lightProbe.needsUpdate=st,U.directionalLights.needsUpdate=st,U.directionalLightShadows.needsUpdate=st,U.pointLights.needsUpdate=st,U.pointLightShadows.needsUpdate=st,U.spotLights.needsUpdate=st,U.spotLightShadows.needsUpdate=st,U.rectAreaLights.needsUpdate=st,U.hemisphereLights.needsUpdate=st}function si(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(U,st,pt){let xt=ft.get(U);xt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,xt.__autoAllocateDepthBuffer===!1&&(xt.__useRenderToTexture=!1),ft.get(U.texture).__webglTexture=st,ft.get(U.depthTexture).__webglTexture=xt.__autoAllocateDepthBuffer?void 0:pt,xt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,st){let pt=ft.get(U);pt.__webglFramebuffer=st,pt.__useDefaultFramebuffer=st===void 0};let Mi=D.createFramebuffer();this.setRenderTarget=function(U,st=0,pt=0){C=U,S=st,T=pt;let xt=!0,ot=null,At=!1,Bt=!1;if(U){let Ht=ft.get(U);if(Ht.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(D.FRAMEBUFFER,null),xt=!1;else if(Ht.__webglFramebuffer===void 0)bt.setupRenderTarget(U);else if(Ht.__hasExternalTextures)bt.rebindTextures(U,ft.get(U.texture).__webglTexture,ft.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Jt=U.depthTexture;if(Ht.__boundDepthTexture!==Jt){if(Jt!==null&&ft.has(Jt)&&(U.width!==Jt.image.width||U.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(U)}}let Qt=U.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Bt=!0);let se=ft.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(se[st])?ot=se[st][pt]:ot=se[st],At=!0):U.samples>0&&bt.useMultisampledRTT(U)===!1?ot=ft.get(U).__webglMultisampledFramebuffer:Array.isArray(se)?ot=se[pt]:ot=se,A.copy(U.viewport),P.copy(U.scissor),O=U.scissorTest}else A.copy(F).multiplyScalar(k).floor(),P.copy(Y).multiplyScalar(k).floor(),O=rt;if(pt!==0&&(ot=Mi),K.bindFramebuffer(D.FRAMEBUFFER,ot)&&xt&&K.drawBuffers(U,ot),K.viewport(A),K.scissor(P),K.setScissorTest(O),At){let Ht=ft.get(U.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ht.__webglTexture,pt)}else if(Bt){let Ht=st;for(let Qt=0;Qt<U.textures.length;Qt++){let se=ft.get(U.textures[Qt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Qt,se.__webglTexture,pt,Ht)}}else if(U!==null&&pt!==0){let Ht=ft.get(U.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ht.__webglTexture,pt)}y=-1},this.readRenderTargetPixels=function(U,st,pt,xt,ot,At,Bt,Xt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=ft.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ht=Ht[Bt]),Ht){K.bindFramebuffer(D.FRAMEBUFFER,Ht);try{let Qt=U.textures[Xt],se=Qt.format,Jt=Qt.type;if(!$.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=U.width-xt&&pt>=0&&pt<=U.height-ot&&(U.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xt),D.readPixels(st,pt,xt,ot,Wt.convert(se),Wt.convert(Jt),At))}finally{let Qt=C!==null?ft.get(C).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(U,st,pt,xt,ot,At,Bt,Xt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=ft.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ht=Ht[Bt]),Ht)if(st>=0&&st<=U.width-xt&&pt>=0&&pt<=U.height-ot){K.bindFramebuffer(D.FRAMEBUFFER,Ht);let Qt=U.textures[Xt],se=Qt.format,Jt=Qt.type;if(!$.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,xe),D.bufferData(D.PIXEL_PACK_BUFFER,At.byteLength,D.STREAM_READ),U.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xt),D.readPixels(st,pt,xt,ot,Wt.convert(se),Wt.convert(Jt),0);let Ce=C!==null?ft.get(C).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,Ce);let He=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await lp(D,He,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,xe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,At),D.deleteBuffer(xe),D.deleteSync(He),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,st=null,pt=0){let xt=Math.pow(2,-pt),ot=Math.floor(U.image.width*xt),At=Math.floor(U.image.height*xt),Bt=st!==null?st.x:0,Xt=st!==null?st.y:0;bt.setTexture2D(U,0),D.copyTexSubImage2D(D.TEXTURE_2D,pt,0,0,Bt,Xt,ot,At),K.unbindTexture()};let br=D.createFramebuffer(),Do=D.createFramebuffer();this.copyTextureToTexture=function(U,st,pt=null,xt=null,ot=0,At=null){At===null&&(ot!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=ot,ot=0):At=0);let Bt,Xt,Ht,Qt,se,Jt,xe,Ce,He,Ue=U.isCompressedTexture?U.mipmaps[At]:U.image;if(pt!==null)Bt=pt.max.x-pt.min.x,Xt=pt.max.y-pt.min.y,Ht=pt.isBox3?pt.max.z-pt.min.z:1,Qt=pt.min.x,se=pt.min.y,Jt=pt.isBox3?pt.min.z:0;else{let oi=Math.pow(2,-ot);Bt=Math.floor(Ue.width*oi),Xt=Math.floor(Ue.height*oi),U.isDataArrayTexture?Ht=Ue.depth:U.isData3DTexture?Ht=Math.floor(Ue.depth*oi):Ht=1,Qt=0,se=0,Jt=0}xt!==null?(xe=xt.x,Ce=xt.y,He=xt.z):(xe=0,Ce=0,He=0);let De=Wt.convert(st.format),Kt=Wt.convert(st.type),ze;st.isData3DTexture?(bt.setTexture3D(st,0),ze=D.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(bt.setTexture2DArray(st,0),ze=D.TEXTURE_2D_ARRAY):(bt.setTexture2D(st,0),ze=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,st.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,st.unpackAlignment);let ve=D.getParameter(D.UNPACK_ROW_LENGTH),Gn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Sr=D.getParameter(D.UNPACK_SKIP_PIXELS),Hn=D.getParameter(D.UNPACK_SKIP_ROWS),Lo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,se),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Jt);let ke=U.isDataArrayTexture||U.isData3DTexture,ri=st.isDataArrayTexture||st.isData3DTexture;if(U.isDepthTexture){let oi=ft.get(U),Tn=ft.get(st),In=ft.get(oi.__renderTarget),Fh=ft.get(Tn.__renderTarget);K.bindFramebuffer(D.READ_FRAMEBUFFER,In.__webglFramebuffer),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fh.__webglFramebuffer);for(let Gs=0;Gs<Ht;Gs++)ke&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.get(U).__webglTexture,ot,Jt+Gs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.get(st).__webglTexture,At,He+Gs)),D.blitFramebuffer(Qt,se,Bt,Xt,xe,Ce,Bt,Xt,D.DEPTH_BUFFER_BIT,D.NEAREST);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ot!==0||U.isRenderTargetTexture||ft.has(U)){let oi=ft.get(U),Tn=ft.get(st);K.bindFramebuffer(D.READ_FRAMEBUFFER,br),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,Do);for(let In=0;In<Ht;In++)ke?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,oi.__webglTexture,ot,Jt+In):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,oi.__webglTexture,ot),ri?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tn.__webglTexture,At,He+In):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tn.__webglTexture,At),ot!==0?D.blitFramebuffer(Qt,se,Bt,Xt,xe,Ce,Bt,Xt,D.COLOR_BUFFER_BIT,D.NEAREST):ri?D.copyTexSubImage3D(ze,At,xe,Ce,He+In,Qt,se,Bt,Xt):D.copyTexSubImage2D(ze,At,xe,Ce,Qt,se,Bt,Xt);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ri?U.isDataTexture||U.isData3DTexture?D.texSubImage3D(ze,At,xe,Ce,He,Bt,Xt,Ht,De,Kt,Ue.data):st.isCompressedArrayTexture?D.compressedTexSubImage3D(ze,At,xe,Ce,He,Bt,Xt,Ht,De,Ue.data):D.texSubImage3D(ze,At,xe,Ce,He,Bt,Xt,Ht,De,Kt,Ue):U.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,At,xe,Ce,Bt,Xt,De,Kt,Ue.data):U.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,At,xe,Ce,Ue.width,Ue.height,De,Ue.data):D.texSubImage2D(D.TEXTURE_2D,At,xe,Ce,Bt,Xt,De,Kt,Ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,ve),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Gn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Sr),D.pixelStorei(D.UNPACK_SKIP_ROWS,Hn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Lo),At===0&&st.generateMipmaps&&D.generateMipmap(ze),K.unbindTexture()},this.initRenderTarget=function(U){ft.get(U).__webglFramebuffer===void 0&&bt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?bt.setTextureCube(U,0):U.isData3DTexture?bt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?bt.setTexture2DArray(U,0):bt.setTexture2D(U,0),K.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,K.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var ti={};Y0(ti,{bake:()=>uo,box:()=>H2,canvasTex:()=>Fa,cyl:()=>xh,group:()=>On,mat:()=>Ki,mesh:()=>Qn,pipe:()=>X2,releaseCache:()=>Oa,ring:()=>W2});var Na=new B;function pi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Na.copy(t),Na[n]=0,Na.normalize();let l=.5*o/(o+a),h=1-Na.angleTo(i)/c;return Math.sign(Na[e])===1?h*l:a/(o+a)+l+l*(1-h)}var dh=class i extends Un{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new B,l=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new B,g=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[b+0]=pi(x,l,"z","y",r,n),d[b+1]=1-pi(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[b+0]=1-pi(x,l,"z","y",r,n),d[b+1]=1-pi(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[b+0]=1-pi(x,l,"x","z",r,t),d[b+1]=pi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[b+0]=1-pi(x,l,"x","z",r,t),d[b+1]=1-pi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[b+0]=1-pi(x,l,"x","y",r,t),d[b+1]=1-pi(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[b+0]=pi(x,l,"x","y",r,t),d[b+1]=1-pi(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ph=new Map,mh=new Map;function gh(i,t){return ph.has(i)||ph.set(i,t()),ph.get(i)}function Ki(i,t=.24,e=.39){let n=[i,t,e].join(":");return mh.has(n)||mh.set(n,new We({color:i,metalness:t,roughness:e})),mh.get(n)}function On(i,t=0,e=0,n=0){let s=new li;return s.position.set(t,e,n),i.add(s),s}function Qn(i,t,e,n,s,r){let o=new oe(r,t);return o.position.set(e,n,s),i.add(o),o}function H2(i,t,e,n,s,r,o,a,c=0){let l=c?gh(["r",r,o,a,c].join(),()=>new dh(r,o,a,1,c)):gh("box",()=>new Un),h=Qn(i,t,e,n,s,l);return c||h.scale.set(r,o,a),h}function xh(i,t,e,n,s,r,o,a=40,c=r){let l=gh(["cyl",a,c/r].join(),()=>new fn(c/r,1,1,a)),h=Qn(i,t,e,n,s,l);return h.scale.set(r,o,r),h}function W2(i,t,e,n,s,r,o){let a=gh(["ring",r,o].join(),()=>new va(r,o,8,r>.4?64:32)),c=Qn(i,t,e,n,s,a);return c.rotation.x=Math.PI/2,c}function X2(i,t,e,n){let s=e.map(o=>o.isVector3?o:new B(...o)),r=new Xi(s);return Qn(i,t,0,0,0,new qi(r,Math.max(12,e.length*4),n,8,!1))}function Fa(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ca(n);return s.colorSpace=je,s.anisotropy=4,s}function uo(i){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),e=new Map;i.traverseVisible(n=>{if(!n.isMesh||n.isInstancedMesh||Array.isArray(n.material)||n.userData.dynamic)return;let s=n.material;e.has(s)||e.set(s,[]),e.get(s).push(n)});for(let[n,s]of e){if(s.length<2)continue;let r=0,o=0;for(let{geometry:x}of s)r+=x.attributes.position.count,o+=x.index?x.index.count:x.attributes.position.count;let a=new Float32Array(r*3),c=new Float32Array(r*3),l=new Float32Array(r*2),h=r>65535?new Uint32Array(o):new Uint16Array(o),u=new B,f=new ge,d=new ce;r=o=0;for(let x of s){let g=x.geometry;f.multiplyMatrices(t,x.matrixWorld),d.getNormalMatrix(f),g.attributes.normal||g.computeVertexNormals();let p=g.attributes.position.count;for(let b=0;b<p;b++)u.fromBufferAttribute(g.attributes.position,b).applyMatrix4(f).toArray(a,(r+b)*3),u.fromBufferAttribute(g.attributes.normal,b).applyNormalMatrix(d).toArray(c,(r+b)*3),g.attributes.uv&&(l[(r+b)*2]=g.attributes.uv.getX(b),l[(r+b)*2+1]=g.attributes.uv.getY(b));for(let b=0,v=g.index?g.index.count:p;b<v;b++)h[o++]=r+(g.index?g.index.getX(b):b);r+=p,x.removeFromParent()}let m=new ne;m.setAttribute("position",new pe(a,3)),m.setAttribute("normal",new pe(c,3)),m.setAttribute("uv",new pe(l,2)),m.setIndex(new pe(h,1)),Qn(i,n,0,0,0,m)}i.traverse(n=>{n.isMesh&&(n.castShadow=!n.material.transparent,n.receiveShadow=!0)})}function Oa(){ph.clear(),mh.clear()}var _h=["x","y","z"],gi=Number.isFinite,za=(i,t,e)=>Math.max(t,Math.min(e,i)),vh=(i,t,e=0)=>za(gi(t)?Math.round(t):e,0,i-1),q2=i=>gi(i)?i===0?"0":Math.abs(i)<.001||Math.abs(i)>=1e5?i.toExponential(3).replace(/\.?0+e/,"e"):String(+i.toPrecision(5)):"—",mi=(i,t,e)=>({name:i,value:q2(t),unit:e}),uf=(...i)=>new B(...i),qp=[{status:"moving",name:"运动中",color:"#155ad7",symbol:"●"},{status:"escaped",name:"已逸出",color:"#078b61",symbol:"◆"},{status:"wall",name:"已撞壁",color:"#d64432",symbol:"■"},{status:"remaining",name:"留在腔内",color:"#63748f",symbol:"○"}];function ka(i,t,e,n=0){return e.name=t,e.renderOrder=n,i.add(e),e}function Zp(i){return new ne().setAttribute("position",new pe(i,3))}function yh(i,t,e,n,s,r){let o=Zp(e instanceof Float32Array?e:Float32Array.from(e)),a=new _n({color:n,opacity:s,transparent:!0,depthWrite:!1,toneMapped:!1});return ka(i,t,new Nn(o,a),r)}function Ba(i,t,e,n,s=0){let r=new fe({side:Le,toneMapped:!1,...n});return ka(i,t,new oe(e,r),s)}function Y2(i){let t=i.type==="cells",e=t?2:3,n=[1/0,1/0,t?0:1/0],s=[-1/0,-1/0,t?0:-1/0],r=0;for(let S of t?[i.cells]:i.paths)for(let T of S){r++;for(let C=0;C<e;C++){let y=T[_h[C]];if(!gi(y))throw new RangeError("局部场坐标需要有限数值");n[C]=Math.min(n[C],y),s[C]=Math.max(s[C],y)}}if(!r||r>2e4)throw new RangeError("请选择 1 至 20,000 条采样");let o=n.map((S,T)=>S===s[T]?S:S/2+s[T]/2),a=s.map((S,T)=>Math.max(S-o[T],o[T]-n[T])),c=Math.max(...a),l=Math.max(Number.MIN_VALUE,(c||.5)/3),h=a.map((S,T)=>t&&T===2?0:Math.max(.88,S/l+.29)),u=Object.fromEntries(_h.map((S,T)=>[S,[n[T],s[T]]])),f=_h.slice(0,e).map(S=>S.toUpperCase());function d(S,T,C){S[T]=(C.x-o[0])/l,S[T+1]=(C.y-o[1])/l,S[T+2]=t?0:(C.z-o[2])/l}let m=([S,T,C=0])=>[(S-o[0])/l,(T-o[1])/l,t?0:(C-o[2])/l],x=([S,T,C=0])=>[o[0]+S*l,o[1]+T*l,t?0:o[2]+C*l],g=t?[.13,-.28,1]:h[2]>h[0]*1.3?[1,.35,.52]:[.49,.38,1],p=uf(g[2],0,-g[0]).normalize(),b=uf(...g).normalize().cross(p),v=S=>2*(Math.abs(S.x)*h[0]+Math.abs(S.y)*h[1]+Math.abs(S.z)*h[2])+.98,_={focus:[0,0,0],dir:g,size:v(b),width:v(p)},w={type:i.type,bounds:u,axes:f,axisUnit:"mm",center_mm:o,mmPerUnit:l,samples:r,registered:!1};return{half:h,plane:t,dims:e,camera:_,right:p,up:b,base:w,write:d,toScene:m,fromScene:x}}function Z2(i,t){let{half:e,dims:n,plane:s,base:r,right:o,up:a}=t,[c,l,h]=e,u=[],f=[],d=[],m=[-c,-l,-h],x=(M,A,P)=>{let O=M.slice();return O[A]=P,O},g=[],p={},b=r.mmPerUnit,v=10**Math.floor(Math.log10(b)),_=[1,2,2.5,5,10].map(M=>M*v).filter(M=>gi(M)&&M>0),w=_.reduce((M,A)=>Math.abs(Math.log(A/b))<Math.abs(Math.log(M/b))?A:M,_[0]||b);r.tickStep_mm=w;let S=s?new Te(2*c,2*l):new Un(2*c,2*l,2*h),T=Ba(i,"import:reference",S,{transparent:!0,depthWrite:!1,color:s?11391463:8167871,opacity:s?.16:.096,side:s?Le:Qe},-15);s&&(T.position.z=-.006);let C=[[[0,1,1,0],[0,0,1,1]],[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]],[[0,1,1,1],[1,1,0,0],[0,0,1,0]]];function y(M,A){let P=(O,E)=>uf(...A).addScaledVector(o,(O-.5)*.155).addScaledVector(a,(E-.5)*.21);for(let[O,E,z,X]of C[M]){let V=P(O,E),k=P(z,X),Z=(z-O)*.155,J=(X-E)*.21,F=o.clone().multiplyScalar(J).addScaledVector(a,-Z).normalize().multiplyScalar(.016),Y=V.clone().add(F),rt=V.clone().sub(F),it=k.clone().add(F),ut=k.clone().sub(F);for(let W of[Y,rt,it,rt,ut,it])d.push(W.x,W.y,W.z)}}for(let M=0;M<n;M++){let A=(M+1)%n,P=(M+2)%n;for(let Z=0;Z<(s?2:4);Z++){let J=m.slice();Z&1&&(J[A]=e[A]),Z&2&&(J[P]=e[P]),u.push(...J,...x(J,M,e[M]))}f.push(...m,...x(m,M,e[M]+.14));let O=_h[M],E=p[O]=[],z=r.center_mm[M],X=-(z%w)/b,V=w/b,k=Math.ceil(e[M]*2/V)+2;for(let Z=-k;Z<=k;Z++){let J=X+Z*.5*V;if(Math.abs(J)>e[M])continue;let F=x(m,M,J),Y=M===0?1:0;if(f.push(...F,...x(F,Y,F[Y]-(Z%2?.065:.108))),Z%2===0){let rt=z+J*b;gi(rt)&&E.push({value:Math.abs(rt)<w*1e-13?0:rt,at:F});for(let it=0;it<n;it++)it!==M&&g.push(...F,...x(F,it,e[it]))}}y(M,x(m,M,e[M]+.32))}r.ticks=p,yh(i,"import:grid",g,6984372,.25,-12),yh(i,"import:edges",u,5536674,.53,-10),yh(i,"import:axes",f,1197678,.96,-8),Ba(i,"import:labels",Zp(Float32Array.from(d)),{color:1326956,transparent:!0,depthWrite:!1},-6)}function jp(i=0,t="#ffffff",e=!0){let s=new Uint8Array(9216),r=[1,3,5].map(a=>parseInt(t.slice(a,a+2),16));for(let a=0;a<48;a++)for(let c=0;c<48;c++){let l=Math.abs((c+.5)*2/48-1),h=Math.abs((a+.5)*2/48-1),u=i===1?l+h:i===2?Math.max(l,h)/.88:Math.hypot(l,h),f=i===3?Math.max(u,1.46-u):u,d=(c+48*a)*4;for(let m=0;m<3;m++)s[d+m]=e&&u>.8?255:r[m];s[d+3]=Math.round(za((1-f)*48*.5,0,1)*255)}let o=new Wi(s,48,48);return o.magFilter=o.minFilter=un,o.colorSpace=je,o.needsUpdate=!0,o}function j2(i,t,e){let{times:n,paths:s}=e,r=n.length;if(!r||!s.length||s.length>1200)throw new RangeError("需要 1 至 1,200 条颗粒轨迹");let o=n[0],a=n[r-1],c=[o,a],l=Float64Array.from(n,w=>(w-o)/(a-o||1)),h=new Map(n.map((w,S)=>[w,S])),u=new Uint32Array(r);for(let w of s)for(let S=1;S<w.length;S++)u[h.get(w[S].t)]++;let f=new Uint32Array(r);for(let w=1;w<r;w++)f[w]=u[w-1],u[w]+=u[w-1];let d=new Float32Array(6*u[r-1]);for(let w of s)for(let S=1;S<w.length;S++){let T=6*f[h.get(w[S].t)]++;t.write(d,T,w[S-1]),t.write(d,T+3,w[S])}let m=d.length?yh(i,"import:trails",d,3368862,.64,1):null,x=qp.map(({status:w,color:S},T)=>{let C=new pe(new Float32Array(s.length*3),3).setUsage(yn),y=new ne().setAttribute("position",C),M=new Qr({map:jp(T,S),size:T===1?13:11,sizeAttenuation:!1,transparent:!0,depthWrite:!1,toneMapped:!1,alphaTest:.08}),A=ka(i,"import:"+w,new Qs(y,M),3);return A.frustumCulled=!1,{status:w,attr:C,g:y,obj:A,count:0}}),g=Object.fromEntries(x.map(w=>[w.status,w])),p=(w=e.i)=>l[vh(r,w)],b=-1,v;function _(w){let S;if(gi(w)){let P=za(w,0,1),O=P+P*Number.EPSILON*2,E=0,z=r;for(;E<z;){let X=E+z>>>1;l[X]<=O?E=X+1:z=X}S=Math.max(0,E-1)}else S=vh(r,e.i);if(b===S)return v;b=S;let T=n[S];m&&m.geometry.setDrawRange(0,2*u[S]);for(let P of x)P.count=0;let C=0,y=1/0,M=0;for(let P of s){let O=0,E=P.length;for(;O<E;){let V=O+E>>>1;P[V].t<=T?O=V+1:E=V}if(!O)continue;let z=P[O-1],X=g[z.status];t.write(X.attr.array,X.count*3,z),X.count++,C++,y=Math.min(y,z.d),M=Math.max(M,z.d)}let A={};for(let P of x)A[P.status]=P.count,P.obj.visible=P.count>0,P.g.setDrawRange(0,P.count),P.count&&(P.attr.clearUpdateRanges(),P.attr.addUpdateRange(0,P.count*3),P.attr.needsUpdate=!0);return v={...t.base,title:"颗粒轨迹 · 文件坐标",layer:"status",legend:qp,index:S,length:r,time_s:T,timeRange:c,range:c,valueUnit:"s",visible:C,counts:A,segments:u[S],diameterRange_um:C?[y,M]:null,values:[mi("采样时刻",T,"s"),mi("已出现",C,"颗"),mi("运动中",A.moving,"颗"),mi("已逸出",A.escaped,"颗"),mi("已撞壁",A.wall,"颗"),mi("留在腔内",A.remaining,"颗")],note:"三轴共用毫米比例。标记按记录时刻更新，符号尺寸仅用于辨认。"},v}return{update:_,progress:p,meta:w=>gi(w)?_(w):v}}function Jp(){let i=0,t=0;return{add(e){let n=e-t,s=i+n;t=s-i-n,i=s},get value(){return i}}}function Yp(i,t,e){let n=new Float64Array(i.length),s=Jp(),r=0;for(let h=0;h<i.length;h++){let u=i[h],f=t?u.e*u.a:u.e;n[h]=f,f>n[r]&&(r=h),s.add(f*u.area)}let o=e||[0,n[r]],a=new Float32Array(i.length*3),c=new qt,l=[0,1];for(let h=0;h<i.length;h++){let[u,f,d]=ic("flux",n[h]/(o[1]||1),l);c.setRGB(u/255,f/255,d/255,je).toArray(a,3*h)}return{values:n,colors:a,peak:r,range:o,power:s.value,absorbed:t}}function J2(i,t,e){let{cells:n}=e,s=n.length,r=Jp(),o=Yp(n,!1),a=n.every(S=>gi(S.a))?Yp(n,!0,o.range):null,c=za(.84*Math.sqrt(4*t.half[0]*t.half[1]/s),.033,.46),l=new fe({map:jp(0,"#ffffff",!1),alphaTest:.46,side:Le,toneMapped:!1}),h=ka(i,"import:cells",new jn(new Te(1,1),l,s));h.instanceColor=new Ks(new Float32Array(s*3),3).setUsage(yn);let u=new ge().makeScale(c,c,1),f=[0,0,0];for(let S=0;S<s;S++)r.add(n[S].area),t.write(f,0,n[S]),h.setMatrixAt(S,u.setPosition(...f));h.instanceMatrix.needsUpdate=!0;let d=ka(i,"import:selection",new li),m=Math.max(.113,c*.58),x={transparent:!0,depthTest:!1,depthWrite:!1},g=Ba(d,"import:selected-value",new hs(c/2,32),{...x},4);Ba(d,"import:halo",new no(m*.83,m*1.36,44),{...x,color:16777215},5),Ba(d,"import:target",new no(m*.986,m*1.24,44),{...x,color:1059664},6);let p=()=>e.absorb&&a?a:o,b=(S=e.i)=>vh(s,S,p().peak)/(s-1||1),v,_;function w(S){let T=p(),C=gi(S)?Math.round(za(S,0,1)*(s-1)):vh(s,e.i,T.peak);if(T===v&&C===_?.index)return _;T!==v&&(h.instanceColor.array.set(T.colors),h.instanceColor.needsUpdate=!0,v=T);let y=n[C];t.write(f,0,y),d.position.set(...f),g.material.color.fromArray(T.colors,3*C);let M={index:C,id:y.id,x_mm:y.x,y_mm:y.y,area_m2:y.area,incident_W_m2:y.e,absorptance:y.a,absorbed_W_m2:a?.values[C]??null,value:T.values[C],power_W:T.values[C]*y.area};return _={...t.base,index:C,length:s,layer:"flux",valueUnit:"W/m²",range:T.range,peakIndex:T.peak,peakValue:T.values[T.peak],selected:M,totalArea_m2:r.value,canAbsorb:!!a,absorb:T.absorbed,incoming_W:o.power,absorbed_W:a?.power??null,integral_W:T.power,title:T.absorbed?"面元吸收热流密度":"面元入射辐照度",values:[mi("X 坐标",y.x,"mm"),mi("Y 坐标",y.y,"mm"),mi("面元面积",y.area,"m²"),mi("吸收率",gi(y.a)?100*y.a:null,gi(y.a)?"%":""),mi(T.absorbed?"吸收热流密度":"入射辐照度",T.values[C],"W/m²"),mi(T.absorbed?"面元吸收功率":"面元入射功率",M.power_W,"W")],note:"点位取自文件的 X–Y 平面，大小只用于辨认。"+(a?"两层共用入射辐照度色标，积分采用原始面积。":"缺少吸收率，仅显示入射辐照度。")},_}return{update:w,progress:b,meta:S=>gi(S)?w(S):_}}function $p(i,t,e){if(!i?.isObject3D||!["cells","particles"].includes(e?.type))throw new TypeError("局部场需要颗粒轨迹或面元表");let n=Y2(e),s=new li;s.name="import:"+e.type+"-frame",s.userData.annotation=!0,s.userData.center_mm=n.base.center_mm,s.userData.mmPerUnit=n.base.mmPerUnit,Z2(s,n);let r=n.plane?J2(s,n,e):j2(s,n,e);r.update(),i.add(s);function o(){s.removeFromParent(),s.traverse(a=>{a.isInstancedMesh&&a.dispose(),a.geometry?.dispose(),a.material?.map?.dispose(),a.material?.dispose()}),s.clear()}return{...r,layers:()=>[],camera:n.camera,root:s,dispose:o,toScene:n.toScene,fromScene:n.fromScene}}var Mn=2*Math.PI,ei=Math.PI/2,xi=(i,t,e)=>ue.smoothstep(i,t,e),bh=(i,t,e)=>new B(i,t,e),$2=bh(0,1,0),Kp=i=>({tin:i.mat(14214382,.93,.147),steel:i.mat(12701145,.71,.247),light:i.mat(15266293,.52,.257),slate:i.mat(5861767,.62,.29),navy:i.mat(1195897,.47,.33),gun:i.mat(2505037,.49,.37),dark:i.mat(1056298,.23,.48),copper:i.mat(12346679,.68,.324),gold:i.mat(14786882,.67,.28),ceramic:i.mat(3050662,.31,.251),aqua:Di(36770),green:Di(4911811),orange:Di(16093745),ink:Di(3562873)});function Di(i,t=1){return new fe({color:i,transparent:t<1,opacity:t,depthWrite:t===1,toneMapped:!1})}function Qi(i,t,e,n,s,r=.013,o=10){let a=bh(...n),c=bh(...s),l=a.clone().lerp(c,.5),h=i.cyl(t,e,...l.toArray(),r,a.distanceTo(c),o);return h.quaternion.setFromUnitVectors($2,c.sub(a).normalize()),h}function go(i,t,e,n,s,r,o,a=.023){let c=i.group(t,n,s,r),l=Math.min(.155,o*.33);return i.cyl(c,e,0,(o-l)*.5,0,a,o-l,12),i.cyl(c,e,0,o-l*.5,0,a*2.7,l,14,1e-4),c}function Va(i,t,e,n,s=1.365,r=44){let o=n.map(([l,h])=>new yt(l,h)),a=new $n([...o,o[0].clone()],r,s,Mn-2*s);if(a.normalizeNormals(),i.mesh(t,e,0,0,0,a),!s)return;let c=Ai.triangulateShape(o,[]).flat();for(let l of[s,Mn-s]){let h=n.map(([f,d])=>bh(f*Math.sin(l),d,f*Math.cos(l))),u=new ne().setFromPoints(h);u.setIndex(l===s?c.slice():c.slice().reverse()),u.computeVertexNormals(),i.mesh(t,e,0,0,0,u)}}function Bn(i,t,e,n,s,r,o,a=1.365){let c=n-s/2,l=n+s/2,h=Math.min(.019,s*.234,(r-o)*.278);Va(i,t,e,[[r-h,c],[r,c+h],[r,l-h],[r-h,l],[o,l],[o,c]],a)}function ff(i,t,e,n,s,r=32){let o=new Float64Array(s+1),a=n/s,c=(s+1)*r,l=new pe(new Float32Array((c+2)*3),3),h=new pe(new Float32Array(l.array.length),3);l.setUsage(yn),h.setUsage(yn);let u=new ne,f=[],d=[],m=[];for(let p=0;p<r;p++){d.push(Math.cos(Mn*p/r)),m.push(Math.sin(Mn*p/r));let b=(p+1)%r;f.push(c,b,p,c+1,c-r+p,c-r+b);for(let v=0;v<s;v++){let _=v*r+p,w=v*r+(p+1)%r;f.push(_,w,_+r,w,w+r,_+r)}}h.setXYZ(c,-1,0,0),h.setXYZ(c+1,1,0,0),u.setAttribute("position",l),u.setAttribute("normal",h),u.setIndex(f);let x=i.mesh(t,e,0,0,0,u);x.frustumCulled=!1;function g(p,b=0){let v=0,_=s,w=0;for(let y=0;y<=s;y++){let M=o[y]=Math.max(0,p(y*a-.5*n));M>0&&(_=Math.min(y,_),w=y),y&&(v+=(M*M+M*o[y-1]+o[y-1]*o[y-1])*a/3)}let S=a*Math.max(0,_-1)-n*.5,T=a*Math.min(s,w+1)-n*.5;l.setXYZ(c,S,0,0),l.setXYZ(c+1,T,0,0);let C=b&&v?Math.sqrt(b/v):1;for(let y=0;y<=s;y++){let M=ue.clamp(y*a-.5*n,S,T),A=o[y]*C,P=(o[Math.min(s,y+1)]-o[Math.max(0,y-1)])*C/(y===0||y===s?a:2*a),O=1/Math.hypot(1,P);for(let E=0;E<r;E++){let z=y*r+E;l.setXYZ(z,M,A*d[E],A*m[E]),h.setXYZ(z,-P*O,d[E]*O,m[E]*O)}}l.needsUpdate=h.needsUpdate=!0}return{obj:x,fill:g}}function K2(i,t,e){let{box:n,cyl:s,pipe:r,group:o,mesh:a}=t,c=o(i),l=o(c,-2.61,0,0),h=-1.509;Va(t,l,e.steel,[[.278,-1.013],[.426,-.942],[1.09,-.437],[1.171,-.237],[1.171,1.828],[1.063,1.828],[1.063,-.229],[1.004,-.349],[.353,-.844],[.219,-.89],[.219,-1.013]]),Va(t,l,e.dark,[[.21,-1.013],[.261,-.948],[1.012,-.344],[1.061,-.225],[1.061,1.812],[1.009,1.812],[1.009,-.212],[.965,-.301],[.144,-.922],[.144,-1.013]]),Va(t,l,e.tin,[[1e-4,-1.028],[.141,-1.028],[.141,-.92],[.963,-.298],[1.007,-.213],[1.007,.682],[.959,.632],[.823,.604],[1e-4,.604]],1.217,72);for(let T=0;T<6;T++)Bn(t,l,T%2?e.gold:e.copper,-.154+T*.275,.137,1.227,1.166);Bn(t,l,e.navy,-.231,.196,1.269,1.169),Bn(t,l,e.slate,1.481,.226,1.243,1.164),Bn(t,l,e.light,1.703,.16,1.302,1.063),s(l,e.gun,0,1.861,0,1.266,.131,64),s(l,e.steel,0,1.975,0,1.301,.116,64),s(l,e.light,0,2.046,0,1.089,.055,64),s(l,e.navy,0,2.107,0,.465,.104,36),s(l,e.gold,0,2.237,0,.272,.169,6),s(l,e.gun,0,2.387,0,.182,.141,28);for(let T=0;T<16;T++){let C=Math.cos(Mn*T/16)*1.167,y=Math.sin(Mn*T/16)*1.167;s(l,e.gun,C,2.056,y,.066,.048,12),s(l,e.steel,C,2.103,y,.049,.067,6)}r(l,e.slate,[[0,2.436,0],[0,2.619,0],[.198,2.732,-.061],[1.643,2.732,-.061]],.099);for(let T of[.744,1.32])s(l,e.steel,T,2.732,-.061,.133,.094,12).rotation.z=ei;let u=[];for(let T of[-.588,0,.588]){let C=go(t,i,e.aqua,T-2.61,1.53,.092,.5,.031);C.rotation.z=Math.PI,u.push(C)}let f=[[-2.61,-.94,0],[-2.61,-1.205,0],[-2.517,-1.413,0],[-2.304,h,0],[-1.948,h,0]];r(c,e.tin,f,.144);for(let T of[-.173,.173])r(c,e.steel,f.map(([C,y],M)=>[C+Math.sin((4-M)*Math.PI/8)*T,y+Math.sin(M*Math.PI/8)*T,-.019]),.044);Bn(t,l,e.gold,-.99,.151,.318,.151);let d=o(c,0,h,0);d.rotation.z=-ei,s(d,e.tin,-.001,-.625,0,.141,2.755,40),Bn(t,d,e.slate,-1.596,.779,.236,.146),Bn(t,d,e.gold,-1.873,.159,.319,.231),Bn(t,d,e.light,-.405,1.668,.211,.144);for(let T of[-1.129,.343])Bn(t,d,e.gun,T,.204,.538,.209),Bn(t,d,e.steel,T,.075,.595,.305);Va(t,d,e.steel,[[.416,.432],[.416,.645],[.232,.992],[.202,1.108],[.128,1.108],[.128,.788],[.142,.644],[.144,.432]]),Bn(t,d,e.gold,.695,.121,.395,.287),Bn(t,d,e.navy,1.021,.063,.251,.155);let m=o(i,0,h,0);m.rotation.z=-ei;for(let T=0;T<4;T++){let C=-.857+T*.307;Bn(t,m,e.ceramic,C,.268,.468,.22),Bn(t,m,e.gold,C+.141,.028,.487,.218)}t.bake(m);let x=o(c,1.617,1.074,-.398);n(x,e.gun,0,0,0,3.361,1.794,.581,.091),n(x,e.steel,0,0,.235,3.382,1.763,.201,.064),n(x,e.navy,0,-.697,.355,3.265,.184,.05,.022),n(x,e.dark,-.262,.086,.354,2.512,1.119,.051,.017);for(let T=-5;T<=5;T++)n(x,e.gun,-.262+T*.211,.086,.383,.009,.941,.007);for(let T=-2;T<=2;T++)n(x,e.gun,-.262,.086+T*.186,.383,2.325,.009,.007);for(let T=0;T<2;T++){let C=.359-T*.589;for(let[M,A,P,O]of[[.403,.214,.097,e.gun],[.483,.176,.113,e.slate],[.552,.139,.042,e.light]])s(x,O,1.312,C,M,A,P,24).rotation.x=ei;n(x,e.dark,1.287,C+.074,.579,.027,.095,.012).rotation.z=.318;let y=.427+T*.47;s(x,e.gold,y,-.764,.08,.117,.39,16),s(x,e.gun,y,-.999,.08,.081,.171,16),r(c,T?e.copper:e.gun,[[1.617+y,.046,-.318],[1.617+y,-.287,-.318],[1.404,-.491-T*.18,-.362],[-.57+T*.63,-.58-T*.114,-.36],[-.57+T*.63,-1.204,-.266]],.038)}let g=new Te(1,1,120,1),p=Di(3599043);p.side=Le;let b=a(i,p,1.355,1.16,.004,g);b.frustumCulled=!1;let v=g.attributes.position,_=ff(t,i,e.tin,3.511,164,28);_.obj.position.set(.689+3.511*.5,h,0);let w=[];for(let T=0;T<3;T++){let C=go(t,i,e.aqua,0,h,.181,.247,.021);C.rotation.z=-ei,w.push(C)}let S=[];for(let T of[-1,1]){let C=go(t,i,e.orange,-.396,h+T*.935,.244,.327,.027);T>0&&(C.rotation.z=Math.PI),S.push(C)}return t.bake(c),T=>{let C=xi(T,.355,.594),y=T*4*Mn,M=1+.076*C*Math.sin(y);m.scale.set(M,1,M),S.forEach((A,P)=>{A.visible=C>.001,A.scale.setScalar(C),A.position.y=h+(2*P-1)*(.947+.074*Math.sin(y))});for(let A=0;A<121;A++){let P=A/120,O=(P-.5)*2.336,E=C*.355*Math.sin(P*Mn*2.5-y);v.setXYZ(A,O,E+.024,0),v.setXYZ(A+121,O,E-.024,0)}v.needsUpdate=!0;for(let A of u)A.position.y=1.534+.12*Math.cos(y*.75);w.forEach((A,P)=>{let O=(T*2+P/3)%1;A.position.x=-1.714+2.15*O,A.scale.setScalar(xi(T,.08,.266)*xi(O,0,.087)*(1-xi(O,.9,1)))}),_.fill(A=>{let P=A+1.7555;return .118*(1+(.028+.182*C*xi(P,.345,3.417))*Math.sin(Mn*P/1.098-y))})}}var po=2.07,pf=.243,Qp=.137,t0=Math.cbrt((.75*pf**2*(4*po)-3*Qp**3)/4),An=1.025,Ha=-.931;function e0(i,t,e,n){let s=i.group(t,e,n,0),r=Di(38565);for(let o=0;o<4;o++){let a=i.group(s);a.rotation.z=Mn*o/4,i.box(a,r,-.488,.567,0,.192,.033,.025),i.box(a,r,-.567,.488,0,.033,.192,.025)}return i.bake(s),s}function Q2(i,t,e){let n=po,s=pf,r=n*4,o=t.group(i),a=ff(t,i,t.mat(9874621,.68,.265),r,192,24),c=ff(t,i,e.tin,r,512,40);a.obj.position.y=An,c.obj.position.y=Ha;let l=_=>s*(1-.064*Math.cos(Mn*_/n));a.fill(l,s*s*r);let h=-1.5*n,u=-.5*n;for(let _ of[h,u])Qi(t,o,e.ink,[_,An+.302,.075],[_,An+.885,.075],.012),t.cyl(o,e.aqua,_,An+.276,.075,.036,.054,16);Qi(t,o,e.aqua,[h,An+.773,.075],[u,An+.773,.075],.016);for(let _ of[-1,1]){let w=t.cyl(o,e.aqua,_===-1?h+.066:u-.066,An+.773,.075,.06,.132,12,1e-4);w.rotation.z=-_*ei}let f=n*1.25,d=.305;Qi(t,o,e.orange,[f,An,d],[f,An+s,d],.018);for(let _ of[An,An+s])Qi(t,o,e.orange,[f-.086,_,d],[f+.086,_,d],.012);for(let _=-18;_<=18;_++){let w=4*_/18;Qi(t,o,e.ink,[w-.055,An,d-.017],[w+.055,An,d-.017],.007,6)}let m=[];for(let _=-1;_<=1;_++)for(let w of[-1,1]){let S=go(t,i,e.aqua,_*n+.169*w,Ha+.619,.052,.548,.023);S.rotation.z=-w*ei,m.push(S)}let x=e0(t,i,-1.5*n,Ha);t.bake(o);let g=Qp,p=t0,b=.752,v=n/2-b;return _=>{let w=xi(_,.324,.634),S=xi(_,.634,1),T=Math.cos(3.4*Math.PI*S)*Math.exp(-4.25*S)*(1-S),C=p+(b-p)*T,y=g+(v-g)*T,M=.064+.593*xi(_,0,.573);c.fill(A=>{let P=Math.abs(A-Math.round(A/n)*n),O=s*(1-M*Math.cos(Mn*A/n)),E=Math.max(0,1-((n/2-P)/C)**2)*p**3/C,z=Math.abs(A)<1.5*n?Math.max(0,1-(P/y)**2)*g**3/y:0;return Math.sqrt((1-w)*O*O+w*(E+z))},s*s*r);for(let A of m){let P=xi(_,.058,.183)*(1-xi(_,.502,.629));A.scale.setScalar(Math.max(.001,P*(.86+.14*Math.cos(4*Mn*_)))),A.visible=P>.01}x.visible=_>=.77,x.scale.setScalar(1+.19*(1-xi(_,.77,.91)))}}var pr=.25,fo=.5,Ga=.875,Mh=1,mo=3.79,qe=i=>mo*(2*i-1);function n0(i,t,e,n=!1){let{box:s,cyl:r,group:o,mesh:a}=t,c=o(i),l=[],h=a(i,e.tin,qe(0),0,0,new Ge(t0,64,40));h.name="锡靶滴";let u=e0(t,i,qe(0),0);for(let y=0;y<32;y++)Qi(t,c,e.ink,[qe(y/32),0,0],[qe((y+.52)/32),0,0],.011,8);function f(y,M,A){let P=o(c,y,0,0);s(P,e.slate,0,-.029,-.867,.286,3.566,.237,.031),s(P,e.navy,0,-.027,-.724,.161,3.427,.082,.015);for(let k of[-1,1]){s(P,e.steel,0,k*1.743,-.399,.536,.344,1.259,.043),s(P,e.gun,0,k*1.737,-.798,.385,.388,.323,.031);for(let Z=0;Z<3;Z++)s(P,e.gun,0,k*(1.641+Z*.069),.236,.36,.019,.021);r(P,e.gun,0,k*1.507,0,.242,.168,36),r(P,e.ceramic,0,k*1.402,0,.183,.087,32),r(P,e.gold,0,k*1.354,0,.188,.052,36),r(P,e.dark,0,k*1.291,0,.149,.075,32),r(P,e.green,0,k*1.25,0,.089,.017,28);for(let Z of[-1,1])r(P,e.slate,Z*.182,k*1.938,-.683,.041,.066,6)}let O=Di(A?34249:40622,.23);O.side=Le;let E=a(i,O,y,0,0,new Te(.87,2.486));E.rotation.y=ei,E.name=A?"光幕 B":"光幕 A";let z=Qi(t,i,Di(1089224,.61),[y,-1.241,0],[y,1.241,0],.015),X=s(i,Di(3498368),y,1.738,.257,.386,.141,.042,.013);X.name=A?"B 已检测":"A 已检测";let V=o(i,y,-1.735,.273);s(P,e.dark,0,-1.735,.252,.343,.291,.044,.022),Qi(t,V,e.green,[-.102,.008,.023],[-.036,-.059,.023],.021),Qi(t,V,e.green,[-.036,-.059,.023],[.095,.075,.023],.021),V.name=A?"记录 t₂":"记录 t₁",l.push(k=>{let Z=Math.exp(-((k-M)**2)/423e-6),J=k>=M;O.opacity=.139+.17*Z,z.material.opacity=.517+.467*Z,z.scale.x=z.scale.z=.015+Z*.021,X.material.color.setHex(J?3600340:3498368),V.visible=J})}f(qe(pr),pr,0),f(qe(fo),fo,1),s(c,e.gun,(qe(pr)+qe(fo))/2,-2.057,-.32,2.708,.301,1.342,.046),s(c,e.steel,(qe(pr)+qe(fo))/2,-2.189,-.32,2.796,.106,1.383,.021);for(let y=0;y<4;y++)s(c,e.slate,qe(pr)+.335+.165*y,-2.026,.357,.097,.033,.022);let d=o(c,mo,0,-.308);for(let[y,M,A]of[[.561,.031,e.gold],[.695,.022,e.gun]]){let P=t.ring(d,A,0,0,0,y,M);P.rotation.x=0}for(let y=0;y<24;y++){let M=o(d);M.rotation.z=Mn*y/24;let A=y%6===0;s(M,A?e.navy:e.slate,0,.702,.008,A?.049:.023,A?.356:.09,.021)}let m=t.ring(i,e.green,mo,0,-.294,.618,.036);m.rotation.x=0,m.name="靶心到达";let x=o(c,qe(0),-1.351,.264);s(x,e.gun,0,-.617,.144,.121,.197,.067);for(let[y,M,A]of[[.57,0,e.gun],[.529,.064,e.steel],[.463,.122,e.dark]])r(x,A,0,0,M,y,.076,48).rotation.x=ei;for(let y=0;y<32;y++){let M=o(x);M.rotation.z=-Mn*y/32,s(M,y===28?e.orange:e.light,0,.381,.161,.021,y%4?.047:.108,.021)}let g=o(i,qe(0),-1.351,.451);g.name="飞行时钟",s(g,e.green,0,.147,0,.029,.381,.031),r(g,e.light,0,0,.017,.047,.048,16).rotation.x=ei;let p=qe(0),b=qe(Mh),v=o(c,0,-2.047,.431);s(v,e.ink,(p+b)/2,0,0,b-p+.16,.076,.061,.016);let _=s(i,e.aqua,0,-2.047,.476,1,.057,.042),w=[];for(let[y,M]of[pr,fo,Ga,Mh].entries()){if(n&&y===2)continue;let A=qe(M),P=r(v,e.steel,A,0,.057,.133,.093,24);P.rotation.x=ei;let O=r(i,Di(3625061),A,-2.047,.563,.086,.048,24);O.rotation.x=ei,O.name=["时标 A","时标 B","时标触发","时标到靶"][y],w.push(E=>O.material.color.setHex(E>=M?y===2?16749614:3398080:3625061))}let S=Qi(t,i,Di(16095539,.84),[qe(Ga),-2.011,.42],[mo,-.656,-.406],.019),T=go(t,i,e.orange,mo,-1.717,-.412,.667,.027);S.name="激光触发信号";let C=go(t,c,e.aqua,-3.891,.838,0,1.282,.023);return C.rotation.z=-ei,n&&(S.visible=!1,T.visible=!1),t.bake(c),(y,M)=>{if(n){let P=Number.isFinite(M)?ue.clamp(M/25,.33,1.9):1;h.scale.setScalar(P)}h.position.x=u.position.x=qe(y),u.visible=y<.145,g.rotation.z=-Mn*y;for(let P of l)P(y);for(let P of w)P(y);let A=Math.max(0,Math.min(b-p,qe(y)-p));_.visible=A>0,_.position.x=p+A*.5,_.scale.x=Math.max(1e-4,A),S.visible=T.visible=!n&&y>=Ga,T.position.y=-1.718+.381*xi(y,Ga,Mh),m.visible=y>=Mh}}var df=[[{name:"气压",pos:[-2.61,1.194,.064]},{name:"熔融锡",pos:[-2.777,.157,.283]},{name:"环形压电元件",pos:[-.349,-1.074,.281]},{name:"微孔喷嘴",pos:[1.086,-1.459,.071]}],[{name:"初始波长 λ",pos:[-po,An+.773,.075]},{name:"半径 R₀",pos:[1.25*po,An+pf,.305]},{name:"跟踪主滴",pos:[-1.5*po-.51,Ha-.557,0]},{name:"细丝与卫星滴",pos:[po,Ha,.119]}],[{name:"光幕 A",pos:[qe(pr),1.415,.084]},{name:"光幕 B",pos:[qe(fo),-1.414,.084]},{name:"激光触发",pos:[qe(Ga),-1.906,.56]},{name:"预定靶点",pos:[mo,.737,-.308]}]];function i0(i,t){let e=Kp(t),n=[K2,Q2,n0].map(a=>({node:t.group(i),build:a,draw:null})),s=0;function r(a){s=n[a]?a:0;for(let[l,h]of n.entries())h.node.visible=l===s;let c=n[s];c.draw||(c.draw=c.build(c.node,t,e)),c.draw(0)}function o(a){n[s].draw(ue.clamp(a,0,1))}return r(0),{setStep:r,update:o,layers:(a=s)=>(df[a]||df[s]).map(c=>({name:c.name,pos:c.pos.slice()}))}}function s0(i,t,e){let n=n0(i,t,Kp(t),!0),s=()=>e.records[e.i];function r(a){let c=s(),l=(c.t2-c.t1)/(c.hit-c.t1),h=a>=1?1:a<l?.25+.25*a/l:.5+.5*(a-l)/(1-l);n(h,c.diam)}function o(a){let c=s(),l=c.t1+(c.hit-c.t1)*a;return{type:"tin",title:a>=1?"预计到靶":l>=c.t2?"已通过光幕 B":"已通过光幕 A",clock_us:l,values:[{name:"过幕 A",value:c.t1.toFixed(3),unit:"μs"},{name:"过幕 B",value:c.t2.toFixed(3),unit:"μs"},{name:"滴速",value:c.v.toFixed(3),unit:"m/s"},{name:"预计到靶",value:c.hit.toFixed(3),unit:"μs"}]}}return{update:r,meta:o,progress:()=>0,layers:()=>df[2].filter(a=>a.name!=="激光触发"),camera:{focus:[0,-.03,0],dir:[.195,.22,1],size:5.78,width:10.24}}}var ty=[[{name:"激光入口",pos:[-2.46,0,0]},{name:"锡滴喷嘴",pos:[-.207,2.26,0]},{name:"锡靶区",pos:[.06,.06,0]}],[{name:"入射波",pos:[-2.48,2.19,.7]},{name:"反射波",pos:[1.88,1.82,.7]},{name:"钼层 Mo",pos:[-2.41,-1.43,.55]},{name:"硅层 Si",pos:[2.43,-.505,.55]}]],mr=Math.PI*2,Ye=(i,t,e)=>ue.smoothstep(e,i,t),Fs=(i=0,t=0,e=0)=>new B(i,t,e),mf=Fs(0,1,0),Li=(i,t=1)=>new fe({color:i,transparent:t<1,depthWrite:t===1,opacity:t,toneMapped:!1});function ey(){let t=new Uint8Array(36864);for(let n=0;n<9216;n++){let s=((n%96+.5)*2/96-1)**2+((Math.floor(n/96)+.5)*2/96-1)**2,r=Math.max(0,1-s);t.set([255,255,255,Math.round(255*r*r*(.24+.76*Math.exp(-6*s)))],4*n)}let e=new Wi(t,96,96);return e.magFilter=e.minFilter=un,e.needsUpdate=!0,e}function xo(i,t,e,n){let s=new $s(new Rs({map:t,color:e,opacity:.8,transparent:!0,depthWrite:!1,toneMapped:!1}));return s.renderOrder=n,i.add(s),s}function ny(i,t,e){let{mesh:n,box:s,cyl:r,ring:o,group:a,mat:c}=t,l=a(i),h=c(12307932,.76,.23),u=c(14870764,.61,.24),f=c(2376552,.46,.3),d=c(3558753,.68,.27),m=c(14064715,.71,.23),x=c(1055792,.51,.36),g=a(l,-2.51,0,0);g.rotation.z=-Math.PI/2;let p=(q,H,N,I=64)=>{let G=new $n(N.map(([j,D])=>new yt(j,D)),I);return G.normalizeNormals(),n(q,H,0,0,0,G)};r(g,d,0,-.79,0,.612,.716,56);for(let q=0;q<7;q++)r(g,q===6?f:h,0,-1.105+q*.092,0,.669,.048,48);r(g,f,0,-.56,0,.705,.28,56),r(g,u,0,-.476,0,.775,.113,56),r(g,d,0,-.365,0,.92,.167,64),p(g,d,[[.32,-.38],[.91,-.36],[1.372,-.079],[1.683,.309],[1.683,.403],[1.576,.411],[1.012,.08],[.32,-.173],[.32,-.38]]);let b=Array.from({length:28},(q,H)=>{let N=1.576-1.2550000000000001*H/27;return[N,-.116+.212*N*N]});p(g,c(9547209,.88,.155),b,96),o(g,u,0,.367,0,1.664,.105),o(g,f,0,.412,0,1.675,.069),o(g,m,0,.412,0,1.587,.027);for(let q=0;q<20;q++){let H=mr*q/20;r(g,u,1.674*Math.cos(H),.472,1.674*Math.sin(H),.026,.028,6)}r(g,h,0,-.091,0,.346,.151,48),r(g,x,0,.005,0,.269,.06,48),o(g,m,0,.025,0,.292,.022);let v=a(l,-.207,2.03,0);p(v,m,[[.049,0],[.137,.208],[.137,.29],[.041,.29],[.041,0],[.049,0]]),r(v,x,0,.039,0,.043,.012),r(v,h,0,.356,0,.19,.276,36),r(v,d,0,.54,0,.255,.152,40);for(let q=0;q<4;q++)r(v,u,0,.506+q*.067,0,.28,.029,36);r(v,f,0,.794,0,.247,.211,48),r(v,u,0,.927,0,.31,.077,48),r(v,d,0,.978,0,.124,.051,36);for(let q=0;q<6;q++){let H=a(v);H.rotation.y=mr*q/6,s(H,d,.259,.797,0,.039,.192,.038,.007),r(H,m,.251,.983,0,.034,.034,6)}t.bake(l);let _=new Ge(1,84,48);_.rotateZ(Math.PI/2);let w=_.attributes.position,S=w.array.slice(),T=n(i,c(13884906,.925,.143),0,0,0,_);T.frustumCulled=!1;function C(q,H,N){let I=.501+.91*H,G=.501**3/(I*I),j=4*mr*H;for(let D=0;D<w.count;D++){let et=S[3*D],Q=S[3*D+1],$=S[3*D+2],K=Math.atan2(Q,$),gt=Math.hypot(Q,$),ft=Math.sin(K*7+j)*.017+Math.sin(K*12-j*.43)*.008,bt=(1+H*gt**6*ft)*I,mt=.905*H*Math.exp(-((gt-.965)**2)*850),lt=et*G*(1+mt)+H*(.158*gt*gt+.036*Math.sin(20*gt-j)*gt+ft*gt**3);w.setXYZ(D,lt,Q*bt,$*bt)}w.needsUpdate=!0,_.computeVertexNormals(),T.visible=N<.999,T.scale.setScalar(Math.max(1e-4,1-N)),T.position.set(-.207+.3*H,1.273*(1-Ye(0,.195,q)),0)}let y=a(i),M=xo(i,e,16746037,2);M.position.x=-2.446;let A=[];for(let[q,[H,N,I,G]]of[[.315,.104,16737846,.14],[.184,.077,16737317,.37],[.066,.035,16747049,.94],[.027,.016,16772522,.96]].entries()){let j=n(y,Li(I,G),.5,0,0,new fn(N,H,1,32));j.rotation.z=-Math.PI/2,j.renderOrder=3+q,A.push({o:j,alpha:G})}let P=[[5911261,5.44,.71],[8862202,3.92,.75],[13854719,2.86,.94],[16748099,2.22,.98],[16767609,1.76,.99],[16776682,1.22,1]].map(([q,H,N],I)=>({o:xo(i,e,q,7+I),d:H,alpha:N})),O=xo(i,e,16745011,8),E=xo(i,e,16773051,9),z=85907,X=()=>(z=1664525*z+1013904223>>>0,z/4294967296),V=()=>{let q=2*X()-1,H=mr*X(),N=Math.sqrt(1-q*q);return Fs(q,N*Math.cos(H),N*Math.sin(H))},k=new Fe;function Z(q,H,N,I=0){let G=new jn(H,N,q);G.instanceMatrix.setUsage(yn),G.frustumCulled=!1,G.renderOrder=I,i.add(G);let j=Array.from({length:q},()=>({u:V(),phi:mr*X(),k:X(),s:X()}));return(D,et)=>{if(G.visible=D>.001,!!G.visible){N.transparent&&(N.opacity=D),k.quaternion.identity();for(let Q=0;Q<q;Q++)et(j[Q],Q),k.updateMatrix(),G.setMatrixAt(Q,k.matrix);G.instanceMatrix.needsUpdate=!0}}}let J=Z(65,new Ge(1,9,6),h),F=Z(131,new Ge(1,9,6),Li(16751147,.92),15),Y=Z(315,new Ge(1,7,5),Li(1474006,.92),16),rt=Z(1087,new ya(1),Li(11425753,.23),5),it=Z(76,new fn(.12,1,1,6),Li(8604404,.76),14),ut=Z(41,new fn(1,.04,1,8),Li(12618235,.35),6),W=Array.from({length:16},(q,H)=>({o:xo(i,e,H%2?11558143:16758123,H%2?8:10),dir:V(),scale:X(),phi:X()*mr}));return q=>{let H=Ye(.256,.593,q),N=Ye(.691,.788,q),I=Ye(.183,.259,q)*(1-Ye(.271,.356,q)),G=Ye(.573,.679,q)*(1-Ye(.704,.793,q)),j=Ye(.671,.763,q)*(1-.55*Ye(.873,1,q)),D=Ye(.698,1,q);C(q,H,N);let et=T.position.x-.499+H*.437,Q=I*.74+G,$=q<.45?Ye(.186,.244,q):Ye(.577,.662,q);y.position.x=-2.47,y.visible=Q>.001;let K=.69+G*.62;y.scale.set(Math.max(.001,(et+2.47)*$),K,K);for(let{o:mt,alpha:lt}of A)mt.material.opacity=lt*Q;M.material.opacity=Q,M.scale.setScalar(.37+1.15*Q);let gt=Ye(.231,.254,q)*(1-Ye(.257,.364,q));for(let[mt,lt]of[O,E].entries())lt.position.set(et-.012,0,0),lt.material.opacity=gt,lt.scale.setScalar((mt===0?1.28:.525)*(.51+gt*.49));let ft=.054-D*.148;for(let{o:mt,d:lt,alpha:L}of P){mt.position.set(ft,0,0);let R=(.43+.61*Ye(.67,.78,q)+D*.21)*lt;mt.scale.set(R*(.8+.2*D),R,1),mt.material.opacity=L*j}for(let{o:mt,dir:lt,scale:L,phi:R}of W){mt.position.copy(lt).multiplyScalar(.3+.23*L+D*.62),mt.position.x+=ft;let nt=1.045+L*.85+Math.sin(R+D*8)*.14;mt.scale.set(nt,nt,1),mt.material.opacity=j*(.31+.26*L)}J(H*(1-N),({phi:mt,k:lt,s:L})=>{let R=.48+H*(.916+.4*lt);k.position.set(T.position.x+.13*H+L*.14-.07,R*Math.cos(mt),R*Math.sin(mt)),k.scale.setScalar((.009+.027*L)*H*(1-N))});for(let[mt,lt]of[F,Y,rt].entries()){let L=(mt===2?.5:.91)*Ye(.687,.751,q)*(1-.28*D);lt(L,({u:R,phi:nt,k:ht,s:_t})=>{let ct=(.19+ht*(mt===1?1.17:1.05))*(.76+D*.94);k.position.copy(R).multiplyScalar(ct),k.position.x=ft+k.position.x*(.51+.49*D),mt===1&&(k.position.y+=.089*Math.sin(nt+D*16),k.position.z+=.078*Math.cos(nt+D*17)),k.scale.setScalar((.48+_t)*(mt===0?.036:mt===1?.018:.011))})}let bt=Ye(.739,.817,q);for(let[mt,lt]of[it,ut].entries())lt((mt?.33:.79)*bt,({u:L,k:R,s:nt})=>{let ht=mt?(.58+1.24*R)*bt:.18+nt*.475,_t=mt?.27+ht*.5:.66+bt*(.5+1.61*R)+D*.31;k.position.copy(L).multiplyScalar(_t),k.position.x+=ft,k.quaternion.setFromUnitVectors(mf,L);let ct=mt?.035:.008+.018*R;k.scale.set(ct,ht,ct)})}}function r0(i,t,e,n,s,r,o,a,c,l=0){let h=Math.ceil(s/r*26),u=new pe(new Float32Array((h+1)*6),3);u.setUsage(yn);let f=new ne,d=[];f.setAttribute("position",u);for(let g=0;g<h;g++){let p=g*2;d.push(p,p+1,p+2,p+1,p+3,p+2)}f.setIndex(d);let m=Li(c);m.side=Le;let x=t.mesh(i,m,...e.toArray(),f);return x.frustumCulled=!1,x.rotation.z=Math.atan2(n.y,n.x),g=>{let p=g-l;if(x.visible=p>0,p<=0)return;let b=Math.min(h,Math.ceil(h*p/s));for(let v=0;v<=b;v++){let _=Math.min(s*v/h,p),w=o*Math.sin(mr*(_-p)/r);u.setXYZ(v*2,_,w-a,0),u.setXYZ(v*2+1,_,w+a,0)}f.setDrawRange(0,b*6),u.needsUpdate=!0}}function iy(i,t,e){let{mesh:n,box:s,mat:r,group:o}=t,a=o(i),c=r(11651543,.43,.282),l=r(3492965,.72,.244),h=r(7769250,.47,.32),u=r(14280427,.64,.225),f=.37,d=.21,m=f-d,x=6,g=.13,p=-.94,b=.684,v=6.52,_=2.28,w=.55-_/2,S=g+d-x*f;for(let it=0;it<x;it++){let ut=g-it*f;s(a,c,0,ut+d/2,w,v,d,_,.015),s(a,l,0,ut-m/2,w,v,m,_,.01),s(a,u,0,ut+d-.012,.549,v-.026,.008,.009)}s(a,h,0,S-.163,w,v,.326,_,.042),s(a,l,0,S-.298,w,v-.03,.05,_+.008,.011),s(a,u,0,S-.334,w,v-.066,.047,_-.079,.014);let T=Li(6782616,.42),C=(it,ut,W,q,H,N=12)=>{let I=W.distanceTo(q),G=W.clone().lerp(q,.5),j=t.cyl(it,ut,...G.toArray(),H,I,N);return j.quaternion.setFromUnitVectors(mf,q.clone().sub(W).normalize()),j},y=Fs(p,g,b),M=.6,A=.8,P=Fs(M,-A,0),O=Fs(M,A,0),E=Fs(A,-M,0),z=2*f*A,X=-3.22,V=3.33,k=y.clone().addScaledVector(P,X),Z=y.clone().addScaledVector(P,(x-1)*f/A);C(a,T,k,Z,.012);for(let it=0;it<11;it++)C(a,T,Fs(p,g+it*.158,b-.056),Fs(p,g+it*.158+.087,b-.056),.01,8);let J=r0(i,t,k,P,-X+(x-1)*f/A,z,.103,.026,3951587,X),F=[],Y=Li(9982972);for(let it=0;it<x;it++){let ut=it*f/A,W=y.clone().addScaledVector(P,ut),q=ut*P.dot(O),H=V-q,N=.09*.934**it,I=W.clone().addScaledVector(O,H);C(a,T,W,I,.008);let G=n(i,Y,...W.toArray(),new Ge(.062,14,10)),j=xo(i,e,9718526,4);j.position.copy(W),j.position.z+=.014;let D=r0(i,t,W,O,H,z,N,.021-.0011*it,[7287269,7944421,8405224,8931564,9656046,10051313][it],ut);F.push({dot:G,glow:j,sIn:ut,advance:D})}t.bake(a);let rt=Array.from({length:Math.ceil(V/z)+3},()=>{let it=o(i),ut=Li(235160,.86),W=n(it,ut,0,0,0,new fn(.018,.018,1,9));W.quaternion.setFromUnitVectors(mf,E);let q=n(it,Li(2341829,.14),0,0,-.085,new Te(1,.086));return q.material.side=Le,q.rotation.z=Math.atan2(E.y,E.x),{p:it,m:ut,bar:W,band:q}});return it=>{let ut=-2.08+8.85*it;J(ut);for(let{dot:q,glow:H,sIn:N,advance:I}of F){I(ut);let G=Ye(N-.01,N+.073,ut),j=Math.exp(-((ut-N-.091)**2)/.062);q.visible=H.visible=G>0,q.scale.setScalar(.89+.69*j),H.material.opacity=G*(.51+.48*j),H.scale.setScalar(.45+j*.51)}let W=((ut+.25*z)%z+z)%z;for(let[q,{p:H,m:N,bar:I,band:G}]of rt.entries()){let j=W+q*z,D=Math.min(x-1,Math.floor((ut-j)/z+1e-6));if(H.visible=D>=1&&j<V&&it>=.48,!H.visible)continue;let et=D*2*f*M,Q=Ye(.48,.58,it)*Ye(0,.26,j)*(1-Ye(V-.2,V,j));N.opacity=.84*Q,G.material.opacity=.135*Q,H.position.copy(y).addScaledVector(O,j).addScaledVector(E,et/2-.076),H.position.z+=.018,I.scale.y=G.scale.x=et+.18}}}function o0(i,t){let e=ey(),n=[t.group(i),t.group(i)],s=[ny(n[0],t,e),iy(n[1],t,e)],r=0;function o(c){r=c===1?1:0,n.forEach((l,h)=>l.visible=h===r),s[r](0)}function a(c){s[r](ue.clamp(c,0,1))}return o(0),{setStep:o,update:a,layers:c=>ty[c].map(l=>({...l,pos:l.pos.slice()}))}}var sy=i=>new B(...i),ry=(i,t,e)=>ue.smoothstep(i,t,e),gf=i=>new fe({color:i});function a0(i,t){let{box:e,ring:n,cyl:s,group:r,mat:o,mesh:a}=t,c=r(i),l=o(3427944,.42,.26),h=o(9545919,.65,.27),u=o(1477027,.53,.28),f=o(12899811,.34,.37),d=o(14453811,.37,.36),m=new _n({color:9217471,transparent:!0,opacity:.27});function x(){let E=[];for(let X=0;X<=16;X++){let V=X*.5-4;E.push(V,-2,-1.996,V,2,-1.996,V,-1.996,-2,V,-1.996,2)}for(let X=0;X<=8;X++){let V=X*.5-2;E.push(-4,V,-1.996,4,V,-1.996,-4,-1.996,V,4,-1.996,V)}let z=new ne;z.setAttribute("position",new re(E,3)),c.add(new Nn(z,m))}function g(E,z,X,V,k,Z,J){let F=new Cs;F.moveTo(-V/2,-k/2),F.lineTo(V/2,-k/2),F.lineTo(V/2,k/2),F.lineTo(-V/2,k/2),F.closePath();let Y=new nr;Y.absarc(Z,0,.5,0,Math.PI*2,!0),F.holes.push(Y),a(c,l,E,z,X,new sr(F,{depth:.095,bevelEnabled:!1,curveSegments:24})).rotation.set(...J)}e(c,l,0,0,-2.066,8,4,.132,.02),e(c,l,4.063,0,0,.126,4,4,.022),g(-4.095,0,0,4,4,0,[0,Math.PI/2,0]),g(0,-2.095,0,8,4,2,[-Math.PI/2,0,0]),x();for(let E of[-1,1])for(let z of[-1,1])e(c,h,E*4,0,2*z,.078,4.12,.078,.02),e(c,f,E*4,2*z,0,.083,.083,4.08,.019),e(c,z===1&&E===1?h:f,0,2*E,2*z,8.11,.065,.065,.014);for(let E=0;E<2;E++){let z=r(c,E?2:-4,E?-2:0,0);E||(z.rotation.z=-Math.PI/2),n(z,u,0,.019,0,.53,.038);for(let X=0;X<4;X++)n(z,X%2?h:f,0,-.137-X*.2,0,X===0?.643:.554,X===0?.119:.06);a(z,h,0,-.47,0,new fn(.51,.52,.8,56,1,!0));for(let X=0;X<10;X++)s(z,l,.66*Math.cos(X*.6283),-.011,.66*Math.sin(X*.6283),.046,.072,6)}let p=r(i,-2,0,0),b=a(p,gf(16760144),0,0,0,new Ge(.145,28,20)),v=a(p,new fe({color:16749103,opacity:.21,transparent:!0,depthWrite:!1}),0,0,0,new Ge(.295,28,20));n(c,d,-2,0,0,.274,.015),t.bake(c);let _=[r(i),r(i)],w=[[],[]],S=new Ge(1,9,7);function T(E){return new Xi(E.map(sy))}let C=(E,z)=>E.map(([X,V,k])=>[X,V,k+z]),y=2573,M=()=>(y=1664525*y+1013904223>>>0,y/4294967296);for(let E of[0,1]){let z=_[E],X=E?[[-4.9,0,0],[-2,0,0],[2,.02,0],[3.59,.22,0],[3.72,.87,0],[2.7,1.62,0],[.68,1.43,0],[-.09,.79,0],[.08,-.38,0],[1.55,-1.19,0],[2,-2.83,0]]:[[-4.9,0,0],[-2,0,0],[.3,-.11,0],[1.51,-.71,0],[1.93,-1.58,0],[2,-2.83,0]];for(let it=-1;it<=1;it++){let ut=T(C(X,it*.26));a(z,new fe({color:2869221,transparent:!0,opacity:.67,depthWrite:!1}),0,0,0,new qi(ut,112,.018,6,!1));for(let W=0;W<(E?9:6);W++){let q=a(z,gf(5499647),0,0,0,new er(.071,.213,8));w[E].push(H=>{let N=(H*(E?1.8:1.05)+W/(E?9:6)+it*.041+1)%1;q.position.copy(ut.getPointAt(N)),q.quaternion.setFromUnitVectors(new B(0,1,0),ut.getTangentAt(N))})}}let V=154,k=new jn(S,gf(16777215),V);k.frustumCulled=!1;let Z=r(z),J=[];z.add(k);for(let it=0;it<V;it++){let ut=E&&it%4!==0,W=M()*Math.PI*2,q=.06+.3*M(),H=q*Math.sin(W),N=q*Math.cos(W),I=(M()-.5)*.9,G=(M()-.5)*2.76,j=(M()-.5)*2.66,D=[[-2,0,0],[-2+I*.84,H*1.12,N*1.12],[-1.47+I*.7,H*.68,N*.85]];ut?D.push([.67,.4*H+.16*G,N*.84],[2.54,.48*G,.49*j],[3.967,G,j]):E?D.push([.67,.25+H,N],[3.48,.53+H,N*2],[3.19,1.48+H,N],[1.84,1.44+H,N],[.36,.84+H,N],[.57,-.53+H,N],[1.68,-1.41+H,N],[2+.5*H,-2.84,N*.55]):D.push([-.11+I,-.13+H*.84,N],[1.46+I*.68,-.62+.65*H,N*1.2],[1.93+I*.45,-1.54,N],[2+H*.65,-2.79,N*.7]);let et=T(D);it<8&&a(Z,new fe({color:ut?16751954:16763743,transparent:!0,opacity:.38,depthWrite:!1}),0,0,0,new qi(et,66,.009,5,!1)),J.push({c:et,impact:ut,lag:.07*M(),end:(ut?.58:.86)+M()*.11,size:.018+M()*.035})}let F=new Fe,Y=new qt(16757823),rt=new qt(16734522);w[E].push(it=>{J.forEach(({c:ut,lag:W,end:q,impact:H,size:N},I)=>{let G=ue.clamp((it-W)/(q-W),0,1),j=H&&G===1;ut.getPoint(G,F.position),F.scale.setScalar(N*(j?1.26:1)),F.updateMatrix(),k.setMatrixAt(I,F.matrix),k.setColorAt(I,j?rt:Y)}),k.instanceMatrix.needsUpdate=!0,k.instanceColor.needsUpdate=!0})}let A=0;function P(E){let z=1-ry(E,0,.27);b.scale.setScalar(.35+z),v.scale.setScalar(.31+z*1.74);for(let X of w[A])X(E)}function O(E){A=E===1?1:0,_.forEach((z,X)=>z.visible=X===A),P(0)}return O(0),{setStep:O,update:P,layers:()=>[{name:"氢气入口",pos:[-4.4,0,.28]},{name:"锡碎屑释放点",pos:[-2,0,0]},{name:A?"端壁撞击区":"输运路径",pos:A?[3.92,.61,.47]:[.95,-.49,0]},{name:"底部出口",pos:[2,-2.4,0]}]}}var Ni=3.4,be=2.28,Ui=-.045,Je=.252,dn=.485,c0=Math.PI*2,Rn=(i,t,e)=>ue.smoothstep(i,t,e),nn=(i,t,e,n=.25)=>[i-n/2,i+n/2,t,e],Sh=[nn(-3.02,-be,.43),nn(-3.02,.82,be),nn(-2.49,-1.75,be),nn(-1.96,-be,-.17),nn(-1.96,.23,1.7),nn(-1.42,-be,1.24,.28),[-1.56,-.69,1,1.24],nn(-.82,1,be,.26),nn(-.82,-1.83,.58),nn(-.22,-be,be,.29),nn(.34,-be,-1.01),nn(.34,-.59,be),nn(.91,-1.7,.62),nn(.91,1.02,1.87),nn(1.47,-be,1.54),[1.345,2.18,1.3,1.54],nn(2.055,1.3,be),nn(2.055,-be,.8),nn(2.635,-1.84,be,.28),nn(3.115,-be,-.4,.18),nn(3.115,.02,1.86,.18)],oy=[[-3.02,be],[-2.49,-1.52],[-1.96,1.32],[-1.42,-.86],[-.82,be],[-.22,.01],[.34,be],[.91,-.86],[1.47,-1.52],[2.055,be],[2.635,1.32],[3.115,.01]];function gr(i,t=!1){let e=(h,u)=>[...new Set([-h,h,...i.flatMap(f=>[f[u],f[u+1]].map(d=>ue.clamp(+d.toFixed(5),-h,h)))])].sort((f,d)=>f-d),n=e(Ni,0),s=e(be,2),r=n.slice(1).map((h,u)=>s.slice(1).map((f,d)=>{let m=(h+n[u])/2,x=(f+s[d])/2;return t!==i.some(([g,p,b,v])=>g<m&&m<p&&b<x&&x<v)})),o=[],a=[];function c(h,u,f,d){let m=o.length/3;o.push(...h,...u,...f,...d),a.push(m,m+1,m+2,m,m+2,m+3)}r.forEach((h,u)=>h.forEach((f,d)=>{if(!f)return;let m=n[u],x=n[u+1],g=s[d],p=s[d+1],b=[m,0,g],v=[x,0,g],_=[x,0,p],w=[m,0,p],S=[m,1,g],T=[x,1,g],C=[x,1,p],y=[m,1,p];c(S,y,C,T),c(b,v,_,w),h[d-1]||c(b,S,T,v),h[d+1]||c(w,_,C,y),r[u-1]?.[d]||c(b,w,y,S),r[u+1]?.[d]||c(v,T,C,_)}));let l=new ne;return l.setAttribute("position",new re(o,3)),l.setIndex(a),l.computeVertexNormals(),l.computeBoundingSphere(),l}var ay=[[-Ni,Ni,-be,be]],cy=`
  varying vec3 local;
  void main(){
    local = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }`;function Wa(i){return new Ke({uniforms:{time:{value:0}},vertexShader:cy,fragmentShader:`
      varying vec3 local;
      uniform float time;
      void main(){
        ${i}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:Le})}function l0(i,t){let{box:e,group:n}=t,s=n(i);s.name="正胶光刻与单镶嵌铜互连";let r=(mt,lt,L,R=1)=>new We({color:mt,metalness:lt,roughness:L,transparent:R<1,opacity:R,depthWrite:R===1}),o=r(1522275,.42,.26),a=r(2644870,.48,.22),c=r(4811659,.21,.27),l=r(9548746,.16,.28),h=r(12179688,.13,.23),u=r(10078189,.15,.19,.36),f=r(9422573,.17,.19,.48),d=r(15836247,.68,.245),m=r(16033626,.62,.22),x=r(372161,.18,.17,.87),g=r(9926394,.16,.2,.95),p=r(16758880,.15,.25,.9),b=gr(ay),v=gr(Sh),_=gr(Sh,!0);function w(mt,lt,L,R,nt,ht=0){let _t=new oe(lt,L);return _t.position.y=R,_t.scale.y=nt-R,_t.renderOrder=ht,_t.name=mt,_t.receiveShadow=!L.transparent,s.add(_t),_t}function S(mt,lt,L){let R=new Nn(new ha(mt.geometry,45),new _n({color:lt,opacity:L,transparent:!0,depthWrite:!1}));R.renderOrder=mt.renderOrder+1,mt.add(R)}e(s,o,0,-.66,0,Ni*2,.386,be*2,.03).name="硅衬底",e(s,a,0,-.4485,0,Ni*2,.037,be*2,.005).name="下层绝缘膜";let T=[-2.06,-1.52,-.86,-.43,.01,.63,1.32,1.82,be].map(mt=>[-Ni,Ni,mt-.118,mt+.118]),C=oy.map(([mt,lt])=>[mt-.082,mt+.082,lt-.085,lt+.085]);w("下层铜线",gr(T),d,-.43,-.276),w("下层介质",gr(T,!0),c,-.43,-.276);let y=w("已填铜的通孔",gr(C),d,-.276,Ui),M=w("通孔间绝缘层",gr(C,!0),l,-.276,Ui);S(y,16768920,.45),S(M,3364215,.2);let A=w("新沉积的介质",b,h,Ui,Je,1);S(A,15137791,.55);let P=w("沟槽侧壁",_,h,Ui,Je);S(P,3957125,.55);let O=w("刻蚀前沿",v,h,Ui,Je),E=w("整面正胶",b,x,Je,dn,3);S(E,12779519,.78);let z=w("曝光潜像",v,g,dn+.001,dn+.002,5),X=w("保留的胶膜",_,x,Je,dn,3);S(X,12255231,.78);let V=w("可溶区域",v,p,Je,dn,2),k=w("新一层铜线",v,m,Ui,Je);S(k,16768934,.7);let Z=w("表面多余的铜",b,m,Je,Je+.127),J=w("正胶铺展",b,Wa(`
    vec2 p = local.xz;
    float r = length(p), a = atan(p.y,p.x);
    float front = .21 + 4.12*smoothstep(0.,1.9,time);
    if(r>front) discard;
    float rim = 1.-smoothstep(0.,.11,front-r);
    float rays = pow(.5+.5*cos(11.*r-3.*a-7.*time),6.);
    vec3 color = mix(vec3(.003,.38,.52),vec3(.54,1.,1.),.63*rim+.49*rays*exp(-.37*time));
    gl_FragColor=vec4(color,.78+.17*rim);
  `),Je,dn+.045,3),F=w("溶剂挥发",b,Wa(`
    float w = .5+.5*cos(3.1*local.x + local.z - time*3.);
    gl_FragColor = vec4(.6,.97,1.,.11*w*(1.-local.y));
  `),dn,dn+.48,6),Y=w("光强分布示意",v,Wa(`
    float w = .5+.5*cos(16.*local.y+time*7.);
    float b = .5+.5*cos(51.*local.x-4.*local.z);
    float alpha = (1.-smoothstep(.18,1.,local.y))*(.12 + .07*b + .11*w);
    gl_FragColor=vec4(.26,.076,1.,alpha);
  `),dn+.004,1.46,7),rt=w("显影液",b,Wa(`
    float wave = .5+.5*sin(10.*local.x+3.*sin(4.*local.z)-time*5.);
    float fade = 1.-smoothstep(1.3,2.2,time);
    gl_FragColor = vec4(.16,.66,1.,(.18+.2*wave)*fade);
  `),dn+.001,dn+.097,8),it=w("抛光接触带",b,Wa(`
    float center = mix(-4.3,4.3,smoothstep(1.3,2.7,time));
    float dist = abs(local.x-center+.25*local.z);
    gl_FragColor = vec4(1.,.98,.85,.74*(1.-smoothstep(0.,.47,dist)));
  `),Je+.002,Je+.004,9),ut=190,W=new jn(new Ge(1,7,5),new fe({color:16318463,transparent:!0,depthWrite:!1}),ut);W.name="工艺粒子示意",W.renderOrder=10,W.instanceMatrix.setUsage(yn),W.frustumCulled=!1,s.add(W);let q=new ge,H=(mt,lt)=>{let L=Math.sin((mt+1)*321.771+lt*28.6)*17385.36;return L-Math.floor(L)},N=Array.from({length:ut},(mt,lt)=>{let[L,R,nt,ht]=Sh[lt%Sh.length],_t=H(lt,1),ct=H(lt,2);return{xt:ue.lerp(L+.028,R-.028,_t),zt:ue.lerp(nt+.04,ht-.04,ct),x:(_t*2-1)*(Ni-.06),z:(ct*2-1)*(be-.06),offset:H(lt,3),speed:.7+H(lt,4)*.7}}),I=0;function G(mt,lt,L,R){if(W.visible=lt>.001,!W.visible)return;W.material.opacity=lt;let nt=I===3,ht=I===4,_t=I===6,ct=nt||_t||I===0,Ot=nt||ht||I===5;W.material.color.set([1408173,14548991,16383999,14932223,16768371,15400959,7689719,694710,16767648][I]);let St=I===2?65:ut;W.count=St;for(let zt=0;zt<St;zt++){let Lt=N[zt],Tt=(mt*Lt.speed*(nt||_t?1.35:.65)+Lt.offset)%1,Dt=Ot?Lt.xt:Lt.x,Yt=Ot?Lt.zt:Lt.z,Wt=(ht?.033:nt||_t?.012:.021)*(.4+.6*Math.sin(Tt*Math.PI)),Pt=(_t||nt?5:1)*Wt,ee=ue.lerp(L+Pt,R-Pt,ct?1-Tt:Tt);_t?(Dt=Lt.xt,Yt=Lt.zt,zt%3===0&&(Dt=Lt.x,Yt=Lt.z,ee=ue.lerp(dn+Pt,R-Pt,1-Tt))):ht?(Dt+=.07*Math.sin(mt*1.89+Lt.offset*c0),Yt+=.04*Math.sin(mt+Lt.speed*8)):ct||(Dt+=.055*Math.sin(Tt*c0+zt)),q.makeScale(Wt,Pt,Wt).setPosition(Dt,ee,Yt),W.setMatrixAt(zt,q)}W.instanceMatrix.needsUpdate=!0}let j=[A,P,O,E,z,X,V,k,Z,J,F,Y,rt,it,W];for(let mt of j)mt.userData.dynamic=!0;let D=(mt,lt)=>{mt.visible=lt>1e-4,mt.scale.y=Math.max(1e-4,lt)},et=dn-Je,Q=Je-Ui;function $(mt){let lt=Math.max(0,mt);for(let L of j)L.visible=!1;if(I<6?D(A,Q*(I===0?.18+.82*Rn(lt,0,1.8):1)):P.visible=!0,I===0)G(lt,.6*(1-Rn(lt,1.35,2.05)),Ui+A.scale.y,1.38);else if(I===1)J.visible=lt<1.95,J.material.uniforms.time.value=lt,J.visible||D(E,et+.045);else if(I===2)D(E,et+.045*(1-Rn(lt,0,1.82))),F.material.uniforms.time.value=lt,F.visible=lt<2.2,G(lt,.9*(1-Rn(lt,1.35,2.8)),dn+.05,1.16);else if(I===3||I===4)D(E,et),z.visible=!0,z.material=I===3?g:p,z.material.opacity=I===3?.58+.32*Rn(lt,.1,1.56):.94,I===3?(Y.visible=!0,Y.material.uniforms.time.value=lt,G(lt,.95,dn,1.46)):(p.color.set(9926394).lerp(K,Rn(lt,0,1.1)),G(lt,.98,Je+.02,dn+.036));else if(I===5){D(X,et);let L=1-Rn(lt,.1,1.6);D(V,et*L),rt.visible=lt<2.2,rt.material.uniforms.time.value=lt,G(lt,.85*(1-Rn(lt,1.4,2.05)),Je+et*L,dn+.09)}else I===6?(D(X,et),D(O,Q*(1-Rn(lt,0,1.9))),G(lt,.9*(1-Rn(lt,1.78,2.74)),Ui+O.scale.y,1.45)):I===7?(D(X,et*(1-Rn(lt,0,1.5))),G(lt,.77*(1-Rn(lt,.9,1.75)),Je+X.scale.y,1.19)):(D(k,Q*Rn(lt,0,.97)),D(Z,.127*Rn(lt,.97,1.29)*(1-Rn(lt,1.35,2.43))),it.visible=lt>1.3&&lt<2.7,it.material.uniforms.time.value=lt,it.position.y=Je+Z.scale.y+.002)}let K=new qt(16758880);function gt(mt){I=ue.clamp(Math.trunc(mt),0,Bf.length-1),A.material=I===0?f:h,M.material=I===0?u:l,p.color.copy(K),p.opacity=.94,$(0)}let ft=(mt,lt,L,R)=>({name:mt,pos:[lt,L,R]});function bt(mt=I){let lt=[ft("下层铜线",Ni,-.35,-1.52),ft("硅衬底",-2.92,-.66,be)];return mt===0?lt.push(ft("通孔",-.82,-.15,be),ft("绝缘介质",Ni,.099,.75)):mt<5?(lt.push(ft("正性光刻胶",-2.04,.37,be)),mt<3?lt.push(ft("绝缘介质",Ni,.105,.9)):lt.push(ft(mt===3?"曝光潜像":"脱保护区域",1.47,.489,-.33))):mt<7?lt.push(ft("保留胶层",-1.85,.37,be),ft(mt===5?"露出的介质":"沟槽底部",2.635,mt===5?Je:Ui,.2)):lt.push(ft("绝缘介质",-1.88,.155,be),mt===7?ft("通孔顶面",2.635,Ui,1.32):ft("镶嵌铜线",2.635,Je,1.32)),lt}return gt(0),{setStep:gt,update:$,layers:bt}}var ps=4,xr=3.2,Xa=1.6,yf=.2,ly=xr+yf,_o=1.51,zn=-1.51,Os=2.905,_f='"Microsoft YaHei UI","PingFang SC",sans-serif';function hy(i,t,e){i.fillStyle="#000",i.fillRect(0,0,t,e),i.fillStyle="#fff",i.strokeStyle="#fff";let n=(a,c,l,h)=>i.fillRect(a,c,l,h);function s(a,c,l,h,u){for(let f=0;f<h;f++)for(let d=0;d<l;d++){let m=(f*13+d*7)%5;n(a+d*u,c+f*44,Math.max(3,u*.53),39-m*2)}}function r(a,c,l,h,u=4){i.lineWidth=u,i.strokeRect(a,c,l,h)}function o(a,c){for(let l=0;l<3;l++)r(a-25+l*9,c-25+l*9,50-l*18,50-l*18,4);n(a-2,c-31,4,62),n(a-31,c-2,62,4)}r(8,8,t-16,e-16),r(15,15,t-30,e-30,2);for(let a of[52,t-52])for(let c of[52,e-52])o(a,c);for(let a=0;a<7;a++){let c=a*9;n(100,25+c,134+7*a,4),n(287+c,25,4,93-c),n(684,25+c,245-11*a,4),n(110,428+c,215-a*6,4),n(658,428+c,257-4*a,4)}for(let a=0;a<3;a++)r(97+a*7,102+a*7,194-a*14,309-a*14,3.5),r(685+a*7,102+a*7,242-a*14,309-a*14,3.5);s(127,128,14,6,10),s(713,130,20,6,9);for(let a=0;a<9;a++){let c=32+a*6;n(c,99,3,265+a*4),n(949+a*5,143-a*5,2.5,246+a*5)}for(let a=0;a<13;a++){let c=a*9;i.lineWidth=4,i.beginPath(),i.moveTo(314+c,128),i.lineTo(314+c,169+c*.37),i.lineTo(352+c,207+c*.37),i.lineTo(352+c,386),i.lineTo(385+c,419),i.lineTo(385+c,484),i.stroke(),n(308+c,121,7,9),n(376+c,24,4,41+a%4*6),n(528+c,316+a%3*6,4,162-a%3*6)}for(let a=0;a<10;a++)r(481+a*9,91+a*9,185-a*18,202-a*18,4);for(let a=0;a<8;a++)for(let c=0;c<3;c++)n(520+a*17,26+c*17,10,10);for(let a=0;a<5;a++)n(324,249+22*a,10,10);n(901,231,6,71),n(897,296,14,14)}function uy(i,t,e){i.fillStyle="#101f36",i.fillRect(0,0,t,e);let n=i.createLinearGradient(0,e*.9,t,.06*e),s=["#0a274b","#256b99","#204070","#52396e","#b47674","#4096a9","#203261","#0b1834"];s.forEach((r,o)=>n.addColorStop(o/(s.length-1),r)),i.fillStyle=n,i.fillRect(0,0,t,e),i.lineWidth=1;for(let r=-8;r<=8;r++)for(let o=-8;o<=8;o++){let a=t/2+o*88-44,c=e/2+r*65-32.5;i.fillStyle="rgba(11,25,45,.31)",i.fillRect(a+1,c+1,86,63),i.strokeStyle="rgba(192,222,248,.51)",i.strokeRect(a+1,c+1,86,63),i.fillStyle="rgba(157,215,249,.25)";for(let l=0;l<11;l++)i.fillRect(a+5+l*7,c+5,3,21+l%4*4);i.fillRect(a+5,c+42,29,15),i.fillRect(a+42,c+42,34,15)}i.strokeStyle="rgba(218,236,255,.7)",i.lineWidth=5,i.beginPath(),i.arc(t/2,e/2,t*.485,0,Math.PI*2),i.stroke(),i.fillStyle="#111725",i.beginPath(),i.arc(t/2,e,18,0,Math.PI*2),i.fill()}function xf(i,t,e,n=!1){return new Ke({uniforms:{printing:{value:i},front:t},vertexShader:`
      varying vec2 xy;
      void main(){
        xy = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 xy;
      uniform sampler2D printing;
      uniform float front;
      void main(){
        vec2 p = ${e?"xy":"vec2(1.)-xy"};
        float line = texture2D(printing,p).r;
        float halfSlit = ${yf/(2*xr)};
        float distanceToSlit = front-xy.x;
        float dose = clamp(.5+distanceToSlit/(2.*halfSlit),0.,1.);
        float glint = 1.-smoothstep(.0,.38,abs(p.x*.83+p.y*.51-.78));
        vec3 plate = mix(vec3(.01,.021,.052),vec3(.047,.097,.16),glint);
        vec3 fg = ${e?"vec3(.96,.60,.21)":"vec3(.134,.905,1.)"};
        vec3 color = mix(plate,fg,line * ${e?"1.":"dose"});
        ${n?`color += vec3(.18,.062,.73)*(1.-smoothstep(halfSlit*.86,halfSlit,abs(distanceToSlit)));
        color += vec3(.5,.44,.7)*(1.-smoothstep(.001,.004,abs(distanceToSlit))); `:""}
        gl_FragColor = vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function h0(i,t){let e=t/100;i.fillStyle="#0d2034",i.fillRect(0,0,512,448),i.fillStyle="#b4c4d9",i.textAlign="left",i.textBaseline="middle",i.font="bold 39px "+_f,i.fillText("相对位移",32,48),i.fillStyle="#415a70",i.fillRect(32,83,448,2);for(let[n,s,r,o,a]of[["掩模",154,"+",ps,"#ffc076"],["晶圆",325,"−",1,"#71ebff"]]){i.fillStyle=a,i.font="bold 46px "+_f,i.fillText(n,32,s),i.font="bold 66px Consolas,monospace",i.fillText(r+(o*e).toFixed(2),247,s);let c=s+58;i.fillStyle="#233f55",i.fillRect(33,c,446,13);let l=o/ps*446*e;i.fillStyle=a,i.fillRect(o===ps?33:479-l,c,l,13);for(let h=0;h<=16;h++)i.fillStyle="#6a8498",i.fillRect(33+446*(h/16),c+18,2,h%4?6:12)}}function u0(i,t){let{mat:e,box:n,group:s,cyl:r,ring:o,mesh:a,canvasTex:c}=t,l=s(i),h=s(l),u=s(l,0,_o),f=s(l,0,zn);l.name="反向同步扫描",h.name="固定机架与狭缝位置",u.name="掩模台 · +4v",f.name="晶圆台 · −v";let d=e(12898780,.44,.33),m=e(9479096,.7,.27),x=e(2373197,.55,.34),g=e(1121841,.34,.31),p=e(13602375,.67,.28),b=e(5268601,.61,.26),v=(F,Y=1)=>new fe({color:F,opacity:Y,transparent:Y<1,depthWrite:Y===1}),_=v(6022655),w=v(16758368),S={value:0},T=c(1024,512,hy),C=(F,Y,rt,it,ut,W,q,H=36)=>{let N=r(F,Y,rt,it,ut,W,q,H);return N.rotation.x=Math.PI/2,N},y=(F,Y,rt,it,ut,W,q)=>{let H=o(F,Y,rt,it,ut,W,q);return H.rotation.x=0,H};function M(F,Y,rt,it,ut=.05){C(F,g,Y,rt,it,ut,.018,18),C(F,m,Y,rt,it+.011,ut*.76,.017,16),C(F,g,Y,rt,it+.022,ut*.43,.005,6)}function A(F,Y,rt,it,ut,W,q){return a(F,Y,rt,it,ut,new Te(W,q))}let P=F=>new fe({map:F});function O(F,Y,rt,it,ut,W,q,H="#dbeafa"){let N=c(768,Math.max(32,Math.round(768*W/ut)),(I,G,j)=>{I.fillStyle="#12253b",I.fillRect(0,0,G,j),I.fillStyle=H,I.font="bold "+Math.floor(j*.72)+"px "+_f,I.textAlign="center",I.textBaseline="middle",I.fillText(q,G/2,j*.535,G*.96)});A(F,P(N),Y,rt,it,ut,W)}n(h,x,0,0,-.286,8.45,5.98,.34,.126);for(let F of[_o,zn]){n(h,d,0,F,-.104,8.59,2.975,.2,.098),n(h,b,0,F,.003,8.32,2.72,.099,.065),n(h,g,0,F,.056,8.16,2.53,.045,.033);for(let rt of[-1,1]){for(let it of[.88,1.04])n(h,m,0,F+rt*it,.094,8.06,.115,.06,.016),n(h,x,0,F+rt*it,.126,7.98,.022,.013);for(let it=0;it<32;it++){let ut=-3.92+it*7.84/31;n(h,b,ut,F+rt*.664,.087,.194,.223,.034,.009)}for(let it of[-1,1])M(h,4.1*it,F+1.34*rt,.05,.057),n(h,m,3.955*it,F+rt*.745,.138,.17,.995,.11,.027),M(h,3.955*it,F+rt*.657,.197)}let Y=F>0?1:-1;n(h,x,0,F-1.235*Y,.168,7.7,.225,.091,.017);for(let rt=-45;rt<=45;rt++){let it=rt%5===0?.135:.058;n(h,rt%5===0?d:m,rt*.085,F-Y*(1.14+it/2),.218,.013,it,.008)}}n(u,m,0,0,.183,3.89,2.186,.18,.083),n(u,x,0,0,.266,3.7,2.041,.064,.041),n(u,p,0,0,.302,3.37,1.791,.027,.016),n(u,g,0,0,.324,3.32,1.744,.028,.016),A(u,xf(T,S,!0),0,0,.341,xr,Xa).name="反射掩模图形";for(let F of[-1,1]){for(let Y of[-1,1])n(u,d,1.747*F,.581*Y,.318,.148,.623,.066,.024),M(u,1.747*F,.766*Y,.355,.044),M(u,1.747*F,.391*Y,.355,.044),n(u,b,1.8*F,.961*Y,.323,.128,.076,.024,.009);n(u,w,0,F*1.041,.302,.043,.119,.043),n(u,m,0,F*.93,.303,3.189,.044,.016,.007);for(let Y=-6;Y<=6;Y++)C(u,x,.222*Y,F*.929,.315,.017,.01,8)}n(f,b,0,0,.178,2.46,2.153,.18,.093),C(f,g,0,0,.223,1.207,.157,112),C(f,m,0,0,.301,1.164,.073,112),y(f,x,0,0,.34,1.135,.017),C(f,g,0,0,.346,1.092,.038,112);for(let F=0;F<24;F++){let Y=2*Math.PI*F/24,rt=1.115*Math.cos(Y),it=1.115*Math.sin(Y);C(f,F%3?b:p,rt,it,.351,.022,.024,12)}for(let F of[-1,1])for(let Y of[-1,1])M(f,1.128*F,.934*Y,.284,.06),n(f,m,1.2*F,.813*Y,.247,.086,.473,.087,.027);C(f,m,0,0,.363,1.038,.023,112),a(f,P(c(768,768,uy)),0,0,.379,new hs(1.025,112)),n(f,_,0,0,.385,xr/ps+.043,Xa/ps+.043,.007),A(f,xf(T,S,!1),0,0,.39,xr/ps,Xa/ps).name="晶圆面曝光场",n(f,_,0,1.155,.356,.04,.108,.034);for(let[F,Y,rt]of[[_o,1,.369],[zn,ps,.414]]){let it=yf/Y,ut=Xa/Y;for(let[W,q,H]of[[2.5,8468735,.15],[1.5,9063167,.25],[1,9527807,.67],[.26,14470399,.91]]){let N=A(h,v(q,H),0,F,rt+.003/W,it*W,ut);N.renderOrder=12+Math.round(3-W)}for(let W of[-1,1]){n(h,v(12824831),W*it*.5,F,rt+.019,.009,ut,.007);let q=F+W*(ut*.5+.047);n(h,v(7026683),0,q,rt+.018,it+.074,.063,.02,.008)}}for(let F of[-1,1]){let Y=Os*F;n(h,m,Y,zn,.175,2.245,2.04,.157,.063),n(h,g,Y,zn,.249,2.138,1.939,.073,.034);for(let rt of[-1,1])for(let it of[-1,1])M(h,Y+.993*rt,zn+.894*it,.288,.032)}let E=c(512,448,F=>h0(F,0));A(h,P(E),-Os,zn,.292,1.966,1.72),O(h,Os,zn+.699,.296,1.85,.244,"潜像放大","#73e9ff");let z=1.965;A(h,xf(T,S,!1,!0),Os,zn,.297,z,z*Xa/xr);let X=n(l,_,Os,zn-.669,.301,z,.047,.025);n(h,b,Os,zn-.669,.294,z,.047,.01);for(let[F,Y,rt,it,ut]of[[1,_o,"掩模台   +4v",w,"#ffc074"],[-1,zn,"晶圆台   −v",_,"#69eaff"]]){let W=Y+1.246*F;n(h,x,0,W,.126,7.703,.284,.14,.026),O(h,-2.775,W,.199,1.966,.24,rt,ut);let q=F===1?2.72:.68,H=F===1?-.964:1.918;n(h,it,H+q*F*.5,W,.206,q,.046,.017,.008);let N=new oe(new er(.093,.198,4),it);N.rotation.z=-F*Math.PI*.5,N.position.set(H+F*(q+.065),W,.207),h.add(N);for(let I=0;I<5;I++)n(h,I<3?it:b,3.263+.086*I,W,.21,.039,.094,.018)}for(let F of[h,u,f])t.bake(F);l.traverse(F=>{F.isMesh&&(F.castShadow=!1)});let V=0;function k(F){let Y=ue.clamp(F,0,1);u.position.x=(Y-.5)*ly,f.position.x=-u.position.x/ps,S.value=.5+u.position.x/xr,X.scale.x=z*Math.max(1e-4,Y),X.position.x=Os-z*(1-Y)*.5;let rt=Math.round(100*Y);rt!==V&&(h0(E.image.getContext("2d"),rt),E.needsUpdate=!0,V=rt)}let Z=()=>[{name:"掩模台",pos:[-3.6,_o+.86,.21]},{name:"固定照明狭缝",pos:[.08,_o+.445,.399]},{name:"晶圆台",pos:[-3.6,zn-.86,.21]},{name:"曝光潜像",pos:[Os,zn,.301]}],J=()=>k(0);return J(),{setStep:J,update:k,layers:Z}}var wh=-8.475,_r=8.475,Fi=3.5,Th=1.722,qa=Math.PI/2,f0=Math.PI*2,kn=(i,t,e)=>ue.smoothstep(i,t,e);function fy(i){return i.canvasTex(2048,1024,(t,e,n)=>{let s=(a,c,l,h,u)=>{t.fillStyle=a,t.fillRect(c,l,h,u)};s("#80929f",0,0,e,n);let r=e/20;for(let a=0;a<20;a++)for(let c=0;c<10;c++){let l=a*r,h=c*r,u=c===1||c===7||a===0||a===19||a===4||a===15;if(s(u?"#b1c2ce":(a+c)%3?"#cbd6dd":"#c5d2db",l+.84,h+.84,r-1.68,r-1.68),s("#d8e2e7",l+1,h+1,r-2,1.15),u){t.beginPath();for(let f=0;f<12;f++)for(let d=0;d<12;d++){let m=l+9+7.65*f,x=h+9+7.65*d;t.moveTo(m+1.87,x),t.arc(m,x,1.87,0,f0)}t.fillStyle="#596e81",t.fill()}for(let f of[5,r-5])for(let d of[5,r-5])s("#8192a0",l+f,h+d,2.4,2.4)}let o=(a,c,l,h,u,f=3)=>{t.lineWidth=f,t.strokeStyle=u,t.strokeRect(a,c,l,h)};for(let[a,c]of[[49,411],[470,1108],[1588,411]]){o(a,292,c,492,"#edf5f7",6),o(a,292,c,492,"#58778a",2);for(let l of[a,a+c-36])for(let h of[292,777])s("#1972b6",l,h,36,7)}for(let a of[wh,_r]){let c=(a+12)*e/24;o(c-81,702,162,183,"#64727d",16),o(c-81,702,162,183,"#ffc64b",7);for(let l=0;l<13;l++)t.save(),t.translate(c-76+l*12,884),t.rotate(.5),s(l%2?"#ffc74d":"#2d414e",-4,-7,9,15),t.restore()}s("#667c8b",0,905,e,96),s("#98b4b8",0,912,e,82);for(let a of[907,996])s("#fff5c3",0,a,e,4);for(let a=0;a<20;a++)s("#849fa7",a*r,913,1.3,80);for(let a of[115,415,740,1250,1580,1890]){t.save(),t.translate(a,952);for(let c=0;c<2;c++)t.beginPath(),t.moveTo(0,-19),t.lineTo(22,0),t.lineTo(0,19),t.lineWidth=8,t.strokeStyle="#ecf4f1",t.stroke(),t.translate(23,0);t.restore()}t.fillStyle="#f6fbff",t.textAlign="center",t.font="700 43px Arial",t.fillText("BAY   04",e/2,968);for(let a of[538,1393])for(let c=0;c<7;c++)s("#e9f0f0",a+c*17,916,9,72)})}function d0(i,t){let{mat:e,group:n,box:s,cyl:r,pipe:o,mesh:a}=t,c=n(i),l=e(15330802,.26,.31),h=e(12175057,.38,.31),u=e(16251127,.19,.36),f=e(8821419,.69,.34),d=e(14213606,.69,.27),m=e(2439244,.48,.33),x=e(4940663,.58,.34),g=e(1056300,.16,.49),p=e(1334697,.38,.33),b=e(479594,.58,.24),v=e(2328982,.43,.34),_=e(13732402,.55,.26),w=e(16100898,.31,.36),S=e(12799028,.24,.29),T=new fe({color:3731408}),C=new fe({color:15597055}),y=new We({color:14385443,metalness:.18,roughness:.22,opacity:.69,transparent:!0,depthWrite:!1}),M=(H,N,I,G,j,D,et,Q=!1)=>{let $=t.canvasTex(512,128,K=>{K.fillStyle=Q?"#e9eef2":"#152f44",K.fillRect(0,0,512,128),K.fillStyle=Q?"#164f95":"#36abc6",K.fillRect(0,0,12,128),K.fillStyle=Q?"#172d40":"#f7fcff",K.font="700 52px Arial",K.fillText(D,31,62,465),K.font="600 28px Consolas",K.fillStyle=Q?"#41627d":"#a8d2e4",K.fillText(et,32,104,459)});a(H,new fe({map:$}),N,I,G,new Te(j,j*.25))};function A(H,N,I,G,j,D=7,et=!1){for(let Q=0;Q<D;Q++)s(H,x,N,I+.051*Q,G,et?.014:j,.022,et?j:.014)}function P(H,N,I,G){r(H,x,N,I+.165,G,.042,.33,12),r(H,m,N,I+.015,G,.105,.037,16);for(let[j,D]of[T,w,S].entries())r(H,D,N,I+.309+.098*j,G,.083,.091,20);r(H,x,N,I+.568,G,.088,.038,16)}s(c,x,0,-.357,0,23.7,.234,11.7,.081),s(c,f,0,-.197,0,24.03,.222,12.02,.058),s(c,h,0,-.057,0,24,.112,12,.026);let O=new We({map:fy(t),metalness:.13,roughness:.63});a(c,O,0,-4e-4,0,new Te(23.98,11.98)).rotation.x=-qa;for(let H=0;H<19;H++){let N=(H-9)*1.217;s(c,m,N,-.31,5.9,.926,.127,.062);for(let I=-2;I<=2;I++)s(c,f,N+.164*I,-.31,5.94,.025,.122,.032);s(c,d,N,-.184,6.011,.744,.038,.022)}function E(H,N){let I=n(c,H,0,0),G=N?-1:1,j=.547*G,D=N?5.37:5.66,et=1.835*G;for(let $ of[j-1.81,j+1.81])for(let K of[-1.78,1.864])r(I,m,$,.081,K,.165,.162,16),r(I,f,$,.184,K,.105,.097,16);s(I,x,j,.288,.02,4.244,.139,4.406,.037),s(I,l,j,.48,0,4.211,.281,4.335,.031),s(I,h,j,(D+.51)/2,-1.478,4.147,D-.64,1.34,.039);for(let $ of[-1,1]){let K=j+$*2.015;s(I,l,K,(D+.48)/2,.001,.113,D-.55,4.23,.018);for(let gt=0;gt<3;gt++){let ft=(gt-1)*1.374;s(I,u,K+$*.063,2.645,ft,.05,3.92,1.353,.017),A(I,K+$*.095,1.024,ft,1.03,8,!0),A(I,K+$*.095,3.933,ft,1.03,8,!0)}}s(I,m,1.679*G,2.43,.865,1.69,3.823,.391),s(I,m,-1.143*G,2.43,1.781,.644,3.823,.372),s(I,h,j,D-.296,0,4.207,.467,4.323,.038),s(I,u,j,D-.055,0,4.105,.101,4.207,.023),s(I,N?p:v,j,D-.615,2.157,4.196,.15,.053),s(I,u,j,D-.296,2.161,4.191,.529,.054,.015),M(I,j,D-.3,2.194,1.89,N?"COAT   /   DEV":"FOUP  BUFFER",N?"TRACK    ·    01":"STOCKER    ·    02",!0);for(let $=-1;$<=1;$++){s(I,h,j+1.328*$,D+.006,-.04,1.236,.043,3.78,.019);for(let K=0;K<10;K++)s(I,x,j+1.328*$,D+.03,-1.574+.069*K,.961,.009,.032)}P(I,j+G*1.693,D,.983),s(I,g,0,2.459,.446,1.443,1.658,.098);for(let $ of[-1,1])s(I,m,$*.709,2.459,1.38,.048,1.612,1.783);s(I,l,0,1.077,2.084,1.652,1.05,.164,.022),A(I,0,.827,2.172,1.216,8);for(let $ of[-1,1])s(I,d,$*.761,2.502,2.129,.109,1.674,.191,.015),s(I,x,$*.696,2.45,2.205,.04,1.51,.042),s(I,x,$*.566,.905,3.204,.156,1.58,.214,.017),s(I,f,$*.566,.132,3.204,.267,.264,.395,.026),s(I,h,$*.566,.905,3.006,.105,.164,1.702),s(I,m,$*.58,1.553,3.135,.105,.109,1.895);s(I,f,0,1.641,2.413,1.552,.106,3.45,.016),s(I,x,0,1.707,2.447,1.285,.026,3.127);for(let $ of[-1,1]){s(I,d,$*.492,1.707,2.421,.126,.027,3.165);for(let K=0;K<7;K++)s(I,m,$*.492,1.718,2.344+K*.251,.1,.008,.045)}s(I,p,0,1.599,4.151,1.415,.058,.025),s(I,T,0,1.65,4.153,.291,.037,.028),s(I,u,0,3.773,2.096,1.622,1.079,.18,.02),s(I,x,0,3.709,2.211,1.223,.587,.098,.024),s(I,b,0,3.725,2.27,1.113,.461,.027),M(I,0,3.738,2.292,1.02,N?"LP   /   A-01":"LP   /   B-02","AUTO  •  FOUP"),s(I,l,j,D-.916,2.07,4.115,.473,.189);for(let $=0;$<3;$++)s(I,$===0?T:f,-.52+.156*$,3.325,2.203,.099,.038,.018);for(let $ of[w,S]){let K=r(I,$,.5,3.349,$===S?2.25:2.211,$===S?.057:.094,.065,16);K.rotation.x=qa}if(N)for(let $=0;$<3;$++){let K=1.184+$*1.235;s(I,l,et,K,2.037,1.61,1.194,.26,.031),s(I,m,et,K+.057,2.184,1.407,.738,.076,.026),s(I,b,et,K+.057,2.228,1.313,.611,.023,.015),s(I,f,et,K-.188,2.259,1.223,.049,.027);for(let gt=0;gt<2;gt++)s(I,x,et,K-.447+gt*.068,2.178,1.201,.027,.018);s(I,T,et+.548,K+.511,2.176,.172,.048,.036)}else for(let $=0;$<3;$++){let K=.616+1.348*$;s(I,x,et,K,1.627,1.525,.085,1.317),s(I,l,et,K+.023,2.293,1.541,.147,.091,.015),s(I,T,et+.469,K+.025,2.347,.134,.056,.018),$!==1?z(I,et,K+.087,1.761):(s(I,x,et,K+.455,1.638,1.476,.693,.343),A(I,et,K+.29,1.811,.957,7))}for(let[$,K]of[[G*.919,.186],[-G*1.136,.612]])s(I,u,$,2.52,2.094,K,3.918,.159,.015),K>.22&&(A(I,$,.903,2.179,K*.71,11),s(I,x,$,2.417,2.224,.058,.58,.055,.009));let Q=n(i,H,2.454,2.029);return s(Q,l,0,0,0,1.364,1.465,.069,.013),s(Q,h,0,0,.042,1.193,1.247,.016),s(Q,m,0,.026,.066,.924,.438,.058,.011),s(Q,b,0,.026,.102,.876,.393,.014),t.bake(Q),Q}function z(H,N,I,G){let j=n(H,N,I,G);s(j,m,0,.047,0,1.078,.094,.973,.027),s(j,y,0,.515,0,1.048,.884,.947,.108);for(let D=0;D<10;D++)r(j,D%2?d:f,0,.139+D*.078,0,.431,.022,26);for(let D of[-1,1]){for(let et of[-.296,.306])s(j,_,D*.518,.493,et,.047,.771,.044);s(j,x,D*.555,.591,0,.094,.083,.341,.014),s(j,m,D*.593,.546,0,.063,.214,.29,.013)}return s(j,_,0,.928,0,.733,.066,.639,.026),s(j,m,0,.985,0,.33,.073,.312,.012),s(j,h,0,1.037,0,.466,.06,.496,.012),j}let X=E(wh,!0),V=E(_r,!1);s(c,h,-6.64,2.61,-.29,1.081,1.462,1.44,.047);for(let H of[-6.848,-6.449])s(c,x,H,2.61,-.29,.081,1.607,1.513,.017);for(let H of[-11.16,-5.61,0,5.61,11.16]){s(c,f,H,3.978,-4.87,.184,7.95,.211,.019),s(c,l,H,3.978,-4.746,.117,7.924,.059),s(c,x,H,.104,-4.87,.485,.208,.541,.023),s(c,d,H,.314,-4.87,.302,.209,.318,.018);for(let N=0;N<4;N++)s(c,x,H,1.515+1.625*N,-4.87,.263,.106,.329)}for(let H=0;H<4;H++){let N=5.36+.297*H,I=[f,p,x,v][H];r(c,I,0,N,-4.58,.097,22.31,16).rotation.z=qa;for(let G=-4;G<=4;G++)r(c,d,G*2.685,N,-4.58,.118,.095,12).rotation.z=qa;for(let G of[-1,1]){let j=G*(10.81-.334*H);o(c,I,[[j,N,-4.58],[j-G*.21,N-.148,-4.53],[j-G*.28,N-.56,-4.264],[j-G*.28,3.46,-4.146],[j-G*.28,3.23,-3.93],[j-G*.28,3.201,-2.04]],.083)}}for(let H=0;H<8;H++){let N=(H-3.5)*2.796,I=n(c,N,7.792,-4.487);s(I,h,0,0,0,2.751,.209,2.045,.029),s(I,l,0,.157,0,2.643,.184,1.894,.037),s(I,x,0,.232,0,1.647,.074,1.667,.019),r(I,m,0,.295,0,.789,.079,36);for(let G=0;G<9;G++){let j=n(I);j.rotation.y=f0*G/9,s(j,f,0,.36,.466,.233,.037,.536,.017).rotation.set(.075,.236,-.405)}r(I,d,0,.391,0,.229,.128,20),r(I,x,0,.468,0,.144,.044,16);for(let G of[-1,1])s(I,u,G*1.195,.25,0,.194,.094,1.663,.013),s(I,m,G*1.017,.248,0,.041,.048,1.481);for(let G=-5;G<=5;G++)s(I,d,0,.447,G*.136,Math.sqrt(.81**2-(G*.136)**2)*2,.016,.022);s(I,x,0,-.121,.012,2.493,.075,1.624);for(let G=-6;G<=6;G++)s(I,l,0,-.157,G*.122,2.458,.038,.068);s(I,m,0,-.072,1.026,2.716,.14,.061),s(I,C,0,-.073,1.069,2.603,.074,.032)}s(c,x,0,7.528,-4.897,22.574,.193,.237);for(let H of[-1,1]){let N=H*11.164;s(c,d,N,8.484,-4.875,.234,1.329,.274,.013),s(c,h,N,9.144,-.655,.242,.16,8.727,.023),s(c,x,N,9.079,-.611,.137,.154,8.741),s(c,f,N,8.632,-3.807,.137,.146,2.283).rotation.x=-.378,s(c,h,N,8.932,Fi,.179,.416,.216,.012),s(c,x,N,8.704,Fi,.246,.098,.956,.011)}for(let H of[-1,1]){let N=Fi+H*.279;s(c,d,0,8.588,N,23.236,.143,.28,.012),s(c,f,0,8.398,N,23.235,.273,.126,.011),s(c,x,0,8.278,N,23.231,.061,.274,.009),s(c,p,0,8.436,N+H*.071,23.195,.075,.025);for(let I=0;I<13;I++){let G=(I-6)*1.826;s(c,x,G,8.476,N+H*.092,.131,.221,.042),s(c,T,G,8.494,N+H*.122,.054,.053,.027)}}for(let H of[-1,1]){s(c,m,H*11.559,8.423,Fi,.217,.458,.877,.027);for(let N=-1;N<=1;N++)s(c,w,H*11.559,8.438+N*.104,Fi+.45,.144,.042,.022)}t.bake(c);let k=n(i,0,0,Fi),Z=n(k);s(Z,m,0,8.294,0,1.801,.359,.199,.033),s(Z,x,0,8.047,0,2.071,.156,.936,.049),s(Z,u,0,7.738,0,2.133,.554,1.254,.087),s(Z,p,0,7.572,0,2.146,.151,1.269,.048),s(Z,m,0,7.404,0,1.742,.149,1.091,.043),M(Z,0,7.815,.634,.955,"OHT   04","BAY  ·  04");for(let H of[-1,1]){s(Z,x,H*.977,7.481,0,.227,.463,1.166,.033),s(Z,l,H*.971,7.273,0,.199,.332,1.083,.025),s(Z,T,H*.747,7.807,.632,.276,.083,.025),s(Z,x,H*.741,7.798,-.631,.288,.126,.023);for(let N=-1;N<=1;N++)s(Z,x,H*1.064,7.84,N*.256,.026,.114,.073);for(let N of[-1,1]){let I=r(Z,g,H*.632,8.401,N*.121,.116,.075,18);I.rotation.x=qa}}let J=n(k);s(J,m,0,1.175,0,1.021,.141,.785,.034),s(J,d,0,1.28,0,.895,.082,.578,.026),s(J,w,0,1.193,.397,.367,.061,.014);for(let H of[-1,1])s(J,f,H*.411,1.221,0,.128,.187,.665,.018);let F=[];for(let H of[-.38,.38])for(let N of[-.247,.247])F.push(s(k,m,H,0,N,.068,1,.026));let Y=z(i,0,0,Fi),rt=z(i,_r,Th,Fi);for(let H of[Y,rt,Z,J])t.bake(H);let it=[-1,1].map(H=>{let N=n(J);return s(N,x,H*.286,1.081,0,.093,.137,.401,.009),s(N,_,H*.235,1.016,0,.125,.04,.373,.007),{side:H,jaw:N}}),ut=.999,W=5.895;function q(H){let N=ue.clamp(H,0,1),I=kn(N,.008,.236),G=kn(N,.236,.527),j=kn(N,.527,.663),D=kn(N,.677,.777),et=kn(N,.777,.912),Q=kn(N,.912,.986),$=.119*(kn(N,.663,.677)-kn(N,.986,1)),K=kn(N,.699,.885),gt=kn(N,.771,.935),ft=_r+(wh-_r)*(G-et),bt=Th+(W-Th)*(I-j),mt=bt+(W-Th)*(D-Q);k.position.x=ft,J.position.y=mt;for(let{side:lt,jaw:L}of it)L.position.x=lt*$;for(let lt of F){let L=mt+1.229,R=7.377;lt.scale.y=R-L,lt.position.y=(R+L)/2}X.position.y=2.454+1.512*(kn(N,.633,.694)-kn(N,.888,.954)),V.position.y=2.454+1.512*(kn(N,.696,.769)-kn(N,.937,.998)),Y.position.set(_r+(wh-_r)*G,bt,Fi+(ut-Fi)*K),rt.position.z=ut+(Fi-ut)*gt,Y.visible=N<.953,rt.visible=N>.694}return q(0),{update:q,layers:()=>[{name:"涂胶显影机",pos:[-9.31,4.956,2.2]},{name:"EUV 光刻机",pos:[-.97,5.86,2.32]},{name:"晶圆盒缓存区",pos:[9.67,4.032,2.21]},{name:"架空搬送轨道",pos:[3.414,8.454,3.787]}]}}var dy={jet:i0,pulse:o0,debris:a0,process:l0,scan:u0,fab:d0};function p0(i,t,e){let n=new Map,s=new Ci(-1,1,1,-1,.03,110),r=mn("lensArea"),o=mn("lensScreen"),a=null,c=null,l=null;for(let d of i.children)d.isLight&&d.layers.enable(1);function h(d){let m=d?.lesson?.micro,[x,g]=m||[],p=d?.lesson?.source,b=n.get("input");b&&b.source!==p&&(b.program.dispose?b.program.dispose():b.group.traverse(C=>{C.geometry?.dispose(),C.material?.map?.dispose(),C.material?.dispose()}),b.group.removeFromParent(),n.delete("input"));for(let C of n.values())C.group.visible=!1;if(r.hidden=!0,t.layers.set(0),a=null,l=null,!x)return null;if(!n.has(x)){let C=On(i);C.name="原理局部 · "+x,C.userData.annotation=!0;let y=x==="input"?(p.type==="tin"?s0:$p)(C,ti,p):dy[x](C,ti);n.set(x,{group:C,program:y,source:p}),Oa()}let v=n.get(x);v.group.visible=!0;let _=x!=="fab";v.program.setStep?.(g),v.group.traverse(C=>C.layers.set(_?1:0)),a=v,_&&(t.layers.set(1),c=No.find(C=>C.id===d.part),r.hidden=!1,r.dataset.action="part:"+d.part,r.setAttribute("aria-label","收起特写，查看"+c.title),mn("lensTag").textContent=c.title+"  ↗",u());function w(C){let y=v.program.update(x==="process"?C*3:C);p&&d.lesson.update?.(y||v.program.meta(C))}let S=v.program.layers?.(g)||[],T=p?v.program.progress(p.i):0;return p&&(d.lesson.camera=v.program.camera),w(T),{seek:w,points:S,detail:_,start:T,camera:v.program.camera,grid:v.program.root?.getObjectByName("import:cells")}}function u(){if(r.hidden){l=null;return}let d=e.domElement.getBoundingClientRect(),m=o.getBoundingClientRect(),x=m.width,g=m.height;if(!x||!g){l=null;return}l=[m.left-d.left,d.bottom-m.bottom,x,g];let p=c,b=new B(...p.focus);s.position.copy(b).addScaledVector(new B(...p.dir||[.43,.29,1]).normalize(),26),s.lookAt(b);let v=Math.max(p.size,(p.width||p.size*1.2)*g/x)*.55;s.top=v,s.bottom=-v,s.right=v*x/g,s.left=-s.right,s.updateProjectionMatrix()}function f(){if(!a||!l||r.hidden)return;let d=e.getSize(new yt);e.setScissorTest(!0),e.setScissor(...l),e.setViewport(...l),e.render(i,s),e.setScissorTest(!1),e.setViewport(0,0,d.x,d.y)}return{configure:h,draw:f,layout:u}}var m0={type:"change"},Mf={type:"start"},x0={type:"end"},Eh=new ls,g0=new ci,py=Math.cos(70*ue.DEG2RAD),sn=new B,Vn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vf=1e-6,yo=class extends Aa{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ls.ROTATE,MIDDLE:Ls.DOLLY,RIGHT:Ls.PAN},this.touches={ONE:Us.ROTATE,TWO:Us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Ln,this._lastTargetPosition=new B,this._quat=new Ln().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new B,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new B,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gy.bind(this),this._onPointerDown=my.bind(this),this._onPointerUp=xy.bind(this),this._onContextMenu=Ty.bind(this),this._onMouseWheel=vy.bind(this),this._onKeyDown=My.bind(this),this._onTouchStart=by.bind(this),this._onTouchMove=Sy.bind(this),this._onMouseDown=_y.bind(this),this._onMouseMove=yy.bind(this),this._interceptControlDown=wy.bind(this),this._interceptControlUp=Ey.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(m0),this.update(),this.state=Pe.NONE}update(t=null){let e=this.object.position;sn.copy(e).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Vn:n>Math.PI&&(n-=Vn),s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=sn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Eh.origin.copy(this.object.position),Eh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Eh.direction))<py?this.object.lookAt(this.target):(g0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Eh.intersectPlane(g0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vf||this._lastTargetPosition.distanceToSquared(this.target)>vf?(this.dispatchEvent(m0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Vn/60*this.autoRotateSpeed*t:Vn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){sn.setFromMatrixColumn(e,0),sn.multiplyScalar(-t),this._panOffset.add(sn)}_panUp(t,e){this.screenSpacePanning===!0?sn.setFromMatrixColumn(e,1):(sn.setFromMatrixColumn(e,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(t),this._panOffset.add(sn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function my(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function gy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function xy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(x0),this.state=Pe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function _y(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pe.DOLLY;break;case Ls.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}break;case Ls.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Mf)}function yy(i){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function vy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(i.preventDefault(),this.dispatchEvent(Mf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(x0))}function My(i){this.enabled!==!1&&this._handleKeyDown(i)}function by(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Us.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Pe.TOUCH_ROTATE;break;case Us.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case Us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pe.TOUCH_DOLLY_PAN;break;case Us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Mf)}function Sy(i){switch(this._trackPointer(i),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pe.NONE}}function Ty(i){this.enabled!==!1&&i.preventDefault()}function wy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ey(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ah(i){let t=Fa(1536,768,(n,s,r)=>{let o=s/16;function a(c,l,h,u,f,d,m){n.save(),n.filter="blur("+f+"px)",n.translate(s/2+c*o,r/2+l*o),n.fillStyle="rgba(6,17,37,"+d+")",n.beginPath(),m?n.ellipse(0,0,o*h/2,o*u/2,0,0,Math.PI*2):n.rect(-o*h/2,-o*u/2,o*h,o*u),n.fill(),n.restore()}a(0,0,12.5,4.87,50,.26,!1),a(0,0,12.1,4.46,18,.49,!1),a(.06,.01,11.64,4.17,6,.34,!1);for(let c of[-5.38,-2.8,1.3,5.18])for(let l of[-1.78,1.78])a(c,l,.71,.72,6,.55,!0),a(c,l,.492,.5,1,.94,!0)}),e=Qn(i,new fe({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),0,-.012,0,new Te(16,8));e.rotation.x=-Math.PI/2}function _0(i){let t=new Map,e=[],n=384,s=new Uint8Array(n*n*4),r=51996;function o(){return r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296}for(let c=0;c<n;c++){let l=o();for(let h=0;h<n;h++){l=l*.91+.09*o();let u=(c*n+h)*4;s[u]=o()*255,s[u+1]=Math.max(0,Math.min(255,l*357-51)),s[u+2]=o()*255,s[u+3]=255}}let a=new Wi(s,n,n);return a.wrapS=a.wrapT=As,a.generateMipmaps=!0,a.minFilter=ji,a.magFilter=un,a.needsUpdate=!0,i.traverse(c=>{if(!c.isMesh)return;let l=c.userData.original??c.material;if(!(!l.isMeshStandardMaterial||l.transparent||l.map||l.roughness<.16)){if(!t.has(l)){let h=l.clone();h.metalness>.52?(h.roughness=Math.max(.172,h.roughness*.865),h.metalness=Math.min(.95,h.metalness+.04)):h.color.r>.39&&(h.roughness=.39),h.onBeforeCompile=f=>{f.uniforms.finishTexture={value:a},f.vertexShader=`varying vec3 surfaceXYZ;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
surfaceXYZ=(modelMatrix*vec4(position,1.)).xyz;`),f.fragmentShader=`varying vec3 surfaceXYZ;uniform sampler2D finishTexture;
`+f.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          vec2 sheetCoord=surfaceXYZ.xy+surfaceXYZ.z*vec2(.461,.736);
          vec2 streak=texture2D(finishTexture,sheetCoord*vec2(.085,1.66)).rg-.5;
          vec3 grain=texture2D(finishTexture,sheetCoord*vec2(.90,.95)).rgb-.5;
          vec3 variation=texture2D(finishTexture,sheetCoord*vec2(.012,.017)).rgb-.5;
          roughnessFactor=clamp(roughnessFactor+.095*grain.x+.037*variation.b+.097*streak.y,.13,.94);
          diffuseColor.rgb*=1.+.045*grain.z+.016*variation.r+.036*streak.y;
        `).replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          normal=normalize(normal+vec3(grain.x,grain.z,streak.y)*.012);
        `)},h.customProgramCacheKey=()=>"lens-finish-02",t.set(l,h)}e.push([c,l,t.get(l)])}}),c=>{for(let[l,h,u]of e)l.material=c?u:h}}var rn={west:-19.4,east:25.5,north:-17.8,south:25.5,top:12.6},Mo=(rn.east+rn.west)/2,Za=(rn.south+rn.north)/2,bo=rn.east-rn.west,ja=rn.south-rn.north,Oi=Math.PI,vo=(i,t,e)=>new fe({color:new qt(i,t,e)});function Ay(i){let t=7135,e=()=>(t=1664525*t+1013904223>>>0)/4294967296,n=(h,u,f,d)=>{let m=new We({map:h,metalness:u,roughness:f});return d&&(m.bumpMap=h,m.bumpScale=d),m},s=i.canvasTex(1024,1024,h=>{h.fillStyle="#798c9a",h.fillRect(0,0,1024,1024);for(let u=0;u<4;u++)for(let f=0;f<4;f++){let d=u*256,m=f*256;if(h.fillStyle=["#b9c7d0","#bbc8d1","#becad2","#b8c6ce"][Math.floor(e()*4)],h.fillRect(d+1.2,m+1.2,253.6,253.6),h.lineWidth=1.3,h.strokeStyle="#d7dfe4",h.strokeRect(d+2.1,m+2.1,251.8,251.8),u===1&&f===2||u===3&&f===0){h.fillStyle="#abbcc6",h.fillRect(d+10,m+10,236,236),h.fillStyle="#7e949f",h.beginPath();for(let g=0;g<21;g++)for(let p=0;p<21;p++){let b=d+18+11*g,v=m+18+11*p;h.moveTo(b+2.8,v),h.arc(b,v,2.8,0,2*Oi)}h.fill()}for(let g of[9,247])for(let p of[9,247])h.fillStyle="#748490",h.beginPath(),h.arc(d+g,m+p,2.8,0,2*Oi),h.fill(),h.fillStyle="#c6d0d6",h.beginPath(),h.arc(d+g,m+p,1.51,0,2*Oi),h.fill()}for(let u=0;u<19580;u++)h.fillStyle=u%2?"rgba(52,70,88,.035)":"rgba(250,255,255,.067)",h.fillRect(e()*1024,e()*1024,1+e()*2,1+e())});s.wrapS=s.wrapT=As,s.repeat.set(12,12);let r=i.canvasTex(384,512,h=>{let u=h.createLinearGradient(0,0,0,512);u.addColorStop(0,"#c4d0d8"),u.addColorStop(.035,"#dce4e8"),u.addColorStop(.37,"#d4dee4"),u.addColorStop(.89,"#c4d1d9"),u.addColorStop(1,"#a4b4c1"),h.fillStyle=u,h.fillRect(0,0,384,512);for(let f=0;f<370;f++)h.fillStyle=f%2?"rgba(233,244,248,.033)":"rgba(47,73,95,.014)",h.fillRect(f+7,0,1,512);h.fillStyle="#acbbc6",h.fillRect(0,0,2,512),h.fillRect(382,0,2,512)}),o=i.canvasTex(256,256,h=>{let u=h.createLinearGradient(0,0,256,190);for(let[f,d]of[[0,"#98abb9"],[.22,"#d3dee3"],[.45,"#bac7d1"],[.79,"#dfe5e9"],[1,"#b6c3ce"]])u.addColorStop(f,d);h.fillStyle=u,h.fillRect(0,0,256,256);for(let f=0;f<256;f++)h.fillStyle=e()>.5?"rgba(255,255,255,.069)":"rgba(38,50,65,.054)",h.fillRect(0,f,256,1)}),a=i.canvasTex(256,256,h=>{h.fillStyle="#c1cbd3",h.fillRect(0,0,256,256);for(let u=0;u<16;u++)h.fillStyle="#697d8e",h.fillRect(0,16*u+2,256,6),h.fillStyle="#d7e1e8",h.fillRect(0,16*u+8,256,2);for(let u=0;u<8;u++)h.fillStyle="#a1adbc",h.fillRect(u*32+1,0,3,256)}),c=i.canvasTex(512,256,h=>{h.fillStyle="#143247",h.fillRect(0,0,512,256),h.fillStyle="#215478",h.fillRect(0,0,512,29),h.fillStyle="#d8e6ec",h.font="bold 15px Arial",h.fillText("BAY   04     /     AMBIENT MONITOR",17,20);for(let u=0;u<5;u++)h.fillStyle="#2b586a",h.fillRect(24,53+u*35,292,1.3),h.fillRect(24+u*73,53,1.3,140);for(let u=0;u<2;u++){h.beginPath(),h.strokeStyle=u?"#79b6fa":"#6ed7b6",h.lineWidth=2.5;for(let f=0;f<=120;f++){let d=24+f*2.43,m=92+u*48+8*Math.sin(.27*f+u)+e()*14;f?h.lineTo(d,m):h.moveTo(d,m)}h.stroke()}h.fillStyle="#bfd7e6",h.font="bold 17px Arial";for(let[u,f]of["AIR FLOW","FILTER","TRANSFER"].entries())h.fillText(f,350,74+u*52),h.fillStyle="#5bcbbf",h.fillRect(350,82+u*52,109-u*9,6),h.fillStyle="#bfd7e6";h.fillStyle="#256387",h.fillRect(0,223,512,33),h.fillStyle="#e0f1f7",h.font="15px Arial",h.fillText("LITHOLAB      /      CONTROL",17,245)}),l=new Ri({color:7183288,metalness:.11,roughness:.15,clearcoat:.45,clearcoatRoughness:.16,transparent:!0,opacity:.34,depthWrite:!1,side:Yn});return{tile:n(s,.19,.475,.018),paint:n(r,.143,.441,.004),trim:n(o,.718,.314,.004),grid:n(a,.225,.51,.026),white:i.mat(15002349,.28,.337),steel:i.mat(11978192,.53,.327),cove:i.mat(8031388,.43,.47),graphite:i.mat(4348266,.48,.361),black:i.mat(1715516,.25,.44),teal:i.mat(4355733,.41,.31),screen:new fe({map:c}),glass:l,key:vo(7.9,8.25,8.55),soft:vo(3.33,3.63,3.96),slot:vo(1.43,1.62,1.76),green:vo(.053,1.35,.835),blue:vo(.095,.55,1.24),warm:vo(1.41,.741,.18)}}function Ry(i,t,e){let{mesh:n,box:s}=i,r=n(t,e.tile,0,-.015,0,new Te(67.2,67.2));r.rotation.x=-Oi/2;let o=i.mat(14138487,.16,.487),a=i.mat(7707812,.16,.486),c=i.mat(14411497,.22,.466);for(let l of[-1,1]){s(t,a,0,-.01,l*5.638,38.7,.007,.097),s(t,c,0,-.01,l*5.745,38.7,.007,.044),s(t,a,0,-.01,l*8.26,38.7,.007,.095),s(t,c,0,-.01,l*8.147,38.7,.007,.044),s(t,a,l*11.22,-.01,0,.084,.007,11.32);for(let h of[-6.896,6.896]){let u=Math.sign(h);s(t,o,h-u*.634,-.009,l*3.19,1.342,.008,.063),s(t,o,h,-.009,l*2.624,.067,.008,1.189);for(let f=0;f<3;f++)s(t,e.cove,h-u*(.301+.151*f),-.008,l*3.298,.06,.009,.112).rotation.y=l*.435}for(let h of[-15.85,-8.49,-.93,6.63,14.19,21.75])for(let u of[-1,1])s(t,c,h,-.008,l*6.92+u*.175,.537,.008,.079).rotation.y=l*u*.743;for(let h of[-9.094,9.094])s(t,e.trim,h,-.008,l*2.114,1.18,.008,1.079),s(t,e.grid,h,-.003,l*2.114,1.084,.006,.984)}}function So(i,t,e,n,s,r,o,a){return i.mesh(t,e,n,s,r,new Te(o,a))}function Ya(i,t,e,n,s,r,o,a=2.31){let c=s-n,l=o-r;if(c<.04||l<.04)return;let h=Math.max(1,Math.round(c/a)),u=c/h;i.box(t,e.cove,(n+s)/2,(r+o)/2,-.144,c,l,.081);for(let f=0;f<h;f++){let d=n+u*(f+.5);i.box(t,e.paint,d,(r+o)/2,-.057,u-.023,l-.026,.113,.016)}}function Cy(i,t,e,n,s,r){let{box:o}=i;o(t,e.graphite,n,s,r,.478,.934,.127,.024),o(t,e.steel,n,s+.051,r+.057,.402,.773,.043,.015),o(t,e.black,n,s+.138,r+.081,.322,.37,.021,.008),o(t,e.green,n,s+.138,r+.096,.256,.048,.011);for(let a=0;a<3;a++)for(let c=0;c<2;c++)o(t,e.graphite,n+(a-1)*.096,s-.133-.096*c,r+.089,.064,.054,.017)}function Py(i,t,e,n){let{box:s,cyl:r}=i,o=i.group(t,n,0,.014),a=3.96,c=5.341;s(o,e.graphite,0,c/2,.013,a+.317,c+.07,.145,.028),s(o,e.trim,0,c/2,.092,a+.176,c+.014,.071,.024);for(let l of[-1,1]){let h=l*(a*.25+.007);s(o,e.steel,h,c*.49,.148,a*.5-.014,c-.128,.104,.026),s(o,e.white,h,c*.5,.203,a*.5-.085,c-.286,.037,.026),s(o,e.trim,h,.462,.234,a*.5-.086,.69,.042,.012),s(o,e.graphite,h,3.364,.234,1.383,1.741,.056,.072),s(o,e.black,h,3.364,.269,1.327,1.678,.029,.062),s(o,e.teal,h,3.364,.292,1.266,1.611,.021,.061),s(o,e.glass,h,3.364,.309,1.248,1.591,.023,.046),s(o,e.graphite,l*.23,2.259,.254,.134,.714,.056,.016);for(let u of[2.056,2.488])r(o,e.trim,l*.231,u,.353,.045,.211,14).rotation.x=Oi/2;r(o,e.trim,l*.231,2.272,.442,.047,.704,16),s(o,e.trim,l*(a*.5+.117),c/2,.127,.151,c,.216,.023)}s(o,e.trim,0,5.447,.126,a+.437,.347,.39,.023),s(o,e.graphite,0,5.394,.338,1.09,.157,.041,.012),s(o,e.green,0,5.398,.366,.824,.061,.021),Cy(i,o,e,a*.5+.65,2.39,.115)}function Iy(i,t,e,n,s,r){let{box:o}=i,a=i.group(t,n,0,0),c=1.951,l=5.157,h=(c+l)*.5,u=l-c;o(a,e.cove,0,h,-3.541,s+.14,u+.31,.15),o(a,e.steel,0,l+.038,-1.744,s,.188,3.604),o(a,e.graphite,0,c-.046,-1.744,s,.193,3.604);for(let m of[-1,1])o(a,e.steel,m*(s*.5+.058),h,-1.71,.142,u+.136,3.61),o(a,e.trim,m*(s*.5+.013),h,-.024,.187,u+.296,.392,.015),o(a,e.graphite,m*(s*.5-.076),h,.016,.042,u+.115,.116),o(a,e.trim,0,h+m*u*.5,.02,s+.168,.163,.389,.016),o(a,e.graphite,0,h+m*(u*.5-.087),.021,s,.042,.116),o(a,e.slot,m*s*.246,l-.084,-2.451,s*.431,.088,.099,.012);let f=Math.max(3,Math.round(s/1.54));for(let m=0;m<f;m++){let x=s*((m+.5)/f-.5),g=s/f-.044,p=-2.541+Math.sin(m*4+r)*.253;if(o(a,e.steel,x,h,p,g,u-.384,.644,.033),o(a,e.white,x,h,p+.337,g-.09,u-.461,.073,.019),o(a,e.teal,x,l-.456,p+.392,g-.121,.09,.032),(m+r)%3===1){o(a,e.graphite,x,h+.173,p+.414,g*.82,.731,.126,.024),So(i,a,e.screen,x,h+.173,p+.482,g*.746,.601),o(a,e.trim,x,h-.427,p+.485,g*.814,.08,.48,.022);for(let b=0;b<4;b++)o(a,b?e.cove:e.green,x-.263+b*.153,h-.788,p+.419,.079,.075,.094)}else{let b=h+.108;o(a,e.graphite,x,b,p+.424,g*.71,1.282,.057,.023);for(let v=0;v<4;v++){let _=b+v*.293-.44;o(a,e.cove,x,_,p+.473,g*.666,.25,.089,.011),o(a,e.black,x-.06,_,p+.524,g*.502,.094,.024),o(a,v===2?e.blue:e.green,x+g*.221,_,p+.524,.043,.043,.013)}}for(let b=0;b<4;b++)o(a,e.graphite,x,c+.343+.071*b,p+.401,g*.68,.028,.024)}let d=Math.max(2,Math.round(s/2.53));for(let m=1;m<d;m++){let x=s*(m/d-.5);o(a,e.graphite,x,h,-.017,.128,u,.174),o(a,e.trim,x,h,.079,.095,u,.087,.009)}So(i,a,e.glass,0,h,.012,s-.153,u-.174),o(a,e.steel,0,c-.07,.133,s+.302,.095,.541,.021)}function Rh(i,t,e,n,s){let{box:r}=i,o=.162,a=n*.5,{door:c,win:l,unit:h}=s,[u,f]=l,d=u-f/2,m=u+f/2;Ya(i,t,e,-a,d,.288,6.339),Ya(i,t,e,m,a,.288,6.339),Ya(i,t,e,d,m,.288,1.951),Ya(i,t,e,d,m,5.157,6.339),Ya(i,t,e,-a,a,6.352,rn.top+.031);for(let x of[-a,a])r(t,e.trim,x,6.28,0,.205,12.581,.215,.042);r(t,e.graphite,0,.114,-.054,n,.31,.157),r(t,e.steel,0,.198,.036,n,.224,.061),r(t,e.cove,0,.028,.071,n,.063,.068),r(t,e.trim,0,6.356,.031,n,.108,.147),r(t,e.steel,0,6.509,.081,n,.197,.282),r(t,e.graphite,0,6.431,.217,n,.043,.042),Py(i,t,e,c),Iy(i,t,e,u,f,h);for(let x=0;x<3;x++){let g=(x-1)*n*.314,p=n*.256;r(t,e.cove,g,9.791,.012,p+.352,2.502,.123,.024),r(t,e.white,g,9.791,.099,p+.224,2.331,.143,.018),r(t,e.soft,g,9.791,.189,p,2.083,.051),r(t,e.trim,g,9.791,.224,.093,2.102,.048),r(t,e.trim,g,7.05,.012,p+.164,.217,.139),r(t,e.slot,g,7.05,.096,p,.121,.048)}for(let x=0;x<10;x++){let g=n*((x+.5)/10-.5);if(!(Math.abs(g-c)<3.5)){r(t,e.steel,g,.954,.023,2.907,.783,.081,.018),r(t,e.graphite,g,.954,.077,2.784,.687,.042),So(i,t,e.grid,g,.954,.104,2.714,.614);for(let p of[-1,1])r(t,e.trim,g+p*.626,.954,.114,.028,.622,.037)}}for(let x of[-1,1]){let g=x*(a-o-.254);r(t,e.cove,g,5.968,.075,.319,11.87,.243,.021),r(t,e.trim,g,5.968,.209,.293,11.707,.069,.019),r(t,e.graphite,g,6.331,.277,.367,.204,.127)}}function Dy(i,t,e){let{box:n}=i,s=bo/10,r=ja/10;n(t,e.graphite,Mo,rn.top+.098,Za,bo+.07,.186,ja+.07);for(let o=0;o<10;o++){let a=Mo+(o-4.5)*s;for(let c=0;c<10;c++){let l=Za+(c-4.5)*r;if(n(t,e.steel,a,12.484,l,s-.049,.222,r-.053),o%2===1){n(t,e.cove,a,12.333,l,s-.438,.138,r-.366),n(t,e.white,a,12.262,l,s-.514,.084,r-.451);let h=So(i,t,e.grid,a,12.209,l,s-.692,r-.636);h.rotation.x=Oi/2;for(let u of[-1,0,1])n(t,e.steel,a+u*.912,12.198,l,.074,.074,r-.566);n(t,e.white,a,12.197,l,s-.577,.091,.066)}else{n(t,e.white,a,12.308,l,2.021,.167,r-.148),n(t,e.cove,a,12.228,l,1.867,.111,r-.224),n(t,o===2||o===4?e.key:e.soft,a,12.171,l,1.746,.067,r-.363);for(let h of[-1,1])n(t,e.trim,a+h*1.54,12.315,l,.154,.144,r-.198)}}}for(let o of[-1,1]){let a=Za+o*(ja/2-.262);n(t,e.trim,Mo,12.162,a,bo,.224,.372),n(t,e.slot,Mo,12.036,a,bo-.179,.046,.262)}}function y0(i,t,e,n,s,r){let{box:o,cyl:a,pipe:c}=i,l=i.group(t,n,0,s);l.rotation.y=r;for(let h of[-1,1])for(let u of[-1,1]){let f=h*1.099,d=u*.569;a(l,e.black,f,.134,d,.143,.134,20).rotation.z=Oi/2,a(l,e.steel,f,.134,d,.079,.171,16).rotation.z=Oi/2,o(l,e.cove,f,.285,d,.131,.24,.161,.011)}o(l,e.graphite,0,.431,0,2.716,.147,1.618,.049),o(l,e.white,0,1.446,0,2.568,1.894,1.5,.041);for(let h of[-1,1])o(l,e.steel,h*.623,1.439,.769,1.233,1.798,.069,.021),o(l,e.white,h*.623,1.441,.795,1.18,1.741,.042,.019),o(l,e.graphite,h*.157,1.688,.831,.139,.454,.059,.021),o(l,e.trim,h*.157,1.688,.866,.072,.344,.042,.019),So(i,l,e.grid,h*.623,.874,.824,.946,.249);o(l,e.trim,0,2.449,.011,2.884,.149,1.816,.041),o(l,e.cove,0,2.538,.047,2.829,.043,1.758,.012),o(l,e.graphite,0,2.877,-.401,.215,.657,.117,.018),o(l,e.graphite,0,3.424,-.313,2.124,1.267,.183,.058),So(i,l,e.screen,0,3.47,-.208,1.966,1.013),o(l,e.green,.787,2.901,-.21,.126,.033,.042),o(l,e.trim,-.168,2.567,.359,1.968,.027,.531,.007);for(let h=0;h<4;h++){o(l,e.graphite,-.157,2.593,.209+h*.104,1.661,.029,.079);for(let u=0;u<11;u++)o(l,e.cove,-.948+u*.153,2.609,.209+h*.104,.016,.008,.079)}c(l,e.black,[[.438,3.264,-.398],[.426,3.126,-.48],[.173,2.788,-.519],[.113,2.479,-.527]],.021)}function Ly(i,t){i.bake(t),t.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.receiveShadow=e.material.isMeshStandardMaterial&&!e.material.transparent)})}function v0(i,t){let e=Ay(t),n={},s=(o,a=0,c=0,l=0)=>{let h=t.group(i,a,0,c);return h.rotation.y=l,h.name="Studio / "+o,n[o]=h,h};Ry(t,s("deck"),e),Dy(t,s("ceiling"),e),Rh(t,s("rear",Mo,rn.north),e,bo,{door:-15.76,win:[1.722,8.96],unit:1}),Rh(t,s("front",Mo,rn.south,Oi),e,bo,{door:10.271,win:[-5.412,10.46],unit:2}),Rh(t,s("left",rn.west,Za,Oi/2),e,ja,{door:16.28,win:[-5.982,9.34],unit:3}),Rh(t,s("right",rn.east,Za,-Oi/2),e,ja,{door:-9.378,win:[5.718,10.95],unit:4}),y0(t,n.left,e,7.876,4.168,.32),y0(t,n.rear,e,9.126,5.813,-.739);for(let o of Object.values(n))Ly(t,o);function r(o=0,a){let c=a?.position;n.rear.visible=!c||c.z>rn.north+.68,n.front.visible=!c||c.z<rn.south-.68,n.left.visible=!c||c.x>rn.west+.68,n.right.visible=!c||c.x<rn.east-.68,n.ceiling.visible=!c||c.y<rn.top-.681,n.deck.visible=!c||c.y>.063,e.green.color.g=1.17+.14*Math.sin(2.517*o)+.035*Math.sin(4.13*o),e.blue.color.b=1.14+.102*Math.sin(1.913*o+.54)}return r(),{update:r,sections:n}}var bf=i=>new B(...i),_i=i=>document.getElementById(i),Ch=matchMedia("(prefers-reduced-motion: reduce)").matches,ts=[{name:"整机外观",aim:[.05,2.63,.3],a:[10.6,6.09,21.1],b:[5.45,6.4,20.02],fov:29,duration:11,closed:!0},{name:"机罩内部",aim:[-.17,2.68,.15],a:[6.1,8.04,19.5],b:[-3.37,6.87,18.71],fov:31,duration:12},{name:"锡滴腔体",aim:[-3.57,2.91,.01],a:[-.24,3.58,5.77],b:[-1.93,3.97,4.32],fov:33,duration:10},{name:"光学镜组",aim:[.47,3.19,-.24],a:[-.45,4.4,8.72],b:[1.22,3.49,6.29],fov:40,duration:11},{name:"晶圆交接",aim:[2.44,2.68,.26],a:[2.07,4.02,3.99],b:[2.49,2.055,2.97],fov:34,duration:9},{name:"双工件台",aim:[-.13,1.05,.55],a:[1.2,2.73,5.5],b:[-1.18,2.03,5.43],fov:33,duration:10}],Uy=`
varying vec2 vUv;
uniform sampler2D image, depthMap;
uniform vec2 pixel;
uniform float nearZ, farZ, focus, aperture;
float dist(vec2 st){
  float d=texture2D(depthMap,st).r;
  return nearZ*farZ/(farZ-d*(farZ-nearZ));
}
float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
 vec2 uv=vUv;
 float z=dist(uv);
 float blur=clamp((abs(z-focus)/max(.06,z)-.095)*aperture,0.,7.8);
 vec3 raw=texture2D(image,uv).rgb;
 float weight=1.;
 float occ=0.;
 vec2 direction=vec2(0.0,1.0);
 float alpha=grain(gl_FragCoord.xy);
 float ang=alpha*6.283;
 direction=vec2(cos(ang),sin(ang));
 float rad=clamp(0.046*focus/z,0.016,.145);
 for(int i=0;i<18;i++){
   float r=sqrt((float(i)+.5)/18.);
   direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
   vec2 delta=pixel*direction*r;
   float zt=dist(uv+delta*vec2(12.,12.));
   float dif=(z-zt)/(rad*focus);
   occ+=smoothstep(.018,.17,dif)*(1.-smoothstep(.24,.97,dif));
   if(blur>.38){
     vec2 st=uv+delta*blur;
     float zs=dist(st);
     float w=1.-smoothstep(.03,.65,abs(zs-z)/max(z,.15));
     raw+=texture2D(image,st).rgb*w;weight+=w;
   }
 }
 vec3 color=max(vec3(0.),raw/weight)*(1.-.94*occ/18.);
 float vignette=dot(uv-.5,uv-.5);
 color*=1.12-.48*vignette;
 color=color*vec3(.986,1.,1.012);
 // Simple display-referred photographic shoulder after lighting in linear HDR.
 color=max(vec3(0.),color-.010);
 color=(color*(2.1*color+.15))/(color*(2.02*color+.84)+.16);
 color=mix(vec3(dot(color,vec3(.21,.72,.07))),color,1.04);
 color+=.004*(alpha-.5);
 gl_FragColor=vec4(clamp(color,0.,1.),1.);
 #include <colorspace_fragment>
}`;function Ny(i,t){let n=!!i.getContext().getExtension("EXT_color_buffer_float"),s=new hi(4,4,{type:n?ds:Fn,samples:Math.min(4,i.capabilities.maxSamples),depthTexture:new tr(4,4,Ji)}),r={image:{value:s.texture},depthMap:{value:s.depthTexture},pixel:{value:new yt},nearZ:{value:t.near},farZ:{value:t.far},focus:{value:20},aperture:{value:9}},o=new Hi,a=new Ci(-1,1,1,-1,0,1);return o.add(new oe(new Te(2,2),new Ke({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Uy}))),{render(c,l,h){let u=i.getDrawingBufferSize(new yt),f=Math.min(1,Math.sqrt(2211840/(u.x*u.y))),d=Math.round(u.x*f),m=Math.round(u.y*f);(s.width!==d||s.height!==m)&&s.setSize(d,m),r.pixel.value.set(1/d,1/m),r.focus.value=l,r.aperture.value=h,i.setRenderTarget(s),i.render(c,t),i.setRenderTarget(null),i.render(o,a)},sleep(){s.setSize(4,4)}}}function M0(i,t,e,n){let s=new Hi,r=new hn(30,1,.083,94),o=t.parent,a=new yo(r,i.domElement);a.minDistance=1.08,a.maxDistance=25,a.enablePan=!1,a.maxPolarAngle=Math.PI*.5+.34,a.minPolarAngle=.11,a.enableDamping=!Ch,a.dampingFactor=.123,a.enabled=!1;let c=On(s),l=v0(c,ti),h=_0(t);Ah(c);let u=new Yi(16775919,1.52);u.position.set(-6,11,6),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-9.8,right:9.8,top:9.8,bottom:-9.8,near:.7,far:40}),u.shadow.intensity=.69,u.shadow.camera.updateProjectionMatrix(),u.shadow.normalBias=.011,u.shadow.bias=-18e-5;let f=new Yi(13362175,.86);f.position.set(6,4,-7);let d=new or(14872319,6584978,.237),m=new Yi(15792127,.48);m.position.set(2,13,3),s.add(u,d,f,m);let x=i.extensions.has("EXT_color_buffer_float"),g=new Jr(256,{type:x?ds:Fn}),p=new jr(.09,75,g);p.position.set(0,3.6,0),p.update(i,s);let b=new Ns(i);s.environment=b.fromCubemap(g.texture).texture,s.environmentIntensity=.58,g.dispose(),b.dispose(),s.background=new qt(11254477),s.fog=new oa(14214120,.0041);let v=Ny(i,r),_=0,w=!Ch,S=0,T=0,C=!0,y=!1,M=!0,A=_i("shots");A.innerHTML=ts.map((J,F)=>'<button data-shot="'+F+'"><span>0'+(F+1)+"</span>"+J.name+"</button>").join(""),Array.from(A.children).forEach((J,F)=>J.onclick=()=>z(F));function P(){_i("camPlay").textContent=w?"暂停运镜":"自动运镜",_i("camPlay").setAttribute("aria-pressed",w),_i("camLens").textContent=M?"浅景深":"全景深",_i("camLens").setAttribute("aria-pressed",M),_i("camTime").textContent=String(Math.floor(T)).padStart(2,"0")+" s"}function O(J){let F=ts[_],Y=J*J*(3-2*J),rt=bf(F.aim);_===3&&(rt.x+=.09*Y,rt.y-=.11*Y),_===4&&(rt.x+=.16*Y,rt.y-=.04*Y),rt.x+=(_===1?.48:.157)*(Y-.5),r.position.lerpVectors(bf(F.a),bf(F.b),Y),r.position.y+=.085*Math.sin(J*Math.PI),a.target.copy(rt),r.lookAt(rt),a.update(),C=!0}function E(){let J=i.domElement;r.aspect=J.clientWidth/Math.max(J.clientHeight,1);let F=ts[_].fov*Math.PI/360;r.fov=360/Math.PI*Math.atan(Math.tan(F)*Math.max(1,1.61/r.aspect)),r.updateProjectionMatrix(),C=!0}function z(J){_=(J+ts.length)%ts.length,T=0,e.shell.visible=!!ts[_].closed,Array.from(A.children).forEach((Y,rt)=>Y.setAttribute("aria-pressed",rt===_));let F=A.children[_];A.scrollLeft=F.offsetLeft+F.clientWidth/2-A.clientWidth/2,_i("camName").textContent=ts[_].name,i.shadowMap.needsUpdate=!0,E(),O(Ch?.39:0),P()}function X(J){w=J,J&&O(T/ts[_].duration),P()}a.addEventListener("start",()=>X(!1)),a.addEventListener("change",()=>C=!0),_i("camPlay").onclick=()=>X(!w),_i("camLens").onclick=()=>{M=!M,P(),C=!0},_i("camReset").onclick=()=>z(_),_i("camClose").onclick=n.exit;function V(){y=!0,a.enabled=!0,h(!0),s.add(t),w=!Ch,S=performance.now(),z(0)}function k(){y=!1,a.enabled=!1,h(!1),o.add(t),v.sleep(),i.shadowMap.needsUpdate=!0}function Z(J){if(!y)return;let F=Math.min((J-S)/1e3,.14);F<1/32&&!C||(S=J,w?(T+=F,T>=ts[_].duration&&z(_+1),O(T/ts[_].duration),_i("camTime").textContent=String(Math.floor(T)).padStart(2,"0")+" s"):a.update(),C&&(r.position.y<.38&&(r.position.y=.38,r.lookAt(a.target)),l.update?.(J/1e3,r),v.render(s,r.position.distanceTo(a.target),M?_<2?7.1:9.3:0),C=!1))}return{show:V,hide:k,draw:Z,size:E,step:J=>z(_+J),toggle:()=>X(!w)}}var Ph=class extends Hi{constructor(){super();let t=new Un;t.deleteAttribute("uv");let e=new We({side:Qe}),n=new We,s=new wa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new oe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new jn(t,n,6),a=new Fe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new oe(t,To(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new oe(t,To(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new oe(t,To(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new oe(t,To(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new oe(t,To(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new oe(t,To(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function To(i){return new ba({color:0,emissive:16777215,emissiveIntensity:i})}var ni=Math.PI,b0=2*ni,Bi=2.9,Ja=-3.55,Tf=-2.2,S0=(Tf+Ja)/2,Sf=1.705,Fy=Sf*Sf-(Tf-S0)**2,wo=i=>S0-Sf*Math.sqrt(1-i*i/Fy),Bs=[145*ni/180,342*ni/180];function wf(i,t){return[wo(i),Bi+i*Math.cos(t),i*Math.sin(t)]}function T0({source:i,laser:t},e){let{box:n,cyl:s,pipe:r,group:o,mat:a}=e,c=a(10925766,.66,.3),l=a(15003123,.64,.22),h=a(13096159,.38,.33),u=a(2702162,.59,.34),f=a(5268855,.72,.28),d=a(1525109,.52,.29),m=a(1715519,.12,.65),x=a(13802577,.69,.26),g=a(11426104,.66,.31),p=a(12047080,.86,.145),b=a(4883092,.72,.19),v=(I,G,j=0,D=0,et=0)=>{let Q=o(I,j,D,et);return Q.name=G,Q};function _(I,G,j,D=40,et=null,Q=!0){let $=j.map(([lt,L])=>new yt(L,lt));Q&&$.push($[0].clone());let[K,gt]=et||[0,b0],ft=new $n($,D,K-ni/2,gt-K);if(ft.rotateZ(-ni/2),I.add(new oe(ft,G)),!et||!Q)return;let bt=j.map(([lt,L])=>new yt(lt,L)),mt=Ai.triangulateShape(bt,[]);for(let lt of et){let L=j.map(([ht,_t])=>new B(ht,_t*Math.cos(lt),_t*Math.sin(lt))),R=new ne().setFromPoints(L),nt=mt.flat();R.setIndex(lt===K?nt.reverse():nt),R.setAttribute("uv",new re(j.flat(),2)),R.computeVertexNormals(),I.add(new oe(R,l))}}function w(I,G,j,D,et,Q,$=32,K=null){let gt=j-D/2,ft=j+D/2,bt=Math.min(.014,D*.18,(et-Q)*.26);_(I,G,[[gt,et-bt],[gt+bt,et],[ft-bt,et],[ft,et-bt],[ft,Q],[gt,Q]],$,K)}function S(I,G,j,D,et,Q=24,$=0,K=0){let gt=s(I,G,j,$,K,et,D,Q);return gt.rotation.z=-ni/2,gt}function T(I,G,j,D,et=.028,Q=[0,b0]){for(let $=0;$<D;$++){let K=Q[0]+(Q[1]-Q[0])*($+.5)/D,gt=j*Math.cos(K),ft=j*Math.sin(K);S(I,u,G,et*.36,et*1.24,12,gt,ft),S(I,l,G+et*.39,et*.75,et,6,gt,ft)}}function C(I,G,j,D,et){let Q=(j-G)/et,$=[[G,D]];for(let K=0;K<et;K++){let gt=G+Q*K;$.push([gt+Q*.26,D+.023],[gt+Q*.52,D+.023],[gt+Q*.84,D])}$.push([j,D],[j,D-.02],[G,D-.02]),_(I,c,$,24)}let y=v(i,"LPP · 真空腔剖面",0,Bi,0),M=v(y,"椭球集光镜与冷却环"),A=Array.from({length:33},(I,G)=>{let j=1.117-.991*G/32;return[wo(j),j]});_(M,p,A,96,null,!1);let P=A.map(([I,G])=>[I-.104,G]).reverse();_(M,f,[...P,[A[0][0]-.002,A[0][1]],...A.slice(1).map(([I,G])=>[I-.002,G])],80),w(M,x,wo(1.117)-.032,.068,1.164,1.111,96),w(M,u,-4.086,.213,1.295,1.15,96),w(M,l,-4.007,.058,1.29,1.173,96),T(M,-3.973,1.235,32,.028);for(let I=0;I<12;I++){let G=I*ni/6,j=o(M,-3.985,1.155*Math.cos(G),1.155*Math.sin(G));j.rotation.x=G,n(j,c,0,0,0,.062,.112,.112,.01),S(j,f,.039,.02,.023,6)}w(M,x,-4.585,.074,.156,.105),w(M,f,-4.69,.238,.127,.089);for(let I of[.34,.56,.78,1.02])w(M,g,wo(I)-.105,.045,I+.022,I-.023,64);_(y,h,[[-4.97,.34],[-4.94,.59],[-4.76,1.015],[-4.49,1.307],[-4.35,1.37],[-4.072,1.37],[-4.072,1.32],[-4.339,1.32],[-4.455,1.27],[-4.716,.981],[-4.883,.569],[-4.92,.34]],72),w(y,f,-4.955,.105,.55,.138,60),w(y,c,-4.92,.11,.659,.54,60),w(y,d,-4.414,.176,1.383,1.3,80),w(y,c,-4.35,.034,1.41,1.315,80),w(y,c,-4.143,.116,1.45,1.3,88),w(y,u,-4.066,.043,1.438,1.305,80),w(y,h,-4,.094,1.45,1.31,88),T(y,-3.948,1.392,36,.031),_(y,h,[[-3.96,1.377],[-3.28,1.377],[-3.041,1.258],[-2.447,.383],[-2.447,.312],[-3.087,1.208],[-3.304,1.306],[-3.96,1.306]],56,Bs),_(y,f,[[-3.93,1.299],[-3.294,1.299],[-3.112,1.206],[-2.454,.304],[-2.454,.282],[-3.122,1.181],[-3.311,1.28],[-3.93,1.28]],56,Bs);for(let[I,G]of[[-3.8,1.39],[-3.32,1.39],[-3.066,1.288],[-2.786,.91],[-2.566,.589]])w(y,c,I,.065,G+.054,G-.068,48,Bs),w(y,u,I-.043,.015,G+.017,G-.066,48,Bs);T(y,-3.275,1.393,15,.024,Bs);for(let I=0;I<12;I++){let G=Bs[0]+(Bs[1]-Bs[0])*(I+.5)/12,j=o(y);j.rotation.x=G,n(j,f,-3.56,1.398,0,.543,.068,.052),n(j,c,-2.755,.88,0,1.005,.046,.045).rotation.z=-.969,n(j,f,-3.625,1.237,0,.55,.088,.017),n(j,f,-3.077,1.041,0,.724,.079,.017).rotation.z=-.765}let O=v(y,"中间焦点锥管");w(O,f,-2.458,.108,.405,.213,48),w(O,l,-2.416,.06,.437,.231,48),T(O,-2.378,.359,14,.023),w(O,x,-2.37,.071,.275,.201),w(O,f,-2.295,.089,.246,.19),w(O,c,-2.24,.068,.294,.17);let E=v(i,"锡滴发生器",Ja,Bi,0);E.rotation.z=ni/2,_(E,x,[[.7,.026],[.81,.072],[.84,.072],[.84,.026],[.7,.012]],32),w(E,c,.931,.215,.096,.032),w(E,f,1.02,.052,.137,.033),C(E,1.045,1.217,.119,5),w(E,l,1.24,.064,.212,.052),w(E,d,1.371,.227,.164,.059),w(E,l,1.477,.082,.242,.052),T(E,1.526,.195,10,.018),S(E,f,1.677,.321,.148,36),w(E,c,1.679,.254,.158,.144),w(E,x,1.823,.055,.16,.096),S(E,u,1.859,.066,.089,12);for(let I=0;I<6;I++){let G=I*ni/3;S(E,f,1.36,.256,.012,12,.188*Math.cos(G),.188*Math.sin(G))}let z=v(i,"锡滴发生器 · 侧向微调支座",Ja,Bi,0);for(let I of[-.157,.157])n(z,c,I,1.354,-.46,.071,.094,.836,.014),n(z,f,I,1.151,-.843,.091,.434,.094,.012),s(z,l,I,1.417,-.785,.033,.029,6);n(z,f,0,1.029,-.835,.5,.075,.256,.012),n(z,d,0,1.291,-.668,.453,.121,.205,.018),r(z,g,[[0,1.868,0],[0,1.919,0],[-.087,1.95,-.07],[-.407,1.942,-.12],[-.664,1.752,-.128],[-.792,1.348,-.137]],.024),r(z,m,[[.1,1.66,-.089],[.184,1.687,-.2],[.212,1.612,-.52],[.141,1.344,-.684]],.027);let X=v(i,"残锡捕集器",Ja,Bi,0);X.rotation.z=ni/2,_(X,f,[[-1.31,.195],[-.947,.162],[-.765,.114],[-.7,.155],[-.7,.119],[-.772,.082],[-1.31,.092]],36),w(X,x,-.726,.058,.174,.125),w(X,c,-.963,.071,.211,.156),w(X,h,-1.266,.085,.239,.139),T(X,-1.208,.19,10,.018);for(let I of[-1,1]){let G=v(i,"集光器支座",-4.145,0,I*1.066);n(G,f,0,1.17,0,.58,.078,.447,.021),n(G,h,0,1.591,0,.274,.775,.315,.023),n(G,d,0,1.396,I*.155,.221,.439,.041,.012),n(G,c,0,1.886,0,.356,.159,.401,.012).rotation.x=-I*.41;for(let j of[-.224,.224])s(G,l,j,1.2295,0,.039,.041,6);for(let j of[-.12,.12])s(G,f,j,1.785,0,.037,.303,12)}let V=v(i,"真空接口与泵体",-3.14,1.819,.79);V.rotation.z=-ni/2,V.rotation.y=-.41,w(V,c,.064,.129,.265,.161),S(V,u,.28,.349,.205,42);for(let I=0;I<6;I++)w(V,f,.13+I*.049,.028,.258,.198);w(V,l,.421,.052,.258,.199),S(V,d,.53,.169,.203,36),S(V,c,.616,.072,.187,36),T(V,.657,.151,8,.018);for(let[I,G]of[g,c,m].entries()){let j=2.02+I*.094;r(i,G,[[-4.71,j,.894],[-4.652,j,1.289],[-4.464,j-.116,1.478],[-4.225,j-.165,1.503],[-3.794,j-.244,1.505],[-3.396,j-.273,1.459],[-3.104,j-.283,1.251],[-3.093,1.484,1.097]],I===2?.024:.031)}for(let I of[-4.395,-3.784])n(i,f,I,I<-4?1.966:1.87,1.485,.053,.324,.096,.011);let k=-5.45,Z=.91,J=.94,F=-2.62,Y=v(t,"CO₂ · 束线与传输镜组"),rt=v(Y,"驱动激光传输管",0,Z,J);S(rt,d,-2.41,.394,.226,40),S(rt,h,-2.228,.131,.228,36),w(rt,l,-2.608,.063,.264,.144),w(rt,x,-2.645,.032,.162,.117),w(rt,f,-3.107,.883,.139,.086),w(rt,c,-3.095,.664,.153,.138);for(let I of[-2.716,-3.494,-3.757,-5.13])w(rt,l,I,.079,.206,.104),T(rt,I+.047,.173,8,.016);C(rt,-3.733,-3.525,.133,6),w(rt,f,-4.44,1.31,.129,.094),w(rt,h,-4.439,1.056,.152,.122);for(let I of[-3.013,-3.852,-4.858])n(Y,f,I,.65,J,.179,.192,.214,.012),w(rt,d,I,.109,.188,.134),n(Y,c,I,.578,J,.303,.055,.454,.012);let it=v(Y,"折转横管",k,Z,0);it.rotation.y=-ni/2,w(it,c,.47,.48,.136,.091);for(let I of[.236,.704])w(it,f,I,.054,.18,.083);let ut=v(Y,"垂直传输管",k,Z,0);ut.rotation.z=ni/2,w(ut,h,.941,1.406,.163,.099);for(let I=0;I<4;I++)w(ut,I%2?c:f,.283+I*.41,.081,.204,.108);C(ut,1.527,1.78,.134,6);let W=v(Y,"集光镜中心入射口",0,Bi,0);C(W,-5.207,-5.021,.147,5),w(W,l,-5.047,.079,.232,.116),w(W,f,-4.90825,.1985,.135,.093);let q=new Map;for(let I of[rt,it,ut,W])I.traverse(G=>{if(G.isMesh){if(!q.has(G.material)){let j=G.material.clone();j.name="CO2 beam tube · cutaway",q.set(G.material,j)}G.material=q.get(G.material)}});let H=[[[k,Z,J],[1,0,-1]],[[k,Z,0],[0,1,1]],[[k,Bi,0],[1,-1,0]]];for(let[I,G]of H){let j=v(Y,"折转镜",...I);j.quaternion.setFromUnitVectors(new B(1,0,0),new B(...G).normalize()),S(j,f,-.043,.081,.229,40),S(j,x,-.013,.022,.202,40),S(j,b,-.004,.008,.175,40),T(j,.001,.211,8,.012),S(j,c,-.118,.097,.166,24),S(j,d,-.176,.044,.124,24)}n(Y,f,k,.596,.451,.443,.087,1.393,.018);for(let I of[-.03,.972])n(Y,c,k,.704,I,.265,.139,.258,.017);for(let[I,G]of[g,m].entries()){let j=.076*I;r(Y,G,[[-5.121,Z,.811],[-5.142,Z,.594],[-5.138,1.155,.334+j],[-5.118,2.464,.334+j],[-5.102,2.675,.278+j],[-5.049,2.698,.27+j]],.027)}let N=[wo(Math.hypot(.6,.64)),Bi+.6,-.64];return{cutaway:I=>{for(let G of q.values())G.transparent!==I&&(G.transparent=I,G.opacity=I?.218:1,G.depthWrite=!I,G.needsUpdate=!0)},points:[[F,Z,J],...H.map(([I])=>I),[wo(0),Bi,0],[Ja,Bi,0],N,[Tf,Bi,0]],names:["CO₂ 激光器","折转镜 1","折转镜 2","折转镜 3","集光镜中心孔","锡等离子体","集光镜","中间焦点"]}}var w0=[.58,1.3,0],E0=nc(null,1),Vt=(5.565-w0[1])/E0.points[0][2],Ka=([i,t,e])=>[-t,e,-i],es=i=>Ka(i).map((t,e)=>w0[e]+t*Vt);var Ef=E0.points.map(es),A0=es(Bh.center_mm),$a=Ka(Bh.rotation.map(i=>i[2]));function Oy(i,t){let e=t.map((r,o)=>r-i[o]),n=e.reduce((r,o,a)=>r+o*$a[a],0),s=e.map((r,o)=>r-2*n*$a[o]);return s.map(r=>r/Math.hypot(...s))}function R0(i=Ef){let[t,e]=i,n=Oy(t,e),s=(t[1]-4.45)/n[1],r=t.map((o,a)=>o-s*n[a]);return[[-2.2,2.9,0],[-1.16,3.14,0],[-1.535,5.035,-.16],r,...i]}function Af(i,t){let e=t.rotation,[n,s,r]=[0,1,2].map(a=>Ka(e.map(c=>c[a]))),o=i.matrix.clone().set(n[0],s[0],r[0],0,n[1],s[1],r[1],0,n[2],s[2],r[2],0,0,0,0,1);i.scale.setScalar(Vt),i.quaternion.setFromRotationMatrix(o),i.position.fromArray(es(t.center_mm)),i.updateMatrix()}var By=new B(0,1,0),I0=2*Math.PI,zy=Math.PI/2,Ih=(i,t,e)=>Math.min(e,Math.max(t,i));function Rf(i,t,e){let n=Ih((e-i)/(t-i),0,1);return n*n*(3-2*n)}function ky(){return{alloy:Ki(12766677,.69,.32),silver:Ki(14476006,.82,.22),steel:Ki(6388365,.72,.28),graphite:Ki(2372421,.38,.48),black:Ki(1056556,.33,.44),copper:Ki(13072449,.67,.32),gold:Ki(15579493,.74,.26),blue:Ki(2119840,.46,.25)}}var C0=[72.0705605866,94.4566062457,37.4556393639,44.276803048,83.2899730863,99.0270007603],P0=[21.6,24,19.5,19,21,23],Vy=[41,49,48,44,42,51],Gy=[14.1,16.6,13.6,14.1,14.4,16.8];function Hy(i){let t=Tr[i],e=t.thickness_mm,n=t.y_mm,s=t.width_mm,r=n[0],o=n[n.length-1],a=(r+o)/2,c=o-r,l=(v,_)=>Uo(i,v,_)[0];function h(v,_){if(i<3)return P0[i];let w=Math.max(Rf(13,106,_-r),Rf(60,152,Math.abs(v)));return 2.7+(P0[i]-2.7)*w}let u=v=>i===4?.42+.58*Rf(12,116,v-r):1,f=(v,_,w)=>l(v,_)+(w>e?e+(w-e)*u(_):w);function d(v){let _=0;for(;_<n.length-2&&n[_+1]<v;)_++;return ue.lerp(s[_],s[_+1],Ih((v-n[_])/(n[_+1]-n[_]),0,1))}let m=n.map((v,_)=>[s[_],v]);m.push(...n.map((v,_)=>[-s[_],v]).reverse(),m[0]);let x=[0];for(let v=1;v<m.length;v++){let _=m[v-1],w=m[v];x.push(x[v-1]+Math.hypot(w[0]-_[0],w[1]-_[1]))}let g=x[x.length-1];function p(v){v=Ih(v,0,g);let _=0;for(;_<x.length-2&&v>x[_+1];)_++;let w=m[_],S=m[_+1],T=(v-x[_])/(x[_+1]-x[_]),C=ue.lerp(w[0],S[0],T),y=ue.lerp(w[1],S[1],T),M=Math.hypot(C,y-a),A=h(C,y),P=C/M,O=(y-a)/M,E=(S[1]-w[1])/(x[_+1]-x[_]),z=(w[0]-S[0])/(x[_+1]-x[_]);return{point:(V,k)=>{let Z=.92+V*A,J=C+Z*P,F=y+Z*O;return[J,F,f(J,F,k)]},width:A*Math.max(0,E*P+z*O),d:v}}function b(v=0,_=g){let w=[p(v)];for(let S=1;S<x.length;S++){let T=Math.max(v,x[S-1]),C=Math.min(_,x[S]);if(C-T<1e-6)continue;let y=Math.ceil((C-T)/21);for(let M=1;M<=y;M++)w.push(p(T+(C-T)*M/y))}return w}return{blank:t,k:i,t:e,ys:n,widths:s,c:a,span:c,ymin:r,ymax:o,sag:l,z:f,depth:u,width:d,length:g,at:p,chain:b}}function D0(i,t,e,n){let s=new ne;s.setAttribute("position",new re(e,3)),s.setIndex(n),s.computeVertexNormals();let r=new oe(s,t);return i.add(r),r}function Eo(i,t,e,n,s=!1){let r=[],o=[],a=e.length,c=n.map(([l,h])=>e.map(u=>u.point(l,h)));for(let l=0;l<n.length;l++){let h=c[l],u=c[(l+1)%c.length],f=r.length/3;for(let d=0;d<a;d++)if(r.push(...h[d],...u[d]),d+1<a){let m=f+2*d;o.push(m,m+2,m+3,m,m+3,m+1)}}if(s)for(let l of[0,a-1]){let h=r.length/3;for(let u of c)r.push(...u[l]);for(let u=1;u<c.length-1;u++)l?o.push(h,h+u+1,h+u):o.push(h,h+u,h+u+1)}D0(i,t,r,o)}function ms(i,t,e,n,s,r=10,o=s){let a=new B(...e),c=new B(...n),l=a.distanceTo(c),h=a.clone().lerp(c,.5),u=xh(i,t,h.x,h.y,h.z,s,l,r,o);return u.quaternion.setFromUnitVectors(By,c.sub(a).normalize()),u}function bn(i,t,e,n,s,r,o,a=22,c=o){let l=xh(i,t,e,n,(s+r)*.5,o,r-s,a,c);return l.rotation.x=zy,l}function Ao(i,t,e,n,s,r,o){let a=c=>[e+o.x*c*r,n+o.y*c*r,s+o.z*c*r];ms(i,t.steel,a(-.16),a(.28),r,10,.92*r),ms(i,t.black,a(.26),a(.315),r*.5,6)}function Wy(i,t,e){let{k:n,t:s}=t,r=t.chain(),o=(l,h)=>Eo(i,l,r,h);o(e.black,[[0,2.25],[.35,2.25],[.35,s+2.4],[0,s+2.4]]),o(e.silver,[[.016,1.9],[.034,1.46],[.102,1.46],[.124,2.2],[.124,2.53],[.016,2.53]]),o(e.copper,[[.185,1.87],[.259,1.87],[.259,2.6],[.185,2.6]]),o(e.graphite,[[.271,3.7],[.446,3.7],[.446,7.8],[.878,7.8],[.91,9.2],[.91,s+2.8],[.271,s+2.8]]),o(e.steel,[[.862,s*.52],[.939,s*.52],[.939,s*.7],[.862,s*.7]]),o(e.copper,[[.873,s*.75],[.94,s*.75],[.94,s*.798],[.873,s*.798]]),o(e.alloy,[[.048,s+2],[.92,s+2],[.965,s+2.7],[.965,s+5.3],[.907,s+6.5],[.048,s+6.5]]);let a=[6,8,8,8,6,8][n],c=t.length/a;for(let l=0;l<a;l++){let h=l*c+3.2,u=(l+1)*c-3.2;Eo(i,e.alloy,t.chain(h,u),[[.333,5.05],[.395,4.1],[.925,4.1],[1,5.5],[1,s*.43],[.953,s*.46],[.333,s*.46]],!0);let f=c>155?5:4;for(let d=0;d<f;d++){let m=t.at(h+(d+.5)*(u-h)/f);if(m.width<7.8)continue;let[x,g,p]=m.point(.66,4.1),[,b,v]=Uo(n,x,g),_=new B(b,v,-1).normalize(),w=Ih(m.width*.146,1.5,3.15);if(Ao(i,e,x,g,p,w,_),d===0||d===f-1){let S=m.point(.64,s+6.5);Ao(i,e,...S,w*.86,_.negate())}}}}function Xy(i,t,e){let{t:n,ys:s,widths:r}=t,o=19,a=s.length,c=o*a,l=[],h=[],u=(f,d,m,x)=>h.push(f,d,m,f,m,x);for(let f of[n+1.55,n+8.4])for(let d=0;d<a;d++){let m=s[d];for(let x=0;x<o;x++){let g=r[d]*(2*x/(o-1)-1);l.push(g,m,t.z(g,m,f))}}for(let f=0;f<a-1;f++)for(let d=0;d<o-1;d++){let m=f*o+d,x=m+o;u(m,x,x+1,m+1),u(m+c,m+1+c,x+1+c,x+c)}for(let f=0;f<o-1;f++){let d=(a-1)*o+f;u(f,f+1,f+1+c,f+c),u(d,d+c,d+1+c,d+1)}for(let f=0;f<a-1;f++){let d=f*o,m=d+o-1;u(d,d+c,d+o+c,d+o),u(m,m+o,m+o+c,m+c)}D0(i,e.graphite,l,h),Eo(i,e.steel,t.chain(),[[-.139,n+2.9],[.235,n+2.9],[.235,n+7.7],[.19,n+8.95],[-.139,n+8.95]])}function qy(i,t,e){let{ymin:n,ymax:s,span:r,t:o,k:a}=t,c=n+(a===4?.119:a===0?.085:.102)*r,l=s-.1*r,h=a===2||a===3?2.35:2.65;for(let u of[-1,1]){let f=(p,b=a===2||a===3?.855:.81)=>{let v=c+p*(l-c),_=u*b*t.width(v);return[_,v,t.z(_,v,o+8.4)+h*1.44]},d=[f(.025,.595),f(0,.69)];for(let p=0;p<=16;p++)d.push(f(.031+.938*p/16));d.push(f(1,.69),f(.975,.595));let m=d.map(p=>new B(...p)),x=new Xi(m),g=new qi(x,40,h,7,!1);i.add(new oe(g,u===1?e.copper:e.silver));for(let[p,b]of[.035,.31,.66,.965].entries()){let v=x.getPointAt(b),_=x.getTangentAt(b),w=S=>v.clone().addScaledVector(_,S).toArray();ms(i,p===0||p===3?e.blue:e.steel,w(-3.65),w(3.65),h*1.4,10)}for(let p of[d[0],d[d.length-1]]){let[b,v,_]=p,w=h*1.77;bn(i,e.alloy,b,v,_-h*1.95,_+h*.75,w,8),bn(i,e.steel,b,v,_+h*.7,_+h*1.2,w*.86,10),bn(i,e.gold,b,v,_+h*1.16,_+h*1.5,w*.65,10),bn(i,e.black,b,v,_+h*1.46,_+h*1.57,w*.42,8)}}}function Yy(i,t,e){let n=Math.min(.153*t.span,.281*Math.max(...t.widths)),s=t.c,r=t.z(0,s,t.t+8.4);bn(i,e.steel,0,s,r-1.25,r+4.9,n,36,n*.966),bn(i,e.silver,0,s,r+4.8,r+7.1,n*.97,36,n*.9),bn(i,e.graphite,0,s,r+6.9,r+10.1,n*.82,32),bn(i,e.copper,0,s,r+10,r+11.3,n*.722,32),bn(i,e.steel,0,s,r+11.25,r+13.5,n*.673,28,n*.659),bn(i,e.black,0,s,r+13.3,r+14.2,n*.48,24),bn(i,e.alloy,0,s,r+14,r+15.45,n*.35,24,n*.315);let o=new B(0,0,1);for(let a=0;a<8;a++){let c=(a+.5)*I0/8;Ao(i,e,n*.847*Math.cos(c),s+n*.847*Math.sin(c),r+7.1,n*.045,o)}return{x:0,y:s,z:r,r:n}}function Zy(i,t,e,n){let s=n.r,r=t.t+7.65,o=t.t+14,a=new B(0,0,1);for(let c of[-1,1]){let l=[];for(let h=0;h<=11;h++){let u=c>0?-.225+h*.11:Math.PI-.985+h*.11;l.push({point:(f,d)=>{let m=s*f*Math.cos(u),x=t.c+s*f*Math.sin(u);return[m,x,t.z(m,x,d)]}})}Eo(i,e.steel,l,[[1.08,r],[1.42,r],[1.42,o-1.2],[1.39,o],[1.1,o],[1.08,o-1.2]],!0),Eo(i,e.silver,l,[[1.13,o-.3],[1.19,o-.3],[1.19,o+.53],[1.13,o+.53]],!0);for(let h of[0,.68]){let u=t.c+s*Math.sin(h)*1.31,f=c*s*Math.cos(h)*1.35,d=c*t.width(u)*.644,m=s*.112,x=[],g=Math.min(f,d),p=Math.max(f,d);if(p-g<2*m)continue;for(let v=0;v<=4;v++){let _=g+(p-g)*v/4;x.push({point:(w,S)=>[_,u-w,t.z(_,u-w,S)]})}Eo(i,e.steel,x,[[-m,r],[m,r],[m,o-.8],[.77*m,o],[-.77*m,o],[-m,o-.8]],!0);let b=t.z(d,u,o);if(bn(i,e.alloy,d,u,t.z(d,u,r),b+.5,1.32*m,12,1.21*m),Ao(i,e,d,u,b+.48,.51*m,a),t.k<2){let v=ue.lerp(f,d,.62),_=t.z(v,u,o);bn(i,e.blue,v,u,_-1,_+2.3,1.13*m,10),bn(i,e.copper,v,u,_+2,_+3.2,.85*m,10),bn(i,e.black,v,u,_+3.1,_+3.7,.55*m,8)}}for(let h of[1,5,9]){let u=l[h].point(1.29,o);Ao(i,e,...u,s*.058,a)}}}function jy(i,t,e,n,s,r,o){let{k:a,t:c}=t,l=a===4&&o<2,h=Gy[a]*(l?.84:1),u=t.z(s,r,c+8.4),f=t.sag(s,r)+c+(l?25:Vy[a]),d=f-u,m=(y,M,A,P,O=16,E=P)=>bn(i,y,s,r,u+d*M,u+d*A,h*P,O,h*E);m(e.steel,-.05,.158,1.235,22,1.18),m(e.alloy,.15,.238,1.16,20,1.07),m(e.graphite,.234,.61,.866,20),m(e.blue,.32,.538,.889,20),m(e.copper,.585,.655,.889,16),m(e.silver,.65,.775,.79,18,.73),m(e.black,.771,.892,.642,16),m(e.alloy,.885,.96,.86,18),m(e.steel,.955,1,.81,18,.73);let x=new B(0,0,1);for(let y=0;y<3;y++){let M=I0*y/3+a*.27;Ao(i,e,s+h*.998*Math.cos(M),r+h*.998*Math.sin(M),u+.238*d,h*.104,x)}let g=Math.hypot(s,r-n.y),p=s/g,b=(r-n.y)/g,v=(y,M,A)=>[p*y-b*M,n.y+b*y+p*M,A],_=n.r*.59,w=g-h*.62,S=n.z+9,T=u+d*.47,C=(y,M,A)=>{let P=h*A;ms(i,e.steel,v(y,-P,M),v(y,P,M),h*.226,10);for(let O of[-1,1])ms(i,e.silver,v(y,O*P*.93,M),v(y,O*P*1.11,M),h*.256,10),ms(i,e.black,v(y,O*P*1.08,M),v(y,O*P*1.17,M),h*.147,6)};C(_,S,.72),C(w,T,.89);for(let y of[-1,1]){let M=v(_,h*.54*y,S),A=v(w,h*.72*y,T);ms(i,e.alloy,M,A,h*.184,10);let P=O=>M.map((E,z)=>ue.lerp(E,A[z],O));ms(i,e.steel,P(.21),P(.62),h*.237,10),ms(i,e.gold,P(.57),P(.647),h*.241,10)}return[s,r,f]}function L0(i,t){if(!Number.isInteger(t)||t<0||t>5)throw new RangeError("需要 M1 到 M6 的镜片序号。");let e=Hy(t),n=ky(),s=On(i);s.name=e.blank.id+" · 镜座与背部支承",s.userData.component="carrier",s.userData.mirror=t,Wy(s,e,n),Xy(s,e,n),qy(s,e,n);let r=Yy(s,e,n);Zy(s,e,n,r);let o=e.ymin+.23*e.span,a=e.ymin+.78*e.span,c=[[-C0[t],o],[C0[t],o],[0,a]].map(([h,u],f)=>jy(s,e,n,r,h,u,f));s.userData.anchors=c,uo(s);let l=new Map(Object.entries(n).map(([h,u])=>[u,h]));return s.traverse(h=>{h.isMesh&&(h.name=e.blank.id+" · 镜座 "+(l.get(h.material)||"metal"))}),{anchors:c}}function U0(i,t,e){let n=Tr[t],s=5,[r,o]=n.grid,a=(o-1)*s+1,c=(r-1)*s+1,l=a*c,h=e.group(i);h.name=n.id+":glass";let u=new fe({vertexColors:!0,side:Le,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),f=new We({color:10400453,metalness:.73,roughness:.255,side:Le}),d=new Ri({name:n.id+" · EUV multilayer",color:13165297,metalness:.9,roughness:.123,clearcoat:.38,clearcoatRoughness:.075,envMapIntensity:1.37,side:Le}),m=new Float64Array(l*3),x=new Float64Array(l*3),g=new Float32Array(l*4),p=new Uint16Array(l*4),b=new pe(new Float32Array(l*3),3),v=new pe(new Float32Array(l*3),3),_=new pe(new Float32Array(l*3),3);b.setUsage(yn),_.setUsage(yn);let w=[],S=[],T=new Float32Array(l*3),C=new Uint16Array(l),y=new ne;for(let N=0;N<c;N++)for(let I=0;I<a;I++){let G=N*a+I,j=Math.min(o-2,Math.floor(I/s)),D=Math.min(r-2,Math.floor(N/s)),et=I/s-j,Q=N/s-D,$=I*2/(a-1)-1,K=n.y_mm[D]*(1-Q)+n.y_mm[D+1]*Q,gt=$*(n.width_mm[D]*(1-Q)+n.width_mm[D+1]*Q),[ft,bt,mt]=Uo(t,gt,K),lt=D*o+j,L=Math.hypot(1,bt,mt);p.set([lt,lt+1,lt+o,lt+o+1],4*G),g.set([(1-et)*(1-Q),et*(1-Q),(1-et)*Q,et*Q],G*4),C[G]=Math.round(N/s)*o+Math.round(I/s),m.set([gt,K,ft],3*G),x.set([-bt/L,-mt/L,1/L],3*G),T.set([gt,K,ft+n.thickness_mm],3*G),I+1<a&&N+1<c&&w.push(G,G+a,G+1,G+1,G+a,G+a+1),N%s===0&&I+1<a&&S.push(G,G+1),I%s===0&&N+1<c&&S.push(G,G+a)}let M=new ne;M.setAttribute("position",b),M.setAttribute("normal",v),M.setIndex(w),M.setAttribute("color",_);let A=new oe(M,d);A.userData={dynamic:!0,optic:t,nodeMap:C},A.name=n.id+":optical-surface",A.castShadow=!0,A.receiveShadow=!0,h.add(A);let P=new ne;P.setAttribute("position",new pe(T,3)),P.setIndex(w.slice().reverse()),P.computeVertexNormals();let O=new oe(P,f);O.name=n.id+":back",h.add(O);let E=[];for(let N=0;N<a-1;N++)E.push(N);for(let N=0;N<c-1;N++)E.push(N*a+a-1);for(let N=a-1;N>0;N--)E.push((c-1)*a+N);for(let N=c-1;N>0;N--)E.push(N*a);let z=new pe(new Float32Array(E.length*2*3),3).setUsage(yn),X=[];for(let N=0;N<E.length;N++){let I=N*2,G=(I+2)%(E.length*2),j=E[N];X.push(I,G,I+1,G,G+1,I+1),z.setXYZ(I+1,T[j*3],T[j*3+1],T[j*3+2])}let V=new ne;V.setIndex(X),V.setAttribute("position",z);let k=new oe(V,f);k.name=n.id+":edge",h.add(k);let Z=new ne;Z.setAttribute("position",b),Z.setIndex(S),y.setAttribute("position",new pe(Float32Array.from(m),3)),y.setIndex(S);let J=e.group(i);J.name=n.id+":annotations",J.userData.annotation=!0;let F=new Nn(Z,new _n({color:1322069,opacity:.32,transparent:!0,depthWrite:!1})),Y=new Nn(y,new _n({color:1454940,opacity:.25,transparent:!0,depthWrite:!1,depthTest:!1}));F.renderOrder=3,Y.renderOrder=5,J.add(F,Y);let rt=new qt,it=(N,I,G,j)=>{let D=0;for(let et=4*I;et<I*4+4;et++){let Q=g[et];if(Q===0)continue;let $=N[p[et]*G+j];if(!Number.isFinite($))return null;D+=Q*$}return D};function ut(N,I=b){let G=N%o,j=Math.floor(N/o),D=j*s*a+G*s;return new B().fromBufferAttribute(I,D)}function W(N,I={}){let{spec:G,wireframe:j=!1,reference:D=!1,amplify:et=1}=I,Q=G?.values,$=G?.raw&&et!==1?G.raw:N?.normal_nm,K=et===1?N?.xyz_displacement_nm:null;A.material=Q?u:d,F.visible=!!j,Y.visible=!!D&&et>1;for(let gt=0;gt<l;gt++){let ft=gt*3,bt=K||!$?0:(it($,gt,1,0)??0)*1e-6*et;for(let mt=0;mt<3;mt++)b.array[ft+mt]=m[ft+mt]+(K?1e-6*(it(K,gt,3,mt)??0):x[ft+mt]*bt),v.array[ft+mt]=-x[ft+mt];if(Q){let mt=ic(G.layerColor,it(Q,gt,1,0),G.span);rt.setRGB(mt[0]/255,mt[1]/255,mt[2]/255,je).toArray(_.array,ft)}}for(let[gt,ft]of E.entries())z.setXYZ(gt*2,b.getX(ft),b.getY(ft),b.getZ(ft));b.needsUpdate=v.needsUpdate=z.needsUpdate=!0,Q&&(_.needsUpdate=!0),et>1&&M.computeVertexNormals(),M.computeBoundingSphere(),Z.boundingSphere=M.boundingSphere,V.computeVertexNormals(),V.computeBoundingSphere()}W(null);let q=new B,H=new ui().setFromBufferAttribute(b);return H.getCenter(q),{g:n,root:h,face:A,rear:O,rim:k,vertex:ut,center:q,grid:F,ghost:Y,annotations:J,base:m,subdivisions:s,bounds:H,update:W}}var N0=new B(0,1,0),Ro=i=>new B(...i),F0=[[[-.986,2.48,-.8],[-.986,2.48,.67],[-.986,2.59,-.12]],[[1.245,5.373,.74],[1.245,5.373,-.74],[.608,5.373,-.165]],[[1.792,4.017,-.79],[1.792,4.017,.74],[1.792,3.294,-.22]],[[1.792,1.89,.71],[1.792,1.89,-.77],[1.792,2.409,-.08]],[[.213,1.382,-.79],[.213,1.382,.78],[-.146,1.414,-.12]],[[1.059,3.607,.769],[1.059,3.607,-.782],[.239,3.354,-.815]]],Jy=[.089,.081,.115,.12,.021,.093],$y=[.015,.016,.015,.014,.011,.017];function O0(i,t){let{group:e,mat:n,box:s,cyl:r,pipe:o}=t,a=n(6387855,.69,.295),c=n(13030365,.73,.32),l=n(2307656,.51,.39),h=n(14804712,.76,.19),u=n(9611706,.66,.26),f=n(13406293,.74,.29),d=n(1202858,.52,.26),m=e(i);m.name="投影物镜计量框架";let x=(S,T,C,y,M,A=12)=>{let P=Ro(C),O=Ro(y),E=O.clone().sub(P),z=r(S,T,...P.lerp(O,.5).toArray(),M,E.length(),A);return z.quaternion.setFromUnitVectors(N0,E.normalize()),z},g=(S,T,C,y,M=.018)=>{x(S,h,[T,C,y],[T,C,y+.016],M,12),x(S,l,[T,C,y+.013],[T,C,y+.018],M*.56,6)};for(let S of[1.432,2.493,3.621,4.66,5.423])if(s(m,a,.437,S,-1.325,2.9,.111,.14,.009),s(m,u,.437,S+.03,-1.243,2.861,.018,.024),S===3.621||S===5.423)for(let T of[-.298,1.306])s(m,c,T,S,-1.355,.153,.13,.116,.012),g(m,T,S,-1.288,.026);for(let[S,T]of[1.96,3.062,4.139,5.037].entries()){let C=S===3?.621:.906;for(let y of[-1,1]){let M=.404+y*.689;s(m,l,M,T,-1.36,1.329,C,.048,.011),s(m,a,M,T,-1.331,1.273,C-.064,.024,.008),s(m,l,M,T,-1.32,1.182,C-.133,.029,.009);for(let A=-4;A<5;A++)s(m,a,M+A*.128,T,-1.303,.022,C-.172,.02,.004);for(let A of[-.617,.617])for(let P of[-1,1])g(m,M+A,T+P*(C/2-.065),-1.317,.013)}}for(let S of[-.986,1.792]){s(m,u,S,3.394,-1.227,.141,4.09,.113,.012),s(m,c,S-.022,3.394,-1.159,.048,4.037,.03,.007),s(m,l,S+.037,3.394,-1.167,.032,4.028,.024);for(let T of[1.436,2.493,3.62,4.665,5.41]){s(m,a,S,T,-1.208,.217,.174,.171,.01);for(let C of[-.052,.052])g(m,S+C,T,-1.129)}}for(let[S,T]of[[1.458,1.782],[1.992,2.273],[2.546,3.175],[3.431,3.89],[4.154,5.308]]){let C=(y,M,A,P,O)=>{let E=[[M,-O/2],[M,O/2],[M-A,O/2],[M-A,-O/2],[M,-O/2]],z=new $n(E.map(X=>new yt(...X)),28,1.328,.82);t.mesh(m,y,.671,P,-.04,z)};C(a,1.224,.038,(S+T)/2,T-S);for(let y of[S,T])C(c,1.264,.098,y,.048);for(let y of[1.346,1.609,1.871,2.135]){let M=Math.cos(y),A=Math.sin(y),P=s(m,c,.671+1.231*A,(S+T)/2,-.04+1.231*M,.071,T-S-.031,.042,.007);P.rotation.y=y}}for(let S of[0,1,2]){let T=-1.157+S*.061;o(m,[l,f,a][S],[[1.77,1.468,T],[1.918,1.571,T],[1.925,2.507,T],[1.925,4.875,T],[1.859,5.342,T],[1.707,5.38,T]],.019)}for(let S of[1.405,5.382]){let T=S<2?-.042:.465,C=S<2?.608:2.727;for(let y of[-.79,.776]){s(m,a,T,S,y,C,.082,.071,.012),s(m,c,T,S+.036,y+.021,C,.026,.043,.006);for(let M of[-.44,0,.44])g(m,T+C*M,S,y+.035,.016)}for(let y of S<2?[-.304,-.18]:[-.965,1.785])s(m,u,y,S,-.233,.082,.093,2.048,.011)}let p=Tr.map((S,T)=>{let C=e(i);C.name=S.id,C.userData.mirror=T,Af(C,S);let y=U0(C,T,t),M=e(C);M.name=S.id+":carrier";let{anchors:A}=L0(M,T),P=e(i);P.name=S.id+":links",P.userData.mirror=T;let O=e(P);O.name=S.id+":bearing-rail";let E=F0[T],z=$y[T];if(T===0||T===2||T===3)for(let Z of[0,2]){let[J,F]=E[Z],Y=J+(T===2?.041:0),rt=Z===0?.753:E[Z][2]+.05;s(O,a,Y,F,(rt-1.178)/2,.071,.083,rt+1.178,.008),s(O,c,Y-.008,F+.034,(rt-1.178)/2,.044,.018,rt+1.178),s(O,u,Y,F,-1.187,.148,.157,.121,.008),x(O,u,[Y,F+.15,-1.192],[Y,F,-.89],.019)}else if(T===1)s(O,a,.608,5.418,-.141,.077,.077,1.844,.008),s(O,a,1.245,5.418,-.141,.077,.077,1.844,.008);else if(T===5)for(let[Z,[J,F,Y]]of E.entries()){let rt=Z===2?.239:1.79;Z===2&&(s(O,a,J,3.499,-1.242,.083,.34,.166,.009),s(O,u,J,3.354,-1.195,.126,.117,.114,.01),g(O,J,3.61,-1.167,.022)),s(O,a,(J+rt)*.5,F,Y,Math.abs(J-rt)+.043,.066,.062,.008),s(O,c,(J+rt)*.5,F+.033,Y,Math.abs(J-rt)+.042,.017,.039),s(O,u,rt,F,(Y-1.178)/2,.065,.067,Y+1.232,.008),s(O,a,rt,F,-1.187,.121,.121,.105,.008)}let X=new B(0,0,Jy[T]/Vt),V=[];for(let[Z,J]of A.entries()){let[F,Y,rt]=E[Z],it=z/.016;s(O,u,F,Y,rt,.097*it,.104*it,.108*it,.009),s(O,l,F,Y,rt+.048*it,.082*it,.069*it,.019*it,.005),g(O,F,Y,rt+.055*it,.023*it);let ut=Ro(J).add(X),W=Ro(J),q=e(P);q.name=S.id+":strut-"+(Z+1);let H=e(C);H.name=S.id+":stem-"+(Z+1);let N=z/Vt;x(H,a,J,ut.toArray(),N*.91),x(H,h,W.clone().lerp(ut,.28).toArray(),W.clone().lerp(ut,.81).toArray(),N*1.19),x(H,f,W.clone().lerp(ut,.34).toArray(),W.clone().lerp(ut,.46).toArray(),N*1.23),t.mesh(H,l,...ut.toArray(),new Ge(N*1.46,12,8)),r(q,a,0,.5,0,z*.73,1,10);let I=(G,j,D,et,Q=12)=>r(q,G,0,(j+D)*.5,0,z*et,D-j,Q);I(h,.025,.298,.84),I(u,.309,.865,1.24),I(l,.279,.363,1.35),I(f,.299,.327,1.4),I(a,.855,.952,1.32),I(h,.727,.8,1.27),I(T===1?d:l,.416,.458,1.26),t.bake(q),V.push({link:q,end:ut,to:Ro(E[Z]),socket:W,pin:H})}t.bake(O);function k(){for(let{link:Z,end:J,to:F}of V){let Y=J.clone().applyMatrix4(C.matrix),rt=F.clone().sub(Y);Z.position.copy(Y),Z.scale.y=rt.length(),Z.quaternion.setFromUnitVectors(N0,rt.normalize())}}return k(),{node:C,blank:y,mount:M,links:P,rods:V,sync:k,anchors:A}});t.bake(m);let b=null;function v(S){b=S}function _(S){if(!b)return;let T=Of(S),C=T.rotation,y=[1,2,0].map((O,E)=>Ro(Ka(C.map(z=>z[O]))).multiplyScalar(E===1?1:-1));b.quaternion.setFromRotationMatrix(new ge().makeBasis(...y));let[M,A,P]=es(T.center_mm);b.position.set(M-.58,A,P)}function w(S=null,T={}){let C=ec(S,T.tiltScale||1);for(let[y,M]of p.entries())Af(M.node,C[y]),M.sync(),M.blank.update(S?.mirrors?.[y],T.surfaces?.[y]);_(S),i.updateWorldMatrix(!0,!0)}return{cells:p,cage:m,update:w,attachWafer:v,stations:F0}}function B0({illum:i,mask:t,projection:e},n){let{box:s,cyl:r,pipe:o,group:a,mat:c}=n,l=2*Math.PI,h=new B(0,1,0),u=V=>new B(...V),f=R0(),d=["中间焦点","转向镜","视场分面镜","光瞳分面镜","反射式掩模","M1","M2","M3","M4","M5","M6","晶圆面"],m=c(12766677,.69,.32),x=c(14936816,.42,.34),g=c(2438983,.54,.38),p=c(6388365,.72,.28),b=c(991278,.28,.44),v=c(13072449,.67,.32),_=c(15579493,.74,.26),w=c(2119840,.46,.25),S=c(9550550,.72,.105),T=[S,c(7643846,.65,.14),c(12507627,.7,.13)];function C(V,k,Z,J=0,F=l,Y=48){let rt=new $n(Z.map(ut=>new yt(...ut)),Y,J,F);rt.normalizeNormals();let it=new oe(rt,k);return V.add(it),it}function y(V,k,Z,J,F,Y,rt,it,ut){let W=F-Y/2,q=F+Y/2,H=Z-J,N=Math.min(J,Y)*.16;return C(V,k,[[Z,W+N],[Z,q-N],[Z-N,q],[H+N,q],[H,q-N],[H,W+N],[H+N,W],[Z-N,W],[Z,W+N]],rt,it,ut)}function M(V,k,Z,J,F,Y=12){let rt=u(Z),it=u(J),ut=rt.clone().lerp(it,.5),W=r(V,k,...ut.toArray(),F,rt.distanceTo(it),Y);return W.quaternion.setFromUnitVectors(h,it.sub(rt).normalize()),W}function A(V,k,Z,J,F){r(V,p,k,Z,J,F,.009,10),r(V,b,k,Z+.005,J,F*.5,.004,6)}function P(V,k){let Z=u(f[k]),J=u(f[k-1]).sub(Z).normalize().add(u(f[k+1]).sub(Z).normalize()).normalize(),F=a(V,...f[k]);return F.name=d[k],F.quaternion.setFromUnitVectors(h,J),F}function O(V,k,Z,J){let F=k,Y=Z,rt=.765*F;if(r(V,g,0,-Y*.54,0,F*.83,Y*.77,48),r(V,m,0,-Y*.82,0,F*.89,Y*.12,48),r(V,p,0,-Y*.975,0,F*.69,Y*.13,48,F*.77),r(V,g,0,-Y*1.07,0,F*.48,Y*.075,36),r(V,m,0,-Y*1.13,0,F*.29,Y*.07,32),y(V,_,F*.415,F*.024,-Y*1.115,Y*.055),C(V,m,[[.79*F,-.57*Y],[.97*F,-.57*Y],[.99*F,-.53*Y],[.99*F,-.35*Y],[.93*F,-.35*Y],[.93*F,-.24*Y],[.89*F,-.19*Y],[.89*F,-.11*Y],[.86*F,-.08*Y],[.79*F,-.08*Y],[.79*F,-.57*Y]]),y(V,p,.971*F,.069*F,-.305*Y,.075*Y),y(V,_,.852*F,.031*F,-.063*Y,.037*Y),y(V,v,.84*F,.032*F,-.633*Y,.05*Y),J==="field"||J==="pupil"){r(V,b,0,-.039,0,rt+.01,.045,40);let it=rt*(J==="field"?.21:.245),ut=rt*(J==="field"?.105:.245);for(let W=-5;W<=5;W++)for(let q=-9;q<=9;q++){let H=W*it,N=q*ut;if(Math.hypot(Math.abs(H)+it*.47,Math.abs(N)+ut*.47)>rt)continue;s(V,T[(W+q+18)%3],H,-.009,N,it*.95,.018,ut*.92).rotation.set(q*.011,0,-W*.012)}}else{let it=[];for(let ut=10;ut>=0;ut--){let W=ut/10;it.push([rt*W,-.035*F*W*W])}C(V,S,it),r(V,p,0,-.085*Y-.018*F,0,rt,.17*Y-.036*F,48)}for(let it=0;it<12;it++){let ut=l*it/12,W=a(V);W.rotation.y=ut,A(W,0,-.34*Y,F*.949,.012),!(it%4)&&(s(W,p,0,-.67*Y,.846*F,.246*F,.204*Y,.27*F),r(W,x,0,-.754*Y,.915*F,.081*F,.36*Y,12),r(W,v,0,-.865*Y,.915*F,.092*F,.095*Y,12),s(W,m,0,-.934*Y,F*.555,.119*F,.143*Y,.56*F),r(W,b,0,-1.045*Y,.62*F,.04*F,.035*Y,8))}y(V,p,.872*F,.054*F,-.754*Y,.049*Y)}let E=a(i);E.name="照明镜架";for(let V of[-1.89,-.69]){s(E,p,V,4.108,-.95,.126,2.46,.153,.016),s(E,m,V,4.122,-.858,.062,2.39,.035);for(let k of[3.015,4.35,5.235])s(E,x,V,k,-.943,.187,.148,.22,.014),M(E,g,[V,k,-.841],[V,k,-.81],.038,8)}for(let V of[2.935,4.35,5.255])s(E,m,-1.294,V,-1.012,1.368,.114,.159,.012);M(E,p,[-1.87,3.02,-1.075],[-.69,4.36,-1.075],.038),M(E,p,[-1.87,5.23,-1.075],[-.69,4.34,-1.075],.038);for(let[V,k,Z,J]of[[1,.233,.166,"fold"],[2,.354,.186,"field"],[3,.125,.113,"pupil"]]){let F=P(i,V);O(F,k,Z,J);let Y=u([0,-1.16*Z,0]).applyQuaternion(F.quaternion).add(F.position),[rt,it,ut]=Y.toArray();M(E,m,[rt,it,ut],[rt,it,-.98],V===3?.024:.051,16),M(E,g,[rt,it,ut-.04],[rt,it,ut-.18],V===3?.029:.065),s(E,p,rt,it,-.95,.16,.147,.18,.012);let W=rt<-1.29?-1.89:-.69;M(E,m,[rt,it,-.948],[W,it,-.948],.046),s(E,p,W,it,-.948,.147,.115,.166,.009)}for(let V=0;V<3;V++){let k=-1.956+V*.041;o(E,[v,g,p][V],[[k,3.1,-.82],[k,3.26,-.55],[k,4.84,-.56],[k,5.19,-.48],[-1.69,5.283,-.34]],.016)}s(E,g,-1.713,3.631,-.751,.29,.538,.263,.025),s(E,m,-1.713,3.63,-.606,.255,.489,.035);for(let V=0;V<7;V++)s(E,p,-1.713,3.49+.048*V,-.582,.185,.018,.012);s(E,w,-1.713,3.836,-.579,.155,.04,.016);let z=a(t,...A0);z.rotation.z=Math.atan2(-$a[0],$a[1]),z.name="反射式掩模与吸盘",s(z,S,0,.018,0,.94,.036,.856,.009),s(z,b,0,.067,0,1.152,.062,1.033,.018),s(z,m,0,.149,0,1.43,.104,1.43,.029),s(z,p,0,.238,0,1.331,.079,1.265,.018),s(z,x,0,.305,0,1.235,.077,1.204,.022),s(z,g,0,.354,0,.953,.036,.926,.019),s(z,p,0,.376,0,.809,.038,.782,.015);for(let V=0;V<9;V++)s(z,b,0,.397,-.3+V*.075,.61,.009,.021);for(let V of[-1,1]){s(z,_,V*.411,-.002,0,.016,.004,.784),s(z,_,0,-.002,V*.388,.829,.004,.016),s(z,m,0,.311,V*.647,1.49,.2,.148,.012);for(let k=-3;k<=3;k++)A(z,k*.21,.414,V*.647,.025)}for(let V=-3;V<=3;V++)for(let k=-3;k<=3;k++){let Z=V*.11,J=k*.104;s(z,g,Z,-.001,J,.088,.002,.083),s(z,_,Z-.012,-.0022,J-.009,.042,.001,.041),s(z,S,Z+.023,-.0022,J+.014,.015,.001,.031)}for(let V of[-1,1]){let k=V*.827;s(t,p,0,5.88,k,3.847,.21,.241,.025),s(t,m,0,6.003,k,3.77,.042,.21,.009),s(t,b,0,5.918,k+V*.122,3.672,.061,.014),s(t,_,0,5.918,k+V*.134,3.613,.018,.013);for(let Z of[-1.799,-.895,.258,1.799])s(t,x,Z,5.91,k,.238,.307,.318,.02),A(t,Z,6.065,k,.041);for(let Z=0;Z<13;Z++)s(t,p,.559+.083*Z,5.893,k-V*.174,.042,.126,.075)}for(let V of[-1.8,1.8])s(t,m,V,5.822,0,.202,.165,1.446,.018),s(t,g,V,5.954,0,.143,.113,1.34,.012);for(let V=0;V<3;V++){let k=V*.075;o(t,[b,v,b][V],[[.25,5.855,-.13+k],[.55,5.935,-.13+k],[1.268,5.931,-.13+k],[1.48,5.986,-.235+k],[1.666,5.966,-.423+k],[1.765,5.941,-.436+k]],.026)}let X=O0(e,n);return{points:f,names:d,projectionRig:X}}var{mat:ln,group:ii,box:at,cyl:kt,ring:Cn,pipe:zs,mesh:Qa,canvasTex:Dh}=ti,$e=ln(13357525,.12,.38),Co=ln(14343645,.095,.41),cn=ln(10595509,.29,.37),$t=ln(8755115,.73,.31),te=ln(14014941,.84,.23),Ft=ln(4939122,.68,.32),ae=ln(2240061,.52,.38),Pn=ln(1186859,.12,.52),Po=ln(1201850,.46,.29),Pf=ln(477290,.55,.17),Df=ln(13867081,.69,.28),z0=ln(16760356,.32,.35),If=new We({color:759652,emissive:1426819,emissiveIntensity:.52,roughness:.22}),k0=ln(11280664,.17,.28),Vs=Math.PI/2,vi=150*Vt,Io=.775*Vt;function ks(i,t){let e=ii(i);return e.name=t,e}function Ie(i,t,e,n,s,r,o,a=16){let c=kt(i,t,e,n,s,r,o,a);return c.rotation.x=Vs,c}function tc(i,t,e,n,s,r,o=.022){for(let a of[-1,1])for(let c of[-1,1])Ie(i,Ft,t+a*s,e+c*r,n,o,.014,12),Ie(i,te,t+a*s,e+c*r,n+.009,o*.64,.008,6)}function yi(i,t,e,n,s,r,o=!1){let a=ii(i,t,e,n),c=.041,l=r*c;o&&(a.rotation.y=t<0?-Vs:Vs),at(a,cn,0,0,-.002,s+.048,l+.037,.018,.008),at(a,ae,0,0,.007,s+.012,l+.005,.01);for(let h=0;h<r;h++){let u=c*(h-(r-1)*.5);at(a,$e,0,u+.007,.017,s,.016,.032).rotation.x=-.33}if(s>.7)for(let h of[-1,1])at(a,cn,h*s*.319,0,.015,.012,l,.024)}function Lh(i,t,e,n,s=0){let r=ii(i,t,e,n);r.rotation.y=s,at(r,$t,0,0,.002,.1,.36,.017,.008),at(r,Pn,0,0,.011,.078,.328,.016,.008),at(r,Ft,0,.017,.024,.043,.226,.029,.014),at(r,te,.001,.031,.039,.028,.163,.006,.003),Ie(r,$t,0,-.129,.026,.021,.017),at(r,ae,0,-.129,.036,.004,.024,.003)}var Cf={};function yr(i,t,e,n,s,r,o="",a=0,c=!1){let l=r+o+c;if(!Cf[l]){let u=Dh(512,146,(f,d,m)=>{f.fillStyle=c?"#e8edf1":"#142637",f.fillRect(0,0,d,m),f.fillStyle="#1964db",f.fillRect(0,0,15,m),f.fillStyle=c?"#273444":"#f3f8ff",f.font="700 62px Arial",f.fillText(r,38,o?73:95,451),f.fillStyle=c?"#374865":"#bed1e9",f.font="500 31px Consolas",f.fillText(o,39,119,450)});Cf[l]=new fe({map:u})}let h=Qa(i,Cf[l],t,e,n,new Te(s,s*146/512));h.rotation.y=a}function Uh(i,t,e,n,s,r,o,a=!1,c=1,l=!0){let h=n+o/2;if(at(i,Ft,t,e,n,s-.011,r-.024,o-.034,.017),at(i,$e,t,e,n-.013,s-.018,r-.03,o-.029,.014),at(i,Co,t,e,h-.017,s-.031,r-.053,.053,.011),r>1){if(c){Lh(i,t+c*(s*.5-.128),e-.091,h+.011);for(let u of[-1,1]){let f=t-c*(s*.5-.036),d=e+u*(r*.5-.61);at(i,cn,f,d,h+.014,.034,.211,.022,.008),kt(i,$t,f,d,h+.026,.014,.131,10)}}else tc(i,t,e,h+.012,s*.5-.099,r*.5-.14,.018);!a&&l&&yi(i,t,e-r*.5+.423,h+.014,s*.675,5)}if(a){let u=t+s*.5;for(let f=0;f<3;f++){let d=n+o*((f+.5)/3-.5);at(i,cn,u,e,d,.02,r-.12,o/3-.024,.008),at(i,$e,u+.018,e,d,.028,r-.16,o/3-.052,.01),yi(i,u+.036,e-r*.36,d,o/3*.68,9,!0),Lh(i,u+.032,e-.091,d+(f===1?1:-1)*(o/6-.129),Vs),f!==1&&yi(i,u+.036,e+r*.39,d,o/3*.68,4,!0)}}}function Ky(i){let t=ii(i);for(let e of[-5.38,-2.8,1.3,5.18])for(let n of[-1.78,1.78]){kt(t,Pn,e,.052,n,.235,.1),kt(t,te,e,.13,n,.18,.125),kt(t,ae,e,.2,n,.265,.115);for(let s=0;s<3;s++)Cn(t,$t,e,.116+s*.029,n,.169,.012);at(t,Ft,e,.264,n,.68,.055,.61,.02)}for(let[e,n]of[[-4.03,4.08],[.08,4.06],[4.05,3.81]]){at(i,ae,e,.31,0,n,.13,4.38,.045),at(i,$t,e,.425,0,n,.176,4.35,.035),at(i,$e,e,.445,2.19,n-.04,.15,.065,.015);let s=e<0?.55:.581;at(i,te,e,(.509+s)/2,0,n-.045,s-.509,4.32,.015);for(let r=0;r<7;r++){let o=e+n*(r-3)/8;Ie(i,ae,o,.436,2.23,.03,.015,12),Ie(i,$t,o,.436,2.24,.017,.012,6)}}for(let e of[-2.115,2.115])for(let n of[-1.82,1.8]){at(i,Ft,e,.98,n,.189,.81,.26,.032);for(let s of[.64,1.29])at(i,$t,e,s,n,.238,.12,.413,.026);if(!(n>0)){at(i,$t,e,3.69,n,.245,5.23,.26,.022);for(let s=-1;s<2;s++)at(i,Ft,e+s*.063,3.8,n+.13,.021,4.8,.016);for(let s of[1.58,3.62,5.45,6.1])at(i,$e,e,s,n,.32,.18,.35,.03)}}for(let e of[1.21,3.63,5.42,6.2])at(i,$t,0,e,-1.86,4.09,.144,.18,.025);at(i,$t,-4.119,.566,-1.848,3.508,.032,.462,.009);for(let e of[-5.65,-5.15])kt(i,Ft,e,.566,1.49,.223,.032,32);for(let e of[-1,1]){let n=e*1.229;at(i,$t,-4.145,.895,n,.392,.472,.14,.012),at(i,Ft,-4.145,.613,n+e*.024,.57,.126,.159,.015);for(let s of[-1,1])kt(i,te,-4.145+s*.237,.689,n,.026,.029,6)}for(let e of[-.298,1.306])at(i,Ft,e,3.621,-1.584,.125,.103,.403,.01),Ie(i,$t,e,3.621,-1.481,.073,.064),at(i,Ft,e,5.423,-1.565,.105,.116,.42,.016),Ie(i,te,e,5.423,-1.382,.064,.051);for(let e of[-1.799,1.799]){at(i,Ft,e,6.086,-1.771,.152,.219,.19,.015),at(i,$t,e,5.978,-1.345,.168,.117,.918,.012);for(let n of[-1,1])kt(i,Ft,e,6.044,-1.341+n*.304,.026,.019,6)}at(i,Ft,-1.25,5.345,-1.451,.11,.091,.723,.007),at(i,$t,-1.25,5.274,-1.165,.18,.153,.146,.014);for(let e of[-1,1]){zs(i,Ft,[[e*1.965,.6,-2.06],[e*1.96,2.4,-2.06],[e*1.95,4.9,-2.06],[e*1.96,5.53,-2.03],[e*1.64,5.68,-1.87]],.048);for(let n=0;n<2;n++)at(i,ae,e*(5.5-n*.31),e<0?.5477:.5795,-.03,.082,.005,4.2)}}function Qy(i){let t=ks(i,"source-services");for(let e=0;e<3;e++){let n=-5.31+e*1.19;Uh(t,n,3,-1.848,1.175,4.82,.552,!1,e===1?-1:1),at(t,Ft,n,.595,-1.848,1.135,.024,.468,.009),at(t,Ft,n,5.446,-1.85,1.08,.082,.493,.03),yi(t,n,4.91,-1.55,.83,6),e===0&&yr(t,n,4.34,-1.55,.69,"EUV","SOURCE  /  01");for(let s=0;s<3;s++)kt(t,ae,n+(s-1)*.29,5.537,-1.8,.119,.153,12),kt(t,te,n+(s-1)*.29,5.63,-1.8,.083,.049,20)}at(t,Ft,-4.48,4.51,-.84,2.63,.238,.236,.032);for(let e of[-5.41,-4.66,-3.28])at(t,$t,e,4.51,-1.19,.099,.136,.697,.015),at(t,Ft,e,4.51,-1.54,.235,.253,.052,.011);for(let e=0;e<7;e++){let n=-5.31+Math.floor(e/3)*1.19+(e%3-1)*.29,s=5.9+e*.022;zs(t,[$t,te,Po,Ft,te,Ft,Po][e],[[n,5.64,-1.8],[n,s-.12,-1.8],[n,s,-1.67],[n,s,-.99],[n,s-.14,-.84],[n,4.89,-.84],[n,4.685,-.84]],.046),kt(t,ae,n,4.67,-.84,.081,.087,6),kt(t,te,n,4.73,-.84,.062,.048,16),Ie(t,Df,n,4.51,-.711,.048,.051,8)}tv(ks(i,"rear-cooling"));for(let e of[-5.65,-5.15]){kt(t,ae,e,.613,1.49,.22,.06,32),kt(t,Ft,e,1.18,1.49,.205,1.1);for(let n=0;n<7;n++)kt(t,$t,e,.83+n*.092,1.49,.22,.041);kt(t,te,e,1.77,1.49,.19,.1),zs(t,te,[[e,1.79,1.49],[e,2.082,1.49],[e,2.2,1.426],[e,2.204,1.271]],.073),Ie(t,$t,e,2.204,1.294,.095,.073,18)}at(t,Ft,-5.461,2.204,1.14,.881,.262,.241,.036),zs(t,te,[[-5.822,2.204,1.069],[-5.853,2.204,.89],[-5.853,2.204,-1.357],[-5.824,2.204,-1.508]],.068),Ie(t,Ft,-5.824,2.204,-1.52,.106,.087,12),at(t,te,-5.824,2.204,-1.557,.254,.281,.039,.012)}function tv(i){let e=[2.693,3.436];for(let[n,s]of e.entries()){at(i,Ft,s,.638,-1.694,.7,.113,.726,.021),kt(i,te,s,.739,-1.694,.336,.094,44),kt(i,ae,s,2.96,-1.694,.306,4.35,52);for(let r=0;r<6;r++){let o=.904+r*.819;kt(i,te,s,o,-1.694,.322,.074,44),Cn(i,Ft,s,o+.045,-1.694,.308,.011),Ie(i,$t,s,o,-1.694+.316,.041,.027,10)}kt(i,Ft,s,5.17,-1.694,.298,.088,44,.229),kt(i,te,s,5.246,-1.694,.199,.064,32),kt(i,$t,s,5.33,-1.694,.146,.106,12),kt(i,te,s,5.39,-1.694,.131,.04,24),zs(i,te,[[s,5.405,-1.694],[s,5.667,-1.694],[s,5.785,-1.694-.11],[s,5.81,-1.966]],.079),Ie(i,Ft,s,5.81,-1.968,.112,.067,12),at(i,Ft,s,4.548,-1.395,.465,.435,.158,.028),at(i,$t,s,4.548,-1.302,.436,.39,.049,.009),tc(i,s,4.548,-1.268,.169,.145,.019),yr(i,s,3.855,-1.382,.389,n?"VAC 02":"VAC 01");for(let r of[-1,1]){let o=s+r*.098,a=n?r<0?Po:te:r<0?Ft:te;Ie(i,ae,o,4.55,-1.243,.078,.076,8),Ie(i,te,o,4.55,-1.175,.067,.076,20),zs(i,a,[[o,.824,-.97],[o,1.035,-.97],[o,4.263,-.97],[o,4.42,-.97],[o,4.519,-1.015],[o,4.55,-1.114],[o,4.55,-1.167]],.043),kt(i,te,o,.869,-.97,.064,.066,16),kt(i,ae,o,.801,-.97,.081,.087,8);for(let c of[1.68,3.296])kt(i,te,o,c,-.97,.054,.108,18)}at(i,Ft,s,.665,-1.093,.532,.168,.547,.023);for(let r of[1.68,3.296]){at(i,Ft,s,r,-1.216,.128,.121,.353,.014),at(i,$t,s,r,-1.051,.462,.14,.056,.008),at(i,$t,s,r,-.898,.419,.051,.04,.007);for(let o of[-1,1])Ie(i,te,s+.182*o,r,-.974,.023,.189,10)}}at(i,Ft,3.064,5.81,-2.062,1.143,.282,.18,.041),at(i,$t,3.064,5.81,-2.133,1.293,.364,.062,.021);for(let n of[2.481,3.648])tc(i,n,5.81,-2.094,.024,.129,.022)}function ev(){let i=Dh(1024,1024,(e,n,s)=>{e.fillStyle="#102a42",e.fillRect(0,0,n,s);for(let r=-32;r<n;r+=64)for(let o=-8;o<s;o+=80){e.fillStyle="#7994a9",e.fillRect(r+.4,o+.4,63.2,79.2),e.fillStyle="#374e68",e.fillRect(r+2,o+2,60,76),e.fillStyle="#557088",e.fillRect(r+3,o+3,58,74),e.fillStyle="#24384f",e.fillRect(r+5,o+7,23,31),e.fillRect(r+31,o+7,27,31);for(let a=0;a<6;a++)e.fillStyle=a%2?"#6f849d":"#557189",e.fillRect(r+7+a*3.4,o+9,1.8,27),e.fillRect(r+33,o+9+a*4.5,23,2);e.fillStyle="#b2c9d3",e.fillRect(r+5,o+41,53,1),e.fillRect(r+29,o+5,1,36),e.fillStyle="#334559",e.fillRect(r+5,o+45,38,27),e.fillStyle="#658398";for(let a=0;a<7;a++)e.fillRect(r+7+a*5,o+47,3,23);e.fillStyle="#af9871",e.fillRect(r+46,o+46,11,13),e.fillStyle="#94b2c3",e.fillRect(r+46,o+61,11,9),e.fillStyle="#c7bd9e";for(let a=0;a<12;a++)e.fillRect(r+5+a*4.6,o+74,2.5,1.3)}for(let[r,o,a]of[[509,7,"#6e8495"],[504.5,1.8,"#203344"],[502,1.2,"#b9bcbd"]])e.lineWidth=o,e.strokeStyle=a,e.beginPath(),e.arc(n/2,s/2,r,0,Math.PI*2),e.stroke();e.beginPath(),e.fillStyle="#172637",e.moveTo(n/2-6,s),e.lineTo(n/2,s-5),e.lineTo(n/2+6,s),e.fill()});i.anisotropy=6;let t=Dh(512,512,(e,n,s)=>{let r=e.createLinearGradient(0,s*.12,n,s*.79);r.addColorStop(0,"#161616"),r.addColorStop(.46,"#858585"),r.addColorStop(1,"#e9e9e9"),e.fillStyle=r,e.fillRect(0,0,n,s);for(let o=-16;o<n;o+=32)for(let a=-4;a<s;a+=40)e.fillStyle="rgba(255,255,255,.13)",e.fillRect(o+3,a+3,11,15),e.fillStyle="rgba(0,0,0,.13)",e.fillRect(o+16,a+3,13,14),e.fillStyle="rgba(0,0,0,.06)",e.fillRect(o+3,a+23,16,12)});return t.colorSpace=Ii,new Ri({name:"Patterned silicon · illustrative thin film",map:i,metalness:.7,roughness:.19,clearcoat:.14,clearcoatRoughness:.14,envMapIntensity:.84,iridescence:.86,iridescenceIOR:1.5,iridescenceThicknessRange:[201,496],iridescenceThicknessMap:t})}function V0(i,t,e,n,s,r){let o=ii(i,t,e,n);o.name=s,o.userData={diameter_mm:300,thickness_mm:.775,topOrigin:!0,axis:[0,1,0]};let a=128,c=new fn(1,1,1,a),l=c.index.array,h=c.groups[0],u=c.groups[2];c.setIndex([...l.subarray(h.start,h.start+h.count),...l.subarray(u.start,u.start+u.count)]),c.clearGroups();let f=Qa(o,ln(8558248,.78,.24),0,-Io/2,0,c);f.scale.set(vi,Io,vi),f.name="wafer-substrate",f.userData.dynamic=!0;let d=Qa(o,r,0,0,0,new hs(vi,a));return d.rotation.x=-Vs,d.name="wafer-face",d.userData.dynamic=!0,o}function nv(i,t,e){let s=1.3-Io,r=vi,o=(c,l,h,u,f=l)=>kt(i,c,0,(h+u)/2,0,l,u-h,96,f);o(Ft,r+65*Vt,1.151,1.191,r+62*Vt),o(ae,r+60*Vt,1.19,1.206),o($t,r+59*Vt,1.205,1.222,r+57*Vt),o(te,r+51*Vt,1.221,1.242,r+48*Vt),o(ae,r+43*Vt,1.241,1.251),o(Ft,r+40*Vt,1.25,1.274,r+37*Vt),o($e,r+24*Vt,1.273,s-4.2*Vt,r+21*Vt),o(ae,r+9*Vt,s-4.25*Vt,s-1.55*Vt,r+7.5*Vt),o(ln(6321536,.46,.38),r-1.2*Vt,s-1.6*Vt,s),Cn(i,te,0,s-2.5*Vt,0,r+6.5*Vt,1.1*Vt),Cn(i,Pf,0,1.242,0,r+46*Vt,1.35*Vt),Cn(i,ae,0,1.274,0,r+25*Vt,1*Vt);for(let c=0;c<24;c++){let l=c*Math.PI/12,h=r+31*Vt,u=h*Math.cos(l),f=h*Math.sin(l);if(kt(i,$t,u,1.275,f,3.65*Vt,1.25*Vt,12),kt(i,Pn,u,1.2768,f,1.82*Vt,.54*Vt,6),c%3===0){let d=ii(i,(r+54*Vt)*Math.cos(l),1.199,(r+54*Vt)*Math.sin(l));d.rotation.y=-l,at(d,Ft,0,0,0,.107,.082,.16,.01),at(d,te,0,.041,0,.095,.009,.149,.004);for(let m of[-1,1])kt(d,ae,.011,.049,m*.047,.012,.007,8)}}for(let c of[-1,1]){let l=ii(i,c*.625,1.173,0);at(l,$t,0,0,0,.084,.045,.72,.008),at(l,Pn,0,.025,0,.065,.009,.657,.003),at(l,te,0,.03,0,.052,.003,.637);for(let h=-7;h<=7;h++)at(l,Ft,.008,.032,h*.041,.034,.0016,.003)}let a=V0(i,0,1.3,0,e?"exposure-wafer":"metrology-wafer",t);a.userData.contact_mm=148.8}function iv(i,t){let e=ks(i,"stage-base");at(e,Ft,.02,.704,.08,3.9,.24,3.91,.07),at(e,ae,.02,.84,.06,3.89,.1,3.89,.044);for(let s=0;s<13;s++)at(e,$t,.035,.898,-1.76+s*.3,3.81,.036,.273,.006),at(e,ae,.035,.919,-1.76+s*.3,3.74,.011,.023);for(let s of[-1,1])at(e,te,.02,.955,s*1.86,3.87,.136,.156,.027),at(e,ae,.02,1.03,s*1.86,3.82,.012,.038);for(let[s,r]of[[.58,0],[-1.115,.89]]){let o=ii(ks(i,s>0?"exposure-chuck":"metrology-chuck"),s,0,r);at(o,Ft,0,.971,0,1.582,.084,1.545,.035),at(o,$e,0,1.057,0,1.528,.131,1.498,.045),at(o,$t,0,1.136,0,1.492,.031,1.442,.01);for(let a of[-1,1])for(let c of[-1,1]){let l=a*.626,h=c*.614;if(a*c<0){at(o,ae,l,1.164,h,.18,.032,.161,.01),at(o,$e,l,1.187,h,.156,.018,.135,.007);for(let u of[-1,1])at(o,Pn,l+.026*u,1.197,h,.037,.003,.006),at(o,Pn,l,1.197,h+.026*u,.006,.003,.037);for(let u=-2;u<=2;u++)at(o,Ft,l+u*.009,1.197,h+.053,.004,.003,.012)}else kt(o,ae,l,1.16,h,.061,.018,24),kt(o,te,l,1.174,h,.049,.017,24),kt(o,Pn,l,1.183,h,.022,.004,6)}nv(o,t,s>0),at(o,$t,0,1.063,.748,1.122,.085,.016,.006),at(o,ae,0,1.063,.758,1.041,.061,.012,.004),at(o,Pf,0,1.064,.766,.906,.039,.006),at(o,te,0,1.079,.77,.899,.004,.003);for(let a of[-1,1]){Ie(o,te,a*.488,1.065,.766,.021,.012,12),Ie(o,Pn,a*.488,1.065,.773,.009,.004,6);for(let c=0;c<8;c++)at(o,cn,a*(.369+c*.009),1.061,.77,.003,.018,.003)}}let n=ks(i,"metrology-head");at(n,Ft,-1.238,.963,-.236,1.187,.076,.428,.018),at(n,ae,-1.235,1.477,-.123,1.061,.123,.213,.017);for(let[s,r]of[-1.695,-.788].entries()){at(n,$t,r,1.016,-.177,.238,.091,.286,.018),at(n,ae,r,1.291,-.172,.172,.503,.201,.012),at(n,$t,r,1.285,-.069,.105,.446,.026,.006);for(let c of[-1,1])at(n,Ft,r+c*.077,1.291,-.063,.021,.436,.021,.004),kt(n,Ft,r+c*.092,1.064,-.086,.014,.018,6);at(n,Ft,r,1.497,-.009,.183,.077,.233,.015),at(n,$t,r,1.397,.016,.111,.267,.109,.012).rotation.x=.726,Ie(n,te,r,1.456,.136,.027,.021,8);let o=r+(s===0?.12:-.12),a=-.361;zs(n,Pn,[[o,.97,a],[o,1.165,a],[o,1.391,a],[o,1.553,-.312],[o,1.606,-.185],[o,1.606,-.083]],.021),Ie(n,te,o,1.606,-.16,.038,.061,10),kt(n,$t,o,1.019,a,.034,.048,12)}at(n,Ft,-1.23,1.61,.367,1.138,.161,1.002,.025),at(n,$t,-1.23,1.704,.395,1.082,.046,.878,.012),at(n,ae,-1.224,1.613,.871,1.042,.088,.014,.006),at(n,$t,-1.226,1.614,.879,1.023,.069,.009,.004);for(let s of[-1,1])Ie(n,ae,-1.226+s*.477,1.614,.887,.015,.01,6);at(n,Ft,-1.23,1.729,.052,.911,.009,.116,.004);for(let s=-7;s<=7;s++)at(n,$t,-1.23+s*.054,1.736,.052,.033,.009,.087);for(let s=-1;s<=1;s++){let r=-1.115+s*.23,o=.765+(s===0?.058:0);kt(n,ae,r,1.515,o,.103,.038,36),kt(n,te,r,1.469,o,.088,.062,36),Cn(n,Ft,r,1.482,o,.088,.005),kt(n,ae,r,1.42,o,.081,.036,32),kt(n,Pf,r,1.402,o,.062,.012,24),Cn(n,Df,r,1.442,o,.087,.003),kt(n,Ft,r,1.728,o-.062,.035,.009,20),kt(n,te,r,1.734,o-.062,.029,.006,16),kt(n,Pn,r,1.737,o-.062,.012,.003,6)}yr(e,.087,.707,2.037,.8,"TWIN  /  XY","WAFER STAGE",0,!0)}function sv(i,t){let e=ks(i,"handling-cabinet");Uh(e,5.248,2.878,-.38,1.388,4.6,3.42,!0,0),Uh(e,4.189,2.88,-.736,.7,4.6,2.65);for(let r of[4.189,5.248])at(e,Ft,r,.594,-.543,r<5?.593:1.301,.022,r<5?2.132:2.902,.009);at(e,Ft,5.235,4.728,1.341,1.332,.019,.014),yr(e,5.017,4.931,1.349,.687,"LithoLab","NX    /    13.5 nm",0,!0),yi(e,5.249,4.502,1.346,.945,4),at(e,cn,5.23,3.847,1.4,1.142,.807,.177,.047),at(e,Pn,5.23,3.847,1.503,1.109,.761,.056,.024);let n=Dh(768,474,r=>{r.fillStyle="#112232",r.fillRect(0,0,768,474),r.fillStyle="#26445c",r.fillRect(0,0,768,79),r.fillStyle="#e0e9ee",r.font="bold 35px Arial",r.fillText("WAFER  HANDLING",31,52),r.fillStyle="#93b6c6",r.font="27px Arial",r.fillText("DEMO",646,52);for(let o=0;o<2;o++){let a=31+o*362;r.fillStyle="#183249",r.fillRect(a,101,341,282),r.fillStyle="#cbe6f1",r.font="28px Arial",r.fillText("LP - 0"+(o+1),a+19,147),r.fillStyle="#59e4b2",r.fillRect(a+296,122,23,23),r.fillStyle="#5b849d",r.fillRect(a+17,168,303,2),r.strokeStyle="#79aec4",r.lineWidth=4,r.beginPath(),r.arc(a+91,272,58,0,2*Math.PI),r.stroke(),r.fillStyle="#a1cadb";for(let c=0;c<25;c++)r.fillRect(a+187,214+c*4.6,102,2.4)}r.fillStyle="#398e96",r.fillRect(31,406,174,36),r.fillStyle="#355369",r.fillRect(215,406,174,36),r.fillRect(399,406,174,36)});Qa(e,new fe({map:n}),5.23,3.848,1.533,new Te(1.014,.629)),at(e,cn,5.219,3.162,1.354,1.041,.317,.056,.014);for(let r=0;r<3;r++){let o=4.838+r*.148;Ie(e,ae,o,3.172,1.386,.047,.028),Ie(e,r===0?If:r===1?cn:Po,o,3.172,1.407,.034,.022)}Ie(e,z0,5.56,3.162,1.395,.117,.05),Ie(e,ae,5.56,3.162,1.44,.055,.055),Ie(e,k0,5.56,3.162,1.48,.079,.049,28),at(e,Ft,4.52,2.91,.83,.144,4.34,.82,.03);let s=new Ri({name:"FOUP · amber shell",color:11754003,metalness:0,roughness:.24,clearcoat:.81,clearcoatRoughness:.16,transparent:!0,opacity:.53,depthWrite:!1});for(let r=0;r<2;r++)ov(ks(i,"load-port-"+(r+1)),3.65+r*1.476,r+1,s);av(ks(i,"transfer-arm"),t);for(let[r,o,a,c]of[[4.189,.67,-.736,2.591],[5.248,1.327,-.38,3.354]])at(e,$t,r,5.18,a,o,.049,c,.014),at(e,$e,r,5.257,a,o-.021,.141,c-.027,.026),yi(e,r,5.26,a+c/2-.01,o*.72,2);kt(e,ae,5.64,5.346,.908,.122,.038),kt(e,$t,5.64,5.425,.908,.074,.524);for(let r=0;r<3;r++)kt(e,[If,z0,k0][r],5.64,5.675+r*.142,.908,.102,.134);kt(e,Ft,5.64,6.053,.908,.115,.051)}function rv(i,t,e,n){let s=ln(8864023,.08,.28),r=ln(2896436,.17,.41),o=(l,h,u,f,d=0)=>{let m=new Cs;if(m.moveTo(-l,u),m.lineTo(-l,-h+f),m.quadraticCurveTo(-l,-h,-l+f,-h),m.lineTo(l-f,-h),m.quadraticCurveTo(l,-h,l,-h+f),m.lineTo(l,u),d){let x=l-d,g=h-d;m.lineTo(x,u),m.lineTo(x,-h+f),m.quadraticCurveTo(x,-g,l-f,-g),m.lineTo(-l+f,-g),m.quadraticCurveTo(-x,-g,-x,-h+f),m.lineTo(-x,u)}return m.closePath(),m};function a(l,h,u,f,d){let m=new sr(f,{depth:u,bevelEnabled:!!d,bevelSize:d,bevelThickness:d,bevelSegments:2,curveSegments:12});return m.rotateX(-Vs),Qa(i,l,t,h,e,m)}let c=o(.694,.695,.652,.446,.025);a(n,1.795,.816,c,.003),a(r,1.753,.037,o(.695,.698,.652,.453),.006),a(s,1.794,.016,o(.697,.699,.653,.45),.004),a(n,2.608,.036,o(.679,.688,.644,.444),.012);for(let l of[1.829,2.559,2.596]){let h=o(.701,.702,.651,.453,.018);a(s,l,.009,h,.002)}for(let l of[-1,1]){at(i,r,t+l*.673,2.22,e-.648,.052,.95,.064,.019),at(i,r,t+l*.691,2.207,e-.026,.04,.693,.239,.011),at(i,$t,t+l*.714,2.207,e-.032,.022,.322,.191,.009);for(let h of[-1,1])at(i,r,t+l*.707,2.208+h*.171,e-.026,.041,.045,.322,.011);for(let h of[.21,.39,.59,.82,1.07,1.27]){let u=.694-.446*(h/1.57)**2,f=.695-.446*((1.57-h)/1.57)**2;at(i,s,t+l*u,2.208,e+f,.013,.784,.015,.005)}at(i,s,t+l*.218,2.209,e+.696,.034,.797,.026,.011),at(i,s,t+l*.417,2.651,e-.071,.033,.025,.877,.01)}at(i,r,t,2.664,e,.54,.035,.502,.011),at(i,Ft,t,2.707,e,.307,.069,.269,.018),at(i,r,t,2.758,e,.508,.051,.474,.023),at(i,$t,t,2.787,e,.462,.013,.425,.005);for(let l of[-1,1])for(let h of[-1,1])kt(i,Pn,t+.182*l,2.796,e+.154*h,.018,.007,12)}function ov(i,t,e,n){let r=(vi+12*Vt)/.658,o=1.456+.652*r;at(i,Ft,t,1.01,1.786,1.41,.858,.748,.05),at(i,$e,t,.99,1.986,1.36,.769,.463,.04),yi(i,t,.928,2.226,.95,5),at(i,$t,t,1.463,2.123,1.415,.108,1.426,.034),at(i,ae,t,1.55,2.103,1.373,.08,1.366,.021),at(i,cn,t,1.6685,1.941,1.072,.157,1.001,.03),at(i,Ft,t,2.151,1.415,1.387,1.167,.047,.019),at(i,ae,t,2.185,1.437,1.31,1.02,.012,.006);let a=ii(i,t,0,o);a.scale.set(r,1,r),rv(a,0,0,n);let c=ln(2963778,.61,.265);c.name="FOUP · stored wafers";let l=25,h=10*Vt,u=1.865,f=vi+10*Vt,d=vi-9*Vt,m=f+1.5*Vt,x=1.82*Vt,g=25*Vt;i.userData.slots={count:l,pitch_mm:10,diameter_mm:300,thickness_mm:.775,x:t,z:o,y0:u};for(let p of[-1,1]){at(i,ae,t+p*f,2.187,o,5.9*Vt,.753,87*Vt,.004);for(let b of[-1,1])at(i,$t,t+p*(f-2.2*Vt),2.187,o+b*g,2*Vt,.734,23*Vt)}for(let p=0;p<l;p++){let b=u+p*h;kt(i,c,t,b,o,vi,Io,72);for(let v of[-1,1])for(let _ of[-1,1])at(i,Ft,t+v*(d+m)/2,b-(Io+x)/2,o+_*g,m-d,x,20*Vt)}at(i,ae,t,1.672,2.451,.532,.113,.019,.006),yr(i,t,1.672,2.463,.358,"LP – 0"+e,"");for(let p=0;p<3;p++)Ie(i,p===0?If:$t,t+.146+.043*p,1.673,2.463,.012,.014,12)}function av(i,t){let e=[3.33,-.364],n=[3.529,.838],s=[3.095,.3],[r,o]=e;at(i,Ft,r,.633,o,.879,.101,.886,.042);for(let p of[-1,1])for(let b of[-1,1])kt(i,te,r+.367*p,.691,o+.365*b,.037,.031,6);kt(i,ae,r,1.323,o,.382,1.289);for(let p=0;p<6;p++)kt(i,p%2?Ft:te,r,1.13+p*.126,o,.4,.104);kt(i,te,r,2.104,o,.314,.375),Cn(i,Ft,r,2.14,o,.309,.011),Cn(i,$t,r,2.215,o,.311,.012);function a(p,b,v,_){let[w,S]=p,[T,C]=b,y=T-w,M=C-S,A=Math.hypot(y,M),P=ii(i,w,v,S);P.rotation.y=-Math.atan2(M,y),at(P,$e,A/2,0,0,A,.175,_,.042),at(P,Ft,A/2,.086,0,A*.74,.011,_*.543,.005),at(P,$t,A/2,.094,0,A*.718,.008,_*.489,.004);for(let O of[-1,1]){at(P,$t,A/2,-.021,O*_*.499,A*.681,.014,.009,.004);let E=_*.364*O;for(let z of[A*.21,A*.77])kt(P,te,z,.087,E,.016,.009,16),kt(P,ae,z,.092,E,.009,.002,6)}kt(P,Ft,0,0,0,_*.545,.203),Cn(P,$t,0,-.063,0,_*.542,.007),Cn(P,ae,0,.068,0,_*.539,.007),kt(P,te,0,.119,0,_*.46,.041),kt(P,ae,0,.141,0,_*.329,.016,40),kt(P,$t,0,.148,0,_*.283,.014,40),Cn(P,te,0,.154,0,_*.222,.004);for(let O=0;O<8;O++){let E=O*Math.PI/4,z=_*.391;kt(P,Ft,Math.cos(E)*z,.143,Math.sin(E)*z,.013,.009,10),kt(P,Pn,Math.cos(E)*z,.148,Math.sin(E)*z,.006,.004,6)}kt(P,Ft,A,0,0,_*.46,.168)}a(e,n,2.39,.455),kt(i,ae,n[0],2.495,n[1],.154,.061),a(n,s,2.61,.347),kt(i,$t,s[0],2.708,s[1],.142,.058),kt(i,te,s[0],2.742,s[1],.127,.024),Cn(i,ae,s[0],2.701,s[1],.142,.006),Cn(i,Ft,s[0],2.748,s[1],.125,.004);for(let p of[-1,1])kt(i,ae,s[0]+.018,2.759,s[1]+p*.093,.015,.011,12),kt(i,te,s[0]+.018,2.765,s[1]+p*.093,.008,.004,6);zs(i,Ft,[[3.154,2.752,.304],[3.197,2.736,.315],[3.206,2.715,.355],[3.261,2.714,.461],[3.377,2.707,.657],[3.406,2.682,.739]],.013);let c=2.34,l=2.82,h=.3,u=l-Io,f=[-.53*vi,.55*vi],d=.42*vi,m=2.877,x=c-.75*vi;at(i,Ft,2.991,2.753,h,.305,.044,.142,.018),at(i,te,m,2.755,h,.103,.044,2*d+.074,.017);for(let p of[-1,1]){let b=h+p*d;at(i,$t,(x+m)/2,2.755,b,m-x,.044,.062,.014),at(i,Ft,(x+m)/2,2.74,b,m-x-.064,.019,.052,.007);for(let v of f){let _=u-3.4*Vt;kt(i,Ft,c+v,(2.777+_)/2,b,10*Vt,_-2.777,24),Cn(i,Df,c+v,_-1.5*Vt,b,9.8*Vt,.85*Vt),kt(i,Pn,c+v,(_+u)/2,b,8*Vt,u-_,24)}kt(i,te,m,2.782,b,.021,.012,6),kt(i,Pn,m,2.789,b,.011,.003,6)}let g=V0(i,c,l,h,"transfer-wafer",t);g.userData.padCenters_mm=f.flatMap(p=>[-1,1].map(b=>[p/Vt,b*d/Vt]))}function cv(i){for(let e=0;e<3;e++){let n=-4.214+4.167*e;at(i,Ft,n,6.376,-.06,4.148,.132,4.387,.015),at(i,$e,n,6.448,-.057,4.129,.149,4.319,.027),at(i,cn,n,3.44,-2.247,4.131,5.81,.145,.017);let s=e===1?2.261:1.442,r=e===1?[0]:[-.891,.891];for(let o of r){let a=n+o;at(i,$t,a,6.528,-.678,s+.077,.039,1.846,.018),at(i,Co,a,6.571,-.678,s,.087,1.762,.024);let c=ii(i,a,6.618,-.898);c.rotation.x=-Vs,yi(c,0,0,0,s-.269,16),tc(c,0,-.213,.002,s*.5-.092,.776,.024);for(let l of[-1,1])at(i,Ft,a+l*(s*.5-.163),6.613,-.041,.109,.024,.222,.011),at(i,te,a+l*(s*.5-.163),6.626,-.041,.044,.021,.187,.009)}for(let o of[-1,1]){let c=n+o*1.013;at(i,cn,c,6.522,.985,1.942,.025,1.117,.008),at(i,$e,c,6.542,.985,1.902,.024,1.075,.009)}}let t=new Ri({name:"Recessed service glazing",color:2110017,metalness:.48,roughness:.115,clearcoat:.63,clearcoatRoughness:.141,envMapIntensity:.62});for(let e=0;e<2;e++){let n=-4.216+e*4.166,s=e===0?[[1.155,0],[1.488,1],[1.488,-1]]:[[2.065,1],[2.066,-1]],r=n-2.066;at(i,Ft,n,3.025,2.205,4.154,4.891,.043,.014);for(let[o,[a,c]]of s.entries()){let l=r+a/2;Uh(i,l,3.283,2.268,a,4.288,.184,!1,c,!1),o===0&&yr(i,r+.413,5.098,2.373,.543,e?"OPTICS":"SOURCE",e?"02    /    PO":"01    /    LPP",0,!0),e===0&&o===0&&(yi(i,l,4.443,2.375,.767,9),at(i,cn,l,2.446,2.374,.863,1.04,.018,.008),at(i,Co,l,2.447,2.382,.831,1.012,.018,.008),tc(i,l,2.45,2.392,.355,.447,.017),Lh(i,l+.243,2.397,2.395)),e===1&&o===1&&(at(i,cn,l,3.986,2.379,1.529,.831,.036,.016),at(i,ae,l,3.986,2.403,1.474,.774,.055,.026),at(i,t,l,3.986,2.432,1.391,.685,.016,.007),at(i,Ft,l,3.627,2.436,1.399,.017,.009)),r+=a}at(i,cn,n,.872,2.27,4.137,.517,.185,.026);for(let o of[-1,1]){let a=n+o*1.027;at(i,$e,a,.87,2.364,2.034,.476,.041,.013),(e===0||o>0)&&yi(i,a,.866,2.389,1.686,6);for(let c of[-1,1])Ie(i,Ft,a+c*.933,.868,2.386,.018,.012,8)}at(i,ae,n,.587,2.25,4.052,.072,.132,.019),at(i,Co,n,5.88,2.233,4.134,.875,.275,.028),at(i,Po,n,5.527,2.375,4.129,.076,.019),at(i,$t,n,5.437,2.335,4.115,.03,.037)}yr(i,-5.131,5.939,2.376,1.724,"LithoLab","EUV    /    0.33 NA",0,!0);for(let e of[-1,1])for(let n=0;n<3;n++){let s=-.02+1.48*(n-1);at(i,Ft,e*6.245,3.425,s,.121,5.918,1.468,.013),at(i,$e,e*6.296,3.454,s,.078,5.847,1.449,.018);let r=ii(i,e*6.334,3.451,s);r.rotation.y=e*Vs,n!==1&&yi(r,0,-2.179,.006,1.09,13),n!==2&&yi(r,0,2.158,.006,1.09,6),Lh(r,(n%2===0?1:-1)*.553,-.271,.007),at(r,cn,0,1.659,.004,1.442,.017,.011);for(let o of[-1,1])Ie(r,te,o*.619,2.784,.007,.024,.019,8)}at(i,Co,4.116,5.883,2.16,4.14,.835,.225,.027),at(i,Po,4.116,5.527,2.281,4.123,.076,.019),at(i,$e,4.465,5.471,1.662,3.451,.151,.876,.019),at(i,cn,4.463,5.399,1.718,3.428,.045,.776,.017),at(i,Co,2.422,3.016,2.237,.652,4.884,.177,.033),at(i,$e,2.723,4.123,1.706,.055,2.591,.931,.016),at(i,Ft,3.588,4.119,1.298,1.698,2.564,.128,.023),at(i,$e,3.587,4.118,1.362,1.658,2.523,.057,.021),at(i,Ft,3.592,4.055,1.394,1.397,2.096,.049,.02),at(i,t,3.592,4.055,1.421,1.303,2.002,.019,.009),at(i,cn,3.591,5.258,1.386,1.611,.133,.028,.011),at(i,cn,4.474,4.117,1.304,.085,2.572,.077,.016),at(i,$e,6.066,3.021,1.819,.211,4.853,.949,.037),at(i,$e,5.991,4.111,1.366,.094,2.551,.099,.021)}function G0(i){let t={};for(let c of["laser","source","illum","mask","projection","stage","handler","services","frame","shell"]){let l=ii(i);l.name=c,t[c]=l}let e=ev();Ky(t.frame),Qy(t.services),sv(t.handler,e),iv(t.stage,e),cv(t.shell);let n=T0(t,ti),s=B0(t,ti),r=n.points.concat(s.points.slice(1)),o=n.names.concat(s.names.slice(1)),a=0;i.traverse(c=>{c.isMesh&&a++});for(let c of Object.values(t))if(c!==t.projection)if([t.handler,t.stage,t.services].includes(c))for(let l of[...c.children])uo(l);else uo(c);return Oa(),s.projectionRig.attachWafer(t.stage.getObjectByName("exposure-wafer")),{parts:t,points:r,names:o,components:a,projectionRig:s.projectionRig,cutLaser:n.cutaway}}var Lf=i=>new B(...i),lv=new B(0,1,0),hv=new B(0,-1,0),uv=new Ln(1,0,0,0);function H0(i,t){let e=t.clone().normalize();e.y<-.5?i.setFromUnitVectors(hv,e).multiply(uv):i.setFromUnitVectors(lv,e)}var ns=(i,t,e)=>ue.clamp((i-t)/(e-t),0,1),fv=()=>Fa(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,1],[.074,1],[.18,.78],[.29,.37],[.62,.11],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)}),dv={plasma:.19,emit:.34,reflect:.56,focus:.86};function W0(i,t){let e=On(i),n=t.map(Lf),s=fv(),r=16741927,o=8793087;function a(P,O,E,z=3){let X=new Rs({map:s,transparent:!0,depthWrite:!1,color:O,depthTest:!0,opacity:.9}),V=new $s(X);return V.position.copy(P),V.scale.setScalar(E),V.renderOrder=z,e.add(V),V}function c(P,O,E,z,X=1,V=null){let k=O.clone().sub(P),Z=k.length(),J=On(e);H0(J.quaternion,k);function F(it,ut,W,q,H,N=!0){let I=new fe({color:W,opacity:q,transparent:!0,depthWrite:!1,depthTest:N}),G=Qn(J,I,0,.5,0,new fn(ut,it,1,10,1,!0));G.renderOrder=H}V&&F(V[0],V[1],8743679,.14,2,!0),z>.009&&F(z*2.48,z*2.48,E,.24,2,!0),F(z,z,E,X,4),z>.009&&F(z*.37,z*.37,16775163,.95,5),J.position.copy(P);function Y(it){J.visible=it>0,J.scale.y=Z*ue.clamp(it,0,1)}Y(0);function rt(){k.subVectors(O,P),Z=k.length(),J.position.copy(P),H0(J.quaternion,k)}return{a:P,b:O,get length(){return Z},set:Y,align:rt,object:J}}let l=[],h=[];for(let P=0;P<n.length-1;P++){if(P===5||P===6)continue;let O=P<5?l:h,E=c(n[P],n[P+1],P<5?r:o,P<5?.021:P<11?.022:.0195,.99);E.i=P,E.dot=a(E.a,16777215,.29,7),E.glint=a(E.b,P<5?r:o,.23),O.push(E)}let u=n[5],f=n[7],d=[];function m(P,O){let E=c(u,P,9652991,O,.83),z=c(P,f,7741929,O,.77),X=a(u,15254783,.116,6),V=a(P,12090367,.118,6);d.push({out:E,back:z,tip:X,glint:V})}m(n[6],.014);for(let P=0;P<14;P++)m(Lf(wf(.948,2*Math.PI*(P+.38)/14)),.0105);for(let P=0;P<7;P++)m(Lf(wf(.56,2*Math.PI*(P+.12)/7)),.008);let x=d[0].out.length+d[0].back.length,g=Math.min(...d.map(P=>P.out.length)),p=a(u,16737572,1.18,8),b=a(u,16775899,.54,9),v=a(f,10499839,.95,10),_=a(f,16774655,.34,11),w=Qn(e,new We({metalness:.73,roughness:.17,color:14149628}),u.x,3.56,0,new Ge(.065,26,18));for(let[P,O]of[[p,"plasma"],[b,"core"],[v,"IF glow"],[_,"IF peak"],[w,"Sn"]])P.name=O;let S=0,T=17;function C(P){if(!P||P.length!==8)throw Error("光路应含物面、六镜和晶圆");for(let O=0;O<8;O++)n[O+11].fromArray(P[O]);for(let O of h)O.align(),O.glint.position.copy(O.b)}function y(P,O,E=0){P.set(O),P.dot.visible=O>0&&O<1,P.glint.visible=O>=1,P.dot.visible&&P.dot.position.lerpVectors(P.a,P.b,O),P.glint.visible&&P.glint.scale.setScalar(.23+.053*E)}function M(P,O=0,E=17){e.visible=P,S=O,T=E,P&&A(0,0)}function A(P,O){if(!e.visible)return;let E=S===0&&T===17,z=S===5,X=O??P%9/9,V=E?Math.min(X/.63,1):T===4?X*.26:X,{plasma:k,emit:Z,reflect:J,focus:F}=dv,Y=S<=5&&T>=4,rt=V<Z?0:V<J?g*ns(V,Z,J):g+(x-g)*ns(V,J,F),it=z?1:ns(V,k,k+.022),ut=Math.exp(-((V-.234)**2)/.002);p.visible=b.visible=Y&&it>0,p.scale.setScalar((.82+.38*ut)*it),b.scale.setScalar((.38+.18*ut)*it),p.material.opacity=b.material.opacity=it*(1-.6*ns(V,Z,F)),w.visible=Y&&!z&&V<k+.008,w.position.y=ue.lerp(3.53,u.y,ns(V,0,.12));let W=1+1.07*ns(V,.12,k);w.scale.set(1/(W*W),W,W);for(let N of l){let I=N.i>=S&&N.i<=T,G=0;if(I&&V<.316){let j=5-S,D=V<.144?ns(V,.033,.12):ns(V,.144,k);G=ue.clamp(D*j-(N.i-S),0,1)}I&&(E||T===4||S===4)&&V>=k&&(G=1),y(N,G),N.i===4&&(N.glint.visible=!1)}let q=S<=5&&T>=6&&V>Z;for(let{out:N,back:I,tip:G,glint:j}of d){let D=q?rt:0;N.set(D/N.length),I.set((D-N.length)/I.length),j.visible=q&&D>=N.length,G.visible=q&&V<F,G.visible&&(D<N.length?G.position.lerpVectors(N.a,N.b,D/N.length):G.position.lerpVectors(I.a,I.b,(D-N.length)/I.length))}v.visible=_.visible=q&&V>=F;let H=Math.exp(-((V-.893)**2)/.00145);v.scale.setScalar(.78+.38*H),_.scale.setScalar(.28+.11*H);for(let N of h){let I=E?ns(X,F*.63,.982)*h.length-(N.i-7):N.i>=S&&N.i<=T?ns(X,.02,.92)*(T-S+1)-(N.i-S):0;y(N,ue.clamp(I,0,1),Math.cos(P*3+N.i)),I>=1&&X<.99&&(N.dot.visible=!0,N.dot.position.lerpVectors(N.a,N.b,(P*1.14+N.i*.07)%1))}}return{show:M,update:A,all:e,fan:d,register:C,marks:n,column:h,drive:l}}var xs=(...i)=>new B(...i),vr=i=>xs(...es(i));function Uf(i){let t=new Set,e=new Set,n=new Set;i.traverse(s=>{s.geometry&&t.add(s.geometry);for(let r of Array.isArray(s.material)?s.material:[s.material])r&&(e.add(r),r.map&&n.add(r.map))}),i.clear();for(let s of[...t,...e,...n])s.dispose()}function _s(i,t,e,n=1,s=!1,r=!1){let o=[];for(let u of t)for(let f=0;f+1<u.length;f++)o.push(u[f],u[f+1]);if(!o.length)return;let a=new ne().setFromPoints(o),c={color:e,transparent:!0,opacity:n,depthTest:!r,depthWrite:!1},l=s?new Sa({...c,dashSize:.04,gapSize:.023}):new _n(c),h=new Nn(a,l);return s&&h.computeLineDistances(),h.renderOrder=r?9:4,i.add(h),h}function gs(i,t,e,n,s=10,r=!0){let o=new fe({color:n,transparent:!0,depthTest:!r,depthWrite:!1}),a=new oe(new Ge(e,16,10),o);return a.position.copy(t),a.renderOrder=s,i.add(a),a}function pv(i,t,e){let{mi:n,spec:s}=e,r=t.cells[n],o=r.blank,{values:a,unit:c,index:l}=s,h=x=>x.applyMatrix4(r.node.matrix),u=x=>h(o.vertex(x)),f=[],d=o.bounds.getSize(xs()),m=Math.max(d.x,d.y)*Vt;if(e.sensors){let x=e.sensors.filter(g=>g.side==="back"===e.backside);for(let[g,p]of x.entries()){let b=h(xs(...p.xyz_mm)),v=p.j===e.virtualProbe,_=p.measurement?.alert?13582634:v?1464782:555909;gs(i,b,m*(v?.015:.011),16777215,10),gs(i,b,m*(v?.01:.007),_,11),f.push({pos:b,txt:p.id.split(".")[1]+"  "+Nf(p.dT_K,3)+" K",act:"placeSensor:"+p.j,slot:g<x.length/2?"top":"bottom",active:v,signal:p.measurement?.alert?"bad":v?"blue":"ok",meter:!0})}return f}if(e.poseExperiment){let[x,g]=[s.g.y_mm[0],s.g.y_mm.at(-1)],p=d.x*.52,b=h(xs()),v=h(xs(0,Math.min(x,0)-10,0)),_=h(xs(0,Math.max(g,0)+12,0)),w=C=>vr(Oh(e.physicalPoses[n],[C,0,0])),S=h(xs(-p,0,0)),T=h(xs(p,0,0));_s(i,[[v,_],[w(-p),w(p)]],1324370,.93,!0,!0),_s(i,[[S,T]],13397009,1,!1,!0),gs(i,b,m*.011,1522023,11),gs(i,T,m*.008,16089635,12)}if(l>=0){let x=u(l),g=h(xs(...o.g.xyz_mm[l]));gs(i,x,m*.0135,16777215,11),gs(i,x,m*.0083,1198268,12),e.ghost&&e.gain>1&&(_s(i,[[g,x]],931691,.86,!1,!0),gs(i,g,m*.0045,931691)),f.push({pos:x,act:"probe",slot:"top",active:!0,txt:(e.pick>=0?"测点":s.ref?"差值极值":s.layer==="shape"?"|uₙ| 最大处":s.layer==="temp"?"最高温升":"峰值吸收热流")+"  "+Ff(a[l],s.layer==="flux"?1:3)+" "+c})}if(e.alt>=0&&e.alt!==l){let x=u(e.alt);gs(i,x,m*.009,497032),f.push({pos:x,txt:s.layer==="temp"?"位移极值点":"最高温升点",act:"otherNode",slot:"bottom"})}if(e.localLight&&e.pack&&e.gain===1&&e.angleGain===1){e.spot&&gv(i,e.spot,e.fi);let x=e.pack.fan.filter(g=>g.admitted).map(g=>{let p=g.points.slice(n,n+3).map(vr);for(let b of[0,2])p[b].lerp(p[1],1-Math.min(.95,m*.76/p[b].distanceTo(p[1])));return p});_s(i,x.slice(1),6827228,.67),x.length&&(_s(i,[x[0]],4919501,.98),gs(i,x[0][1],m*.009,9252607,6,!1))}return f}function mv(i,t,e){let{pack:n}=e,s=n?.ray,r=t.cells.map((a,c)=>({pos:s?vr(s.points[c+1]):a.blank.center.clone().applyMatrix4(a.node.matrix),txt:"M"+(c+1),act:"mirror:"+c,slot:"optic",active:c===e.mi}));if(!n||!e.beam)return r;let o=n.fan.slice(1).filter(a=>a.admitted).map(a=>a.points.map(vr));if(_s(i,o,5777102,.6),e.showDelta&&n.zoom>1){let a=n.baseline.points.map((c,l)=>vr(c.map((h,u)=>h+n.delta.shifts_nm[l][u]*n.zoom*1e-6)));_s(i,[a],12739859,.97,!0),_s(i,a.map((c,l)=>[vr(s.points[l]),c]),12739859,.81)}if(e.showStop){let a=zh.polygon.map(([c,l])=>vr(Oh(zh,[c,l,0])));_s(i,[[...a,a[0]]],233864,.95)}return r}function X0(i,t,e){return Uf(i),i.userData.annotation=!0,e.kind==="surface"?pv(i,t,e):e.kind==="rays"?mv(i,t,e):[]}function gv(i,t,e){let n=new ne,s=t.count;if(!s)return;let r=new Float32Array(s*3),o=new Float32Array(s),a=new Float32Array(s),c=Math.max(...t.incident_W_per_W)||1;for(let u=0;u<s;u++)r.set(es(t.world_mm.subarray(u*3,u*3+3)),u*3),o[u]=Math.pow(t.incident_W_per_W[u]/c,.28),a[u]=+(t.fieldIndex[u]===e);n.setAttribute("position",new pe(r,3)),n.setAttribute("weight",new pe(o,1)),n.setAttribute("picked",new pe(a,1));let l=new Ke({depthTest:!0,depthWrite:!1,transparent:!0,uniforms:{dpi:{value:Math.min(2,devicePixelRatio||1)}},vertexShader:`attribute float weight,picked;
  uniform float dpi;
  varying float pick,power;
  void main(){
   pick=picked; power=weight;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   gl_Position.z-=0.0000024*gl_Position.w;
   gl_PointSize=dpi*(1.6+weight*5.6+picked*.9);
  }`,fragmentShader:`varying float pick,power;
  void main(){
    float r=length(gl_PointCoord-.5);
    if(r>.5)discard;
    vec3 shade=mix(vec3(.68,.87,1.),vec3(.32,.07,.76),pick);
    float a=mix(.40,.88,pick)*(.70+power*.3)*(1.-smoothstep(.39,.5,r));
    gl_FragColor=vec4(mix(shade,vec3(1.),smoothstep(.27,.47,r)),a);
  }`}),h=new Qs(n,l);h.name=t.id+" · 带权入射落点",h.renderOrder=7,i.add(h)}function q0(i,t){let e=new Map,n=(h,u)=>{let f=new Map;e.set(h,{g:u,weight:u.visible?1:0,goal:1,variant:f,original:new Map})};for(let[h,u]of Object.entries(i))h!=="projection"&&n(h,u);for(let[h,u]of t.cells.entries())n("cell"+h,u.node),n("legs"+h,u.links);n("cage",t.cage);let s=!1;function r(h){for(let[u,f]of h.original)u.material=f;h.original.clear()}function o(h,u){let{g:f,variant:d,original:m}=h;if(h.weight=u,u===0||u===1){r(h),f.visible=u>0;return}f.visible=!0,m.size||f.traverse(x=>{if(!x.isMesh||Array.isArray(x.material)||x.userData.dynamic)return;let g=x.material;if(!d.has(g)){let p=g.clone();p.transparent=!0,p.depthWrite=!1,p.side=Yn,d.set(g,p)}m.set(x,g),x.material=d.get(g)});for(let[x,g]of d)g.opacity=x.opacity*u}function a(h,u){let f=h.kind==="machine"&&!h.part&&!h.lesson?.ids,d=h.kind==="surface",m=h.kind==="rays",x=h.kind==="imaging",g=f?Object.keys(i).filter(v=>v!=="shell"||h.shell):d?["projection"]:m?["projection","stage","mask"]:x?["stage","projection"]:h.lesson?.ids||[h.part],p=new Set(g),b=p.has("projection");for(let[v,_]of e){let w=/^(cell|legs)(\d)$/.exec(v),S=w?b&&(!d||h.mi===+w[2])&&!(m&&h.open&&w[1]==="legs")&&(!x||+w[2]==4||+w[2]==5):v==="cage"?b&&!d&&!x&&!(m&&h.open):p.has(v);_.goal=Number(S),u?o(_,_.goal):_.weight!==_.goal&&(s=!0)}}function c(h){if(!s)return!1;s=!1;for(let u of e.values())if(u.weight!==u.goal){let f=u.weight+(u.goal?1:-1)*h*(u.goal?2.5:3.8);o(u,ue.clamp(f,0,1)),u.weight!==u.goal&&(s=!0)}return!0}function l(){for(let h of e.values()){r(h);for(let u of h.variant.values())u.dispose()}}return{apply:a,tick:c,dispose:l}}var on=(...i)=>new B(...i),Mr=matchMedia("(prefers-reduced-motion: reduce)").matches,xv={laser:"驱动激光器",source:"EUV 光源",illum:"照明系统",mask:"掩模台",projection:"投影物镜",stage:"晶圆工作台",handler:"传片系统",services:"真空与温控",shell:"外部机罩",frame:"隔振底座"},Nh=Object.fromEntries(No.map(i=>[i.id,i]));function xS({act:i,onLoss:t,onLight:e,onLesson:n}){let s=mn("visual"),r=mn("stage"),o=mn("markers"),a=mn("leaders"),c=new Hi,l=new Ci(-9,9,5,-5,.05,140),h=matchMedia("(max-width:950px)").matches||navigator.deviceMemory&&navigator.deviceMemory<=4,u=new uh({alpha:!0,antialias:!0,powerPreference:"low-power",stencil:!1}),f=u.domElement;f.setAttribute("aria-label","三维模型，拖动旋转，双指或滚轮缩放"),f.setAttribute("tabindex","0"),s.append(f);let d=!1,m=!0,x=!0,g=!0;f.addEventListener("webglcontextlost",dt=>{dt.preventDefault(),d||(m=!1,t("图形上下文已暂停，切换至轻量视图"))}),u.shadowMap.enabled=!h,u.shadowMap.type=pl,u.shadowMap.autoUpdate=!1;let p=new Ns(u),b=new Ph,v=p.fromScene(b,.03);c.environment=v.texture,c.environmentIntensity=.72,p.dispose(),b.dispose();let _=new Yi(16775663,1.46);_.position.set(4,13,7),_.castShadow=!h,_.shadow.mapSize.set(1536,1536),Object.assign(_.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.35,far:40}),_.shadow.camera.updateProjectionMatrix(),_.shadow.bias=-19e-5,_.shadow.normalBias=.013;let w=new or(15397631,9149875,.42),S=new Yi(12244479,1.13);S.position.set(-5,6,-6),c.add(_,w,S);let T=Qn(c,new Ma({color:4744578,opacity:.19}),0,-.016,0,new Te(72,72));T.rotation.x=-Math.PI/2,T.receiveShadow=!0;let C=On(c);Ah(C);let y=new yo(l,f);y.rotateSpeed=.68,y.enableDamping=!Mr,y.dampingFactor=.11,y.zoomSpeed=.87,y.minZoom=.51,y.maxZoom=9,y.minPolarAngle=.06,y.maxPolarAngle=Math.PI-.04,y.autoRotateSpeed=.95;let M=null,A=0,P=0,O="",E=null,z=!0;y.addEventListener("change",()=>{x=g=!0}),y.addEventListener("start",()=>{M=null,y.autoRotate&&i("spin")});let X=On(c),V=On(c);X.name="LithoLab · G3",V.name="测量标注";let k=G0(X),Z=k.parts,J=W0(c,k.points),F=k.projectionRig,Y=q0(Z,F),rt=new Ea,it=p0(c,l,u),ut=null,W=!1,q=[],H=0,N=0,I=!1,G=0,j=!1,D,et,Q,$="",K=null,gt=null,ft=()=>E?.lesson?.camera||E?.part&&Nh[E.part];function bt(){if(!E||!A||!P)return;let dt=A<=530,vt=P<390,Rt=E.kind==="machine",Ct=P<324&&A>545&&Rt,Zt=A>1430&&P>980,jt=E.exportShot?4:Ct?8:P<280?26:Zt?158:vt?Rt?49:E.kind==="surface"?74:54:dt?72:83,le=E.exportShot?4:Ct?9:P<280?31:mn("stepCue").hidden?Zt?174:vt?Rt?61:E.kind==="surface"?92:89:Rt?90:120:vt?92:122,_e=dt?9:25,Me=Math.max(80,A-_e*2),we=Math.max(90,P-jt-le),Se=(jt-le)/2,Ut;if(Rt&&!ft()){let ie=!Ct&&E.pin?vt?32:56:0;Ut=Math.min(Me/(14+H*6.4),Math.max(100,we-ie)/(8.15+5.24*H))*.984,E.pin||(Ut*=.99)}else if(Rt){let ie=ft(),me=St?.points&&E.pin?dt?38:49:0;Ut=Math.min(Me/(ie.width||ie.size*1.2),Math.max(92,we-me)/ie.size)*.987}else if(E.kind==="surface"){let[ie,me]=K||[1,1],Oe=Math.max(100,we-(vt?19:dt?12:26));Ut=Math.min(Me/(ie*1.18),Oe/(me*1.2))*.987}else E.kind==="imaging"?Ut=Math.min(Me/2.3,we/2.63):Ut=Math.min(Math.max(120,Me-32)/3.85,we/5.39)*.98;Q={top:jt,bottom:le,left:_e,scale:Ut},Object.assign(l,{left:-A/2/Ut,right:A/2/Ut,top:(P/2+Se)/Ut,bottom:(-P/2+Se)/Ut}),l.updateProjectionMatrix(),x=g=!0}function mt(){A=s.clientWidth,P=s.clientHeight,!(!A||!P)&&(u.setPixelRatio(Math.min(devicePixelRatio||1,h?1.8:2,Math.sqrt((h?135e4:36e5)/(A*P)))),u.setSize(A,P,!1),bt(),it.layout(),W&&ut.size())}function lt(dt=!1,vt=Q?.scale){let Rt=et.clone(),Ct=D.clone().normalize().multiplyScalar(24).add(Rt);if(M=null,dt||Mr||z)l.position.copy(Ct),y.target.copy(Rt),l.zoom=1,l.updateProjectionMatrix(),y.update();else{let Zt=Wn((vt||Q.scale)*l.zoom/Q.scale,.035,24);M={t:performance.now(),pos:l.position.clone(),from:y.target.clone(),z:Zt,to:Rt,dest:Ct},l.zoom=Zt,l.updateProjectionMatrix()}x=g=!0}function L(dt){let vt=q.map(Ct=>Ct.act+"-"+Ct.slot).join("|"),Rt=dt.map(Ct=>Ct.act+"-"+Ct.slot).join("|");if(vt!==Rt||o.children.length!==dt.length){o.replaceChildren(),a.innerHTML=dt.map(()=>'<g><path/><circle class="halo" r="8"/><circle class="dot" r="4"/></g>').join("");for(let Ct of dt){let Zt=document.createElement("button");Zt.dataset.action=Ct.act,o.append(Zt)}}q=dt.map((Ct,Zt)=>{let jt=o.children[Zt],le=a.children[Zt],_e=Ct.txt;return jt.textContent!==_e&&(jt.textContent=_e),jt.classList.toggle("active",!!Ct.active),jt.classList.toggle("reading",!!Ct.meter),jt.dataset.signal=Ct.signal||"",{...Ct,el:jt,lines:le,w:jt.offsetWidth,h:jt.offsetHeight}}),g=!0}function R(){if(!E.pin||E.exportShot)return[];if(St?.points){let vt=St.points,Rt=A<=490||P<374,Ct=vt.slice().sort((jt,le)=>le.pos[1]-jt.pos[1]),Zt=Rt&&Ct.length>4?[...Ct.slice(0,2),...Ct.slice(-2)]:Ct;return Zt.map((jt,le)=>({pos:on(...jt.pos),txt:jt.name,slot:le<Zt.length/2?"top":"bottom",act:E.lesson?.source?"sourceHelp":"lessonInfo"}))}if(E.lesson?.labels)return E.lesson.labels.map((vt,Rt)=>({pos:vt>=11?J.marks[vt].clone():on(...k.points[vt]),txt:k.names[vt],slot:Rt<E.lesson.labels.length/2?"top":"bottom",act:vt>=12&&vt<=17?"mirror:"+(vt-12):"lessonInfo"}));if(E.part==="projection")return F.cells.map((vt,Rt)=>({pos:J.marks[Rt+12].clone(),slot:"optic",act:"mirror:"+Rt,txt:"M"+(Rt+1),active:E.mi===Rt}));if(E.part)return[];if(E.meters){let vt=A<530||P<400?[0,1,3,4]:[0,1,2,3,4,5];return vt.map((Rt,Ct)=>{let Zt=E.meters[Rt];return{pos:on(...Zt.idx!=null?k.points[Zt.idx]:Nh[Zt.id].pin),object:Z[Zt.id],txt:Zt.label+" "+Zt.value,slot:Ct<vt.length/2?"top":"bottom",act:Zt.act,signal:Zt.signal||"blue",meter:!0}})}let dt=E.shell?["shell","handler"]:A<=475||P<370?["source","mask","stage","projection"]:["source","illum","mask","stage","projection","handler"];return dt.map((vt,Rt)=>({pos:on(...Nh[vt].pin),object:Z[vt],txt:xv[vt],slot:Rt<dt.length/2?"top":"bottom",act:"part:"+vt}))}let nt=on();function ht(){if(!q.length||!A)return;let dt=P<390,vt=A<510,Rt={top:[],bottom:[],l:[],r:[]},Ct=P<324&&A>545&&E.kind==="machine",Zt=mn("stageTitle"),jt=mn("toolbar"),le=Math.max(Zt.offsetHeight+Zt.offsetTop+7,dt?E.kind==="machine"?43:56:vt?61:84),_e=mn("stepCue"),Me=P<280,we=Math.min(_e.hidden?P:_e.offsetTop-6,jt.offsetTop>40?jt.offsetTop-9:P,P-(Me?43:dt?E.kind==="rays"?84:60:vt?72:82));for(let Ut of q){nt.copy(Ut.pos),Ut.object&&nt.add(Ut.object.position),nt.project(l),Ut.x=(nt.x+1)*A*.5,Ut.y=(1-nt.y)*P*.5;let ie=Ut.x>=1&&Ut.x<=A-1&&Ut.y>0&&Ut.y<P;Ut.el.style.visibility=ie?"":"hidden",Ut.lines.style.display=ie?"":"none",ie&&(Ut.slot==="optic"?Rt[Ut.x<A/2?"l":"r"].push(Ut):Rt[E.kind==="surface"&&!E.sensors&&(vt||dt)?"top":Ut.slot].push(Ut))}if(E.sensors){let Ut=[...Rt.top,...Rt.bottom].sort((ie,me)=>ie.y-me.y);Rt.top=[],Rt.bottom=[],Ut.forEach((ie,me)=>{ie.slot=me<Ut.length/2?"top":"bottom",Rt[ie.slot].push(ie)})}function Se(Ut,ie,me,Oe=!1){(!Ut.w||!Ut.h)&&(Ut.w=Ut.el.offsetWidth,Ut.h=Ut.el.offsetHeight);let Be=Ut.slot==="top"||E.kind==="surface"&&!E.sensors&&(vt||dt),pn=Wn(me,3,P-Ut.h-2),Sn=Wn(ie,6,A-Ut.w-6);Ut.el.style.transform="translate3d("+Math.round(Sn)+"px,"+Math.round(pn)+"px,0)";let si=Oe?Sn+Ut.w/2:Ut.x>Sn+Ut.w/2?Sn+Ut.w:Sn,Mi=Oe?pn+(Be?Ut.h:0):pn+Ut.h/2,br=Oe?si:si+Math.sign(Ut.x-si)*Math.min(29,Math.abs(Ut.x-si)*.45),Do=Oe?Mi+Math.sign(Ut.y-Mi)*Math.min(22,Math.abs(Ut.y-Mi)*.52):Mi,[U,...st]=Ut.lines.children;U.setAttribute("d",`M${Ut.x.toFixed(1)} ${Ut.y.toFixed(1)} L${br} ${Do} ${si} ${Mi}`);for(let pt of st)pt.setAttribute("cx",Ut.x),pt.setAttribute("cy",Ut.y)}if(Ct){let Ut=[...Rt.top,...Rt.bottom].sort((me,Oe)=>me.x-Oe.x),ie=Math.ceil(Ut.length/2);for(let[me,Oe]of Ut.entries()){let Be=me>=ie;Se(Oe,Be?A-Oe.w-20:18,(Be?37:Math.max(38,le))+me%ie*Math.min(37,(P-142)/ie))}return}for(let[Ut,ie]of Object.entries(Rt))if(Ut==="top"||Ut==="bottom"){ie.sort((pn,Sn)=>pn.x-Sn.x);let me=Ut==="top",Oe=me?le:we,Be=A-(me&&St?.detail?Math.min(175,A*.2):me&&!vt?Math.max(42,A*.073):0);ie.forEach((pn,Sn)=>{let si=E.kind==="surface"&&ie.length===1?Wn(pn.x,Be*.28,Be*.72):Be*(Sn+.5)/ie.length+(me?6:0),Mi=E.kind==="surface"&&E.showLegend&&!mn("legend").hidden&&!me?Math.max(32,Oe-mn("legend").offsetTop+9):0;Se(pn,si-pn.w/2,me?Oe:Oe-pn.h-Mi,!0)})}else{ie.sort((Be,pn)=>Be.y-pn.y);let me=Math.max(22,Math.min(36,(we-le)/Math.max(ie.length,1))),Oe=le-me;ie.forEach((Be,pn)=>{let Sn=Wn(Be.y-Be.h/2,Oe+me,we-me*(ie.length-pn)),si=Ut==="r",Mi=si&&!vt&&Sn<(dt?115:181)?47:0,br=Wn(Q.scale*1.74,A*.22,A*.4),Do=si?A*.5+br:A*.5-br-Be.w;Se(Be,Wn(Do,8,A-Be.w-12-Mi),Sn),Oe=Sn})}}function _t(dt){H=dt;for(let vt of No)Z[vt.id].position.fromArray(vt.shift).multiplyScalar(dt);bt(),u.shadowMap.needsUpdate=!0}let ct=9,Ot=!1,St=null;function zt(){G=Mr?ct:0,j=Mr,Ot=!1,x=!0,I&&J.update(0,j?1:0),e(j)}function Lt(dt){G=Wn(dt,0,1)*ct,j=G===ct,Ot=!0,I&&J.update(G,G/ct),St&&St.seek(G/ct),e(j),x=!0,n?.(G/ct,!1)}function Tt(){j?(zt(),St?.seek(0)):Ot=!Ot,x=!0}function Dt(dt,vt){let{node:Rt,blank:Ct}=dt,Zt=Ct.center.clone();D=(vt.backside?on(.44,-.33,1):vt.poseExperiment?on(.73,-.44,-1):on(.19,-.29,-1)).normalize().applyQuaternion(Rt.quaternion),et=Zt.clone().applyMatrix4(Rt.matrix);let le=on().crossVectors(l.up,D).normalize(),_e=on().crossVectors(D,le).normalize(),Me=0,we=0,Se=Ct.base;for(let ie=0;ie<Se.length;ie+=3){let me=on(Se[ie],Se[ie+1],Se[ie+2]).sub(Zt).applyQuaternion(Rt.quaternion);Me=Math.max(Me,Math.abs(me.dot(le))),we=Math.max(we,Math.abs(me.dot(_e)))}let Ut=Math.max(Me,we);K=[2*Vt*(Math.max(Me,Ut*.47)+13),2*Vt*(Math.max(we,Ut*.47)+13)],vt.backside&&(K=K.map(ie=>ie*1.13))}function Yt(){let dt=E.frame||null,vt=E.mi,Rt=E.kind==="surface",Ct=Rt&&E.spec?.m,Zt=[dt,!!E.backside,Rt?vt:-1,Ct,E.gain,E.angleGain,E.mesh,E.ghost,E.tints,E.spec?.ref,E.spec?.layer];if(!gt||Zt.some((_e,Me)=>_e!==gt[Me])){let _e=F.cells.map((Me,we)=>Rt&&vt===we?{spec:E.spec,wireframe:E.mesh&&!E.backside,reference:E.ghost&&!E.backside,amplify:E.gain||1}:E.tints&&dt?{spec:{values:dt.mirrors[we].dT_K,layerColor:"temp",span:E.span}}:{});F.update(dt,{surfaces:_e,tiltScale:Rt&&E.poseExperiment?E.angleGain:1}),gt=Zt,u.shadowMap.needsUpdate=!0}E.physicalPoses=ec(dt);let jt=E.pack?.ray||(dt?nc(dt,1):null);J.register(jt?jt.points.map(es):Ef);let le=X0(V,F,E);return V.visible=E.kind==="surface"&&(!E.backside||!!E.sensors)||E.kind==="rays",V.visible?le:[]}function Wt(dt){let vt=E,Rt=Q?.scale;if(E=dt,m=!0,W)return;let Ct=E.kind==="surface",Zt=E.kind==="machine",jt=E.kind==="rays",le=E.kind==="imaging",_e=[E.kind,E.part||"",Ct?E.mi:"",Ct&&E.backside?"back":"",E.lesson?.id||"",E.poseExperiment?"pose":""].join(":"),Me=_e!==O;O=_e,Me?St=it.configure(E):E.lesson?.source&&St?.camera&&(E.lesson.camera=St.camera);let we=Yt();T.visible=C.visible=!!(Zt&&!E.part&&!E.explode&&!E.lesson?.ids),(Me||vt?.shell!==E.shell||vt?.open!==E.open||vt?.explode!==E.explode)&&(Y.apply(E,!!(z||Mr||E.exportShot)),N=Zt&&E.explode&&!E.part?1:0,(Me||Mr)&&_t(N),u.shadowMap.needsUpdate=!0);let Se=ft();Zt?(et=Se?on(...Se.focus):on(-.15,3.15,.05),D=Se?on(...Se.dir||[.51,.37,1]):on(.455,.348,1),(Me||E.meters||vt?.meters||vt?.pin!==E.pin||vt?.shell!==E.shell||vt?.exportShot!==E.exportShot||E.lesson)&&L(R())):Ct?(Me&&Dt(F.cells[E.mi],E),L(E.pin===!1?[]:we)):le?(et=on(.56,1.389,.015),D=on(.33,.53,1),L([])):(et=on(.33,3.437,0),D=on(.205,.08,1),L(E.pin===!1?[]:we));let Ut=!E.part||["laser","source","illum","projection","mask","stage"].includes(E.part),ie=E.lesson?.range||(le?[17,17]:jt?[11,17]:{source:[4,6],laser:[0,4],projection:[11,17],stage:[17,17],illum:[7,10],mask:[10,11]}[E.part]||[0,17]),me=(le||E.beam)&&Ut&&!E.shell&&!E.explode&&!Ct&&(!E.pack||E.pack.ray.admitted);k.cutLaser(!!me&&ie[0]<5);let Oe=ie.join(":")+":"+(E.lesson?.id||""),Be=Oe!==$;(Be||I!==!!me)&&(ct=E.lesson?.seconds||(jt?6.4:le?1.1:E.part==="source"?7.5:E.part?4.5:9),J.show(!!me,...ie),I=!!me,Be&&($=Oe,(jt||le||!E.part&&vt)&&!E.lesson||E.exportShot?(G=ct,j=!0,Ot=!1,e(!0)):zt())),Be&&E.lesson?.source&&(Ot=!!E.lesson.paused||Mr,G=ct*(St?.start||0),j=G>=ct),(E.exportShot||E.part==="stage"&&!E.lesson)&&(G=ct,j=!0,e(!0)),I&&J.update(G,G/ct),(Me||vt?.exportShot!==E.exportShot||vt?.pin!==E.pin)&&(bt(),(Me||vt?.exportShot!==E.exportShot)&&lt(z||!vt||!!E.exportShot,Rt)),z=!1,x=g=!0,f.dataset.focus=Ct?"M"+(E.mi+1):jt?"projection":le?"stage":E.part||"machine",f.dataset.frame=String(E.i??0),f.dataset.mirrorId=F.cells[E.mi||0].node.uuid}function Pt(dt,vt=!1){if(!m||!E||d||document.hidden&&!vt||r.hidden||!s.clientWidth)return;if(W){ut.draw(dt),ee=dt;return}let Rt=Wn((dt-ee)/1e3,0,.12);if(!vt&&!x&&Rt<1/34)return;if(ee=dt,M){let{from:Zt,pos:jt,z:le,to:_e,dest:Me,t:we}=M,Se=Wn((dt-we)/735,0,1);Se=Se*Se*(3-2*Se),y.target.lerpVectors(Zt,_e,Se),l.position.lerpVectors(jt,Me,Se),l.zoom=le**(1-Se),l.updateProjectionMatrix(),Se>=1&&(M=null),x=g=!0}if(Y.tick(Rt)&&(x=!0,u.shadowMap.needsUpdate=!0),N!==H){let Zt=N-H;_t(Math.abs(Zt)<.002?N:H+Zt*Math.min(1,Rt*8))}y.update(Rt);let Ct=E.lesson?.mediaTime?.();(I||St)&&(!j&&!Ot||x||Ct!=null)&&(Ct!=null?(G=ct*Ct,Ot=!1,j=!1):!Ot&&!j&&(G=Math.min(G+Rt,ct)),G>=ct&&!j&&(j=!0,e(!0)),I&&J.update(G,G/ct),St&&St.seek(G/ct),(E.lesson||E.part==="source")&&n?.(G/ct,!Ot&&!j),x=!0),(x||vt)&&(u.render(c,l),it.draw(),g&&(ht(),g=!1),x=!1)}let ee=performance.now(),tt,wt=null;function It(dt){tt=requestAnimationFrame(It),Pt(dt)}let Gt=new ResizeObserver(()=>{d||(mt(),E?.kind==="machine"?L(R()):q.length&&L(q))});Gt.observe(s),mt();function Et(dt){if(!E||W||St&&!St.grid)return;let vt=f.getBoundingClientRect();if(rt.setFromCamera({x:(dt.clientX-vt.left)/vt.width*2-1,y:1-(dt.clientY-vt.top)/vt.height*2},l),St?.grid){rt.layers.set(1);let le=rt.intersectObject(St.grid,!1)[0];if(rt.layers.set(0),le&&le.instanceId!=null){let _e=E.lesson.source;_e.i=_e.selectedCell=le.instanceId,Lt(_e.i/Math.max(1,_e.cells.length-1))}return}let Rt=[];X.traverseVisible(le=>{le.isMesh&&Rt.push(le)});let Ct=rt.intersectObjects(Rt,!1)[0];if(!Ct)return;let Zt=Ct.object.userData;if(E.kind==="surface"&&Zt.optic===E.mi&&Ct.object===F.cells[E.mi].blank.face){let le=F.cells[E.mi],_e=le.node.worldToLocal(Ct.point.clone()),Me=Array.from(new Set([Ct.face.a,Ct.face.b,Ct.face.c].map(we=>Zt.nodeMap[we]))).sort((we,Se)=>_e.distanceToSquared(le.blank.vertex(we))-_e.distanceToSquared(le.blank.vertex(Se)))[0];i("point:"+Me);return}if(E.kind==="surface")return;let jt=Ct.object;for(;jt&&jt.parent!==X;){if(Number.isInteger(jt.userData.mirror)){i("mirror:"+jt.userData.mirror);return}jt=jt.parent}jt&&jt.name in Nh&&jt.name!==E.part&&i("part:"+jt.name)}f.addEventListener("pointerdown",dt=>{wt=dt.isPrimary?[dt.clientX,dt.clientY,dt.button]:null}),f.addEventListener("pointercancel",()=>wt=null),f.addEventListener("pointerup",dt=>{wt&&wt[2]===0&&dt.isPrimary&&Math.hypot(wt[0]-dt.clientX,wt[1]-dt.clientY)<5&&Et(dt),wt=null}),f.addEventListener("keydown",dt=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(dt.key))return;dt.preventDefault(),dt.stopPropagation(),M=null;let vt=l.position.clone().sub(y.target),Rt=new Ds().setFromVector3(vt);dt.key==="ArrowLeft"||dt.key==="ArrowRight"?Rt.theta+=dt.key==="ArrowLeft"?-.12:.12:Rt.phi=Wn(Rt.phi+(dt.key==="ArrowUp"?-.1:.1),.06,Math.PI-.06),l.position.setFromSpherical(Rt).add(y.target),y.update(),x=!0}),tt=requestAnimationFrame(It);function Mt(dt){dt!==W&&(dt?(Y.apply({kind:"machine",shell:!0},!0),k.cutLaser(!1),_t(0),F.update(E.frame||null),gt=null,ut||(ut=M0(u,X,Z,{exit:()=>i("endCinema")})),y.enabled=!1,ut.show()):(ut.hide(),y.enabled=!0,O="",z=!0,x=g=!0),r.classList.toggle("film",dt),mn("filmBar").hidden=!dt,W=dt,mt())}return{show:Wt,resize:mt,replay:zt,seekLight:Lt,playLight:Tt,film:Mt,filmStep:dt=>ut?.step(dt),fit:()=>lt(),spin(dt){y.autoRotate=dt,x=!0},zoom(dt){M=null,l.zoom=Wn(l.zoom*dt,.51,9),l.updateProjectionMatrix(),x=g=!0},suspend(dt){m=!dt,m&&(x=g=!0)},exportShot(){return x=!0,Pt(performance.now(),!0),f.toDataURL("image/webp",.94)},stats(){return{...u.info.render,...u.info.memory,components:k.components,assembly:X.uuid,parts:F.cells.map(dt=>dt.node.uuid),mirrors:F.cells.length,beam:G/ct}},dispose(){d=!0,cancelAnimationFrame(tt),y.dispose(),Gt.disconnect(),v.dispose(),Y.dispose(),Uf(c),u.dispose(),f.remove(),o.replaceChildren(),a.replaceChildren()}}}export{xS as createScene};
