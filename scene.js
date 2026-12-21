/*!
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var Ws=0,oh=1,Nn=2;var Jd=2;var ji=100,pf=101,ff=102;var mf=200,gf=201,vf=202,xf=203,Ol=204,Fl=205,_f=206,yf=207,Mf=208,bf=209,Sf=210,wf=211,Tf=212,Af=213,Ef=214,Rf=0,Cf=1,Pf=2,If=3,Lf=4,Nf=5,Uf=6,Df=7;var Uu="attached",Of="detached",$d=300,Pr=301,Ir=302,Bl=303,zl=304,mo=306,Bn=1e3,qi=1001,Ss=1002,Kt=1003,lh=1004;var Sr=1005;var At=1006,xs=1007;var Cn=1008,Qd=1008,zn=1009,ep=1010,tp=1011,ws=1012,ch=1013,In=1014,rn=1015,$i=1016,hh=1017,uh=1018,Lr=1020,np=35902,ip=1021,rp=1022,Pn=1023,sp=1024,ap=1025,Ts=1026,Nr=1027,Qi=1028,dh=1029,go=1030,ph=1031;var fh=1033,Oa=33776,Fa=33777,Ba=33778,za=33779,kl=35840,Vl=35841,Hl=35842,Gl=35843,Wl=36196,Xl=37492,jl=37496,ql=37808,Yl=37809,Zl=37810,Kl=37811,Jl=37812,$l=37813,Ql=37814,ec=37815,tc=37816,nc=37817,ic=37818,rc=37819,sc=37820,ac=37821,ka=36492,oc=36494,lc=36495,op=36283,cc=36284,hc=36285,uc=36286;var Ur=2300,Dr=2301,Qo=2302,wr=2400,Tr=2401,Va=2402,Ff=2500,Bf=2501,lp=0,vo=1,Xs=2;var br="",Tt="srgb",kt="srgb-linear",xo="linear",Qe="srgb";var lr=7680;var zf=512,kf=513,Vf=514,Hf=515,Gf=516,Wf=517,Xf=518,jf=519,dc=35044,js=35048;var Du="300 es",Or=2e3,Ha=2001,ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,Er=Math.PI/180,Fr=180/Math.PI;function mn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Bt[255&r]+Bt[r>>8&255]+Bt[r>>16&255]+Bt[r>>24&255]+"-"+Bt[255&e]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[63&t|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[255&n]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function vt(r,e,t){return Math.max(e,Math.min(t,r))}function pc(r,e){return(r%e+e)%e}function _s(r,e,t){return(1-t)*r+t*e}function Rn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ke(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var li={DEG2RAD:Er,RAD2DEG:Fr,generateUUID:mn,clamp:vt,euclideanModulo:pc,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:_s,damp:function(r,e,t,n){return _s(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(pc(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Ou=r);let e=Ou+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Er},radToDeg:function(r){return r*Fr},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Ke,denormalize:Rn},he=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],v=i[0],m=i[3],x=i[6],g=i[1],_=i[4],y=i[7],T=i[2],S=i[5],P=i[8];return s[0]=a*v+o*g+l*T,s[3]=a*m+o*_+l*S,s[6]=a*x+o*y+l*P,s[1]=c*v+h*g+u*T,s[4]=c*m+h*_+u*S,s[7]=c*x+h*y+u*P,s[2]=d*v+p*g+f*T,s[5]=d*m+p*_+f*S,s[8]=d*x+p*y+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(el.makeScale(e,t)),this}rotate(e){return this.premultiply(el.makeRotation(-e)),this}translate(e,t){return this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new Ue;function cp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function As(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function qf(){let r=As("canvas");return r.style.display="block",r}var Fu={};function vs(r){r in Fu||(Fu[r]=!0,console.warn(r))}var He={enabled:!0,workingColorSpace:kt,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Qe&&(r.r=ni(r.r),r.g=ni(r.g),r.b=ni(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Qe&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===br?xo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ni(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Rr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Bu=[.64,.33,.3,.6,.15,.06],zu=[.2126,.7152,.0722],ku=[.3127,.329],Vu=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),cr;He.define({[kt]:{primaries:Bu,whitePoint:ku,transfer:xo,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:zu,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:Bu,whitePoint:ku,transfer:Qe,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:zu,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}});var fc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cr===void 0&&(cr=As("canvas")),cr.width=e.width,cr.height=e.height;let n=cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*ni(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ni(t[n]/255)):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yf=0,Ga=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(tl(i[a].image)):s.push(tl(i[a]))}else s=tl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function tl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zf=0,It=class r extends ii{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=mn(),this.name="",this.source=new Ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Ss:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Ss:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null,It.DEFAULT_MAPPING=$d,It.DEFAULT_ANISOTROPY=1;var Ye=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(p+1)/2,T=(x+1)/2,S=(h+d)/4,P=(u+v)/4,I=(f+m)/4;return _>y&&_>T?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=S/n,s=P/n):y>T?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=S/i,s=I/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=P/s,i=I/s),this.set(n,i,s,t),this}let g=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(m-f)/g,this.y=(u-v)/g,this.z=(d-h)/g,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends ii{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new It(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ga(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==f){let m=1-o,x=l*d+c*p+h*f+u*v,g=x>=0?1:-1,_=1-x*x;if(_>Number.EPSILON){let T=Math.sqrt(_),S=Math.atan2(T,x*g);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T}let y=o*g;if(l=l*m+d*y,c=c*m+p*y,h=h*m+f*y,u=u*m+v*y,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new E,Gu=new xt,$t=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(s,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),ra.subVectors(this.max,os),hr.subVectors(e.a,os),ur.subVectors(e.b,os),dr.subVectors(e.c,os),mi.subVectors(ur,hr),gi.subVectors(dr,ur),zi.subVectors(hr,dr);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-zi.z,zi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,zi.z,0,-zi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-zi.y,zi.x,0];return!!il(t,hr,ur,dr,ra)&&(t=[1,0,0,0,1,0,0,0,1],!!il(t,hr,ur,dr,ra)&&(sa.crossVectors(mi,gi),t=[sa.x,sa.y,sa.z],il(t,hr,ur,dr,ra)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Tn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zn=[new E,new E,new E,new E,new E,new E,new E,new E],Tn=new E,ia=new $t,hr=new E,ur=new E,dr=new E,mi=new E,gi=new E,zi=new E,os=new E,ra=new E,sa=new E,ki=new E;function il(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ki.fromArray(r,s);let o=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kf=new $t,ls=new E,rl=new E,Qt=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ls.subVectors(e,this.center);let t=ls.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(ls,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ls.copy(e.center).add(rl)),this.expandByPoint(ls.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new E,sl=new E,aa=new E,vi=new E,al=new E,oa=new E,ol=new E,zr=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){sl.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(sl);let s=.5*e.distanceTo(t),a=-this.direction.dot(aa),o=vi.dot(this.direction),l=-vi.dot(aa),c=vi.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sl).addScaledVector(aa,d),p}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,i,s){al.subVectors(t,e),oa.subVectors(n,e),ol.crossVectors(al,oa);let a,o=this.direction.dot(ol);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}vi.subVectors(this.origin,e);let l=a*this.direction.dot(oa.crossVectors(vi,oa));if(l<0)return null;let c=a*this.direction.dot(al.cross(vi));if(c<0||l+c>o)return null;let h=-a*vi.dot(ol);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,p,f,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,p,f,v,m)}set(e,t,n,i,s,a,o,l,c,h,u,d,p,f,v,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=f,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/pr.setFromMatrixColumn(e,0).length(),s=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d+v*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jf,e,$f)}lookAt(e,t,n){let i=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),xi.crossVectors(n,tn),xi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),xi.crossVectors(n,tn)),xi.normalize(),la.crossVectors(tn,xi),i[0]=xi.x,i[4]=la.x,i[8]=tn.x,i[1]=xi.y,i[5]=la.y,i[9]=tn.y,i[2]=xi.z,i[6]=la.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],v=n[6],m=n[10],x=n[14],g=n[3],_=n[7],y=n[11],T=n[15],S=i[0],P=i[4],I=i[8],N=i[12],V=i[1],G=i[5],H=i[9],X=i[13],j=i[2],R=i[6],F=i[10],q=i[14],W=i[3],ne=i[7],ce=i[11],D=i[15];return s[0]=a*S+o*V+l*j+c*W,s[4]=a*P+o*G+l*R+c*ne,s[8]=a*I+o*H+l*F+c*ce,s[12]=a*N+o*X+l*q+c*D,s[1]=h*S+u*V+d*j+p*W,s[5]=h*P+u*G+d*R+p*ne,s[9]=h*I+u*H+d*F+p*ce,s[13]=h*N+u*X+d*q+p*D,s[2]=f*S+v*V+m*j+x*W,s[6]=f*P+v*G+m*R+x*ne,s[10]=f*I+v*H+m*F+x*ce,s[14]=f*N+v*X+m*q+x*D,s[3]=g*S+_*V+y*j+T*W,s[7]=g*P+_*G+y*R+T*ne,s[11]=g*I+_*H+y*F+T*ce,s[15]=g*N+_*X+y*q+T*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],x=e[15],g=u*m*c-v*d*c+v*l*p-o*m*p-u*l*x+o*d*x,_=f*d*c-h*m*c-f*l*p+a*m*p+h*l*x-a*d*x,y=h*v*c-f*u*c+f*o*p-a*v*p-h*o*x+a*u*x,T=f*u*l-h*v*l-f*o*d+a*v*d+h*o*m-a*u*m,S=t*g+n*_+i*y+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/S;return e[0]=g*P,e[1]=(v*d*s-u*m*s-v*i*p+n*m*p+u*i*x-n*d*x)*P,e[2]=(o*m*s-v*l*s+v*i*c-n*m*c-o*i*x+n*l*x)*P,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*P,e[4]=_*P,e[5]=(h*m*s-f*d*s+f*i*p-t*m*p-h*i*x+t*d*x)*P,e[6]=(f*l*s-a*m*s-f*i*c+t*m*c+a*i*x-t*l*x)*P,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*p+t*l*p)*P,e[8]=y*P,e[9]=(f*u*s-h*v*s-f*n*p+t*v*p+h*n*x-t*u*x)*P,e[10]=(a*v*s-f*o*s+f*n*c-t*v*c-a*n*x+t*o*x)*P,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*P,e[12]=T*P,e[13]=(h*v*i-f*u*i+f*n*d-t*v*d-h*n*m+t*u*m)*P,e[14]=(f*o*i-a*v*i-f*n*l+t*v*l+a*n*m-t*o*m)*P,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,v=a*h,m=a*u,x=o*u,g=l*c,_=l*h,y=l*u,T=n.x,S=n.y,P=n.z;return i[0]=(1-(v+x))*T,i[1]=(p+y)*T,i[2]=(f-_)*T,i[3]=0,i[4]=(p-y)*S,i[5]=(1-(d+x))*S,i[6]=(m+g)*S,i[7]=0,i[8]=(f+_)*P,i[9]=(m-g)*P,i[10]=(1-(d+v))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=pr.set(i[0],i[1],i[2]).length(),a=pr.set(i[4],i[5],i[6]).length(),o=pr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],An.copy(this);let l=1/s,c=1/a,h=1/o;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=c,An.elements[5]*=c,An.elements[6]*=c,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,t.setFromRotationMatrix(An),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(o===Or)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Ha)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*c,p=(n+i)*h,f,v;if(o===Or)f=(a+s)*u,v=-2*u;else{if(o!==Ha)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new E,An=new be,Jf=new E(0,0,0),$f=new E(1,1,1),xi=new E,la=new E,tn=new E,Wu=new be,Xu=new xt,vn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Qf=0,ju=new E,fr=new xt,Jn=new be,ca=new E,cs=new E,em=new E,tm=new xt,qu=new E(1,0,0),Yu=new E(0,1,0),Zu=new E(0,0,1),Ku={type:"added"},nm={type:"removed"},mr={type:"childadded",child:null},ll={type:"childremoved",child:null},rt=class r extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new E,t=new vn,n=new xt,i=new E(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new Ue}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(qu,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qu,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(cs,ca,this.up):Jn.lookAt(ca,cs,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),fr.setFromRotationMatrix(Jn),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nm),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};rt.DEFAULT_UP=new E(0,1,0),rt.DEFAULT_MATRIX_AUTO_UPDATE=!0,rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new E,$n=new E,cl=new E,Qn=new E,gr=new E,vr=new E,Ju=new E,hl=new E,ul=new E,dl=new E,pl=new Ye,fl=new Ye,ml=new Ye,Mi=class r{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){En.subVectors(i,t),$n.subVectors(n,t),cl.subVectors(e,t);let a=En.dot(En),o=En.dot($n),l=En.dot(cl),c=$n.dot($n),h=$n.dot(cl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qn)!==null&&Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return pl.setScalar(0),fl.setScalar(0),ml.setScalar(0),pl.fromBufferAttribute(e,t),fl.fromBufferAttribute(e,n),ml.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(pl,s.x),a.addScaledVector(fl,s.y),a.addScaledVector(ml,s.z),a}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),$n.subVectors(e,t),En.cross($n).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),.5*En.cross($n).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;gr.subVectors(i,n),vr.subVectors(s,n),hl.subVectors(e,n);let l=gr.dot(hl),c=vr.dot(hl);if(l<=0&&c<=0)return t.copy(n);ul.subVectors(e,i);let h=gr.dot(ul),u=vr.dot(ul);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(gr,a);dl.subVectors(e,s);let p=gr.dot(dl),f=vr.dot(dl);if(f>=0&&p<=f)return t.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(vr,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Ju.subVectors(s,i),o=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(Ju,o);let x=1/(m+v+d);return a=v*x,o=d*x,t.copy(n).addScaledVector(gr,a).addScaledVector(vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ha={h:0,s:0,l:0};function gl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,He.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=He.workingColorSpace){if(e=pc(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=gl(a,s,e+1/3),this.g=gl(a,s,e),this.b=gl(a,s,e-1/3)}return He.toWorkingColorSpace(this,i),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return He.fromWorkingColorSpace(zt.copy(this),e),65536*Math.round(vt(255*zt.r,0,255))+256*Math.round(vt(255*zt.g,0,255))+Math.round(vt(255*zt.b,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.fromWorkingColorSpace(zt.copy(this),t);let n=zt.r,i=zt.g,s=zt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=He.workingColorSpace){return He.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Tt){He.fromWorkingColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,i=zt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(ha);let n=_s(_i.h,ha.h,t),i=_s(_i.s,ha.s,t),s=_s(_i.l,ha.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Se;Se.NAMES=hp;var im=0,sn=class extends ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=mn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Fl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ol&&(n.blendSrc=this.blendSrc),this.blendDst!==Fl&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kn=class extends sn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uv=rm();function rm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var ut=new E,ua=new he,Je=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),s=Ke(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dc&&(e.usage=this.usage),e}};var Xa=class extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ja=class extends Je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var we=class extends Je{constructor(e,t,n){super(new Float32Array(e),t,n)}},sm=0,pn=new be,vl=new rt,xr=new E,nn=new $t,hs=new $t,wt=new E,Ze=class r extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?ja:Xa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new E,1/0);if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(nn.min,hs.min),nn.expandByPoint(wt),wt.addVectors(nn.max,hs.max),nn.expandByPoint(wt)):(nn.expandByPoint(hs.min),nn.expandByPoint(hs.max))}nn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wt.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),wt.add(xr)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new E,l[I]=new E;let c=new E,h=new E,u=new E,d=new he,p=new he,f=new he,v=new E,m=new E;function x(I,N,V){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,V),d.fromBufferAttribute(s,I),p.fromBufferAttribute(s,N),f.fromBufferAttribute(s,V),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let G=1/(p.x*f.y-f.x*p.y);isFinite(G)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(G),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(G),o[I].add(v),o[N].add(v),o[V].add(v),l[I].add(m),l[N].add(m),l[V].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,N=g.length;I<N;++I){let V=g[I],G=V.start;for(let H=G,X=G+V.count;H<X;H+=3)x(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let _=new E,y=new E,T=new E,S=new E;function P(I){T.fromBufferAttribute(i,I),S.copy(T);let N=o[I];_.copy(N),_.sub(T.multiplyScalar(T.dot(N))).normalize(),y.crossVectors(S,N);let V=y.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,V)}for(let I=0,N=g.length;I<N;++I){let V=g[I],G=V.start;for(let H=G,X=G+V.count;H<X;H+=3)P(e.getX(H+0)),P(e.getX(H+1)),P(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new E,s=new E,a=new E,o=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let x=0;x<h;x++)d[f++]=c[p++]}return new Je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$u=new be,Vi=new zr,da=new Qt,Qu=new E,pa=new E,fa=new E,ma=new E,xl=new E,ga=new E,ed=new E,va=new E,pt=class extends rt{constructor(e=new Ze,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ga.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(xl.fromBufferAttribute(u,e),a?ga.addScaledVector(xl,h):ga.addScaledVector(xl.sub(t),h))}t.add(ga)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),Vi.copy(e.ray).recast(e.near),da.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(da,Qu)===null||Vi.origin.distanceToSquared(Qu)>(e.far-e.near)**2))return;$u.copy(s).invert(),Vi.copy(e.ray).applyMatrix4($u),n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Vi)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],x=a[m.materialIndex];for(let g=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));g<_;g+=3)i=xa(this,x,e,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)i=xa(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],x=a[m.materialIndex];for(let g=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));g<_;g+=3)i=xa(this,x,e,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)i=xa(this,a,e,n,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function xa(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,pa),r.getVertexPosition(l,fa),r.getVertexPosition(c,ma);let h=(function(u,d,p,f,v,m,x,g){let _;if(_=d.side===1?f.intersectTriangle(x,m,v,!0,g):f.intersectTriangle(v,m,x,d.side===0,g),_===null)return null;va.copy(g),va.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(va);return y<p.near||y>p.far?null:{distance:y,point:va.clone(),object:u}})(r,e,t,n,pa,fa,ma,ed);if(h){let u=new E;Mi.getBarycoord(ed,pa,fa,ma,u),i&&(h.uv=Mi.getInterpolatedAttribute(i,o,l,c,u,new he)),s&&(h.uv1=Mi.getInterpolatedAttribute(s,o,l,c,u,new he)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new E,materialIndex:0};Mi.getNormal(pa,fa,ma,d.normal),h.face=d,h.barycoord=u}return h}var Ln=class r extends Ze{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(v,m,x,g,_,y,T,S,P,I,N){let V=y/P,G=T/I,H=y/2,X=T/2,j=S/2,R=P+1,F=I+1,q=0,W=0,ne=new E;for(let ce=0;ce<F;ce++){let D=ce*G-X;for(let Y=0;Y<R;Y++){let $=Y*V-H;ne[v]=$*g,ne[m]=D*_,ne[x]=j,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[x]=S>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(Y/P),u.push(1-ce/I),q+=1}}for(let ce=0;ce<I;ce++)for(let D=0;D<P;D++){let Y=d+D+R*ce,$=d+D+R*(ce+1),ie=d+(D+1)+R*(ce+1),se=d+(D+1)+R*ce;l.push(Y,$,se),l.push($,ie,se),W+=6}o.addGroup(p,W,N),p+=W,d+=q}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function kr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function qt(r){let e={};for(let t=0;t<r.length;t++){let n=kr(r[t]);for(let i in n)e[i]=n[i]}return e}function up(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var am={clone:kr,merge:qt},Et=class extends sn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Es=class extends rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Or}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new E,td=new he,nd=new he,dt=class extends Es{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Fr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Er*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Fr*Math.atan(Math.tan(.5*Er*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,td,nd),t.subVectors(nd,td)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Er*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,vc=class extends rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dt(_r,1,e,t);i.layers=this.layers,this.add(i);let s=new dt(_r,1,e,t);s.layers=this.layers,this.add(s);let a=new dt(_r,1,e,t);a.layers=this.layers,this.add(a);let o=new dt(_r,1,e,t);o.layers=this.layers,this.add(o);let l=new dt(_r,1,e,t);l.layers=this.layers,this.add(l);let c=new dt(_r,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Or)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ha)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},qa=class extends It{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Pr,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xc=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qa(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:At}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ln(5,5,5),s=new Et({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new pt(i,s),o=t.minFilter;return t.minFilter===Cn&&(t.minFilter=At),new vc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},_l=new E,om=new E,lm=new Ue,ti=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_l.subVectors(n,t).cross(om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_l),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lm.getNormalMatrix(e),i=this.coplanarPoint(_l).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new Qt,_a=new E,Vr=class{constructor(e=new ti,t=new ti,n=new ti,i=new ti,s=new ti,a=new ti){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],v=i[10],m=i[11],x=i[12],g=i[13],_=i[14],y=i[15];if(n[0].setComponents(l-s,d-c,m-p,y-x).normalize(),n[1].setComponents(l+s,d+c,m+p,y+x).normalize(),n[2].setComponents(l+a,d+h,m+f,y+g).normalize(),n[3].setComponents(l-a,d-h,m-f,y-g).normalize(),n[4].setComponents(l-o,d-u,m-v,y-_).normalize(),t===Or)n[5].setComponents(l+o,d+u,m+v,y+_).normalize();else{if(t!==Ha)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,v,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(_a.x=i.normal.x>0?e.max.x:e.min.x,_a.y=i.normal.y>0?e.max.y:e.min.y,_a.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function cm(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Rt=class r extends Ze{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],v=[],m=[];for(let x=0;x<h;x++){let g=x*d-a;for(let _=0;_<c;_++){let y=_*u-s;f.push(y,-g,0),v.push(0,0,1),m.push(_/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let g=0;g<o;g++){let _=g+c*x,y=g+c*(x+1),T=g+1+c*(x+1),S=g+1+c*x;p.push(_,y,S),p.push(y,T,S)}this.setIndex(p),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},xe={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Fn={basic:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Se(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:qt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:qt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Se(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:qt([xe.points,xe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:qt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:qt([xe.common,xe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:qt([xe.sprite,xe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:qt([xe.common,xe.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:qt([xe.lights,xe.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Fn.physical={uniforms:qt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var ya={r:0,b:0,g:0},Gi=new vn,hm=new be;function um(r,e,t,n,i,s,a){let o=new Se(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let x=m.isScene===!0?m.background:null;return x&&x.isTexture&&(x=(m.backgroundBlurriness>0?t:e).get(x)),x}function v(m,x){m.getRGB(ya,up(r)),n.buffers.color.setClear(ya.r,ya.g,ya.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(m,x=1){o.set(m),h=x,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let x=!1,g=f(m);g===null?v(o,h):g&&g.isColor&&(v(g,1),x=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,x){let g=f(x);g&&(g.isCubeTexture||g.mapping===mo)?(c===void 0&&(c=new pt(new Ln(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:kr(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Gi.copy(x.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(Gi)),c.material.toneMapped=He.getTransfer(g.colorSpace)!==Qe,u===g&&d===g.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new pt(new Rt(2,2),new Et({name:"BackgroundMaterial",uniforms:kr(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=He.getTransfer(g.colorSpace)!==Qe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),u===g&&d===g.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function dm(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(x){return r.bindVertexArray(x)}function l(x){return r.deleteVertexArray(x)}function c(x){let g=[],_=[],y=[];for(let T=0;T<t;T++)g[T]=0,_[T]=0,y[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:_,attributeDivisors:y,object:x,attributes:{},index:null}}function h(){let x=s.newAttributes;for(let g=0,_=x.length;g<_;g++)x[g]=0}function u(x){d(x,0)}function d(x,g){let _=s.newAttributes,y=s.enabledAttributes,T=s.attributeDivisors;_[x]=1,y[x]===0&&(r.enableVertexAttribArray(x),y[x]=1),T[x]!==g&&(r.vertexAttribDivisor(x,g),T[x]=g)}function p(){let x=s.newAttributes,g=s.enabledAttributes;for(let _=0,y=g.length;_<y;_++)g[_]!==x[_]&&(r.disableVertexAttribArray(_),g[_]=0)}function f(x,g,_,y,T,S,P){P===!0?r.vertexAttribIPointer(x,g,_,T,S):r.vertexAttribPointer(x,g,_,y,T,S)}function v(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(x,g,_,y,T){let S=!1,P=(function(I,N,V){let G=V.wireframe===!0,H=n[I.id];H===void 0&&(H={},n[I.id]=H);let X=H[N.id];X===void 0&&(X={},H[N.id]=X);let j=X[G];return j===void 0&&(j=c(r.createVertexArray()),X[G]=j),j})(y,_,g);s!==P&&(s=P,o(s.object)),S=(function(I,N,V,G){let H=s.attributes,X=N.attributes,j=0,R=V.getAttributes();for(let F in R)if(R[F].location>=0){let q=H[F],W=X[F];if(W===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),q===void 0||q.attribute!==W||W&&q.data!==W.data)return!0;j++}return s.attributesNum!==j||s.index!==G})(x,y,_,T),S&&(function(I,N,V,G){let H={},X=N.attributes,j=0,R=V.getAttributes();for(let F in R)if(R[F].location>=0){let q=X[F];q===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(q=I.instanceColor));let W={};W.attribute=q,q&&q.data&&(W.data=q.data),H[F]=W,j++}s.attributes=H,s.attributesNum=j,s.index=G})(x,y,_,T),T!==null&&e.update(T,r.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(I,N,V,G){h();let H=G.attributes,X=V.getAttributes(),j=N.defaultAttributeValues;for(let R in X){let F=X[R];if(F.location>=0){let q=H[R];if(q===void 0&&(R==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),R==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let W=q.normalized,ne=q.itemSize,ce=e.get(q);if(ce===void 0)continue;let D=ce.buffer,Y=ce.type,$=ce.bytesPerElement,ie=Y===r.INT||Y===r.UNSIGNED_INT||q.gpuType===ch;if(q.isInterleavedBufferAttribute){let se=q.data,w=se.stride,A=q.offset;if(se.isInstancedInterleavedBuffer){for(let z=0;z<F.locationSize;z++)d(F.location+z,se.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let z=0;z<F.locationSize;z++)u(F.location+z);r.bindBuffer(r.ARRAY_BUFFER,D);for(let z=0;z<F.locationSize;z++)f(F.location+z,ne/F.locationSize,Y,W,w*$,(A+ne/F.locationSize*z)*$,ie)}else{if(q.isInstancedBufferAttribute){for(let se=0;se<F.locationSize;se++)d(F.location+se,q.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let se=0;se<F.locationSize;se++)u(F.location+se);r.bindBuffer(r.ARRAY_BUFFER,D);for(let se=0;se<F.locationSize;se++)f(F.location+se,ne/F.locationSize,Y,W,ne*$,ne/F.locationSize*se*$,ie)}}else if(j!==void 0){let W=j[R];if(W!==void 0)switch(W.length){case 2:r.vertexAttrib2fv(F.location,W);break;case 3:r.vertexAttrib3fv(F.location,W);break;case 4:r.vertexAttrib4fv(F.location,W);break;default:r.vertexAttrib1fv(F.location,W)}}}}p()})(x,g,_,y),T!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let x in n){let g=n[x];for(let _ in g){let y=g[_];for(let T in y)l(y[T].object),delete y[T];delete g[_]}delete n[x]}},releaseStatesOfGeometry:function(x){if(n[x.id]===void 0)return;let g=n[x.id];for(let _ in g){let y=g[_];for(let T in y)l(y[T].object),delete y[T];delete g[_]}delete n[x.id]},releaseStatesOfProgram:function(x){for(let g in n){let _=n[g];if(_[x.id]===void 0)continue;let y=_[x.id];for(let T in y)l(y[T].object),delete y[T];delete _[x.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function pm(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function fm(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===Pn||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==zn&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==rn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function mm(r){let e=this,t=null,n=0,i=!1,s=!1,a=new ti,o=new Ue,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=d+4*f,x=u.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<m)&&(v=new Float32Array(m));for(let g=0,_=d;g!==f;++g,_+=4)a.copy(h[g]).applyMatrix4(x,o),a.normal.toArray(v,_),v[_+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let x=s?0:n,g=4*x,_=m.clippingState||null;l.value=_,_=c(p,u,g,d);for(let y=0;y!==g;++y)_[y]=t[y];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=x}}}function gm(r){let e=new WeakMap;function t(i,s){return s===Bl?i.mapping=Pr:s===zl&&(i.mapping=Ir),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Bl||s===zl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new xc(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Vn=class extends Es{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},id=[.125,.215,.35,.446,.526,.582],us=20,yl=new Vn,rd=new Se,Ml=null,bl=0,Sl=0,wl=!1,Xi=(1+Math.sqrt(5))/2,yr=1/Xi,sd=[new E(-Xi,yr,0),new E(Xi,yr,0),new E(-yr,0,Xi),new E(yr,0,Xi),new E(0,Xi,-yr),new E(0,Xi,yr),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Ya=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ml,bl,Sl),this._renderer.xr.enabled=wl,e.scissorTest=!1,Ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:At,minFilter:At,generateMipmaps:!1,type:$i,format:Pn,colorSpace:kt,depthBuffer:!1},i=ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+id.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=id[d-a+4-1]:d===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,x=1+v,g=[m,m,x,m,x,x,m,m,x,x,m,x],_=6,y=6,T=3,S=2,P=1,I=new Float32Array(T*y*_),N=new Float32Array(S*y*_),V=new Float32Array(P*y*_);for(let H=0;H<_;H++){let X=H%3*2/3-1,j=H>2?0:-1,R=[X,j,0,X+2/3,j,0,X+2/3,j+1,0,X,j,0,X+2/3,j+1,0,X,j+1,0];I.set(R,T*y*H),N.set(g,S*y*H);let F=[H,H,H,H,H,H];V.set(F,P*y*H)}let G=new Ze;G.setAttribute("position",new Je(I,T)),G.setAttribute("uv",new Je(N,S)),G.setAttribute("faceIndex",new Je(V,P)),o.push(G),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(us),h=new E(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:mh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,i){let s=new dt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(rd),l.toneMapping=0,l.autoClear=!1;let u=new kn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new pt(new Ln,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(rd),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let x=this._cubeSize;Ma(i,m*x,v>2?x:0,x,x),l.setRenderTarget(i),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Pr||e.mapping===Ir;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ma(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=sd[(i-s-1)%sd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new pt(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,v=isFinite(s)?1+Math.floor(3*f):us;v>us&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],x=0;for(let y=0;y<us;++y){let T=y/f,S=Math.exp(-T*T/2);m.push(S),y===0?x+=S:y<v&&(x+=2*S)}for(let y=0;y<m.length;y++)m[y]=m[y]/x;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-n;let _=this._sizeLods[i];Ma(t,3*_*(i>g-4?i-g+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,yl)}};function ad(r,e,t){let n=new Jt(r,e,t);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ma(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function od(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ld(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function vm(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Bl||s===zl,o=s===Pr||s===Ir;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new Ya(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Ya(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function xm(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function _m(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,x=v.length;m<x;m+=3){let g=v[m+0],_=v[m+1],y=v[m+2];c.push(g,_,_,y,y,g)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,x=v.length/3-1;m<x;m+=3){let g=m+0,_=m+1,y=m+2;c.push(g,_,_,y,y,g)}}}let p=new(cp(c)?ja:Xa)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function ym(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function Mm(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function bm(r,e,t){let n=new WeakMap,i=new Ye;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let I=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],g=0;d===!0&&(g=1),p===!0&&(g=2),f===!0&&(g=3);let _=a.attributes.position.count*g,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*y*4*h),S=new Br(T,_,y,h);S.type=rn,S.needsUpdate=!0;let P=4*g;for(let N=0;N<h;N++){let V=v[N],G=m[N],H=x[N],X=_*y*4*N;for(let j=0;j<V.count;j++){let R=j*P;d===!0&&(i.fromBufferAttribute(V,j),T[X+R+0]=i.x,T[X+R+1]=i.y,T[X+R+2]=i.z,T[X+R+3]=0),p===!0&&(i.fromBufferAttribute(G,j),T[X+R+4]=i.x,T[X+R+5]=i.y,T[X+R+6]=i.z,T[X+R+7]=0),f===!0&&(i.fromBufferAttribute(H,j),T[X+R+8]=i.x,T[X+R+9]=i.y,T[X+R+10]=i.z,T[X+R+11]=H.itemSize===4?i.w:1)}}u={count:h,texture:S,size:new he(_,y)},n.set(a,u),a.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Sm(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var Ai=class extends It{constructor(e,t,n,i,s,a,o,l,c,h=1026){if(h!==Ts&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ts&&(n=In),n===void 0&&h===Nr&&(n=Lr),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Kt,this.minFilter=l!==void 0?l:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pp=new It,cd=new Ai(1,1),fp=new Br,mp=new gc,gp=new qa,hd=[],ud=[],dd=new Float32Array(16),pd=new Float32Array(9),fd=new Float32Array(4);function Kr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=hd[i];if(s===void 0&&(s=new Float32Array(i),hd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function _t(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function yt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function _o(r,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function wm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Tm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;r.uniform2fv(this.addr,e),yt(t,e)}}function Am(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;r.uniform3fv(this.addr,e),yt(t,e)}}function Em(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;r.uniform4fv(this.addr,e),yt(t,e)}}function Rm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;fd.set(n),r.uniformMatrix2fv(this.addr,!1,fd),yt(t,n)}}function Cm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;pd.set(n),r.uniformMatrix3fv(this.addr,!1,pd),yt(t,n)}}function Pm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;dd.set(n),r.uniformMatrix4fv(this.addr,!1,dd),yt(t,n)}}function Im(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Lm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;r.uniform2iv(this.addr,e),yt(t,e)}}function Nm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;r.uniform3iv(this.addr,e),yt(t,e)}}function Um(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;r.uniform4iv(this.addr,e),yt(t,e)}}function Dm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Om(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;r.uniform2uiv(this.addr,e),yt(t,e)}}function Fm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;r.uniform3uiv(this.addr,e),yt(t,e)}}function Bm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;r.uniform4uiv(this.addr,e),yt(t,e)}}function zm(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(cd.compareFunction=515,s=cd):s=pp,t.setTexture2D(e||s,i)}function km(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||mp,i)}function Vm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||gp,i)}function Hm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||fp,i)}function Gm(r,e){r.uniform1fv(this.addr,e)}function Wm(r,e){let t=Kr(e,this.size,2);r.uniform2fv(this.addr,t)}function Xm(r,e){let t=Kr(e,this.size,3);r.uniform3fv(this.addr,t)}function jm(r,e){let t=Kr(e,this.size,4);r.uniform4fv(this.addr,t)}function qm(r,e){let t=Kr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ym(r,e){let t=Kr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Zm(r,e){let t=Kr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Km(r,e){r.uniform1iv(this.addr,e)}function Jm(r,e){r.uniform2iv(this.addr,e)}function $m(r,e){r.uniform3iv(this.addr,e)}function Qm(r,e){r.uniform4iv(this.addr,e)}function eg(r,e){r.uniform1uiv(this.addr,e)}function tg(r,e){r.uniform2uiv(this.addr,e)}function ng(r,e){r.uniform3uiv(this.addr,e)}function ig(r,e){r.uniform4uiv(this.addr,e)}function rg(r,e,t){let n=this.cache,i=e.length,s=_o(t,i);_t(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||pp,s[a])}function sg(r,e,t){let n=this.cache,i=e.length,s=_o(t,i);_t(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||mp,s[a])}function ag(r,e,t){let n=this.cache,i=e.length,s=_o(t,i);_t(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||gp,s[a])}function og(r,e,t){let n=this.cache,i=e.length,s=_o(t,i);_t(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||fp,s[a])}var _c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return wm;case 35664:return Tm;case 35665:return Am;case 35666:return Em;case 35674:return Rm;case 35675:return Cm;case 35676:return Pm;case 5124:case 35670:return Im;case 35667:case 35671:return Lm;case 35668:case 35672:return Nm;case 35669:case 35673:return Um;case 5125:return Dm;case 36294:return Om;case 36295:return Fm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Hm}})(t.type)}},yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Gm;case 35664:return Wm;case 35665:return Xm;case 35666:return jm;case 35674:return qm;case 35675:return Ym;case 35676:return Zm;case 5124:case 35670:return Km;case 35667:case 35671:return Jm;case 35668:case 35672:return $m;case 35669:case 35673:return Qm;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}})(t.type)}},Mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function md(r,e){r.seq.push(e),r.map[e.id]=e}function lg(r,e,t){let n=r.name,i=n.length;for(Tl.lastIndex=0;;){let s=Tl.exec(n),a=Tl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){md(t,c===void 0?new _c(o,r,e):new yc(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Mc(o),md(t,h)),t=h}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);lg(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function gd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var cg=0,vd=new Ue;function xd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function hg(r,e){let t=(function(n){He._getMatrix(vd,He.workingColorSpace,n);let i=`mat3( ${vd.elements.map((s=>s.toFixed(4)))} )`;switch(He.getTransfer(n)){case xo:return[i,"LinearTransferOETF"];case Qe:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ug(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ba=new E;function dg(){return He.getLuminanceCoefficients(ba),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ba.x.toFixed(4)}, ${ba.y.toFixed(4)}, ${ba.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ds(r){return r!==""}function _d(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(r){return r.replace(pg,mg)}var fg=new Map;function mg(r,e){let t=Oe[e];if(t===void 0){let n=fg.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return bc(t)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(r){return r.replace(gg,vg)}function vg(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function bd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xg(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(G){let H="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===1?H="SHADOWMAP_TYPE_PCF":G.shadowMapType===2?H="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===3&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(G){let H="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case Pr:case Ir:H="ENVMAP_TYPE_CUBE";break;case mo:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(G){let H="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===Ir&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(G){let H="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case 0:H="ENVMAP_BLENDING_MULTIPLY";break;case 1:H="ENVMAP_BLENDING_MIX";break;case 2:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(G){let H=G.envMapCubeUVHeight;if(H===null)return null;let X=Math.log2(H)-2,j=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:j,maxMip:X}})(t),p=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)})(t),f=(function(G){let H=[];for(let X in G){let j=G[X];j!==!1&&H.push("#define "+X+" "+j)}return H.join(`
`)})(s),v=i.createProgram(),m,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ds).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ds).join(`
`),x.length>0&&(x+=`
`)):(m=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),x=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Oe.tonemapping_pars_fragment:"",t.toneMapping!==0?ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,hg("linearToOutputTexel",t.outputColorSpace),dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ds).join(`
`)),a=bc(a),a=_d(a,t),a=yd(a,t),o=bc(o),o=_d(o,t),o=yd(o,t),a=Md(a),o=Md(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=g+m+a,y=g+x+o,T=gd(i,i.VERTEX_SHADER,_),S=gd(i,i.FRAGMENT_SHADER,y);function P(G){if(r.debug.checkShaderErrors){let H=i.getProgramInfoLog(v).trim(),X=i.getShaderInfoLog(T).trim(),j=i.getShaderInfoLog(S).trim(),R=!0,F=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(R=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,T,S);else{let q=xd(i,T,"vertex"),W=xd(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+H+`
`+q+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):X!==""&&j!==""||(F=!1);F&&(G.diagnostics={runnable:R,programLog:H,vertexShader:{log:X,prefix:m},fragmentShader:{log:j,prefix:x}})}i.deleteShader(T),i.deleteShader(S),I=new Cr(i,v),N=(function(H,X){let j={},R=H.getProgramParameter(X,H.ACTIVE_ATTRIBUTES);for(let F=0;F<R;F++){let q=H.getActiveAttrib(X,F),W=q.name,ne=1;q.type===H.FLOAT_MAT2&&(ne=2),q.type===H.FLOAT_MAT3&&(ne=3),q.type===H.FLOAT_MAT4&&(ne=4),j[W]={type:q.type,location:H.getAttribLocation(X,W),locationSize:ne}}return j})(i,v)}let I,N;i.attachShader(v,T),i.attachShader(v,S),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v),this.getUniforms=function(){return I===void 0&&P(this),I},this.getAttributes=function(){return N===void 0&&P(this),N};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=i.getProgramParameter(v,37297)),V},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=S,this}var _g=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wc(e),t.set(e,n)),n}},wc=class{constructor(e){this.id=_g++,this.code=e,this.usedTimes=0}};function yg(r,e,t,n,i,s,a){let o=new Wa,l=new Sc,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,x,g,_,y){let T=_.fog,S=y.geometry,P=m.isMeshStandardMaterial?_.environment:null,I=(m.isMeshStandardMaterial?t:e).get(m.envMap||P),N=I&&I.mapping===mo?I.image.height:null,V=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let G=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,H=G!==void 0?G.length:0,X,j,R,F,q=0;if(S.morphAttributes.position!==void 0&&(q=1),S.morphAttributes.normal!==void 0&&(q=2),S.morphAttributes.color!==void 0&&(q=3),V){let Mn=Fn[V];X=Mn.vertexShader,j=Mn.fragmentShader}else X=m.vertexShader,j=m.fragmentShader,l.update(m),R=l.getVertexShaderID(m),F=l.getFragmentShaderID(m);let W=r.getRenderTarget(),ne=r.state.buffers.depth.getReversed(),ce=y.isInstancedMesh===!0,D=y.isBatchedMesh===!0,Y=!!m.map,$=!!m.matcap,ie=!!I,se=!!m.aoMap,w=!!m.lightMap,A=!!m.bumpMap,z=!!m.normalMap,B=!!m.displacementMap,b=!!m.emissiveMap,U=!!m.metalnessMap,M=!!m.roughnessMap,L=m.anisotropy>0,O=m.clearcoat>0,K=m.dispersion>0,k=m.iridescence>0,Q=m.sheen>0,te=m.transmission>0,ae=L&&!!m.anisotropyMap,fe=O&&!!m.clearcoatMap,pe=O&&!!m.clearcoatNormalMap,me=O&&!!m.clearcoatRoughnessMap,le=k&&!!m.iridescenceMap,ge=k&&!!m.iridescenceThicknessMap,_e=Q&&!!m.sheenColorMap,ue=Q&&!!m.sheenRoughnessMap,Te=!!m.specularMap,Le=!!m.specularColorMap,Ae=!!m.specularIntensityMap,ve=te&&!!m.transmissionMap,Pe=te&&!!m.thicknessMap,Be=!!m.gradientMap,bt=!!m.alphaMap,Ft=m.alphaTest>0,St=!!m.alphaHash,Gt=!!m.extensions,Wt=0;m.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(Wt=r.toneMapping));let Z={shaderID:V,shaderType:m.type,shaderName:m.name,vertexShader:X,fragmentShader:j,defines:m.defines,customVertexShaderID:R,customFragmentShaderID:F,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:D,batchingColor:D&&y._colorsTexture!==null,instancing:ce,instancingColor:ce&&y.instanceColor!==null,instancingMorph:ce&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?r.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:kt,alphaToCoverage:!!m.alphaToCoverage,map:Y,matcap:$,envMap:ie,envMapMode:ie&&I.mapping,envMapCubeUVHeight:N,aoMap:se,lightMap:w,bumpMap:A,normalMap:z,displacementMap:d&&B,emissiveMap:b,normalMapObjectSpace:z&&m.normalMapType===1,normalMapTangentSpace:z&&m.normalMapType===0,metalnessMap:U,roughnessMap:M,anisotropy:L,anisotropyMap:ae,clearcoat:O,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,dispersion:K,iridescence:k,iridescenceMap:le,iridescenceThicknessMap:ge,sheen:Q,sheenColorMap:_e,sheenRoughnessMap:ue,specularMap:Te,specularColorMap:Le,specularIntensityMap:Ae,transmission:te,transmissionMap:ve,thicknessMap:Pe,gradientMap:Be,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ft,alphaHash:St,combine:m.combine,mapUv:Y&&v(m.map.channel),aoMapUv:se&&v(m.aoMap.channel),lightMapUv:w&&v(m.lightMap.channel),bumpMapUv:A&&v(m.bumpMap.channel),normalMapUv:z&&v(m.normalMap.channel),displacementMapUv:B&&v(m.displacementMap.channel),emissiveMapUv:b&&v(m.emissiveMap.channel),metalnessMapUv:U&&v(m.metalnessMap.channel),roughnessMapUv:M&&v(m.roughnessMap.channel),anisotropyMapUv:ae&&v(m.anisotropyMap.channel),clearcoatMapUv:fe&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ue&&v(m.sheenRoughnessMap.channel),specularMapUv:Te&&v(m.specularMap.channel),specularColorMapUv:Le&&v(m.specularColorMap.channel),specularIntensityMapUv:Ae&&v(m.specularIntensityMap.channel),transmissionMapUv:ve&&v(m.transmissionMap.channel),thicknessMapUv:Pe&&v(m.thicknessMap.channel),alphaMapUv:bt&&v(m.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(z||L),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!S.attributes.uv&&(Y||bt),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ne,skinning:y.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:q,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Y&&m.map.isVideoTexture===!0&&He.getTransfer(m.map.colorSpace)===Qe,decodeVideoTextureEmissive:b&&m.emissiveMap.isVideoTexture===!0&&He.getTransfer(m.emissiveMap.colorSpace)===Qe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Gt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&m.extensions.multiDraw===!0||D)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Z.vertexUv1s=c.has(1),Z.vertexUv2s=c.has(2),Z.vertexUv3s=c.has(3),c.clear(),Z},getProgramCacheKey:function(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)x.push(g),x.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapCubeUVHeight),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.morphAttributeCount),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbes),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)})(x,m),(function(g,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),g.push(o.mask)})(x,m),x.push(r.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()},getUniforms:function(m){let x=f[m.type],g;if(x){let _=Fn[x];g=am.clone(_.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,x){let g;for(let _=0,y=h.length;_<y;_++){let T=h[_];if(T.cacheKey===x){g=T,++g.usedTimes;break}}return g===void 0&&(g=new xg(r,x,m,s),h.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){let x=h.indexOf(m);h[x]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Mg(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function bg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Sd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function wd(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||bg),n.length>1&&n.sort(o||Sd),i.length>1&&i.sort(o||Sd)}}}function Sg(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new wd,r.set(e,[i])):t>=n.length?(i=new wd,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function wg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Se};break;case"SpotLight":t={position:new E,direction:new E,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new E,halfWidth:new E,halfHeight:new E}}return r[e.id]=t,t}}}var Tg=0;function Ag(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Eg(r){let e=new wg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new E);let i=new E,s=new be,a=new be;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,d=0,p=0,f=0,v=0,m=0,x=0,g=0,_=0,y=0,T=0;o.sort(Ag);for(let P=0,I=o.length;P<I;P++){let N=o[P],V=N.color,G=N.intensity,H=N.distance,X=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)l+=V.r*G,c+=V.g*G,h+=V.b*G;else if(N.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(N.sh.coefficients[j],G);T++}else if(N.isDirectionalLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let R=N.shadow,F=t.get(N);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,n.directionalShadow[u]=F,n.directionalShadowMap[u]=X,n.directionalShadowMatrix[u]=N.shadow.matrix,m++}n.directional[u]=j,u++}else if(N.isSpotLight){let j=e.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(V).multiplyScalar(G),j.distance=H,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,n.spot[p]=j;let R=N.shadow;if(N.map&&(n.spotLightMap[_]=N.map,_++,R.updateMatrices(N),N.castShadow&&y++),n.spotLightMatrix[p]=R.matrix,N.castShadow){let F=t.get(N);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,n.spotShadow[p]=F,n.spotShadowMap[p]=X,g++}p++}else if(N.isRectAreaLight){let j=e.get(N);j.color.copy(V).multiplyScalar(G),j.halfWidth.set(.5*N.width,0,0),j.halfHeight.set(0,.5*N.height,0),n.rectArea[f]=j,f++}else if(N.isPointLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let R=N.shadow,F=t.get(N);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,F.shadowCameraNear=R.camera.near,F.shadowCameraFar=R.camera.far,n.pointShadow[d]=F,n.pointShadowMap[d]=X,n.pointShadowMatrix[d]=N.shadow.matrix,x++}n.point[d]=j,d++}else if(N.isHemisphereLight){let j=e.get(N);j.skyColor.copy(N.color).multiplyScalar(G),j.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[v]=j,v++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===u&&S.pointLength===d&&S.spotLength===p&&S.rectAreaLength===f&&S.hemiLength===v&&S.numDirectionalShadows===m&&S.numPointShadows===x&&S.numSpotShadows===g&&S.numSpotMaps===_&&S.numLightProbes===T||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=g+_-y,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=T,S.directionalLength=u,S.pointLength=d,S.spotLength=p,S.rectAreaLength=f,S.hemiLength=v,S.numDirectionalShadows=m,S.numPointShadows=x,S.numSpotShadows=g,S.numSpotMaps=_,S.numLightProbes=T,n.version=Tg++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let x=o[v];if(x.isDirectionalLight){let g=n.directional[c];g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(f),c++}else if(x.isSpotLight){let g=n.spot[u];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(f),u++}else if(x.isRectAreaLight){let g=n.rectArea[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(f),a.identity(),s.copy(x.matrixWorld),s.premultiply(f),a.extractRotation(s),g.halfWidth.set(.5*x.width,0,0),g.halfHeight.set(0,.5*x.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),d++}else if(x.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(f),h++}else if(x.isHemisphereLight){let g=n.hemi[p];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(f),p++}}},state:n}}function Td(r){let e=new Eg(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Rg(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Td(r),e.set(t,[s])):n>=i.length?(s=new Td(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var Tc=class extends sn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends sn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cg(r,e,t){let n=new Vr,i=new he,s=new he,a=new Ye,o=new Tc({depthPacking:3201}),l=new Ac,c={},h=t.maxTextureSize,u={[Ws]:1,[oh]:0,[Nn]:2},d=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Ze;f.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;function g(S,P){let I=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Jt(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(P,null,I,d,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(P,null,I,p,v,null)}function _(S,P,I,N){let V=null,G=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(G!==void 0)V=G;else if(V=I.isPointLight===!0?l:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let H=V.uuid,X=P.uuid,j=c[H];j===void 0&&(j={},c[H]=j);let R=j[X];R===void 0&&(R=V.clone(),j[X]=R,P.addEventListener("dispose",T)),V=R}return V.visible=P.visible,V.wireframe=P.wireframe,V.side=N===3?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],V.alphaMap=P.alphaMap,V.alphaTest=P.alphaTest,V.map=P.map,V.clipShadows=P.clipShadows,V.clippingPlanes=P.clippingPlanes,V.clipIntersection=P.clipIntersection,V.displacementMap=P.displacementMap,V.displacementScale=P.displacementScale,V.displacementBias=P.displacementBias,V.wireframeLinewidth=P.wireframeLinewidth,V.linewidth=P.linewidth,I.isPointLight===!0&&V.isMeshDistanceMaterial===!0&&(r.properties.get(V).light=I),V}function y(S,P,I,N,V){if(S.visible===!1)return;if(S.layers.test(P.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&V===3)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let H=e.update(S),X=S.material;if(Array.isArray(X)){let j=H.groups;for(let R=0,F=j.length;R<F;R++){let q=j[R],W=X[q.materialIndex];if(W&&W.visible){let ne=_(S,W,N,V);S.onBeforeShadow(r,S,P,I,H,ne,q),r.renderBufferDirect(I,null,H,ne,S,q),S.onAfterShadow(r,S,P,I,H,ne,q)}}}else if(X.visible){let j=_(S,X,N,V);S.onBeforeShadow(r,S,P,I,H,j,null),r.renderBufferDirect(I,null,H,j,S,null),S.onAfterShadow(r,S,P,I,H,j,null)}}let G=S.children;for(let H=0,X=G.length;H<X;H++)y(G[H],P,I,N,V)}function T(S){S.target.removeEventListener("dispose",T);for(let P in c){let I=c[P],N=S.target.uuid;N in I&&(I[N].dispose(),delete I[N])}}this.render=function(S,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let N=r.getRenderTarget(),V=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),H=r.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let X=x!==3&&this.type===3,j=x===3&&this.type!==3;for(let R=0,F=S.length;R<F;R++){let q=S[R],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let ne=W.getFrameExtents();if(i.multiply(ne),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ne.x),i.x=s.x*ne.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ne.y),i.y=s.y*ne.y,W.mapSize.y=s.y)),W.map===null||X===!0||j===!0){let D=this.type!==3?{minFilter:Kt,magFilter:Kt}:{};W.map!==null&&W.map.dispose(),W.map=new Jt(i.x,i.y,D),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let ce=W.getViewportCount();for(let D=0;D<ce;D++){let Y=W.getViewport(D);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),H.viewport(a),W.updateMatrices(q,D),n=W.getFrustum(),y(P,I,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===3&&g(W,I),W.needsUpdate=!1}x=this.type,m.needsUpdate=!1,r.setRenderTarget(N,V,G)}}var Pg={[Rf]:1,[Pf]:6,[Lf]:7,[If]:5,[Cf]:0,[Uf]:2,[Df]:4,[Nf]:3};function Ig(r,e){let t=new function(){let M=!1,L=new Ye,O=null,K=new Ye(0,0,0,0);return{setMask:function(k){O===k||M||(r.colorMask(k,k,k,k),O=k)},setLocked:function(k){M=k},setClear:function(k,Q,te,ae,fe){fe===!0&&(k*=ae,Q*=ae,te*=ae),L.set(k,Q,te,ae),K.equals(L)===!1&&(r.clearColor(k,Q,te,ae),K.copy(L))},reset:function(){M=!1,O=null,K.set(-1,0,0,0)}}},n=new function(){let M=!1,L=!1,O=null,K=null,k=null;return{setReversed:function(Q){if(L!==Q){let te=e.get("EXT_clip_control");L?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let ae=k;k=null,this.setClear(ae)}L=Q},getReversed:function(){return L},setTest:function(Q){Q?ie(r.DEPTH_TEST):se(r.DEPTH_TEST)},setMask:function(Q){O===Q||M||(r.depthMask(Q),O=Q)},setFunc:function(Q){if(L&&(Q=Pg[Q]),K!==Q){switch(Q){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}K=Q}},setLocked:function(Q){M=Q},setClear:function(Q){k!==Q&&(L&&(Q=1-Q),r.clearDepth(Q),k=Q)},reset:function(){M=!1,O=null,K=null,k=null,L=!1}}},i=new function(){let M=!1,L=null,O=null,K=null,k=null,Q=null,te=null,ae=null,fe=null;return{setTest:function(pe){M||(pe?ie(r.STENCIL_TEST):se(r.STENCIL_TEST))},setMask:function(pe){L===pe||M||(r.stencilMask(pe),L=pe)},setFunc:function(pe,me,le){O===pe&&K===me&&k===le||(r.stencilFunc(pe,me,le),O=pe,K=me,k=le)},setOp:function(pe,me,le){Q===pe&&te===me&&ae===le||(r.stencilOp(pe,me,le),Q=pe,te=me,ae=le)},setLocked:function(pe){M=pe},setClear:function(pe){fe!==pe&&(r.clearStencil(pe),fe=pe)},reset:function(){M=!1,L=null,O=null,K=null,k=null,Q=null,te=null,ae=null,fe=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,x=null,g=null,_=null,y=new Se(0,0,0),T=0,S=!1,P=null,I=null,N=null,V=null,G=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,j=0,R=r.getParameter(r.VERSION);R.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(R)[1]),X=j>=1):R.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),X=j>=2);let F=null,q={},W=r.getParameter(r.SCISSOR_BOX),ne=r.getParameter(r.VIEWPORT),ce=new Ye().fromArray(W),D=new Ye().fromArray(ne);function Y(M,L,O,K){let k=new Uint8Array(4),Q=r.createTexture();r.bindTexture(M,Q),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let te=0;te<O;te++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(L,0,r.RGBA,1,1,K,0,r.RGBA,r.UNSIGNED_BYTE,k):r.texImage2D(L+te,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,k);return Q}let $={};function ie(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function se(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}$[r.TEXTURE_2D]=Y(r.TEXTURE_2D,r.TEXTURE_2D,1),$[r.TEXTURE_CUBE_MAP]=Y(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[r.TEXTURE_2D_ARRAY]=Y(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),$[r.TEXTURE_3D]=Y(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),ie(r.DEPTH_TEST),n.setFunc(3),B(!1),b(1),ie(r.CULL_FACE),z(0);let w={[ji]:r.FUNC_ADD,[pf]:r.FUNC_SUBTRACT,[ff]:r.FUNC_REVERSE_SUBTRACT};w[103]=r.MIN,w[104]=r.MAX;let A={[mf]:r.ZERO,[gf]:r.ONE,[vf]:r.SRC_COLOR,[Ol]:r.SRC_ALPHA,[Sf]:r.SRC_ALPHA_SATURATE,[Mf]:r.DST_COLOR,[_f]:r.DST_ALPHA,[xf]:r.ONE_MINUS_SRC_COLOR,[Fl]:r.ONE_MINUS_SRC_ALPHA,[bf]:r.ONE_MINUS_DST_COLOR,[yf]:r.ONE_MINUS_DST_ALPHA,[wf]:r.CONSTANT_COLOR,[Tf]:r.ONE_MINUS_CONSTANT_COLOR,[Af]:r.CONSTANT_ALPHA,[Ef]:r.ONE_MINUS_CONSTANT_ALPHA};function z(M,L,O,K,k,Q,te,ae,fe,pe){if(M!==0){if(d===!1&&(ie(r.BLEND),d=!0),M===5)k=k||L,Q=Q||O,te=te||K,L===f&&k===x||(r.blendEquationSeparate(w[L],w[k]),f=L,x=k),O===v&&K===m&&Q===g&&te===_||(r.blendFuncSeparate(A[O],A[K],A[Q],A[te]),v=O,m=K,g=Q,_=te),ae.equals(y)!==!1&&fe===T||(r.blendColor(ae.r,ae.g,ae.b,fe),y.copy(ae),T=fe),p=M,S=!1;else if(M!==p||pe!==S){if(f===ji&&x===ji||(r.blendEquation(r.FUNC_ADD),f=ji,x=ji),pe)switch(M){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}v=null,m=null,g=null,_=null,y.set(0,0,0),T=0,p=M,S=pe}}else d===!0&&(se(r.BLEND),d=!1)}function B(M){P!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),P=M)}function b(M){M!==0?(ie(r.CULL_FACE),M!==I&&(M===1?r.cullFace(r.BACK):M===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):se(r.CULL_FACE),I=M}function U(M,L,O){M?(ie(r.POLYGON_OFFSET_FILL),V===L&&G===O||(r.polygonOffset(L,O),V=L,G=O)):se(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:ie,disable:se,bindFramebuffer:function(M,L){return l[M]!==L&&(r.bindFramebuffer(M,L),l[M]=L,M===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=L),M===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(M,L){let O=h,K=!1;if(M){O=c.get(L),O===void 0&&(O=[],c.set(L,O));let k=M.textures;if(O.length!==k.length||O[0]!==r.COLOR_ATTACHMENT0){for(let Q=0,te=k.length;Q<te;Q++)O[Q]=r.COLOR_ATTACHMENT0+Q;O.length=k.length,K=!0}}else O[0]!==r.BACK&&(O[0]=r.BACK,K=!0);K&&r.drawBuffers(O)},useProgram:function(M){return u!==M&&(r.useProgram(M),u=M,!0)},setBlending:z,setMaterial:function(M,L){M.side===2?se(r.CULL_FACE):ie(r.CULL_FACE);let O=M.side===1;L&&(O=!O),B(O),M.blending===1&&M.transparent===!1?z(0):z(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),t.setMask(M.colorWrite);let K=M.stencilWrite;i.setTest(K),K&&(i.setMask(M.stencilWriteMask),i.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),i.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),U(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?ie(r.SAMPLE_ALPHA_TO_COVERAGE):se(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:B,setCullFace:b,setLineWidth:function(M){M!==N&&(X&&r.lineWidth(M),N=M)},setPolygonOffset:U,setScissorTest:function(M){M?ie(r.SCISSOR_TEST):se(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+H-1),F!==M&&(r.activeTexture(M),F=M)},bindTexture:function(M,L,O){O===void 0&&(O=F===null?r.TEXTURE0+H-1:F);let K=q[O];K===void 0&&(K={type:void 0,texture:void 0},q[O]=K),K.type===M&&K.texture===L||(F!==O&&(r.activeTexture(O),F=O),r.bindTexture(M,L||$[M]),K.type=M,K.texture=L)},unbindTexture:function(){let M=q[F];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,L){let O=a.get(L);O===void 0&&(O=new WeakMap,a.set(L,O));let K=O.get(M);K===void 0&&(K=r.getUniformBlockIndex(L,M.name),O.set(M,K))},uniformBlockBinding:function(M,L){let O=a.get(L).get(M);s.get(L)!==O&&(r.uniformBlockBinding(L,O,M.__bindingPointIndex),s.set(L,O))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){ce.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),ce.copy(M))},viewport:function(M){D.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),D.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},F=null,q={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,x=null,g=null,_=null,y=new Se(0,0,0),T=0,S=!1,P=null,I=null,N=null,V=null,G=null,ce.set(0,0,r.canvas.width,r.canvas.height),D.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Ad(r,e,t,n){let i=(function(s){switch(s){case zn:case ep:return{byteLength:1,components:1};case ws:case tp:case $i:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case In:case ch:case rn:return{byteLength:4,components:1};case np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case ip:case sp:return r*e;case ap:return r*e*2;case Qi:case dh:return r*e/i.components*i.byteLength;case go:case ph:return r*e*2/i.components*i.byteLength;case rp:return r*e*3/i.components*i.byteLength;case Pn:case fh:return r*e*4/i.components*i.byteLength;case Oa:case Fa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ba:case za:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Gl:return Math.max(r,16)*Math.max(e,8)/4;case kl:case Hl:return Math.max(r,8)*Math.max(e,8)/2;case Wl:case Xl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case jl:case ql:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ka:case oc:case lc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case op:case cc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case hc:case uc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lg(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,A){return p?new OffscreenCanvas(w,A):As("canvas")}function v(w,A,z){let B=1,b=se(w);if((b.width>z||b.height>z)&&(B=z/Math.max(b.width,b.height)),B<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let U=Math.floor(B*b.width),M=Math.floor(B*b.height);u===void 0&&(u=f(U,M));let L=A?f(U,M):u;return L.width=U,L.height=M,L.getContext("2d").drawImage(w,0,0,U,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+U+"x"+M+")."),L}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),w}return w}function m(w){return w.generateMipmaps}function x(w){r.generateMipmap(w)}function g(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(w,A,z,B,b=!1){if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let U=A;if(A===r.RED&&(z===r.FLOAT&&(U=r.R32F),z===r.HALF_FLOAT&&(U=r.R16F),z===r.UNSIGNED_BYTE&&(U=r.R8)),A===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(U=r.R8UI),z===r.UNSIGNED_SHORT&&(U=r.R16UI),z===r.UNSIGNED_INT&&(U=r.R32UI),z===r.BYTE&&(U=r.R8I),z===r.SHORT&&(U=r.R16I),z===r.INT&&(U=r.R32I)),A===r.RG&&(z===r.FLOAT&&(U=r.RG32F),z===r.HALF_FLOAT&&(U=r.RG16F),z===r.UNSIGNED_BYTE&&(U=r.RG8)),A===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(U=r.RG8UI),z===r.UNSIGNED_SHORT&&(U=r.RG16UI),z===r.UNSIGNED_INT&&(U=r.RG32UI),z===r.BYTE&&(U=r.RG8I),z===r.SHORT&&(U=r.RG16I),z===r.INT&&(U=r.RG32I)),A===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(U=r.RGB8UI),z===r.UNSIGNED_SHORT&&(U=r.RGB16UI),z===r.UNSIGNED_INT&&(U=r.RGB32UI),z===r.BYTE&&(U=r.RGB8I),z===r.SHORT&&(U=r.RGB16I),z===r.INT&&(U=r.RGB32I)),A===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(U=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(U=r.RGBA16UI),z===r.UNSIGNED_INT&&(U=r.RGBA32UI),z===r.BYTE&&(U=r.RGBA8I),z===r.SHORT&&(U=r.RGBA16I),z===r.INT&&(U=r.RGBA32I)),A===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(U=r.RGB9_E5),A===r.RGBA){let M=b?xo:He.getTransfer(B);z===r.FLOAT&&(U=r.RGBA32F),z===r.HALF_FLOAT&&(U=r.RGBA16F),z===r.UNSIGNED_BYTE&&(U=M===Qe?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(U=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(U=r.RGB5_A1)}return U!==r.R16F&&U!==r.R32F&&U!==r.RG16F&&U!==r.RG32F&&U!==r.RGBA16F&&U!==r.RGBA32F||e.get("EXT_color_buffer_float"),U}function y(w,A){let z;return w?A===null||A===In||A===Lr?z=r.DEPTH24_STENCIL8:A===rn?z=r.DEPTH32F_STENCIL8:A===ws&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===In||A===Lr?z=r.DEPTH_COMPONENT24:A===rn?z=r.DEPTH_COMPONENT32F:A===ws&&(z=r.DEPTH_COMPONENT16),z}function T(w,A){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Kt&&w.minFilter!==At?Math.log2(Math.max(A.width,A.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?A.mipmaps.length:1}function S(w){let A=w.target;A.removeEventListener("dispose",S),(function(z){let B=n.get(z);if(B.__webglInit===void 0)return;let b=z.source,U=d.get(b);if(U){let M=U[B.__cacheKey];M.usedTimes--,M.usedTimes===0&&I(z),Object.keys(U).length===0&&d.delete(b)}n.remove(z)})(A),A.isVideoTexture&&h.delete(A)}function P(w){let A=w.target;A.removeEventListener("dispose",P),(function(z){let B=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(B.__webglFramebuffer[U]))for(let M=0;M<B.__webglFramebuffer[U].length;M++)r.deleteFramebuffer(B.__webglFramebuffer[U][M]);else r.deleteFramebuffer(B.__webglFramebuffer[U]);B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer[U])}else{if(Array.isArray(B.__webglFramebuffer))for(let U=0;U<B.__webglFramebuffer.length;U++)r.deleteFramebuffer(B.__webglFramebuffer[U]);else r.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&r.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let U=0;U<B.__webglColorRenderbuffer.length;U++)B.__webglColorRenderbuffer[U]&&r.deleteRenderbuffer(B.__webglColorRenderbuffer[U]);B.__webglDepthRenderbuffer&&r.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let b=z.textures;for(let U=0,M=b.length;U<M;U++){let L=n.get(b[U]);L.__webglTexture&&(r.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(b[U])}n.remove(z)})(A)}function I(w){let A=n.get(w);r.deleteTexture(A.__webglTexture);let z=w.source;delete d.get(z)[A.__cacheKey],a.memory.textures--}let N=0;function V(w,A){let z=n.get(w);if(w.isVideoTexture&&(function(B){let b=a.render.frame;h.get(B)!==b&&(h.set(B,b),B.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){let B=w.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void F(z,w,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+A)}let G={[Bn]:r.REPEAT,[qi]:r.CLAMP_TO_EDGE,[Ss]:r.MIRRORED_REPEAT},H={[Kt]:r.NEAREST,[lh]:r.NEAREST_MIPMAP_NEAREST,[Sr]:r.NEAREST_MIPMAP_LINEAR,[At]:r.LINEAR,[xs]:r.LINEAR_MIPMAP_NEAREST,[Cn]:r.LINEAR_MIPMAP_LINEAR},X={[zf]:r.NEVER,[jf]:r.ALWAYS,[kf]:r.LESS,[Hf]:r.LEQUAL,[Vf]:r.EQUAL,[Xf]:r.GEQUAL,[Gf]:r.GREATER,[Wf]:r.NOTEQUAL};function j(w,A){if(A.type!==rn||e.has("OES_texture_float_linear")!==!1||A.magFilter!==At&&A.magFilter!==xs&&A.magFilter!==Sr&&A.magFilter!==Cn&&A.minFilter!==At&&A.minFilter!==xs&&A.minFilter!==Sr&&A.minFilter!==Cn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,G[A.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,G[A.wrapT]),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,G[A.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,H[A.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,H[A.minFilter]),A.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,X[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Kt||A.minFilter!==Sr&&A.minFilter!==Cn||A.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");r.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function R(w,A){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,A.addEventListener("dispose",S));let B=A.source,b=d.get(B);b===void 0&&(b={},d.set(B,b));let U=(function(M){let L=[];return L.push(M.wrapS),L.push(M.wrapT),L.push(M.wrapR||0),L.push(M.magFilter),L.push(M.minFilter),L.push(M.anisotropy),L.push(M.internalFormat),L.push(M.format),L.push(M.type),L.push(M.generateMipmaps),L.push(M.premultiplyAlpha),L.push(M.flipY),L.push(M.unpackAlignment),L.push(M.colorSpace),L.join()})(A);if(U!==w.__cacheKey){b[U]===void 0&&(b[U]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),b[U].usedTimes++;let M=b[w.__cacheKey];M!==void 0&&(b[w.__cacheKey].usedTimes--,M.usedTimes===0&&I(A)),w.__cacheKey=U,w.__webglTexture=b[U].texture}return z}function F(w,A,z){let B=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(B=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(B=r.TEXTURE_3D);let b=R(w,A),U=A.source;t.bindTexture(B,w.__webglTexture,r.TEXTURE0+z);let M=n.get(U);if(U.version!==M.__version||b===!0){t.activeTexture(r.TEXTURE0+z);let L=He.getPrimaries(He.workingColorSpace),O=A.colorSpace===br?null:He.getPrimaries(A.colorSpace),K=A.colorSpace===br||L===O?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let k=v(A.image,!1,i.maxTextureSize);k=ie(A,k);let Q=s.convert(A.format,A.colorSpace),te=s.convert(A.type),ae,fe=_(A.internalFormat,Q,te,A.colorSpace,A.isVideoTexture);j(B,A);let pe=A.mipmaps,me=A.isVideoTexture!==!0,le=M.__version===void 0||b===!0,ge=U.dataReady,_e=T(A,k);if(A.isDepthTexture)fe=y(A.format===Nr,A.type),le&&(me?t.texStorage2D(r.TEXTURE_2D,1,fe,k.width,k.height):t.texImage2D(r.TEXTURE_2D,0,fe,k.width,k.height,0,Q,te,null));else if(A.isDataTexture)if(pe.length>0){me&&le&&t.texStorage2D(r.TEXTURE_2D,_e,fe,pe[0].width,pe[0].height);for(let ue=0,Te=pe.length;ue<Te;ue++)ae=pe[ue],me?ge&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,ae.width,ae.height,Q,te,ae.data):t.texImage2D(r.TEXTURE_2D,ue,fe,ae.width,ae.height,0,Q,te,ae.data);A.generateMipmaps=!1}else me?(le&&t.texStorage2D(r.TEXTURE_2D,_e,fe,k.width,k.height),ge&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,k.width,k.height,Q,te,k.data)):t.texImage2D(r.TEXTURE_2D,0,fe,k.width,k.height,0,Q,te,k.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){me&&le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,_e,fe,pe[0].width,pe[0].height,k.depth);for(let ue=0,Te=pe.length;ue<Te;ue++)if(ae=pe[ue],A.format!==Pn)if(Q!==null)if(me){if(ge)if(A.layerUpdates.size>0){let Le=Ad(ae.width,ae.height,A.format,A.type);for(let Ae of A.layerUpdates){let ve=ae.data.subarray(Ae*Le/ae.data.BYTES_PER_ELEMENT,(Ae+1)*Le/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,Ae,ae.width,ae.height,1,Q,ve)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,ae.width,ae.height,k.depth,Q,ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ue,fe,ae.width,ae.height,k.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?ge&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,ae.width,ae.height,k.depth,Q,te,ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ue,fe,ae.width,ae.height,k.depth,0,Q,te,ae.data)}else{me&&le&&t.texStorage2D(r.TEXTURE_2D,_e,fe,pe[0].width,pe[0].height);for(let ue=0,Te=pe.length;ue<Te;ue++)ae=pe[ue],A.format!==Pn?Q!==null?me?ge&&t.compressedTexSubImage2D(r.TEXTURE_2D,ue,0,0,ae.width,ae.height,Q,ae.data):t.compressedTexImage2D(r.TEXTURE_2D,ue,fe,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?ge&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,ae.width,ae.height,Q,te,ae.data):t.texImage2D(r.TEXTURE_2D,ue,fe,ae.width,ae.height,0,Q,te,ae.data)}else if(A.isDataArrayTexture)if(me){if(le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,_e,fe,k.width,k.height,k.depth),ge)if(A.layerUpdates.size>0){let ue=Ad(k.width,k.height,A.format,A.type);for(let Te of A.layerUpdates){let Le=k.data.subarray(Te*ue/k.data.BYTES_PER_ELEMENT,(Te+1)*ue/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Te,k.width,k.height,1,Q,te,Le)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,Q,te,k.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,fe,k.width,k.height,k.depth,0,Q,te,k.data);else if(A.isData3DTexture)me?(le&&t.texStorage3D(r.TEXTURE_3D,_e,fe,k.width,k.height,k.depth),ge&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,Q,te,k.data)):t.texImage3D(r.TEXTURE_3D,0,fe,k.width,k.height,k.depth,0,Q,te,k.data);else if(A.isFramebufferTexture){if(le)if(me)t.texStorage2D(r.TEXTURE_2D,_e,fe,k.width,k.height);else{let ue=k.width,Te=k.height;for(let Le=0;Le<_e;Le++)t.texImage2D(r.TEXTURE_2D,Le,fe,ue,Te,0,Q,te,null),ue>>=1,Te>>=1}}else if(pe.length>0){if(me&&le){let ue=se(pe[0]);t.texStorage2D(r.TEXTURE_2D,_e,fe,ue.width,ue.height)}for(let ue=0,Te=pe.length;ue<Te;ue++)ae=pe[ue],me?ge&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,Q,te,ae):t.texImage2D(r.TEXTURE_2D,ue,fe,Q,te,ae);A.generateMipmaps=!1}else if(me){if(le){let ue=se(k);t.texStorage2D(r.TEXTURE_2D,_e,fe,ue.width,ue.height)}ge&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Q,te,k)}else t.texImage2D(r.TEXTURE_2D,0,fe,Q,te,k);m(A)&&x(B),M.__version=U.version,A.onUpdate&&A.onUpdate(A)}w.__version=A.version}function q(w,A,z,B,b,U){let M=s.convert(z.format,z.colorSpace),L=s.convert(z.type),O=_(z.internalFormat,M,L,z.colorSpace),K=n.get(A),k=n.get(z);if(k.__renderTarget=A,!K.__hasExternalTextures){let Q=Math.max(1,A.width>>U),te=Math.max(1,A.height>>U);b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?t.texImage3D(b,U,O,Q,te,A.depth,0,M,L,null):t.texImage2D(b,U,O,Q,te,0,M,L,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),$(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,B,b,k.__webglTexture,0,Y(A)):(b===r.TEXTURE_2D||b>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,B,b,k.__webglTexture,U),t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(w,A,z){if(r.bindRenderbuffer(r.RENDERBUFFER,w),A.depthBuffer){let B=A.depthTexture,b=B&&B.isDepthTexture?B.type:null,U=y(A.stencilBuffer,b),M=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=Y(A);$(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,L,U,A.width,A.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,L,U,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,U,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,w)}else{let B=A.textures;for(let b=0;b<B.length;b++){let U=B[b],M=s.convert(U.format,U.colorSpace),L=s.convert(U.type),O=_(U.internalFormat,M,L,U.colorSpace),K=Y(A);z&&$(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,K,O,A.width,A.height):$(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,K,O,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,O,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ne(w){let A=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==w.depthTexture){let B=w.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),B){let b=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,B.removeEventListener("dispose",b)};B.addEventListener("dispose",b),A.__depthDisposeCallback=b}A.__boundDepthTexture=B}if(w.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(B,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,B),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(b.depthTexture);U.__renderTarget=b,U.__webglTexture&&b.depthTexture.image.width===b.width&&b.depthTexture.image.height===b.height||(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);let M=U.__webglTexture,L=Y(b);if(b.depthTexture.format===Ts)$(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0);else{if(b.depthTexture.format!==Nr)throw new Error("Unknown depthTexture format");$(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0)}})(A.__webglFramebuffer,w)}else if(z){A.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[B]),A.__webglDepthbuffer[B]===void 0)A.__webglDepthbuffer[B]=r.createRenderbuffer(),W(A.__webglDepthbuffer[B],w,!1);else{let b=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=A.__webglDepthbuffer[B];r.bindRenderbuffer(r.RENDERBUFFER,U),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,U)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),W(A.__webglDepthbuffer,w,!1);else{let B=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,b=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,b),r.framebufferRenderbuffer(r.FRAMEBUFFER,B,r.RENDERBUFFER,b)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let ce=[],D=[];function Y(w){return Math.min(i.maxSamples,w.samples)}function $(w){let A=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ie(w,A){let z=w.colorSpace,B=w.format,b=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==kt&&z!==br&&(He.getTransfer(z)===Qe?B===Pn&&b===zn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}function se(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=N;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),N+=1,w},this.resetTextureUnits=function(){N=0},this.setTexture2D=V,this.setTexture2DArray=function(w,A){let z=n.get(w);w.version>0&&z.__version!==w.version?F(z,w,A):t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+A)},this.setTexture3D=function(w,A){let z=n.get(w);w.version>0&&z.__version!==w.version?F(z,w,A):t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+A)},this.setTextureCube=function(w,A){let z=n.get(w);w.version>0&&z.__version!==w.version?(function(B,b,U){if(b.image.length!==6)return;let M=R(B,b),L=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+U);let O=n.get(L);if(L.version!==O.__version||M===!0){t.activeTexture(r.TEXTURE0+U);let K=He.getPrimaries(He.workingColorSpace),k=b.colorSpace===br?null:He.getPrimaries(b.colorSpace),Q=b.colorSpace===br||K===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let te=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,fe=[];for(let ve=0;ve<6;ve++)fe[ve]=te||ae?ae?b.image[ve].image:b.image[ve]:v(b.image[ve],!0,i.maxCubemapSize),fe[ve]=ie(b,fe[ve]);let pe=fe[0],me=s.convert(b.format,b.colorSpace),le=s.convert(b.type),ge=_(b.internalFormat,me,le,b.colorSpace),_e=b.isVideoTexture!==!0,ue=O.__version===void 0||M===!0,Te=L.dataReady,Le,Ae=T(b,pe);if(j(r.TEXTURE_CUBE_MAP,b),te){_e&&ue&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ae,ge,pe.width,pe.height);for(let ve=0;ve<6;ve++){Le=fe[ve].mipmaps;for(let Pe=0;Pe<Le.length;Pe++){let Be=Le[Pe];b.format!==Pn?me!==null?_e?Te&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe,0,0,Be.width,Be.height,me,Be.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe,ge,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe,0,0,Be.width,Be.height,me,le,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe,ge,Be.width,Be.height,0,me,le,Be.data)}}}else{if(Le=b.mipmaps,_e&&ue){Le.length>0&&Ae++;let ve=se(fe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ae,ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(ae){_e?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,fe[ve].width,fe[ve].height,me,le,fe[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,fe[ve].width,fe[ve].height,0,me,le,fe[ve].data);for(let Pe=0;Pe<Le.length;Pe++){let Be=Le[Pe].image[ve].image;_e?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe+1,0,0,Be.width,Be.height,me,le,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe+1,ge,Be.width,Be.height,0,me,le,Be.data)}}else{_e?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,me,le,fe[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,me,le,fe[ve]);for(let Pe=0;Pe<Le.length;Pe++){let Be=Le[Pe];_e?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe+1,0,0,me,le,Be.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe+1,ge,me,le,Be.image[ve])}}}m(b)&&x(r.TEXTURE_CUBE_MAP),O.__version=L.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version})(z,w,A):t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+A)},this.rebindTextures=function(w,A,z){let B=n.get(w);A!==void 0&&q(B.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&ne(w)},this.setupRenderTarget=function(w){let A=w.texture,z=n.get(w),B=n.get(A);w.addEventListener("dispose",P);let b=w.textures,U=w.isWebGLCubeRenderTarget===!0,M=b.length>1;if(M||(B.__webglTexture===void 0&&(B.__webglTexture=r.createTexture()),B.__version=A.version,a.memory.textures++),U){z.__webglFramebuffer=[];for(let L=0;L<6;L++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[L]=[];for(let O=0;O<A.mipmaps.length;O++)z.__webglFramebuffer[L][O]=r.createFramebuffer()}else z.__webglFramebuffer[L]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let L=0;L<A.mipmaps.length;L++)z.__webglFramebuffer[L]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(M)for(let L=0,O=b.length;L<O;L++){let K=n.get(b[L]);K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&$(w)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let L=0;L<b.length;L++){let O=b[L];z.__webglColorRenderbuffer[L]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[L]);let K=s.convert(O.format,O.colorSpace),k=s.convert(O.type),Q=_(O.internalFormat,K,k,O.colorSpace,w.isXRRenderTarget===!0),te=Y(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,te,Q,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+L,r.RENDERBUFFER,z.__webglColorRenderbuffer[L])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),W(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(U){t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture),j(r.TEXTURE_CUBE_MAP,A);for(let L=0;L<6;L++)if(A.mipmaps&&A.mipmaps.length>0)for(let O=0;O<A.mipmaps.length;O++)q(z.__webglFramebuffer[L][O],w,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,O);else q(z.__webglFramebuffer[L],w,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);m(A)&&x(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(M){for(let L=0,O=b.length;L<O;L++){let K=b[L],k=n.get(K);t.bindTexture(r.TEXTURE_2D,k.__webglTexture),j(r.TEXTURE_2D,K),q(z.__webglFramebuffer,w,K,r.COLOR_ATTACHMENT0+L,r.TEXTURE_2D,0),m(K)&&x(r.TEXTURE_2D)}t.unbindTexture()}else{let L=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(L=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,B.__webglTexture),j(L,A),A.mipmaps&&A.mipmaps.length>0)for(let O=0;O<A.mipmaps.length;O++)q(z.__webglFramebuffer[O],w,A,r.COLOR_ATTACHMENT0,L,O);else q(z.__webglFramebuffer,w,A,r.COLOR_ATTACHMENT0,L,0);m(A)&&x(L),t.unbindTexture()}w.depthBuffer&&ne(w)},this.updateRenderTargetMipmap=function(w){let A=w.textures;for(let z=0,B=A.length;z<B;z++){let b=A[z];if(m(b)){let U=g(w),M=n.get(b).__webglTexture;t.bindTexture(U,M),x(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if($(w)===!1){let A=w.textures,z=w.width,B=w.height,b=r.COLOR_BUFFER_BIT,U=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,M=n.get(w),L=A.length>1;if(L)for(let O=0;O<A.length;O++)t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+O,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+O,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let O=0;O<A.length;O++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(b|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(b|=r.STENCIL_BUFFER_BIT)),L){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,M.__webglColorRenderbuffer[O]);let K=n.get(A[O]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,K,0)}r.blitFramebuffer(0,0,z,B,0,0,z,B,b,r.NEAREST),l===!0&&(ce.length=0,D.length=0,ce.push(r.COLOR_ATTACHMENT0+O),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ce.push(U),D.push(U),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),L)for(let O=0;O<A.length;O++){t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+O,r.RENDERBUFFER,M.__webglColorRenderbuffer[O]);let K=n.get(A[O]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+O,r.TEXTURE_2D,K,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let A=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=q,this.useMultisampledRTT=$}function Ng(r,e){return{convert:function(t,n=""){let i,s=He.getTransfer(n);if(t===zn)return r.UNSIGNED_BYTE;if(t===hh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===uh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===np)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===ep)return r.BYTE;if(t===tp)return r.SHORT;if(t===ws)return r.UNSIGNED_SHORT;if(t===ch)return r.INT;if(t===In)return r.UNSIGNED_INT;if(t===rn)return r.FLOAT;if(t===$i)return r.HALF_FLOAT;if(t===ip)return r.ALPHA;if(t===rp)return r.RGB;if(t===Pn)return r.RGBA;if(t===sp)return r.LUMINANCE;if(t===ap)return r.LUMINANCE_ALPHA;if(t===Ts)return r.DEPTH_COMPONENT;if(t===Nr)return r.DEPTH_STENCIL;if(t===Qi)return r.RED;if(t===dh)return r.RED_INTEGER;if(t===go)return r.RG;if(t===ph)return r.RG_INTEGER;if(t===fh)return r.RGBA_INTEGER;if(t===Oa||t===Fa||t===Ba||t===za)if(s===Qe){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Oa)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Fa)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ba)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===za)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Oa)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Fa)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ba)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===za)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===kl||t===Vl||t===Hl||t===Gl){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===kl)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Vl)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Hl)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Gl)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Wl||t===Xl||t===jl){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Wl||t===Xl)return s===Qe?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===jl)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===ql||t===Yl||t===Zl||t===Kl||t===Jl||t===$l||t===Ql||t===ec||t===tc||t===nc||t===ic||t===rc||t===sc||t===ac){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===ql)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Yl)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Zl)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Kl)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Jl)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===$l)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ql)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===ec)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===tc)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===nc)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ic)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===rc)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===sc)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===ac)return s===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ka||t===oc||t===lc){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===ka)return s===Qe?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===oc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===lc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===op||t===cc||t===hc||t===uc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===ka)return i.COMPRESSED_RED_RGTC1_EXT;if(t===cc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===hc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===uc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Lr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Ec=class extends dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},fn=class extends rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new It;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Et({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cc=class extends ii{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=new Rc,m=t.getContextAttributes(),x=null,g=null,_=[],y=[],T=new he,S=null,P=new dt;P.viewport=new Ye;let I=new dt;I.viewport=new Ye;let N=[P,I],V=new Ec,G=null,H=null;function X(D){let Y=y.indexOf(D.inputSource);if(Y===-1)return;let $=_[Y];$!==void 0&&($.update(D.inputSource,D.frame,c||a),$.dispatchEvent({type:D.type,data:D.inputSource}))}function j(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",R);for(let D=0;D<_.length;D++){let Y=y[D];Y!==null&&(y[D]=null,_[D].disconnect(Y))}G=null,H=null,v.reset(),e.setRenderTarget(x),p=null,d=null,u=null,i=null,g=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function R(D){for(let Y=0;Y<D.removed.length;Y++){let $=D.removed[Y],ie=y.indexOf($);ie>=0&&(y[ie]=null,_[ie].disconnect($))}for(let Y=0;Y<D.added.length;Y++){let $=D.added[Y],ie=y.indexOf($);if(ie===-1){for(let w=0;w<_.length;w++){if(w>=y.length){y.push($),ie=w;break}if(y[w]===null){y[w]=$,ie=w;break}}if(ie===-1)break}let se=_[ie];se&&se.connect($)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let Y=_[D];return Y===void 0&&(Y=new ys,_[D]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(D){let Y=_[D];return Y===void 0&&(Y=new ys,_[D]=Y),Y.getGripSpace()},this.getHand=function(D){let Y=_[D];return Y===void 0&&(Y=new ys,_[D]=Y),Y.getHandSpace()},this.setFramebufferScaleFactor=function(D){s=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(D){if(i=D,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",j),i.addEventListener("inputsourceschange",R),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){let Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,Y),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Jt(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,$=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?Nr:Ts,$=m.stencil?Lr:In);let se={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(se),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new Jt(d.textureWidth,d.textureHeight,{format:Pn,type:zn,depthTexture:new Ai(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let F=new E,q=new E;function W(D,Y){Y===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(Y.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(i===null)return;let Y=D.near,$=D.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&($=v.depthFar)),V.near=I.near=P.near=Y,V.far=I.far=P.far=$,G===V.near&&H===V.far||(i.updateRenderState({depthNear:V.near,depthFar:V.far}),G=V.near,H=V.far),P.layers.mask=2|D.layers.mask,I.layers.mask=4|D.layers.mask,V.layers.mask=P.layers.mask|I.layers.mask;let ie=D.parent,se=V.cameras;W(V,ie);for(let w=0;w<se.length;w++)W(se[w],ie);se.length===2?(function(w,A,z){F.setFromMatrixPosition(A.matrixWorld),q.setFromMatrixPosition(z.matrixWorld);let B=F.distanceTo(q),b=A.projectionMatrix.elements,U=z.projectionMatrix.elements,M=b[14]/(b[10]-1),L=b[14]/(b[10]+1),O=(b[9]+1)/b[5],K=(b[9]-1)/b[5],k=(b[8]-1)/b[0],Q=(U[8]+1)/U[0],te=M*k,ae=M*Q,fe=B/(-k+Q),pe=fe*-k;if(A.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(pe),w.translateZ(fe),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),b[10]===-1)w.projectionMatrix.copy(A.projectionMatrix),w.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let me=M+fe,le=L+fe,ge=te-pe,_e=ae+(B-pe),ue=O*L/le*me,Te=K*L/le*me;w.projectionMatrix.makePerspective(ge,_e,ue,Te,me,le),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(V,P,I):V.projectionMatrix.copy(P.projectionMatrix),(function(w,A,z){z===null?w.matrix.copy(A.matrixWorld):(w.matrix.copy(z.matrixWorld),w.matrix.invert(),w.matrix.multiply(A.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(A.projectionMatrix),w.projectionMatrixInverse.copy(A.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Fr*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(D,V,ie)},this.getCamera=function(){return V},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)};let ne=null,ce=new dp;ce.setAnimationLoop((function(D,Y){if(h=Y.getViewerPose(c||a),f=Y,h!==null){let $=h.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let ie=!1;$.length!==V.cameras.length&&(V.cameras.length=0,ie=!0);for(let w=0;w<$.length;w++){let A=$[w],z=null;if(p!==null)z=p.getViewport(A);else{let b=u.getViewSubImage(d,A);z=b.viewport,w===0&&(e.setRenderTargetTextures(g,b.colorTexture,d.ignoreDepthValues?void 0:b.depthStencilTexture),e.setRenderTarget(g))}let B=N[w];B===void 0&&(B=new dt,B.layers.enable(w),B.viewport=new Ye,N[w]=B),B.matrix.fromArray(A.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(A.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(z.x,z.y,z.width,z.height),w===0&&(V.matrix.copy(B.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ie===!0&&V.cameras.push(B)}let se=i.enabledFeatures;if(se&&se.includes("depth-sensing")){let w=u.getDepthInformation($[0]);w&&w.isValid&&w.texture&&v.init(e,w,i.renderState)}}for(let $=0;$<_.length;$++){let ie=y[$],se=_[$];ie!==null&&se!==void 0&&se.update(ie,Y,c||a)}ne&&ne(D,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),f=null})),this.setAnimationLoop=function(D){ne=D},this.dispose=function(){}}},Wi=new vn,Dg=new be;function Og(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,Wi.copy(l),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),i.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Wi)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,up(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Fg(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let v=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let x=f[m];if(typeof v=="number"||typeof v=="boolean"){if(x!==v)return f[m]=v,!0}else if(x.equals(v)===!1)return x.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let x=m.uniforms,g=0,_=16;for(let T=0,S=x.length;T<S;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let I=0,N=P.length;I<N;I++){let V=P[I],G=Array.isArray(V.value)?V.value:[V.value];for(let H=0,X=G.length;H<X;H++){let j=c(G[H]),R=g%_,F=R%j.boundary,q=R+F;g+=F,q!==0&&_-q<j.storage&&(g+=_-q),V.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=g,g+=j.storage}}}let y=g%_;y>0&&(g+=_-y),m.__size=g,m.__cache={}})(u),p=(function(m){let x=(function(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=x;let g=r.createBuffer(),_=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,_,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,g),g})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let v=e.render.frame;s[u.id]!==v&&((function(m){let x=i[m.id],g=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let y=0,T=g.length;y<T;y++){let S=Array.isArray(g[y])?g[y]:[g[y]];for(let P=0,I=S.length;P<I;P++){let N=S[P];if(l(N,y,P,_)===!0){let V=N.__offset,G=Array.isArray(N.value)?N.value:[N.value],H=0;for(let X=0;X<G.length;X++){let j=G[X],R=c(j);typeof j=="number"||typeof j=="boolean"?(N.__data[0]=j,r.bufferSubData(r.UNIFORM_BUFFER,V+H,N.__data)):j.isMatrix3?(N.__data[0]=j.elements[0],N.__data[1]=j.elements[1],N.__data[2]=j.elements[2],N.__data[3]=0,N.__data[4]=j.elements[3],N.__data[5]=j.elements[4],N.__data[6]=j.elements[5],N.__data[7]=0,N.__data[8]=j.elements[6],N.__data[9]=j.elements[7],N.__data[10]=j.elements[8],N.__data[11]=0):(j.toArray(N.__data,H),H+=R.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,N.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var Za=class{constructor(e={}){let{canvas:t=qf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),v=new Int32Array(4),m=null,x=null,g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,T=!1,S=0,P=0,I=null,N=-1,V=null,G=new Ye,H=new Ye,X=null,j=new Se(0),R=0,F=t.width,q=t.height,W=1,ne=null,ce=null,D=new Ye(0,0,F,q),Y=new Ye(0,0,F,q),$=!1,ie=new Vr,se=!1,w=!1,A=new be,z=new be,B=new E,b=new Ye,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M=!1;function L(){return I===null?W:1}let O,K,k,Q,te,ae,fe,pe,me,le,ge,_e,ue,Te,Le,Ae,ve,Pe,Be,bt,Ft,St,Gt,Wt,Z=n;function Mn(C,J){return t.getContext(C,J)}try{let C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ea,!1),t.addEventListener("webglcontextrestored",ui,!1),t.addEventListener("webglcontextcreationerror",di,!1),Z===null){let J="webgl2";if(Z=Mn(J,C),Z===null)throw Mn(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function ar(){O=new xm(Z),O.init(),St=new Ng(Z,O),K=new fm(Z,O,e,St),k=new Ig(Z,O),K.reverseDepthBuffer&&d&&k.buffers.depth.setReversed(!0),Q=new Mm(Z),te=new Mg,ae=new Lg(Z,O,k,te,K,St,Q),fe=new gm(y),pe=new vm(y),me=new cm(Z),Gt=new dm(Z,me),le=new _m(Z,me,Q,Gt),ge=new Sm(Z,le,me,Q),Be=new bm(Z,K,ae),Ae=new mm(te),_e=new yg(y,fe,pe,O,K,Gt,Ae),ue=new Og(y,te),Te=new Sg,Le=new Rg(O),Pe=new um(y,fe,pe,k,ge,p,l),ve=new Cg(y,ge,K),Wt=new Fg(Z,Q,K,k),bt=new pm(Z,O,Q),Ft=new ym(Z,O,Q),Q.programs=_e.programs,y.capabilities=K,y.extensions=O,y.properties=te,y.renderLists=Te,y.shadowMap=ve,y.state=k,y.info=Q}ar();let mt=new Cc(y,Z);function ea(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ui(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=Q.autoReset,J=ve.enabled,re=ve.autoUpdate,oe=ve.needsUpdate,ee=ve.type;ar(),Q.autoReset=C,ve.enabled=J,ve.autoUpdate=re,ve.needsUpdate=oe,ve.type=ee}function di(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Yn(C){let J=C.target;J.removeEventListener("dispose",Yn),(function(re){(function(oe){let ee=te.get(oe).programs;ee!==void 0&&(ee.forEach((function(de){_e.releaseProgram(de)})),oe.isShaderMaterial&&_e.releaseShaderCache(oe))})(re),te.remove(re)})(J)}function rs(C,J,re){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=1,C.needsUpdate=!0,na(C,J,re),C.side=0,C.needsUpdate=!0,na(C,J,re),C.side=2):na(C,J,re)}this.xr=mt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let C=O.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=O.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(F,q,!1))},this.getSize=function(C){return C.set(F,q)},this.setSize=function(C,J,re=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(F=C,q=J,t.width=Math.floor(C*W),t.height=Math.floor(J*W),re===!0&&(t.style.width=C+"px",t.style.height=J+"px"),this.setViewport(0,0,C,J))},this.getDrawingBufferSize=function(C){return C.set(F*W,q*W).floor()},this.setDrawingBufferSize=function(C,J,re){F=C,q=J,W=re,t.width=Math.floor(C*re),t.height=Math.floor(J*re),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(G)},this.getViewport=function(C){return C.copy(D)},this.setViewport=function(C,J,re,oe){C.isVector4?D.set(C.x,C.y,C.z,C.w):D.set(C,J,re,oe),k.viewport(G.copy(D).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(Y)},this.setScissor=function(C,J,re,oe){C.isVector4?Y.set(C.x,C.y,C.z,C.w):Y.set(C,J,re,oe),k.scissor(H.copy(Y).multiplyScalar(W).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(C){k.setScissorTest($=C)},this.setOpaqueSort=function(C){ne=C},this.setTransparentSort=function(C){ce=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(C=!0,J=!0,re=!0){let oe=0;if(C){let ee=!1;if(I!==null){let de=I.texture.format;ee=de===fh||de===ph||de===dh}if(ee){let de=I.texture.type,ye=de===zn||de===In||de===ws||de===Lr||de===hh||de===uh,Me=Pe.getClearColor(),Ee=Pe.getClearAlpha(),Ne=Me.r,De=Me.g,Re=Me.b;ye?(f[0]=Ne,f[1]=De,f[2]=Re,f[3]=Ee,Z.clearBufferuiv(Z.COLOR,0,f)):(v[0]=Ne,v[1]=De,v[2]=Re,v[3]=Ee,Z.clearBufferiv(Z.COLOR,0,v))}else oe|=Z.COLOR_BUFFER_BIT}J&&(oe|=Z.DEPTH_BUFFER_BIT),re&&(oe|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ea,!1),t.removeEventListener("webglcontextrestored",ui,!1),t.removeEventListener("webglcontextcreationerror",di,!1),Te.dispose(),Le.dispose(),te.dispose(),fe.dispose(),pe.dispose(),ge.dispose(),Gt.dispose(),Wt.dispose(),_e.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Su),mt.removeEventListener("sessionend",wu),Oi.stop()},this.renderBufferDirect=function(C,J,re,oe,ee,de){J===null&&(J=U);let ye=ee.isMesh&&ee.matrixWorld.determinant()<0,Me=(function(We,Xt,Pt,Fe,Ie){Xt.isScene!==!0&&(Xt=U),ae.resetTextureUnits();let bn=Xt.fog,qo=Fe.isMeshStandardMaterial?Xt.environment:null,ss=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:kt,or=(Fe.isMeshStandardMaterial?pe:fe).get(Fe.envMap||qo),Yo=Fe.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,Zo=!!Pt.attributes.tangent&&(!!Fe.normalMap||Fe.anisotropy>0),Ko=!!Pt.morphAttributes.position,pi=!!Pt.morphAttributes.normal,hf=!!Pt.morphAttributes.color,Pu=0;Fe.toneMapped&&(I!==null&&I.isXRRenderTarget!==!0||(Pu=y.toneMapping));let Iu=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,uf=Iu!==void 0?Iu.length:0,Ve=te.get(Fe),df=x.state.lights;if(se===!0&&(w===!0||We!==V)){let dn=We===V&&Fe.id===N;Ae.setState(Fe,We,dn)}let Sn=!1;Fe.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==df.state.version||Ve.outputColorSpace!==ss||Ie.isBatchedMesh&&Ve.batching===!1?Sn=!0:Ie.isBatchedMesh||Ve.batching!==!0?Ie.isBatchedMesh&&Ve.batchingColor===!0&&Ie.colorTexture===null||Ie.isBatchedMesh&&Ve.batchingColor===!1&&Ie.colorTexture!==null||Ie.isInstancedMesh&&Ve.instancing===!1?Sn=!0:Ie.isInstancedMesh||Ve.instancing!==!0?Ie.isSkinnedMesh&&Ve.skinning===!1?Sn=!0:Ie.isSkinnedMesh||Ve.skinning!==!0?Ie.isInstancedMesh&&Ve.instancingColor===!0&&Ie.instanceColor===null||Ie.isInstancedMesh&&Ve.instancingColor===!1&&Ie.instanceColor!==null||Ie.isInstancedMesh&&Ve.instancingMorph===!0&&Ie.morphTexture===null||Ie.isInstancedMesh&&Ve.instancingMorph===!1&&Ie.morphTexture!==null||Ve.envMap!==or||Fe.fog===!0&&Ve.fog!==bn?Sn=!0:Ve.numClippingPlanes===void 0||Ve.numClippingPlanes===Ae.numPlanes&&Ve.numIntersection===Ae.numIntersection?(Ve.vertexAlphas!==Yo||Ve.vertexTangents!==Zo||Ve.morphTargets!==Ko||Ve.morphNormals!==pi||Ve.morphColors!==hf||Ve.toneMapping!==Pu||Ve.morphTargetsCount!==uf)&&(Sn=!0):Sn=!0:Sn=!0:Sn=!0:Sn=!0:(Sn=!0,Ve.__version=Fe.version);let Fi=Ve.currentProgram;Sn===!0&&(Fi=na(Fe,Xt,Ie));let Lu=!1,as=!1,Jo=!1,ht=Fi.getUniforms(),fi=Ve.uniforms;if(k.useProgram(Fi.program)&&(Lu=!0,as=!0,Jo=!0),Fe.id!==N&&(N=Fe.id,as=!0),Lu||V!==We){k.buffers.depth.getReversed()?(A.copy(We.projectionMatrix),(function(Bi){let it=Bi.elements;it[2]=.5*it[2]+.5*it[3],it[6]=.5*it[6]+.5*it[7],it[10]=.5*it[10]+.5*it[11],it[14]=.5*it[14]+.5*it[15]})(A),(function(Bi){let it=Bi.elements;it[11]===-1?(it[10]=-it[10]-1,it[14]=-it[14]):(it[10]=-it[10],it[14]=1-it[14])})(A),ht.setValue(Z,"projectionMatrix",A)):ht.setValue(Z,"projectionMatrix",We.projectionMatrix),ht.setValue(Z,"viewMatrix",We.matrixWorldInverse);let dn=ht.map.cameraPosition;dn!==void 0&&dn.setValue(Z,B.setFromMatrixPosition(We.matrixWorld)),K.logarithmicDepthBuffer&&ht.setValue(Z,"logDepthBufFC",2/(Math.log(We.far+1)/Math.LN2)),(Fe.isMeshPhongMaterial||Fe.isMeshToonMaterial||Fe.isMeshLambertMaterial||Fe.isMeshBasicMaterial||Fe.isMeshStandardMaterial||Fe.isShaderMaterial)&&ht.setValue(Z,"isOrthographic",We.isOrthographicCamera===!0),V!==We&&(V=We,as=!0,Jo=!0)}if(Ie.isSkinnedMesh){ht.setOptional(Z,Ie,"bindMatrix"),ht.setOptional(Z,Ie,"bindMatrixInverse");let dn=Ie.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ht.setValue(Z,"boneTexture",dn.boneTexture,ae))}Ie.isBatchedMesh&&(ht.setOptional(Z,Ie,"batchingTexture"),ht.setValue(Z,"batchingTexture",Ie._matricesTexture,ae),ht.setOptional(Z,Ie,"batchingIdTexture"),ht.setValue(Z,"batchingIdTexture",Ie._indirectTexture,ae),ht.setOptional(Z,Ie,"batchingColorTexture"),Ie._colorsTexture!==null&&ht.setValue(Z,"batchingColorTexture",Ie._colorsTexture,ae));let $o=Pt.morphAttributes;$o.position===void 0&&$o.normal===void 0&&$o.color===void 0||Be.update(Ie,Pt,Fi),(as||Ve.receiveShadow!==Ie.receiveShadow)&&(Ve.receiveShadow=Ie.receiveShadow,ht.setValue(Z,"receiveShadow",Ie.receiveShadow)),Fe.isMeshGouraudMaterial&&Fe.envMap!==null&&(fi.envMap.value=or,fi.flipEnvMap.value=or.isCubeTexture&&or.isRenderTargetTexture===!1?-1:1),Fe.isMeshStandardMaterial&&Fe.envMap===null&&Xt.environment!==null&&(fi.envMapIntensity.value=Xt.environmentIntensity),as&&(ht.setValue(Z,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&(wn=Jo,(On=fi).ambientLightColor.needsUpdate=wn,On.lightProbe.needsUpdate=wn,On.directionalLights.needsUpdate=wn,On.directionalLightShadows.needsUpdate=wn,On.pointLights.needsUpdate=wn,On.pointLightShadows.needsUpdate=wn,On.spotLights.needsUpdate=wn,On.spotLightShadows.needsUpdate=wn,On.rectAreaLights.needsUpdate=wn,On.hemisphereLights.needsUpdate=wn),bn&&Fe.fog===!0&&ue.refreshFogUniforms(fi,bn),ue.refreshMaterialUniforms(fi,Fe,W,q,x.state.transmissionRenderTarget[We.id]),Cr.upload(Z,Ru(Ve),fi,ae));var On,wn;if(Fe.isShaderMaterial&&Fe.uniformsNeedUpdate===!0&&(Cr.upload(Z,Ru(Ve),fi,ae),Fe.uniformsNeedUpdate=!1),Fe.isSpriteMaterial&&ht.setValue(Z,"center",Ie.center),ht.setValue(Z,"modelViewMatrix",Ie.modelViewMatrix),ht.setValue(Z,"normalMatrix",Ie.normalMatrix),ht.setValue(Z,"modelMatrix",Ie.matrixWorld),Fe.isShaderMaterial||Fe.isRawShaderMaterial){let dn=Fe.uniformsGroups;for(let Bi=0,it=dn.length;Bi<it;Bi++){let Nu=dn[Bi];Wt.update(Nu,Fi),Wt.bind(Nu,Fi)}}return Fi})(C,J,re,oe,ee);k.setMaterial(oe,ye);let Ee=re.index,Ne=1;if(oe.wireframe===!0){if(Ee=le.getWireframeAttribute(re),Ee===void 0)return;Ne=2}let De=re.drawRange,Re=re.attributes.position,ze=De.start*Ne,lt=(De.start+De.count)*Ne;de!==null&&(ze=Math.max(ze,de.start*Ne),lt=Math.min(lt,(de.start+de.count)*Ne)),Ee!==null?(ze=Math.max(ze,0),lt=Math.min(lt,Ee.count)):Re!=null&&(ze=Math.max(ze,0),lt=Math.min(lt,Re.count));let tt=lt-ze;if(tt<0||tt===1/0)return;let gt;Gt.setup(ee,oe,Me,re,Ee);let nt=bt;if(Ee!==null&&(gt=me.get(Ee),nt=Ft,nt.setIndex(gt)),ee.isMesh)oe.wireframe===!0?(k.setLineWidth(oe.wireframeLinewidth*L()),nt.setMode(Z.LINES)):nt.setMode(Z.TRIANGLES);else if(ee.isLine){let We=oe.linewidth;We===void 0&&(We=1),k.setLineWidth(We*L()),ee.isLineSegments?nt.setMode(Z.LINES):ee.isLineLoop?nt.setMode(Z.LINE_LOOP):nt.setMode(Z.LINE_STRIP)}else ee.isPoints?nt.setMode(Z.POINTS):ee.isSprite&&nt.setMode(Z.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)nt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))nt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let We=ee._multiDrawStarts,Xt=ee._multiDrawCounts,Pt=ee._multiDrawCount,Fe=Ee?me.get(Ee).bytesPerElement:1,Ie=te.get(oe).currentProgram.getUniforms();for(let bn=0;bn<Pt;bn++)Ie.setValue(Z,"_gl_DrawID",bn),nt.render(We[bn]/Fe,Xt[bn])}else if(ee.isInstancedMesh)nt.renderInstances(ze,tt,ee.count);else if(re.isInstancedBufferGeometry){let We=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Xt=Math.min(re.instanceCount,We);nt.renderInstances(ze,tt,Xt)}else nt.render(ze,tt)},this.compile=function(C,J,re=null){re===null&&(re=C),x=Le.get(re),x.init(J),_.push(x),re.traverseVisible((function(ee){ee.isLight&&ee.layers.test(J.layers)&&(x.pushLight(ee),ee.castShadow&&x.pushShadow(ee))})),C!==re&&C.traverseVisible((function(ee){ee.isLight&&ee.layers.test(J.layers)&&(x.pushLight(ee),ee.castShadow&&x.pushShadow(ee))})),x.setupLights();let oe=new Set;return C.traverse((function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let de=ee.material;if(de)if(Array.isArray(de))for(let ye=0;ye<de.length;ye++){let Me=de[ye];rs(Me,re,ee),oe.add(Me)}else rs(de,re,ee),oe.add(de)})),_.pop(),x=null,oe},this.compileAsync=function(C,J,re=null){let oe=this.compile(C,J,re);return new Promise((ee=>{function de(){oe.forEach((function(ye){te.get(ye).currentProgram.isReady()&&oe.delete(ye)})),oe.size!==0?setTimeout(de,10):ee(C)}O.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)}))};let Xo=null;function Su(){Oi.stop()}function wu(){Oi.start()}let Oi=new dp;function jo(C,J,re,oe){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ie.intersectsSprite(C)){oe&&b.setFromMatrixPosition(C.matrixWorld).applyMatrix4(z);let de=ge.update(C),ye=C.material;ye.visible&&m.push(C,de,ye,re,b.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ie.intersectsObject(C))){let de=ge.update(C),ye=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),b.copy(C.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),b.copy(de.boundingSphere.center)),b.applyMatrix4(C.matrixWorld).applyMatrix4(z)),Array.isArray(ye)){let Me=de.groups;for(let Ee=0,Ne=Me.length;Ee<Ne;Ee++){let De=Me[Ee],Re=ye[De.materialIndex];Re&&Re.visible&&m.push(C,de,Re,re,b.z,De)}}else ye.visible&&m.push(C,de,ye,re,b.z,null)}}let ee=C.children;for(let de=0,ye=ee.length;de<ye;de++)jo(ee[de],J,re,oe)}function Tu(C,J,re,oe){let ee=C.opaque,de=C.transmissive,ye=C.transparent;x.setupLightsView(re),se===!0&&Ae.setGlobalState(y.clippingPlanes,re),oe&&k.viewport(G.copy(oe)),ee.length>0&&ta(ee,J,re),de.length>0&&ta(de,J,re),ye.length>0&&ta(ye,J,re),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function Au(C,J,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[oe.id]===void 0&&(x.state.transmissionRenderTarget[oe.id]=new Jt(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?$i:zn,minFilter:Cn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace}));let ee=x.state.transmissionRenderTarget[oe.id],de=oe.viewport||G;ee.setSize(de.z,de.w);let ye=y.getRenderTarget();y.setRenderTarget(ee),y.getClearColor(j),R=y.getClearAlpha(),R<1&&y.setClearColor(16777215,.5),y.clear(),M&&Pe.render(re);let Me=y.toneMapping;y.toneMapping=0;let Ee=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),x.setupLightsView(oe),se===!0&&Ae.setGlobalState(y.clippingPlanes,oe),ta(C,re,oe),ae.updateMultisampleRenderTarget(ee),ae.updateRenderTargetMipmap(ee),O.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let De=0,Re=J.length;De<Re;De++){let ze=J[De],lt=ze.object,tt=ze.geometry,gt=ze.material,nt=ze.group;if(gt.side===2&&lt.layers.test(oe.layers)){let We=gt.side;gt.side=1,gt.needsUpdate=!0,Eu(lt,re,oe,tt,gt,nt),gt.side=We,gt.needsUpdate=!0,Ne=!0}}Ne===!0&&(ae.updateMultisampleRenderTarget(ee),ae.updateRenderTargetMipmap(ee))}y.setRenderTarget(ye),y.setClearColor(j,R),Ee!==void 0&&(oe.viewport=Ee),y.toneMapping=Me}function ta(C,J,re){let oe=J.isScene===!0?J.overrideMaterial:null;for(let ee=0,de=C.length;ee<de;ee++){let ye=C[ee],Me=ye.object,Ee=ye.geometry,Ne=oe===null?ye.material:oe,De=ye.group;Me.layers.test(re.layers)&&Eu(Me,J,re,Ee,Ne,De)}}function Eu(C,J,re,oe,ee,de){C.onBeforeRender(y,J,re,oe,ee,de),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(y,J,re,oe,C,de),ee.transparent===!0&&ee.side===2&&ee.forceSinglePass===!1?(ee.side=1,ee.needsUpdate=!0,y.renderBufferDirect(re,J,oe,ee,C,de),ee.side=0,ee.needsUpdate=!0,y.renderBufferDirect(re,J,oe,ee,C,de),ee.side=2):y.renderBufferDirect(re,J,oe,ee,C,de),C.onAfterRender(y,J,re,oe,ee,de)}function na(C,J,re){J.isScene!==!0&&(J=U);let oe=te.get(C),ee=x.state.lights,de=x.state.shadowsArray,ye=ee.state.version,Me=_e.getParameters(C,ee.state,de,J,re),Ee=_e.getProgramCacheKey(Me),Ne=oe.programs;oe.environment=C.isMeshStandardMaterial?J.environment:null,oe.fog=J.fog,oe.envMap=(C.isMeshStandardMaterial?pe:fe).get(C.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,Ne===void 0&&(C.addEventListener("dispose",Yn),Ne=new Map,oe.programs=Ne);let De=Ne.get(Ee);if(De!==void 0){if(oe.currentProgram===De&&oe.lightsStateVersion===ye)return Cu(C,Me),De}else Me.uniforms=_e.getUniforms(C),C.onBeforeCompile(Me,y),De=_e.acquireProgram(Me,Ee),Ne.set(Ee,De),oe.uniforms=Me.uniforms;let Re=oe.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Re.clippingPlanes=Ae.uniform),Cu(C,Me),oe.needsLights=(function(ze){return ze.isMeshLambertMaterial||ze.isMeshToonMaterial||ze.isMeshPhongMaterial||ze.isMeshStandardMaterial||ze.isShadowMaterial||ze.isShaderMaterial&&ze.lights===!0})(C),oe.lightsStateVersion=ye,oe.needsLights&&(Re.ambientLightColor.value=ee.state.ambient,Re.lightProbe.value=ee.state.probe,Re.directionalLights.value=ee.state.directional,Re.directionalLightShadows.value=ee.state.directionalShadow,Re.spotLights.value=ee.state.spot,Re.spotLightShadows.value=ee.state.spotShadow,Re.rectAreaLights.value=ee.state.rectArea,Re.ltc_1.value=ee.state.rectAreaLTC1,Re.ltc_2.value=ee.state.rectAreaLTC2,Re.pointLights.value=ee.state.point,Re.pointLightShadows.value=ee.state.pointShadow,Re.hemisphereLights.value=ee.state.hemi,Re.directionalShadowMap.value=ee.state.directionalShadowMap,Re.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Re.spotShadowMap.value=ee.state.spotShadowMap,Re.spotLightMatrix.value=ee.state.spotLightMatrix,Re.spotLightMap.value=ee.state.spotLightMap,Re.pointShadowMap.value=ee.state.pointShadowMap,Re.pointShadowMatrix.value=ee.state.pointShadowMatrix),oe.currentProgram=De,oe.uniformsList=null,De}function Ru(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=Cr.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function Cu(C,J){let re=te.get(C);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}Oi.setAnimationLoop((function(C){Xo&&Xo(C)})),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(C){Xo=C,mt.setAnimationLoop(C),C===null?Oi.stop():Oi.start()},mt.addEventListener("sessionstart",Su),mt.addEventListener("sessionend",wu),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(J),J=mt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,J,I),x=Le.get(C,_.length),x.init(J),_.push(x),z.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ie.setFromProjectionMatrix(z),w=this.localClippingEnabled,se=Ae.init(this.clippingPlanes,w),m=Te.get(C,g.length),m.init(),g.push(m),mt.enabled===!0&&mt.isPresenting===!0){let de=y.xr.getDepthSensingMesh();de!==null&&jo(de,J,-1/0,y.sortObjects)}jo(C,J,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ne,ce),M=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,M&&Pe.addToRenderList(m,C),this.info.render.frame++,se===!0&&Ae.beginShadows();let re=x.state.shadowsArray;ve.render(re,C,J),se===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,ee=m.transmissive;if(x.setupLights(),J.isArrayCamera){let de=J.cameras;if(ee.length>0)for(let ye=0,Me=de.length;ye<Me;ye++)Au(oe,ee,C,de[ye]);M&&Pe.render(C);for(let ye=0,Me=de.length;ye<Me;ye++){let Ee=de[ye];Tu(m,C,Ee,Ee.viewport)}}else ee.length>0&&Au(oe,ee,C,J),M&&Pe.render(C),Tu(m,C,J);I!==null&&(ae.updateMultisampleRenderTarget(I),ae.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(y,C,J),Gt.resetDefaultState(),N=-1,V=null,_.pop(),_.length>0?(x=_[_.length-1],se===!0&&Ae.setGlobalState(y.clippingPlanes,x.state.camera)):x=null,g.pop(),m=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,J,re){te.get(C.texture).__webglTexture=J,te.get(C.depthTexture).__webglTexture=re;let oe=te.get(C);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=re===void 0,oe.__autoAllocateDepthBuffer||O.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,J){let re=te.get(C);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,re=0){I=C,S=J,P=re;let oe=!0,ee=null,de=!1,ye=!1;if(C){let Me=te.get(C);if(Me.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(Z.FRAMEBUFFER,null),oe=!1;else if(Me.__webglFramebuffer===void 0)ae.setupRenderTarget(C);else if(Me.__hasExternalTextures)ae.rebindTextures(C,te.get(C.texture).__webglTexture,te.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let De=C.depthTexture;if(Me.__boundDepthTexture!==De){if(De!==null&&te.has(De)&&(C.width!==De.image.width||C.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(C)}}let Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let Ne=te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(ee=Array.isArray(Ne[J])?Ne[J][re]:Ne[J],de=!0):ee=C.samples>0&&ae.useMultisampledRTT(C)===!1?te.get(C).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[re]:Ne,G.copy(C.viewport),H.copy(C.scissor),X=C.scissorTest}else G.copy(D).multiplyScalar(W).floor(),H.copy(Y).multiplyScalar(W).floor(),X=$;if(k.bindFramebuffer(Z.FRAMEBUFFER,ee)&&oe&&k.drawBuffers(C,ee),k.viewport(G),k.scissor(H),k.setScissorTest(X),de){let Me=te.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me.__webglTexture,re)}else if(ye){let Me=te.get(C.texture),Ee=J||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Me.__webglTexture,re||0,Ee)}N=-1},this.readRenderTargetPixels=function(C,J,re,oe,ee,de,ye){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye]),Me){k.bindFramebuffer(Z.FRAMEBUFFER,Me);try{let Ee=C.texture,Ne=Ee.format,De=Ee.type;if(!K.textureFormatReadable(Ne))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");J>=0&&J<=C.width-oe&&re>=0&&re<=C.height-ee&&Z.readPixels(J,re,oe,ee,St.convert(Ne),St.convert(De),de)}finally{let Ee=I!==null?te.get(I).__webglFramebuffer:null;k.bindFramebuffer(Z.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(C,J,re,oe,ee,de,ye){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye]),Me){let Ee=C.texture,Ne=Ee.format,De=Ee.type;if(!K.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=C.width-oe&&re>=0&&re<=C.height-ee){k.bindFramebuffer(Z.FRAMEBUFFER,Me);let Re=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Re),Z.bufferData(Z.PIXEL_PACK_BUFFER,de.byteLength,Z.STREAM_READ),Z.readPixels(J,re,oe,ee,St.convert(Ne),St.convert(De),0);let ze=I!==null?te.get(I).__webglFramebuffer:null;k.bindFramebuffer(Z.FRAMEBUFFER,ze);let lt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await(function(tt,gt,nt){return new Promise((function(We,Xt){setTimeout((function Pt(){switch(tt.clientWaitSync(gt,tt.SYNC_FLUSH_COMMANDS_BIT,0)){case tt.WAIT_FAILED:Xt();break;case tt.TIMEOUT_EXPIRED:setTimeout(Pt,nt);break;default:We()}}),nt)}))})(Z,lt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Re),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,de),Z.deleteBuffer(Re),Z.deleteSync(lt),de}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,J=null,re=0){C.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,C=arguments[1]);let oe=Math.pow(2,-re),ee=Math.floor(C.image.width*oe),de=Math.floor(C.image.height*oe),ye=J!==null?J.x:0,Me=J!==null?J.y:0;ae.setTexture2D(C,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,re,0,0,ye,Me,ee,de),k.unbindTexture()},this.copyTextureToTexture=function(C,J,re=null,oe=null,ee=0){let de,ye,Me,Ee,Ne,De,Re,ze,lt;C.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,C=arguments[1],J=arguments[2],ee=arguments[3]||0,re=null);let tt=C.isCompressedTexture?C.mipmaps[ee]:C.image;re!==null?(de=re.max.x-re.min.x,ye=re.max.y-re.min.y,Me=re.isBox3?re.max.z-re.min.z:1,Ee=re.min.x,Ne=re.min.y,De=re.isBox3?re.min.z:0):(de=tt.width,ye=tt.height,Me=tt.depth||1,Ee=0,Ne=0,De=0),oe!==null?(Re=oe.x,ze=oe.y,lt=oe.z):(Re=0,ze=0,lt=0);let gt=St.convert(J.format),nt=St.convert(J.type),We;J.isData3DTexture?(ae.setTexture3D(J,0),We=Z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ae.setTexture2DArray(J,0),We=Z.TEXTURE_2D_ARRAY):(ae.setTexture2D(J,0),We=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,J.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,J.unpackAlignment);let Xt=Z.getParameter(Z.UNPACK_ROW_LENGTH),Pt=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Fe=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Ie=Z.getParameter(Z.UNPACK_SKIP_ROWS),bn=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,tt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,tt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ee),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Ne),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,De);let qo=C.isDataArrayTexture||C.isData3DTexture,ss=J.isDataArrayTexture||J.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let or=te.get(C),Yo=te.get(J),Zo=te.get(or.__renderTarget),Ko=te.get(Yo.__renderTarget);k.bindFramebuffer(Z.READ_FRAMEBUFFER,Zo.__webglFramebuffer),k.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ko.__webglFramebuffer);for(let pi=0;pi<Me;pi++)qo&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,te.get(C).__webglTexture,ee,De+pi),C.isDepthTexture?(ss&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,te.get(J).__webglTexture,ee,lt+pi),Z.blitFramebuffer(Ee,Ne,de,ye,Re,ze,de,ye,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):ss?Z.copyTexSubImage3D(We,ee,Re,ze,lt+pi,Ee,Ne,de,ye):Z.copyTexSubImage2D(We,ee,Re,ze,lt+pi,Ee,Ne,de,ye);k.bindFramebuffer(Z.READ_FRAMEBUFFER,null),k.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ss?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(We,ee,Re,ze,lt,de,ye,Me,gt,nt,tt.data):J.isCompressedArrayTexture?Z.compressedTexSubImage3D(We,ee,Re,ze,lt,de,ye,Me,gt,tt.data):Z.texSubImage3D(We,ee,Re,ze,lt,de,ye,Me,gt,nt,tt):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ee,Re,ze,de,ye,gt,nt,tt.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ee,Re,ze,tt.width,tt.height,gt,tt.data):Z.texSubImage2D(Z.TEXTURE_2D,ee,Re,ze,de,ye,gt,nt,tt);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Xt),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pt),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Fe),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Ie),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,bn),ee===0&&J.generateMipmaps&&Z.generateMipmap(We),k.unbindTexture()},this.copyTextureToTexture3D=function(C,J,re=null,oe=null,ee=0){return C.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,oe=arguments[1]||null,C=arguments[2],J=arguments[3],ee=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,J,re,oe,ee)},this.initRenderTarget=function(C){te.get(C).__webglFramebuffer===void 0&&ae.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ae.setTextureCube(C,0):C.isData3DTexture?ae.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ae.setTexture2DArray(C,0):ae.setTexture2D(C,0),k.unbindTexture()},this.resetState=function(){S=0,P=0,I=null,k.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var Rs=class extends rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dc,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jt=new E,Ps=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),s=Ke(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Je(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var dv=new E,pv=new E,fv=new E,mv=new he,gv=new he,vv=new be,xv=new E,_v=new E,yv=new E,Mv=new he,bv=new he,Sv=new he;var wv=new E,Tv=new E;var Ed=new E,Rd=new Ye,Cd=new Ye,Bg=new E,Pd=new be,Sa=new E,Al=new Qt,Id=new be,El=new zr,Ka=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uu,this.bindMatrix=new be,this.bindMatrixInverse=new be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $t),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingSphere.expandByPoint(Sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(i),e.ray.intersectsSphere(Al)!==!1&&(Id.copy(i).invert(),El.copy(e.ray).applyMatrix4(Id),this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,El)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Of?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Rd.fromBufferAttribute(i.attributes.skinIndex,e),Cd.fromBufferAttribute(i.attributes.skinWeight,e),Ed.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Cd.getComponent(s);if(a!==0){let o=Rd.getComponent(s);Pd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Bg.copy(Ed).applyMatrix4(Pd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Is=class extends rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ri=class extends It{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ld=new be,zg=new be,Ja=class r{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:zg;Ld.multiplyMatrices(o,t[s]),Ld.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ri(t,e,e,Pn,rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Is),this.bones.push(a),this.boneInverses.push(new be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Yi=class extends Je{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new be,Nd=new be,wa=[],Ud=new $t,kg=new be,ps=new pt,fs=new Qt,Hr=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),Ud.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),fs.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(n),e.ray.intersectsSphere(fs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Mr),Nd.multiplyMatrices(n,Mr),ps.matrixWorld=Nd,ps.raycast(e,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=s,l.object=this,t.push(l)}wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(i*this.count),i,this.count,Qi,rn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Pc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Av=new be,Ev=new Se(1,1,1),Rv=new Vr,Cv=new $t,Pv=new Qt,Iv=new E,Lv=new E,Nv=new E,Uv=new Pc,Dv=new pt;var Ls=class extends sn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$a=new E,Qa=new E,Dd=new be,ms=new zr,Ta=new Qt,Rl=new E,Od=new E,Gr=class extends rt{constructor(e=new Ze,t=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)$a.fromBufferAttribute(t,i-1),Qa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$a.distanceTo(Qa);e.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(i),Ta.radius+=s,e.ray.intersectsSphere(Ta)===!1)return;Dd.copy(i).invert(),ms.copy(e.ray).applyMatrix4(Dd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,v=p-1;f<v;f+=c){let m=h.getX(f),x=h.getX(f+1),g=Aa(this,e,ms,l,m,x);g&&t.push(g)}if(this.isLineLoop){let f=h.getX(p-1),v=h.getX(d),m=Aa(this,e,ms,l,f,v);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,v=p-1;f<v;f+=c){let m=Aa(this,e,ms,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=Aa(this,e,ms,l,p-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Aa(r,e,t,n,i,s){let a=r.geometry.attributes.position;if($a.fromBufferAttribute(a,i),Qa.fromBufferAttribute(a,s),t.distanceSqToSegment($a,Qa,Rl,Od)>n)return;Rl.applyMatrix4(r.matrixWorld);let o=e.ray.origin.distanceTo(Rl);return o<e.near||o>e.far?void 0:{distance:o,point:Od.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var Fd=new E,Bd=new E,eo=class extends Gr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Fd.fromBufferAttribute(t,i),Bd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fd.distanceTo(Bd);e.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},to=class extends Gr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ns=class extends sn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zd=new be,Ic=new zr,Ea=new Qt,Ra=new E,Ei=class extends rt{constructor(e=new Ze,t=new Ns){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(i),Ea.radius+=s,e.ray.intersectsSphere(Ea)===!1)return;zd.copy(i).invert(),Ic.copy(e.ray).applyMatrix4(zd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);Ra.fromBufferAttribute(h,p),kd(Ra,p,l,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Ra.fromBufferAttribute(h,u),kd(Ra,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function kd(r,e,t,n,i,s,a){let o=Ic.distanceSqToPoint(r);if(o<t){let l=new E;Ic.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new he:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new E,i=[],s=[],a=[],o=new E,l=new be;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new E)}s[0]=new E,a[0]=new E;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(vt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(vt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Us=class extends xn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lc=class extends Us{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Ca=new E,Cl=new gh,Pl=new gh,Il=new gh,Wr=class extends xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Ca.subVectors(i[0],i[1]).add(i[0]),o=Ca);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Ca.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Cl.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,v,m),Pl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,v,m),Il.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Pl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Il.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Cl.calc(h),Pl.calc(h),Il.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vd(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Ms(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function bs(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var no=class extends xn{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(bs(e,i.x,s.x,a.x,o.x),bs(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nc=class extends xn{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(bs(e,i.x,s.x,a.x,o.x),bs(e,i.y,s.y,a.y,o.y),bs(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends xn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends xn{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends xn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ms(e,i.x,s.x,a.x),Ms(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends xn{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ms(e,i.x,s.x,a.x),Ms(e,i.y,s.y,a.y),Ms(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Vd(o,l.x,c.x,h.x,u.x),Vd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},oo=Object.freeze({__proto__:null,ArcCurve:Lc,CatmullRomCurve3:Wr,CubicBezierCurve:no,CubicBezierCurve3:Nc,EllipseCurve:Us,LineCurve:io,LineCurve3:Uc,QuadraticBezierCurve:ro,QuadraticBezierCurve3:so,SplineCurve:ao}),Dc=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new oo[i.type]().fromJSON(i))}return this}},Ds=class extends Dc{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new io(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ro(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new no(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ao(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Us(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xr=class r extends Ze{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=vt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new E,d=new he,p=new E,f=new E,v=new E,m=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-m,p.z=0*x,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-m,p.z=0*x,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let g=0;g<=t;g++){let _=n+g*h*i,y=Math.sin(_),T=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*T,a.push(u.x,u.y,u.z),d.x=g/t,d.y=S/(e.length-1),o.push(d.x,d.y);let P=l[3*S+0]*y,I=l[3*S+1],N=l[3*S+0]*T;c.push(P,I,N)}}for(let g=0;g<t;g++)for(let _=0;_<e.length-1;_++){let y=_+g*e.length,T=y,S=y+e.length,P=y+e.length+1,I=y+1;s.push(T,S,I),s.push(P,I,S)}this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Oc=class r extends Xr{constructor(e=1,t=1,n=4,i=8){let s=new Ds;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Fc=class r extends Ze{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new E,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lt=class r extends Ze{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,v=[],m=n/2,x=0;function g(_){let y=f,T=new he,S=new E,P=0,I=_===!0?e:t,N=_===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,m*N,0),d.push(0,N,0),p.push(.5,.5),f++;let V=f;for(let G=0;G<=i;G++){let H=G/i*l+o,X=Math.cos(H),j=Math.sin(H);S.x=I*j,S.y=m*N,S.z=I*X,u.push(S.x,S.y,S.z),d.push(0,N,0),T.x=.5*X+.5,T.y=.5*j*N+.5,p.push(T.x,T.y),f++}for(let G=0;G<i;G++){let H=y+G,X=V+G;_===!0?h.push(X,X+1,H):h.push(X+1,X,H),P+=3}c.addGroup(x,P,_===!0?1:2),x+=P}(function(){let _=new E,y=new E,T=0,S=(t-e)/n;for(let P=0;P<=s;P++){let I=[],N=P/s,V=N*(t-e)+e;for(let G=0;G<=i;G++){let H=G/i,X=H*l+o,j=Math.sin(X),R=Math.cos(X);y.x=V*j,y.y=-N*n+m,y.z=V*R,u.push(y.x,y.y,y.z),_.set(j,S,R).normalize(),d.push(_.x,_.y,_.z),p.push(H,1-N),I.push(f++)}v.push(I)}for(let P=0;P<i;P++)for(let I=0;I<s;I++){let N=v[I][P],V=v[I+1][P],G=v[I+1][P+1],H=v[I][P+1];(e>0||I!==0)&&(h.push(N,V,H),T+=3),(t>0||I!==s-1)&&(h.push(V,G,H),T+=3)}c.addGroup(x,T,0),x+=T})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bc=class r extends Lt{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zi=class r extends Ze{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(d,p,f,v){let m=v+1,x=[];for(let g=0;g<=m;g++){x[g]=[];let _=d.clone().lerp(f,g/m),y=p.clone().lerp(f,g/m),T=m-g;for(let S=0;S<=T;S++)x[g][S]=S===0&&g===m?_:_.clone().lerp(y,S/T)}for(let g=0;g<m;g++)for(let _=0;_<2*(m-g)-1;_++){let y=Math.floor(_/2);_%2==0?(l(x[g][y+1]),l(x[g+1][y]),l(x[g][y])):(l(x[g][y+1]),l(x[g+1][y+1]),l(x[g+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,v){v<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new E,f=new E,v=new E;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,d)})(i),(function(d){let p=new E;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new E;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let v=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-m)}var p;(function(){let f=new E,v=new E,m=new E,x=new E,g=new he,_=new he,y=new he;for(let T=0,S=0;T<s.length;T+=9,S+=6){f.set(s[T+0],s[T+1],s[T+2]),v.set(s[T+3],s[T+4],s[T+5]),m.set(s[T+6],s[T+7],s[T+8]),g.set(a[S+0],a[S+1]),_.set(a[S+2],a[S+3]),y.set(a[S+4],a[S+5]),x.copy(f).add(v).add(m).divideScalar(3);let P=u(x);h(g,S+0,f,P),h(_,S+2,v,P),h(y,S+4,m,P)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],x=a[f+4],g=Math.max(v,m,x),_=Math.min(v,m,x);g>.9&&_<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),x<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(s.slice(),3)),this.setAttribute("uv",new we(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},zc=class r extends Zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Pa=new E,Ia=new E,Ll=new E,La=new Mi,kc=class extends Ze{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Er*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:x}=La;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),La.getNormal(Ll),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let _=(g+1)%3,y=u[g],T=u[_],S=La[h[g]],P=La[h[_]],I=`${y}_${T}`,N=`${T}_${y}`;N in d&&d[N]?(Ll.dot(d[N].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(P.x,P.y,P.z)),d[N]=null):I in d||(d[I]={index0:c[g],index1:c[_],normal:Ll.clone()})}}for(let f in d)if(d[f]){let{index0:v,index1:m}=d[f];Pa.fromBufferAttribute(o,v),Ia.fromBufferAttribute(o,m),p.push(Pa.x,Pa.y,Pa.z),p.push(Ia.x,Ia.y,Ia.z)}this.setAttribute("position",new we(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Hn=class extends Ds{constructor(e){super(e),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ds().fromJSON(i))}return this}},Vg=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Hd(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(f,v,m,x){let g=[],_,y,T,S,P;for(_=0,y=v.length;_<y;_++)T=v[_]*x,S=_<y-1?v[_+1]*x:f.length,P=Hd(f,T,S,x,!1),P===P.next&&(P.steiner=!0),g.push(Zg(P));for(g.sort(jg),_=0;_<g.length;_++)m=qg(g[_],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)u=r[f],d=r[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Os(s,a,t,o,l,p,0),a};function Hd(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=Gd(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=Gd(s,r[s],r[s+1],a);return a&&yo(a,a.next)&&(Bs(a),a=a.next),a}function Ki(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!yo(n,n.next)&&ot(n.prev,n,n.next)!==0)n=n.next;else{if(Bs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Os(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=Vc(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,x,g,_,y,T,S,P,I=1;do{for(x=v,v=null,y=null,T=0;x;){for(T++,g=x,S=0,m=0;m<I&&(S++,g=g.nextZ,g);m++);for(P=I;S>0||P>0&&g;)S!==0&&(P===0||!g||x.z<=g.z)?(_=x,x=x.nextZ,S--):(_=g,g=g.nextZ,P--),y?y.nextZ=_:v=_,_.prevZ=y,y=_;x=g}y.nextZ=null,I*=2}while(T>1)})(f)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Gg(r,n,i,s):Hg(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Bs(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Os(r=Wg(Ki(r),e,t),e,t,n,i,s,2):a===2&&Xg(r,e,t,n,i,s):Os(Ki(r),e,t,n,i,s,1);break}}function Hg(r){let e=r.prev,t=r,n=r.next;if(ot(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Ar(i,o,s,l,a,c,f.x,f.y)&&ot(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Gg(r,e,t,n){let i=r.prev,s=r,a=r.next;if(ot(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,x=Vc(p,f,e,t,n),g=Vc(v,m,e,t,n),_=r.prevZ,y=r.nextZ;for(;_&&_.z>=x&&y&&y.z<=g;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&Ar(o,h,l,u,c,d,_.x,_.y)&&ot(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&Ar(o,h,l,u,c,d,y.x,y.y)&&ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=x;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&Ar(o,h,l,u,c,d,_.x,_.y)&&ot(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&Ar(o,h,l,u,c,d,y.x,y.y)&&ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Wg(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!yo(i,s)&&vp(i,n,n.next,s)&&Fs(i,s)&&Fs(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Bs(n),Bs(n.next),n=r=s),n=n.next}while(n!==r);return Ki(n)}function Xg(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kg(a,o)){let l=xp(a,o);return a=Ki(a,a.next),l=Ki(l,l.next),Os(a,e,t,n,i,s,0),void Os(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function jg(r,e){return r.x-e.x}function qg(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Ar(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Fs(o,i)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&Yg(a,o)))&&(a=o,v=f)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let n=xp(t,r);return Ki(n,n.next),Ki(t,t.next)}function Yg(r,e){return ot(r.prev,r,e.prev)<0&&ot(e.next,r,r.next)<0}function Vc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Zg(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ar(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Kg(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&vp(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Fs(r,e)&&Fs(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(ot(r.prev,r,e.prev)||ot(r,e.prev,e))||yo(r,e)&&ot(r.prev,r,r.next)>0&&ot(e.prev,e,e.next)>0)}function ot(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function yo(r,e){return r.x===e.x&&r.y===e.y}function vp(r,e,t,n){let i=Ua(ot(r,e,t)),s=Ua(ot(r,e,n)),a=Ua(ot(t,n,r)),o=Ua(ot(t,n,e));return i!==s&&a!==o||!(i!==0||!Na(r,t,e))||!(s!==0||!Na(r,n,e))||!(a!==0||!Na(t,r,n))||!(o!==0||!Na(t,e,n))}function Na(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ua(r){return r>0?1:r<0?-1:0}function Fs(r,e){return ot(r.prev,r,r.next)<0?ot(r,e,r.next)>=0&&ot(r,r.prev,e)>=0:ot(r,e,r.prev)<0||ot(r,r.next,e)<0}function xp(r,e){let t=new Hc(r.i,r.x,r.y),n=new Hc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Gd(r,e,t,n){let i=new Hc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Hc(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ti=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Wd(e),Xd(n,e);let a=e.length;t.forEach(Wd);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Xd(n,t[l]);let o=Vg(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Wd(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Xd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var jr=class r extends Ze{constructor(e=new Hn([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Jg,_,y,T,S,P,I=!1;x&&(_=x.getSpacedPoints(h),I=!0,d=!1,y=x.computeFrenetFrames(h,!1),T=new E,S=new E,P=new E),d||(m=0,p=0,f=0,v=0);let N=o.extractPoints(c),V=N.shape,G=N.holes;if(!Ti.isClockWise(V)){V=V.reverse();for(let B=0,b=G.length;B<b;B++){let U=G[B];Ti.isClockWise(U)&&(G[B]=U.reverse())}}let H=Ti.triangulateShape(V,G),X=V;for(let B=0,b=G.length;B<b;B++){let U=G[B];V=V.concat(U)}function j(B,b,U){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(b,U)}let R=V.length,F=H.length;function q(B,b,U){let M,L,O,K=B.x-b.x,k=B.y-b.y,Q=U.x-B.x,te=U.y-B.y,ae=K*K+k*k,fe=K*te-k*Q;if(Math.abs(fe)>Number.EPSILON){let pe=Math.sqrt(ae),me=Math.sqrt(Q*Q+te*te),le=b.x-k/pe,ge=b.y+K/pe,_e=((U.x-te/me-le)*te-(U.y+Q/me-ge)*Q)/(K*te-k*Q);M=le+K*_e-B.x,L=ge+k*_e-B.y;let ue=M*M+L*L;if(ue<=2)return new he(M,L);O=Math.sqrt(ue/2)}else{let pe=!1;K>Number.EPSILON?Q>Number.EPSILON&&(pe=!0):K<-Number.EPSILON?Q<-Number.EPSILON&&(pe=!0):Math.sign(k)===Math.sign(te)&&(pe=!0),pe?(M=-k,L=K,O=Math.sqrt(ae)):(M=K,L=k,O=Math.sqrt(ae/2))}return new he(M/O,L/O)}let W=[];for(let B=0,b=X.length,U=b-1,M=B+1;B<b;B++,U++,M++)U===b&&(U=0),M===b&&(M=0),W[B]=q(X[B],X[U],X[M]);let ne=[],ce,D=W.concat();for(let B=0,b=G.length;B<b;B++){let U=G[B];ce=[];for(let M=0,L=U.length,O=L-1,K=M+1;M<L;M++,O++,K++)O===L&&(O=0),K===L&&(K=0),ce[M]=q(U[M],U[O],U[K]);ne.push(ce),D=D.concat(ce)}for(let B=0;B<m;B++){let b=B/m,U=p*Math.cos(b*Math.PI/2),M=f*Math.sin(b*Math.PI/2)+v;for(let L=0,O=X.length;L<O;L++){let K=j(X[L],W[L],M);ie(K.x,K.y,-U)}for(let L=0,O=G.length;L<O;L++){let K=G[L];ce=ne[L];for(let k=0,Q=K.length;k<Q;k++){let te=j(K[k],ce[k],M);ie(te.x,te.y,-U)}}}let Y=f+v;for(let B=0;B<R;B++){let b=d?j(V[B],D[B],Y):V[B];I?(S.copy(y.normals[0]).multiplyScalar(b.x),T.copy(y.binormals[0]).multiplyScalar(b.y),P.copy(_[0]).add(S).add(T),ie(P.x,P.y,P.z)):ie(b.x,b.y,0)}for(let B=1;B<=h;B++)for(let b=0;b<R;b++){let U=d?j(V[b],D[b],Y):V[b];I?(S.copy(y.normals[B]).multiplyScalar(U.x),T.copy(y.binormals[B]).multiplyScalar(U.y),P.copy(_[B]).add(S).add(T),ie(P.x,P.y,P.z)):ie(U.x,U.y,u/h*B)}for(let B=m-1;B>=0;B--){let b=B/m,U=p*Math.cos(b*Math.PI/2),M=f*Math.sin(b*Math.PI/2)+v;for(let L=0,O=X.length;L<O;L++){let K=j(X[L],W[L],M);ie(K.x,K.y,u+U)}for(let L=0,O=G.length;L<O;L++){let K=G[L];ce=ne[L];for(let k=0,Q=K.length;k<Q;k++){let te=j(K[k],ce[k],M);I?ie(te.x,te.y+_[h-1].y,_[h-1].x+U):ie(te.x,te.y,u+U)}}}function $(B,b){let U=B.length;for(;--U>=0;){let M=U,L=U-1;L<0&&(L=B.length-1);for(let O=0,K=h+2*m;O<K;O++){let k=R*O,Q=R*(O+1);w(b+M+k,b+L+k,b+L+Q,b+M+Q)}}}function ie(B,b,U){l.push(B),l.push(b),l.push(U)}function se(B,b,U){A(B),A(b),A(U);let M=i.length/3,L=g.generateTopUV(n,i,M-3,M-2,M-1);z(L[0]),z(L[1]),z(L[2])}function w(B,b,U,M){A(B),A(b),A(M),A(b),A(U),A(M);let L=i.length/3,O=g.generateSideWallUV(n,i,L-6,L-3,L-2,L-1);z(O[0]),z(O[1]),z(O[3]),z(O[1]),z(O[2]),z(O[3])}function A(B){i.push(l[3*B+0]),i.push(l[3*B+1]),i.push(l[3*B+2])}function z(B){s.push(B.x),s.push(B.y)}(function(){let B=i.length/3;if(d){let b=0,U=R*b;for(let M=0;M<F;M++){let L=H[M];se(L[2]+U,L[1]+U,L[0]+U)}b=h+2*m,U=R*b;for(let M=0;M<F;M++){let L=H[M];se(L[0]+U,L[1]+U,L[2]+U)}}else{for(let b=0;b<F;b++){let U=H[b];se(U[2],U[1],U[0])}for(let b=0;b<F;b++){let U=H[b];se(U[0]+R*h,U[1]+R*h,U[2]+R*h)}}n.addGroup(B,i.length/3-B,0)})(),(function(){let B=i.length/3,b=0;$(X,b),b+=X.length;for(let U=0,M=G.length;U<M;U++){let L=G[U];$(L,b),b+=L.length}n.addGroup(B,i.length/3-B,1)})()}this.setAttribute("position",new we(i,3)),this.setAttribute("uv",new we(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new oo[i.type]().fromJSON(i)),new r(n,e.options)}},Jg={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new he(s,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],v=e[3*s],m=e[3*s+1],x=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(d,1-f),new he(v,1-x)]:[new he(o,1-l),new he(h,1-u),new he(p,1-f),new he(m,1-x)]}},Gc=class r extends Zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Wc=class r extends Zi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Xc=class r extends Ze{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new E,f=new he;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let x=s+m/n*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<i;v++){let m=v*(n+1);for(let x=0;x<n;x++){let g=x+m,_=g,y=g+n+1,T=g+n+2,S=g+1;o.push(_,y,S),o.push(y,T,S)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},jc=class r extends Ze{constructor(e=new Hn([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Ti.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,x=f.length;m<x;m++){let g=f[m];Ti.isClockWise(g)===!0&&(f[m]=g.reverse())}let v=Ti.triangulateShape(p,f);for(let m=0,x=f.length;m<x;m++){let g=f[m];p=p.concat(g)}for(let m=0,x=p.length;m<x;m++){let g=p[m];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let m=0,x=v.length;m<x;m++){let g=v[m],_=g[0]+u,y=g[1]+u,T=g[2]+u;n.push(_,y,T),l+=3}}this.setIndex(n),this.setAttribute("position",new we(i,3)),this.setAttribute("normal",new we(s,3)),this.setAttribute("uv",new we(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},si=class r extends Ze{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new E,d=new E,p=[],f=[],v=[],m=[];for(let x=0;x<=n;x++){let g=[],_=x/n,y=0;x===0&&a===0?y=.5/t:x===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let S=T/t;u.x=-e*Math.cos(i+S*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+S*s)*Math.sin(a+_*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(S+y,1-_),g.push(c++)}h.push(g)}for(let x=0;x<n;x++)for(let g=0;g<t;g++){let _=h[x][g+1],y=h[x][g],T=h[x+1][g],S=h[x+1][g+1];(x!==0||a>0)&&p.push(_,y,S),(x!==n-1||l<Math.PI)&&p.push(y,T,S)}this.setIndex(p),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},qc=class r extends Zi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},zs=class r extends Ze{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new E,u=new E,d=new E;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let v=f/i*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let v=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,x=(i+1)*(p-1)+f,g=(i+1)*p+f;a.push(v,m,g),a.push(m,x,g)}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Yc=class r extends Ze{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new E,d=new E,p=new E,f=new E,v=new E,m=new E,x=new E;for(let _=0;_<=n;++_){let y=_/n*s*Math.PI*2;g(y,s,a,e,p),g(y+.01,s,a,e,f),m.subVectors(f,p),x.addVectors(f,p),v.crossVectors(m,x),x.crossVectors(v,m),v.normalize(),x.normalize();for(let T=0;T<=i;++T){let S=T/i*Math.PI*2,P=-t*Math.cos(S),I=t*Math.sin(S);u.x=p.x+(P*x.x+I*v.x),u.y=p.y+(P*x.y+I*v.y),u.z=p.z+(P*x.z+I*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(_/n),h.push(T/i)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let T=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),P=(i+1)*_+y,I=(i+1)*(_-1)+y;o.push(T,S,I),o.push(S,P,I)}function g(_,y,T,S,P){let I=Math.cos(_),N=Math.sin(_),V=T/y*_,G=Math.cos(V);P.x=S*(2+G)*.5*I,P.y=S*(2+G)*N*.5,P.z=S*Math.sin(V)*.5}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},qr=class r extends Ze{constructor(e=new so(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new E,l=new E,c=new he,h=new E,u=[],d=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let x=a.normals[m],g=a.binormals[m];for(let _=0;_<=i;_++){let y=_/i*Math.PI*2,T=Math.sin(y),S=-Math.cos(y);l.x=S*x.x+T*g.x,l.y=S*x.y+T*g.y,l.z=S*x.z+T*g.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let x=0;x<=i;x++)c.x=m/t,c.y=x/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let x=1;x<=i;x++){let g=(i+1)*(m-1)+(x-1),_=(i+1)*m+(x-1),y=(i+1)*m+x,T=(i+1)*(m-1)+x;f.push(g,_,T),f.push(_,y,T)}})()})(),this.setIndex(f),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new oo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zc=class extends Ze{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new E,s=new E;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),x=o.getX(p+(v+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,x),jd(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),jd(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function jd(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Ov=Object.freeze({__proto__:null,BoxGeometry:Ln,CapsuleGeometry:Oc,CircleGeometry:Fc,ConeGeometry:Bc,CylinderGeometry:Lt,DodecahedronGeometry:zc,EdgesGeometry:kc,ExtrudeGeometry:jr,IcosahedronGeometry:Gc,LatheGeometry:Xr,OctahedronGeometry:Wc,PlaneGeometry:Rt,PolyhedronGeometry:Zi,RingGeometry:Xc,ShapeGeometry:jc,SphereGeometry:si,TetrahedronGeometry:qc,TorusGeometry:zs,TorusKnotGeometry:Yc,TubeGeometry:qr,WireframeGeometry:Zc});var Yr=class extends sn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends Yr{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Da(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function $g(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Qg(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,i){return r[n]-r[i]})),t}function qd(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function _p(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Ri=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(e>=s)break e;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wr,endingEnd:wr}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tr:s=e,o=2*t-n;break;case Va:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tr:a=e,l=2*n-t;break;case Va:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),v=f*f,m=v*f,x=-d*m+2*d*v-d*f,g=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,_=(-1-p)*m+(1.5+p)*v+.5*f,y=p*m-p*v;for(let T=0;T!==o;++T)s[T]=x*a[h+T]+g*a[c+T]+_*a[l+T]+y*a[u+T];return s}},lo=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Jc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case Dr:t=this.InterpolantFactoryMethodLinear;break;case Qo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&$g(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};gn.prototype.TimeBufferType=Float32Array,gn.prototype.ValueBufferType=Float32Array,gn.prototype.DefaultInterpolation=Dr;var bi=class extends gn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool",bi.prototype.ValueBufferType=Array,bi.prototype.DefaultInterpolation=Ur,bi.prototype.InterpolantFactoryMethodLinear=void 0,bi.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends gn{};co.prototype.ValueTypeName="color";var ai=class extends gn{};ai.prototype.ValueTypeName="number";var $c=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)xt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Gn=class extends gn{InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};Gn.prototype.ValueTypeName="quaternion",Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends gn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string",Si.prototype.ValueBufferType=Array,Si.prototype.DefaultInterpolation=Ur,Si.prototype.InterpolantFactoryMethodLinear=void 0,Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends gn{};Wn.prototype.ValueTypeName="vector";var Ji=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=mn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(e0(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(gn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Qg(l);l=qd(l,1,h),c=qd(c,1,h),i||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new ai(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let v=[],m=[];_p(d,v,m,p),v.length!==0&&f.push(new h(u,v,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let v=[],m=[];for(let x=0;x!==u[p].morphTargets.length;++x){let g=u[p];v.push(g.time),m.push(g.morphTarget===f?1:0)}i.push(new ai(".morphTargetInfluence["+f+"]",v,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(Wn,d+".position",u,"pos",i),n(Gn,d+".quaternion",u,"rot",i),n(Wn,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function e0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ai;case"vector":case"vector2":case"vector3":case"vector4":return Wn;case"color":return co;case"quaternion":return Gn;case"bool":case"boolean":return bi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];_p(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var wi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Qc=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},t0=new Qc,oi=class{constructor(e){this.manager=e!==void 0?e:t0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ei={},eh=class extends Error{constructor(e,t){super(e),this.response=t}},ks=class extends oi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=wi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(ei[e]!==void 0)return void ei[e].push({onLoad:t,onProgress:n,onError:i});ei[e]=[],ei[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ei[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,v=0,m=new ReadableStream({start(x){(function g(){u.read().then((({done:_,value:y})=>{if(_)x.close();else{v+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:f,loaded:v,total:p});for(let S=0,P=h.length;S<P;S++){let I=h[S];I.onProgress&&I.onProgress(T)}x.enqueue(y),g()}}),(_=>{x.error(_)}))})()}});return new Response(m)}throw new eh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then((p=>d.decode(p)))}}})).then((c=>{wi.add(e,c);let h=ei[e];delete ei[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=ei[e];if(h===void 0)throw this.manager.itemError(e),c;delete ei[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var th=class extends oi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=wi.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=As("img");function l(){h(),wi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Zr=class extends oi{constructor(e){super(e)}load(e,t,n,i){let s=new It,a=new th(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),n,i),s}},Vs=class extends rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Nl=new be,Yd=new E,Zd=new E,Hs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nh=class extends Hs{constructor(){super(new dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*Fr*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ho=class extends Vs{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Kd=new be,gs=new E,Ul=new E,ih=class extends Hs{constructor(){super(new dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),gs.setFromMatrixPosition(e.matrixWorld),n.position.copy(gs),Ul.copy(n.position),Ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ul),n.updateMatrixWorld(),i.makeTranslation(-gs.x,-gs.y,-gs.z),Kd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kd)}},uo=class extends Vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ih}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},rh=class extends Hs{constructor(){super(new Vn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.shadow=new rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ci=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fo=class extends oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=wi.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((c=>{t&&t(c),s.manager.itemEnd(e)})).catch((c=>{i&&i(c)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(c){return wi.add(e,c),t&&t(c),s.manager.itemEnd(e),c})).catch((function(c){i&&i(c),wi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));wi.add(e,l),s.manager.itemStart(e)}};var Fv=new be,Bv=new be,zv=new be;var kv=new E,Vv=new xt,Hv=new E,Gv=new E;var Wv=new E,Xv=new xt,jv=new E,qv=new E;var sh=class{constructor(e,t,n){let i,s,a;switch(this.binding=e,this.valueSize=n,t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){xt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;xt.multiplyQuaternionsFlat(e,a,e,t,e,n),xt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},vh="\\[\\]\\.:\\/",n0=new RegExp("["+vh+"]","g"),Dl="[^"+vh+"]",i0="[^"+vh.replace("\\.","")+"]",r0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Dl)+/(WCOD+)?/.source.replace("WCOD",i0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl)+"$"),s0=["material","materials","bones","map"],et=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(e){let t=r0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);s0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=class{constructor(r,e,t){let n=t||et.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray],et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ah=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:wr,endingEnd:wr};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled)return void this._updateWeight(e);let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===Bf)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;n!==null&&(t*=n.evaluate(e)[0],e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===2202;if(e===0)return s===-1||!a||1&~s?i:t-i;if(n===2200){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else{if(!(i<0)){this.time=i;break e}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&!(1&~s))return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Tr,i.endingEnd=Tr):(i.endingStart=e?this.zeroSlopeAtStart?Tr:wr:Va,i.endingEnd=t?this.zeroSlopeAtEnd?Tr:wr:Va)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},a0=new Float32Array(1),Gs=class extends ii{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=i[u],p=d.name,f=h[p];if(f!==void 0)++f.referenceCount,a[u]=f;else{if(f=a[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;f=new sh(et.create(n,p,v),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),a[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++==0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount==0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount==0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new lo(new Float32Array(2),new Float32Array(2),1,a0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?Ji.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(n=a!==null?a.blendMode:Ff),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new ah(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Ji.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let s in n){let a=n[s].actionByRoot[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName[t];if(i!==void 0)for(let s in i){let a=i[s];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Yv=new be;var Zv=new he;var Kv=new E,Jv=new E;var $v=new E;var Qv=new E,e1=new be,t1=new be;var n1=new E,i1=new Se,r1=new Se;var s1=new E,a1=new E,o1=new E;var l1=new E,c1=new Es;var h1=new $t;var u1=new E;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function xh(r,e){if(e===lp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Xs||e===vo){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Xs)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Mo=class extends oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Th(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new zh(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ci.extractUrlBase(e);a=Ci.resolveURL(c,this.path)}else a=Ci.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ks(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wp){try{a[ke.KHR_BINARY_GLTF]=new kh(e)}catch(u){i&&i(u);return}s=JSON.parse(a[ke.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new qh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case ke.KHR_MATERIALS_UNLIT:a[u]=new Sh;break;case ke.KHR_DRACO_MESH_COMPRESSION:a[u]=new Vh(s,this.dracoLoader);break;case ke.KHR_TEXTURE_TRANSFORM:a[u]=new Hh;break;case ke.KHR_MESH_QUANTIZATION:a[u]=new Gh;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function l0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},bh=class{constructor(e){this.parser=e,this.name=ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Se(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],kt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new po(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new uo(h),c.distance=u;break;case"spot":c=new ho(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Sh=class{constructor(){this.name=ke.KHR_MATERIALS_UNLIT}getMaterialType(){return kn}extendParams(e,t,n){let i=[];e.color=new Se(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],kt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Tt))}return Promise.all(i)}},wh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Th=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(o,o)}return Promise.all(s)}},Ah=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Eh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Rh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],kt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Tt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Ch=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(o[0],o[1],o[2],kt),Promise.all(s)}},Ih=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(o[0],o[1],o[2],kt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Tt)),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=ke.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Oh=class{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Fh=class{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Bh=class{constructor(e){this.name=ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},zh=class{constructor(e){this.name=ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==_n.TRIANGLES&&c.mode!==_n.TRIANGLE_STRIP&&c.mode!==_n.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let f of u){let v=new be,m=new E,x=new xt,g=new E(1,1,1),_=new Hr(f.geometry,f.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,y),l.SCALE&&g.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,v.compose(m,x,g));for(let y in l)if(y==="_COLOR_0"){let T=l[y];_.instanceColor=new Yi(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&f.geometry.setAttribute(y,l[y]);rt.prototype.copy.call(_,f),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},wp="glTF",qs=12,yp={JSON:1313821514,BIN:5130562},kh=class{constructor(e){this.name=ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-qs,s=new DataView(e,qs),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===yp.JSON){let c=new Uint8Array(e,qs+a,o);this.content=n.decode(c)}else if(l===yp.BIN){let c=qs+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Xh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Xh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Jr[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let v=p.attributes[f],m=l[f];m!==void 0&&(v.normalized=m)}u(p)},o,c,kt,d)})})}},Hh=class{constructor(){this.name=ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Gh=class{constructor(){this.name=ke.KHR_MESH_QUANTIZATION}},bo=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,f=e*c,v=f-c,m=-2*p+3*d,x=p-d,g=1-m,_=x-d+u;for(let y=0;y!==o;y++){let T=a[v+y+o],S=a[v+y+l]*h,P=a[f+y+o],I=a[f+y]*h;s[y]=g*T+_*S+m*P+x*I}return s}},c0=new xt,Wh=class extends bo{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return c0.fromArray(s).normalize().toArray(s),s}},_n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mp={9728:Kt,9729:At,9984:lh,9985:xs,9986:Sr,9987:Cn},bp={33071:qi,33648:Ss,10497:Bn},_h={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h0={CUBICSPLINE:void 0,LINEAR:Dr,STEP:Ur},yh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function u0(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Yr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ws})),r.DefaultMaterial}function er(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function d0(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function p0(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function f0(r){let e,t=r.extensions&&r.extensions[ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mh(t.attributes):e=r.indices+":"+Mh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Mh(r.targets[n]);return e}function Mh(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function jh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function m0(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var g0=new be,qh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Zr(this.options.manager):this.textureLoader=new fo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ks(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return er(s,o,i),ci(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ke.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Ci.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=_h[i.type],o=Jr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Je(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=_h[i.type],c=Jr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,v,m;if(p&&p!==u){let x=Math.floor(d/p),g="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,_=t.cache.get(g);_||(v=new c(o,x*p,i.count*p/h),_=new Cs(v,p/h),t.cache.add(g,_)),m=new Ps(_,l,d%p/h,f)}else o===null?v=new c(i.count*l):v=new c(o,d,i.count*l),m=new Je(v,l,f);if(i.sparse!==void 0){let x=_h.SCALAR,g=Jr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,T=new g(a[1],_,i.sparse.count*x),S=new c(a[2],y,i.sparse.count*l);o!==null&&(m=new Je(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,I=T.length;P<I;P++){let N=T[P];if(m.setX(N,S[P*l]),l>=2&&m.setY(N,S[P*l+1]),l>=3&&m.setZ(N,S[P*l+2]),l>=4&&m.setW(N,S[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Mp[d.magFilter]||At,h.minFilter=Mp[d.minFilter]||Cn,h.wrapS=bp[d.wrapS]||Bn,h.wrapT=bp[d.wrapT]||Bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Kt&&h.minFilter!==At,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let f=d;t.isImageBitmapLoader===!0&&(f=function(v){let m=new It(v);m.needsUpdate=!0,d(m)}),t.load(Ci.resolveURL(u,s.path),f,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),ci(u,a),u.userData.mimeType=a.mimeType||m0(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ke.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ns,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ls,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Yr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[ke.KHR_MATERIALS_UNLIT]){let u=i[ke.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Se(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],kt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Tt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Nn);let h=s.alphaMode||yh.OPAQUE;if(h===yh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===yh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==kn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new he(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==kn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==kn){let u=s.emissiveFactor;o.emissive=new Se().setRGB(u[0],u[1],u[2],kt)}return s.emissiveTexture!==void 0&&a!==kn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Tt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),ci(u,s),t.associations.set(u,{materials:e}),s.extensions&&er(i,u,s),u})}createUniqueName(e){let t=et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Sp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=f0(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ke.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Sp(new Ze,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?u0(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let v=h[p],m=a[p],x,g=c[p];if(m.mode===_n.TRIANGLES||m.mode===_n.TRIANGLE_STRIP||m.mode===_n.TRIANGLE_FAN||m.mode===void 0)x=s.isSkinnedMesh===!0?new Ka(v,g):new pt(v,g),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),m.mode===_n.TRIANGLE_STRIP?x.geometry=xh(x.geometry,vo):m.mode===_n.TRIANGLE_FAN&&(x.geometry=xh(x.geometry,Xs));else if(m.mode===_n.LINES)x=new eo(v,g);else if(m.mode===_n.LINE_STRIP)x=new Gr(v,g);else if(m.mode===_n.LINE_LOOP)x=new to(v,g);else if(m.mode===_n.POINTS)x=new Ei(v,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&p0(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),ci(x,s),m.extensions&&er(i,x,m),t.assignFinalMaterial(x),u.push(x)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&er(i,u[0],s),u[0];let d=new fn;s.extensions&&er(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dt(li.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Vn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new be;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ja(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],f=i.samplers[p.sampler],v=p.target,m=v.node,x=i.parameters!==void 0?i.parameters[f.input]:f.input,g=i.parameters!==void 0?i.parameters[f.output]:f.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",g)),c.push(f),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],v=u[3],m=u[4],x=[];for(let g=0,_=d.length;g<_;g++){let y=d[g],T=p[g],S=f[g],P=v[g],I=m[g];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let N=n._createAnimationTracks(y,T,S,P,I);if(N)for(let V=0;V<N.length;V++)x.push(N[V])}return new Ji(s,void 0,x)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,g0)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Is:c.length>1?h=new fn:c.length===1?h=c[0]:h=new rt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),ci(h,s),s.extensions&&er(n,h,s),s.matrix!==void 0){let u=new be;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new fn;n.name&&(s.name=i.createUniqueName(n.name)),ci(s,n),n.extensions&&er(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof sn||d instanceof It)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];Pi[s.path]===Pi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Pi[s.path]){case Pi.weights:c=ai;break;case Pi.rotation:c=Gn;break;case Pi.position:case Pi.scale:c=Wn;break;default:switch(n.itemSize){case 1:c=ai;break;case 2:case 3:default:c=Wn;break}break}let h=i.interpolation!==void 0?h0[i.interpolation]:Dr,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let f=new c(l[d]+"."+Pi[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),a.push(f)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jh(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Gn?Wh:bo;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function v0(r,e,t){let n=e.attributes,i=new $t;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),o.normalized){let h=jh(Jr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new E,l=new E;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let v=jh(Jr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Qt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Sp(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=Xh[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return He.workingColorSpace!==kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${He.workingColorSpace}" not supported.`),ci(r,e),v0(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?d0(r,e.targets,t):r})}function Tp(r){let e=new Map,t=new Map,n=r.clone();return Ap(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Ap(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Ap(r.children[n],e.children[n],t)}var sr=!0,Dt=document.querySelector("canvas"),st=new Za({canvas:Dt,antialias:!0,powerPreference:"high-performance",alpha:!1}),ct=new Rs,$e=new dt(28,1,.08,250),Lp=new Zr,[x0,_0,Ro,Ep,Co]=await Promise.all(["conifers.png","inscription.jpg","surfaces.png","spruce-spray.png","path-samples.png"].map(r=>Lp.loadAsync("assets/"+r)));Co&&(Co.anisotropy=Math.min(8,st.capabilities.getMaxAnisotropy()));Ro&&(Ro.anisotropy=Math.min(6,st.capabilities.getMaxAnisotropy()));var Yh=58418;function Ce(){return Yh=Math.imul(Yh,1664525)+1013904223>>>0,Yh/4294967296}var Po=512,$h=new Uint8Array(Po*Po*4);for(let r=0;r<$h.length;r++)$h[r]=Ce()*256;var rr=new ri($h,Po,Po);rr.wrapS=rr.wrapT=Bn;rr.minFilter=Cn;rr.magFilter=At;rr.generateMipmaps=!0;rr.needsUpdate=!0;var Ge={clockT:{value:0},noiseTex:{value:rr},weather:{value:1},plate:{value:x0},characters:{value:_0},screenRes:{value:new he}};sr&&(Ge.surfaceMap={value:typeof Ro>"u"?null:Ro},Ge.skyField={value:null},Ge.needleMap={value:typeof Ep>"u"?null:Ep},Ge.soilMap={value:typeof Co>"u"?null:Co});var y0=`
${sr?"#define ROAM":""}
uniform sampler2D noiseTex,plate,characters;
uniform float clockT,weather;
uniform vec2 screenRes;
varying vec3 wp,wn;
varying vec2 vUv;
float sat(float v){return clamp(v,0.,1.);}
float n(vec2 uv){return texture2D(noiseTex,uv/512.).x-.5;}
float fractal(vec2 p){
 return n(p)*.64+n(p*2.1)*.36+n(p*4.4)*.22+n(p*9.2)*.15+n(p*18.5)*.11;
}
#ifdef ROAM
uniform sampler2D surfaceMap,soilMap;
vec3 sampleSoil(vec2 p,vec2 quadrant){
 vec2 u=1.-abs(mod(p,2.)-1.);
 return texture2D(soilMap,quadrant*.5+.011+.478*u).rgb;
}
uniform highp sampler2D skyField;
// Mirrored addressing stays within one quadrant even near a tile boundary.
vec3 grainMap(vec2 p,vec2 quadrant){
 vec2 u=1.-abs(mod(p,2.)-1.);
 return texture2D(surfaceMap,quadrant*.5+.016+.468*u).rgb;
}
vec3 reliefNormal(vec3 base,float height){
 vec3 ax=dFdx(wp),az=dFdy(wp);
 vec3 u=cross(az,base),v=cross(base,ax);
 float det=dot(ax,u);
 vec3 grad=sign(det)*(dFdx(height)*u+dFdy(height)*v);
 return normalize(base-grad/max(.000000001,abs(det)));
}
float skyTap(vec3 p,vec2 ray,vec2 tile){
 vec2 coord=(p.xz+ray*p.y-vec2(0.,-69.))/vec2(64.,238.)+.5;
 if(any(greaterThan(abs(coord-.5),vec2(.498))))return 1.;
 vec2 uv=.5*(tile+coord);
 vec2 q=vec2(.00058,.00029);
 vec4 y=50.-60.*vec4(texture2D(skyField,uv+q).r,texture2D(skyField,uv-q).r,
  texture2D(skyField,uv+vec2(q.x,-q.y)).r,texture2D(skyField,uv+vec2(-q.x,q.y)).r);
 return 1.-dot(smoothstep(vec4(.092),vec4(.53),y-p.y),vec4(.25));
}
float openSky(vec3 p,vec3 N){
 vec3 q=p+N*.061;
 float sky=skyTap(q,vec2(.53,.23),vec2(0.,0.))+skyTap(q,vec2(-.64,-.25),vec2(1.,0.))
  +skyTap(q,vec2(.18,-.69),vec2(0.,1.))+skyTap(q,vec2(-.21,.55),vec2(1.,1.));
 return .695+.07625*sky;
}
#endif
#ifdef ROAM
vec3 linearPigment(vec3 s){
 s=max(vec3(0.),s);
 return mix(s/12.92,pow((s+.055)/1.055,vec3(2.4)),step(.04045,s));
}
vec3 swatch(vec3 c){
 c=max(vec3(0.),c);
 return mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
}
// Integrate a near veil and a second layer of blowing snow along the avenue.
vec3 atmosphere(vec3 light){
 vec3 ray=wp-cameraPosition;
 float d=length(ray);
 // In-scattered light through the first few metres of air and the
 // thicker drifting snow farther up the hill. Match the overcast sky.
 vec3 mid=cameraPosition+ray*.54;
 vec2 phase=vec2(.012,-.006)*clockT;
 float eddy=fractal(mid.xz*.054+phase+mid.y*.032);
 float extinction=d*(.0006+.00312*weather)*(1.+.14*eddy);
 extinction+=max(0.,d-25.)*(.0014+.0076*weather)*(.83+eddy*.44);
 float proximity=1.-exp(-extinction);
 vec3 skyGlow=linearPigment(vec3(.745,.767,.811));
 return mix(light,skyGlow,proximity);
}
#endif
vec3 finishFilm(vec3 c){
 #ifdef ROAM
 return atmosphere(linearPigment(c));
 #else
 vec2 q=gl_FragCoord.xy/screenRes-.5;
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(clockT*24.),vec2(.06711056,.00583715))));
 c=(c-.43)*1.091+.432;
 c+=vec3(-.016,.001,.012)*(1.-smoothstep(.18,.78,c.r));
 c*=1.-.35*dot(q,q);
 return c+.016*(grain-.5);
 #endif
}
`,zo=`
varying vec3 wp,wn;
varying vec2 vUv;
void main(){
 wp=(modelMatrix*vec4(position,1.)).xyz;
 wn=normalize(mat3(modelMatrix)*normal);
 vUv=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function Ot(r,e={}){return new Et({uniforms:Ge,vertexShader:zo,fragmentShader:y0+r,...e})}function Ht(r,e,t=0,n=0,i=0){let s=new pt(r,e);return s.position.set(t,n,i),ct.add(s),s}var su=matchMedia("(pointer:coarse)").matches,tr=await(async()=>{let r=new Mo,e=a=>r.loadAsync("assets/winter/"+a+".glb"),t={};await Promise.all(["granite","cedar","bronze"].map(async a=>{t[a]=await Promise.all(["normal","roughness"].map(async o=>{let l=await Lp.loadAsync("assets/winter/"+a+"-"+o+".png");return l.wrapS=l.wrapT=Bn,l.anisotropy=Math.min(4,st.capabilities.getMaxAnisotropy()),l}))}));let[n,i]=await Promise.all([Promise.all([0,1,2].map(a=>a===0&&su?null:e("approach"+a))),Promise.all(["visitor","umbrella"].map(e))]);return{kits:n.map((a,o)=>{let l={};return a&&a.scene.traverse(c=>{if(!c.isMesh)return;let h=c.geometry;if(!h.attributes.color)throw Error("Missing ambient occlusion in "+c.name);h.setAttribute("painted",h.attributes.color),h.computeBoundingSphere(),l[c.name.replace(/L[12]$/,"")]=h}),l}),walkers:i,maps:t}})(),Np=[],Zh=new Map;function Qr(r,e,t,n,i=1,s=0){let a=r.startsWith("Lamp")?"Lamp":r.startsWith("Maple")?"Maple":r,o=b0(a),l=su?1:0,c=Ht(tr.kits[l][r],o,e,t,n);return c.name=r,c.rotation.y=s,c.scale.setScalar(i),Np.push({name:r,obj:c,level:l}),c}function M0(){for(let r of Np){let{name:e,obj:t}=r,n=t.position.distanceTo($e.position),i=e==="Torii"?30:13,a=Math.max(su?1:0,n>(e==="Torii"?68:38)+(r.level===2?-3:3)?2:n>i+(r.level?-1:1)?1:0);a!==r.level&&(t.geometry=tr.kits[a][e],r.level=a)}}function b0(r){if(Zh.has(r))return Zh.get(r);let e=r==="Torii"||r==="Lamp",t=r==="Gatehouse"||r==="Maple",n=e?"granite":t?"cedar":"bronze",[i,s]=tr.maps[n],a=zo.replace("void main(){","attribute vec4 painted; varying vec3 pigment; void main(){pigment=painted.rgb;"),o=Ot(`varying vec3 pigment; uniform sampler2D micro,weathering,metalNormal,metalRough;
const bool graniteSurface=`+e+", timberSurface="+t+", lampFace="+(r==="Lamp")+", gateFace="+(r==="Torii")+`;
`+S0(),{vertexShader:a,uniforms:{...Ge,micro:{value:i},weathering:{value:s},metalNormal:{value:tr.maps.bronze[0]},metalRough:{value:tr.maps.bronze[1]}}});return Zh.set(r,o),o}function S0(){return`
 void main(){
  vec3 N=normalize(wn);
  vec3 V=normalize(cameraPosition-wp);
  vec2 p=abs(N.y)>.76?wp.xz:(abs(N.z)>.64?wp.xy:wp.zy);
  if(gateFace&&wp.y<4.89)p=vec2(atan(wp.x-sign(wp.x)*(2.94-.068*wp.y),wp.z)*.35,wp.y);
  float damp=fractal(p*vec2(16.,1.2)+fractal(p*3.3)*.24);
  float weather=fractal(p*.74)+.54*fractal(p*4.8);
  bool metal=pigment.g>pigment.r*1.19&&pigment.b>pigment.r*1.11;
  vec2 uv=p*(timberSurface?1.24:2.17);
  vec3 tangent=normalize(abs(N.y)>.76?cross(N,vec3(0.,0.,1.)):cross(vec3(0.,1.,0.),N));
  vec3 bitangent=normalize(cross(N,tangent));
  vec3 B=(metal?texture2D(metalNormal,uv):texture2D(micro,uv)).xyz*2.-1.;
  float rough=metal?texture2D(metalRough,uv).r:texture2D(weathering,uv).r;
  N=normalize(N+(.24+.19*rough)*(tangent*B.x+bitangent*B.y));
  vec3 alb=pigment;
  vec3 mineral=grainMap(p*1.31+.066*weather,graniteSurface?vec2(0.,1.):vec2(1.,0.));
  if(graniteSurface&&!metal){
   float rain=smoothstep(.167,.65,damp+.49*weather);
   vec3 grain=mix(vec3(1.),mineral*2.,.73);
   alb*=clamp(grain,.45,1.46)*(1.+weather*.27+damp*.29-.31*rain);
   alb*=vec3(1.006,.934,.856);
   float foot=1.-smoothstep(.14,.77,wp.y+.08*weather);
   alb*=1.-.30*foot;
   rough-=rain*.22;
  }else if(timberSurface){
   alb*=.85+.42*mineral.r+.38*damp;
  }
  vec3 L=normalize(vec3(-.23,.92,.31));
  float sky=openSky(wp,N);
  float fres=pow(1.-max(.0,dot(N,V)),5.);
  float shine=pow(max(0.,dot(N,normalize(V+L))),mix(60.,3.,rough));
  float fill=.28+.107*max(0.,-N.y);
  float irradiance=fill+.30+.26*N.y+.12*dot(N,L);
  vec3 radiance=alb*sky*irradiance*vec3(.989,.984,1.01);
  radiance+=sky*(.005+.021*fres+.028*shine*(1.-rough));
  if(metal)radiance+=alb*(.065+.34*shine);
  if(lampFace&&pigment.r>.33&&pigment.r>pigment.g*1.41){
   radiance=alb*(.42+.11*sin(wp.z*2.15)+.09*weather);
  }
  gl_FragColor=vec4(atmosphere(radiance),1.);
 }
`}function w0(){Qr("Torii",0,0,0);for(let n of[-1,1]){let i=n*(n<0?8.45:8.34),s=n<0?-1.13:-1.52;Qr("Gatehouse",i,at(s),s),Ct(i,s,3.28,5.64),je.wall(i,at(s),s,3.18,2.78,5.35),je.mantle(i,at(s)+3.933,s,4.28,6.44,0,a=>-.482*Math.abs(a),"\u5165\u53E3\u6728\u5C4B"),je.mantle(i,at(s)+4.029,s,.243,6.62,0,()=>0,"\u5165\u53E3\u5C4B\u810A")}let r=-4.44,e=4.49;Qr("Notice",r,0,e,1,1.42),Ct(r,e,1.15,1.4),je.mantle(r,1.686,e,1.609,.314,1.42,()=>0,"\u544A\u793A\u724C"),[[-7.49,2.06,.92,3.43],[7.61,1.2,1.02,.18],[-9.21,-11.76,1.08,3.61],[9.63,-16.21,1.123,.62],[9.05,-33,1.22,.935],[-9.22,-39,1.14,3.44]].forEach(([n,i,s,a],o)=>{Qr("Maple"+o%2,n,at(i),i,s,a),Dn(n,i,.39*s,.87),Ct(n,i,.66*s)})}var qn=Ot(`
void main(){
 vec3 norm=normalize(wn);
 vec2 p=wp.xy+wp.z*vec2(.88,.45)+wp.y*vec2(0.,.19);
 p.y+=wp.z*abs(norm.y);
 if(wp.y<4.9 || (wp.z>.232 && wp.y<5.91)){
    float c=sign(wp.x)*(2.94-.068*wp.y);
    p=vec2(.35*atan(wp.x-c,wp.z)+c,wp.y);
 }
 vec2 b=vec2(abs(wp.x),wp.y);
 float wash=fractal(p*vec2(13.,1.3)+fractal(p*6.)*.32);
 float mottling=fractal(p*3.3)+.6*fractal(p*19.);
 float chips=fractal(p*47.);
 vec4 sand=texture2D(noiseTex,p*.254);
 float fleck=sand.g-.5;
 float grime=smoothstep(.08,.48,wash+.32*mottling);
 float mineral=smoothstep(.16,.57,mottling+.52*chips);
 float h=wash*.09+mottling*.123+chips*.092+fleck*.093;
 float pillar=abs(b.x-(2.94-.068*b.y));
 float ao=1.;
 // Occlusion below the roof, behind plaque and around the crosspiece.
 ao-=.30*exp(-abs(5.98-b.y)*6.)*step(b.y,5.99);
 ao-=.19*exp(-abs(6.405-b.y)*13.)*step(b.y,6.405);
 ao-=.34*exp(-length(max(vec2(b.x-.49,abs(b.y-5.87)-.68),vec2(0.)))*9.);
 ao-=.26*exp(-max(0.,pillar-.31)*10.)*exp(-max(0.,abs(b.y-5.16)-.24)*12.)*step(wp.z,.237);
 ao-=.125*exp(-max(0.,abs(b.y-5.16)-.25)*9.)*step(.238,wp.z);
 ao-=.33*exp(-b.y*4.);
 ao-=.23*exp(-abs(5.89-b.y)*2.6)*step(b.y,5.9)*step(pillar,.36);
 ao-=.11*exp(-abs(4.93-b.y)*3.4)*step(b.y,4.93);
 float softSky=.48+.157*norm.y+.143*abs(norm.z)+.135*norm.x*sign(-wp.x);
 softSky+=.043*cos(b.y*2.1+.5*wp.x)+.024*cos(b.y*4.13);
 softSky-=.24*pow(1.-abs(norm.z),2.);
 float rim=pow(1.-sat(dot(norm,normalize(cameraPosition-wp))),4.);
 vec3 albedo=vec3(.617,.552,.494)+h+mineral*vec3(.072,.084,.088)-grime*vec3(.102,.09,.085);
 albedo-=.115*smoothstep(.84,1.,sand.r);
 albedo+=.139*smoothstep(.79,1.,sand.b);
 vec3 lit=albedo*(softSky+.035+chips*.11+fleck*.073)*ao;
 lit+=vec3(.041,.060,.082)+vec3(.06,.068,.095)*rim;
 lit+=vec3(.02,.022,.029)*exp(-b.y*1.1);
 #ifdef ROAM
 vec3 granite=grainMap(p*1.243+.054*mottling,vec2(0.,1.));
 float crystal=granite.g-.5;
 vec3 roughN=reliefNormal(norm,crystal*.0028);
 float rain=smoothstep(.155,.48,wash+.62*mottling-.23*crystal);
 lit+=(granite-vec3(.518,.501,.477))*.413*ao;
 lit+=.132*dot(roughN-norm,normalize(vec3(-.7,.91,.45)));
 lit*=vec3(1.045,.993,.954)-rain*vec3(.238,.17,.19);
 vec3 flecks=sampleSoil(p*1.48,vec2(0.,1.));
 float streaks=fractal(p*vec2(21.,1.3)+wash*.37);
 float weep=smoothstep(.087,.295,.66*streaks+.26*mottling+.3*granite.g-.104);
 float joint=abs(b.x-3.017+.042*fractal(p*6.));
 float runoff=exp(-joint*19.)*smoothstep(5.83,6.29,b.y);
 lit+=.27*(flecks-vec3(.31))+.045*streaks;
 lit*=vec3(1.045,1.026,.989)-(.097*weep+.146*runoff);
 lit*=openSky(wp,norm);
 #endif
 if(${!sr} && wp.y<.079)discard;
 float wet=smoothstep(.11,.52,.28-b.y+.35*mottling);
 lit*=1.-.28*wet;
 float dust=smoothstep(.36,.67,wash*.3+mottling*.45+chips*.75+fleck*.6+max(0.,-norm.x)*.12);
 lit=mix(lit,vec3(.72,.765,.82),dust*.54);
 lit=mix(lit,vec3(.63,.685,.755),.087*weather);
 gl_FragColor=vec4(finishFilm(lit),1.);
}`),T0=Ot(`
void main(){
 vec3 normal=normalize(wn);
 vec2 p=wp.xy+wp.z*vec2(.52,.72);
 float m=fractal(p*5.)+.25*fractal(p*38.);
 float edge=.5-.5*normal.y;
 float light=.688+.235*edge+.046*m+.025*n(p*170.)-.04*abs(normal.x);
 light-=.09*exp(-wp.y*16.)+.082*max(0.,normal.y);
 vec3 color=vec3(.953,.974,1.02)*light+vec3(-.032,0.,.031)*(1.-edge);
 gl_FragColor=vec4(finishFilm(color),1.);
}`);function au(r,e,t,n,i,s,a=qn,o=.014){let l=new Hn;return l.moveTo(-r/2+o,-e/2+o),l.lineTo(r/2-o,-e/2+o),l.lineTo(r/2-o,e/2-o),l.lineTo(-r/2+o,e/2-o),l.closePath(),ko(l,t,a,o,n,i,s)}function ko(r,e,t,n,i=0,s=0,a=0){let o=new jr(r,{depth:e-2*n,bevelSegments:3,bevelThickness:n,bevelSize:n,curveSegments:28});return o.translate(0,0,n-e/2),Ht(o,t,i,s,a)}function Io(r){return .334*Math.pow(Math.abs(r/4.68),3.08)}function ou(r,e,t,n,i,s,a,o){let l=new Hn;for(let c=0;c<=128;c++){let h=(c/64-1)*r,u=t+Io(h)*i;c===0?l.moveTo(h,u):l.lineTo(h,u)}for(let c=128;c>=0;c--){let h=(c/64-1)*(r-n);l.lineTo(h,e+Io(h)*i*.67)}return l.closePath(),ko(l,s,a,o)}var Vo=typeof tr<"u",A0=ct.children.length;ou(3.84,5.98,6.421,.029,.19,.61,qn,.021);ou(4.48,6.36,6.48,.052,.99,.692,qn,.018);ou(4.68,6.46,6.754,.16,1,.824,qn,.023);au(7.78,.49,.425,0,5.165,0);au(.42,.69,.39,0,5.702,0);function lu(r,e,t,n,i,s,a,o=0){let l=new Lt(1,1,1,28,Math.max(55,Math.round((e-r)*48)),!0),c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getY(h)+.5,d=r+u*(e-r),p=c.getX(h),f=c.getZ(h),v=Math.pow(Math.max(0,Math.sin(Math.PI*u)),.12),m=d+o,x=Math.sin(m*5)*.13+Math.cos(9*m)*.09+Math.sin(m*18)*.04+.026*Math.cos(m*29+f),_=i*(1+.028*m+.004*m*m)*(1+x+.006*Ce()+.24*Math.sin(d*2.3));c.setXYZ(h,d,t+Io(d)*s+v*_*(.61+.93*p)+.004*Ce(),a+n*f*Math.min(1,v*1.38)*(1+.041*x+.012*Math.sin(21*m)))}l.computeVertexNormals(),Ht(l,T0).material.side=Nn}sr||lu(-4.7,4.7,6.757,.463,.123,1,0);sr||lu(-3.89,3.89,5.413,.24,.054,0,0,1);var E0=Ot(`
 void main(){
  vec2 p=wp.xz;
  float f=fractal(p*8.)+.5*fractal(p*39.);
  float light=.837+.06*wn.z+.031*wn.x+.071*f+.015*n(p*153.);
  light-=.21*exp(-abs(length(vec2(abs(p.x)-2.94,p.y))-.347)*10.);
  vec3 col=vec3(.926,.959,1.026)*light;
  gl_FragColor=vec4(finishFilm(col),max(smoothstep(.002,.073,wp.y),1.-smoothstep(.39,.56,length(vec2(abs(p.x)-2.94,p.y)))));
 }`,{transparent:!0});for(let r of[-1,1]){let e=new Lt(.316,.359,6.19,112,82),t=e.attributes.position;for(let a=0;a<t.count;a++){let o=t.getY(a)+2.94,l=t.getX(a),c=t.getZ(a),h=1+.005*Math.sin(o*7+l)+.003*Math.sin(o*13+c*17)+.003*Ce();t.setXYZ(a,(2.94-.068*o)*r+l*h,o,c*h)}e.computeVertexNormals(),Ht(e,qn),Ht(new Lt(.396,.343,.092,88),qn,r*2.53,5.945,0),Ht(new Lt(.405,.405,.032,88),qn,r*2.53,5.988,0);let n=new Hn;n.moveTo(-.79,5.41),n.lineTo(.79,5.41),n.lineTo(.84,5.653),n.quadraticCurveTo(0,5.41,-.84,5.653),n.closePath(),ko(n,.272,qn,.013,r*2.59,0,0);let i=new Rt(2.65,2.12,104,72);i.rotateX(-Math.PI/2);let s=i.attributes.position;for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getZ(a),c=Math.sqrt((o*o*.71+l*l)*1.14),h=1-li.smoothstep(c,.13,1),u=.047*Math.sin(11*o+3*l)*Math.sin(l*9+r)+.024*Math.cos(o*17+l*21)+.017*Math.cos(o*41-l*10)+.019*Ce();s.setY(a,-.002+h*(.21+u+.07*o*r+.039*Math.cos(5*o+3*l+r)))}i.computeVertexNormals(),sr||Ht(i,E0,3.05*r,0,0)}if(Vo)for(let r of ct.children.slice(A0))r.material!==qn||Math.abs(r.position.y)<.001&&Math.abs(r.position.x)>2.58||(ct.remove(r),r.geometry.dispose());var Up=Ot(`
void main(){
 vec2 p=wp.xy;
 float h=fractal(p*19.)+.3*n(p*190.);
 float light=.51+.39*wn.y+.16*wn.x+.12*abs(wn.z);
 vec3 patina=mix(vec3(.092,.117,.13),vec3(.215,.305,.289),smoothstep(-.22,.65,h));
 gl_FragColor=vec4(finishFilm(patina*light+vec3(.06,.074,.086)+.05*h),1.);
}`),Di=new Hn;Di.moveTo(-.523,.73);Di.bezierCurveTo(-.32,.735,-.31,.697,-.195,.724);Di.bezierCurveTo(-.08,.766,.09,.689,.224,.72);Di.quadraticCurveTo(.38,.75,.523,.73);for(let r of[1,-1]){r<0&&Di.lineTo(-.523,-.73);for(let e=0;e<9;e++){let t=.73-e*1.46/9;Di.quadraticCurveTo((e%3===0?.46:.555)*r,(t-.081)*r,.523*r,(t-1.46/9)*r)}}Di.closePath();ko(Di,.12,Up,.013,0,5.86,.474);au(.825,1.225,.034,0,5.86,.543,Up,.009);var R0=Ot(`
void main(){
 vec2 uv=mix(vec2(.168,.14),vec2(.814,.877),vUv);
 // Filter in source space before grading, retaining patina and broken edges.
 float d=length(cameraPosition-wp);
 vec2 px=vec2(1./480.,1./640.)*clamp(.6+.115*d,.75,5.);
 vec3 t=vec3(0.);
 for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
  vec2 o=vec2(float(i),float(j));
  t+=texture2D(characters,uv+o*px).rgb*exp(-.5*dot(o,o))*.1621;
 }
 float wear=fractal(wp.xy*36.);
 vec3 metal=(t*vec3(.82,.83,.88)+vec3(.037,.043,.052))*(.94+.23*wear);
 metal+=vec3(.012,.018,.022)*n(wp.xy*116.);
 metal=mix(metal,vec3(.37,.42,.46),min(.25,d*.006)*weather);
 gl_FragColor=vec4(finishFilm(metal),1.);
}`);Ht(new Rt(.79,1.185),R0,0,5.86,.562);sr||lu(-.531,.531,6.593,.076,.024,0,.478,1);for(let r of[-1,1])Ht(new si(.031,18,14),qn,r*.306,5.17,.535);var hn=(()=>{let s=new Uint8Array(13209800);s.fill(64);let a=new Br(s,514,514,25);a.format=go,a.magFilter=a.minFilter=At,a.needsUpdate=!0,Ge.imprint={value:a};let o=new Uint8Array(448*3072),l=new ri(o,448,3072,Qi);l.minFilter=l.magFilter=At,l.needsUpdate=!0,Ge.trailMap={value:l};function c(D){let Y=(D.x+14)*16-.5,$=(D.z+169)*16-.5,ie=Math.max(0,D.depth-Nt.depth(D.x,D.z)+D.at);for(let se=Math.floor($)-3;se<=$+4;se++)for(let w=Math.floor(Y)-3;w<=Y+4;w++){let A=(w-Y)*D.cos-(se-$)*D.sin,z=(w-Y)*D.sin+(se-$)*D.cos,B=Math.hypot(A,Math.max(0,Math.abs(z)-1.48)),b=ie*(1-qe(B,.44,1.62))*3220,U=w+448*se;o[U]=Math.max(o[U],b)}l.needsUpdate=!0}let h=new Map,u=new Array(25),d=new Set,p=(D,Y)=>D+","+Y,f=D=>(D%5+5)%5,v=(D,Y)=>f(D)+f(Y)*5,m=0,x=.13,g=1,_=0,y=null,T=0,S=[],P=1/0,I=1/0,N=new Set,V=D=>D-Math.floor(D),G=D=>V(Math.sin(73.337*D+38.5)*58291.145),H=Math.ceil(.236*128);function X(D,Y,$,ie){let{x:se,z:w,cos:A,sin:z,side:B,depth:b,id:U,at:M}=ie,L=Math.max(0,Nt.depth(se,w)-M);if(L>=b)return;let O=(se-Y)*128-.5,K=(w-$)*128-.5,k=Math.max(0,Math.ceil(O-H)),Q=Math.min(513,Math.floor(O+H)),te=Math.max(0,Math.ceil(K-H)),ae=Math.min(513,Math.floor(K+H)),fe=1-L/b;for(let pe=te;pe<=ae;pe++)for(let me=k;me<=Q;me++){let le=(me-O)/128,ge=(pe-K)/128,_e=(le*A-ge*z)*B,ue=-ge*A-le*z;if(Math.abs(_e)>.129||Math.abs(ue)>.215)continue;let Te=Math.exp(-((ue+.032)**2)*1430),Le=.059+.006*Math.tanh(24*ue)-.012*Te,Ae=Math.max(0,ue-.089),ve=Math.max(0,-ue-.101),Pe=_e-.005*Te+.006*Math.max(0,ue)*7,Be=Math.hypot(Pe,Ae+ve)-Le;if(Be>.061)continue;let bt=Math.sin(192*_e+U)*Math.sin(147*ue-U)+.57*Math.cos(368*_e-314*ue),Ft=Be+bt*.004+.0035*Math.sin(ue*72+U),St=1-qe(Ft,-.018,.021),Gt=Math.exp(-(((Ft-.031)/.018)**2))*(.23+.094*bt+.12*Math.sin(69*ue+U)),Wt=.86-.32*Te+.095*Math.cos(ue*38+2)+.046*bt,Z=b*fe*Gt,Mn=St*b*fe*Wt,ar=Math.abs(V((ue-.42*Math.abs(Pe))/.035)-.5),ea=(.007*(qe(ar,.12,.36)*(1-qe(Math.abs(Pe),.034,.054)))-.002+.0013*bt)*St*fe*fe*Math.min(1,b/.014),ui=(pe*514+me)*2,di=(D[ui]-64)*5e-4,Yn=Mn-Z;if(Yn>0){let rs=Math.min(.081,M,Math.max(Yn,di)+.115*Math.min(Yn,Math.max(0,di)));D[ui]=64+Math.round(2e3*rs),Yn>=di*.72&&(D[ui+1]=64+Math.round(2e3*(rs+ea)))}else di<=0&&Yn<di&&(D[ui]=D[ui+1]=Math.max(0,64+Math.round(2e3*Yn)))}}function j(D,Y,$,ie,se=0){let w=_+1,A=se||g;se||(g*=-1);let z=A*(.091+.031*G(w));if(D+=Math.cos($)*z,Y-=Math.sin($)*z,se||(y=$),hu(D,Y,-.02)&&Math.abs(Math.cos($))>.7)for(let[L,O]of is){let K=Math.floor((-Y-L)/.324);K>=0&&K<O&&(Y=-L-(K+.5)*.324)}$-=A*(.044+.098*G(w+4));let B=Nt.depth(D,Y);if(B<5e-4)return;_=w;let b=Math.min(B*.71,.046+.011*G(w*3)+.005*ie),U={x:D,z:Y,cos:Math.cos($),sin:Math.sin($),side:A,id:w,depth:b,at:B};c(U),se||S.push(U),S.length>8&&S.shift(),w>4096&&w%128===0&&q();let M=.25;for(let L=Math.floor((Y-M)/4);L<=Math.floor((Y+M)/4);L++)for(let O=Math.floor((D-M)/4);O<=Math.floor((D+M)/4);O++){let K=p(O,L),k=h.get(K);k||h.set(K,k=[]),k.push(U),d.add(K)}}function R(D,Y,$,ie,se){let w=$-D,A=ie-Y,z=Math.hypot(w,A);if(z<1e-7)return;let B=Math.atan2(-w,-A);for(;x<=z;){let b=D+w*(x/z),U=Y+A*(x/z);j(b,U,B,se?1:0);let M=Op(b,U);x+=M?.324:(se?.91:.623)+.054*(G(_*2)-.5)}x-=z}function F(D,Y){let $=v(D,Y),ie=p(D,Y),se=u[$],w=h.get(ie);if(!se&&!w||se===ie&&!d.has(ie))return;se&&N.delete(se);let A=s.subarray($*528392,($+1)*528392);if(A.fill(64),w){for(let z of w)X(A,D*4-1/128,Y*4-1/128,z);N.add(ie)}u[$]=w?ie:null,a.addLayerUpdate($),a.needsUpdate=!0}function q(){o.fill(0),l.needsUpdate=!0;for(let[D,Y]of h){let $=Y.filter(ie=>Nt.depth(ie.x,ie.z)-ie.at<ie.depth&&ie.id>_-4096);for(let ie of $)D===p(Math.floor(ie.x/4),Math.floor(ie.z/4))&&c(ie);$.length?h.set(D,$):h.delete(D),d.add(D)}}function W(D,Y,$){let ie=Math.floor(D/4),se=Math.floor(Y/4);if(m+=$,m-T>=25e-5&&(T=m,q()),ie===P&&se===I&&!d.size)return!1;P=ie,I=se;for(let w=se-2;w<=se+2;w++)for(let A=ie-2;A<=ie+2;A++)F(A,w);return d.clear(),!0}function ne(){x=.13,g=1,y=null,S.length=0}function ce(){for(let D of N)d.add(D);o.fill(0),l.needsUpdate=!0,h.clear(),ne(),_=0}return{update:W,segment:R,clear:ce,restart:ne,active:N,key:p,latest:S,other:(D,Y,$,ie)=>j(D,Y,$,0,ie),get heading(){return y},get count(){return _}}})(),cu=`
 uniform highp sampler2DArray imprint;
 const float pixelM=1./128.;
 vec2 trace(vec2 p){
  vec2 tileUV=p*.25;
  vec2 layer=mod(floor(tileUV),5.);
  vec2 at=(fract(tileUV)*512.+1.)/514.;
  return (textureLod(imprint,vec3(at,layer.x+layer.y*5.),0.).rg*255.-64.)*.0005;
 }
 float traceWeight(vec2 p){
  return 1.-smoothstep(4.6,7.8,length(cameraPosition.xz-p));
 }
`,Dp=`
 uniform sampler2D trailMap;
 vec3 imprintNormal(vec3 N,vec2 p,float thickness,out float cavity){
  float nearWeight=traceWeight(p);
  float k=nearWeight*thickness;
  vec2 uv=(p+vec2(14.,169.))/vec2(28.,192.);
  cavity=(1.-nearWeight)*thickness*texture2D(trailMap,uv).r*1.54;
  if(k<=0.)return N;
  vec2 h=trace(p);
  cavity+=k*clamp(h.g/.052,-.32,1.);
  vec2 dx=vec2(pixelM,0.);
  vec2 dz=dx.yx;
  vec2 slope=vec2(trace(p+dx).g-trace(p-dx).g,trace(p+dz).g-trace(p-dz).g)/(2.*pixelM);
  return normalize(N+k*vec3(slope.x,0.,slope.y));
 }`,{clamp:un,smoothstep:qe}=li,is=[[80,24],[121,36],[156,28]];function hu(r,e,t=0){return Math.abs(r)<2.9+t||-e>120&&Math.abs(r+6)<.93+t}function Op(r,e){return hu(r,e)&&is.some(([t,n])=>-e>=t&&-e<t+.324*n)}function at(r){let e=1.26*qe(-r,0,20)*(1-qe(-r,25,76)),t=.034*un(-r,0,80)-e;for(let[n,i]of is)t+=.158*un((-r-n)/.324,0,i);return t}function Xn(r,e){let t=Math.floor(r),n=Math.floor(e),i=qe(r-t,0,1),s=qe(e-n,0,1);function a(o,l){let c=Math.imul(o,61283)^Math.imul(l,304493);return c=Math.imul(c^c>>>15,668265261),(c^c>>>16)/2147483648}return(1-s)*((1-i)*a(t,n)+i*a(t+1,n))+s*((1-i)*a(t,n+1)+i*a(t+1,n+1))}function Qh(r,e){let t=Xn(r*1.21,e*1.63),n=Xn(r*.59,e*.51),i=qe(Math.abs(r)+.12*n,2.35,4.8),s=qe(e,22,23)*(1-qe(e,32,34)),a=i*(.046*n+.015*t+.013*Xn(r*3.6,e*3.3)),o=hu(r,e,.04)&&is.some(([l,c])=>-e>l-.25&&-e<l+.324*c+.25);return at(e)+(o?-.037:(1-s)*(a+.005*t+.003*n-.004))-s*.054}var Nt=(()=>{let n=new Float32Array(61440),i=new ri(n,128,480,Qi,rn);i.needsUpdate=!0,Ge.groundSnow={value:i};function s(o,l){return un(Math.floor(o*2+64),0,127)+128*un(Math.floor(l*2+380),0,479)}function a(o,l){let c=o*2+63.5,h=l*2+379.5,u=c-Math.floor(c),d=h-Math.floor(h),p=s(o-.25,l-.25),f=s(o+.25,l-.25),v=s(o-.25,l+.25),m=s(o+.25,l+.25);return((1-u)*n[p]+u*n[f])*(1-d)+((1-u)*n[v]+u*n[m])*d}return{width:128,height:480,data:n,map:i,step:.5,index:s,depth:a}})();function jn(r,e){return Qh(r,e)+Nt.depth(r,e)}var uu=`
 uniform highp sampler2D groundSnow;
 float depthAtGround(vec2 p){
  vec2 u=clamp(p*2.+vec2(63.5,379.5),vec2(0.),vec2(126.999,478.999));
  vec2 f=fract(u);
  ivec2 k=ivec2(u);
  return mix(mix(texelFetch(groundSnow,k,0).r,texelFetch(groundSnow,k+ivec2(1,0),0).r,f.x),
             mix(texelFetch(groundSnow,k+ivec2(0,1),0).r,texelFetch(groundSnow,k+ivec2(1),0).r,f.x),f.y);
 }
`,Fp=uu+`
 float remaining(vec2 p){
  return max(0.,depthAtGround(p)-traceWeight(p)*trace(p).r);
 }
 // A discontinuous first dusting becomes optically thick over a few mm.
 float coverage(vec2 p,float h){
  float rough=fractal(p*vec2(3.,5.))+.63*fractal(p*31.);
  float crystals=texture2D(noiseTex,p*.36).r;
  float threshold=.00008+.00194*crystals*crystals+.00125*(.49+rough);
  float filled=smoothstep(max(.00002,threshold-.00065),threshold+.00069,h);
  return (1.-exp(-h*clamp(487.+210.*rough,159.,812.)))*(.41+.59*filled);
 }
`,Bp=cu+uu+zo.replace("vUv=uv;",`
 vUv=uv;
 float w=traceWeight(wp.xz);
 float h=depthAtGround(wp.xz);
 float shoulder=smoothstep(1.97,3.61,abs(wp.x))*smoothstep(.04,.34,h);
 // Relief only in the top loose layer of the banks, zero at bare ground.
 h+=shoulder*(.037*sin(wp.x*5.3+wp.z*1.7)*cos(wp.z*3.21)+.017*sin(wp.z*12.4+wp.x*7.4));
 wp.y+=w>0.?max(0.,h-w*trace(wp.xz).r):h;
`),du=Ot(cu+Dp+Fp+`
uniform sampler2D contactMap,reflectionMap;
uniform mat4 waterProjection;
uniform vec2 planeAnchor;
uniform float planeSlope;
void main(){
 vec2 p=wp.xz;
 float cavity;
 vec3 N=imprintNormal(normalize(wn),p,1.,cavity);
 float road=smoothstep(22.4,23.2,p.y)*(1.-smoothstep(32.,32.8,p.y));
 vec2 contactUV=(p+vec2(16.,184.))/vec2(32.,224.);
 float contact=texture2D(contactMap,clamp(contactUV,.0,1.)).r;
 float clumps=fractal(p*3.7)+.37*fractal(p*26.);
 float edge=smoothstep(2.35,4.55,abs(p.x)+clumps*.61);
 // Wind crust, compacted trail and scattered facets catching the sky.
 vec2 wind=mat2(.84,.54,-.54,.84)*p;
 float crust=fractal(wind*vec2(5.,19.)+clumps*.21);
 float grain=fractal(p*96.);
 float crystals=n(p*261.);
 vec3 geom=normalize(cross(dFdx(wp),dFdy(wp)));
 if(geom.y<0.)geom=-geom;
 float slopeMix=.85*smoothstep(.025,.18,depthAtGround(p))*smoothstep(1.9,3.3,abs(p.x));
 if(slopeMix>.01){
  const vec2 dx=vec2(.24,0.);
  vec2 grad=vec2(depthAtGround(p+dx)-depthAtGround(p-dx),depthAtGround(p+dx.yx)-depthAtGround(p-dx.yx));
  geom=normalize(vec3(-grad.x,.48,-grad.y));
 }
 N=normalize(mix(N,geom,slopeMix));
 float shade=.847+.037*clumps+.019*crust+.028*grain+.024*crystals;
 shade+=.135*N.z+.12*N.x+.174*(N.y-1.);
 shade-=.172*cavity+.024*edge+.067*smoothstep(4.,8.,abs(p.x));
 shade+=smoothstep(.35,.46,crystals)*.07*(.8-cavity);
 shade+=.021*fractal(vec2(p.x*3.4,p.y*.41))+.029*fractal(p*17.);
 float pools=length(vec2(abs(p.x)-3.95,mod(p.y+5.5,6.)-3.));
 float lamps=exp(-pools*1.44)*(1.-smoothstep(-1.,1.,p.y))*(1.-smoothstep(75.,79.,-p.y));
 shade-=.107*lamps;
 float verm=length(vec2(abs(p.x+6.)-1.214,mod(p.y+109.45,.90)-.45));
 shade-=.24*exp(-verm*2.9)*smoothstep(-165.,-163.,p.y)*(1.-smoothstep(-109.,-108.,p.y));
 shade-=.072*smoothstep(2.4,10.,abs(p.x))*max(0.,.44+fractal(p*.61));
 shade-=.19*exp(-1.74*length(vec2(abs(p.x)-2.94,p.y)));
 shade-=.023*exp(-abs(p.y)*.74);
 vec3 col=shade*vec3(.939,.966,1.008)+.017*fractal(p*.51);
 col+=vec3(-.034,-.006,.022)*max(cavity,0.)+vec3(.093,.046,.006)*lamps;
 // Damp granite paving, joints filled with grit, and a darker gravel verge.
 vec2 joint=vec2(p.x/.914,p.y/.58);
 joint.x+=mod(floor(joint.y),2.)*.5;
 vec2 tile=floor(joint),seam=abs(fract(joint)-.5);
 float grit=fractal(p*49.)+.52*n(p*183.);
 float line=max(seam.x,seam.y)+.013*grit;
 float mortar=smoothstep(.479,.498+fwidth(line),line);
 float wear=fractal(p*vec2(.89,1.39))+.36*clumps-.15*n(tile);
 float puddle=fractal(p*.946+vec2(.37,.46))+.39*wear+.116*grit;
 float wet=smoothstep(-.14,.328,wear+.094*grit);
 float pool=smoothstep(.068,.201,puddle)*(1.-mortar*.76);
 wet=max(wet,pool);
 vec3 grains=sampleSoil((p+tile*.153)*1.56,vec2(0.,1.));
 vec3 chips=sampleSoil(p*1.16+clumps*.014,vec2(1.));
 vec3 litter=sampleSoil(p*.774+wear*.04,vec2(0.));
 vec3 pebbles=chips*vec3(.804,.825,.852)+.04;
 vec3 stone=.185+.4*grains+.087*n(tile)+.077*wear+.066*grit-.087*mortar-.103*wet;
 float shoulder=smoothstep(2.452,2.906,abs(p.x)+.151*clumps+grit*.047);
 float sidePath=(1.-smoothstep(.80,.976,abs(p.x+6.)+.067*clumps))
    *smoothstep(-166.,-165.,p.y)*(1.-smoothstep(-108.,-106.,p.y));
 shoulder*=1.-sidePath;
 float fall=smoothstep(2.714,4.327,abs(p.x)+1.82*fractal(p*1.89)+.46*grit);
 vec3 earth=mix(pebbles*.9,litter*vec3(.825,.872,.964),fall);
 earth*=.94+.28*wear;
 vec3 bare=mix(stone,earth,shoulder);
 bare*=.99-.32*exp(-2.08*length(vec2(abs(p.x)-2.94,p.y)))-.12*exp(-abs(p.y)*.59);
 bare=mix(bare,vec3(.147,.152,.16)+.28*chips+.065*grit,road);
 // Reflect the actual gate, trees, and lanterns in low places between
 // stones. Perturbation stays fixed to the ground as the viewer moves.
 vec4 mirror=waterProjection*vec4(wp,1.);
 vec2 uv=mirror.xy/max(.01,mirror.w)*.5+.5;
 float fade=1.-smoothstep(.391,.502,max(abs(uv.x-.5),abs(uv.y-.5)));
 vec2 wave=vec2(grit+grains.r-.3,fractal(p*vec2(26.,123.))+.69*clumps);
 uv+=wave*vec2(.024,.082)*(1.-.578*wet)*(1.-pool*.71);
 vec3 sky=swatch(textureLod(reflectionMap,uv,2.64-1.18*wet-.691*pool).rgb);
 float plane=planeAnchor.y+(wp.z-planeAnchor.x)*planeSlope;
 float valid=1.-smoothstep(.18,.49,abs(wp.y-plane));
 float fresnel=pow(1.-clamp(dot(normalize(cameraPosition-wp),N),0.,1.),4.);
 float sheen=(.143+.644*fresnel)*(.261+.548*wet+.405*pool)*(.95-.45*mortar)*(1.-.84*shoulder);
 bare=mix(bare,mix(vec3(.387,.406,.438),sky,fade*valid),sheen);
 bare+=vec3(.085,.044,.024)*lamps;
 float pack=coverage(p,remaining(p));
 vec3 lit=mix(linearPigment(bare),linearPigment(col),pack);
 lit*=(1.-contact*mix(.78,.48,pack))*mix(openSky(wp,N),1.,pack*.54);
 col=swatch(lit);
 gl_FragColor=vec4(finishFilm(col),1.);
}`,{vertexShader:Bp});function Ho(r,e,t,n,i,s){let a=new Rt(r,e,i,s).rotateX(-Math.PI/2),o=a.attributes.position,l=a.attributes.normal;for(let c=0;c<o.count;c++){let h=t+o.getX(c),u=n+o.getZ(c);o.setY(c,jn(h,u)),l.setXYZ(c,jn(h-.094,u)-jn(h+.094,u),.188,jn(h,u-.094)-jn(h,u+.094))}return Ht(a,du,t,0,n)}var zp=new Map,So=new Map;for(let r=-4;r<4;r++)for(let e=-46;e<11;e++){let t=Ho(4,4,4*r+2,4*e+2,32,32);zp.set(hn.key(r,e),{object:t,base:t.geometry})}for(let r of[-1,1])Ho(100,228,66*r,-70,36,456);Ho(230,75,0,81.5,88,30);Ho(230,74,0,-221,88,32);function C0(r){let e=new Rt(4,4,256,256).rotateX(-Math.PI/2),t=e.attributes.position,n=e.attributes.normal,i=r.attributes.position.array,s=r.attributes.normal.array;for(let a=0,o=0;a<=256;a++)for(let l=0;l<=256;l++,o++){let c=Math.min(31,l>>3),h=Math.min(31,a>>3),u=l/8-c,d=a/8-h,p=(c+h*33)*3,f=u+d>1,v=f?p+102:p,m=p+3,x=p+99,g=f?u+d-1:1-u-d,_=f?1-d:u,y=f?1-u:d;t.array[o*3+1]=i[v+1]*g+i[m+1]*_+i[x+1]*y;for(let T=0;T<3;T++)n.array[o*3+T]=s[v+T]*g+s[m+T]*_+s[x+T]*y}return e}function P0(r,e,t){hn.update(r,e,t);for(let[i,s]of So)hn.active.has(i)&&n(s.object)||(s.object.geometry.dispose(),s.object.geometry=s.base,So.delete(i));for(let i of hn.active){let s=zp.get(i);!s||So.has(i)||!n(s.object)||(s.object.geometry=C0(s.base),So.set(i,s))}function n(i){return Math.hypot(Math.max(0,Math.abs(r-i.position.x)-2),Math.max(0,Math.abs(e-i.position.z)-2))<8}}var pu=Ht(new si(199,48,28),Ot(`
 void main(){
  vec3 dir=normalize(wp-cameraPosition);
  float clouds=fractal(dir.xz*5./(max(.0,dir.y)+.33)+clockT*.015);
  vec3 c=vec3(.798,.821,.859)+(.014+clouds*.038)*smoothstep(.0,.45,dir.y);
  gl_FragColor=vec4(linearPigment(c),1.);
 }`,{side:oh,depthWrite:!1}));pu.renderOrder=-10;var Dn=(()=>{let t=new Uint8Array(1032192),n=new ri(t,384,2688,Qi);return n.magFilter=n.minFilter=At,n.needsUpdate=!0,Ge.contactMap={value:n},(i,s,a,o=1)=>{let l=(i+16)*12,c=(s+184)*12,h=(a+1.6)*12;for(let u=Math.max(0,Math.floor(c-h));u<Math.min(2688,c+h);u++)for(let d=Math.max(0,Math.floor(l-h));d<Math.min(384,l+h);d++){let p=Math.max(0,Math.hypot(d+.5-l,u+.5-c)/12-a),f=d+384*u;t[f]=Math.min(255,t[f]+o*(142*Math.exp(-p*9)+98*Math.exp(-p*1.95)))}}})(),kp=[];function Ct(r,e,t,n=t){kp.push([r,e,t/2+.24,n/2+.24])}for(let r of[-1,1])Ct(2.83*r,0,.78),Dn(2.94*r,0,.36);var fu=zo.replace("modelMatrix*vec4(position,1.)","modelMatrix*instanceMatrix*vec4(position,1.)").replace("mat3(modelMatrix)*normal","mat3(instanceMatrix)*normal");function Zs(r,e,t){if(!t.length)return;let n=new Hr(r,e,t.length),i=new rt;t.forEach(([s,a,o,l,c,h,u=0,d=0,p=0],f)=>{i.position.set(s,a,o),i.rotation.set(d,u,p,"YXZ"),i.scale.set(l,c,h),i.updateMatrix(),n.setMatrixAt(f,i.matrix)}),ct.add(n)}var Vp=[[],[]],Hp=[],Gp=[],Wp=[];Ge.branchDepth={value:0};var Xp=Ot(`
uniform float branchDepth;
 void main(){
  vec4 photo=texture2D(plate,vUv);
  float face=abs(dot(normalize(wn),normalize(cameraPosition-wp)));
  float clear=smoothstep(.13,.46,face);
  float cut=photo.a*clear*smoothstep(.26,1.64,length(cameraPosition-wp));
  if(cut<.41)discard;
  float Y=dot(photo.rgb,vec3(.26,.61,.13));
  vec3 c=mix(vec3(Y),photo.rgb,.28)*vec3(.693,.697,.721)+vec3(.022,.023,.033);
  float tips=smoothstep(.09,.36,photo.g)*smoothstep(.10,.37,vUv.y);
  float snow=1.-exp(-branchDepth*clamp(.48+fractal(wp.xz*3.)*.92,.01,1.3)*63.);
  c=mix(c,vec3(.751,.79,.84),tips*snow*.37);
  c*=.83+.19*vUv.y+.10*fractal(wp.xy*.35+wp.z);
  gl_FragColor=vec4(finishFilm(c),smoothstep(.36,.74,cut));
 }`,{side:Nn,alphaToCoverage:!0,vertexShader:fu});function Ys(r,e,t){let n=r<0?qe(-r,5,8)*(1-qe(-r,16,25))*qe(e,-43,-17)*(1-qe(e,9,23)):0;t*=1-.63*n;let i=Ce()>.51?1:0,s=at(e),a=t*(i?.55:.44)*(.78+.39*Ce()),o=Ce()*3,l=e<-179?a:Math.min(a,Math.max(4.6,2*Math.abs(r)-7.2));Gp.push([r,e,s,t,l]),Dn(r,e,.025*t,.84);let c=Math.abs(r)<13.7&&(e>=-180&&e<27||e<-180&&e>-194),h=t*(.0148+.0061*(.5+.5*Math.sin(11.829*r+e)));if(Hp.push([r,s+t*(c?.402:.254),e,h,(c?.748:.416)*t,h,o]),c)Wp.push([r,e,s,t,l,o,h]);else for(let u=0;u<3;u++)Vp[i].push([r,s-.38,e,l,t,l,o+u*Math.PI/3]);Math.abs(r)<14&&Ct(r,e,h*2.74)}for(let r of[-1,1]){for(let e=0;e<9;e++){let t=r*(1+Ce()*13),n=50+e*3;Ys(t,n,6+Ce()*7)}for(let e=0;e<240;e++){let t=19-Ce()*219,n=5.6+Math.pow(Ce(),1.36)*44;t<-88&&t>-118&&r<0&&n<20||r<0&&t<-115&&t>-148&&n<10||t<-148&&n<15||t>0&&n<7.8||Math.abs(t+26)<7&&r>0&&n<18||Ys(r*n,t,8+Ce()*16)}for(let e=6;e>-152;e-=6.1+Ce()*2.9){if(r<0&&e<-86)continue;let t=r*(6.5+Ce()*1.85),n=14+Ce()*8;e>1?Ys(t+r*3.4,e-2.7,n):Ys(t,e,n)}for(let e=0;e<34;e++)Ys(r*(2+Ce()*44),-184-Ce()*24,12+Ce()*11)}for(let r=0;r<2;r++){let e=new Rt(1,1,10,15);for(let t=0;t<e.attributes.position.count;t++){let n=e.attributes.position,i=e.attributes.uv.getX(t),s=e.attributes.uv.getY(t);n.setXYZ(t,i-.5,s,Math.sin(i*6.28)*(.016*Math.sin(14*s)+.019)),e.attributes.uv.setX(t,r===0?.491*i:.493+.507*i)}Zs(e,Xp,Vp[r])}var jp=Ot(`
 uniform sampler2D needleMap;
 uniform float branchDepth;
 varying float light;
 varying float tilt;
 void main(){
  vec4 twig=texture2D(needleMap,vUv);
  float mask=twig.a*smoothstep(.022,.286,abs(dot(normalize(wn),normalize(cameraPosition-wp))));
  if(mask<.446)discard;
  float value=dot(twig.rgb,vec3(.26,.62,.12));
  vec3 c=mix(vec3(value),twig.rgb,.32)*vec3(.73,.778,.871);
  c*=light*(.87+.21*vUv.x+.07*tilt);
  c+=vec3(.024,.026,.034);
  float ridge=smoothstep(.125,.546,value+.195*(vUv.y-.34)+.132*fractal(wp.xy*7.));
  float shelter=smoothstep(.19,.914,vUv.x)*(.42+.51*light);
  float load=branchDepth*(.367+.53*tilt+.691*fractal(wp.xz*3.))*(.123+1.16*shelter);
  c=mix(c,vec3(.747,.776,.821),ridge*.39*(1.-exp(-max(.0,load)*13.)));
  gl_FragColor=vec4(finishFilm(c),smoothstep(.41,.816,mask));
 }`,{side:Nn,alphaToCoverage:!0,vertexShader:fu.replace("void main(){",`
 varying float light;
 varying float tilt;
 void main(){
  float key=fract(float(gl_InstanceID)*.754877);
  light=.504+.476*key;
  tilt=abs(normalize(instanceMatrix[2].xyz).y);
 `)});{let h=function(p,f,v,m,x){let g=x>2?8:x===2?6:3,_=f.clone().normalize(),y=p;for(let T=0;T<g;T++){let S=(T+.5)/g,P=x===4?.096:x>1?.222:.429;_.x+=P*(e()-.5),_.z+=P*(e()-.5),_.y+=P*(e()-.345),_.normalize();let I=y.clone().addScaledVector(_,v/g);if(x===4&&T===1){let H=-Math.sign(I.x);h(I,new E(H*.42,1,-.14),v*.56,m*.54,3)}let N=y.clone().lerp(I,.5),V=Math.max(.0057,m*(1-.784*S));c.setFromUnitVectors(o,_);let G=new vn().setFromQuaternion(c,"YXZ");if((x>=2?s:a).push([N.x,N.y,N.z,V,v/g+V*.72,V,G.y,G.x,G.z]),x>0&&(T>0||x<3)&&(T===g-1||e()>.135)){let H=e()*Math.PI*2,X=T===g-1,j=X?.28:.59+e()*.55;l.set(Math.sin(H)*j,(e()-.44)*.75,Math.cos(H)*j);let R=_.clone().add(l);!X&&x>2&&(R.y*=.64),h(I,R,v*(X?.53:.32+e()*.23),V*(X?.94:.63),x-1)}y=I}},r=47931,e=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,t=new Rt(1,1,5,3),n=t.attributes.position;for(let p=0;p<n.count;p++){let f=t.attributes.uv.getX(p),v=t.attributes.uv.getY(p);n.setXYZ(p,f,v-.61-.16*Math.sin(Math.PI*f),(.14*Math.sin(4*f)+.08*Math.sin(v*9))*f)}t.computeVertexNormals();let i=[];for(let[p,f,v,m,x,g,_]of Wp){let y=.158+.099*e(),T=6.283*e(),S=Math.round(m*1.38),P=x*(.441+.105*e());for(let I=0;I<S;I++){let N=I/S,V=y+(.93-y)*N,G=P*(1-.79*N**2.35)*(.82+.357*e()),H=Math.floor(4+e()*3);for(let X=0;X<H;X++){if(e()<.072)continue;let j=T+I*2.398+(X+e()*.77)*Math.PI*2/H,R=V+(e()-.5)*.045,F=(R-.402)/.748+.5,q=(.116*Math.sin(F*8)+.36*F*F)*_,W=.152*Math.sin(F*5)*_,ne=p+q*Math.cos(g)+W*Math.sin(g),ce=f+W*Math.cos(g)-q*Math.sin(g),D=Math.max(1.2,(Math.abs(p)-(Math.abs(f)<9?4.7:3.68))/.986),Y=Math.min(D,G*(.68+.41*e())),$=Y*(.422+.247*e()),ie=-.19+.23*N+e()*.27,se=(e()-.5)*1.04;i.push([ne,v+R*m,ce,Y,$,Y,j,se,ie]),e()>.45&&i.push([ne,v+R*m,ce,Y*.954,$*.89,Y,j+.11,se+(se<0?1.04:-1.04),ie])}}}Zs(t,jp,i);let s=[],a=[],o=new E(0,1,0),l=new E,c=new xt;r=195314;let u=[[-7.33,4.62,8.6],[7.3,1.84,8.4],[-8.4,-9,8.7],[8.9,-13,7.62],[8.49,-37,7.6],[-6.3,-43,9.4],[5.9,-66,8.6],[-8.07,-80,9.6],[7.72,-87,8.3],[8.85,-100,8.05],[8.16,-121,7.9],[10.1,-144,9.2],[-11.4,-154,9.3],[10.6,-156,9.4],[-9.45,-168,8.56],[10.35,-170,8.91],[-5.78,16,7.4],[6.11,17.05,7.89]];for(let[p,f,v]of u){let m=at(f),x=v*.032,g=new E(p,m-.38,f);h(g,new E(-Math.sign(p)*.073,1,.16*(e()-.5)),v,x,4),Dn(p,f,x),Ct(p,f,x*2)}let d=Ot(`
 varying float thin;
 uniform float branchDepth;
 void main(){
  vec3 N=normalize(wn);
  vec2 q=vec2(wp.x+.57*wp.z,wp.y+wp.z*.34);
  vec3 bark=grainMap(q*vec2(1.14,.74),vec2(1.,0.));
  vec3 c=bark*vec3(.57,.522,.473)*(.784+.278*N.y)+.031*fractal(q*15.);
  c=mix(c,vec3(.544,.572,.608),.34*thin);
  float cover=1.-exp(-max(0.,N.y-.27)*branchDepth*169.);
  c=mix(c,vec3(.73,.762,.813),cover);
  gl_FragColor=vec4(finishFilm(c),1.);
 }`,{vertexShader:fu.replace("mat3(instanceMatrix)*normal","mat3(instanceMatrix)*vec3(normal.x,0.,normal.z)").replace("void main(){","uniform vec2 screenRes; varying float thin; void main(){").replace("vUv=uv;",`
   vUv=uv;
   float footprint=length(wp-cameraPosition)/(.5*projectionMatrix[1][1]*screenRes.y);
   float r=length(instanceMatrix[0].xyz);
   thin=1.-smoothstep(.23,1.,r/footprint);
   wp+=wn*max(0.,.493*footprint-r);
  `)});Zs(new Lt(.86,1.13,1,7,1,!0),d,s),Zs(new Lt(.64,1.08,1,4,1,!0),d,a)}var Qs=2*Math.PI;function Ni(r,e=48,t){let n=new Xr(r.map(([i,s])=>new he(i,s)),e);if(t){let i=n.attributes.position;for(let o=0;o<i.count;o++){let l=Qs*Math.floor(o/r.length)/e,[c,h]=t(l,...r[o%r.length]);i.setXYZ(o,c*Math.sin(l),h,c*Math.cos(l))}n.computeVertexNormals();let s=n.attributes.normal,a=e*r.length;for(let o=0;o<r.length;o++){let l=new E().fromBufferAttribute(s,o);l.add(new E().fromBufferAttribute(s,o+a)).normalize(),s.setXYZ(o,l.x,l.y,l.z),s.setXYZ(o+a,l.x,l.y,l.z)}}return n}function I0(){let r=new Ln(1,1,1,3,3,3),e=r.attributes.position,t=r.attributes.normal;for(let n=0;n<e.count;n++){let i=new E().fromBufferAttribute(e,n),s=new E(...i.toArray().map(a=>Math.abs(a)>.4?Math.sign(a):0)).normalize();t.setXYZ(n,s.x,s.y,s.z),e.setXYZ(n,...i.toArray().map((a,o)=>Math.sign(a)*.46+.04*s.getComponent(o)))}return r}function qp(r,e,t){let n=new Hn(r.map(([i,s])=>new he(i,s)));return n.closePath(),new jr(n,{depth:e-2*t,bevelThickness:t,bevelSize:t,bevelSegments:2,curveSegments:12}).translate(0,0,-e/2+t)}function L0(){let r=[];for(let e=-36;e<=36;e++){let t=e/36;r.push([4.43*t,6.58+.251*t*t])}for(let e=36;e>=-36;e--){let t=e/36;r.push([4.225*t,6.28+.195*t*t])}return qp(r,.786,.014)}function eu(r){let e=(r+Qs+Math.PI/8)%(Math.PI/4)-Math.PI/8;return .594/Math.cos(e)}function tu(r,e){let t=Math.pow(.5-.5*Math.cos(8*r),10),n=Math.pow(e,3);return 1.865+.231*(1-e)**1.65+.014*t*e+.058*n*(.5-.5*Math.cos(8*r))}function Yp(r){return 2.168+.184*(1-r)**1.72+.06*Math.sin(r*Math.PI)}function N0(){let r=[[0,1.747],[.325,1.747],[.349,1.753],[.37,1.783],[.396,1.79],[.417,1.802],[.46,1.816],[.548,1.81],[.586,1.797],[.595,1.81],[.593,1.852]];for(let e=15;e>=0;e--)r.push([.134+(.594-.134)*e/15,1.866,e/15]);return r.push([0,2.096]),Ni(r,80,(e,t,n,i)=>{if(i!==void 0)return[.134+(eu(e)-.134)*i,tu(e,i)];let s=qe(t,.348,.594);return[t+s*(eu(e)-.594),n+s*(tu(e,1)-1.865)]})}function U0(){let r=Ni([[0,-.245],[.508,-.245],[.508,-.045],[.504,-.03],[.479,-.006],[.474,.017],[.454,.017],[.457,.034],[.465,.039],[.465,.059],[.452,.071],[.434,.077],[.428,.176],[.414,.211],[.394,.217],[.381,.235],[.38,.252],[.34,.266],[.309,.288],[.266,.333],[.242,.346],[.234,.36],[.245,.37],[.245,.4],[.234,.412],[.187,.412],[0,.415]],48,(i,s,a)=>{let o=qe(a,.17,.25)*(1-qe(a,.3,.354));return[s+.017*o*Math.cos(i*12),a]}),e=Ni([[0,.386],[.214,.386],[.216,.428],[.201,.439],[.19,.444],[.185,.468],[.173,.477],[.173,.524],[.187,.534],[.185,.553],[.17,.566],[.164,.866],[.18,.878],[.18,.898],[.172,.905],[.19,.971],[.209,.982],[.217,1.001],[.22,1.015],[0,1.016]],40),t=Ni([[0,.99],[.22,.99],[.237,1.005],[.248,1.022],[.248,1.045],[.23,1.061],[.24,1.082],[.268,1.093],[.32,1.108],[.377,1.137],[.415,1.171],[.426,1.201],[.429,1.218],[.432,1.234],[.459,1.247],[.464,1.265],[.449,1.273],[.457,1.282],[.475,1.289],[.479,1.316],[.465,1.331],[0,1.331]],84,(i,s,a)=>{let o=qe(a,1.062,1.154)*(1-qe(a,1.16,1.237));return[s+.025*o*Math.pow(.5+.5*Math.cos(i*12),.65),a-.016*o*Math.cos(i*12)]}),n=Ni([[0,2.071],[.151,2.071],[.165,2.095],[.161,2.11],[.146,2.12],[.123,2.12],[.102,2.133],[.114,2.151],[.125,2.169],...Array.from({length:13},(i,s)=>[.125*(1-s/12),Yp(1-s/12)])],40);return{lampFoot:r,lampShaft:e,lampBowl:t,lampHood:N0(),lampTop:n}}var D0=`
 varying vec3 localP,dimensions,origin;
 varying vec3 wp,wn;
 varying vec2 vUv;
 void main(){
  mat3 A=mat3(instanceMatrix);
  origin=instanceMatrix[3].xyz;
  dimensions=vec3(length(A[0]),length(A[1]),length(A[2]));
  vec3 p=position;
  #ifdef BEVEL
    vec3 axis=sign(position);
    float radius=min(.017,.137*min(dimensions.x,min(dimensions.y,dimensions.z)));
    p=.5*axis+radius*(normal-axis)/dimensions;
    wn=normalize(A*(normal/dimensions));
  #else
    wn=normalize(A*(normal/(dimensions*dimensions)));
  #endif
  localP=p*dimensions;
  wp=(instanceMatrix*vec4(p,1.)).xyz;
  vUv=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,O0={basalt:[.424,.418,.399],granite:[.471,.446,.415],slate:[.209,.22,.221],wood:[.327,.213,.134],dark:[.183,.147,.119],bark:[.218,.185,.153],red:[.634,.209,.112],lacquer:[.532,.169,.098],paper:[.825,.816,.758],plaster:[.756,.729,.662],glass:[.19,.204,.203],amber:[1,.744,.38],iron:[.137,.152,.151],brass:[.66,.474,.212],copper:[.194,.294,.272],patina:[.121,.186,.175],straw:[.612,.474,.283],leaf:[.129,.188,.124],earth:[.259,.198,.154],moss:[.211,.247,.129]};function F0(r,e){let t=["wood","red","dark","lacquer"].includes(r),n=["granite","slate","moss","basalt"].includes(r),i=e==="fern"||e==="stone",s=["brass","iron","copper","patina"].includes(r),a=e.startsWith("lamp"),l=r==="amber"?`
   float light=.63+.43*exp(-5.6*abs(vUv.y-.49))+.047*fractal(p*39.)+.044*n(p*345.);
   float age=.41+.14*cos(.423*origin.z+.25*origin.x);
   lit=vec3(1.18,.87,.51)*light*age+vec3(.076,.085,.105)*smoothstep(.78,1.02,light);
   lit+=vec3(.116,.103,.079)*smoothstep(.76,.94,light);
 `:`
   vec3 sky=vec3(.849,.902,.979);
   vec3 sun=normalize(vec3(-.59,.75,.35));
   vec3 V=normalize(cameraPosition-wp);
   vec3 N=reliefNormal(norm,rough*clamp(1.-distance(wp,cameraPosition)/18.,0.,1.));
   float hemi=.55+.24*N.y+.135*dot(N,sun)+.073*abs(N.z);
   float ao=openSky(wp,norm);
   float gloss=pow(max(0.,dot(N,normalize(V+sun))),shininess);
   float grazing=pow(1.-clamp(dot(N,V),0.,1.),4.);
   vec3 reflected=reflect(-V,N);
   float horizon=smoothstep(-.16,.6,reflected.y+.09*wash);
   vec3 diffuse=linearPigment(base)*(.22+max(0.,hemi)*.65);
   vec3 specular=linearPigment(sky)*(.006+sheen*(.23*gloss+.09*grazing+.12*horizon));
   lit=swatch((diffuse+specular)*ao);
   ${s?"lit+=base*(.07+.65*horizon)*(.82+.54*wash)+vec3(.103,.083,.044)*pow(max(0.,dot(reflected,sun)),12.);":""}
   ${a?`float y=localP.y/dimensions.y;
    float band=exp(-abs(y-1.535)*5.5);
    float r=length(localP.xz)/dimensions.x;
    float edge=abs(y-1.33);
    lit*=1.-.24*exp(-edge*19.)*exp(-max(0.,r-.31)*14.)-.17*exp(-abs(y-1.075)*57.);
    lit+=band*vec3(.245,.105,.027)*(.35+.65*abs(N.y))*exp(-max(0.,r-.26)*5.);
    lit*=.69+.31*smoothstep(-.142,.159,y);
    `:""}
 `;return Ot((i?uu:"")+`
 varying vec3 localP,dimensions,origin;
 void main(){
  vec3 norm=normalize(wn)*(gl_FrontFacing?1.:-1.);
  vec2 p=vec2(wp.x+wp.z*.679,wp.y+wp.z*.266);
  if(abs(norm.y)>.75)p=wp.xz;
  float key=fract(11.319*origin.z+.23*origin.x+.17*origin.y);
  float wash=fractal(p*3.3)+.39*fractal(p*vec2(21.,1.64));
  float fleck=n(p*268.);
  float rough=0.;
  float sheen=.078,shininess=36.;
  vec3 base=vec3(${O0[r].join(",")});
  ${n?`
   vec2 uv=p+.042*wash;
   vec3 rock=grainMap(uv*1.41,vec2(0.,1.));
   vec3 coarse=grainMap(mat2(.73,.68,-.68,.73)*uv*.54,vec2(0.,1.));
   float grains=.68*(rock.g-.499)+.45*(coarse.g-.5);
   float patchiness=.39*fractal(uv*16.)+.63*fractal(uv*3.)+.67*wash;
   float stain=smoothstep(.063,.42,patchiness+.24*grains);
   float pits=smoothstep(.071,.135,.37*(.52-rock.g)-.053*fleck);
   base+=grains*.94+patchiness*.109+.063*fleck-.133*pits;
   base=mix(base,base*vec3(.533,.612,.502),stain*.62);
   base+=.155*max(vec3(0.),coarse-vec3(.58));
   vec3 patina=sampleSoil(uv*.786,vec2(1.,0.));
   float grow=smoothstep(.106,.372,.62*wash+.23*norm.y+grains*.41-.09*fleck);
   grow*=smoothstep(.025,.14,patina.g-patina.b);
   base=mix(base,patina*vec3(.827,.854,.881),grow*${r==="basalt"?".89":".63"});
   rough=.0041*grains+.00046*fleck+.0027*grow;
   sheen=.085+.082*stain;shininess=15.;
  `:""}
  ${t?`
   vec2 axis=vec2(localP.x+localP.z,localP.y);
   if(dimensions.x>max(dimensions.y,dimensions.z))axis=vec2(localP.y+localP.z,localP.x);
   if(dimensions.z>max(dimensions.x,dimensions.y))axis=vec2(localP.y+localP.x,localP.z);
   axis+=vec2(1.7*key,.68*key);
   vec3 grain=grainMap(axis*vec2(1.88,.85),vec2(1.,1.));
   float fiber=grain.g-.222+.053*fractal(axis*vec2(117.,5.));
   float worn=smoothstep(.1,.38,wash+fiber);
   base+=vec3(.056,.054,.054)*(key-.5)+.086*wash+.065*fleck;
   ${["red","lacquer"].includes(r)?`
     float drips=fractal(vec2(axis.x*37.,axis.y*2.6)+.17*wash);
     float flake=smoothstep(.293,.486,.83*wash+.73*fiber+.247*fleck+.23*drips);
     base+=.574*fiber+.096*drips;
     base=mix(base,vec3(.18,.122,.091)+grain*.65,flake);
     base*=vec3(1.,.938,.881)-.21*(.5-key);
     base=mix(base,grain*.754,smoothstep(.373,.552,.5*wash+.66*fiber+.134*fleck)*.81);
     base*=1.-.17*smoothstep(.22,.44,-wash);
     sheen=.248;shininess=63.;
    `:`
     base+=.941*fiber+.113*grain+.026*worn;
     sheen=.107;
   `}
   rough=fiber*.0028;
  `:""}
  ${r==="bark"?`
   vec2 st=vec2(vUv.x*dimensions.x*6.283,vUv.y*dimensions.y);
   vec3 grain=grainMap(st*vec2(1.01,.62)+key,vec2(1.,0.));
   float cracks=fractal(st*vec2(31.,2.));
   base=grain*vec3(.654,.649,.624)+.123*cracks+.067*wash;
   base*=.56+.44*smoothstep(0.,.227,vUv.y);
   rough=.0041*grain.r+.0037*cracks;
  `:""}
  ${s?`
   vec3 oxide=grainMap(p*1.56+.045*wash,vec2(0.,0.));
   base+=(oxide-vec3(.254,.277,.238))*.62+.063*wash+.031*fleck;
   rough=.0025*oxide.b;
   ${e.startsWith("sheet")&&!e.includes("beam")?`
    float span=localP.x/.418;
    float d=abs(fract(span)-.5),aa=fwidth(span);
    float rib=1.-smoothstep(.003,.027+aa,d);
    float panel=1.-smoothstep(.002,.015+fwidth(localP.z),abs(fract(localP.z*1.2)-.5));
    base*=1.+(.17*n(vec2(floor(span),.6))-.36*rib-.127*panel)*(1.-smoothstep(.09,.29,aa));
    rough+=rib*.005;
   `:""}
   ${r==="brass"?"base*=.7+.28*wash+fleck*.087;":""}
   sheen=${r==="brass"?".312":".172"};shininess=48.;
  `:""}
  ${r==="glass"?`
   vec3 ray=reflect(normalize(wp-cameraPosition),norm);
   float sheenSky=smoothstep(-.13,.16,ray.y+fractal(ray.xz*19.)*.38);
   base=mix(vec3(.073,.095,.101),vec3(.427,.462,.486),sheenSky);
   base+=.085*fractal(p*vec2(54.,2.));
   sheen=.34;
  `:""}
  ${r==="straw"?"base+=.17*wash+.136*fleck+.091*sin(vUv.x*31.41+vUv.y*297.);rough=.0016*fleck;":""}
  ${["plaster","paper","moss","leaf","earth"].includes(r)?"base+=.112*wash+.061*fleck+.09*(key-.5);":""}
  ${r==="leaf"?`
   base*=.51+.68*vUv.y;
   base+=vec3(.085,.07,.026)*(smoothstep(.31,.73,key)+.62*(1.-smoothstep(.02,.13,abs(vUv.x-.5))));
   base=mix(base,vec3(.343,.253,.138),smoothstep(.78,.96,key)*vUv.y);
   sheen=.18;
  `:""}
  ${r==="moss"?`
   vec3 lichen=sampleSoil(uv*1.36,vec2(1.,0.));
   base=mix(vec3(.217,.209,.198)+.69*grains,lichen*vec3(.764,.832,.841),smoothstep(-.33,.23,.41*norm.y+wash));
   rough+=.0037*lichen.g;
  `:""}
  vec3 lit;
  ${l}
  ${i?`
   float facing=${e==="stone"?"smoothstep(.183,.86,norm.y+.173*wash)":"max(.0,abs(norm.y)-.18+.26*wash)"};
   float accumulation=depthAtGround(wp.xz)*facing;
   float frost=1.-exp(-accumulation*(155.+77.*wash+126.*fleck));
   lit=mix(lit,vec3(.774,.811,.853)*(.85+.14*abs(norm.y)+.083*wash),frost);
  `:""}
  gl_FragColor=vec4(finishFilm(lit),1.);
 }`,{side:e.startsWith("sheet")||e==="fern"?Nn:Ws,vertexShader:(e==="trim"?`#define BEVEL
`:"")+D0})}function B0(){let r=[];for(let e=0;e<90;e++){let t=e*Qs/90,n=.039+.029*Math.cos(6*t);r.push(new E(Math.sin(t)*n,Math.cos(t)*n,0))}return new qr(new Wr(r,!0),96,.0032,5,!0)}function z0(){let e=Ni([[1.62,-.61],[1.51,-.49],[1.18,-.449],[.946,-.392],[.87,-.23],[.71,.037],[.537,.28],[.38,.472],[.192,.631],[0,.73]],22,(i,s,a)=>{let o=Math.pow(.5+.5*Math.sin(i*7+.27*Math.cos(i*5)),4),l=Math.sin(9*i+.83*a)+Math.cos(5*i-1.31*a);return[s*(1+.058*l+.46*o*(1-qe(a,-.5,-.395))),a]}),t=e.attributes.position,n=e.attributes.uv;for(let i=0;i<t.count;i++){let s=t.getY(i)+.5;t.setX(i,t.getX(i)+.116*Math.sin(s*8)+.36*s*s),t.setZ(i,t.getZ(i)+.152*Math.sin(s*5)),n.setY(i,s)}return e.computeVertexNormals(),e}function k0(){let r=[],e=[],t=[];for(let i=0;i<24;i++){let s=2.399963*i,a=Math.cos(s),o=Math.sin(s),l=.25+.55*(i/23),c=1.2-.86*(i/23)+.144*Math.sin(61*i),h=.047+.019*Math.sin(i*24),u=r.length/3;for(let d=0;d<5;d++){let p=d/4,f=l*p**1.34;for(let v=-1;v<=1;v++){let m=v*h*(.034+Math.sin(Math.PI*p)**.85),x=Math.sin(1.95*p)*c-.275*p**5-.035-Math.abs(m)*.343;if(r.push(a*f-o*m,x,o*f+a*m),e.push(.5*v+.5,p),d===4||v===1)continue;let g=u+3*d+v+1;t.push(g,g+1,g+3,g+1,g+4,g+3)}}}let n=new Ze;return n.setAttribute("position",new we(r,3)),n.setAttribute("uv",new we(e,2)),n.setIndex(t),n.computeVertexNormals(),n}function V0(){let r=new si(1,22,14),e=r.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getY(t),s=e.getZ(t),a=1+.071*Math.sin(n*4.1+i*5.8+.48)*Math.cos(s*7.39+n),o=.108*Math.sin(3.1*n+3.4*s)+.055*Math.cos(s*6.7-1.27*i);e.setXYZ(t,n*a,(.868*i-.116*i**3)*a+o,s*a)}return r.computeVertexNormals(),r}var Zp=[[.107,.16],[.1,.19],[.074,.214],[.029,.254],[.001,.312]];function Kp(r,e){let t=Math.max(Math.abs(r),Math.abs(e))/.535,n=Math.min(Math.abs(r),Math.abs(e))/.535;return 1.672+.237*Math.max(0,1-t)**1.57+.081*n**3+.016*t**9}function H0(){let r=[];for(let a=0;a<4;a++){let o=a*Math.PI/2;for(let l=0;l<16;l++){let c=-1+l*.125;r.push([.535*(Math.cos(o)-c*Math.sin(o)),.535*(Math.sin(o)+c*Math.cos(o))])}}let e=new Ze,t=[],n=[],i=[],s=[[.001,1.525],[.535,1.525],[.64,1.534],[.687,1.572],[.892,1.609],[.984,1.596],[1,1.613]];for(let a=24;a>=0;a--)s.push([Math.max(1e-5,a/24),0]);for(let[a,o]of s)for(let l=0;l<r.length;l++){let c=a*r[l][0],h=a*r[l][1],u=Kp(c,h);t.push(c,o?o+(u-1.688)*a**3:u,h),i.push(c+.5,h+.5);let d=t.length/3-1,p=d+(l===63?-63:1);d>=64&&n.push(d-64,d,p-64,p-64,d,p)}return e.setAttribute("position",new we(t,3)),e.setAttribute("uv",new we(i,2)),e.setIndex(n),e.computeVertexNormals(),e}var je=(()=>{let r=[],e=[],t=[],o=`
 attribute float deposit;
 attribute vec3 lip;
 varying float thickness;
 varying vec3 wp,wn;
 varying vec2 vUv;
 void main(){
  thickness=deposit;
  float bulge=min(.146,deposit*.56);
  wp=position+vec3(0.,deposit*(1.+lip.y),0.)+vec3(lip.x,0.,lip.z)*bulge;
  wn=normal.y<0.?-normal:normal;
  vUv=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,l=Ot(`
 varying float thickness;
 void main(){
  if(thickness<=0.)discard;
  vec2 p=wp.xz+wp.y*vec2(-.32,.45)+.002*vec2(fractal(wp.xy*89.),fractal(wp.yz*110.));
  float clump=fractal(p*9.)+.56*fractal(p*32.);
  float flecks=texture2D(noiseTex,p*.47).r;
  float onset=max(.000014,.00006+.0015*flecks*flecks+.00092*(.5+clump));
  float filled=smoothstep(max(.00001,onset-.00065),onset+.00073,thickness);
  float extinction=clamp(510.+178.*fractal(p*1.75)+210.*clump,125.,850.);
  float alpha=(1.-exp(-extinction*thickness))*(.42+.58*filled);
  // Partial optical coverage for the first crystals, in object space.
  if(alpha<.002)discard;
  vec3 N=normalize(mix(wn,normalize(cross(dFdx(wp),dFdy(wp))),.23));
  float sky=clamp(.68+.32*N.y,0.,1.);
  float slope=dot(N,normalize(vec3(-.41,.85,.31)));
  float grain=n(p*248.)+.39*n(p*623.);
  vec3 col=mix(vec3(.55,.62,.714),vec3(.802,.827,.874),sky);
  col+=.057*slope+.033*fractal(p*1.7)+.049*clump+.041*fractal(p*46.)+.056*grain;
  col+=.078*smoothstep(.375,.57,grain);
  gl_FragColor=vec4(finishFilm(col),alpha);
 }`,{vertexShader:o,side:Nn,transparent:!0,forceSinglePass:!0,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});Ge.windRay={value:new E};let c=o.replace("attribute float deposit;","uniform vec3 windRay; attribute float deposit;").replace("gl_Position=","wp.xz+=windRay.xy*(wp.y-windRay.z); gl_Position="),h=new Et({vertexShader:c,uniforms:Ge,side:Nn,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});function u(g,_,y,T,S=.57,P=0,I=!1){let N=new Rt(1,1,g,_),V=N.attributes.position,G=V.count;for(let M=0,L=0;M<=_;M++)for(let O=0;O<=g;O++,L++)V.setXYZ(L,...y(O/g,M/_));N.computeVertexNormals();let H=new Float32Array(G),X=new Float32Array(G),j=new Float32Array(G),R=new Float32Array(G),F=new Float64Array(G),q=new Float64Array(G),W=new Int32Array(G).fill(-1),ne=new Float32Array(G),ce=[new Float32Array(G),new Float32Array(G),new Float32Array(G)],D=N.index.array,Y=V.array;for(let M=0;M<D.length;M+=3){let L=D[M]*3,O=D[M+1]*3,K=D[M+2]*3,k=Y[O]-Y[L],Q=Y[O+1]-Y[L+1],te=Y[O+2]-Y[L+2],ae=Y[K]-Y[L],fe=Y[K+1]-Y[L+1],pe=Y[K+2]-Y[L+2],me=te*ae-k*pe;if(Math.abs(me)<1e-10)continue;let le=(te*fe-Q*pe)/me,ge=(Q*ae-k*fe)/me;for(let _e=M;_e<M+3;_e++){let ue=D[_e],Te=Math.abs(me)/6;H[ue]+=Te,X[ue]+=Te*le,j[ue]+=Te*ge}}for(let M=0;M<G;M++){if(H[M]===0)continue;X[M]/=H[M],j[M]/=H[M];let L=M%(g+1),O=Math.floor(M/(g+1));for(let K=-1;K<=1;K++)for(let k=-1;k<=1;k++){let Q=M+k+K*(g+1);if(L+k<0||L+k>g||O+K<0||O+K>_||!H[Q])continue;let te=Math.hypot(V.getX(M)-V.getX(Q),V.getZ(M)-V.getZ(Q)),ae=(V.getY(M)-V.getY(Q))/Math.max(1e-4,te);ae>ne[M]&&(W[M]=Q,ne[M]=ae)}}if(I)for(let M=0;M<=_;M++){let L=M*(g+1);for(let O of[X,j])O[L]=O[L+g]=(O[L]+O[L+g])*.5}let $=[];for(let M=0;M<=g;M++)$.push(M);for(let M=1;M<=_;M++)$.push(M*(g+1)+g);for(let M=g-1;M>=0;M--)$.push(_*(g+1)+M);for(let M=_-1;M>0;M--)$.push(M*(g+1));let ie=I?5:1,se=N.attributes.normal.array,w=new Float32Array(3*(G+ie*$.length)),A=new Float32Array(w.length),z=new Float32Array(w.length);w.set(Y),A.set(se);let B=Array.from(D);for(let M=0;M<$.length;M++){let L=(M+1)%$.length,O=$[M]*3,K=$[M]>=G-g-1,k=$[M]<=g;for(let Q=0;Q<ie;Q++){let te=G+Q*$.length,ae=te-$.length,fe=3*(te+M);if(w.set(Y.subarray(O,O+3),fe),A.set(se.subarray(O,O+3),fe),I&&K){let pe=Y[O]-Y[O-3*(g+1)],me=Y[O+2]-Y[O+2-3*(g+1)],le=(Q+1)/ie*Math.PI,ge=Math.sin(le)/Math.max(1e-4,Math.hypot(pe,me));z.set([pe*ge,-.5+.5*Math.cos(le),me*ge],fe),A.set([pe*ge*.78,.48+.52*Math.cos(le),me*ge*.78],fe)}if(!I||k&&$[L]<=g||K&&$[L]>=G-g-1){let pe=Q?ae+M:$[M],me=Q?ae+L:$[L];B.push(pe,me,te+M,te+M,me,te+L)}}}N.deleteAttribute("uv"),N.setAttribute("position",new Je(w,3)),N.setAttribute("normal",new Je(A,3)),N.setIndex(B),N.setAttribute("lip",new Je(z,3));let b=new Float32Array(G+ie*$.length);N.setAttribute("deposit",new Je(b,1).setUsage(js)),N.computeBoundingSphere(),N.boundingSphere.radius+=1;let U=Ht(N,l);U.name=T,U.layers.enable(1),r.push({label:T,geo:N,border:$,rings:ie,p:Y,idx:D,n:G,nx:g,nz:_,loop:I,area:H,depth:R,mass:F,delta:q,flux:ce,gradX:X,gradZ:j,down:W,slope:ne,friction:S,heat:P})}function d(g,_,y,T){let S=(P,I,N)=>[g+T*I*Math.cos(P*Math.PI*2),_+T*N,y+T*I*Math.sin(P*Math.PI*2)];u(80,15,(P,I)=>{let N=P*2*Math.PI;return S(P,.134+I*(eu(N)-.134),tu(N,I)+4e-4)},"\u77F3\u706F \xB7 \u7B20",.6,0,!0),u(40,12,(P,I)=>S(P,1e-4+.1249*I,Yp(I)+5e-4),"\u77F3\u706F \xB7 \u5B9D\u73E0",.53,0,!0),u(44,5,(P,I)=>S(P,.31+.155*I,1.332),"\u77F3\u706F \xB7 \u7A97\u53F0",.6,7,!0)}function p(g,_,y,T){u(64,24,(S,P)=>{let I=Math.floor(S*4)*Math.PI/2,N=S*4%1*2-1,V=(Math.cos(I)-N*Math.sin(I))*.535*P,G=(Math.sin(I)+N*Math.cos(I))*.535*P;return[g+T*V,_+Kp(V,G)*T+4e-4,y+T*G]},"\u65B9\u706F \xB7 \u7B20",.61,0,!0),u(32,4,(S,P)=>{let I=S*Math.PI*2,[N,V]=Zp[4-Math.round(P*4)];return[g+T*N*Math.cos(I),_+(1.863+V)*T+4e-4,y+T*N*Math.sin(I)]},"\u65B9\u706F \xB7 \u5B9D\u73E0",.53,0,!0)}function f(g,_,y,T,S,P,I,N){let V=Math.sin(P),G=Math.cos(P),H=N==="\u8857\u666F\u5C4B\u9762"?.5:N==="\u5927\u5C4B\u9762"?.185:.133,X=Math.max(2,Math.ceil(T/H/2)*2),j=Math.max(2,Math.ceil(S/H/2)*2);u(X,j,(R,F)=>{let q=(R-.5)*T,W=(F-.5)*S;return[g+q*G+W*V,_+I(q,W),y+W*G-q*V]},N,N==="\u5927\u5C4B\u9762"||N==="\u95E8\u5ECA"?.46:.61,N==="\u7A97\u6CBF"?12:0)}function v(g,_,y,T,S,P){S.fill(-100),P.fill(0);function G(X,j){let R=new Float32Array(X.length);for(let F=0;F<X.length;F+=3)R[F]=(X[F]+g*X[F+1]+112)*8,R[F+1]=X[F+1],R[F+2]=(X[F+2]+_*X[F+1]+205)*8;for(let F=0;F<j.length;F+=3){let q=3*j[F],W=3*j[F+1],ne=3*j[F+2],ce=R[q],D=R[q+2],Y=R[q+1],$=R[W]-ce,ie=R[W+2]-D,se=R[ne]-ce,w=R[ne+2]-D,A=$*w-se*ie;if(Math.abs(A)<1e-7)continue;let z=Math.max(0,Math.floor(ce+Math.min(0,$,se))),B=Math.min(2047,Math.floor(ce+Math.max(0,$,se))),b=Math.max(0,Math.floor(D+Math.min(0,ie,w))),U=Math.min(2175,Math.floor(D+Math.max(0,ie,w)));for(let M=b;M<=U;M++)for(let L=z;L<=B;L++){let O=L+.5-ce,K=M+.5-D,k=(O*w-K*se)/A,Q=(K*$-O*ie)/A;if(k<0||Q<0||k+Q>1)continue;let te=M*2048+L;S[te]=Math.max(S[te],Y+k*(R[W+1]-Y)+Q*(R[ne+1]-Y))}}}for(let X of r)G(X.p,X.idx);for(let X of t)G(X.points,X.idx);for(let[X,j,R,F,q]of Gp){let W=q*.375*8,ne=(X+g*(R+F*.56)+112)*8,ce=(j+_*(R+F*.56)+205)*8;for(let D=Math.max(0,Math.floor(ce-W));D<Math.min(2176,ce+W);D++)for(let Y=Math.max(0,Math.floor(ne-W));Y<Math.min(2048,ne+W);Y++){let $=Y+D*2048,ie=((Y+.5-ne)**2+(D+.5-ce)**2)/(W*W);ie<1&&R+F*.56>S[$]&&(P[$]=Math.min(234,P[$]+171*(1-ie)))}}function H(X,j,R){let F=(X+g*j+112)*8-.5,q=(R+_*j+205)*8-.5,W=Math.floor(F),ne=Math.floor(q),ce=F-W,D=q-ne;if(W<0||W>=2047||ne<0||ne>=2175)return 1;let Y=0;for(let $=0;$<=1;$++)for(let ie=0;ie<=1;ie++){let se=W+ie+(ne+$)*2048;S[se]<j+.115&&(Y+=(ie?ce:1-ce)*($?D:1-D)*(1-P[se]/255))}return Y}for(let X of r)for(let j=0,R=0;j<X.n;j++,R+=3){let F=X.area[j]*Math.max(0,1+g*X.gradX[j]+_*X.gradZ[j]);X.flux[y][j]=F*H(X.p[R],X.p[R+1],X.p[R+2])}for(let X=1;X<r.length;X++){let j=r[X],R=r[X-1];if(!j.label.endsWith("\u5B9D\u73E0")||!R.label.endsWith("\u7B20"))continue;let F=j.flux[y],q=R.flux[y],W=0,ne=0,ce=.68+.18*g;for(let D=0;D<j.n;D++){let Y=F[D]*ce;W+=Y,F[D]-=Y}for(let D=0;D<R.n;D++){let Y=Math.floor(D/(R.nx+1))/R.nz;ne+=R.area[D]*(1.15-Y)}for(let D=0;D<R.n;D++){let Y=Math.floor(D/(R.nx+1))/R.nz;q[D]+=W*R.area[D]*(1.15-Y)/ne}}for(let X=0,j=0;X<Nt.height;X++)for(let R=0;R<Nt.width;R++,j++){let F=(R+.5)*.5-32,q=(X+.5)*.5-190;T[y][j]=H(F,at(q),q)*Math.max(0,1+_*(at(q+.25)-at(q-.25))*2)}}function m(g,_,y,T,S,P){let I=new Ln(T,S,P).translate(g,_+S/2,y);t.push({points:I.attributes.position.array,idx:I.index.array})}function x(){let g=[0,1,2].map(()=>new Float32Array(Nt.data.length)),_=new Float32Array(2048*2176),y=new Uint8Array(_.length);v(0,0,0,g,_,y),v(.58,.13,1,g,_,y),v(1.07,-.16,2,g,_,y);let T=0,S=0,P=0,I=0,N=0,V=0,G=0,H=[],X=[];for(let D=216;D<=425;D++)for(let Y of[-1,1]){let $=(D+.5)*.5-190,ie=Y*17+$,se=Xn(ie*.36,Y),w=2.23+.28*se+.09*Math.sin(ie*.84),A=w+.99+.2*Xn(.8*ie,17),z=[],B=[],b=0;for(let K=0;K<14;K++){let k=.25+K*.5,Q=D*128+(Y<0?63-K:64+K),te=(1-qe(k,w-.38,w+.3))*(.8+.068*se);te>0&&z.push([Q,te]);let ae=Math.exp(-((k-A)**2)/(.54+.14*se))*(1+.23*Xn(k*3,ie));ae>.001&&(b+=ae,B.push([Q,ae]))}H.push({from:z,to:B.map(([K,k])=>[K,k/b])});let U=[],M=[],L=4.81+.76*Xn(ie*.23,19)+.35*se,O=0;for(let K=4;K<28;K++){let k=K*.5+.25,Q=D*128+(Y<0?63-K:64+K);if(k>7.25)M.push([Q,.365+.1*Y+.116*se]);else{let te=Math.exp(-((k-L)**2)/(1.61+se*.32))*(1+.33*Xn(k*1.7,ie));O+=te,U.push([Q,te])}}X.push({from:M,to:U.map(([K,k])=>[K,k/O])})}H.push(...X);let j=0,R=0;function F(D){let{area:Y,mass:$,p:ie,n:se,nx:w,loop:A}=D,z=w+1;function B(b,U){let M=Y[b],L=Y[U];if(M===0||L===0)return;let O=$[b]/(M*100),K=$[U]/(L*100),k=O-K;if(Math.abs(k)<.001)return;let Q=ie[3*b]-ie[3*U],te=ie[3*b+2]-ie[3*U+2],ae=.52*Math.sqrt(Q*Q+te*te),fe=Math.abs(k)-ae;if(fe<=0)return;let pe=Math.sign(k)*fe*100*M*L/(M+L)*.82;$[b]-=pe,$[U]+=pe}for(let b=0;b<se;b++)b%z?B(b,b-1):A&&B(b,b+w),b>=z&&B(b,b-z);for(let b=0;b<se;b++)D.depth[b]=Y[b]?$[b]/(100*Y[b]):0}function q(D,Y,$=!1){let ie=4.5*Y*D/3600,se=0,w=0,A=Math.max(1,Math.ceil(D));for(let b=0;b<A;b++){let U=T-b*D/A,M=un(.62+.32*Math.sin(.72*U)+.19*Math.sin(U*1.26),0,1.07);se+=Math.max(0,1-M/.58)/A,w+=Math.max(0,(M-.58)/.49)/A}let z=1-se-w;G+=ie/100;let B=Nt.data;if(ie>0){for(let b=0;b<B.length;b++)B[b]+=ie/100*(se*g[0][b]+z*g[1][b]+w*g[2][b]);if($&&G>.018){let b=Math.min(ie/100,G-.018);for(let{from:U,to:M}of H){let L=0;for(let[O,K]of U){let k=b*K*(se*g[0][O]+z*g[1][O]+w*g[2][O]);B[O]-=k,L+=k}j+=L*.25;for(let[O,K]of M)B[O]+=L*K,R+=L*K*.25}}Ge.branchDepth.value=G}for(let b of r){let{n:U,area:M,depth:L,mass:O,delta:K,flux:k,down:Q,slope:te,friction:ae,heat:fe}=b;if(!ie&&!b.loaded)continue;b.loaded=!0;for(let le=0;le<U;le++){let ge=ie*(se*k[0][le]+z*k[1][le]+w*k[2][le]);if(P+=ge,O[le]+=ge,(b.label==="\u7B2C\u4E00\u9E1F\u5C45 \xB7 \u7B20\u6728"||b.label==="\u793E\u53F7\u989D")&&ge>0){let _e=b.p[3*le],ue=b.p[3*le+2],Te=b.label==="\u793E\u53F7\u989D"?.875*ge:ge*(.8-.39*Math.exp(-((_e-3.88)**2)*6)-.11*Math.cos(1.34*_e)),Le=Nt.index(_e-1.7,ue+1.3);B[Le]+=Te/(100*.25),O[le]-=Te,V+=Te}if(fe){let _e=Math.min(O[le],fe*D*M[le]/334e3);O[le]-=_e,I+=_e}}let pe=9;for(let le=0;le<U;le++){let ge=te[le];if(ge<=ae||Q[le]<0)continue;let _e=pe*M[le]*(1+ge*ge)/(9.81*(ge-ae)),ue=Q[le];if(!M[le]||!M[ue])continue;let Le=(b.p[le*3+1]-b.p[ue*3+1])*(1-ae/ge)+O[le]/(100*M[le])-O[ue]/(100*M[ue]),Ae=.43*100*M[le]*M[ue]/(M[le]+M[ue])*Math.max(0,Le),ve=Math.min(Ae,Math.max(0,O[le]-_e)*(1-Math.exp(-D*1.4)));K[le]-=ve,K[Q[le]]+=ve,N+=ve}for(let le=0;le<U;le++)O[le]+=K[le],K[le]=0,L[le]=M[le]>0?O[le]/(100*M[le]):0;if(G>.018&&(b.loop||b.label==="\u5927\u5C4B\u9762"||b.label==="\u95E8\u5ECA")&&F(b),b.label!=="\u77F3\u706F \xB7 \u5B9D\u73E0"){let le=b.nx+1;for(let ge=0;ge<b.nx;ge++)for(let _e of[-1,1]){if(b.loop&&_e<0)continue;let ue=(_e===1?b.nz*le:0)+ge,Te=ue-le*_e,Le=ue*3,Ae=Te*3,ve=b.p[Le]-b.p[Ae],Pe=b.p[Le+2]-b.p[Ae+2],Be=Math.hypot(ve,Pe),bt=L[Te]+.68*Be+pe/(100*9.81);if(L[ue]<=bt)continue;let Ft=(L[ue]-bt)*M[ue]*100;O[ue]-=Ft,L[ue]=bt,N+=Ft;let St=b.p[Le],Gt=b.p[Le+1],Wt=b.p[Le+2],Z=.16+.29*Math.sqrt(2*Math.max(0,Gt-at(Wt))/9.81),Mn=[ve/Be,Pe/Be],ar=Nt.index(St+Z*Mn[0],Wt+Z*Mn[1]);Math.abs(St)<32&&Wt<50&&Wt>=-190&&(B[ar]+=Ft/(100*Nt.step**2)),V+=Ft,Ft>.008&&e.length<1024&&e.push({at:[St,Gt+bt,Wt],out:Mn,time:T,label:b.label,mass:Ft}),Nt.map.needsUpdate=!0}}if(b.loop)for(let le=0;le<=b.nz;le++){let ge=le*(b.nx+1);L[ge]=L[ge+b.nx]=(O[ge]+O[ge+b.nx])/(100*(M[ge]+M[ge+b.nx]))}let me=b.geo.attributes.deposit.array;if(me.set(L),b.loop&&G>.013&&b.label.endsWith("\u7B20")){let le=0,ge=0,_e=0;for(let Ae=0;Ae<U;Ae++){let ve=M[Ae];le+=ve,ge+=ve*L[Ae],_e+=ve*b.p[3*Ae+1]}let ue=(_e+ge)/le,Te=.94*qe(ge/le,.033,.21),Le=0;for(let Ae=0;Ae<U;Ae++){let ve=3*Ae,Pe=b.p[ve],Be=b.p[ve+2],bt=1-Math.pow(Math.floor(Ae/(b.nx+1))/b.nz,2.7),Ft=Math.max(0,ue-b.p[ve+1]+bt*.124+.041*Xn(Pe*2.55,Be*2.55)+.022*Xn(Pe*5.35,Be*5.35));me[Ae]=L[Ae]*(1-Te)+Ft*Te,Le+=me[Ae]*M[Ae]}if(Le>0)for(let Ae=0;Ae<U;Ae++)me[Ae]*=ge/Le}if(b.loop)for(let le=0;le<b.border.length;le++){let ge=b.border[le];if(!(ge<b.n-b.nx-1))for(let _e=0;_e<b.rings;_e++)me[b.n+_e*b.border.length+le]=me[ge]}b.geo.attributes.deposit.needsUpdate=!0}ie>0&&(Nt.map.needsUpdate=!0)}function W(D,Y,$=1){if(!(D<=0))for((Y!==ne||$!==ce)&&S>0&&(T+=S,q(S,ne,ce>1),S=0),ne=Y,ce=$,S+=D;S>=$-1e-9;)S=Math.max(0,S-$),T+=$,q($,Y,$>1)}let ne=0,ce=1;return{advance:W,depthOnly:h,pending:e,surfaces:r,ground:g,get budget(){return{time:T,incoming:P,melted:I,slid:N,lost:V,freeDepth:G,cleared:j,banked:R}}}}return{lamp:d,foldedLantern:p,mantle:f,wall:m,finish:x}})();function G0(r){let e=[];for(let t=0;t<=196;t++){let n=t/196,i=r+n*Qs*14;e.push(new E((n-.5)*4.02,.53*(2*n-1)**2+.027*Math.cos(i),.027*Math.sin(i)))}return new qr(new Wr(e),196,.031,7,!1)}function W0(r,e,t){let s=new Rt(r,e*2,64,72),a=s.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o),c=-a.getY(o);a.setXYZ(o,l,t(l,c),c)}return s.computeVertexNormals(),s}function X0(r,e){let t=new Ln(r,1,1,48,1,1),n=t.attributes.position;for(let i=0;i<n.count;i++)n.setY(i,n.getY(i)+e(n.getX(i)));return t.computeVertexNormals(),t}function j0(){for(let r=0;r<3;r++)on["twist"+r]=G0(r*Qs/3);on.petal=new si(1,9,6),on.medal=new Lt(1,1,1,32).rotateX(Math.PI/2),on.cord=new Lt(1,1,1,8),on.fringe=new Lt(.33,1,1,18),on.tassel=Ni([[0,-.15],[.034,-.15],[.05,-.08],[.036,-.055],[.048,-.044],[.055,-.019],[.045,0],[0,0]],18),on.ridgeEnd=qp([[-.114,0],[-.186,.121],[-.21,.245],[-.157,.22],[-.128,.151],[0,.112],[.128,.151],[.157,.22],[.21,.245],[.186,.121],[.114,0]],.2,.006)}function mu(r,e,t,n,i,s){let a=at(e),o=Math.sin(s),l=Math.cos(s),c=e===-175,h=c?"lacquer":"wood",u=c?"red":"dark",d=c?"copper":"patina",p=t+2.718,f=n/2+1.66,v=n/2,m="sheet"+Math.round(t*10),x=(R,F)=>[r+l*R+o*F,e+l*F-o*R],g=(R,F,q,W,ne,ce=1,D=1,Y=1,$=0,ie=0)=>{let[se,w]=x(q,ne);Mt(R,F,se,a+W,w,ce,D,Y,s,$,ie)},_=(...R)=>g("box",...R),y=(...R)=>g("trim",...R),T=(R,F,q,W,ne)=>g("peg",R,F,q,W,ne,ne,ne*.54),S=(R,F,q,W)=>{g("medal","iron",R,F,q,W,W,.035),g("hoop","brass",R,F,q+.022,W*.944,W*.944,W*.38);for(let ne=0;ne<12;ne++){let ce=ne*Math.PI/6;g("petal","brass",R+Math.sin(ce)*W*.526,F+Math.cos(ce)*W*.526,q+.025,.118*W,.316*W,.072*W,0,-ce)}T("brass",R,F,q+.044,W*.202)},P=R=>.361*Math.pow(Math.min(1,Math.abs(R)/(p*.5)),5),I=(R,F)=>P(R)+f*.47*Math.pow(Math.max(0,1-Math.abs(F)/f),1.55),N=i+.409;on[m]=W0(p,f,I),g(m,d,0,N,0),g(m,"dark",0,N-.15,0);let V=(R,F,q,W,ne,ce)=>{let D=m+"beam"+R;on[D]||(on[D]=X0(p,Y=>P(Y)/W)),g(D,ce,0,F,q,1,W,ne)},G=N+f*.47;V(1,G+.05,0,.191,.535,"iron"),V(2,G+.16,0,.072,.58,d),je.mantle(r,a+N,e,p,2*f,s,I,"\u5927\u5C4B\u9762"),je.mantle(r,a+G+.196,e,p,.58,s,R=>P(R),"\u5C4B\u810A");for(let R of[-1,1]){g("ridgeEnd",d,R*(p/2-.122),G+.462,0),V(3,N-.093,R*(f-.062),.192,.148,d),V(4,N-.192,R*(f-.116),.049,.212,"iron"),V(5,N-.248,R*(f-.236),.081,.154,h);for(let F=0;F<19;F++){let q=f*F/19,W=f*(F+1)/19,ne=I(0,q)-I(0,W),ce=R*Math.atan2(ne,W-q);for(let D of[-1,1]){let Y=D*(p/2-.055);_(d,Y,N+(I(Y,q)+I(Y,W))/2-.102,R*(q+W)/2,.127,.22,Math.hypot(W-q,ne)+.019,ce)}}for(let F=-26;F<=26;F++){let q=F*(p-.28)/52,W=P(q);_(h,q,i+.086+W,R*(v+.92),.126,.165,1.32,R*.128),_(c?"plaster":"wood",q,i+.005+W,R*(v+1.569),.122,.139,.027,R*.128)}y(h,0,i-.038,R*(v+.54),t+1.25,.237,.41),y(u,0,i-.272,R*(v+.47),t+.98,.125,.286)}je.wall(r,a,e,s?n:t,i,s?t:n),y("granite",0,.292,0,t+.76,.61,n+.76),y("slate",0,.648,0,t+.95,.115,n+.95),_("dark",0,i*.5+.264,0,t,i-.4,n);for(let R of[-1,1]){let F=R*(t/2+.034);for(let q=-3;q<=3;q++){let W=q*n/7;_("plaster",F,i-1.398,W,.114,2.206,n/7);for(let ne=0;ne<6;ne++)_("wood",F,1.494+.176*(i-3.96),W+n/7*(ne-2.5)/6,.157,i-3.018,n/42-.012);y(h,R*(t/2+.166),i/2+.209,W+n/14,.195,i-.49,.146)}for(let q of[1.426,i-2.517,i-.64])y(u,R*(t/2+.17),q,0,.164,.132,n+.6)}let H=t/9;for(let R of[-1,1]){for(let F=-4;F<=4;F++){let q=F*H,W=i-.95,ne=c&&Math.abs(F)<=1,ce=i-2.36;_("plaster",q,W,R*(v+.024),H-.08,1.19,.074),_("plaster",q,1.175,R*(v+.024),H-.073,.829,.089),y("dark",q,1.48+ce*.5,R*(v+.087),H-.126,ce+.11,.136),_(ne?"iron":"glass",q,1.48+ce*.5,R*(v+.165),H-.215,ce,.032);for(let D=-5;D<=5;D++){let Y=(H-.234)*D/10;_(ne?"wood":"dark",q+Y,1.48+ce*.5,R*(v+.212),D===0?.057:.023,ce,.047),_(h,q+Y,W,R*(v+.136),.037,.54,.052)}for(let D=0;D<7;D++)_("dark",q,1.48+ce*(.045+.151*D),R*(v+.231),H-.143,.033,.049);if(y(u,q,1.178,R*(v+.087),H-.135,.334,.101),ne&&R===1){y("iron",q,2.199,v+.254,H-.24,1.418,.056);for(let D of[-1,1])y("brass",q+D*(H-.32)/2,2.199,v+.289,.014,1.38,.015);S(q,2.195,v+.292,.294)}}for(let F of[1.425,i-1.42,i-.563])y(h,0,F,R*(v+.243),t+.41,.147,.136);for(let F=0;F<=9;F++){let q=(F-4.5)*H;y(h,q,i*.5+.288,R*(v+.31),.203,i-.272,.294),y("patina",q,.895,R*(v+.31),.252,.261,.35),y("brass",q,1.028,R*(v+.31),.224,.022,.31);for(let W=0;W<3;W++){let ne=i-.593+W*.175;y(W===1?u:h,q,ne,R*(v+.46+W*.12),.315+.179*W,.167,.48+.193*W),_("plaster",q,ne,R*(v+.71+W*.216),.198,.109,.027),R===1&&T("brass",q,ne,v+.731+W*.216,.032)}}}for(let R=0;R<7;R++)_("wood",0,.711,v+.144+R*.178,t+.11,.148,.175);je.mantle(r+o*(v+.84),a+.789,e+l*(v+.84),t,.886,s,()=>0,"\u56DE\u5ECA");for(let R of[-1,1]){for(let F=0;F<=5;F++){let q=R*(2.6+(t/2-2.6)*F/5);y(h,q,1.05,v+1.12,.119,.78,.119),y("patina",q,1.425,v+1.12,.133,.108,.133),g("peg","brass",q,1.495,v+1.12,.058,.065,.058);let[W,ne]=x(q,v+1.12);je.mantle(W,a+1.49,ne,.129,.129,s,()=>0,"\u680F\u6746")}for(let F of[.873,1.121,1.328])y(h,R*(t/4+1.3),F,v+1.12,t/2-2.6,.08,.099)}for(let R=0;R<4;R++)y("granite",0,.1+R*.185,v+1.75-R*.34,4,.213,.48);for(let R of[-1,1]){y(h,2.02*R,2.064,v+2.13,.276,4.124,.276);let[F,q]=x(2.02*R,v+2.13);Ct(F,q,.466),y("granite",R*2.02,.201,v+2.13,.466,.442,.466),y("iron",R*2.02,.532,v+2.13,.307,.253,.316);for(let ne=0;ne<3;ne++)y(h,R*2.02,3.765+ne*.144,v+2.13,.339+ne*.153,.153,.41+ne*.149);let W=-R*.335;y("dark",R*1.34,4.46,v+1.69,3.16,.266,3.25,0,W),_(d,R*1.34,4.601,v+1.69,3.16,.043,3.31,0,W),y(h,R*1.34,4.354,v+3.259,3.19,.177,.137,0,W),y(d,R*1.34,4.525,v+3.344,3.223,.226,.107,0,W),y("brass",R*1.34,4.436,v+3.408,3.209,.022,.017,0,W);for(let ne=1;ne<=10;ne++){let ce=ne*.26;_("wood",R*ce,4.7-ce*.348,v+1.966,.094,.126,2.71,0,W),T("brass",R*ce,4.996-ce*.348,v+3.409,.022)}}y(d,0,5.097,v+1.69,.212,.145,3.511),y(h,0,3.95,v+2.14,4.32,.176,.287),y(h,0,4.317,v+2.14,.173,.824,.182),y(h,0,4.586,v+2.69,.251,.196,1.29),y(u,0,4.489,v+2.22,.515,.119,.431),S(0,4.746,v+3.472,.201);for(let R=-3;R<=3;R++)T("brass",R*.496,3.951,v+2.293,.046);je.mantle(r+o*(v+1.69),a+5.09,e+l*(v+1.69),5.701,3.32,s,R=>-.348*Math.abs(R)+.08*Math.max(0,1-Math.abs(R)/.128),"\u95E8\u5ECA");for(let R=0;R<3;R++)g("twist"+R,"straw",0,3.03,v+2.343);for(let R=-2;R<=2;R++){let F=R*.749,q=3.03+.53*(F/2.01)**2;for(let W=0;W<5;W++){let ne=W%2*.082;_("paper",F+ne,q-.091-.074*W,v+2.397+.009*W,.094,.126,.008,.167,W%2?.53:-.25)}}for(let R of[-1.5,-.5,.5,1.5]){let F=R*.749,q=3.03+.53*(F/2.01)**2;g("fringe","straw",F,q-.179,v+2.349,.048,.29,.048),g("cord","dark",F,q-.068,v+2.349,.029,.019,.029)}for(let R of[-1,1]){let F=R*1.66,q=v+2.738;g("cord","iron",F,3.93,q,.022,1.09,.022),g("hoop","brass",F,3.748,q,.063,.063,.067),g("cap","patina",F,3.616,q,.322,.164,.322),g("round","brass",F,3.534,q,.324,.018,.324),g("round","iron",F,3.509,q,.268,.04,.268),g("round","amber",F,3.247,q,.204,.502,.204);for(let W=0;W<6;W++)g("cord","iron",F+.202*Math.sin(W*Math.PI/3),3.25,q+.202*Math.cos(W*Math.PI/3),.014,.534,.014);for(let W=-2;W<=2;W++)g("round","patina",F,3.25+W*.092,q,.212,.012,.212);g("plinth","patina",F,2.987,q,.252,.095,.252),g("round","brass",F,2.945,q,.261,.016,.261),g("tassel","brass",F,2.944,q)}y("wood",0,1.19,v+1.08,2.14,.764,.74),y("dark",0,1.571,v+1.08,2.286,.087,.834);for(let R=-9;R<=9;R++)_("wood",R*.106,1.64,v+1.08,.051,.065,.76);for(let R of[-1,1])y("iron",R*.942,1.189,v+1.467,.123,.765,.032);S(0,1.219,v+1.471,.234);let[X,j]=x(0,.501);Ct(X,j,s?n+2.451:t+1.425,s?t+1.425:n+2.451)}var To=new Map,on={...U0(),trim:I0(),curve:L0(),hoop:new zs(1,.081,6,36),peg:new si(1,10,6),box:new Ln,round:new Lt(1,1,1,28),tree:z0(),cap:new Lt(.43,1,1,32),plinth:new Lt(.72,1,1,24),blossom:B0(),squareHood:H0(),finial:Ni([[0,0],[.12,0],[.124,.042],[.078,.059],[.071,.075],[.1,.121],...Zp],32)};function Mt(r,e,...t){let n=r+" "+e;To.has(n)||To.set(n,[]),To.get(n).push(t)}var Yt=(r,...e)=>Mt("box",r,...e),Vt=(r,e,t,n,i,s)=>Mt("round",r,e,t,n,i,s,i);for(let r of Hp)Mt("tree","bark",...r);var Xe=(r,...e)=>Mt("trim",r,...e),nu=[],Ks=[],q0=0,Y0=0;function Rp(r,e,t){let n=at(e)+.139;if(Vo&&e>=-30){Qr("Lamp"+2*(q0++%2),r,n,e,t),je.lamp(r,n,e,t),Ks.push(new E(r,n+1.63*t,e)),Ct(r,e,.89*t),Dn(r,e,.505*t),nu.push([r,n+1.53*t,e]);return}let i=(s,a,o,l)=>Vt(s,r,n+a*t,e,o*t,l*t);for(let s of["lampFoot","lampShaft","lampBowl","lampHood","lampTop"])Mt(s,"granite",r,n,e,t,t,t);je.lamp(r,n,e,t),i("slate",1.351,.308,.044),i("patina",1.38,.306,.018),i("iron",1.397,.289,.022),i("iron",1.713,.296,.043),i("patina",1.74,.316,.025),i("brass",1.391,.303,.007),i("brass",1.729,.31,.008);for(let s=0;s<8;s++){let a=Math.PI*s/4,o=Math.sin(a),l=Math.cos(a),c=(h,u,d,p,f,v,m,x)=>Mt(h,u,r+t*(o*f+l*d),n+p*t,e+t*(l*f-o*d),v*t,m*t,x*t,a);c("box","amber",0,1.547,.238,.201,.307,.011);for(let h of[-1,1])c("box","iron",0,1.547+h*.111,.25,.204,.011,.012),c("box","brass",h*.084,1.547,.248,.005,.307,.016);if(s%2===0){c("hoop","iron",0,1.55,.254,.071,.071,.065),c("blossom","iron",0,1.55,.252,1,1,1);for(let h of[-1,1])c("box","iron",0,1.55+h*.091,.252,.009,.044,.01);c("peg","brass",0,1.55,.257,.012,.012,.006)}else for(let h=-2;h<=2;h++)c("box","iron",h*.032,1.55,.249,.009,.294,.011);c("trim","patina",.111,1.55,.266,.036,.341,.051);for(let h of[-1,1])c("box","iron",.111,1.55+h*.132,.266,.054,.03,.063),c("peg","brass",.111,1.55+h*.132,.298,.008,.008,.006)}Ks.push(new E(r,n+1.63*t,e)),Dn(r,e,.505*t),Ct(r,e,.89*t),nu.push([r,n+1.53*t,e])}function wo(r,e,t){let n=at(e);if(Vo&&e>=-30){Qr("Lamp"+(1+2*(Y0++%2)),r,n,e,t),je.foldedLantern(r,n,e,t),je.mantle(r,n+1.156*t,e,.782*t,.782*t,0,()=>0,"\u65B9\u706F \xB7 \u7A97\u53F0"),Ct(r,e,.89*t),Dn(r,e,.466*t),Ks.push(new E(r,n+1.524*t,e));return}let i=(s,a,o,l=a,c=0,h=0,u="basalt")=>Xe(u,r+c*t,n+s*t,e+h*t,a*t,o*t,l*t);i(.035,.89,.292),i(.215,.711,.139),i(.28,.585,.094),i(.632,.343,.761),i(.393,.38,.078),i(.934,.412,.078),i(1.017,.576,.103),i(1.103,.783,.104),i(1.162,.597,.046);for(let s of[-1,1]){for(let a of[-1,1])i(1.355,.105,.369,.105,s*.212,a*.212);for(let a=-1;a<=1;a++)i(1.36,.021,.374,.027,a*.087,s*.218,"patina"),i(1.36,.027,.374,.021,s*.218,a*.087,"patina");for(let a of[1.226,1.485])i(a,.385,.023,.022,0,s*.219,"iron"),i(a,.022,.023,.385,s*.219,0,"iron")}Vt("iron",r,n+1.204*t,e,.137*t,.066*t),Vt("patina",r,n+1.251*t,e,.091*t,.041*t),i(1.516,.606,.073),Mt("squareHood","basalt",r,n,e,t,t,t),Mt("finial","basalt",r,n+1.863*t,e,t,t,t),je.foldedLantern(r,n,e,t),je.mantle(r,n+1.156*t,e,.782*t,.782*t,0,()=>0,"\u65B9\u706F \xB7 \u7A97\u53F0"),Ct(r,e,.89*t),Ks.push(new E(r,n+1.524*t,e)),Dn(r,e,.466*t)}for(let r of[-1,1]){for(let e=0;e<13;e++){let t=1.014-.072*(e%3)+Ce()*.073+(e?.053*Math.cos(7.16*e+r):0),n=Math.sin(e*4.92+r),i=Math.sin(e*10.86+r*.6),s=[1,2,4,7,8,9,11].includes(e)||e===0&&r>0,a=e===0?3.96:4.115+.208*n,o=e===0?-2.5:-2.47-6*e+i*.83+(r<0?0:.85);(s?wo:Rp)(r*a,o,t)}for(let e of[-93,-100,-108,-116,-140,-151,-167])(e===-100||e===-116||e===-167?wo:Rp)(r*3.89,e,e===-151?1.34:1.02);wo(r*(5.284+.116*r),r<0?4.1:3.09,r<0?.982:.859),wo(r*5.35,11.6,.89)}function Jp(r,e){let t=new Rt(r,.324,e,10).rotateX(-Math.PI/2),n=t.attributes.position,i=t.attributes.uv;for(let s=0;s<n.count;s++){let a=Math.floor(s/(e+1));n.setZ(s,-.162+.324*Math.min(a,8)/8),i.setY(s,a<9?1:a===9?.716:0)}return t}var Z0=Jp(5.8,128),K0=Jp(1.86,44),J0=Bp.replace(/float shoulder=[\s\S]*?(?=wp\.y\+=)/,"").replace("wp.y+=w>0.?max(0.,h-w*trace(wp.xz).r):h;",`
 float cap=w>0.?max(0.,h-w*trace(wp.xz).r):h;
 wp.y+=cap*uv.y;
 wp.z+=.294*min(.046,cap)*smoothstep(.0,.28,1.-uv.y);
`),iu=Ot(cu+Dp+Fp+`
 void main(){
  vec2 p=wp.xz;
  float dent;
  vec3 N=imprintNormal(vec3(0.,1.,0.),p,1.,dent);
  float h=remaining(p);
  float block=floor(-p.y/.324);
  float seam=abs(fract(p.x/1.16+.5+mod(block,2.)*.5)-.5);
  float grit=grainMap(.914*p,vec2(0.,1.)).g-.5;
  vec3 dry=vec3(.349,.341,.331)+.069*fractal(p*16.)+.061*n(p*244.)+.294*grit;
  dry-=.086*(1.-smoothstep(.002,.007+fwidth(seam),seam));
  dry*=openSky(wp,N);
  float light=.691+.143*vUv.y+.04*fractal(p*18.)+.038*fractal(p*59.)+.14*N.x+.17*N.z-.42*dent;
  gl_FragColor=vec4(finishFilm(mix(dry,vec3(.941,.967,1.006)*light,coverage(p,h))),1.);
 }`,{vertexShader:J0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});for(let[r,e]of is)for(let t=0;t<e;t++){let n=-r-.324*(t+.5),i=at(n);Yt("granite",0,i-.066,n,5.8,.26,.333),Ht(Z0,iu,0,i+.064,n),r>100&&(Yt("granite",-6,i-.066,n,1.86,.26,.333),Ht(K0,iu,-6,i+.064,n));for(let s of[-1,1]){let a=s*3.058;Xe("slate",a,i-.052,n,.326,.51,.327),Xe("granite",a,i+.189,n,.329,.104,.323),je.mantle(a,i+.241,n,.329,.323,0,()=>0,"\u9636\u6CBF"),(t%6===0||t===e-1)&&(Xe("granite",a,i+.498,n,.249,.542,.247),Xe("slate",a,i+.731,n,.264,.043,.264),Xe("granite",a,i+.797,n,.319,.092,.32),Xe("granite",a,i+.885,n,.209,.084,.209),je.mantle(a,i+.927,n,.209,.209,0,()=>0,"\u9636\u67F1"),Ct(a,n,.29))}}function Go(r,e,t,n=!1){let i=at(e),s=n?"red":"granite";for(let a of[-1,1]){let o=r+a*2.56*t;Mt("round",s,o,i+2.98*t,e,.302*t,6.21*t,.302*t,0,0,a*.047),Vt(n?"iron":"slate",r+a*2.69*t,i+.32*t,e,.355*t,1.06*t),Dn(r+a*2.69*t,e,.355*t),Ct(o,e,.71*t)}Xe(s,r,i+4.95*t,e,7.62*t,.47*t,.39*t),Xe(s,r,i+5.61*t,e,.51*t,.85*t,.42*t),Xe(s,r,i+6.06*t,e,8.27*t,.47*t,.56*t),Mt("curve",n?"iron":s,r,i,e,t,t,t);for(let a of[-1,1]){let o=r+a*2.69*t;Vt("granite",o,i+.026*t-.112,e,.437*t,.165*t+.224),Vt("slate",o,i+.138*t,e,.388*t,.062*t),Vt("iron",o,i+.857*t,e,.371*t,.053*t),Vt("patina",r+a*2.425*t,i+5.797*t,e,.423*t,.104*t),Vt(s,r+a*2.425*t,i+5.694*t,e,.357*t,.135*t),Xe(s,r+a*2.45*t,i+5.221*t,e,1.4*t,.081*t,.38*t),Xe(n?"patina":"slate",r+a*3.79*t,i+4.95*t,e,.057*t,.463*t,.401*t);for(let l of[-1,1])Mt("peg",n?"patina":"slate",r+a*2.464*t,i+4.95*t,e+l*.33*t,.06*t,.06*t,.026*t);if(n){Xe("patina",r+a*4.09*t,i+6.06*t,e,.131*t,.493*t,.574*t);for(let l of[-1,1])Mt("peg","brass",r+a*4.09*t,i+6.06*t,e+l*.287*t,.034*t,.034*t,.014*t)}}je.mantle(r,i+6.594*t,e,8.89*t,.788*t,0,a=>.21*t*(a/(4.035*t))**2,n?"\u6731\u9E1F\u5C45":"\u77F3\u9E1F\u5C45")}je.mantle(0,6.777,0,9.38,.855,0,Io,"\u7B2C\u4E00\u9E1F\u5C45 \xB7 \u7B20\u6728");je.mantle(0,5.412,0,7.79,.43,0,()=>0,"\u7B2C\u4E00\u9E1F\u5C45 \xB7 \u8D2F");je.mantle(0,6.596,.477,1.06,.145,0,()=>0,"\u793E\u53F7\u989D");Go(0,-90,.914);Go(0,-135,.872);for(let r=0;r<33;r++)Go(-6,-109-r*.9,.46,!0);for(let r=0;r<16;r++)Go(-6,-149-r*.99,.46,!0);{let t=at(-143);for(let n of[-1,1]){for(let i of[-1,1]){Xe("wood",-9+n*1.72,t+1.55,-143+i*1.46,.2,3.2,.2),Xe("granite",-9+n*1.72,t+.106,-143+i*1.46,.382,.318,.382),Xe("patina",-9+n*1.72,t+.349,-143+i*1.46,.243,.187,.243);for(let s=0;s<3;s++)Xe("wood",-9+n*1.72,t+2.598+.144*s,-143+i*1.46,.34+.154*s,.147,.3+.195*s);Ct(-9+n*1.72,-143+i*1.46,.24)}Xe("wood",-9,t+2.95,-143+n*1.46,4.36,.22,.28),Xe("wood",-9+n*1.72,t+2.838,-143,.218,.214,3.86),Xe("dark",-9,t+3.38,-143+n*1.17,5.16,.24,2.69,0,n*.38);for(let i=-9;i<=9;i++)Yt("wood",-9+i*.263,t+3.235,-143+n*1.17,.098,.133,2.693,0,n*.38);Xe("patina",-9,t+2.885,-143+n*2.416,5.22,.206,.127),Xe("copper",-9,t+3.497,-143+n*1.17,5.18,.031,2.693,0,n*.38)}Xe("patina",-9,t+4.002,-143,5.31,.146,.316),je.mantle(-9,t+3.981,-143,5.18,4.86,0,(n,i)=>-.399*Math.abs(i),"\u624B\u6C34\u820D"),je.mantle(-9,t+4.075,-143,5.31,.316,0,()=>0,"\u624B\u6C34\u820D\u5C4B\u810A"),Xe("slate",-9,t+.076,-143,2.47,.239,1.47),Xe("granite",-9,t+.499,-143,2.25,.669,1.23);for(let n of[-1,1])Xe("granite",-9,t+.904,-143+n*.544,2.248,.154,.143),Xe("granite",-9+n*1.056,t+.904,-143,.138,.154,.956),Mt("cord","wood",-9+n*.336,t+1.012,-143,.033,1.46,.033,0,Math.PI/2);Yt("glass",-9,t+.873,-143,2.04,.037,1.04);for(let n=-1;n<=1;n++){let i=-143+n*.267;Mt("cord","straw",-9+.083,t+1.062,i,.017,1.34,.017,0,0,Math.PI/2),Vt("wood",-9-.566,t+1.073,i,.102,.109),Vt("dark",-9-.566,t+1.129,i,.087,.005),Vt("brass",-9-.566,t+1.092,i,.104,.008)}Ct(-9,-143,2.25,1.23)}j0();for(let r of[-1,1]){Xe("patina",r*.424,5.86,.551,.027,1.274,.031),Xe("patina",0,5.86+r*.626,.551,.835,.025,.029);for(let e of[-1,1])Mt("medal","patina",r*.429,5.86+e*.623,.559,.05,.05,.027),Mt("peg","brass",r*.429,5.86+e*.623,.574,.021,.021,.012)}mu(-13.52,-103,18,9,4.35,Math.PI/2);mu(0,-175,16.5,9,5.35,0);mu(14,-26,12,7,4.35,-Math.PI/2);for(let r of[-1,1]){for(let e=0;e<10;e++){let t=r*(7+e*1.94);Yt("slate",t,.67,3.1,1.95,1.53,.39),je.wall(t,0,3.1,1.95,1.435,.39),je.mantle(t,1.436,3.1,1.94,.414,0,()=>0,"\u56F4\u5899"),Xe("granite",t+r*.95,1,3.1,.32,2,.56),je.mantle(t+r*.95,2,3.1,.35,.583,0,()=>0,"\u5899\u67F1")}Ct(15*r,3.1,18,.6);for(let e=0;e<10;e++){let t=r*(9+e*8.8),n=39+Ce()*3,i=5+Ce()*6;Yt(e%3?"plaster":"iron",t,i/2,n,8,i,8),Xe("slate",t,i-.12,n,8.227,.24,8.27),Xe("granite",t,.33,n,8.142,.69,8.142),Xe("iron",t,2.736,n-4.174,7.31,.113,.52);for(let s of[-1,1])Vt("iron",t+s*3.72,i*.493,n-4.058,.086,i*.98),Yt("dark",t+s*3.39,i*.49,n-4.03,.183,i*.969,.139);je.wall(t,0,n,8,i,8),je.mantle(t,i,n,8,8,0,()=>0,"\u8857\u666F\u5C4B\u9762");for(let s=1.8;s<i-.9;s+=2.68)for(let a of[-2.13,0,2.13])Yt("dark",t+a,s,n-4.02,1.57,1.55,.1),Yt(Ce()<.11?"amber":"glass",t+a,s,n-4.11,1.39,1.38,.1),Yt("iron",t+a,s,n-4.2,.067,1.47,.078),Yt("iron",t+a,s+.24,n-4.2,1.44,.054,.078),Yt("iron",t+a,s-.774,n-4.15,1.7,.067,.23),e<4&&je.mantle(t+a,s-.74,n-4.15,1.7,.231,0,()=>0,"\u7A97\u6CBF")}for(let e=0;e<8;e++)Yt("paper",e*4*r,-.052,27.65,2,.022,.11);Vt("iron",r*7.4,4.2,21,.11,8.6),Ct(r*7.4,21,.24),Yt("iron",r*7.4,7.76,21,2.42,.13,.14);for(let e of[-1,1])Vt("slate",r*7.4+e*.932,7.907,21,.074,.222),Vt("iron",r*7.4+e*.932,8.003,21,.102,.063);Xe("iron",r*7.4,6.332,21.75,.107,.102,1.55),Xe("slate",r*7.4,6.306,22.61,.411,.164,.88),Yt("paper",r*7.4,6.218,22.61,.36,.035,.738),je.mantle(r*7.4,7.83,21,2.42,.15,0,()=>0,"\u706F\u6746")}{let e=function(t,n,i){let s=Qh(t,n),a=(.23+.34*r())*(i?1.23:.68);(i||r()>.33)&&(Mt("stone","moss",t,s-.08*a,n,a,.87*a,a*(.73+.43*r()),r()*6,.42*r(),r()*.36),Dn(t,n,.47*a,.46));let o=i?4:2;for(let l=0;l<o;l++){let c=l*2.4+r(),h=a*(.8+r()*.68),u=t+Math.sin(c)*h,d=n+Math.cos(c)*h;if(Math.abs(u)<3.23||-d>107&&-d<166&&Math.abs(u+6)<1.52)continue;let p=.167+r()*(i?.461:.269);Mt("fern","leaf",u,Qh(u,d)-.01,d,p,p*(.51+r()*.5),p,r()*6),Dn(u,d,.136*p,.104)}};on.stone=V0(),on.fern=k0();let r=li.seededRandom;r(432182);for(let t of[-1,1]){for(let n=12;n>-79;n-=.66+r()*1.28)Math.abs(n-3)<.8||(e(t*(4.97+r()*1.06),n,r()>.5),r()>.55&&Math.abs(Math.abs((n+2.5)%6)-3)<1.59&&e(t*(3.67+.4*r()),n,!1));for(let[n,i]of is)for(let s=-n+.22;s>-n-.324*i;s-=.43+.47*r())e(t*(3.62+r()*.43),s,!0),(t>0||n<100)&&(e(t*(4.8+r()*1.07),s,!0),e(t*(6.06+r()*2.84),s,!0))}}for(let[r,e]of To){let[t,n]=r.split(" ");Zs(on[t],F0(n,t),e)}Vo&&w0();var Li=je.finish(),$p=Ot(`
 void main(){
 float d=length(vUv-.5);
 float dist=distance(wp,cameraPosition);
 float a=(exp(-8.*d)*.355+.21*exp(-44.*d))*exp(-dist*.028)*smoothstep(.12,1.34,dist);
 gl_FragColor=vec4(1.,.232,.026,a*.39*(1.-smoothstep(.36,.5,d)));
 }`,{transparent:!0,blending:Jd,depthWrite:!1}),Qp=nu.map(([r,e,t])=>{let n=Ht(new Rt(2.42,2.42),$p,r,e,t);return n.renderOrder=2,n});{let r=matchMedia("(pointer:coarse)").matches?512:1024,e=2*r,t=new Jt(r*2,e*2,{depthTexture:new Ai(r*2,e*2,In)}),n={value:new he},i=new Et({uniforms:{direction:n},side:Nn,colorWrite:!1,vertexShader:`
   uniform vec2 direction;
   void main(){
    vec4 v=vec4(position,1.);
    #ifdef USE_INSTANCING
     v=instanceMatrix*v;
    #endif
    vec3 world=(modelMatrix*v).xyz;
    gl_Position=vec4((world.xz+world.y*direction-vec2(0.,-69.))/vec2(32.,119.),(20.-world.y)/30.,1.);
   }`,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"}),s=new Vn,a=ct.children.filter(h=>h.isMesh&&h.visible&&h!==pu&&!h.material.transparent&&h.material!==Xp&&h.material!==jp&&h.material!==du),o=ct.children;ct.children=a;let l=a.map(h=>h.frustumCulled);for(let h of a)h.frustumCulled=!1;ct.overrideMaterial=i,st.setRenderTarget(t),st.clear(),st.autoClear=!1;let c=[[.53,.23],[-.64,-.25],[.18,-.69],[-.21,.55]];for(let h=0;h<4;h++)n.value.set(...c[h]),st.setViewport(h%2*r,(h>>1)*e,r,e),st.render(ct,s);st.autoClear=!0,st.setRenderTarget(null),st.setViewport(0,0,Dt.width,Dt.height),ct.overrideMaterial=null,ct.children=o,a.forEach((h,u)=>h.frustumCulled=l[u]),Ge.skyField.value=t.depthTexture,i.dispose()}var $0=(()=>{let r=matchMedia("(pointer:coarse)").matches?512:1024,e=new Jt(r,r,{depthTexture:new Ai(r,r,In)}),t=new Vn(-22,22,22,-22,.1,48.1);t.up.set(0,0,-1),t.layers.set(1);let n=new he;Ge.shelterCenter={value:n},Ge.shelterDepth={value:e.depthTexture};let i=-100,s=0,a=0,o=-1;function l(T){let{x:S,z:P}=$e.position;if(T-i<.24&&Math.hypot(S-n.x,P-n.y)<1.92)return;i=T;let I=un(.62+.32*Math.sin(T*.72)+.19*Math.sin(T*1.26),0,1.07),N=I<=.58?.13*I/.58:.13-.29*(I-.58)/.49;Ge.windRay.value.set(I,N,$e.position.y),n.set(S,P),t.position.set(S,40,P),t.lookAt(S,0,P),ct.overrideMaterial=Li.depthOnly,st.setRenderTarget(e),st.render(ct,t),st.setRenderTarget(null),ct.overrideMaterial=null}let c=24,h=108,u=c*h,d=new Float32Array(u*3),p=new Float32Array(u*4),f=new Float32Array(u*3),v=new Ze;function m(T,S,P){v.setAttribute(T,new Je(S,P).setUsage(js))}m("position",d,3),m("velocity",p,4),m("grain",f,3);let x=new Et({uniforms:Ge,transparent:!0,depthWrite:!1,vertexShader:`
   uniform float clockT;
   uniform vec2 screenRes;
   attribute vec4 velocity;
   attribute vec3 grain;
   varying vec3 form;
   void main(){
    float age=clockT-velocity.w;
    float t=max(0.,age);
    float loose=grain.z;
    float drag=1.+loose*.91*t;
    vec3 world=position+velocity.xyz*t/drag;
    world.x-=(.1+.48*loose)*t*t/drag;
    world.y-=4.905*t*t/drag;
    vec4 mv=viewMatrix*vec4(world,1.);
    float w=grain.x*(1.+loose*t*1.9);
    float width=w*screenRes.y*projectionMatrix[1][1]/max(.1,-mv.z);
    float alpha=(1.-loose*.85)*smoothstep(0.,.086,world.y-grain.y);
    alpha*=1.-smoothstep(.32,1.62,t*loose);
    form=vec3(alpha,loose,position.y*578.+t*5.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp(width,1.,132.);
    if(grain.x==0.||age<0.||alpha<.003||t>2.5)gl_Position=vec4(-3.,-3.,-3.,1.);
   }`,fragmentShader:`
   varying vec3 form;
   void main(){
    vec2 q=gl_PointCoord-.5;
    float a=atan(q.y,q.x+.00001)+form.z;
    float d=length(q)*(1.+(.13*sin(4.*a)+.104*cos(3.*a))*(1.-form.y));
    float shape=1.-smoothstep(.27-.265*form.y,.49,d);
    float shade=.844+.088*q.y+.101*form.y;
    gl_FragColor=vec4(vec3(.939,.983,1.)*shade,shape*form.x);
   }`}),g=new Ei(v,x);g.frustumCulled=!1,g.renderOrder=3,ct.add(g);function _({at:[T,S,P],out:[I,N],time:V,mass:G}){if(Math.hypot(T-$e.position.x,P-$e.position.z)>26||V<s-2.5)return;let H=jn(T,P);for(let X=0;X<h;X++){let j=a*h+X,R=X<8?.05:X<67?.17+.48*Ce():.98,F=Math.cbrt(G/.08)*(X<8?.017+.041*Ce():X<67?.003+.013*Ce():.014+.061*Ce()),q=(Ce()-.5)*.271,W=.026+.052*Ce(),ne=.12+Ce()*(.39+R*.64),ce=(Ce()-.5)*(.52+R);d.set([T+I*W+N*q,S+Ce()*.078,P+N*W-I*q],j*3),p.set([ne*I+ce*N,(Ce()-.66)*.59,ne*N-ce*I,V+Ce()*.099],j*4),f.set([F,H,R],j*3)}a=(a+1)%c;for(let X of Object.values(v.attributes))X.needsUpdate=!0;o=V+2.61}function y(T,S){let P=Math.max(0,T-s);s=T;let I=Math.max(0,Math.min(120,T)-(T-P));I>0&&Li.advance(I*240,S,30),P-I>1e-8&&Li.advance(P-I,S);for(let N of Li.pending)_({...N,time:T});Li.pending.length=0,g.visible=T<o,l(T)}return y})(),gu=matchMedia("(pointer:coarse)").matches?251e3:907e3,vu=new Ze,ef=new Float32Array(gu*3),tf=new Float32Array(gu*4);for(let r=0;r<gu;r++)ef.set([Ce(),Ce(),Ce()],r*3),tf.set([Ce(),Ce(),Ce(),Ce()],r*4);vu.setAttribute("position",new Je(ef,3));vu.setAttribute("trait",new Je(tf,4));var Q0=new Et({transparent:!0,depthWrite:!1,uniforms:Ge,vertexShader:`
 uniform float clockT,weather;
 uniform highp sampler2D shelterDepth;
 uniform vec2 shelterCenter;
 uniform vec3 windRay;
 uniform vec2 screenRes;
 attribute vec4 trait;
 varying vec4 form;
 varying float opacity;
 void main(){
  float t=clockT;
  // Layer choice must be independent of Z, otherwise a turn exposes
  // stripes of empty air at the near volume boundary.
  float shell=fract(trait.z*51.19+trait.x*17.27);
  float w=shell<.026?13.:(shell<.38?27.:(shell<.79?46.:82.));
  float phase=trait.z*62.;
  float speed=.73+.68*trait.x+.24*trait.z;
  float gust=.62+.32*sin(t*.72)+.19*sin(t*1.26);
  float shift=.62*t-.44444*cos(.72*t)-.15079*cos(t*1.26);
  float crosswind=.025*t+.075*cos(.72*t)+.025*cos(t*1.26);
  vec3 u=position*w+vec3(-shift*speed-.18*sin(t*1.93+phase),-speed*t,.18*sin(t*1.16+phase));
  u.z=position.z*w+.19*cos(phase+t)-speed*crosswind;
  vec3 delta=mod(u-cameraPosition+w*.5,w)-w*.5;
  vec4 mv=viewMatrix*vec4(cameraPosition+delta,1.);
  float fade=1.-smoothstep(w*.37,w*.49,length(delta));
  gl_Position=projectionMatrix*mv;
  vec3 world=cameraPosition+delta;
  vec2 mapUV=(world.xz+windRay.xy*(world.y-windRay.z)-shelterCenter)*vec2(1.,-1.)/44.+.5;
  float height=39.9-48.*textureLod(shelterDepth,mapUV,0.).r;
  if(all(lessThan(abs(mapUV-.5),vec2(.5))))fade*=smoothstep(-.006,.055,world.y-height);
  float dist=max(.1,-mv.z);
  float unit=.5*projectionMatrix[1][1]*screenRes.y/dist;
  float crystal=.00148+.0026*pow(trait.y,2.5)+.0035*pow(trait.y,58.);
  float radius=crystal*unit;
  float blur=min(screenRes.y*.013,abs(1./dist-1./22.)*.00485*screenRes.y);
  float width=radius+blur+.49;
  vec2 velocity=(mat3(viewMatrix)*vec3(-speed*gust-.34*cos(t*1.93+phase),-speed,-.19*sin(phase+t)-speed*(.025-.054*sin(.72*t)-.0315*sin(t*1.26)))).xy+vec2(.0001);
  float streak=length(velocity)*unit*.00625;
  float span=2.*width+streak;
  gl_PointSize=clamp(span,1.,96.);
  form=vec4(normalize(velocity),width/span,streak/span);
  float density=smoothstep(trait.w,trait.w+.035,weather*.94);
  float cluster=.90+.13*sin(world.x*.76+world.y*.31+t*.91)+.08*cos(world.z*1.24+world.y*.52+t*.55);
  float exposure=(.52+.38*trait.x+.098*sin(phase+t*2.))*cluster;
  opacity=density*exposure*pow(radius/width,.47)*smoothstep(.35,1.98,dist)*fade;
  if(opacity<.009||mv.z>-.08)gl_Position=vec4(-3.,-3.,-3.,1.);
 }
`,fragmentShader:`
 varying vec4 form;
 varying float opacity;
 void main(){
  vec2 p=gl_PointCoord-vec2(.5); p.y=-p.y;
  float a=clamp(dot(p,form.xy),-.5*form.w,.5*form.w);
  float r=length(p-a*form.xy)/form.z;
  float soft=(1.-smoothstep(.06,1.,r))*(1.-.38*abs(a)/form.w);
  gl_FragColor=vec4(vec3(.852,.882,.931),opacity*soft);
 }`}),xu=new Ei(vu,Q0);xu.frustumCulled=!1;xu.renderOrder=4;ct.add(xu);var ev=(()=>{let n=new Float32Array(1296),i=new Float32Array(432*4),s=new Ze;s.setAttribute("position",new Je(n,3).setUsage(js)),s.setAttribute("launch",new Je(i,4).setUsage(js));let a=new Et({uniforms:Ge,depthWrite:!1,transparent:!0,vertexShader:`
   uniform float clockT;
   uniform vec2 screenRes;
   attribute vec4 launch;
   varying float alpha;
   void main(){
    float age=clockT-launch.w;
    float t=max(0.,age);
    vec3 d=launch.xyz*t;
    d.y-=4.905*t*t;
    d.x-=.14*t*t;
    vec4 mv=viewMatrix*vec4(position+d,1.);
    float size=fract(position.z*215.52+position.x*13.3);
    alpha=(.42+.46*size)*smoothstep(.0,.04,d.y);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp(screenRes.y*projectionMatrix[1][1]*(.001+.004*size)/max(.01,-mv.z),1.,10.);
    if(age<0.||d.y<0.||age>.5||launch.y==0.)gl_Position=vec4(-3.,-3.,-3.,1.);
   }`,fragmentShader:`
   varying float alpha;
   void main(){
    float r=length(gl_PointCoord-.5);
    gl_FragColor=vec4(.93,.968,1.,alpha*(1.-smoothstep(.14,.5,r)));
   }`}),o=new Ei(s,a);o.frustumCulled=!1,o.renderOrder=3,ct.add(o);let l=0,c=-1;return(h,u)=>{hn.latest.length||(l!==0&&i.fill(0),l=0,c=-1);let d=!1;for(let p of hn.latest){let{id:f,x:v,z:m,cos:x,sin:g}=p;if(f<=l||(l=f,u))continue;let _=Op(v,m),y=Nt.depth(v,m);if(y<.003)continue;let T=_?at(m)+.064+y:jn(v,m)+.002;for(let S=0;S<72;S++){let P=f%6*72+S,I=Ce()>.5?1:-1,N=I*(.039+.032*Ce()),V=Ce()*.22-.117,G=(.48+Ce()*1.39)*(_?.64:1)*qe(y,.002,.032),H=I*(.19+.54*Ce()),X=.05+.76*Ce();n.set([v+N*x-V*g,T,m-N*g-V*x],P*3),i.set([H*x+X*g,G,X*x-H*g,h+.025*Ce()],P*4)}c=h+.49,d=!0}d&&(s.attributes.position.needsUpdate=s.attributes.launch.needsUpdate=!0),o.visible=!u&&c>=h}})(),tv=`
#include <common>
#include <skinning_pars_vertex>
attribute vec4 painted;
varying vec3 wp,wn,dye;
varying vec2 vUv;
void main(){
 #include <skinbase_vertex>
 vec3 objectNormal=normal;
 #include <skinnormal_vertex>
 vec3 transformed=position;
 #include <skinning_vertex>
 wp=(modelMatrix*vec4(transformed,1.)).xyz;
 wn=normalize(mat3(modelMatrix)*objectNormal);
 vUv=uv;dye=painted.rgb;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,nv=Ot(`
 void main(){
  vec2 q=vUv-.5;
  float a=.34*exp(-dot(q,q)*19.)*(1.-smoothstep(.37,.5,length(q)));
  gl_FragColor=vec4(.058,.073,.102,a*exp(-.014*length(wp-cameraPosition)));
 }
`,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1}),iv=[[0,2631725,1.026,-.51,16,.03],[0,15311136,.957,1.48,17.4,.33],[1,11973553,.914,.37,34,.18],[1,10065290,.973,1.66,35.5,.52]].map(([r,e,t,n,i,s],a)=>{let o=tr.walkers[r],l=Tp(o.scene),c=Ot(`
  varying vec3 dye;
  uniform vec3 fabric;
  uniform float shoulderBag;
  void main(){
   vec3 albedo=dye;
   if(dye.b>.45&&dye.r<.01){
    if(shoulderBag<.5)discard;
    albedo=vec3(.042,.031,.024)*(.42+dye.b);
   }
   if(dye.r>.42&&dye.g<.033)albedo=fabric*dye.r;
   float hemi=.65+.21*wn.y+.11*wn.z-.074*wn.x;
   float wool=.93+.065*fractal(wp.xy*41.)+.052*fractal(wp.yz*127.);
   vec3 light=albedo*hemi*wool+.006;
   gl_FragColor=vec4(atmosphere(light),1.);
  }`,{vertexShader:tv,uniforms:{...Ge,shoulderBag:{value:a===1?1:0},fabric:{value:new Se(e)}}});l.traverse(I=>{I.isSkinnedMesh&&(I.material=c,I.geometry.setAttribute("painted",I.geometry.attributes.color),I.frustumCulled=!1)});let h=new Gs(l);h.clipAction(o.animations[0]).play();let d=new fn;d.scale.setScalar(t),d.add(l),ct.add(d);let p=Ht(new Rt(.975,1.23).rotateX(-Math.PI/2),nv),f=a<2?70:64,v=a<2?8:12,m=f-v,x=a===0?-.946:a===1?.598:a===2?-.682:.204,g=n-x,_=m*2+2*Math.PI*g,y=_/120;function T(I){let N=((i-v+y*I)%_+_)%_,V,G,H=0;return N<m?(V=n,G=-v-N):N<m+Math.PI*g?(H=(N-m)/g,V=x+g*Math.cos(H),G=-f-g*Math.sin(H)):N<2*m+Math.PI*g?(V=x-g,G=-f+N-m-Math.PI*g,H=Math.PI):(H=Math.PI+(N-2*m-Math.PI*g)/g,V=x+g*Math.cos(H),G=-v-g*Math.sin(H)),V+=.064*Math.sin(.31*G+a),[V,G,H]}let S=null,P=y/(1.12*t);return{rig:l,group:d,mixer:h,update(I){let[N,V,G]=T(I),H=jn(N,V),X=Math.min(Nt.depth(N,V)*.47,.035);d.position.set(N,H-X,V),d.rotation.y=G,p.position.set(N,H+.009,V),p.rotation.x=Math.atan((at(V-.25)-at(V+.25))*2),d.visible=p.visible=d.position.distanceTo($e.position)<112;let j=s+I*P;d.visible&&h.setTime(j);let R=Math.floor(j*2);(S===null||R<S)&&(S=R);for(let F=Math.max(S+1,R-11);F<=R;F++){let[q,W,ne]=T((F/2-s)/P);hn.other(q-.217*Math.sin(ne),W-.217*Math.cos(ne),ne,F%2?-1:1)}S=R}}}),rv=(()=>{let r=matchMedia("(pointer:coarse)").matches,e=new Jt(r?256:512,r?192:352,{minFilter:Qd,generateMipmaps:!0}),t=new dt;t.layers.set(2);for(let f of ct.children)f.material!==du&&f.material!==iu&&!f.isPoints&&f.material!==$p&&f.layers.enable(2);let n=new he,i=new be;Ge.reflectionMap={value:e.texture},Ge.waterProjection={value:i},Ge.planeAnchor={value:n},Ge.planeSlope={value:0};let s=new E(0,0,1e4),a=new E,o=0,l=0,c=-1e3,h=-1,u=new E,d=new E,p=new E;return function(){let f=$e.position,v=Ge.clockT.value,m=Ge.weather.value;if($e.getWorldDirection(d),Nt.depth(f.x,f.z)>.022&&Li.budget.freeDepth>.056||d.y>Math.sin(.5*$e.fov*Math.PI/180)+.03||v-c<3&&s.distanceToSquared(f)<25e-5&&a.dot(d)>.999995&&$e.fov===o&&$e.aspect===l&&Math.abs(m-h)<.08)return;s.copy(f),a.copy(d),o=$e.fov,l=$e.aspect,c=v,h=m;let x=f.z,g=(at(x+.95)-at(x-.95))/1.9;u.set(0,1,-g).normalize(),n.set(x,at(x)),Ge.planeSlope.value=g,t.position.copy(f).addScaledVector(u,-2*(f.y-n.y)*u.y),t.up.set(0,1,0).applyQuaternion($e.quaternion).reflect(u),t.lookAt(p.copy(t.position).add(d.reflect(u))),t.fov=Math.min(116,$e.fov*1.124),t.aspect=$e.aspect,t.near=.08,t.far=250,t.updateProjectionMatrix(),t.updateMatrixWorld(),i.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),st.setRenderTarget(e),st.render(ct,t),st.setRenderTarget(null)}})(),Lo=new Jt(1,1,{samples:matchMedia("(pointer:coarse)").matches?0:2,type:st.extensions.has("EXT_color_buffer_float")?$i:zn,depthTexture:new Ai(1,1,In)}),nf=new Rs,sv=new Vn(-1,1,1,-1,0,1),Ao=new Et({uniforms:{source:{value:Lo.texture},depthMap:{value:Lo.depthTexture},resolution:Ge.screenRes,noiseTex:Ge.noiseTex,clockT:Ge.clockT,focus:{value:1},lensDepth:{value:15},aperture:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 v;
 uniform float focus,lensDepth,aperture;
 uniform vec2 resolution;
 uniform sampler2D source,depthMap,noiseTex;
 uniform float clockT;
 float zAt(vec2 uv){return 20./(250.-texture2D(depthMap,uv).x*249.92);}
 float horizon(float delta,float r){
  return atan(delta/(r+.0001))*(1.-smoothstep(.32,1.65,abs(delta)));
 }
 void main(){
  vec3 color=texture2D(source,v).rgb;
  float z=zAt(v);
  float ao=0.;
  vec3 soft=vec3(0.);
  float r=min(16.,.27*focus/z);
  vec2 dir=vec2(.7071,.7071);
  for(int j=0;j<10;j++){
   float k=float(j+1)*.1;
   dir=mat2(.362,.932,-.932,.362)*dir;
   vec2 o=dir*max(1.,r*k*k)/resolution;
   float u=max(1.,r*k*k)*z/focus;
   float a=horizon(z-zAt(v+o),u);
   float b=horizon(z-zAt(v-o),u);
   float slope=abs(a-b);
   ao+=max(0.,a+b-.22)*.1*(1.-.81*smoothstep(1.4,2.6,slope));
   soft+=texture2D(source,v+dir*(1.+k*k*8.)/resolution).rgb*.1;
  }
  float visibility=1.-smoothstep(6.,42.,z);
  color*=1.-min(.285,ao*.43)*visibility;
  vec2 texel=.536/resolution;
  vec3 close=.25*(texture2D(source,v+texel).rgb+texture2D(source,v-texel).rgb
    +texture2D(source,v+vec2(-texel.x,texel.y)).rgb+texture2D(source,v+vec2(texel.x,-texel.y)).rgb);
  color=mix(mix(color,close,.51),soft,.064);
  color+=max(soft-.56,0.)*.088;
  // Close focus follows a nearby lantern as it enters the frame.
  float coc=clamp(focus*aperture*abs(1./lensDepth-1./z),0.,11.);
  if(coc>.68){
   vec3 sum=color;
   float total=1.;
   vec2 axis=vec2(.7071,-.7071);
   for(int j=0;j<20;j++){
    vec2 xy=v+sqrt((float(j)+.5)/20.)*axis*coc/resolution;
    float w=smoothstep(-.28,-.04,zAt(xy)-min(z,lensDepth));
    sum+=w*texture2D(source,xy).rgb;
    total+=w;
    axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
   }
   color=mix(color,sum/total,smoothstep(.68,1.68,coc));
  }
  // Subtle optical spread, an overcast daylight balance and sensor grain.

  float rim=dot(v-.5,v-.5);
  vec3 tw=texture2D(noiseTex,(gl_FragCoord.xy+floor(clockT*24.)*vec2(127.,47.))/512.).rgb-.5;
  // Diffuse snow bounce restores shaded stone without clipping the sky.
  color+=vec3(.009,.011,.014)*(1.-smoothstep(.07,.56,color.g));
  color=mix(12.92*color,1.055*pow(max(vec3(0.),color),vec3(1./2.4))-.055,step(.0031308,color));
  float y=dot(color,vec3(.245,.651,.104));
  color=mix(vec3(y),color,.798);
  color=(color-.48)*.998+.478;
  color+=vec3(-.003,.0,.007)*(1.-smoothstep(.19,.67,y));
  color+=vec3(.011,.004,-.006)*smoothstep(.65,.88,y);
  color*=1.-.052*rim;
  color=sqrt(color*color+vec3(.047,.056,.072)*vec3(.047,.056,.072));
  color+=.017*tw.r+.007*tw.gbr;

  gl_FragColor=vec4(color,1.);
 }`});nf.add(new pt(new Rt(2,2),Ao));var Kh=new E,Jh=new E;function av(){rv(),$e.getWorldDirection(Kh);let r=0,e=22;for(let t of Ks){Jh.subVectors(t,$e.position);let n=Jh.length(),i=Kh.dot(Jh);if(i<.1||n>6.25)continue;let s=qe(i/n,.79,.951)*(1-qe(n,3.81,6.25));s>r&&(r=s,e=Math.max(1.18,i-.18))}Ao.uniforms.aperture.value=li.lerp(.00451,.0068,r)*(1-.8*qe(Kh.y,.27,.55)),Ao.uniforms.lensDepth.value=e,Lo.setSize(Dt.width,Dt.height),Ao.uniforms.focus.value=$e.projectionMatrix.elements[5]*.5*Dt.height,st.setRenderTarget(Lo),st.render(ct,$e),st.setRenderTarget(null),st.render(nf,sv)}var ft=r=>document.getElementById(r),ru=[[-.28,21.96,-.006,.122,26.21144,"\u5165\u53E3"],[0,-11,Math.PI,.168,51,"\u56DE\u671B"],[0,-75,0,.221,56,"\u77F3\u9636"],[-6,-105,0,.137,62,"\u6731\u9E1F\u5C45"],[0,-148,0,.218,53,"\u62DC\u6BBF"],[-4.32,.685,-.27,.082,38,"\u77F3\u706F"],[4.68,-162.8,.435,.544,43,"\u5C4B\u6A90"]],yn,ln,cn,No,Ui,_u=0,$r=0,yu=matchMedia("(prefers-reduced-motion: reduce)"),ts=yu.matches,Uo=1,Eo=2,Cp,Do=performance.now(),Js=0,$s=0,Mu=0,Oo=0,en=!1,ns=0,Fo=-.29,nr=0,Bo=80,Zt=0,Ii=0,Ut=new Set;function es(r,e=!1){if(r&&Zt===0){let t=(hn.heading??cn)-cn-Math.PI;ns=cn+(Ut.has("KeyT")?-Math.PI:Math.atan2(Math.sin(t),Math.cos(t))),Fo=-.29,nr=0,Bo=80}if(!r&&Zt===1){let t=ns+nr-cn;Math.abs(t)>1.5*Math.PI&&(nr-=Math.round(t/(2*Math.PI))*2*Math.PI)}en=r,(e||yu.matches)&&(Zt=Number(r),Ii=0),ft("trail").setAttribute("aria-pressed",String(en)),ft("trail").querySelector("span").textContent=en?"\u5411\u524D":"\u8DB3\u8FF9",ft("hint").textContent=en?Ut.has("KeyT")?"\u6CBF\u539F\u65B9\u5411\u8D70\u52A8\u3000\u677E\u5F00 T \u8FD4\u56DE":"\u6CBF\u539F\u65B9\u5411\u8D70\u52A8\u3000\u70B9\u51FB\u300C\u5411\u524D\u300D\u8FD4\u56DE":"\u62D6\u52A8\u73AF\u89C6\u3000WASD \u884C\u8D70\u3000\u6309\u4F4F T \u56DE\u5934\u30001\u20137 \u5207\u6362\u673A\u4F4D",hi()}function ov(r){let e=Number(en);if(Zt===e)return;if(yu.matches){Zt=e,Ii=0;return}let t=en?1/.68:-1/.58;(Zt===0||Zt===1)&&(Ii=t);let n=Math.exp(-r/.032);Zt=un(Zt+t*r+(Ii-t)*.032*(1-n),0,1),Ii=t+(Ii-t)*n,(Zt===0||Zt===1)&&(Ii=0)}function hi(){document.body.classList.remove("idle"),clearTimeout(Cp),Cp=setTimeout(()=>document.body.classList.add("idle"),3300)}function rf(){document.body.classList.toggle("paused",ts),ft("play").setAttribute("aria-label",ts?"\u64AD\u653E":"\u6682\u505C")}function Wo(r){_u=r,[yn,ln,cn,No,Ui]=ru[r],hn.restart(),Ut.clear(),es(!1,!0),ft("spot").textContent=ru[r][5]+" \u203A",Mu=Oo=0,hi()}function lv(){Wo(0)}function bu(){let r=Dt.width/Dt.height;$e.aspect=r;let{lerp:e}=li,t=qe(Zt,0,1),n=qe(Zt,.16,1),i=4*t*(1-t)*Ii*.68,s=un(Ui*(r<1?Math.min(1.65,1/r):1),22,88);$e.fov=e(s,Bo,qe(Zt,0,.94));let a=Li.budget.freeDepth,o=jn(yn,ln),l=e(.024,.009,n)*Math.sin(Mu*5.05)*Oo;$e.position.set(yn,o+e(1.58,.78,n)+l,ln);let c=e(cn,ns+nr,t),h=.0075*(1-n)*qe(ln,15,21.9)+.014*i*un((ns+nr-cn)/Math.PI,-1,1);$e.rotation.set(e(No,Fo,n),c,h,"YXZ"),$e.updateProjectionMatrix(),M0(),pu.position.copy($e.position);for(let d of Qp)d.quaternion.copy($e.quaternion),d.position.copy(d.userData.center).addScaledVector(cv.subVectors($e.position,d.userData.center).normalize(),.78);Ge.clockT.value=$r,Ge.screenRes.value.set(Dt.width,Dt.height),$0($r,Uo),$e.position.y+=jn(yn,ln)-o;let u=ft("weatherTag");u&&(u.textContent=$r<120&&Uo>0?"\u79EF\u96EA\u5EF6\u65F6 \xD7240":"");for(let d of iv)d.update($r);P0(yn,ln,Li.budget.freeDepth-a),ev($r,ts),av()}var cv=new E;for(let r of Qp)r.userData.center=r.position.clone();function sf(){st.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt((matchMedia("(pointer:coarse)").matches?86e4:208e4)/(innerWidth*innerHeight)))),st.setSize(innerWidth,innerHeight,!1),bu()}function Pp(r,e){if(Math.abs(r)>12.5||e>22||e<-168)return!1;for(let[t,n,i,s]of kp)if(Math.abs(r-t)<i&&Math.abs(e-n)<s)return!1;return!0}function af(r,e,t=!1){let n=Math.cos(cn)*r-Math.sin(cn)*e,i=-Math.sin(cn)*r-Math.cos(cn)*e,s=Math.max(1,Math.ceil(Math.hypot(n,i)/.16));for(let a=0;a<s;a++){let o=yn,l=ln;Pp(yn+n/s,ln)&&(yn+=n/s),Pp(yn,ln+i/s)&&(ln+=i/s),hn.segment(o,l,yn,ln,t)}}function of(r){let e=Math.max(0,(r-Do)*.001),t=Math.min(e,.09);Do=r,ov(t),!ts&&!document.hidden&&($r+=e);let n=(p,f)=>Number(Ut.has(p)||Ut.has(f)),i=n("KeyD","ArrowRight")-n("KeyA","ArrowLeft")+Js,s=n("KeyW","ArrowUp")-n("KeyS","ArrowDown")+$s,a=(Number(Ut.has("KeyQ"))-Number(Ut.has("KeyE")))*t*1.69;en&&Ut.has("KeyT")?nr+=a:cn+=a;let o=n("ShiftLeft","ShiftRight"),l=li.lerp(3.15,1.62,qe(Zt,0,1)),c=t*(o?7.8:l)/Math.max(1,Math.hypot(i,s)),h=yn,u=ln;if((i||s)&&af(i*c,s*c,o),en&&!Ut.has("KeyT")&&hn.heading!==null){let p=hn.heading+Math.PI-ns;ns+=Math.atan2(Math.sin(p),Math.cos(p))*(1-Math.exp(-t*6))}let d=Math.hypot(h-yn,u-ln);d>0&&!en&&_u===0&&Ui<54&&(Ui=Math.min(54,Ui+d*3.1)),Mu+=d,Oo+=((d>0?1:0)-Oo)*Math.min(1,t*10),Ge.weather.value+=(Uo-Ge.weather.value)*(1-Math.exp(-t*6)),bu(),requestAnimationFrame(of)}var Un;Dt.onpointerdown=r=>{Un||(Dt.setPointerCapture(r.pointerId),Un=r,hi())};Dt.onpointermove=r=>{if(r.pointerId!==Un?.pointerId)return;if(en){nr-=(r.clientX-Un.clientX)*.004,Fo=un(Fo-(r.clientY-Un.clientY)*.004,-1.52,1.52),Un=r;return}let e=.0033*Math.sqrt(Ui/40);cn-=(r.clientX-Un.clientX)*e,No=un(No-(r.clientY-Un.clientY)*e,-1.543,1.543),Un=r};Dt.onlostpointercapture=()=>Un=null;Dt.onwheel=r=>{r.preventDefault(),en?Bo=un(Bo+r.deltaY*.034,32,90):Ui=un(Ui+r.deltaY*.034,22,80),hi()};Dt.ondblclick=()=>af(0,2.2);var ir=ft("stick");ir.onpointerdown=r=>{ir.setPointerCapture(r.pointerId),ir.onpointermove(r)};ir.onpointermove=r=>{if(!ir.hasPointerCapture(r.pointerId))return;let e=ir.getBoundingClientRect(),t=r.clientX-e.x-49,n=r.clientY-e.y-49,i=Math.max(31,Math.hypot(t,n));Js=t/i,$s=-n/i,ft("knob").style.transform="translate("+Js*31+"px,"+-$s*31+"px)"};ir.onlostpointercapture=()=>{Js=$s=0,ft("knob").style.transform=""};ft("spot").onclick=()=>Wo((_u+1)%ru.length);ft("trail").onclick=()=>{Ut.has("KeyT")||es(!en)};function lf(r){Ut.delete(r)&&r==="KeyT"&&es(!1)}function cf(){lf("KeyT"),Ut.clear(),Un=null,Js=$s=0}window.onkeyup=r=>lf(r.code);window.onblur=cf;var Ip=location.hash.match(/^#view([1-7])$/);Wo(Ip?Number(Ip[1])-1:0);ft("play").onclick=()=>{ts=!ts,rf()};ft("reset").onclick=lv;ft("snow").onclick=()=>hv((Eo+1)%4);function hv(r){Eo=r,Uo=[0,.28,1,1.72][Eo],ft("snow").querySelector("span").textContent=["\u96EA\u505C","\u5C0F\u96EA","\u5927\u96EA","\u66B4\u96EA"][Eo]}ft("capture").onclick=()=>{let r=document.createElement("a");bu(),r.href=Dt.toDataURL("image/png"),r.download="Sumiyoshi-"+Date.now()+".png",r.click()};document.fullscreenEnabled||(ft("full").style.display="none");ft("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();window.onkeydown=r=>{if(r.metaKey||r.ctrlKey||r.altKey)return;if(r.code==="KeyT"){!r.repeat&&!Ut.has("KeyT")&&(Ut.add("KeyT"),es(!0));return}if(r.code==="KeyC"&&!r.repeat){hn.clear(),hi();return}if(en&&r.code==="Escape"){Ut.delete("KeyT"),es(!1);return}if(en&&!Ut.has("KeyT")&&["KeyQ","KeyE"].includes(r.code)&&es(!1),/^Digit[1-7]$/.test(r.code)&&Wo(Number(r.code.at(-1))-1),Ut.add(r.code),r.code.startsWith("Arrow")&&r.preventDefault(),r.code==="Space"&&r.target.tagName==="BUTTON")return;let e={Space:"play",KeyN:"snow",KeyF:"full",KeyR:"reset",KeyP:"capture"}[r.code];e&&!r.metaKey&&!r.ctrlKey&&(r.preventDefault(),ft(e).click(),hi())};document.querySelector("nav").addEventListener("click",r=>{r.detail&&r.target.closest("button")?.blur(),hi()});window.addEventListener("pointermove",hi);window.addEventListener("resize",sf);sf();rf();hi();Do=performance.now();document.addEventListener("visibilitychange",()=>{document.hidden&&cf(),Do=performance.now()});ft("loading").style.opacity=0;requestAnimationFrame(of);
