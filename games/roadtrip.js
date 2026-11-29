var Dc="170";var Lf=0,gh=1,Uf=2;var Tu=1,kc=2,hi=3,jn=0,$e=1,Te=2,Li=0,Is=1,Do=2,xh=3,yh=4,Nf=5,ji=100,Df=101,kf=102,Ff=103,Of=104,Bf=200,zf=201,Hf=202,Vf=203,dl=204,pl=205,Gf=206,Wf=207,qf=208,Xf=209,Jf=210,Kf=211,Yf=212,Zf=213,jf=214,ml=0,gl=1,xl=2,Ds=3,yl=4,Al=5,vl=6,Ml=7,Fc=0,Qf=1,$f=2,Ui=0,td=1,ed=2,nd=3,Oc=4,id=5,sd=6,rd=7;var Ru=300,ks=301,Fs=302,bl=303,Sl=304,ua=306,Er=1e3,zn=1001,_l=1002,En=1003,od=1004;var eo=1005;var Yn=1006,La=1007;var ts=1008;var mi=1009,Cu=1010,Pu=1011,wr=1012,Bc=1013,es=1014,Zn=1015,Nr=1016,zc=1017,Hc=1018,Os=1020,Iu=35902,Lu=1021,Uu=1022,Hn=1023,Nu=1024,Du=1025,Ls=1026,Bs=1027,Vc=1028,Gc=1029,ku=1030,Wc=1031;var qc=1033,Po=33776,Io=33777,Lo=33778,Uo=33779,El=35840,wl=35841,Tl=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Ll=37808,Ul=37809,Nl=37810,Dl=37811,kl=37812,Fl=37813,Ol=37814,Bl=37815,zl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,ql=37821,No=36492,Xl=36494,Jl=36495,Fu=36283,Kl=36284,Yl=36285,Zl=36286;var ko=2300,jl=2301,Ua=2302,Ah=2400,vh=2401,Mh=2402;var ad=3200,ld=3201;var Xc=0,cd=1,_n="",an="srgb",Ks="srgb-linear",fa="linear",Ce="srgb";var ps=7680;var bh=519,hd=512,ud=513,fd=514,Ou=515,dd=516,pd=517,md=518,gd=519,Sh=35044,Bu=35048;var _h="300 es",fi=2e3,Fo=2001,Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Na=Math.PI/180,Ql=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function Da(i,t,e){return(1-e)*i+e*t}function ur(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class i{constructor(t,e,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],E=s[1],S=s[4],b=s[7],B=s[2],T=s[5],C=s[8];return r[0]=o*x+a*E+l*B,r[3]=o*p+a*S+l*T,r[6]=o*m+a*b+l*C,r[1]=h*x+c*E+u*B,r[4]=h*p+c*S+u*T,r[7]=h*m+c*b+u*C,r[2]=f*x+d*E+g*B,r[5]=f*p+d*S+g*T,r[8]=f*m+d*b+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,f=a*l-c*r,d=h*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*h-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ka.makeScale(t,e)),this}rotate(t){return this.premultiply(ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ka=new le;function zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){let i=Oo("canvas");return i.style.display="block",i}var Eh={};function Ar(i){i in Eh||(Eh[i]=!0,console.warn(i))}function Ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function vd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Md(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ve={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_n?fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wh=[.64,.33,.3,.6,.15,.06],Th=[.2126,.7152,.0722],Rh=[.3127,.329],Ch=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[Ks]:{primaries:wh,whitePoint:Rh,transfer:fa,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:Th,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:wh,whitePoint:Rh,transfer:Ce,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:Th,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var ms,$l=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ms===void 0&&(ms=Oo("canvas")),ms.width=t.width,ms.height=t.height;let n=ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bd=0,Bo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fa(s[o].image)):r.push(Fa(s[o]))}else r=Fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sd=0,xn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=Yn,o=ts,a=Hn,l=mi,h=i.DEFAULT_ANISOTROPY,c=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ys(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Er:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Er:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Ru;xn.DEFAULT_ANISOTROPY=1;var ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,b=(d+1)/2,B=(m+1)/2,T=(c+f)/4,C=(u+x)/4,_=(g+p)/4;return S>b&&S>B?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=C/n):b>B?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=_/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=C/r,s=_/r),this.set(n,s,r,e),this}let E=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-c)*(f-c));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(u-x)/E,this.z=(f-c)/E,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends Ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Bo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends tc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zo=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||h!==d||c!==g){let p=1-a,m=l*f+h*d+c*g+u*x,E=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let B=Math.sqrt(S),T=Math.atan2(B,m*E);p=Math.sin(p*T)/B,a=Math.sin(a*T)/B}let b=a*E;if(l=l*p+f*b,h=h*p+d*b,c=c*p+g*b,u=u*p+x*b,p===1-a){let B=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=B,h*=B,c*=B,u*=B}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+c*u+l*d-h*f,t[e+1]=l*g+c*f+h*u-a*d,t[e+2]=h*g+c*d+a*f-l*u,t[e+3]=c*g-a*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*c*u+h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u-f*d*g;break;case"YXZ":this._x=f*c*u+h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u+f*d*g;break;case"ZXY":this._x=f*c*u-h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u-f*d*g;break;case"ZYX":this._x=f*c*u-h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u+f*d*g;break;case"YZX":this._x=f*c*u+h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u-f*d*g;break;case"XZY":this._x=f*c*u-h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oa.copy(this).projectOnVector(t),this.sub(Oa)}reflect(t){return this.sub(Oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new X,Ih=new yn,xi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),io.subVectors(this.max,fr),gs.subVectors(t.a,fr),xs.subVectors(t.b,fr),ys.subVectors(t.c,fr),wi.subVectors(xs,gs),Ti.subVectors(ys,xs),Wi.subVectors(gs,ys);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Wi.z,Wi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Wi.z,0,-Wi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Wi.y,Wi.x,0];return!Ba(e,gs,xs,ys,io)||(e=[1,0,0,0,1,0,0,0,1],!Ba(e,gs,xs,ys,io))?!1:(so.crossVectors(wi,Ti),e=[so.x,so.y,so.z],Ba(e,gs,xs,ys,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ri=[new X,new X,new X,new X,new X,new X,new X,new X],Fn=new X,no=new xi,gs=new X,xs=new X,ys=new X,wi=new X,Ti=new X,Wi=new X,fr=new X,io=new X,so=new X,qi=new X;function Ba(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),h=e.dot(qi),c=n.dot(qi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var _d=new xi,dr=new X,za=new X,Di=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_d.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(za)),this.expandByPoint(dr.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new X,Ha=new X,ro=new X,Ri=new X,Va=new X,oo=new X,Ga=new X,Ho=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ha.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Ha);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=Ri.dot(this.direction),l=-Ri.dot(ro),h=Ri.lengthSq(),c=Math.abs(1-o*o),u,f,d,g;if(c>0)if(u=o*l-a,f=o*a-l,g=r*c,u>=0)if(f>=-g)if(f<=g){let x=1/c;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+h}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+h;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ha).addScaledVector(ro,f),d}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){Va.subVectors(e,t),oo.subVectors(n,t),Ga.crossVectors(Va,oo);let o=this.direction.dot(Ga),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let l=a*this.direction.dot(oo.crossVectors(Ri,oo));if(l<0)return null;let h=a*this.direction.dot(Va.cross(Ri));if(h<0||l+h>o)return null;let c=-a*Ri.dot(Ga);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class i{constructor(t,e,n,s,r,o,a,l,h,c,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,u,f,d,g,x,p)}set(t,e,n,s,r,o,a,l,h,c,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*c,d=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+g*h,e[5]=f-x*h,e[9]=-a*l,e[2]=x-f*h,e[6]=g+d*h,e[10]=o*l}else if(t.order==="YXZ"){let f=l*c,d=l*u,g=h*c,x=h*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*c,d=l*u,g=h*c,x=h*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*c,e[9]=x-f*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*c,d=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=g*h-d,e[8]=f*h+x,e[1]=l*u,e[5]=x*h+f,e[9]=d*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+x,e[5]=o*c,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*c,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,wd)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ci.crossVectors(n,bn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ci.crossVectors(n,bn)),Ci.normalize(),ao.crossVectors(bn,Ci),s[0]=Ci.x,s[4]=ao.x,s[8]=bn.x,s[1]=Ci.y,s[5]=ao.y,s[9]=bn.y,s[2]=Ci.z,s[6]=ao.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],E=n[3],S=n[7],b=n[11],B=n[15],T=s[0],C=s[4],_=s[8],v=s[12],y=s[1],I=s[5],H=s[9],j=s[13],ot=s[2],et=s[6],z=s[10],it=s[14],J=s[3],yt=s[7],Y=s[11],ct=s[15];return r[0]=o*T+a*y+l*ot+h*J,r[4]=o*C+a*I+l*et+h*yt,r[8]=o*_+a*H+l*z+h*Y,r[12]=o*v+a*j+l*it+h*ct,r[1]=c*T+u*y+f*ot+d*J,r[5]=c*C+u*I+f*et+d*yt,r[9]=c*_+u*H+f*z+d*Y,r[13]=c*v+u*j+f*it+d*ct,r[2]=g*T+x*y+p*ot+m*J,r[6]=g*C+x*I+p*et+m*yt,r[10]=g*_+x*H+p*z+m*Y,r[14]=g*v+x*j+p*it+m*ct,r[3]=E*T+S*y+b*ot+B*J,r[7]=E*C+S*I+b*et+B*yt,r[11]=E*_+S*H+b*z+B*Y,r[15]=E*v+S*j+b*it+B*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*l*u-s*h*u-r*a*f+n*h*f+s*a*d-n*l*d)+x*(+e*l*d-e*h*f+r*o*f-s*o*d+s*h*c-r*l*c)+p*(+e*h*u-e*a*d-r*o*u+n*o*d+r*a*c-n*h*c)+m*(-s*a*c-e*l*u+e*a*f+s*o*u-n*o*f+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],E=u*p*h-x*f*h+x*l*d-a*p*d-u*l*m+a*f*m,S=g*f*h-c*p*h-g*l*d+o*p*d+c*l*m-o*f*m,b=c*x*h-g*u*h+g*a*d-o*x*d-c*a*m+o*u*m,B=g*u*l-c*x*l-g*a*f+o*x*f+c*a*p-o*u*p,T=e*E+n*S+s*b+r*B;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=E*C,t[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*C,t[2]=(a*p*r-x*l*r+x*s*h-n*p*h-a*s*m+n*l*m)*C,t[3]=(u*l*r-a*f*r-u*s*h+n*f*h+a*s*d-n*l*d)*C,t[4]=S*C,t[5]=(c*p*r-g*f*r+g*s*d-e*p*d-c*s*m+e*f*m)*C,t[6]=(g*l*r-o*p*r-g*s*h+e*p*h+o*s*m-e*l*m)*C,t[7]=(o*f*r-c*l*r+c*s*h-e*f*h-o*s*d+e*l*d)*C,t[8]=b*C,t[9]=(g*u*r-c*x*r-g*n*d+e*x*d+c*n*m-e*u*m)*C,t[10]=(o*x*r-g*a*r+g*n*h-e*x*h-o*n*m+e*a*m)*C,t[11]=(c*a*r-o*u*r-c*n*h+e*u*h+o*n*d-e*a*d)*C,t[12]=B*C,t[13]=(c*x*s-g*u*s+g*n*f-e*x*f-c*n*p+e*u*p)*C,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*p-e*a*p)*C,t[15]=(o*u*s-c*a*s+c*n*l-e*u*l-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,f=r*h,d=r*c,g=r*u,x=o*c,p=o*u,m=a*u,E=l*h,S=l*c,b=l*u,B=n.x,T=n.y,C=n.z;return s[0]=(1-(x+m))*B,s[1]=(d+b)*B,s[2]=(g-S)*B,s[3]=0,s[4]=(d-b)*T,s[5]=(1-(f+m))*T,s[6]=(p+E)*T,s[7]=0,s[8]=(g+S)*C,s[9]=(p-E)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let h=1/r,c=1/o,u=1/a;return On.elements[0]*=h,On.elements[1]*=h,On.elements[2]*=h,On.elements[4]*=c,On.elements[5]*=c,On.elements[6]*=c,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=fi){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===fi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fi){let l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(o-r),f=(e+t)*h,d=(n+s)*c,g,x;if(a===fi)g=(o+r)*u,x=-2*u;else if(a===Fo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new X,On=new be,Ed=new X(0,0,0),wd=new X(1,1,1),Ci=new X,ao=new X,bn=new X,Lh=new be,Uh=new yn,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-en(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Td=0,Nh=new X,vs=new yn,ai=new be,lo=new X,pr=new X,Rd=new X,Cd=new yn,Dh=new X(1,0,0),kh=new X(0,1,0),Fh=new X(0,0,1),Oh={type:"added"},Pd={type:"removed"},Ms={type:"childadded",child:null},Wa={type:"childremoved",child:null},ln=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new nn,n=new yn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new le}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Dh,t)}rotateY(t){return this.rotateOnAxis(kh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Nh.copy(t).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dh,t)}translateY(t){return this.translateOnAxis(kh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(pr,lo,this.up):ai.lookAt(lo,pr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ai),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pd),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new X(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new X,li=new X,qa=new X,ci=new X,bs=new X,Ss=new X,Bh=new X,Xa=new X,Ja=new X,Ka=new X,Ya=new ze,Za=new ze,ja=new ze,Qi=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),li.subVectors(n,e),qa.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(li),l=Bn.dot(qa),h=li.dot(li),c=li.dot(qa),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*l-a*c)*f,g=(o*c-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ya.setScalar(0),Za.setScalar(0),ja.setScalar(0),Ya.fromBufferAttribute(t,e),Za.fromBufferAttribute(t,n),ja.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ya,r.x),o.addScaledVector(Za,r.y),o.addScaledVector(ja,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),li.subVectors(t,e),Bn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Bn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,n),Ss.subVectors(r,n),Xa.subVectors(t,n);let l=bs.dot(Xa),h=Ss.dot(Xa);if(l<=0&&h<=0)return e.copy(n);Ja.subVectors(t,s);let c=bs.dot(Ja),u=Ss.dot(Ja);if(c>=0&&u<=c)return e.copy(s);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(bs,o);Ka.subVectors(t,r);let d=bs.dot(Ka),g=Ss.dot(Ka);if(g>=0&&d<=g)return e.copy(r);let x=d*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Ss,a);let p=c*g-d*u;if(p<=0&&u-c>=0&&d-g>=0)return Bh.subVectors(r,s),a=(u-c)/(u-c+(d-g)),e.copy(s).addScaledVector(Bh,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(bs,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},co={h:0,s:0,l:0};function Qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=xd(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qa(o,r,t+1/3),this.g=Qa(o,r,t),this.b=Qa(o,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ve.fromWorkingColorSpace(on.copy(this),t),Math.round(en(on.r*255,0,255))*65536+Math.round(en(on.g*255,0,255))*256+Math.round(en(on.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=an){ve.fromWorkingColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(co);let n=Da(Pi.h,co.h,e),s=Da(Pi.s,co.s,e),r=Da(Pi.l,co.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new $t;$t.NAMES=Hu;var Id=0,yi=class extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Ys(),this.name="",this.blending=Is,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=pl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==pl&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pn=class extends yi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new X,ho=new It,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ur(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sh&&(t.usage=this.usage),t}};var Go=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ld=0,Cn=new be,$a=new ln,_s=new X,Sn=new xi,mr=new xi,Qe=new X,ue=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?Wo:Go)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Sn.min,mr.min),Sn.expandByPoint(Qe),Qe.addVectors(Sn.max,mr.max),Sn.expandByPoint(Qe)):(Sn.expandByPoint(mr.min),Sn.expandByPoint(mr.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Qe.fromBufferAttribute(a,h),l&&(_s.fromBufferAttribute(t,h),Qe.add(_s)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let _=0;_<n.count;_++)a[_]=new X,l[_]=new X;let h=new X,c=new X,u=new X,f=new It,d=new It,g=new It,x=new X,p=new X;function m(_,v,y){h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,_),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),c.sub(h),u.sub(h),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),p.copy(u).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(I),a[_].add(x),a[v].add(x),a[y].add(x),l[_].add(p),l[v].add(p),l[y].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let _=0,v=E.length;_<v;++_){let y=E[_],I=y.start,H=y.count;for(let j=I,ot=I+H;j<ot;j+=3)m(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let S=new X,b=new X,B=new X,T=new X;function C(_){B.fromBufferAttribute(s,_),T.copy(B);let v=a[_];S.copy(v),S.sub(B.multiplyScalar(B.dot(v))).normalize(),b.crossVectors(T,v);let I=b.dot(l[_])<0?-1:1;o.setXYZW(_,S.x,S.y,S.z,I)}for(let _=0,v=E.length;_<v;++_){let y=E[_],I=y.start,H=y.count;for(let j=I,ot=I+H;j<ot;j+=3)C(t.getX(j+0)),C(t.getX(j+1)),C(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,h=new X,c=new X,u=new X;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,p),a.add(c),l.add(c),h.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,f=new h.constructor(l.length*c),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*c;for(let m=0;m<c;m++)f[g++]=h[d++]}return new Be(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zh=new be,Xi=new Ho,uo=new Di,Hh=new X,fo=new X,po=new X,mo=new X,tl=new X,go=new X,Vh=new X,xo=new X,Qt=class extends ln{constructor(t=new ue,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(tl.fromBufferAttribute(u,t),o?go.addScaledVector(tl,c):go.addScaledVector(tl.sub(e),c))}e.add(go)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(uo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(uo,Hh)===null||Xi.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],E=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=E,B=S;b<B;b+=3){let T=a.getX(b),C=a.getX(b+1),_=a.getX(b+2);s=yo(this,m,t,n,h,c,u,T,C,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let E=a.getX(p),S=a.getX(p+1),b=a.getX(p+2);s=yo(this,o,t,n,h,c,u,E,S,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],E=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=E,B=S;b<B;b+=3){let T=b,C=b+1,_=b+2;s=yo(this,m,t,n,h,c,u,T,C,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let E=p,S=p+1,b=p+2;s=yo(this,o,t,n,h,c,u,E,S,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ud(i,t,e,n,s,r,o,a){let l;if(t.side===$e?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===jn,a),l===null)return null;xo.copy(a),xo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(xo);return h<e.near||h>e.far?null:{distance:h,point:xo.clone(),object:i}}function yo(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,fo),i.getVertexPosition(l,po),i.getVertexPosition(h,mo);let c=Ud(i,t,e,n,fo,po,mo,Vh);if(c){let u=new X;Qi.getBarycoord(Vh,fo,po,mo,u),s&&(c.uv=Qi.getInterpolatedAttribute(s,a,l,h,u,new It)),r&&(c.uv1=Qi.getInterpolatedAttribute(r,a,l,h,u,new It)),o&&(c.normal=Qi.getInterpolatedAttribute(o,a,l,h,u,new X),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:l,c:h,normal:new X,materialIndex:0};Qi.getNormal(fo,po,mo,f.normal),c.face=f,c.barycoord=u}return c}var qe=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(u,2));function g(x,p,m,E,S,b,B,T,C,_,v){let y=b/C,I=B/_,H=b/2,j=B/2,ot=T/2,et=C+1,z=_+1,it=0,J=0,yt=new X;for(let Y=0;Y<z;Y++){let ct=Y*I-j;for(let q=0;q<et;q++){let st=q*y-H;yt[x]=st*E,yt[p]=ct*S,yt[m]=ot,h.push(yt.x,yt.y,yt.z),yt[x]=0,yt[p]=0,yt[m]=T>0?1:-1,c.push(yt.x,yt.y,yt.z),u.push(q/C),u.push(1-Y/_),it+=1}}for(let Y=0;Y<_;Y++)for(let ct=0;ct<C;ct++){let q=f+ct+et*Y,st=f+ct+et*(Y+1),N=f+(ct+1)+et*(Y+1),D=f+(ct+1)+et*Y;l.push(q,st,D),l.push(st,N,D),J+=6}a.addGroup(d,J,v),d+=J,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let s in n)t[s]=n[s]}return t}function Nd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Dd={clone:zs,merge:fn},kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends yi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qo=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new X,Gh=new It,Wh=new It,dn=class extends qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Wh),e.subVectors(Wh,Gh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Na*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Es=-90,ws=1,nc=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Es,ws,t,e);s.layers=this.layers,this.add(s);let r=new dn(Es,ws,t,e);r.layers=this.layers,this.add(r);let o=new dn(Es,ws,t,e);o.layers=this.layers,this.add(o);let a=new dn(Es,ws,t,e);a.layers=this.layers,this.add(a);let l=new dn(Es,ws,t,e);l.layers=this.layers,this.add(l);let h=new dn(Es,ws,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends xn{constructor(t,e,n,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:ks,super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ic=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Li});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=Yn),new nc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},el=new X,Od=new X,Bd=new le,ui=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=el.subVectors(n,e).cross(Od.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(el),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bd.getNormalMatrix(t),s=this.coplanarPoint(el).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Di,Ao=new X,Tr=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],E=s[13],S=s[14],b=s[15];if(n[0].setComponents(l-r,f-h,p-d,b-m).normalize(),n[1].setComponents(l+r,f+h,p+d,b+m).normalize(),n[2].setComponents(l+o,f+c,p+g,b+E).normalize(),n[3].setComponents(l-o,f-c,p-g,b-E).normalize(),n[4].setComponents(l-a,f-u,p-x,b-S).normalize(),e===fi)n[5].setComponents(l+a,f+u,p+x,b+S).normalize();else if(e===Fo)n[5].setComponents(a,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zd(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,c),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,c);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Ne=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,u=t/a,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<c;m++){let E=m*f-o;for(let S=0;S<h;S++){let b=S*u-r;g.push(b,-E,0),x.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let S=E+h*m,b=E+h*(m+1),B=E+1+h*(m+1),T=E+1+h*m;d.push(S,b,T),d.push(b,B,T)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ap=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,$m=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,o0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,d0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Hd,alphahash_pars_fragment:Vd,alphamap_fragment:Gd,alphamap_pars_fragment:Wd,alphatest_fragment:qd,alphatest_pars_fragment:Xd,aomap_fragment:Jd,aomap_pars_fragment:Kd,batching_pars_vertex:Yd,batching_vertex:Zd,begin_vertex:jd,beginnormal_vertex:Qd,bsdfs:$d,iridescence_fragment:tp,bumpmap_pars_fragment:ep,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:op,color_pars_fragment:ap,color_pars_vertex:lp,color_vertex:cp,common:hp,cube_uv_reflection_fragment:up,defaultnormal_vertex:fp,displacementmap_pars_vertex:dp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:yp,envmap_fragment:Ap,envmap_common_pars_fragment:vp,envmap_pars_fragment:Mp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Up,envmap_vertex:Sp,fog_vertex:_p,fog_pars_vertex:Ep,fog_fragment:wp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Lp,lights_toon_fragment:Np,lights_toon_pars_fragment:Dp,lights_phong_fragment:kp,lights_phong_pars_fragment:Fp,lights_physical_fragment:Op,lights_physical_pars_fragment:Bp,lights_fragment_begin:zp,lights_fragment_maps:Hp,lights_fragment_end:Vp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Xp,map_fragment:Jp,map_pars_fragment:Kp,map_particle_fragment:Yp,map_particle_pars_fragment:Zp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:$p,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:om,normal_pars_vertex:am,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:fm,iridescence_pars_fragment:dm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:xm,dithering_fragment:ym,dithering_pars_fragment:Am,roughnessmap_fragment:vm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:Sm,shadowmap_vertex:_m,shadowmask_pars_fragment:Em,skinbase_vertex:wm,skinning_pars_vertex:Tm,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Pm,specularmap_pars_fragment:Im,tonemapping_fragment:Lm,tonemapping_pars_fragment:Um,transmission_fragment:Nm,transmission_pars_fragment:Dm,uv_pars_fragment:km,uv_pars_vertex:Fm,uv_vertex:Om,worldpos_vertex:Bm,background_vert:zm,background_frag:Hm,backgroundCube_vert:Vm,backgroundCube_frag:Gm,cube_vert:Wm,cube_frag:qm,depth_vert:Xm,depth_frag:Jm,distanceRGBA_vert:Km,distanceRGBA_frag:Ym,equirect_vert:Zm,equirect_frag:jm,linedashed_vert:Qm,linedashed_frag:$m,meshbasic_vert:t0,meshbasic_frag:e0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:o0,meshnormal_frag:a0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:f0,meshtoon_frag:d0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:x0,sprite_vert:y0,sprite_frag:A0},Ot={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Kn={basic:{uniforms:fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new $t(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:fn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:fn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new $t(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:fn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:fn([Ot.points,Ot.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:fn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:fn([Ot.common,Ot.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:fn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:fn([Ot.sprite,Ot.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:fn([Ot.common,Ot.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:fn([Ot.lights,Ot.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Kn.physical={uniforms:fn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var vo={r:0,b:0,g:0},Ki=new nn,v0=new be;function M0(i,t,e,n,s,r,o){let a=new $t(0),l=r===!0?0:1,h,c,u=null,f=0,d=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?e:t).get(S)),S}function x(E){let S=!1,b=g(E);b===null?m(a,l):b&&b.isColor&&(m(b,1),S=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(E,S){let b=g(S);b&&(b.isCubeTexture||b.mapping===ua)?(c===void 0&&(c=new Qt(new qe(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:zs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(B,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ki.copy(S.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(Ki)),c.material.toneMapped=ve.getTransfer(b.colorSpace)!==Ce,(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new Qt(new Ne(2,2),new An({name:"BackgroundMaterial",uniforms:zs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=ve.getTransfer(b.colorSpace)!==Ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function m(E,S){E.getRGB(vo,Vu(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,m(a,l)},render:x,addToRenderList:p}}function b0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,I,H,j,ot){let et=!1,z=u(j,H,I);r!==z&&(r=z,h(r.object)),et=d(y,j,H,ot),et&&g(y,j,H,ot),ot!==null&&t.update(ot,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,b(y,I,H,j),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function l(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function u(y,I,H){let j=H.wireframe===!0,ot=n[y.id];ot===void 0&&(ot={},n[y.id]=ot);let et=ot[I.id];et===void 0&&(et={},ot[I.id]=et);let z=et[j];return z===void 0&&(z=f(l()),et[j]=z),z}function f(y){let I=[],H=[],j=[];for(let ot=0;ot<e;ot++)I[ot]=0,H[ot]=0,j[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:j,object:y,attributes:{},index:null}}function d(y,I,H,j){let ot=r.attributes,et=I.attributes,z=0,it=H.getAttributes();for(let J in it)if(it[J].location>=0){let Y=ot[J],ct=et[J];if(ct===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),Y===void 0||Y.attribute!==ct||ct&&Y.data!==ct.data)return!0;z++}return r.attributesNum!==z||r.index!==j}function g(y,I,H,j){let ot={},et=I.attributes,z=0,it=H.getAttributes();for(let J in it)if(it[J].location>=0){let Y=et[J];Y===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor));let ct={};ct.attribute=Y,Y&&Y.data&&(ct.data=Y.data),ot[J]=ct,z++}r.attributes=ot,r.attributesNum=z,r.index=j}function x(){let y=r.newAttributes;for(let I=0,H=y.length;I<H;I++)y[I]=0}function p(y){m(y,0)}function m(y,I){let H=r.newAttributes,j=r.enabledAttributes,ot=r.attributeDivisors;H[y]=1,j[y]===0&&(i.enableVertexAttribArray(y),j[y]=1),ot[y]!==I&&(i.vertexAttribDivisor(y,I),ot[y]=I)}function E(){let y=r.newAttributes,I=r.enabledAttributes;for(let H=0,j=I.length;H<j;H++)I[H]!==y[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function S(y,I,H,j,ot,et,z){z===!0?i.vertexAttribIPointer(y,I,H,ot,et):i.vertexAttribPointer(y,I,H,j,ot,et)}function b(y,I,H,j){x();let ot=j.attributes,et=H.getAttributes(),z=I.defaultAttributeValues;for(let it in et){let J=et[it];if(J.location>=0){let yt=ot[it];if(yt===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),yt!==void 0){let Y=yt.normalized,ct=yt.itemSize,q=t.get(yt);if(q===void 0)continue;let st=q.buffer,N=q.type,D=q.bytesPerElement,tt=N===i.INT||N===i.UNSIGNED_INT||yt.gpuType===Bc;if(yt.isInterleavedBufferAttribute){let $=yt.data,gt=$.stride,dt=yt.offset;if($.isInstancedInterleavedBuffer){for(let Et=0;Et<J.locationSize;Et++)m(J.location+Et,$.meshPerAttribute);y.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Et=0;Et<J.locationSize;Et++)p(J.location+Et);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Et=0;Et<J.locationSize;Et++)S(J.location+Et,ct/J.locationSize,N,Y,gt*D,(dt+ct/J.locationSize*Et)*D,tt)}else{if(yt.isInstancedBufferAttribute){for(let $=0;$<J.locationSize;$++)m(J.location+$,yt.meshPerAttribute);y.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let $=0;$<J.locationSize;$++)p(J.location+$);i.bindBuffer(i.ARRAY_BUFFER,st);for(let $=0;$<J.locationSize;$++)S(J.location+$,ct/J.locationSize,N,Y,ct*D,ct/J.locationSize*$*D,tt)}}else if(z!==void 0){let Y=z[it];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(J.location,Y);break;case 3:i.vertexAttrib3fv(J.location,Y);break;case 4:i.vertexAttrib4fv(J.location,Y);break;default:i.vertexAttrib1fv(J.location,Y)}}}}E()}function B(){_();for(let y in n){let I=n[y];for(let H in I){let j=I[H];for(let ot in j)c(j[ot].object),delete j[ot];delete I[H]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let H in I){let j=I[H];for(let ot in j)c(j[ot].object),delete j[ot];delete I[H]}delete n[y.id]}function C(y){for(let I in n){let H=n[I];if(H[y.id]===void 0)continue;let j=H[y.id];for(let ot in j)c(j[ot].object),delete j[ot];delete H[y.id]}}function _(){v(),o=!0,r!==s&&(r=s,h(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:v,dispose:B,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:E}}function S0(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];e.update(d,n,1)}function l(h,c,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)o(h[g],c[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,c,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let _=C===Nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==mi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Zn&&!_)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:B,maxSamples:T}}function E0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ui,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?c(null):h();else{let E=r?0:n,S=E*4,b=m.clippingState||null;l.value=b,b=c(g,f,S,d);for(let B=0;B!==S;++B)b[B]=e[B];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,b=d;S!==x;++S,b+=4)o.copy(u[S]).applyMatrix4(E,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function w0(i){let t=new WeakMap;function e(o,a){return a===bl?o.mapping=ks:a===Sl&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bl||a===Sl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new ic(l.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Jo=class extends qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cs=4,qh=[.125,.215,.35,.446,.526,.582],$i=20,nl=new Jo,Xh=new $t,il=null,sl=0,rl=0,ol=!1,Zi=(1+Math.sqrt(5))/2,Ts=1/Zi,Jh=[new X(-Zi,Ts,0),new X(Zi,Ts,0),new X(-Ts,0,Zi),new X(Ts,0,Zi),new X(0,Zi,-Ts),new X(0,Zi,Ts),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Hs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(il,sl,rl),this._renderer.xr.enabled=ol,t.scissorTest=!1,Mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Nr,format:Hn,colorSpace:Ks,depthBuffer:!1},s=Kh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T0(r)),this._blurMaterial=R0(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,nl)}_sceneToCubeUV(t,e,n,s){let a=new dn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(Xh),c.toneMapping=Ui,c.autoClear=!1;let d=new Pn({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new Qt(new qe,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(Xh),x=!0);for(let m=0;m<6;m++){let E=m%3;E===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):E===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let S=this._cubeSize;Mo(s,E*S,m>2?S:0,S,S),c.setRenderTarget(s),x&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ks||t.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Mo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,nl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jh[(s-r-1)%Jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Qt(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*$i-1),x=r/g,p=isFinite(r)?1+Math.floor(c*x):$i;p>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${$i}`);let m=[],E=0;for(let C=0;C<$i;++C){let _=C/x,v=Math.exp(-_*_/2);m.push(v),C===0?E+=v:C<p&&(E+=2*v)}for(let C=0;C<m.length;C++)m[C]=m[C]/E;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let b=this._sizeLods[s],B=3*b*(s>S-Cs?s-S+Cs:0),T=4*(this._cubeSize-b);Mo(e,B,T,3*b,2*b),l.setRenderTarget(e),l.render(u,nl)}};function T0(i){let t=[],e=[],n=[],s=i,r=i-Cs+1+qh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Cs?l=qh[o-i+Cs-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,g=6,x=3,p=2,m=1,E=new Float32Array(x*g*d),S=new Float32Array(p*g*d),b=new Float32Array(m*g*d);for(let T=0;T<d;T++){let C=T%3*2/3-1,_=T>2?0:-1,v=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];E.set(v,x*g*T),S.set(f,p*g*T);let y=[T,T,T,T,T,T];b.set(y,m*g*T)}let B=new ue;B.setAttribute("position",new Be(E,x)),B.setAttribute("uv",new Be(S,p)),B.setAttribute("faceIndex",new Be(b,m)),t.push(B),s>Cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kh(i,t,e){let n=new gi(i,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function R0(i,t,e){let n=new Float32Array($i),s=new X(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Yh(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Zh(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Jc(){return`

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
	`}function C0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===bl||l===Sl,c=l===ks||l===Fs;if(h||c){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hs(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return h&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new Hs(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function P0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],i.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let E=d.array;x=d.version;for(let S=0,b=E.length;S<b;S+=3){let B=E[S+0],T=E[S+1],C=E[S+2];f.push(B,T,T,C,C,B)}}else if(g!==void 0){let E=g.array;x=g.version;for(let S=0,b=E.length/3-1;S<b;S+=3){let B=S+0,T=S+1,C=S+2;f.push(B,T,T,C,C,B)}}else return;let p=new(zu(f)?Wo:Go)(f,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function c(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function L0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function h(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function c(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)h(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let m=0;for(let E=0;E<g;E++)m+=d[E]*x[E];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function U0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function N0(i,t,e){let n=new WeakMap,s=new ze;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let b=a.attributes.position.count*S,B=1;b>t.maxTextureSize&&(B=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*B*4*u),C=new zo(T,b,B,u);C.type=Zn,C.needsUpdate=!0;let _=S*4;for(let y=0;y<u;y++){let I=p[y],H=m[y],j=E[y],ot=b*B*4*y;for(let et=0;et<I.count;et++){let z=et*_;d===!0&&(s.fromBufferAttribute(I,et),T[ot+z+0]=s.x,T[ot+z+1]=s.y,T[ot+z+2]=s.z,T[ot+z+3]=0),g===!0&&(s.fromBufferAttribute(H,et),T[ot+z+4]=s.x,T[ot+z+5]=s.y,T[ot+z+6]=s.z,T[ot+z+7]=0),x===!0&&(s.fromBufferAttribute(j,et),T[ot+z+8]=s.x,T[ot+z+9]=s.y,T[ot+z+10]=s.z,T[ot+z+11]=j.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new It(b,B)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function D0(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Ko=class extends xn{constructor(t,e,n,s,r,o,a,l,h,c=Ls){if(c!==Ls&&c!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Ls&&(n=es),n===void 0&&c===Bs&&(n=Os),super(null,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wu=new xn,jh=new Ko(1,1),qu=new zo,Xu=new ec,Ju=new Xo,Qh=[],$h=[],tu=new Float32Array(16),eu=new Float32Array(9),nu=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qh[s];if(r===void 0&&(r=new Float32Array(s),Qh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function da(i,t){let e=$h[t];e===void 0&&(e=new Int32Array(t),$h[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Ke(e,n))return;nu.set(n),i.uniformMatrix2fv(this.addr,!1,nu),Ye(e,n)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Ke(e,n))return;eu.set(n),i.uniformMatrix3fv(this.addr,!1,eu),Ye(e,n)}}function V0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Ke(e,n))return;tu.set(n),i.uniformMatrix4fv(this.addr,!1,tu),Ye(e,n)}}function G0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function J0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jh.compareFunction=Ou,r=jh):r=Wu,e.setTexture2D(t||r,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xu,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ju,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function eg(i){switch(i){case 5126:return k0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return H0;case 35676:return V0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return q0;case 35669:case 35673:return X0;case 5125:return J0;case 36294:return K0;case 36295:return Y0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return tg}}function ng(i,t){i.uniform1fv(this.addr,t)}function ig(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function sg(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function rg(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ag(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lg(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cg(i,t){i.uniform1iv(this.addr,t)}function hg(i,t){i.uniform2iv(this.addr,t)}function ug(i,t){i.uniform3iv(this.addr,t)}function fg(i,t){i.uniform4iv(this.addr,t)}function dg(i,t){i.uniform1uiv(this.addr,t)}function pg(i,t){i.uniform2uiv(this.addr,t)}function mg(i,t){i.uniform3uiv(this.addr,t)}function gg(i,t){i.uniform4uiv(this.addr,t)}function xg(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wu,r[o])}function yg(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xu,r[o])}function Ag(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ju,r[o])}function vg(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qu,r[o])}function Mg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return fg;case 5125:return dg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return vg}}var sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}},rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mg(e.type)}},oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},al=/(\w+)(\])?(\[|\.)?/g;function iu(i,t){i.seq.push(t),i.map[t.id]=t}function bg(i,t,e){let n=i.name,s=n.length;for(al.lastIndex=0;;){let r=al.exec(n),o=al.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){iu(e,h===void 0?new sc(a,i,t):new rc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new oc(a),iu(e,u)),e=u}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);bg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function su(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sg=37297,_g=0;function Eg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ru=new le;function wg(i){ve._getMatrix(ru,ve.workingColorSpace,i);let t=`mat3( ${ru.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ou(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Eg(i.getShaderSource(t),o)}else return s}function Tg(i,t){let e=wg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rg(i,t){let e;switch(t){case td:e="Linear";break;case ed:e="Reinhard";break;case nd:e="Cineon";break;case Oc:e="ACESFilmic";break;case sd:e="AgX";break;case rd:e="Neutral";break;case id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bo=new X;function Cg(){ve.getLuminanceCoefficients(bo);let i=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vr(i){return i!==""}function au(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(i){return i.replace(Ug,Dg)}var Ng=new Map;function Dg(i,t){let e=ce[t];if(e===void 0){let n=Ng.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}var kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cu(i){return i.replace(kg,Fg)}function Fg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Og(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function Bg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Fs:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fs:t="ENVMAP_MODE_REFRACTION";break}return t}function Hg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qf:t="ENVMAP_BLENDING_MIX";break;case $f:t="ENVMAP_BLENDING_ADD";break}return t}function Vg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Gg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Og(e),h=Bg(e),c=zg(e),u=Hg(e),f=Vg(e),d=Pg(e),g=Ig(r),x=s.createProgram(),p,m,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vr).join(`
`),m.length>0&&(m+=`
`)):(p=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),m=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Tg("linearToOutputTexel",e.outputColorSpace),Cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),o=ac(o),o=au(o,e),o=lu(o,e),a=ac(a),a=au(a,e),a=lu(a,e),o=cu(o),a=cu(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=E+p+o,b=E+m+a,B=su(s,s.VERTEX_SHADER,S),T=su(s,s.FRAGMENT_SHADER,b);s.attachShader(x,B),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),j=s.getShaderInfoLog(B).trim(),ot=s.getShaderInfoLog(T).trim(),et=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,B,T);else{let it=ou(s,B,"vertex"),J=ou(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+it+`
`+J)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(j===""||ot==="")&&(z=!1);z&&(I.diagnostics={runnable:et,programLog:H,vertexShader:{log:j,prefix:p},fragmentShader:{log:ot,prefix:m}})}s.deleteShader(B),s.deleteShader(T),_=new Ns(s,x),v=Lg(s,x)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Sg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_g++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=B,this.fragmentShader=T,this}var Wg=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cc(t),e.set(t,n)),n}},cc=class{constructor(t){this.id=Wg++,this.code=t,this.usedTimes=0}};function qg(i,t,e,n,s,r,o){let a=new Vo,l=new lc,h=new Set,c=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return h.add(v),v===0?"uv":`uv${v}`}function p(v,y,I,H,j){let ot=H.fog,et=j.geometry,z=v.isMeshStandardMaterial?H.environment:null,it=(v.isMeshStandardMaterial?e:t).get(v.envMap||z),J=it&&it.mapping===ua?it.image.height:null,yt=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let Y=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ct=Y!==void 0?Y.length:0,q=0;et.morphAttributes.position!==void 0&&(q=1),et.morphAttributes.normal!==void 0&&(q=2),et.morphAttributes.color!==void 0&&(q=3);let st,N,D,tt;if(yt){let Se=Kn[yt];st=Se.vertexShader,N=Se.fragmentShader}else st=v.vertexShader,N=v.fragmentShader,l.update(v),D=l.getVertexShaderID(v),tt=l.getFragmentShaderID(v);let $=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),dt=j.isInstancedMesh===!0,Et=j.isBatchedMesh===!0,Mt=!!v.map,R=!!v.matcap,K=!!it,A=!!v.aoMap,O=!!v.lightMap,U=!!v.bumpMap,F=!!v.normalMap,L=!!v.displacementMap,V=!!v.emissiveMap,Q=!!v.metalnessMap,w=!!v.roughnessMap,M=v.anisotropy>0,k=v.clearcoat>0,nt=v.dispersion>0,lt=v.iridescence>0,at=v.sheen>0,bt=v.transmission>0,pt=M&&!!v.anisotropyMap,xt=k&&!!v.clearcoatMap,Tt=k&&!!v.clearcoatNormalMap,_t=k&&!!v.clearcoatRoughnessMap,Ct=lt&&!!v.iridescenceMap,Nt=lt&&!!v.iridescenceThicknessMap,Wt=at&&!!v.sheenColorMap,Lt=at&&!!v.sheenRoughnessMap,ee=!!v.specularMap,Zt=!!v.specularColorMap,ge=!!v.specularIntensityMap,W=bt&&!!v.transmissionMap,Dt=bt&&!!v.thicknessMap,St=!!v.gradientMap,Rt=!!v.alphaMap,zt=v.alphaTest>0,Bt=!!v.alphaHash,wt=!!v.extensions,Ft=Ui;v.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let ie={shaderID:yt,shaderType:v.type,shaderName:v.name,vertexShader:st,fragmentShader:N,defines:v.defines,customVertexShaderID:D,customFragmentShaderID:tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Et,batchingColor:Et&&j._colorsTexture!==null,instancing:dt,instancingColor:dt&&j.instanceColor!==null,instancingMorph:dt&&j.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ks,alphaToCoverage:!!v.alphaToCoverage,map:Mt,matcap:R,envMap:K,envMapMode:K&&it.mapping,envMapCubeUVHeight:J,aoMap:A,lightMap:O,bumpMap:U,normalMap:F,displacementMap:f&&L,emissiveMap:V,normalMapObjectSpace:F&&v.normalMapType===cd,normalMapTangentSpace:F&&v.normalMapType===Xc,metalnessMap:Q,roughnessMap:w,anisotropy:M,anisotropyMap:pt,clearcoat:k,clearcoatMap:xt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:_t,dispersion:nt,iridescence:lt,iridescenceMap:Ct,iridescenceThicknessMap:Nt,sheen:at,sheenColorMap:Wt,sheenRoughnessMap:Lt,specularMap:ee,specularColorMap:Zt,specularIntensityMap:ge,transmission:bt,transmissionMap:W,thicknessMap:Dt,gradientMap:St,opaque:v.transparent===!1&&v.blending===Is&&v.alphaToCoverage===!1,alphaMap:Rt,alphaTest:zt,alphaHash:Bt,combine:v.combine,mapUv:Mt&&x(v.map.channel),aoMapUv:A&&x(v.aoMap.channel),lightMapUv:O&&x(v.lightMap.channel),bumpMapUv:U&&x(v.bumpMap.channel),normalMapUv:F&&x(v.normalMap.channel),displacementMapUv:L&&x(v.displacementMap.channel),emissiveMapUv:V&&x(v.emissiveMap.channel),metalnessMapUv:Q&&x(v.metalnessMap.channel),roughnessMapUv:w&&x(v.roughnessMap.channel),anisotropyMapUv:pt&&x(v.anisotropyMap.channel),clearcoatMapUv:xt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(v.sheenRoughnessMap.channel),specularMapUv:ee&&x(v.specularMap.channel),specularColorMapUv:Zt&&x(v.specularColorMap.channel),specularIntensityMapUv:ge&&x(v.specularIntensityMap.channel),transmissionMapUv:W&&x(v.transmissionMap.channel),thicknessMapUv:Dt&&x(v.thicknessMap.channel),alphaMapUv:Rt&&x(v.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(F||M),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!et.attributes.uv&&(Mt||Rt),fog:!!ot,useFog:v.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:gt,skinning:j.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:q,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Mt&&v.map.isVideoTexture===!0&&ve.getTransfer(v.map.colorSpace)===Ce,decodeVideoTextureEmissive:V&&v.emissiveMap.isVideoTexture===!0&&ve.getTransfer(v.emissiveMap.colorSpace)===Ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Te,flipSided:v.side===$e,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:wt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&v.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ie.vertexUv1s=h.has(1),ie.vertexUv2s=h.has(2),ie.vertexUv3s=h.has(3),h.clear(),ie}function m(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)y.push(I),y.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(E(y,v),S(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function E(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function S(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){let y=g[v.type],I;if(y){let H=Kn[y];I=Dd.clone(H.uniforms)}else I=v.uniforms;return I}function B(v,y){let I;for(let H=0,j=c.length;H<j;H++){let ot=c[H];if(ot.cacheKey===y){I=ot,++I.usedTimes;break}}return I===void 0&&(I=new Gg(i,y,v,r),c.push(I)),I}function T(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),v.destroy()}}function C(v){l.remove(v)}function _(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:B,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:_}}function Xg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,f){e.length>1&&e.sort(u||Jg),n.length>1&&n.sort(f||uu),s.length>1&&s.sort(f||uu)}function c(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function Kg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new fu,i.set(n,[o])):s>=r.length?(o=new fu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new $t};break;case"SpotLight":e={position:new X,direction:new X,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jg=0;function Qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $g(i){let t=new Yg,e=Zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new X);let s=new X,r=new be,o=new be;function a(h){let c=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,E=0,S=0,b=0,B=0,T=0,C=0;h.sort(Qg);for(let v=0,y=h.length;v<y;v++){let I=h[v],H=I.color,j=I.intensity,ot=I.distance,et=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=H.r*j,u+=H.g*j,f+=H.b*j;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],j);C++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,J=e.get(I);J.shadowIntensity=it.intensity,J.shadowBias=it.bias,J.shadowNormalBias=it.normalBias,J.shadowRadius=it.radius,J.shadowMapSize=it.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=et,n.directionalShadowMatrix[d]=I.shadow.matrix,E++}n.directional[d]=z,d++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(H).multiplyScalar(j),z.distance=ot,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[x]=z;let it=I.shadow;if(I.map&&(n.spotLightMap[B]=I.map,B++,it.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=it.matrix,I.castShadow){let J=e.get(I);J.shadowIntensity=it.intensity,J.shadowBias=it.bias,J.shadowNormalBias=it.normalBias,J.shadowRadius=it.radius,J.shadowMapSize=it.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=et,b++}x++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(H).multiplyScalar(j),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=z,p++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let it=I.shadow,J=e.get(I);J.shadowIntensity=it.intensity,J.shadowBias=it.bias,J.shadowNormalBias=it.normalBias,J.shadowRadius=it.radius,J.shadowMapSize=it.mapSize,J.shadowCameraNear=it.camera.near,J.shadowCameraFar=it.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=z,g++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(j),z.groundColor.copy(I.groundColor).multiplyScalar(j),n.hemi[m]=z,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let _=n.hash;(_.directionalLength!==d||_.pointLength!==g||_.spotLength!==x||_.rectAreaLength!==p||_.hemiLength!==m||_.numDirectionalShadows!==E||_.numPointShadows!==S||_.numSpotShadows!==b||_.numSpotMaps!==B||_.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+B-T,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,_.directionalLength=d,_.pointLength=g,_.spotLength=x,_.rectAreaLength=p,_.hemiLength=m,_.numDirectionalShadows=E,_.numPointShadows=S,_.numSpotShadows=b,_.numSpotMaps=B,_.numLightProbes=C,n.version=jg++)}function l(h,c){let u=0,f=0,d=0,g=0,x=0,p=c.matrixWorldInverse;for(let m=0,E=h.length;m<E;m++){let S=h[m];if(S.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(S.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(S.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function du(i){let t=new $g(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function tx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new du(i),t.set(s,[a])):r>=o.length?(a=new du(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hc=class extends yi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`;function ix(i,t,e){let n=new Tr,s=new It,r=new It,o=new ze,a=new hc({depthPacking:ld}),l=new uc,h={},c=e.maxTextureSize,u={[jn]:$e,[$e]:jn,[Te]:Te},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:ex,fragmentShader:nx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ue;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let m=this.type;this.render=function(T,C,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Li),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let j=m!==hi&&this.type===hi,ot=m===hi&&this.type!==hi;for(let et=0,z=T.length;et<z;et++){let it=T[et],J=it.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let yt=J.getFrameExtents();if(s.multiply(yt),r.copy(J.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/yt.x),s.x=r.x*yt.x,J.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/yt.y),s.y=r.y*yt.y,J.mapSize.y=r.y)),J.map===null||j===!0||ot===!0){let ct=this.type!==hi?{minFilter:En,magFilter:En}:{};J.map!==null&&J.map.dispose(),J.map=new gi(s.x,s.y,ct),J.map.texture.name=it.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let Y=J.getViewportCount();for(let ct=0;ct<Y;ct++){let q=J.getViewport(ct);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),H.viewport(o),J.updateMatrices(it,ct),n=J.getFrustum(),b(C,_,J.camera,it,this.type)}J.isPointLightShadow!==!0&&this.type===hi&&E(J,_),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(v,y,I)};function E(T,C){let _=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new gi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,_,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,_,d,x,null)}function S(T,C,_,v){let y=null,I=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)y=I;else if(y=_.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let H=y.uuid,j=C.uuid,ot=h[H];ot===void 0&&(ot={},h[H]=ot);let et=ot[j];et===void 0&&(et=y.clone(),ot[j]=et,C.addEventListener("dispose",B)),y=et}if(y.visible=C.visible,y.wireframe=C.wireframe,v===hi?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,_.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=i.properties.get(y);H.light=_}return y}function b(T,C,_,v,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===hi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let j=t.update(T),ot=T.material;if(Array.isArray(ot)){let et=j.groups;for(let z=0,it=et.length;z<it;z++){let J=et[z],yt=ot[J.materialIndex];if(yt&&yt.visible){let Y=S(T,yt,v,y);T.onBeforeShadow(i,T,C,_,j,Y,J),i.renderBufferDirect(_,null,j,Y,T,J),T.onAfterShadow(i,T,C,_,j,Y,J)}}}else if(ot.visible){let et=S(T,ot,v,y);T.onBeforeShadow(i,T,C,_,j,et,null),i.renderBufferDirect(_,null,j,et,T,null),T.onAfterShadow(i,T,C,_,j,et,null)}}let H=T.children;for(let j=0,ot=H.length;j<ot;j++)b(H[j],C,_,v,y)}function B(T){T.target.removeEventListener("dispose",B);for(let _ in h){let v=h[_],y=T.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var sx={[ml]:gl,[xl]:vl,[yl]:Ml,[Ds]:Al,[gl]:ml,[vl]:xl,[Ml]:yl,[Al]:Ds};function rx(i,t){function e(){let W=!1,Dt=new ze,St=null,Rt=new ze(0,0,0,0);return{setMask:function(zt){St!==zt&&!W&&(i.colorMask(zt,zt,zt,zt),St=zt)},setLocked:function(zt){W=zt},setClear:function(zt,Bt,wt,Ft,ie){ie===!0&&(zt*=Ft,Bt*=Ft,wt*=Ft),Dt.set(zt,Bt,wt,Ft),Rt.equals(Dt)===!1&&(i.clearColor(zt,Bt,wt,Ft),Rt.copy(Dt))},reset:function(){W=!1,St=null,Rt.set(-1,0,0,0)}}}function n(){let W=!1,Dt=!1,St=null,Rt=null,zt=null;return{setReversed:function(Bt){if(Dt!==Bt){let wt=t.get("EXT_clip_control");Dt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);let Ft=zt;zt=null,this.setClear(Ft)}Dt=Bt},getReversed:function(){return Dt},setTest:function(Bt){Bt?$(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Bt){St!==Bt&&!W&&(i.depthMask(Bt),St=Bt)},setFunc:function(Bt){if(Dt&&(Bt=sx[Bt]),Rt!==Bt){switch(Bt){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Bt}},setLocked:function(Bt){W=Bt},setClear:function(Bt){zt!==Bt&&(Dt&&(Bt=1-Bt),i.clearDepth(Bt),zt=Bt)},reset:function(){W=!1,St=null,Rt=null,zt=null,Dt=!1}}}function s(){let W=!1,Dt=null,St=null,Rt=null,zt=null,Bt=null,wt=null,Ft=null,ie=null;return{setTest:function(Se){W||(Se?$(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(Se){Dt!==Se&&!W&&(i.stencilMask(Se),Dt=Se)},setFunc:function(Se,Xe,wn){(St!==Se||Rt!==Xe||zt!==wn)&&(i.stencilFunc(Se,Xe,wn),St=Se,Rt=Xe,zt=wn)},setOp:function(Se,Xe,wn){(Bt!==Se||wt!==Xe||Ft!==wn)&&(i.stencilOp(Se,Xe,wn),Bt=Se,wt=Xe,Ft=wn)},setLocked:function(Se){W=Se},setClear:function(Se){ie!==Se&&(i.clearStencil(Se),ie=Se)},reset:function(){W=!1,Dt=null,St=null,Rt=null,zt=null,Bt=null,wt=null,Ft=null,ie=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,h=new WeakMap,c={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,E=null,S=null,b=null,B=null,T=null,C=new $t(0,0,0),_=0,v=!1,y=null,I=null,H=null,j=null,ot=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,it=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(J)[1]),z=it>=1):J.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),z=it>=2);let yt=null,Y={},ct=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),st=new ze().fromArray(ct),N=new ze().fromArray(q);function D(W,Dt,St,Rt){let zt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(W,Bt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<St;wt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Dt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Dt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Bt}let tt={};tt[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Ds),U(!1),F(gh),$(i.CULL_FACE),A(Li);function $(W){c[W]!==!0&&(i.enable(W),c[W]=!0)}function gt(W){c[W]!==!1&&(i.disable(W),c[W]=!1)}function dt(W,Dt){return u[W]!==Dt?(i.bindFramebuffer(W,Dt),u[W]=Dt,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Dt),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Dt),!0):!1}function Et(W,Dt){let St=d,Rt=!1;if(W){St=f.get(Dt),St===void 0&&(St=[],f.set(Dt,St));let zt=W.textures;if(St.length!==zt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,wt=zt.length;Bt<wt;Bt++)St[Bt]=i.COLOR_ATTACHMENT0+Bt;St.length=zt.length,Rt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(St)}function Mt(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let R={[ji]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};R[Ff]=i.MIN,R[Of]=i.MAX;let K={[Bf]:i.ZERO,[zf]:i.ONE,[Hf]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[Jf]:i.SRC_ALPHA_SATURATE,[qf]:i.DST_COLOR,[Gf]:i.DST_ALPHA,[Vf]:i.ONE_MINUS_SRC_COLOR,[pl]:i.ONE_MINUS_SRC_ALPHA,[Xf]:i.ONE_MINUS_DST_COLOR,[Wf]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Zf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function A(W,Dt,St,Rt,zt,Bt,wt,Ft,ie,Se){if(W===Li){x===!0&&(gt(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),W!==Nf){if(W!==p||Se!==v){if((m!==ji||b!==ji)&&(i.blendEquation(i.FUNC_ADD),m=ji,b=ji),Se)switch(W){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}E=null,S=null,B=null,T=null,C.set(0,0,0),_=0,p=W,v=Se}return}zt=zt||Dt,Bt=Bt||St,wt=wt||Rt,(Dt!==m||zt!==b)&&(i.blendEquationSeparate(R[Dt],R[zt]),m=Dt,b=zt),(St!==E||Rt!==S||Bt!==B||wt!==T)&&(i.blendFuncSeparate(K[St],K[Rt],K[Bt],K[wt]),E=St,S=Rt,B=Bt,T=wt),(Ft.equals(C)===!1||ie!==_)&&(i.blendColor(Ft.r,Ft.g,Ft.b,ie),C.copy(Ft),_=ie),p=W,v=!1}function O(W,Dt){W.side===Te?gt(i.CULL_FACE):$(i.CULL_FACE);let St=W.side===$e;Dt&&(St=!St),U(St),W.blending===Is&&W.transparent===!1?A(Li):A(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Rt=W.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),V(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function U(W){y!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),y=W)}function F(W){W!==Lf?($(i.CULL_FACE),W!==I&&(W===gh?i.cullFace(i.BACK):W===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),I=W}function L(W){W!==H&&(z&&i.lineWidth(W),H=W)}function V(W,Dt,St){W?($(i.POLYGON_OFFSET_FILL),(j!==Dt||ot!==St)&&(i.polygonOffset(Dt,St),j=Dt,ot=St)):gt(i.POLYGON_OFFSET_FILL)}function Q(W){W?$(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function w(W){W===void 0&&(W=i.TEXTURE0+et-1),yt!==W&&(i.activeTexture(W),yt=W)}function M(W,Dt,St){St===void 0&&(yt===null?St=i.TEXTURE0+et-1:St=yt);let Rt=Y[St];Rt===void 0&&(Rt={type:void 0,texture:void 0},Y[St]=Rt),(Rt.type!==W||Rt.texture!==Dt)&&(yt!==St&&(i.activeTexture(St),yt=St),i.bindTexture(W,Dt||tt[W]),Rt.type=W,Rt.texture=Dt)}function k(){let W=Y[yt];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Tt(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Wt(W){st.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),st.copy(W))}function Lt(W){N.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),N.copy(W))}function ee(W,Dt){let St=h.get(Dt);St===void 0&&(St=new WeakMap,h.set(Dt,St));let Rt=St.get(W);Rt===void 0&&(Rt=i.getUniformBlockIndex(Dt,W.name),St.set(W,Rt))}function Zt(W,Dt){let Rt=h.get(Dt).get(W);l.get(Dt)!==Rt&&(i.uniformBlockBinding(Dt,Rt,W.__bindingPointIndex),l.set(Dt,Rt))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},yt=null,Y={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,E=null,S=null,b=null,B=null,T=null,C=new $t(0,0,0),_=0,v=!1,y=null,I=null,H=null,j=null,ot=null,st.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:gt,bindFramebuffer:dt,drawBuffers:Et,useProgram:Mt,setBlending:A,setMaterial:O,setFlipSided:U,setCullFace:F,setLineWidth:L,setPolygonOffset:V,setScissorTest:Q,activeTexture:w,bindTexture:M,unbindTexture:k,compressedTexImage2D:nt,compressedTexImage3D:lt,texImage2D:Ct,texImage3D:Nt,updateUBOMapping:ee,uniformBlockBinding:Zt,texStorage2D:Tt,texStorage3D:_t,texSubImage2D:at,texSubImage3D:bt,compressedTexSubImage2D:pt,compressedTexSubImage3D:xt,scissor:Wt,viewport:Lt,reset:ge}}function pu(i,t,e,n){let s=ox(n);switch(e){case Lu:return i*t;case Nu:return i*t;case Du:return i*t*2;case Vc:return i*t/s.components*s.byteLength;case Gc:return i*t/s.components*s.byteLength;case ku:return i*t*2/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case Uu:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case qc:return i*t*4/s.components*s.byteLength;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:case Rl:return Math.max(i,16)*Math.max(t,8)/4;case El:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case No:case Xl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fu:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ox(i){switch(i){case mi:case Cu:return{byteLength:1,components:1};case wr:case Pu:case Nr:return{byteLength:2,components:1};case zc:case Hc:return{byteLength:2,components:4};case es:case Bc:case Zn:return{byteLength:4,components:1};case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ax(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new It,c=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return d?new OffscreenCanvas(w,M):Oo("canvas")}function x(w,M,k){let nt=1,lt=Q(w);if((lt.width>k||lt.height>k)&&(nt=k/Math.max(lt.width,lt.height)),nt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let at=Math.floor(nt*lt.width),bt=Math.floor(nt*lt.height);u===void 0&&(u=g(at,bt));let pt=M?g(at,bt):u;return pt.width=at,pt.height=bt,pt.getContext("2d").drawImage(w,0,0,at,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+at+"x"+bt+")."),pt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),w;return w}function p(w){return w.generateMipmaps}function m(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,M,k,nt,lt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let at=M;if(M===i.RED&&(k===i.FLOAT&&(at=i.R32F),k===i.HALF_FLOAT&&(at=i.R16F),k===i.UNSIGNED_BYTE&&(at=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(at=i.R8UI),k===i.UNSIGNED_SHORT&&(at=i.R16UI),k===i.UNSIGNED_INT&&(at=i.R32UI),k===i.BYTE&&(at=i.R8I),k===i.SHORT&&(at=i.R16I),k===i.INT&&(at=i.R32I)),M===i.RG&&(k===i.FLOAT&&(at=i.RG32F),k===i.HALF_FLOAT&&(at=i.RG16F),k===i.UNSIGNED_BYTE&&(at=i.RG8)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(at=i.RG8UI),k===i.UNSIGNED_SHORT&&(at=i.RG16UI),k===i.UNSIGNED_INT&&(at=i.RG32UI),k===i.BYTE&&(at=i.RG8I),k===i.SHORT&&(at=i.RG16I),k===i.INT&&(at=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(at=i.RGB8UI),k===i.UNSIGNED_SHORT&&(at=i.RGB16UI),k===i.UNSIGNED_INT&&(at=i.RGB32UI),k===i.BYTE&&(at=i.RGB8I),k===i.SHORT&&(at=i.RGB16I),k===i.INT&&(at=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),k===i.UNSIGNED_INT&&(at=i.RGBA32UI),k===i.BYTE&&(at=i.RGBA8I),k===i.SHORT&&(at=i.RGBA16I),k===i.INT&&(at=i.RGBA32I)),M===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),M===i.RGBA){let bt=lt?fa:ve.getTransfer(nt);k===i.FLOAT&&(at=i.RGBA32F),k===i.HALF_FLOAT&&(at=i.RGBA16F),k===i.UNSIGNED_BYTE&&(at=bt===Ce?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function b(w,M){let k;return w?M===null||M===es||M===Os?k=i.DEPTH24_STENCIL8:M===Zn?k=i.DEPTH32F_STENCIL8:M===wr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===es||M===Os?k=i.DEPTH_COMPONENT24:M===Zn?k=i.DEPTH_COMPONENT32F:M===wr&&(k=i.DEPTH_COMPONENT16),k}function B(w,M){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==En&&w.minFilter!==Yn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function T(w){let M=w.target;M.removeEventListener("dispose",T),_(M),M.isVideoTexture&&c.delete(M)}function C(w){let M=w.target;M.removeEventListener("dispose",C),y(M)}function _(w){let M=n.get(w);if(M.__webglInit===void 0)return;let k=w.source,nt=f.get(k);if(nt){let lt=nt[M.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&v(w),Object.keys(nt).length===0&&f.delete(k)}n.remove(w)}function v(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let k=w.source,nt=f.get(k);delete nt[M.__cacheKey],o.memory.textures--}function y(w){let M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(M.__webglFramebuffer[nt]))for(let lt=0;lt<M.__webglFramebuffer[nt].length;lt++)i.deleteFramebuffer(M.__webglFramebuffer[nt][lt]);else i.deleteFramebuffer(M.__webglFramebuffer[nt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[nt])}else{if(Array.isArray(M.__webglFramebuffer))for(let nt=0;nt<M.__webglFramebuffer.length;nt++)i.deleteFramebuffer(M.__webglFramebuffer[nt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let nt=0;nt<M.__webglColorRenderbuffer.length;nt++)M.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[nt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=w.textures;for(let nt=0,lt=k.length;nt<lt;nt++){let at=n.get(k[nt]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(k[nt])}n.remove(w)}let I=0;function H(){I=0}function j(){let w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function ot(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function et(w,M){let k=n.get(w);if(w.isVideoTexture&&L(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let nt=w.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(k,w,M);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function z(w,M){let k=n.get(w);if(w.version>0&&k.__version!==w.version){N(k,w,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function it(w,M){let k=n.get(w);if(w.version>0&&k.__version!==w.version){N(k,w,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function J(w,M){let k=n.get(w);if(w.version>0&&k.__version!==w.version){D(k,w,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let yt={[Er]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},Y={[En]:i.NEAREST,[od]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},ct={[hd]:i.NEVER,[gd]:i.ALWAYS,[ud]:i.LESS,[Ou]:i.LEQUAL,[fd]:i.EQUAL,[md]:i.GEQUAL,[dd]:i.GREATER,[pd]:i.NOTEQUAL};function q(w,M){if(M.type===Zn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Yn||M.magFilter===La||M.magFilter===eo||M.magFilter===ts||M.minFilter===Yn||M.minFilter===La||M.minFilter===eo||M.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,yt[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,yt[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,yt[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Y[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Y[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===En||M.minFilter!==eo&&M.minFilter!==ts||M.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function st(w,M){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",T));let nt=M.source,lt=f.get(nt);lt===void 0&&(lt={},f.set(nt,lt));let at=ot(M);if(at!==w.__cacheKey){lt[at]===void 0&&(lt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),lt[at].usedTimes++;let bt=lt[w.__cacheKey];bt!==void 0&&(lt[w.__cacheKey].usedTimes--,bt.usedTimes===0&&v(M)),w.__cacheKey=at,w.__webglTexture=lt[at].texture}return k}function N(w,M,k){let nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=i.TEXTURE_3D);let lt=st(w,M),at=M.source;e.bindTexture(nt,w.__webglTexture,i.TEXTURE0+k);let bt=n.get(at);if(at.version!==bt.__version||lt===!0){e.activeTexture(i.TEXTURE0+k);let pt=ve.getPrimaries(ve.workingColorSpace),xt=M.colorSpace===_n?null:ve.getPrimaries(M.colorSpace),Tt=M.colorSpace===_n||pt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let _t=x(M.image,!1,s.maxTextureSize);_t=V(M,_t);let Ct=r.convert(M.format,M.colorSpace),Nt=r.convert(M.type),Wt=S(M.internalFormat,Ct,Nt,M.colorSpace,M.isVideoTexture);q(nt,M);let Lt,ee=M.mipmaps,Zt=M.isVideoTexture!==!0,ge=bt.__version===void 0||lt===!0,W=at.dataReady,Dt=B(M,_t);if(M.isDepthTexture)Wt=b(M.format===Bs,M.type),ge&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Wt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Wt,_t.width,_t.height,0,Ct,Nt,null));else if(M.isDataTexture)if(ee.length>0){Zt&&ge&&e.texStorage2D(i.TEXTURE_2D,Dt,Wt,ee[0].width,ee[0].height);for(let St=0,Rt=ee.length;St<Rt;St++)Lt=ee[St],Zt?W&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Lt.width,Lt.height,Ct,Nt,Lt.data):e.texImage2D(i.TEXTURE_2D,St,Wt,Lt.width,Lt.height,0,Ct,Nt,Lt.data);M.generateMipmaps=!1}else Zt?(ge&&e.texStorage2D(i.TEXTURE_2D,Dt,Wt,_t.width,_t.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Ct,Nt,_t.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,_t.width,_t.height,0,Ct,Nt,_t.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Zt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Wt,ee[0].width,ee[0].height,_t.depth);for(let St=0,Rt=ee.length;St<Rt;St++)if(Lt=ee[St],M.format!==Hn)if(Ct!==null)if(Zt){if(W)if(M.layerUpdates.size>0){let zt=pu(Lt.width,Lt.height,M.format,M.type);for(let Bt of M.layerUpdates){let wt=Lt.data.subarray(Bt*zt/Lt.data.BYTES_PER_ELEMENT,(Bt+1)*zt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Bt,Lt.width,Lt.height,1,Ct,wt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,Lt.width,Lt.height,_t.depth,Ct,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,Wt,Lt.width,Lt.height,_t.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,Lt.width,Lt.height,_t.depth,Ct,Nt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,Wt,Lt.width,Lt.height,_t.depth,0,Ct,Nt,Lt.data)}else{Zt&&ge&&e.texStorage2D(i.TEXTURE_2D,Dt,Wt,ee[0].width,ee[0].height);for(let St=0,Rt=ee.length;St<Rt;St++)Lt=ee[St],M.format!==Hn?Ct!==null?Zt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,Lt.width,Lt.height,Ct,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,Wt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?W&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Lt.width,Lt.height,Ct,Nt,Lt.data):e.texImage2D(i.TEXTURE_2D,St,Wt,Lt.width,Lt.height,0,Ct,Nt,Lt.data)}else if(M.isDataArrayTexture)if(Zt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Wt,_t.width,_t.height,_t.depth),W)if(M.layerUpdates.size>0){let St=pu(_t.width,_t.height,M.format,M.type);for(let Rt of M.layerUpdates){let zt=_t.data.subarray(Rt*St/_t.data.BYTES_PER_ELEMENT,(Rt+1)*St/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,_t.width,_t.height,1,Ct,Nt,zt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ct,Nt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,_t.width,_t.height,_t.depth,0,Ct,Nt,_t.data);else if(M.isData3DTexture)Zt?(ge&&e.texStorage3D(i.TEXTURE_3D,Dt,Wt,_t.width,_t.height,_t.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ct,Nt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,_t.width,_t.height,_t.depth,0,Ct,Nt,_t.data);else if(M.isFramebufferTexture){if(ge)if(Zt)e.texStorage2D(i.TEXTURE_2D,Dt,Wt,_t.width,_t.height);else{let St=_t.width,Rt=_t.height;for(let zt=0;zt<Dt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Wt,St,Rt,0,Ct,Nt,null),St>>=1,Rt>>=1}}else if(ee.length>0){if(Zt&&ge){let St=Q(ee[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Wt,St.width,St.height)}for(let St=0,Rt=ee.length;St<Rt;St++)Lt=ee[St],Zt?W&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Ct,Nt,Lt):e.texImage2D(i.TEXTURE_2D,St,Wt,Ct,Nt,Lt);M.generateMipmaps=!1}else if(Zt){if(ge){let St=Q(_t);e.texStorage2D(i.TEXTURE_2D,Dt,Wt,St.width,St.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Nt,_t)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Ct,Nt,_t);p(M)&&m(nt),bt.__version=at.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function D(w,M,k){if(M.image.length!==6)return;let nt=st(w,M),lt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let at=n.get(lt);if(lt.version!==at.__version||nt===!0){e.activeTexture(i.TEXTURE0+k);let bt=ve.getPrimaries(ve.workingColorSpace),pt=M.colorSpace===_n?null:ve.getPrimaries(M.colorSpace),xt=M.colorSpace===_n||bt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Tt=M.isCompressedTexture||M.image[0].isCompressedTexture,_t=M.image[0]&&M.image[0].isDataTexture,Ct=[];for(let Rt=0;Rt<6;Rt++)!Tt&&!_t?Ct[Rt]=x(M.image[Rt],!0,s.maxCubemapSize):Ct[Rt]=_t?M.image[Rt].image:M.image[Rt],Ct[Rt]=V(M,Ct[Rt]);let Nt=Ct[0],Wt=r.convert(M.format,M.colorSpace),Lt=r.convert(M.type),ee=S(M.internalFormat,Wt,Lt,M.colorSpace),Zt=M.isVideoTexture!==!0,ge=at.__version===void 0||nt===!0,W=lt.dataReady,Dt=B(M,Nt);q(i.TEXTURE_CUBE_MAP,M);let St;if(Tt){Zt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ee,Nt.width,Nt.height);for(let Rt=0;Rt<6;Rt++){St=Ct[Rt].mipmaps;for(let zt=0;zt<St.length;zt++){let Bt=St[zt];M.format!==Hn?Wt!==null?Zt?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,zt,0,0,Bt.width,Bt.height,Wt,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,zt,ee,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,zt,0,0,Bt.width,Bt.height,Wt,Lt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,zt,ee,Bt.width,Bt.height,0,Wt,Lt,Bt.data)}}}else{if(St=M.mipmaps,Zt&&ge){St.length>0&&Dt++;let Rt=Q(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ee,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(_t){Zt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,Ct[Rt].width,Ct[Rt].height,Wt,Lt,Ct[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,ee,Ct[Rt].width,Ct[Rt].height,0,Wt,Lt,Ct[Rt].data);for(let zt=0;zt<St.length;zt++){let wt=St[zt].image[Rt].image;Zt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,zt+1,0,0,wt.width,wt.height,Wt,Lt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,zt+1,ee,wt.width,wt.height,0,Wt,Lt,wt.data)}}else{Zt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,Wt,Lt,Ct[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,ee,Wt,Lt,Ct[Rt]);for(let zt=0;zt<St.length;zt++){let Bt=St[zt];Zt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,zt+1,0,0,Wt,Lt,Bt.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,zt+1,ee,Wt,Lt,Bt.image[Rt])}}}p(M)&&m(i.TEXTURE_CUBE_MAP),at.__version=lt.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function tt(w,M,k,nt,lt,at){let bt=r.convert(k.format,k.colorSpace),pt=r.convert(k.type),xt=S(k.internalFormat,bt,pt,k.colorSpace),Tt=n.get(M),_t=n.get(k);if(_t.__renderTarget=M,!Tt.__hasExternalTextures){let Ct=Math.max(1,M.width>>at),Nt=Math.max(1,M.height>>at);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,at,xt,Ct,Nt,M.depth,0,bt,pt,null):e.texImage2D(lt,at,xt,Ct,Nt,0,bt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),F(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,lt,_t.__webglTexture,0,U(M)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,lt,_t.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(w,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let nt=M.depthTexture,lt=nt&&nt.isDepthTexture?nt.type:null,at=b(M.stencilBuffer,lt),bt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=U(M);F(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,at,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,at,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,at,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,w)}else{let nt=M.textures;for(let lt=0;lt<nt.length;lt++){let at=nt[lt],bt=r.convert(at.format,at.colorSpace),pt=r.convert(at.type),xt=S(at.internalFormat,bt,pt,at.colorSpace),Tt=U(M);k&&F(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,xt,M.width,M.height):F(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,xt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(M.depthTexture);nt.__renderTarget=M,(!nt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),et(M.depthTexture,0);let lt=nt.__webglTexture,at=U(M);if(M.depthTexture.format===Ls)F(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(M.depthTexture.format===Bs)F(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function dt(w){let M=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let nt=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let lt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",lt)};nt.addEventListener("dispose",lt),M.__depthDisposeCallback=lt}M.__boundDepthTexture=nt}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");gt(M.__webglFramebuffer,w)}else if(k){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=i.createRenderbuffer(),$(M.__webglDepthbuffer[nt],w,!1);else{let lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),$(M.__webglDepthbuffer,w,!1);else{let nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(w,M,k){let nt=n.get(w);M!==void 0&&tt(nt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&dt(w)}function Mt(w){let M=w.texture,k=n.get(w),nt=n.get(M);w.addEventListener("dispose",C);let lt=w.textures,at=w.isWebGLCubeRenderTarget===!0,bt=lt.length>1;if(bt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=M.version,o.memory.textures++),at){k.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[pt]=[];for(let xt=0;xt<M.mipmaps.length;xt++)k.__webglFramebuffer[pt][xt]=i.createFramebuffer()}else k.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let pt=0;pt<M.mipmaps.length;pt++)k.__webglFramebuffer[pt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(bt)for(let pt=0,xt=lt.length;pt<xt;pt++){let Tt=n.get(lt[pt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&F(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pt=0;pt<lt.length;pt++){let xt=lt[pt];k.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[pt]);let Tt=r.convert(xt.format,xt.colorSpace),_t=r.convert(xt.type),Ct=S(xt.internalFormat,Tt,_t,xt.colorSpace,w.isXRRenderTarget===!0),Nt=U(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,k.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),$(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),q(i.TEXTURE_CUBE_MAP,M);for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)tt(k.__webglFramebuffer[pt][xt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else tt(k.__webglFramebuffer[pt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);p(M)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let pt=0,xt=lt.length;pt<xt;pt++){let Tt=lt[pt],_t=n.get(Tt);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),q(i.TEXTURE_2D,Tt),tt(k.__webglFramebuffer,w,Tt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),p(Tt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,nt.__webglTexture),q(pt,M),M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)tt(k.__webglFramebuffer[xt],w,M,i.COLOR_ATTACHMENT0,pt,xt);else tt(k.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,pt,0);p(M)&&m(pt),e.unbindTexture()}w.depthBuffer&&dt(w)}function R(w){let M=w.textures;for(let k=0,nt=M.length;k<nt;k++){let lt=M[k];if(p(lt)){let at=E(w),bt=n.get(lt).__webglTexture;e.bindTexture(at,bt),m(at),e.unbindTexture()}}}let K=[],A=[];function O(w){if(w.samples>0){if(F(w)===!1){let M=w.textures,k=w.width,nt=w.height,lt=i.COLOR_BUFFER_BIT,at=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(w),pt=M.length>1;if(pt)for(let xt=0;xt<M.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let xt=0;xt<M.length;xt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);let Tt=n.get(M[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,k,nt,0,0,k,nt,lt,i.NEAREST),l===!0&&(K.length=0,A.length=0,K.push(i.COLOR_ATTACHMENT0+xt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(K.push(at),A.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let xt=0;xt<M.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);let Tt=n.get(M[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function U(w){return Math.min(s.maxSamples,w.samples)}function F(w){let M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function L(w){let M=o.render.frame;c.get(w)!==M&&(c.set(w,M),w.update())}function V(w,M){let k=w.colorSpace,nt=w.format,lt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Ks&&k!==_n&&(ve.getTransfer(k)===Ce?(nt!==Hn||lt!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=j,this.resetTextureUnits=H,this.setTexture2D=et,this.setTexture2DArray=z,this.setTexture3D=it,this.setTextureCube=J,this.rebindTextures=Et,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=F}function lx(i,t){function e(n,s=_n){let r,o=ve.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return i.BYTE;if(n===Pu)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Nr)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Uu)return i.RGB;if(n===Hn)return i.RGBA;if(n===Nu)return i.LUMINANCE;if(n===Du)return i.LUMINANCE_ALPHA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===Vc)return i.RED;if(n===Gc)return i.RED_INTEGER;if(n===ku)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Po||n===Io||n===Lo||n===Uo)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===wl||n===Tl||n===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Pl)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ll||n===Ul||n===Nl||n===Dl||n===kl||n===Fl||n===Ol||n===Bl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Xl||n===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fu||n===Kl||n===Yl||n===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fc=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},di=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},cx={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(h,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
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

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:hx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,g=null,x=new dc,p=e.getContextAttributes(),m=null,E=null,S=[],b=[],B=new It,T=null,C=new dn;C.viewport=new ze;let _=new dn;_.viewport=new ze;let v=[C,_],y=new fc,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let D=S[N];return D===void 0&&(D=new Mr,S[N]=D),D.getTargetRaySpace()},this.getControllerGrip=function(N){let D=S[N];return D===void 0&&(D=new Mr,S[N]=D),D.getGripSpace()},this.getHand=function(N){let D=S[N];return D===void 0&&(D=new Mr,S[N]=D),D.getHandSpace()};function j(N){let D=b.indexOf(N.inputSource);if(D===-1)return;let tt=S[D];tt!==void 0&&(tt.update(N.inputSource,N.frame,h||o),tt.dispatchEvent({type:N.type,data:N.inputSource}))}function ot(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",et);for(let N=0;N<S.length;N++){let D=b[N];D!==null&&(b[N]=null,S[N].disconnect(D))}I=null,H=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,E=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(N){h=N},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",et),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(B),s.renderState.layers===void 0){let D={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new gi(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let D=null,tt=null,$=null;p.depth&&($=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=p.stencil?Bs:Ls,tt=p.stencil?Os:es);let gt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new gi(f.textureWidth,f.textureHeight,{format:Hn,type:mi,depthTexture:new Ko(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(N){for(let D=0;D<N.removed.length;D++){let tt=N.removed[D],$=b.indexOf(tt);$>=0&&(b[$]=null,S[$].disconnect(tt))}for(let D=0;D<N.added.length;D++){let tt=N.added[D],$=b.indexOf(tt);if($===-1){for(let dt=0;dt<S.length;dt++)if(dt>=b.length){b.push(tt),$=dt;break}else if(b[dt]===null){b[dt]=tt,$=dt;break}if($===-1)break}let gt=S[$];gt&&gt.connect(tt)}}let z=new X,it=new X;function J(N,D,tt){z.setFromMatrixPosition(D.matrixWorld),it.setFromMatrixPosition(tt.matrixWorld);let $=z.distanceTo(it),gt=D.projectionMatrix.elements,dt=tt.projectionMatrix.elements,Et=gt[14]/(gt[10]-1),Mt=gt[14]/(gt[10]+1),R=(gt[9]+1)/gt[5],K=(gt[9]-1)/gt[5],A=(gt[8]-1)/gt[0],O=(dt[8]+1)/dt[0],U=Et*A,F=Et*O,L=$/(-A+O),V=L*-A;if(D.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(V),N.translateZ(L),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),gt[10]===-1)N.projectionMatrix.copy(D.projectionMatrix),N.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let Q=Et+L,w=Mt+L,M=U-V,k=F+($-V),nt=R*Mt/w*Q,lt=K*Mt/w*Q;N.projectionMatrix.makePerspective(M,k,nt,lt,Q,w),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function yt(N,D){D===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(D.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let D=N.near,tt=N.far;x.texture!==null&&(x.depthNear>0&&(D=x.depthNear),x.depthFar>0&&(tt=x.depthFar)),y.near=_.near=C.near=D,y.far=_.far=C.far=tt,(I!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,H=y.far),C.layers.mask=N.layers.mask|2,_.layers.mask=N.layers.mask|4,y.layers.mask=C.layers.mask|_.layers.mask;let $=N.parent,gt=y.cameras;yt(y,$);for(let dt=0;dt<gt.length;dt++)yt(gt[dt],$);gt.length===2?J(y,C,_):y.projectionMatrix.copy(C.projectionMatrix),Y(N,y,$)};function Y(N,D,tt){tt===null?N.matrix.copy(D.matrixWorld):(N.matrix.copy(tt.matrixWorld),N.matrix.invert(),N.matrix.multiply(D.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(D.projectionMatrix),N.projectionMatrixInverse.copy(D.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ql*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ct=null;function q(N,D){if(c=D.getViewerPose(h||o),g=D,c!==null){let tt=c.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let $=!1;tt.length!==y.cameras.length&&(y.cameras.length=0,$=!0);for(let dt=0;dt<tt.length;dt++){let Et=tt[dt],Mt=null;if(d!==null)Mt=d.getViewport(Et);else{let K=u.getViewSubImage(f,Et);Mt=K.viewport,dt===0&&(t.setRenderTargetTextures(E,K.colorTexture,f.ignoreDepthValues?void 0:K.depthStencilTexture),t.setRenderTarget(E))}let R=v[dt];R===void 0&&(R=new dn,R.layers.enable(dt),R.viewport=new ze,v[dt]=R),R.matrix.fromArray(Et.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(Et.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),dt===0&&(y.matrix.copy(R.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),$===!0&&y.cameras.push(R)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")){let dt=u.getDepthInformation(tt[0]);dt&&dt.isValid&&dt.texture&&x.init(t,dt,s.renderState)}}for(let tt=0;tt<S.length;tt++){let $=b[tt],gt=S[tt];$!==null&&gt!==void 0&&gt.update($,D,h||o)}ct&&ct(N,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),g=null}let st=new Gu;st.setAnimationLoop(q),this.setAnimationLoop=function(N){ct=N},this.dispose=function(){}}},Yi=new nn,fx=new be;function dx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Vu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,E,S,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,E,S):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$e&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$e&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=t.get(m),S=E.envMap,b=E.envMapRotation;S&&(p.envMap.value=S,Yi.copy(b),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),p.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Yi)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,E,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,E){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let E=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function px(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let b=S.program;n.uniformBlockBinding(E,b)}function h(E,S){let b=s[E.id];b===void 0&&(g(E),b=c(E),s[E.id]=b,E.addEventListener("dispose",p));let B=S.program;n.updateUBOMapping(E,B);let T=t.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function c(E){let S=u();E.__bindingPointIndex=S;let b=i.createBuffer(),B=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,B,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let S=s[E.id],b=E.uniforms,B=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,C=b.length;T<C;T++){let _=Array.isArray(b[T])?b[T]:[b[T]];for(let v=0,y=_.length;v<y;v++){let I=_[v];if(d(I,T,v,B)===!0){let H=I.__offset,j=Array.isArray(I.value)?I.value:[I.value],ot=0;for(let et=0;et<j.length;et++){let z=j[et],it=x(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,H+ot,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,ot),ot+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,S,b,B){let T=E.value,C=S+"_"+b;if(B[C]===void 0)return typeof T=="number"||typeof T=="boolean"?B[C]=T:B[C]=T.clone(),!0;{let _=B[C];if(typeof T=="number"||typeof T=="boolean"){if(_!==T)return B[C]=T,!0}else if(_.equals(T)===!1)return _.copy(T),!0}return!1}function g(E){let S=E.uniforms,b=0,B=16;for(let C=0,_=S.length;C<_;C++){let v=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,I=v.length;y<I;y++){let H=v[y],j=Array.isArray(H.value)?H.value:[H.value];for(let ot=0,et=j.length;ot<et;ot++){let z=j[ot],it=x(z),J=b%B,yt=J%it.boundary,Y=J+yt;b+=yt,Y!==0&&B-Y<it.storage&&(b+=B-Y),H.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=it.storage}}}let T=b%B;return T>0&&(b+=B-T),E.__size=b,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function p(E){let S=E.target;S.removeEventListener("dispose",p);let b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:h,dispose:m}}var Yo=class{constructor(t={}){let{canvas:e=yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Ui,this.toneMappingExposure=1;let b=this,B=!1,T=0,C=0,_=null,v=-1,y=null,I=new ze,H=new ze,j=null,ot=new $t(0),et=0,z=e.width,it=e.height,J=1,yt=null,Y=null,ct=new ze(0,0,z,it),q=new ze(0,0,z,it),st=!1,N=new Tr,D=!1,tt=!1,$=new be,gt=new be,dt=new X,Et=new ze,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},R=!1;function K(){return _===null?J:1}let A=n;function O(P,ut){return e.getContext(P,ut)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dc}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),A===null){let ut="webgl2";if(A=O(ut,P),A===null)throw O(ut)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let U,F,L,V,Q,w,M,k,nt,lt,at,bt,pt,xt,Tt,_t,Ct,Nt,Wt,Lt,ee,Zt,ge,W;function Dt(){U=new P0(A),U.init(),Zt=new lx(A,U),F=new _0(A,U,t,Zt),L=new rx(A,U),F.reverseDepthBuffer&&f&&L.buffers.depth.setReversed(!0),V=new U0(A),Q=new Xg,w=new ax(A,U,L,Q,F,Zt,V),M=new w0(b),k=new C0(b),nt=new zd(A),ge=new b0(A,nt),lt=new I0(A,nt,V,ge),at=new D0(A,lt,nt,V),Wt=new N0(A,F,w),_t=new E0(Q),bt=new qg(b,M,k,U,F,ge,_t),pt=new dx(b,Q),xt=new Kg,Tt=new tx(U),Nt=new M0(b,M,k,L,at,d,l),Ct=new ix(b,at,F),W=new px(A,V,F,L),Lt=new S0(A,U,V),ee=new L0(A,U,V),V.programs=bt.programs,b.capabilities=F,b.extensions=U,b.properties=Q,b.renderLists=xt,b.shadowMap=Ct,b.state=L,b.info=V}Dt();let St=new pc(b,A);this.xr=St,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let P=U.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=U.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(P){P!==void 0&&(J=P,this.setSize(z,it,!1))},this.getSize=function(P){return P.set(z,it)},this.setSize=function(P,ut,At=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,it=ut,e.width=Math.floor(P*J),e.height=Math.floor(ut*J),At===!0&&(e.style.width=P+"px",e.style.height=ut+"px"),this.setViewport(0,0,P,ut)},this.getDrawingBufferSize=function(P){return P.set(z*J,it*J).floor()},this.setDrawingBufferSize=function(P,ut,At){z=P,it=ut,J=At,e.width=Math.floor(P*At),e.height=Math.floor(ut*At),this.setViewport(0,0,P,ut)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(ct)},this.setViewport=function(P,ut,At,vt){P.isVector4?ct.set(P.x,P.y,P.z,P.w):ct.set(P,ut,At,vt),L.viewport(I.copy(ct).multiplyScalar(J).round())},this.getScissor=function(P){return P.copy(q)},this.setScissor=function(P,ut,At,vt){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,ut,At,vt),L.scissor(H.copy(q).multiplyScalar(J).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(P){L.setScissorTest(st=P)},this.setOpaqueSort=function(P){yt=P},this.setTransparentSort=function(P){Y=P},this.getClearColor=function(P){return P.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(P=!0,ut=!0,At=!0){let vt=0;if(P){let ht=!1;if(_!==null){let Pt=_.texture.format;ht=Pt===qc||Pt===Wc||Pt===Gc}if(ht){let Pt=_.texture.type,Ht=Pt===mi||Pt===es||Pt===wr||Pt===Os||Pt===zc||Pt===Hc,Kt=Nt.getClearColor(),qt=Nt.getClearAlpha(),re=Kt.r,se=Kt.g,Yt=Kt.b;Ht?(g[0]=re,g[1]=se,g[2]=Yt,g[3]=qt,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=re,x[1]=se,x[2]=Yt,x[3]=qt,A.clearBufferiv(A.COLOR,0,x))}else vt|=A.COLOR_BUFFER_BIT}ut&&(vt|=A.DEPTH_BUFFER_BIT),At&&(vt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),xt.dispose(),Tt.dispose(),Q.dispose(),M.dispose(),k.dispose(),at.dispose(),ge.dispose(),W.dispose(),bt.dispose(),St.dispose(),St.removeEventListener("sessionstart",cs),St.removeEventListener("sessionend",er),qn.stop()};function Rt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let P=V.autoReset,ut=Ct.enabled,At=Ct.autoUpdate,vt=Ct.needsUpdate,ht=Ct.type;Dt(),V.autoReset=P,Ct.enabled=ut,Ct.autoUpdate=At,Ct.needsUpdate=vt,Ct.type=ht}function Bt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function wt(P){let ut=P.target;ut.removeEventListener("dispose",wt),Ft(ut)}function Ft(P){ie(P),Q.remove(P)}function ie(P){let ut=Q.get(P).programs;ut!==void 0&&(ut.forEach(function(At){bt.releaseProgram(At)}),P.isShaderMaterial&&bt.releaseShaderCache(P))}this.renderBufferDirect=function(P,ut,At,vt,ht,Pt){ut===null&&(ut=Mt);let Ht=ht.isMesh&&ht.matrixWorld.determinant()<0,Kt=fs(P,ut,At,vt,ht);L.setMaterial(vt,Ht);let qt=At.index,re=1;if(vt.wireframe===!0){if(qt=lt.getWireframeAttribute(At),qt===void 0)return;re=2}let se=At.drawRange,Yt=At.attributes.position,pe=se.start*re,we=(se.start+se.count)*re;Pt!==null&&(pe=Math.max(pe,Pt.start*re),we=Math.min(we,(Pt.start+Pt.count)*re)),qt!==null?(pe=Math.max(pe,0),we=Math.min(we,qt.count)):Yt!=null&&(pe=Math.max(pe,0),we=Math.min(we,Yt.count));let Ee=we-pe;if(Ee<0||Ee===1/0)return;ge.setup(ht,vt,Kt,At,qt);let Ie,Me=Lt;if(qt!==null&&(Ie=nt.get(qt),Me=ee,Me.setIndex(Ie)),ht.isMesh)vt.wireframe===!0?(L.setLineWidth(vt.wireframeLinewidth*K()),Me.setMode(A.LINES)):Me.setMode(A.TRIANGLES);else if(ht.isLine){let jt=vt.linewidth;jt===void 0&&(jt=1),L.setLineWidth(jt*K()),ht.isLineSegments?Me.setMode(A.LINES):ht.isLineLoop?Me.setMode(A.LINE_LOOP):Me.setMode(A.LINE_STRIP)}else ht.isPoints?Me.setMode(A.POINTS):ht.isSprite&&Me.setMode(A.TRIANGLES);if(ht.isBatchedMesh)if(ht._multiDrawInstances!==null)Me.renderMultiDrawInstances(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount,ht._multiDrawInstances);else if(U.get("WEBGL_multi_draw"))Me.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let jt=ht._multiDrawStarts,pn=ht._multiDrawCounts,Ae=ht._multiDrawCount,hn=qt?nt.get(qt).bytesPerElement:1,sn=Q.get(vt).currentProgram.getUniforms();for(let Ve=0;Ve<Ae;Ve++)sn.setValue(A,"_gl_DrawID",Ve),Me.render(jt[Ve]/hn,pn[Ve])}else if(ht.isInstancedMesh)Me.renderInstances(pe,Ee,ht.count);else if(At.isInstancedBufferGeometry){let jt=At._maxInstanceCount!==void 0?At._maxInstanceCount:1/0,pn=Math.min(At.instanceCount,jt);Me.renderInstances(pe,Ee,pn)}else Me.render(pe,Ee)};function Se(P,ut,At){P.transparent===!0&&P.side===Te&&P.forceSinglePass===!1?(P.side=$e,P.needsUpdate=!0,cn(P,ut,At),P.side=jn,P.needsUpdate=!0,cn(P,ut,At),P.side=Te):cn(P,ut,At)}this.compile=function(P,ut,At=null){At===null&&(At=P),m=Tt.get(At),m.init(ut),S.push(m),At.traverseVisible(function(ht){ht.isLight&&ht.layers.test(ut.layers)&&(m.pushLight(ht),ht.castShadow&&m.pushShadow(ht))}),P!==At&&P.traverseVisible(function(ht){ht.isLight&&ht.layers.test(ut.layers)&&(m.pushLight(ht),ht.castShadow&&m.pushShadow(ht))}),m.setupLights();let vt=new Set;return P.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Pt=ht.material;if(Pt)if(Array.isArray(Pt))for(let Ht=0;Ht<Pt.length;Ht++){let Kt=Pt[Ht];Se(Kt,At,ht),vt.add(Kt)}else Se(Pt,At,ht),vt.add(Pt)}),S.pop(),m=null,vt},this.compileAsync=function(P,ut,At=null){let vt=this.compile(P,ut,At);return new Promise(ht=>{function Pt(){if(vt.forEach(function(Ht){Q.get(Ht).currentProgram.isReady()&&vt.delete(Ht)}),vt.size===0){ht(P);return}setTimeout(Pt,10)}U.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Xe=null;function wn(P){Xe&&Xe(P)}function cs(){qn.stop()}function er(){qn.start()}let qn=new Gu;qn.setAnimationLoop(wn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(P){Xe=P,St.setAnimationLoop(P),P===null?qn.stop():qn.start()},St.addEventListener("sessionstart",cs),St.addEventListener("sessionend",er),this.render=function(P,ut){if(ut!==void 0&&ut.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(ut),ut=St.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,ut,_),m=Tt.get(P,S.length),m.init(ut),S.push(m),gt.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),N.setFromProjectionMatrix(gt),tt=this.localClippingEnabled,D=_t.init(this.clippingPlanes,tt),p=xt.get(P,E.length),p.init(),E.push(p),St.enabled===!0&&St.isPresenting===!0){let Pt=b.xr.getDepthSensingMesh();Pt!==null&&nr(Pt,ut,-1/0,b.sortObjects)}nr(P,ut,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(yt,Y),R=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,R&&Nt.addToRenderList(p,P),this.info.render.frame++,D===!0&&_t.beginShadows();let At=m.state.shadowsArray;Ct.render(At,P,ut),D===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let vt=p.opaque,ht=p.transmissive;if(m.setupLights(),ut.isArrayCamera){let Pt=ut.cameras;if(ht.length>0)for(let Ht=0,Kt=Pt.length;Ht<Kt;Ht++){let qt=Pt[Ht];ir(vt,ht,P,qt)}R&&Nt.render(P);for(let Ht=0,Kt=Pt.length;Ht<Kt;Ht++){let qt=Pt[Ht];Hr(p,P,qt,qt.viewport)}}else ht.length>0&&ir(vt,ht,P,ut),R&&Nt.render(P),Hr(p,P,ut);_!==null&&(w.updateMultisampleRenderTarget(_),w.updateRenderTargetMipmap(_)),P.isScene===!0&&P.onAfterRender(b,P,ut),ge.resetDefaultState(),v=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],D===!0&&_t.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?p=E[E.length-1]:p=null};function nr(P,ut,At,vt){if(P.visible===!1)return;if(P.layers.test(ut.layers)){if(P.isGroup)At=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(ut);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||N.intersectsSprite(P)){vt&&Et.setFromMatrixPosition(P.matrixWorld).applyMatrix4(gt);let Ht=at.update(P),Kt=P.material;Kt.visible&&p.push(P,Ht,Kt,At,Et.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||N.intersectsObject(P))){let Ht=at.update(P),Kt=P.material;if(vt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Et.copy(P.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Et.copy(Ht.boundingSphere.center)),Et.applyMatrix4(P.matrixWorld).applyMatrix4(gt)),Array.isArray(Kt)){let qt=Ht.groups;for(let re=0,se=qt.length;re<se;re++){let Yt=qt[re],pe=Kt[Yt.materialIndex];pe&&pe.visible&&p.push(P,Ht,pe,At,Et.z,Yt)}}else Kt.visible&&p.push(P,Ht,Kt,At,Et.z,null)}}let Pt=P.children;for(let Ht=0,Kt=Pt.length;Ht<Kt;Ht++)nr(Pt[Ht],ut,At,vt)}function Hr(P,ut,At,vt){let ht=P.opaque,Pt=P.transmissive,Ht=P.transparent;m.setupLightsView(At),D===!0&&_t.setGlobalState(b.clippingPlanes,At),vt&&L.viewport(I.copy(vt)),ht.length>0&&hs(ht,ut,At),Pt.length>0&&hs(Pt,ut,At),Ht.length>0&&hs(Ht,ut,At),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function ir(P,ut,At,vt){if((At.isScene===!0?At.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[vt.id]===void 0&&(m.state.transmissionRenderTarget[vt.id]=new gi(1,1,{generateMipmaps:!0,type:U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float")?Nr:mi,minFilter:ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let Pt=m.state.transmissionRenderTarget[vt.id],Ht=vt.viewport||I;Pt.setSize(Ht.z,Ht.w);let Kt=b.getRenderTarget();b.setRenderTarget(Pt),b.getClearColor(ot),et=b.getClearAlpha(),et<1&&b.setClearColor(16777215,.5),b.clear(),R&&Nt.render(At);let qt=b.toneMapping;b.toneMapping=Ui;let re=vt.viewport;if(vt.viewport!==void 0&&(vt.viewport=void 0),m.setupLightsView(vt),D===!0&&_t.setGlobalState(b.clippingPlanes,vt),hs(P,At,vt),w.updateMultisampleRenderTarget(Pt),w.updateRenderTargetMipmap(Pt),U.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Yt=0,pe=ut.length;Yt<pe;Yt++){let we=ut[Yt],Ee=we.object,Ie=we.geometry,Me=we.material,jt=we.group;if(Me.side===Te&&Ee.layers.test(vt.layers)){let pn=Me.side;Me.side=$e,Me.needsUpdate=!0,us(Ee,At,vt,Ie,Me,jt),Me.side=pn,Me.needsUpdate=!0,se=!0}}se===!0&&(w.updateMultisampleRenderTarget(Pt),w.updateRenderTargetMipmap(Pt))}b.setRenderTarget(Kt),b.setClearColor(ot,et),re!==void 0&&(vt.viewport=re),b.toneMapping=qt}function hs(P,ut,At){let vt=ut.isScene===!0?ut.overrideMaterial:null;for(let ht=0,Pt=P.length;ht<Pt;ht++){let Ht=P[ht],Kt=Ht.object,qt=Ht.geometry,re=vt===null?Ht.material:vt,se=Ht.group;Kt.layers.test(At.layers)&&us(Kt,ut,At,qt,re,se)}}function us(P,ut,At,vt,ht,Pt){P.onBeforeRender(b,ut,At,vt,ht,Pt),P.modelViewMatrix.multiplyMatrices(At.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ht.onBeforeRender(b,ut,At,vt,P,Pt),ht.transparent===!0&&ht.side===Te&&ht.forceSinglePass===!1?(ht.side=$e,ht.needsUpdate=!0,b.renderBufferDirect(At,ut,vt,ht,P,Pt),ht.side=jn,ht.needsUpdate=!0,b.renderBufferDirect(At,ut,vt,ht,P,Pt),ht.side=Te):b.renderBufferDirect(At,ut,vt,ht,P,Pt),P.onAfterRender(b,ut,At,vt,ht,Pt)}function cn(P,ut,At){ut.isScene!==!0&&(ut=Mt);let vt=Q.get(P),ht=m.state.lights,Pt=m.state.shadowsArray,Ht=ht.state.version,Kt=bt.getParameters(P,ht.state,Pt,ut,At),qt=bt.getProgramCacheKey(Kt),re=vt.programs;vt.environment=P.isMeshStandardMaterial?ut.environment:null,vt.fog=ut.fog,vt.envMap=(P.isMeshStandardMaterial?k:M).get(P.envMap||vt.environment),vt.envMapRotation=vt.environment!==null&&P.envMap===null?ut.environmentRotation:P.envMapRotation,re===void 0&&(P.addEventListener("dispose",wt),re=new Map,vt.programs=re);let se=re.get(qt);if(se!==void 0){if(vt.currentProgram===se&&vt.lightsStateVersion===Ht)return ni(P,Kt),se}else Kt.uniforms=bt.getUniforms(P),P.onBeforeCompile(Kt,b),se=bt.acquireProgram(Kt,qt),re.set(qt,se),vt.uniforms=Kt.uniforms;let Yt=vt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Yt.clippingPlanes=_t.uniform),ni(P,Kt),vt.needsLights=ii(P),vt.lightsStateVersion=Ht,vt.needsLights&&(Yt.ambientLightColor.value=ht.state.ambient,Yt.lightProbe.value=ht.state.probe,Yt.directionalLights.value=ht.state.directional,Yt.directionalLightShadows.value=ht.state.directionalShadow,Yt.spotLights.value=ht.state.spot,Yt.spotLightShadows.value=ht.state.spotShadow,Yt.rectAreaLights.value=ht.state.rectArea,Yt.ltc_1.value=ht.state.rectAreaLTC1,Yt.ltc_2.value=ht.state.rectAreaLTC2,Yt.pointLights.value=ht.state.point,Yt.pointLightShadows.value=ht.state.pointShadow,Yt.hemisphereLights.value=ht.state.hemi,Yt.directionalShadowMap.value=ht.state.directionalShadowMap,Yt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Yt.spotShadowMap.value=ht.state.spotShadowMap,Yt.spotLightMatrix.value=ht.state.spotLightMatrix,Yt.spotLightMap.value=ht.state.spotLightMap,Yt.pointShadowMap.value=ht.state.pointShadowMap,Yt.pointShadowMatrix.value=ht.state.pointShadowMatrix),vt.currentProgram=se,vt.uniformsList=null,se}function Re(P){if(P.uniformsList===null){let ut=P.currentProgram.getUniforms();P.uniformsList=Ns.seqWithValue(ut.seq,P.uniforms)}return P.uniformsList}function ni(P,ut){let At=Q.get(P);At.outputColorSpace=ut.outputColorSpace,At.batching=ut.batching,At.batchingColor=ut.batchingColor,At.instancing=ut.instancing,At.instancingColor=ut.instancingColor,At.instancingMorph=ut.instancingMorph,At.skinning=ut.skinning,At.morphTargets=ut.morphTargets,At.morphNormals=ut.morphNormals,At.morphColors=ut.morphColors,At.morphTargetsCount=ut.morphTargetsCount,At.numClippingPlanes=ut.numClippingPlanes,At.numIntersection=ut.numClipIntersection,At.vertexAlphas=ut.vertexAlphas,At.vertexTangents=ut.vertexTangents,At.toneMapping=ut.toneMapping}function fs(P,ut,At,vt,ht){ut.isScene!==!0&&(ut=Mt),w.resetTextureUnits();let Pt=ut.fog,Ht=vt.isMeshStandardMaterial?ut.environment:null,Kt=_===null?b.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Ks,qt=(vt.isMeshStandardMaterial?k:M).get(vt.envMap||Ht),re=vt.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,se=!!At.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),Yt=!!At.morphAttributes.position,pe=!!At.morphAttributes.normal,we=!!At.morphAttributes.color,Ee=Ui;vt.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Ee=b.toneMapping);let Ie=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,Me=Ie!==void 0?Ie.length:0,jt=Q.get(vt),pn=m.state.lights;if(D===!0&&(tt===!0||P!==y)){let Ge=P===y&&vt.id===v;_t.setState(vt,P,Ge)}let Ae=!1;vt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==pn.state.version||jt.outputColorSpace!==Kt||ht.isBatchedMesh&&jt.batching===!1||!ht.isBatchedMesh&&jt.batching===!0||ht.isBatchedMesh&&jt.batchingColor===!0&&ht.colorTexture===null||ht.isBatchedMesh&&jt.batchingColor===!1&&ht.colorTexture!==null||ht.isInstancedMesh&&jt.instancing===!1||!ht.isInstancedMesh&&jt.instancing===!0||ht.isSkinnedMesh&&jt.skinning===!1||!ht.isSkinnedMesh&&jt.skinning===!0||ht.isInstancedMesh&&jt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&jt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&jt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&jt.instancingMorph===!1&&ht.morphTexture!==null||jt.envMap!==qt||vt.fog===!0&&jt.fog!==Pt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==_t.numPlanes||jt.numIntersection!==_t.numIntersection)||jt.vertexAlphas!==re||jt.vertexTangents!==se||jt.morphTargets!==Yt||jt.morphNormals!==pe||jt.morphColors!==we||jt.toneMapping!==Ee||jt.morphTargetsCount!==Me)&&(Ae=!0):(Ae=!0,jt.__version=vt.version);let hn=jt.currentProgram;Ae===!0&&(hn=cn(vt,ut,ht));let sn=!1,Ve=!1,Tn=!1,ye=hn.getUniforms(),Ze=jt.uniforms;if(L.useProgram(hn.program)&&(sn=!0,Ve=!0,Tn=!0),vt.id!==v&&(v=vt.id,Ve=!0),sn||y!==P){L.buffers.depth.getReversed()?($.copy(P.projectionMatrix),vd($),Md($),ye.setValue(A,"projectionMatrix",$)):ye.setValue(A,"projectionMatrix",P.projectionMatrix),ye.setValue(A,"viewMatrix",P.matrixWorldInverse);let Xn=ye.map.cameraPosition;Xn!==void 0&&Xn.setValue(A,dt.setFromMatrixPosition(P.matrixWorld)),F.logarithmicDepthBuffer&&ye.setValue(A,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&ye.setValue(A,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,Ve=!0,Tn=!0)}if(ht.isSkinnedMesh){ye.setOptional(A,ht,"bindMatrix"),ye.setOptional(A,ht,"bindMatrixInverse");let Ge=ht.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ye.setValue(A,"boneTexture",Ge.boneTexture,w))}ht.isBatchedMesh&&(ye.setOptional(A,ht,"batchingTexture"),ye.setValue(A,"batchingTexture",ht._matricesTexture,w),ye.setOptional(A,ht,"batchingIdTexture"),ye.setValue(A,"batchingIdTexture",ht._indirectTexture,w),ye.setOptional(A,ht,"batchingColorTexture"),ht._colorsTexture!==null&&ye.setValue(A,"batchingColorTexture",ht._colorsTexture,w));let zi=At.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Wt.update(ht,At,hn),(Ve||jt.receiveShadow!==ht.receiveShadow)&&(jt.receiveShadow=ht.receiveShadow,ye.setValue(A,"receiveShadow",ht.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(Ze.envMap.value=qt,Ze.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),vt.isMeshStandardMaterial&&vt.envMap===null&&ut.environment!==null&&(Ze.envMapIntensity.value=ut.environmentIntensity),Ve&&(ye.setValue(A,"toneMappingExposure",b.toneMappingExposure),jt.needsLights&&Dn(Ze,Tn),Pt&&vt.fog===!0&&pt.refreshFogUniforms(Ze,Pt),pt.refreshMaterialUniforms(Ze,vt,J,it,m.state.transmissionRenderTarget[P.id]),Ns.upload(A,Re(jt),Ze,w)),vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(Ns.upload(A,Re(jt),Ze,w),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&ye.setValue(A,"center",ht.center),ye.setValue(A,"modelViewMatrix",ht.modelViewMatrix),ye.setValue(A,"normalMatrix",ht.normalMatrix),ye.setValue(A,"modelMatrix",ht.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){let Ge=vt.uniformsGroups;for(let Xn=0,un=Ge.length;Xn<un;Xn++){let Vr=Ge[Xn];W.update(Vr,hn),W.bind(Vr,hn)}}return hn}function Dn(P,ut){P.ambientLightColor.needsUpdate=ut,P.lightProbe.needsUpdate=ut,P.directionalLights.needsUpdate=ut,P.directionalLightShadows.needsUpdate=ut,P.pointLights.needsUpdate=ut,P.pointLightShadows.needsUpdate=ut,P.spotLights.needsUpdate=ut,P.spotLightShadows.needsUpdate=ut,P.rectAreaLights.needsUpdate=ut,P.hemisphereLights.needsUpdate=ut}function ii(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(P,ut,At){Q.get(P.texture).__webglTexture=ut,Q.get(P.depthTexture).__webglTexture=At;let vt=Q.get(P);vt.__hasExternalTextures=!0,vt.__autoAllocateDepthBuffer=At===void 0,vt.__autoAllocateDepthBuffer||U.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),vt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,ut){let At=Q.get(P);At.__webglFramebuffer=ut,At.__useDefaultFramebuffer=ut===void 0},this.setRenderTarget=function(P,ut=0,At=0){_=P,T=ut,C=At;let vt=!0,ht=null,Pt=!1,Ht=!1;if(P){let qt=Q.get(P);if(qt.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(A.FRAMEBUFFER,null),vt=!1;else if(qt.__webglFramebuffer===void 0)w.setupRenderTarget(P);else if(qt.__hasExternalTextures)w.rebindTextures(P,Q.get(P.texture).__webglTexture,Q.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Yt=P.depthTexture;if(qt.__boundDepthTexture!==Yt){if(Yt!==null&&Q.has(Yt)&&(P.width!==Yt.image.width||P.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(P)}}let re=P.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Ht=!0);let se=Q.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(se[ut])?ht=se[ut][At]:ht=se[ut],Pt=!0):P.samples>0&&w.useMultisampledRTT(P)===!1?ht=Q.get(P).__webglMultisampledFramebuffer:Array.isArray(se)?ht=se[At]:ht=se,I.copy(P.viewport),H.copy(P.scissor),j=P.scissorTest}else I.copy(ct).multiplyScalar(J).floor(),H.copy(q).multiplyScalar(J).floor(),j=st;if(L.bindFramebuffer(A.FRAMEBUFFER,ht)&&vt&&L.drawBuffers(P,ht),L.viewport(I),L.scissor(H),L.setScissorTest(j),Pt){let qt=Q.get(P.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+ut,qt.__webglTexture,At)}else if(Ht){let qt=Q.get(P.texture),re=ut||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,qt.__webglTexture,At||0,re)}v=-1},this.readRenderTargetPixels=function(P,ut,At,vt,ht,Pt,Ht){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ht!==void 0&&(Kt=Kt[Ht]),Kt){L.bindFramebuffer(A.FRAMEBUFFER,Kt);try{let qt=P.texture,re=qt.format,se=qt.type;if(!F.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=P.width-vt&&At>=0&&At<=P.height-ht&&A.readPixels(ut,At,vt,ht,Zt.convert(re),Zt.convert(se),Pt)}finally{let qt=_!==null?Q.get(_).__webglFramebuffer:null;L.bindFramebuffer(A.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(P,ut,At,vt,ht,Pt,Ht){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ht!==void 0&&(Kt=Kt[Ht]),Kt){let qt=P.texture,re=qt.format,se=qt.type;if(!F.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ut>=0&&ut<=P.width-vt&&At>=0&&At<=P.height-ht){L.bindFramebuffer(A.FRAMEBUFFER,Kt);let Yt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Yt),A.bufferData(A.PIXEL_PACK_BUFFER,Pt.byteLength,A.STREAM_READ),A.readPixels(ut,At,vt,ht,Zt.convert(re),Zt.convert(se),0);let pe=_!==null?Q.get(_).__webglFramebuffer:null;L.bindFramebuffer(A.FRAMEBUFFER,pe);let we=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Ad(A,we,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Yt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Pt),A.deleteBuffer(Yt),A.deleteSync(we),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,ut=null,At=0){P.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ut=arguments[0]||null,P=arguments[1]);let vt=Math.pow(2,-At),ht=Math.floor(P.image.width*vt),Pt=Math.floor(P.image.height*vt),Ht=ut!==null?ut.x:0,Kt=ut!==null?ut.y:0;w.setTexture2D(P,0),A.copyTexSubImage2D(A.TEXTURE_2D,At,0,0,Ht,Kt,ht,Pt),L.unbindTexture()},this.copyTextureToTexture=function(P,ut,At=null,vt=null,ht=0){P.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),vt=arguments[0]||null,P=arguments[1],ut=arguments[2],ht=arguments[3]||0,At=null);let Pt,Ht,Kt,qt,re,se,Yt,pe,we,Ee=P.isCompressedTexture?P.mipmaps[ht]:P.image;At!==null?(Pt=At.max.x-At.min.x,Ht=At.max.y-At.min.y,Kt=At.isBox3?At.max.z-At.min.z:1,qt=At.min.x,re=At.min.y,se=At.isBox3?At.min.z:0):(Pt=Ee.width,Ht=Ee.height,Kt=Ee.depth||1,qt=0,re=0,se=0),vt!==null?(Yt=vt.x,pe=vt.y,we=vt.z):(Yt=0,pe=0,we=0);let Ie=Zt.convert(ut.format),Me=Zt.convert(ut.type),jt;ut.isData3DTexture?(w.setTexture3D(ut,0),jt=A.TEXTURE_3D):ut.isDataArrayTexture||ut.isCompressedArrayTexture?(w.setTexture2DArray(ut,0),jt=A.TEXTURE_2D_ARRAY):(w.setTexture2D(ut,0),jt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,ut.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,ut.unpackAlignment);let pn=A.getParameter(A.UNPACK_ROW_LENGTH),Ae=A.getParameter(A.UNPACK_IMAGE_HEIGHT),hn=A.getParameter(A.UNPACK_SKIP_PIXELS),sn=A.getParameter(A.UNPACK_SKIP_ROWS),Ve=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ee.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ee.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,qt),A.pixelStorei(A.UNPACK_SKIP_ROWS,re),A.pixelStorei(A.UNPACK_SKIP_IMAGES,se);let Tn=P.isDataArrayTexture||P.isData3DTexture,ye=ut.isDataArrayTexture||ut.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Ze=Q.get(P),zi=Q.get(ut),Ge=Q.get(Ze.__renderTarget),Xn=Q.get(zi.__renderTarget);L.bindFramebuffer(A.READ_FRAMEBUFFER,Ge.__webglFramebuffer),L.bindFramebuffer(A.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let un=0;un<Kt;un++)Tn&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Q.get(P).__webglTexture,ht,se+un),P.isDepthTexture?(ye&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Q.get(ut).__webglTexture,ht,we+un),A.blitFramebuffer(qt,re,Pt,Ht,Yt,pe,Pt,Ht,A.DEPTH_BUFFER_BIT,A.NEAREST)):ye?A.copyTexSubImage3D(jt,ht,Yt,pe,we+un,qt,re,Pt,Ht):A.copyTexSubImage2D(jt,ht,Yt,pe,we+un,qt,re,Pt,Ht);L.bindFramebuffer(A.READ_FRAMEBUFFER,null),L.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ye?P.isDataTexture||P.isData3DTexture?A.texSubImage3D(jt,ht,Yt,pe,we,Pt,Ht,Kt,Ie,Me,Ee.data):ut.isCompressedArrayTexture?A.compressedTexSubImage3D(jt,ht,Yt,pe,we,Pt,Ht,Kt,Ie,Ee.data):A.texSubImage3D(jt,ht,Yt,pe,we,Pt,Ht,Kt,Ie,Me,Ee):P.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ht,Yt,pe,Pt,Ht,Ie,Me,Ee.data):P.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ht,Yt,pe,Ee.width,Ee.height,Ie,Ee.data):A.texSubImage2D(A.TEXTURE_2D,ht,Yt,pe,Pt,Ht,Ie,Me,Ee);A.pixelStorei(A.UNPACK_ROW_LENGTH,pn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ae),A.pixelStorei(A.UNPACK_SKIP_PIXELS,hn),A.pixelStorei(A.UNPACK_SKIP_ROWS,sn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ve),ht===0&&ut.generateMipmaps&&A.generateMipmap(jt),L.unbindTexture()},this.copyTextureToTexture3D=function(P,ut,At=null,vt=null,ht=0){return P.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),At=arguments[0]||null,vt=arguments[1]||null,P=arguments[2],ut=arguments[3],ht=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,ut,At,vt,ht)},this.initRenderTarget=function(P){Q.get(P).__webglFramebuffer===void 0&&w.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?w.setTextureCube(P,0):P.isData3DTexture?w.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?w.setTexture2DArray(P,0):w.setTexture2D(P,0),L.unbindTexture()},this.resetState=function(){T=0,C=0,_=null,L.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var Vs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ki=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var mc=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=En,c=En,u,f){super(null,o,a,l,h,c,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new be,mu=new be,So=[],gu=new xi,mx=new be,gr=new Qt,xr=new Di,Vn=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),gu.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),xr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),mu.multiplyMatrices(n,Rs),gr.matrixWorld=mu,gr.raycast(t,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,e.push(l)}So.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mc(new Float32Array(s*this.count),s,this.count,Vc,Zn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ns=class extends yi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zo=new X,jo=new X,xu=new be,yr=new Ho,_o=new Di,ll=new X,yu=new X,gc=class extends ln{constructor(t=new ue,e=new ns){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Zo.fromBufferAttribute(e,s-1),jo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Zo.distanceTo(jo);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;xu.copy(s).invert(),yr.copy(t.ray).applyMatrix4(xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=h){let m=c.getX(x),E=c.getX(x+1),S=Eo(this,t,yr,l,m,E);S&&e.push(S)}if(this.isLineLoop){let x=c.getX(g-1),p=c.getX(d),m=Eo(this,t,yr,l,x,p);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=h){let m=Eo(this,t,yr,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Eo(this,t,yr,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Eo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Zo.fromBufferAttribute(o,s),jo.fromBufferAttribute(o,r),e.distanceSqToSegment(Zo,jo,ll,yu)>n)return;ll.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ll);if(!(l<t.near||l>t.far))return{distance:l,point:yu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Au=new X,vu=new X,Gs=class extends gc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Au.fromBufferAttribute(e,s),vu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Au.distanceTo(vu);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qo=class extends xn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],f=n[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new It:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new X,s=[],r=[],o=[],a=new X,l=new be;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new X)}r[0]=new X,o[0]=new X;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(en(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(en(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cr=class extends In{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xc=class extends Cr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let f=(o-r)/h-(a-r)/(h+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+u)+(l-a)/u;f*=c,d*=c,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wo=new X,cl=new Kc,hl=new Kc,ul=new Kc,Pr=class extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(wo.subVectors(s[0],s[1]).add(s[0]),h=wo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=wo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(c),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),cl.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,g,x,p),hl.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,g,x,p),ul.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,g,x,p)}else this.curveType==="catmullrom"&&(cl.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),hl.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),ul.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return n.set(cl.calc(l),hl.calc(l),ul.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function gx(i,t){let e=1-i;return e*e*t}function xx(i,t){return 2*(1-i)*i*t}function yx(i,t){return i*i*t}function br(i,t,e,n){return gx(i,t)+xx(i,e)+yx(i,n)}function Ax(i,t){let e=1-i;return e*e*e*t}function vx(i,t){let e=1-i;return 3*e*e*i*t}function Mx(i,t){return 3*(1-i)*i*i*t}function bx(i,t){return i*i*i*t}function Sr(i,t,e,n,s){return Ax(i,t)+vx(i,e)+Mx(i,n)+bx(i,s)}var $o=class extends In{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yc=class extends In{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y),Sr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends In{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends In{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends In{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends In{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Mu(a,l.x,h.x,c.x,u.x),Mu(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},sa=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:Pr,CubicBezierCurve:$o,CubicBezierCurve3:yc,EllipseCurve:Cr,LineCurve:ta,LineCurve3:Ac,QuadraticBezierCurve:ea,QuadraticBezierCurve3:na,SplineCurve:ia}),vc=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sa[s.type]().fromJSON(s))}return this}},Ws=class extends vc{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ea(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new $o(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let h=new Cr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ra=class i extends ue{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=en(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,u=new X,f=new It,d=new X,g=new X,x=new X,p=0,m=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:p=t[E+1].x-t[E].x,m=t[E+1].y-t[E].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[E+1].x-t[E].x,m=t[E+1].y-t[E].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let E=0;E<=e;E++){let S=n+E*c*s,b=Math.sin(S),B=Math.cos(S);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*b,u.y=t[T].y,u.z=t[T].x*B,o.push(u.x,u.y,u.z),f.x=E/e,f.y=T/(t.length-1),a.push(f.x,f.y);let C=l[3*T+0]*b,_=l[3*T+1],v=l[3*T+0]*B;h.push(C,_,v)}}for(let E=0;E<e;E++)for(let S=0;S<t.length-1;S++){let b=S+E*t.length,B=b,T=b+t.length,C=b+t.length+1,_=b+1;r.push(B,T,_),r.push(C,_,T)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var oa=class i extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new X,c=new It;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[f]/t+1)/2,c.y=(o[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},De=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;E(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function E(){let b=new X,B=new X,T=0,C=(e-t)/n;for(let _=0;_<=r;_++){let v=[],y=_/r,I=y*(e-t)+t;for(let H=0;H<=s;H++){let j=H/s,ot=j*l+a,et=Math.sin(ot),z=Math.cos(ot);B.x=I*et,B.y=-y*n+p,B.z=I*z,u.push(B.x,B.y,B.z),b.set(et,C,z).normalize(),f.push(b.x,b.y,b.z),d.push(j,1-y),v.push(g++)}x.push(v)}for(let _=0;_<s;_++)for(let v=0;v<r;v++){let y=x[v][_],I=x[v+1][_],H=x[v+1][_+1],j=x[v][_+1];(t>0||v!==0)&&(c.push(y,I,j),T+=3),(e>0||v!==r-1)&&(c.push(I,H,j),T+=3)}h.addGroup(m,T,0),m+=T}function S(b){let B=g,T=new It,C=new X,_=0,v=b===!0?t:e,y=b===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;let I=g;for(let H=0;H<=s;H++){let ot=H/s*l+a,et=Math.cos(ot),z=Math.sin(ot);C.x=v*z,C.y=p*y,C.z=v*et,u.push(C.x,C.y,C.z),f.push(0,y,0),T.x=et*.5+.5,T.y=z*.5*y+.5,d.push(T.x,T.y),g++}for(let H=0;H<s;H++){let j=B+H,ot=I+H;b===!0?c.push(ot,ot+1,j):c.push(ot+1,ot,j),_+=3}h.addGroup(m,_,b===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fi=class i extends De{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},aa=class i extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let S=new X,b=new X,B=new X;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],b),d(e[T+2],B),l(S,b,B,E)}function l(E,S,b,B){let T=B+1,C=[];for(let _=0;_<=T;_++){C[_]=[];let v=E.clone().lerp(b,_/T),y=S.clone().lerp(b,_/T),I=T-_;for(let H=0;H<=I;H++)H===0&&_===T?C[_][H]=v:C[_][H]=v.clone().lerp(y,H/I)}for(let _=0;_<T;_++)for(let v=0;v<2*(T-_)-1;v++){let y=Math.floor(v/2);v%2===0?(f(C[_][y+1]),f(C[_+1][y]),f(C[_][y])):(f(C[_][y+1]),f(C[_+1][y+1]),f(C[_+1][y]))}}function h(E){let S=new X;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(E),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function c(){let E=new X;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];let b=p(E)/2/Math.PI+.5,B=m(E)/Math.PI+.5;o.push(b,1-B)}g(),u()}function u(){for(let E=0;E<o.length;E+=6){let S=o[E+0],b=o[E+2],B=o[E+4],T=Math.max(S,b,B),C=Math.min(S,b,B);T>.9&&C<.1&&(S<.2&&(o[E+0]+=1),b<.2&&(o[E+2]+=1),B<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,S){let b=E*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function g(){let E=new X,S=new X,b=new X,B=new X,T=new It,C=new It,_=new It;for(let v=0,y=0;v<r.length;v+=9,y+=6){E.set(r[v+0],r[v+1],r[v+2]),S.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),T.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),_.set(o[y+4],o[y+5]),B.copy(E).add(S).add(b).divideScalar(3);let I=p(B);x(T,y+0,E,I),x(C,y+2,S,I),x(_,y+4,b,I)}}function x(E,S,b,B){B<0&&E.x===1&&(o[S]=E.x-1),b.x===0&&b.z===0&&(o[S]=B/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},qs=class i extends aa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ai=class extends Ws{constructor(t){super(t),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ws().fromJSON(s))}return this}},Sx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ku(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,u,f,d;if(n&&(r=Rx(i,t,r,e)),i.length>80*e){a=h=i[0],l=c=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>h&&(h=u),f>c&&(c=f);d=Math.max(h-a,c-l),d=d!==0?32767/d:0}return Ir(r,o,e,a,l,d,0),o}};function Ku(i,t,e,n,s){let r,o;if(s===Bx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=bu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=bu(r,i[r],i[r+1],o);return o&&pa(o,o.next)&&(Ur(o),o=o.next),o}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pa(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ux(i,n,s,r);let a=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?Ex(i,n,s,r):_x(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Ur(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=wx(is(i),t,e),Ir(i,t,e,n,s,r,2)):o===2&&Tx(i,t,e,n,s,r):Ir(is(i),t,e,n,s,r,1);break}}}function _x(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,c=s<r?s<o?s:o:r<o?r:o,u=a<l?a<h?a:h:l<h?l:h,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>h?a:h:l>h?l:h,g=n.next;for(;g!==t;){if(g.x>=c&&g.x<=f&&g.y>=u&&g.y<=d&&Ps(s,a,r,l,o,h,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ex(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,u=r.y,f=o.y,d=a<l?a<h?a:h:l<h?l:h,g=c<u?c<f?c:f:u<f?u:f,x=a>l?a>h?a:h:l>h?l:h,p=c>u?c>f?c:f:u>f?u:f,m=Mc(d,g,t,e,n),E=Mc(x,p,t,e,n),S=i.prevZ,b=i.nextZ;for(;S&&S.z>=m&&b&&b.z<=E;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&Ps(a,c,l,u,h,f,S.x,S.y)&&Oe(S.prev,S,S.next)>=0||(S=S.prevZ,b.x>=d&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Ps(a,c,l,u,h,f,b.x,b.y)&&Oe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&Ps(a,c,l,u,h,f,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;b&&b.z<=E;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Ps(a,c,l,u,h,f,b.x,b.y)&&Oe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!pa(s,r)&&Yu(s,n,n.next,r)&&Lr(s,r)&&Lr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ur(n),Ur(n.next),n=i=r),n=n.next}while(n!==i);return is(n)}function Tx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kx(o,a)){let l=Zu(o,a);o=is(o,o.next),l=is(l,l.next),Ir(o,t,e,n,s,r,0),Ir(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rx(i,t,e,n){let s=[],r,o,a,l,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=Ku(i,a,l,n,!1),h===h.next&&(h.steiner=!0),s.push(Dx(h));for(s.sort(Cx),r=0;r<s.length;r++)e=Px(s[r],e);return e}function Cx(i,t){return i.x-t.x}function Px(i,t){let e=Ix(i,t);if(!e)return t;let n=Zu(e,i);return is(n,n.next),is(e,e.next)}function Ix(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ps(o<h?r:n,o,l,h,o<h?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Lr(e,i)&&(u<c||u===c&&(e.x>s.x||e.x===s.x&&Lx(s,e)))&&(s=e,c=u)),e=e.next;while(e!==a);return s}function Lx(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Ux(i,t,e,n){let s=i;do s.z===0&&(s.z=Mc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nx(s)}function Nx(i){let t,e,n,s,r,o,a,l,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(l=h;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function Mc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ps(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function kx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fx(i,t)&&(Lr(i,t)&&Lr(t,i)&&Ox(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||pa(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pa(i,t){return i.x===t.x&&i.y===t.y}function Yu(i,t,e,n){let s=Ro(Oe(i,t,e)),r=Ro(Oe(i,t,n)),o=Ro(Oe(e,n,i)),a=Ro(Oe(e,n,t));return!!(s!==r&&o!==a||s===0&&To(i,e,t)||r===0&&To(i,n,t)||o===0&&To(e,i,n)||a===0&&To(e,t,n))}function To(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ro(i){return i>0?1:i<0?-1:0}function Fx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Ox(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zu(i,t){let e=new bc(i.i,i.x,i.y),n=new bc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bu(i,t,e,n){let s=new bc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _r=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Su(t),_u(n,t);let o=t.length;e.forEach(Su);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_u(n,e[l]);let a=Sx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Su(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Oi=class i extends ue{constructor(t=new Ai([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:zx,S,b=!1,B,T,C,_;m&&(S=m.getSpacedPoints(c),b=!0,f=!1,B=m.computeFrenetFrames(c,!1),T=new X,C=new X,_=new X),f||(p=0,d=0,g=0,x=0);let v=a.extractPoints(h),y=v.shape,I=v.holes;if(!_r.isClockWise(y)){y=y.reverse();for(let R=0,K=I.length;R<K;R++){let A=I[R];_r.isClockWise(A)&&(I[R]=A.reverse())}}let j=_r.triangulateShape(y,I),ot=y;for(let R=0,K=I.length;R<K;R++){let A=I[R];y=y.concat(A)}function et(R,K,A){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(K,A)}let z=y.length,it=j.length;function J(R,K,A){let O,U,F,L=R.x-K.x,V=R.y-K.y,Q=A.x-R.x,w=A.y-R.y,M=L*L+V*V,k=L*w-V*Q;if(Math.abs(k)>Number.EPSILON){let nt=Math.sqrt(M),lt=Math.sqrt(Q*Q+w*w),at=K.x-V/nt,bt=K.y+L/nt,pt=A.x-w/lt,xt=A.y+Q/lt,Tt=((pt-at)*w-(xt-bt)*Q)/(L*w-V*Q);O=at+L*Tt-R.x,U=bt+V*Tt-R.y;let _t=O*O+U*U;if(_t<=2)return new It(O,U);F=Math.sqrt(_t/2)}else{let nt=!1;L>Number.EPSILON?Q>Number.EPSILON&&(nt=!0):L<-Number.EPSILON?Q<-Number.EPSILON&&(nt=!0):Math.sign(V)===Math.sign(w)&&(nt=!0),nt?(O=-V,U=L,F=Math.sqrt(M)):(O=L,U=V,F=Math.sqrt(M/2))}return new It(O/F,U/F)}let yt=[];for(let R=0,K=ot.length,A=K-1,O=R+1;R<K;R++,A++,O++)A===K&&(A=0),O===K&&(O=0),yt[R]=J(ot[R],ot[A],ot[O]);let Y=[],ct,q=yt.concat();for(let R=0,K=I.length;R<K;R++){let A=I[R];ct=[];for(let O=0,U=A.length,F=U-1,L=O+1;O<U;O++,F++,L++)F===U&&(F=0),L===U&&(L=0),ct[O]=J(A[O],A[F],A[L]);Y.push(ct),q=q.concat(ct)}for(let R=0;R<p;R++){let K=R/p,A=d*Math.cos(K*Math.PI/2),O=g*Math.sin(K*Math.PI/2)+x;for(let U=0,F=ot.length;U<F;U++){let L=et(ot[U],yt[U],O);$(L.x,L.y,-A)}for(let U=0,F=I.length;U<F;U++){let L=I[U];ct=Y[U];for(let V=0,Q=L.length;V<Q;V++){let w=et(L[V],ct[V],O);$(w.x,w.y,-A)}}}let st=g+x;for(let R=0;R<z;R++){let K=f?et(y[R],q[R],st):y[R];b?(C.copy(B.normals[0]).multiplyScalar(K.x),T.copy(B.binormals[0]).multiplyScalar(K.y),_.copy(S[0]).add(C).add(T),$(_.x,_.y,_.z)):$(K.x,K.y,0)}for(let R=1;R<=c;R++)for(let K=0;K<z;K++){let A=f?et(y[K],q[K],st):y[K];b?(C.copy(B.normals[R]).multiplyScalar(A.x),T.copy(B.binormals[R]).multiplyScalar(A.y),_.copy(S[R]).add(C).add(T),$(_.x,_.y,_.z)):$(A.x,A.y,u/c*R)}for(let R=p-1;R>=0;R--){let K=R/p,A=d*Math.cos(K*Math.PI/2),O=g*Math.sin(K*Math.PI/2)+x;for(let U=0,F=ot.length;U<F;U++){let L=et(ot[U],yt[U],O);$(L.x,L.y,u+A)}for(let U=0,F=I.length;U<F;U++){let L=I[U];ct=Y[U];for(let V=0,Q=L.length;V<Q;V++){let w=et(L[V],ct[V],O);b?$(w.x,w.y+S[c-1].y,S[c-1].x+A):$(w.x,w.y,u+A)}}}N(),D();function N(){let R=s.length/3;if(f){let K=0,A=z*K;for(let O=0;O<it;O++){let U=j[O];gt(U[2]+A,U[1]+A,U[0]+A)}K=c+p*2,A=z*K;for(let O=0;O<it;O++){let U=j[O];gt(U[0]+A,U[1]+A,U[2]+A)}}else{for(let K=0;K<it;K++){let A=j[K];gt(A[2],A[1],A[0])}for(let K=0;K<it;K++){let A=j[K];gt(A[0]+z*c,A[1]+z*c,A[2]+z*c)}}n.addGroup(R,s.length/3-R,0)}function D(){let R=s.length/3,K=0;tt(ot,K),K+=ot.length;for(let A=0,O=I.length;A<O;A++){let U=I[A];tt(U,K),K+=U.length}n.addGroup(R,s.length/3-R,1)}function tt(R,K){let A=R.length;for(;--A>=0;){let O=A,U=A-1;U<0&&(U=R.length-1);for(let F=0,L=c+p*2;F<L;F++){let V=z*F,Q=z*(F+1),w=K+O+V,M=K+U+V,k=K+U+Q,nt=K+O+Q;dt(w,M,k,nt)}}}function $(R,K,A){l.push(R),l.push(K),l.push(A)}function gt(R,K,A){Et(R),Et(K),Et(A);let O=s.length/3,U=E.generateTopUV(n,s,O-3,O-2,O-1);Mt(U[0]),Mt(U[1]),Mt(U[2])}function dt(R,K,A,O){Et(R),Et(K),Et(O),Et(K),Et(A),Et(O);let U=s.length/3,F=E.generateSideWallUV(n,s,U-6,U-3,U-2,U-1);Mt(F[0]),Mt(F[1]),Mt(F[3]),Mt(F[1]),Mt(F[2]),Mt(F[3])}function Et(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function Mt(R){r.push(R.x),r.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sa[s.type]().fromJSON(s)),new i(n,t.options)}},zx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new It(r,o),new It(a,l),new It(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new It(o,1-l),new It(h,1-u),new It(f,1-g),new It(x,1-m)]:[new It(a,1-l),new It(c,1-u),new It(d,1-g),new It(p,1-m)]}};function Hx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vi=class i extends aa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Qn=class i extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new X,f=new X,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let E=[],S=m/n,b=0;m===0&&o===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let B=0;B<=e;B++){let T=B/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(T+b,1-S),E.push(h++)}c.push(E)}for(let m=0;m<n;m++)for(let E=0;E<e;E++){let S=c[m][E+1],b=c[m][E],B=c[m+1][E],T=c[m+1][E+1];(m!==0||o>0)&&d.push(S,b,T),(m!==n-1||l<Math.PI)&&d.push(b,B,T)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var la=class i extends ue{constructor(t=new na(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,l=new X,h=new It,c=new X,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function x(){for(let S=0;S<e;S++)p(S);p(r===!1?e:0),E(),m()}function p(S){c=t.getPointAt(S/e,c);let b=o.normals[S],B=o.binormals[S];for(let T=0;T<=s;T++){let C=T/s*Math.PI*2,_=Math.sin(C),v=-Math.cos(C);l.x=v*b.x+_*B.x,l.y=v*b.y+_*B.y,l.z=v*b.z+_*B.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=e;S++)for(let b=1;b<=s;b++){let B=(s+1)*(S-1)+(b-1),T=(s+1)*S+(b-1),C=(s+1)*S+b,_=(s+1)*(S-1)+b;g.push(B,T,_),g.push(T,C,_)}}function E(){for(let S=0;S<=e;S++)for(let b=0;b<=s;b++)h.x=S/e,h.y=b/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var vn=class extends yi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xe=class extends yi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Co(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vh:r=t,a=2*e-n;break;case Mh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:o=t,l=2*n-e;break;case Mh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,E=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-d)*p+(1.5+d)*x+.5*g,b=d*p-d*x;for(let B=0;B!==a;++B)r[B]=m*o[c+B]+E*o[h+B]+S*o[l+B]+b*o[u+B];return r}},_c=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),u=1-c;for(let f=0;f!==a;++f)r[f]=o[h+f]*u+o[l+f]*c;return r}},Ec=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Co(e,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Co(t.times,Array),values:Co(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case jl:e=this.InterpolantFactoryMethodLinear;break;case Ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Vx(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=jl;var ss=class extends Gn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ko;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Gn{};wc.prototype.ValueTypeName="color";var Tc=class extends Gn{};Tc.prototype.ValueTypeName="number";var Rc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)yn.slerpFlat(r,0,o,h-a,o,h,l);return r}},ca=class extends Gn{InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Gn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ko;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends Gn{};Cc.prototype.ValueTypeName="vector";var Pc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],g=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null}}},Gx=new Pc,Ic=class{constructor(t){this.manager=t!==void 0?t:Gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Bi=class extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fl=new be,Eu=new X,wu=new X,Lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wu),e.updateMatrixWorld(),fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Uc=class extends Lc{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Uc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Yc="\\[\\]\\.:\\/",Wx=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",qx="[^"+Yc.replace("\\.","")+"]",Xx=/((?:WC+[\/:])*)/.source.replace("WC",Zc),Jx=/(WCOD+)?/.source.replace("WCOD",qx),Kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),Yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),Zx=new RegExp("^"+Xx+Jx+Kx+Yx+"$"),jx=["material","materials","bones","map"],Nc=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(t){let e=Zx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Nc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ly=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dc);var kt={half:5.2,lane:1.85,verge:11,step:1},Dr=[[0,250],[250,262],[470,228],[598,112],[626,-60],[560,-220],[400,-296],[160,-318],[-100,-306],[-330,-258],[-478,-128],[-528,50],[-440,206],[-240,258]];function Qx(i,t,e,n,s){let o=(E,S)=>Math.pow(Math.hypot(S[0]-E[0],S[1]-E[1]),.5)||1e-4,l=0+o(i,t),h=l+o(t,e),c=h+o(e,n),u=l+(h-l)*s,f=(E,S,b,B)=>[(E[0]*(B-u)+S[0]*(u-b))/(B-b),(E[1]*(B-u)+S[1]*(u-b))/(B-b)],d=f(i,t,0,l),g=f(t,e,l,h),x=f(e,n,h,c),p=f(d,g,0,h),m=f(g,x,l,c);return f(p,m,l,h)}function $x(i){return 318+18*Math.sin(i/105)+8*Math.sin(i/41+1)}function ty(i){return 700+22*Math.sin(i/85)+9*Math.sin(i/33)}function ey(i){return-150+14*Math.sin(i/38)}var js={x:-548,z:52,rx:92,rz:58};function Ln(i,t){let e=Math.min($x(i)-t,ty(t)-i);t>110&&(e=Math.min(e,Math.abs(i-ey(t))-13*Math.min(1,(t-110)/30)));let n=Math.hypot((i-js.x)/js.rx,(t-js.z)/js.rz);return e=Math.min(e,(n-1)*Math.min(js.rx,js.rz)),e}function ma(i,t){let e=i*374761393+t*668265263|0;return e=(e^e>>>13)*1274126177|0,((e^e>>>16)>>>0)/4294967296}function ny(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=ma(e,n),h=ma(e+1,n),c=ma(e,n+1),u=ma(e+1,n+1);return l+(h-l)*o+(c-l)*a+(l-h-c+u)*o*a}function fe(i,t){let e=0,n=.5,s=1;for(let r=0;r<4;r++)e+=n*ny(i*s,t*s),n*=.5,s*=2.03;return e}var te=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function ju(i,t){let e=Ln(i,t);if(e<0)return Math.max(-7,-.25+e*.09);let n=1+6.5*te(160,-260,t),s=(fe(i/170,t/170)-.35)*26*te(10,160,e)*(.35+.65*te(200,-350,t)),r=te(0,34,e);return Math.max(.15,.15+(n+Math.max(0,s)-.15)*r)}function Qu(){let i=Dr.length,t=[];for(let _=0;_<i;_++){let v=Dr[(_-1+i)%i],y=Dr[_],I=Dr[(_+1)%i],H=Dr[(_+2)%i];for(let j=0;j<200;j++)t.push(Qx(v,y,I,H,j/200))}let e=[0];for(let _=1;_<=t.length;_++){let v=t[_-1],y=t[_%t.length];e.push(e[_-1]+Math.hypot(y[0]-v[0],y[1]-v[1]))}let n=e[e.length-1],s=Math.floor(n/kt.step),r=new Float32Array(s),o=new Float32Array(s),a=0;for(let _=0;_<s;_++){let v=_*n/s;for(;e[a+1]<v;)a++;let y=(v-e[a])/(e[a+1]-e[a]),I=t[a],H=t[(a+1)%t.length];r[_]=I[0]+(H[0]-I[0])*y,o[_]=I[1]+(H[1]-I[1])*y}let l=n/s,h=new Float32Array(s),c=new Float32Array(s),u=new Float32Array(s);for(let _=0;_<s;_++){let v=(_-1+s)%s,y=(_+1)%s,I=r[y]-r[v],H=o[y]-o[v],j=Math.hypot(I,H);h[_]=I/j,c[_]=H/j}for(let _=0;_<s;_++){let v=(_-3+s)%s,y=(_+3)%s,I=Math.atan2(c[y],h[y])-Math.atan2(c[v],h[v]);for(;I>Math.PI;)I-=2*Math.PI;for(;I<-Math.PI;)I+=2*Math.PI;u[_]=I/(6*l)}let f=new Uint8Array(s);for(let _=0;_<s;_++){let v=-c[_],y=h[_];for(let I of[-kt.half,0,kt.half])Ln(r[_]+v*I,o[_]+y*I)<3&&(f[_]=1)}let d=new Uint8Array(s);for(let _=0;_<s;_++)if(f[_])for(let v=-14;v<=14;v++)d[(_+v+s)%s]=1;let g=new Float32Array(s);for(let _=0;_<s;_++){let v=ju(r[_],o[_]);g[_]=Math.max(.9,Math.min(v,1+6.5*te(160,-260,o[_])+2))}let x=new Float32Array(s).fill(1e9);for(let _=0;_<s;_++)if(d[_])for(let v=-80;v<=80;v++){let y=(_+v+s)%s;x[y]=Math.min(x[y],Math.abs(v))}let p=new Float32Array(s);for(let _=0;_<s;_++)p[_]=Math.max(d[_]?3.6:g[_],3.6-.05*x[_]);for(let _=0;_<3;_++){let v=new Float32Array(s),y=25;for(let I=0;I<s;I++){let H=0;for(let j=-y;j<=y;j++)H+=p[(I+j+s)%s];v[I]=H/(2*y+1)}p=v}let m={N:s,LEN:n,ds:l,X:r,Z:o,TX:h,TZ:c,Y:p,CU:u,BR:d},E=20,S=-1e3,b=-800,B=100,T=80,C=new Map;for(let _=0;_<s;_++){let v=Math.floor((r[_]-S)/E)+Math.floor((o[_]-b)/E)*B;C.has(v)||C.set(v,[]),C.get(v).push(_)}return m.nearest=(_,v,y=2)=>{let I=Math.floor((_-S)/E),H=Math.floor((v-b)/E),j=-1,ot=1e18;for(let et=0;et<=y;et++){for(let z=-et;z<=et;z++)for(let it=-et;it<=et;it++){if(Math.max(Math.abs(z),Math.abs(it))!==et)continue;let J=C.get(I+z+(H+it)*B);if(J)for(let yt of J){let Y=(r[yt]-_)**2+(o[yt]-v)**2;Y<ot&&(ot=Y,j=yt)}}if(j>=0&&Math.sqrt(ot)<et*E)break}return j<0?{i:-1,d:1e9}:{i:j,d:Math.sqrt(ot)}},m.track=(_,v,y)=>{let I=y,H=1e18;for(let j=-40;j<=40;j++){let ot=(y+j+s)%s,et=(r[ot]-_)**2+(o[ot]-v)**2;et<H&&(H=et,I=ot)}return I},m.frame=(_,v,y)=>{let I=_-r[y],H=v-o[y];return{lat:I*-c[y]+H*h[y],lon:I*h[y]+H*c[y]}},m.at=(_,v=0)=>{_=(_%n+n)%n;let y=_/l,I=Math.floor(y)%s,H=(I+1)%s,j=y-Math.floor(y),ot=r[I]+(r[H]-r[I])*j,et=o[I]+(o[H]-o[I])*j,z=h[I]+(h[H]-h[I])*j,it=c[I]+(c[H]-c[I])*j,J=Math.hypot(z,it);return{x:ot-it/J*v,z:et+z/J*v,y:p[I]+(p[H]-p[I])*j,tx:z/J,tz:it/J,i:I}},m}function as(i,t,e){let n=ju(t,e),s=i.nearest(t,e,3);if(s.i<0)return n;let r=i.Y[s.i],o=te(kt.half+5,kt.half+30,s.d);if(i.BR[s.i]&&n<r-1)return s.d<kt.half+3?Math.min(n,r-4):n;let a=r-.32-.25*te(kt.half+1,kt.half+5,s.d);return a+(n-a)*o}function _e(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ue,h=0;for(let c=0;c<i.length;++c){let u=i[c],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+c);c+=i[f].attributes.position.count}l.setIndex(u)}for(let c in r){let u=$u(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[c].length;++x)d.push(o[c][x][f]);let g=$u(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function $u(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Be(o,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=c.count;f<d;f++)for(let g=0;g<e;g++){let x=c.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var tf={day:{zen:3112912,hor:13626099,low:1007494,sun:16774112,sunI:2.7,hemiS:13625599,hemiG:11050104,hemiI:1.05,fog:13493998,dir:[-.45,.72,.35],sea:1478827,exp:1},sunset:{zen:3825576,hor:16762255,low:2377582,sun:16756848,sunI:2.3,hemiS:16765616,hemiG:7166544,hemiI:.85,fog:15976098,dir:[-.75,.2,.62],sea:2781072,exp:1}},kr=new $t,Pe=i=>(kr.set(i),[kr.r,kr.g,kr.b]);function xa(i,t){let e=i.attributes.position.count,n=new Float32Array(e*3),s=Pe(t);for(let r=0;r<e;r++)n.set(s,r*3);return i.setAttribute("color",new Be(n,3)),i}function He(i,t){return i=i.index?i.toNonIndexed():i,i.attributes.uv&&i.deleteAttribute("uv"),i.attributes.uv1&&i.deleteAttribute("uv1"),i.computeVertexNormals(),xa(i,t)}function Gt(i,t,e,n,s,r,o,a=0){let l=new qe(i,t,e);return a&&l.rotateY(a),l.translate(n,s,r),He(l,o)}function ya(i,t,e,n,s,r,o,a){let l=new De(i,t,e,n);return l.translate(s,r,o),He(l,a)}function $n(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var ef=4;function nf(i){ef=i}function Un(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Qo(s);return r.colorSpace=an,r.anisotropy=ef,n&&(r.wrapS=r.wrapT=Er),r}function ga(i,t){let e=[],s=t,r=.6+i()*1.4,o=new De(.16,.3,s,7,7,!0),a=o.attributes.position;for(let d=0;d<a.count;d++){let g=a.getY(d)+s/2,x=g/s;a.setX(d,a.getX(d)+r*x*x),a.setY(d,g);let p=Math.abs(g*2.2%1-.5)<.12?.9:1;a.setX(d,a.getX(d)*p+(1-p)*r*x*x),a.setZ(d,a.getZ(d)*p)}let l=He(o,9071178);{let d=l.attributes.color,g=l.attributes.position;for(let x=0;x<d.count;x++){let p=.82+.25*Math.abs(Math.sin(g.getY(x)*7));d.setXYZ(x,d.getX(x)*p,d.getY(x)*p,d.getZ(x)*p)}}let h=new X(r,s,0),c=[],u=8;for(let d=0;d<u;d++){let g=d/u*Math.PI*2+i()*.4,x=3.2+i()*1.2,p=.8+i()*.7,m=[],E=6;for(let _=0;_<=E;_++){let v=_/E,y=x*v,I=Math.sin(v*Math.PI*.55)*.9-p*v*v*1.6,H=.5*Math.sin(Math.PI*Math.min(1,v*1.15))+.05,j=Math.cos(g)*y,ot=Math.sin(g)*y,et=-Math.sin(g)*H,z=Math.cos(g)*H;m.push([h.x+j-et,h.y+I-.05,h.z+ot-z],[h.x+j,h.y+I+.12*H,h.z+ot],[h.x+j+et,h.y+I-.05,h.z+ot+z])}let S=[],b=[],B=Pe(4165434),T=Pe(7319109);for(let _=0;_<E;_++)for(let[v,y]of[[0,1],[1,2]]){let I=m[_*3+v],H=m[_*3+y],j=m[(_+1)*3+v],ot=m[(_+1)*3+y];S.push(...I,...j,...H,...H,...j,...ot);let et=v?B:T;for(let z=0;z<6;z++)b.push(...et)}let C=new ue;C.setAttribute("position",new Jt(S,3)),C.setAttribute("color",new Jt(b,3)),C.computeVertexNormals(),c.push(C)}let f=new vi(.32,0);return f.translate(h.x,h.y-.25,h.z),c.push(He(f,7031338)),{trunk:l,fronds:_e(c)}}function jc(i,t,e,n,s,r,o="both",a){for(let c=0;c<s;c++){let u=n+1.5+c*3.1,f=a||Math.max(1,Math.floor(t/3.2));for(let d=0;d<f;d++){let g=-t/2+(d+.5)*t/f;i.push(Gt(1.1,1.25,.08,g,u,e/2+.03,r)),o==="both"&&i.push(Gt(1.1,1.25,.08,g,u,-e/2-.03,r))}}}function iy(){let i=[];return i.push(Gt(12,3.2,8,0,1.6,0,16184300),Gt(8,3,7,-1.6,4.7,-.3,16184300),Gt(12.6,.25,8.6,0,3.25,0,14736336),Gt(8.6,.3,7.6,-1.6,6.3,-.3,14736336)),i.push(Gt(5,2.2,.1,2.5,1.5,4.03,2310479),Gt(3.6,2,.1,-3.5,1.5,4.03,2310479),Gt(6.5,1.8,.1,-1.6,4.6,3.23,2310479),Gt(2.2,1.8,.1,2.6,4.6,-3.83,2310479)),i.push(Gt(4.2,.9,.06,2.4,3.85,4.15,10474458)),i.push(Gt(7,.35,4,2,.18,6.4,16184300),Gt(6.2,.1,3.2,2,.38,6.4,3127248)),i.push(Gt(1.2,2.2,.12,-6.01+.7,1.2,4.05,9067066)),_e(i)}function sy(){let i=[];i.push(Gt(10,5.6,8,0,2.8,0,15984335));let s=new Fi(7.6,2.6,4,1);s.rotateY(Math.PI/4),s.scale(1,1,.8),s.translate(0,6.9,0),i.push(He(s,12607550)),jc(i,10,8,0,2,2899526,"both",3);for(let r of[-3.33,0,3.33])for(let o of[1.5,4.6])i.push(Gt(.32,1.4,.1,r-.75,o,4.08,96133),Gt(.32,1.4,.1,r+.75,o,4.08,96133));return i.push(Gt(1.3,2.3,.14,0,1.15,4.06,8014635)),i.push(Gt(5,.3,3.5,6.4,.15,1.5,15260868),Gt(4.2,.1,2.7,6.4,.33,1.5,3456210)),_e(i)}function ry(){let i=[];i.push(Gt(9,7,8,0,3.5,0,16777215),Gt(9.4,.5,8.4,0,7.2,0,15263976)),i.push(Gt(7.6,2.4,.1,0,1.5,4.03,2767684)),jc(i,9,8,3.1,1,2767684,"front",3);for(let n=0;n<8;n++){let s=new qe(1,.08,1.9);s.rotateX(.42),s.translate(-3.5+n,3.05,4.85),i.push(He(s,n%2?16777215:14211288))}return _e(i)}function oy(){let i=[];i.push(Gt(30,24,12,0,12,0,16250868),Gt(31,.6,13,0,24.3,0,14606046)),jc(i,30,12,0,7,2053472,"both",9);for(let n=0;n<7;n++)i.push(Gt(30.4,.2,1.4,0,1.4+n*3.1-1,6.7,16777215));return i.push(Gt(14,.4,8,0,.2,12,15787730),Gt(12.6,.1,6.6,0,.45,12,3127248)),_e(i)}function ay(){let i=[];return i.push(ya(.07,.1,6.5,6,0,3.25,0,5595498)),i.push(Gt(1.6,.1,.12,.75,6.45,0,5595498)),i.push(Gt(.6,.16,.3,1.45,6.35,0,16249820)),_e(i)}function ly(i){let t=new Ai;return i==="suv"?(t.moveTo(-2.3,.35),t.lineTo(-2.35,1.05),t.quadraticCurveTo(-2.3,1.75,-1.6,1.82),t.lineTo(.9,1.82),t.quadraticCurveTo(1.35,1.8,1.6,1.2),t.lineTo(2.2,1),t.quadraticCurveTo(2.42,.9,2.4,.5),t.lineTo(2.3,.35),t.lineTo(-2.3,.35)):(t.moveTo(-2.2,.32),t.lineTo(-2.25,.85),t.quadraticCurveTo(-2.1,1,-1.6,1.05),t.quadraticCurveTo(-1.1,1.48,-.5,1.5),t.lineTo(.45,1.5),t.quadraticCurveTo(.95,1.45,1.35,1),t.lineTo(2.05,.88),t.quadraticCurveTo(2.32,.8,2.3,.45),t.lineTo(2.2,.32),t.lineTo(-2.2,.32)),t}function sf(i){let t=i==="suv"?1.86:1.78,e=new Oi(ly(i),{depth:t-.16,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2,curveSegments:5});e.translate(0,0,-(t-.16)/2),e.rotateY(-Math.PI/2);let n=He(e,16777215),s=[],r=1911347,o=i==="suv"?1.78:1.46;{let u=new qe(t+.02,i==="suv"?.5:.38,i==="suv"?2.6:1.7);u.translate(0,o-(i==="suv"?.33:.25),i==="suv"?-.45:-.15),s.push(He(u,r))}{let u=new qe(t-.3,.34,.5);u.rotateX(i==="suv"?-.75:-.95),u.translate(0,o-.25,i==="suv"?1.2:.78),s.push(He(u,r))}{let u=new qe(t-.3,.32,.42);u.rotateX(.8),u.translate(0,o-.26,i==="suv"?-1.85:-1.42),s.push(He(u,r))}for(let u of[-.62,.62])s.push(Gt(.42,.14,.06,u,.78,i==="suv"?2.42:2.33,16643800),Gt(.4,.13,.06,u,.82,-2.33,13642282));s.push(Gt(t-.2,.16,.1,0,.42,2.36,2764595),Gt(t-.2,.16,.1,0,.42,-2.36,2764595));let a=new De(.36,.36,.26,12);a.rotateZ(Math.PI/2);let l=He(a,1776927),h=new De(.2,.2,.28,8);h.rotateZ(Math.PI/2);let c=He(h,12107460);return{body:n,trim:_e(s),wheel:_e([l,c]),W:t,wb:i==="suv"?1.45:1.38}}function rf(i,t){let e=tf[t.light]||tf.day,n=$n(7),s=new ki,r=[],o=new $t(e.fog);s.fog=new Vs(o,200,2300),s.background=o.clone();let a=new An({side:$e,depthWrite:!1,fog:!1,uniforms:{zen:{value:new $t(e.zen)},hor:{value:new $t(e.hor)},low:{value:new $t(e.low)},sd:{value:new X(...e.dir).normalize()},sc:{value:new $t(e.sun)}},vertexShader:"varying vec3 vd; void main(){ vd = normalize(position); vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w*.9999; }",fragmentShader:"uniform vec3 zen,hor,low,sc,sd; varying vec3 vd; void main(){ float y=vd.y; vec3 c = y>0. ? mix(hor,zen,pow(clamp(y*1.6,0.,1.),.7)) : mix(hor,low,clamp(-y*6.,0.,1.)); float s=max(dot(normalize(vd),normalize(sd)),0.); c += sc*(pow(s,600.)*3.+pow(s,12.)*.25); gl_FragColor=vec4(c,1.); }"}),l=new Qt(new Qn(3e3,32,16),a);l.frustumCulled=!1,l.renderOrder=-1,s.add(l),r.push(A=>l.position.copy(A.position));let h=new Bi(e.hemiS,e.hemiG,e.hemiI);s.add(h);let c=new Js(e.sun,e.sunI),u=new X(...e.dir).normalize();if(s.add(c),s.add(c.target),t.shadows){c.castShadow=!0,c.shadow.mapSize.set(t.shadowSize||1024,t.shadowSize||1024);let A=c.shadow.camera;A.left=-70,A.right=70,A.top=70,A.bottom=-70,A.near=1,A.far=400,c.shadow.bias=-6e-4,c.shadow.normalBias=.4}r.push((A,O)=>{let U=O?O.x:A.position.x,F=O?O.z:A.position.z,L=O?O.fx*35:0,V=O?O.fz*35:0;c.target.position.set(U+L,0,F+V),c.position.set(U+L+u.x*200,u.y*200,F+V+u.z*200)});let f=new xe({vertexColors:!0}),d=(A,O=!0,U=!0)=>(A.castShadow=O&&!!t.shadows,A.receiveShadow=U&&!!t.shadows,s.add(A),A),g=-980,x=980,p=-760,m=620,E=t.terrainCell||6,S=Math.round((x-g)/E),b=Math.round((m-p)/E),B=new Ne(x-g,m-p,S,b);B.rotateX(-Math.PI/2),B.translate((g+x)/2,0,(p+m)/2);let T=B.attributes.position,C=new Float32Array(T.count*3),_=Pe(15324838),v=Pe(13811083),y=Pe(12575696),I=Pe(8826202),H=Pe(7313996),j=Pe(11840374),ot=Pe(10721155),et=Pe(13222578);for(let A=0;A<T.count;A++){let O=T.getX(A),U=T.getZ(A),F=as(i,O,U),L=Ln(O,U),V=fe(O/40,U/40);T.setY(A,F);let Q;if(L<0){let k=te(-30,0,L);Q=y.map((nt,lt)=>nt*(1-k)+v[lt]*k)}else if(L<30||F<1.4&&L<60){let k=te(18,34,L);Q=_.map((nt,lt)=>nt*(1-k)+I[lt]*k)}else{let k=Math.max(0,Math.min(1,V*1.6-.3));Q=I.map((lt,at)=>lt*(1-k)+H[at]*k);let nt=te(10,24,F);Q=Q.map((lt,at)=>lt*(1-nt)+(V>.55?ot[at]:j[at])*nt)}let w=i.nearest(O,U,1);if(w.i>=0&&w.d<kt.half+3&&!i.BR[w.i]){let k=te(kt.half+3,kt.half+.5,w.d);Q=Q.map((nt,lt)=>nt*(1-k)+et[lt]*k)}let M=.94+.12*fe(O/7,U/7);C[A*3]=Q[0]*M,C[A*3+1]=Q[1]*M,C[A*3+2]=Q[2]*M}B.setAttribute("color",new Be(C,3)),B.deleteAttribute("uv"),B.computeVertexNormals(),d(new Qt(B,f),!1,!0);{let O=[],U=[],F=[],L=$n(3),V=Pe(5208655),Q=Pe(8363142),w=Pe(9677720);for(let nt=0;nt<=240;nt++){let lt=nt/240*Math.PI*2,at=Math.cos(lt),bt=Math.sin(lt),pt=bt>.25?Math.min(1,(bt-.25)*3):0,xt=1150+120*fe(nt/9,3),Tt=(40+150*Math.pow(fe(nt/14,7),1.6)+40*fe(nt/3.5,1))*(1-pt*.97);if(O.push(at*xt,-8,bt*xt-80,at*(xt+220),Tt,bt*(xt+220)-80),U.push(...V,...Tt>180?w:Q),nt<240){let _t=nt*2;F.push(_t,_t+2,_t+1,_t+1,_t+2,_t+3)}}let M=new ue;M.setAttribute("position",new Jt(O,3)),M.setAttribute("color",new Jt(U,3)),M.setIndex(F),M.computeVertexNormals();let k=new Qt(M,new xe({vertexColors:!0,side:Te}));s.add(k)}let z=Un(256,256,(A,O,U)=>{let F=A.createImageData(O,U);for(let L=0;L<U;L++)for(let V=0;V<O;V++){let Q=Math.sin(V/O*Math.PI*8+Math.sin(L/U*Math.PI*4)*1.5)*.5+Math.sin((V+L)/O*Math.PI*12)*.3+Math.sin((V*3-L*2)/O*Math.PI*4)*.25,w=Math.cos(L/U*Math.PI*10+Math.sin(V/O*Math.PI*6))*.5+Math.cos((V-L)/O*Math.PI*8)*.3,M=(L*O+V)*4;F.data[M]=128+Q*50,F.data[M+1]=128+w*50,F.data[M+2]=255,F.data[M+3]=255}A.putImageData(F,0,0)},!0);z.colorSpace=_n,z.repeat.set(220,220),z.anisotropy=1;let it=new vn({color:e.sea,roughness:.08,metalness:.05,transparent:!0,opacity:.84,normalMap:z,normalScale:new It(.35,.35),envMapIntensity:1.1}),J=new Qt(new Ne(9e3,9e3),it);J.rotation.x=-Math.PI/2,J.position.y=0,J.receiveShadow=!1,s.add(J),r.push((A,O,U)=>{z.offset.set(U*.004,U*.0025)});let yt=Un(256,512,(A,O,U)=>{A.fillStyle="#4a4e52",A.fillRect(0,0,O,U);for(let V=0;V<9e3;V++){let Q=60+Math.random()*40|0;A.fillStyle=`rgba(${Q},${Q+2},${Q+4},.5)`,A.fillRect(Math.random()*O,Math.random()*U,1.5,1.5)}let F=kt.half-.35,L=V=>(V+kt.half)/(2*kt.half)*O;A.fillStyle="#f2f2ee",A.fillRect(L(-F)-3,0,6,U),A.fillRect(L(F)-3,0,6,U),A.fillStyle="#f1c94a",A.fillRect(L(0)-6,0,4,U*.45),A.fillRect(L(0)+2,0,4,U*.45)},!0);yt.wrapS=zn;{let A=i.N,O=new Float32Array(A*2*3+6),U=new Float32Array(A*2*2+4),F=[];for(let V=0;V<=A;V++){let Q=V%A,w=-i.TZ[Q],M=i.TX[Q],k=i.Y[Q];O.set([i.X[Q]-w*kt.half,k,i.Z[Q]-M*kt.half,i.X[Q]+w*kt.half,k,i.Z[Q]+M*kt.half],V*6);let nt=V*i.ds/10;U.set([0,nt,1,nt],V*4),V<A&&F.push(V*2,V*2+1,V*2+2,V*2+1,V*2+3,V*2+2)}let L=new ue;L.setAttribute("position",new Be(O,3)),L.setAttribute("uv",new Be(U,2)),L.setIndex(F),L.computeVertexNormals(),d(new Qt(L,new xe({map:yt})),!1,!0)}let Y=A=>i.Z[A]<-230;{let A=[],O=[],U=[],F=0,L=(k,nt,lt,at,bt)=>{A.push(...k,...nt,...lt,...at);for(let pt=0;pt<4;pt++)O.push(...bt);U.push(F,F+2,F+1,F+1,F+2,F+3),F+=4},V=Pe(14605010),Q=Pe(13617339),w=Pe(12236462);for(let k=0;k<i.N;k++){let nt=(k+1)%i.N,lt=[-i.TZ[k],i.TX[k]],at=[-i.TZ[nt],i.TX[nt]],bt=(pt,xt,Tt)=>[i.X[pt]+(pt===k?lt:at)[0]*xt,i.Y[pt]+Tt,i.Z[pt]+(pt===k?lt:at)[1]*xt];for(let pt of[-1,1])Y(k)&&(L(bt(k,pt*kt.half,.16),bt(nt,pt*kt.half,.16),bt(k,pt*(kt.half+3),.16),bt(nt,pt*(kt.half+3),.16),Q),L(bt(k,pt*kt.half,0),bt(nt,pt*kt.half,0),bt(k,pt*kt.half,.16),bt(nt,pt*kt.half,.16),V)),i.BR[k]&&(L(bt(k,pt*kt.half,0),bt(nt,pt*kt.half,0),bt(k,pt*(kt.half+.5),0),bt(nt,pt*(kt.half+.5),0),w),L(bt(k,pt*(kt.half+.5),0),bt(nt,pt*(kt.half+.5),0),bt(k,pt*(kt.half+.5),-1.3),bt(nt,pt*(kt.half+.5),-1.3),w),L(bt(k,pt*(kt.half+.25),1.05),bt(nt,pt*(kt.half+.25),1.05),bt(k,pt*(kt.half+.25),.85),bt(nt,pt*(kt.half+.25),.85),Pe(96133)),L(bt(k,pt*(kt.half+.25),.85),bt(nt,pt*(kt.half+.25),.85),bt(k,pt*(kt.half+.25),1.05),bt(nt,pt*(kt.half+.25),1.05),Pe(96133)))}let M=new ue;M.setAttribute("position",new Jt(A,3)),M.setAttribute("color",new Jt(O,3)),M.setIndex(U),M.computeVertexNormals(),d(new Qt(M,new xe({vertexColors:!0,side:Te})),!0,!0)}let ct=(A,O,U,F=!0,L)=>{let V=new Map;U.forEach(at=>{let bt=Math.floor((at.x+1e3)/330)+","+Math.floor((at.z+800)/330);V.has(bt)||V.set(bt,[]),V.get(bt).push(at)});let Q=[],w=new be,M=new yn,k=new nn,nt=new X,lt=new X;for(let at of V.values()){let bt=new Vn(A,O,at.length);at.forEach((pt,xt)=>{k.set(0,pt.ry||0,0),M.setFromEuler(k),nt.set(pt.x,pt.y,pt.z),lt.set(pt.s||1,pt.sy||pt.s||1,pt.s||1),w.compose(nt,M,lt),bt.setMatrixAt(xt,w),L&&bt.setColorAt(xt,kr.set(pt.c))}),bt.computeBoundingSphere(),d(bt,F,!0),Q.push(bt)}return Q},q=[],st=(A,O,U)=>{if(Ln(A,O)<U*.6+4||i.nearest(A,O,3).d<kt.half+3+U)return!1;for(let L of q)if((L.x-A)**2+(L.z-O)**2<(L.r+U)**2)return!1;return!0},N=(A,O,U)=>q.push({x:A,z:O,r:U}),D={mod:[],med:[],shop:[],hotel:[]};{let A=i.at(i.LEN*.095,40),O=Math.atan2(A.tx,A.tz);D.hotel.push({x:A.x,y:as(i,A.x,A.z)-.2,z:A.z,ry:O+Math.PI,c:16777215}),N(A.x,A.z,24)}let tt=[16747130,16171611,8245174,9419007,16777215,6538191,16032704];for(let A=0;A<i.LEN;A+=3){let O=i.at(A),U=O.i;if(!i.BR[U])for(let F of[-1,1]){let L=Y(U);if(!L&&n()>.045||L&&n()>.3)continue;let V=L?kt.half+3+4.6:kt.half+18+n()*26,Q=i.at(A,F*V),w=L?5.6:8.5;if(!st(Q.x,Q.z,w))continue;let M=Math.atan2(-F*-Q.tz,-F*Q.tx),k=Math.atan2(-F*-Q.tz*-1,-F*Q.tx*-1),nt=-F*-Q.tz,lt=-F*Q.tx,at=Math.atan2(nt,lt),bt=as(i,Q.x,Q.z)-.1;L?D.shop.push({x:Q.x,y:bt,z:Q.z,ry:at,c:tt[n()*tt.length|0],s:1,sy:.8+n()*.5}):(n()<.5?D.mod:D.med).push({x:Q.x,y:bt,z:Q.z,ry:at,c:[16777215,16774890,15989755,16642530][n()*4|0],s:.9+n()*.25}),N(Q.x,Q.z,w)}}let $=new xe({vertexColors:!0});ct(iy(),$,D.mod,!0,!0),ct(sy(),$,D.med,!0,!0),ct(ry(),$,D.shop,!0,!0),ct(oy(),$,D.hotel,!0,!0);{let A=D.hotel[0],O=Un(1024,192,(L,V,Q)=>{L.fillStyle="rgba(0,0,0,0)",L.clearRect(0,0,V,Q),L.font="700 150px Gilda Display, Georgia, serif",L.textAlign="center",L.textBaseline="middle",L.fillStyle="#017785",L.fillText("RELAXTAY",V/2,Q/2+8)}),U=new Qt(new Ne(26,5),new Pn({map:O,transparent:!0,fog:!0}));U.position.set(A.x,A.y+27.6,A.z),U.rotation.y=A.ry,U.translateZ(.2),s.add(U);let F=U.clone();F.rotation.y=A.ry+Math.PI,F.position.set(A.x,A.y+27.6,A.z),F.translateZ(.2),s.add(F)}let gt=[],dt=[];for(let A=0;A<i.LEN;A+=13+n()*6){let O=i.at(A),U=i.Z[O.i]>150||i.X[O.i]>520,F=Y(O.i);if(!(!U&&!F&&n()<.55))for(let L of[-1,1]){let V=F?kt.half+1.9:kt.half+3.2+n()*2.5,Q=i.at(A+n()*3,L*V);if(i.BR[O.i]||Ln(Q.x,Q.z)<2)continue;let w=!0;for(let M of q)if((M.x-Q.x)**2+(M.z-Q.z)**2<(M.r+1)**2){w=!1;break}w&&(n()<.5?gt:dt).push({x:Q.x,y:as(i,Q.x,Q.z)-.1,z:Q.z,ry:n()*6.28,s:.85+n()*.35})}}for(let A=0;A<900;A++){let O=-900+n()*1800,U=-700+n()*1300,F=Ln(O,U);if(F<3||F>140)continue;let L=i.nearest(O,U,4);if(L.d<kt.half+7||L.d>160)continue;let V=!0;for(let Q of q)if((Q.x-O)**2+(Q.z-U)**2<(Q.r+1.5)**2){V=!1;break}V&&(n()<.5?gt:dt).push({x:O,y:as(i,O,U)-.1,z:U,ry:n()*6.28,s:.8+n()*.5})}let Et=ga($n(11),7.5),Mt=ga($n(29),9.5);ct(Et.trunk,f,gt),ct(Et.fronds,new xe({vertexColors:!0,side:Te}),gt),ct(Mt.trunk,f,dt),ct(Mt.fronds,new xe({vertexColors:!0,side:Te}),dt);{let A=[];for(let U=0;U<i.LEN;U+=7+n()*9){let F=i.at(U);if(i.BR[F.i])continue;let L=n()<.5?-1:1,V=i.at(U,L*(kt.half+2.2+n()*4));Ln(V.x,V.z)<4||A.push({x:V.x,y:as(i,V.x,V.z)+.15,z:V.z,ry:n()*6,s:.6+n()*.6,c:[5214015,6266693,4885052,13130374,6989903,14121626][n()*6|0]})}let O=new vi(.8,2);O.scale(1,.65,1),ct(He(O,16777215),f,A,!0,!0)}{let A=[];for(let O=6;O<i.LEN;O+=34){let U=i.at(O);if(!(Y(U.i)||i.Z[U.i]>150||i.BR[U.i]))continue;let F=Math.round(O/34)%2?1:-1,L=i.BR[U.i]?kt.half+.3:kt.half+1.2,V=i.at(O,F*L),Q=Math.atan2(-V.tz*-F,V.tx*-F);A.push({x:V.x,y:i.Y[U.i]+(i.BR[U.i]?0:-.2),z:V.z,ry:Math.atan2(V.tx,V.tz)+(F>0?Math.PI/2:-Math.PI/2)})}ct(ay(),f,A)}{let A=[];for(let U=0;U<i.N;U+=16)if(i.BR[U]&&Ln(i.X[U],i.Z[U])<2)for(let F of[-1,1]){let L=i.at(U*i.ds,F*3.2);A.push({x:L.x,y:i.Y[U]-1.3,z:L.z})}let O=new De(.6,.7,9,10);O.translate(0,-4.5,0),A.length&&ct(He(O,14078407),f,A)}let R=[{t:"Welcome to Palm Bay",sub:"Drive slowly \xB7 kids at play",bg:"#017785"},{t:"Coral Beach",sub:"\u2190 200 m",bg:"#1f6f8b"},{t:"Lagoon Bridge",sub:"Enjoy the view",bg:"#017785"},{t:"Relaxtay Resort",sub:"Next right",bg:"#014b54"},{t:"50",speed:!0},{t:"Old Town",sub:"Shops \xB7 Caf\xE9 \xB7 Market",bg:"#5b7f2c"},{t:"Ocean Drive",sub:"Scenic route",bg:"#1f6f8b"},{t:"Hill Road",sub:"Lookout 1 km",bg:"#5b7f2c"}],K=Un(1024,1024,(A,O,U)=>{R.forEach((F,L)=>{let V=L%2*512,Q=Math.floor(L/2)*256;A.save(),A.translate(V,Q),F.speed?(A.fillStyle="#fff",A.fillRect(0,0,512,256),A.beginPath(),A.arc(256,128,118,0,7),A.fillStyle="#d7262f",A.fill(),A.beginPath(),A.arc(256,128,92,0,7),A.fillStyle="#fff",A.fill(),A.fillStyle="#111",A.font="800 120px Manrope, Arial, sans-serif",A.textAlign="center",A.textBaseline="middle",A.fillText(F.t,256,136)):(A.fillStyle="#fff",A.fillRect(0,0,512,256),A.fillStyle=F.bg,A.fillRect(8,8,496,240),A.strokeStyle="#fff",A.lineWidth=6,A.strokeRect(22,22,468,212),A.fillStyle="#fff",A.textAlign="center",A.textBaseline="middle",A.font="700 60px Gilda Display, Georgia, serif",A.fillText(F.t,256,108,440),A.font="700 34px Manrope, Arial, sans-serif",A.fillText(F.sub,256,180,440)),A.restore()})});{let A=[],O=[],U=[[.03,0],[.13,6],[.2,1],[.3,3],[.37,4],[.44,7],[.52,5],[.6,4],[.7,0],[.76,2],[.86,6],[.93,4],[.98,1]];for(let[F,L]of U){let V=i.at(i.LEN*F,kt.half+2.6),Q=R[L],w=Q.speed?1.2:3.2,M=Q.speed?1.2:1.6,k=new Ne(Q.speed?2.4:w,M),nt=k.attributes.uv,lt=L%2*.5,at=1-(Math.floor(L/2)+1)*.25;for(let xt=0;xt<nt.count;xt++)nt.setXY(xt,lt+nt.getX(xt)*.5,at+nt.getY(xt)*.25);if(Q.speed){for(let xt=0;xt<nt.count;xt++)nt.setX(xt,lt+.125+(nt.getX(xt)-lt)*.5);k.scale(.5,1,1)}let bt=Math.atan2(-V.tx,-V.tz);k.rotateY(bt),k.translate(V.x,V.y+2.6,V.z),A.push(k);let pt=new De(.06,.06,2.6,6);pt.translate(V.x,V.y+1.3,V.z),O.push(He(pt,9081753))}d(new Qt(_e(A),new xe({map:K,side:Te})),!0,!0),d(new Qt(_e(O),f))}{let A=[],O=$n(5);for(let L=0;L<14;L++){let V=-800+O()*1600,Q=380+O()*400;Ln(V,Q)>-30||A.push({x:V,y:0,z:Q,ry:O()*6})}let U=[Gt(1.6,.7,5,0,.25,0,16777215)],F=new ue;F.setAttribute("position",new Jt([0,.7,-1.8,0,7.5,-.4,0,.9,1.6],3)),F.computeVertexNormals(),U.push(xa(F,16250871)),U.push(ya(.05,.05,7,4,0,4,-.4,6710886)),ct(_e(U.map(L=>L.index?L.toNonIndexed():L)),new xe({vertexColors:!0,side:Te}),A,!1)}return{scene:s,sun:c,upd:r,L:e}}var bi=220,Mi={L:2.7,acc:6.2,brake:11,coast:.7,drag:.0016,revMax:5,grip:8.5,maxSteer:.55};function of(i,t,e=6){let n=i.at(e,kt.lane);return{x:n.x,z:n.z,y:n.y,h:Math.atan2(n.tx,n.tz),v:0,vmax:t,i:n.i,lat:kt.lane,prog:e,wheel:0,steer:0,gas:0,brk:0,revT:0,edge:0,yawRate:0,latAcc:0,acc:0,fx:n.tx,fz:n.tz,off:0,hitWall:0}}var af=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};function lf(i,t){let e=t.i,n=Math.atan2(i.TX[e],i.TZ[e]),s=af(t.h-n),r=t.lat-kt.lane,o=Math.min(1,Math.abs(t.v)/8);return Math.max(-.5,Math.min(.5,(s*2.2-r*.09)*o-i.CU[e]*0))*bi}function cf(i,t,e,n){t.wheel=n.wheel;let s=Math.max(-1,Math.min(1,t.wheel/bi)),r=s*(.55+.45*Math.abs(s)),o=t.v,a=Math.abs(o);t.steer=r*Mi.maxSteer/(1+a/16);let l=o*Math.tan(t.steer)/Mi.L,h=Mi.grip/Math.max(2,a);l=Math.max(-h,Math.min(h,l)),t.yawRate+=(l-t.yawRate)*Math.min(1,e*9),t.h-=t.yawRate*e,t.latAcc=t.yawRate*o;let c=Math.abs(t.lat)>kt.half+.2,u=t.vmax*(c?.5:1),f=0;n.gas>0&&o>=-.3&&(f+=Mi.acc*n.gas*Math.max(0,1-Math.pow(Math.max(0,o)/u,2))+(o>u?-(o-u)*1.5:0)),n.brake>0?o>.3?f-=Mi.brake*n.brake:(t.revT+=e,t.revT>.35&&(f-=3*n.brake)):t.revT=0,n.gas>0&&o<-.3&&(f+=Mi.brake),f-=Math.sign(o)*(Mi.coast+Mi.drag*o*o+(c?2.2:0))*(Math.abs(o)>.05?1:0);let d=o+f*e;o>0&&d<0&&!(n.brake>0&&t.revT>.35)&&(d=0),o<0&&d>0&&(d=0),d=Math.max(-Mi.revMax,d),Math.abs(d)<.05&&!(n.gas>0)&&!(n.brake>0&&t.revT>.35)&&(d=0),t.acc=(d-o)/e,t.v=d,t.fx=Math.sin(t.h),t.fz=Math.cos(t.h);let g=t.x,x=t.z,p=t.i,m=t.lat;t.x+=t.fx*t.v*e,t.z+=t.fz*t.v*e;let E=i.track(t.x,t.z,t.i),S=E-t.i;S>i.N/2&&(S-=i.N),S<-i.N/2&&(S+=i.N),t.prog+=S*i.ds,t.i=E;let b=i.frame(t.x,t.z,E);t.lat=b.lat;let B=!i.LIM&&i.Z[E]<-230,T=i.LIM?i.LIM[E]:i.BR[E]?kt.half-.95:B?kt.half-.9:kt.half+2.2;if(t.hitWall=0,Math.abs(t.lat)>T||!i.BR[E]&&Math.abs(t.lat)>kt.half&&(i.wet?i.wet(t.x,t.z):Ln(t.x,t.z))<2.5){let _=Math.sign(t.lat)||1,v=Math.abs(t.lat)>T?_*T:m,y=-i.TZ[E],I=i.TX[E];t.x+=y*(v-t.lat),t.z+=I*(v-t.lat),t.lat=v;let H=Math.atan2(i.TX[E],i.TZ[E])+(t.v<0?Math.PI:0),j=af(t.h-H),ot=(_>0?-j:j)>0;ot&&(t.h-=j*Math.min(1,e*6));let et=t.v;t.v*=Math.max(0,1-e*(ot?2.5:.8)),t.hitWall=Math.abs(et)>3&&ot?1:.3}t.off=c?1:0;let C=(E+1)%i.N;return t.y=i.Y[E]-(c&&!i.BR[E]?.25:0),t.slope=(i.Y[C]-i.Y[E])/i.ds*Math.cos(t.h-Math.atan2(i.TX[E],i.TZ[E])),t}function cy(i,t,e,n,s){let o=(E,S)=>Math.pow(Math.hypot(S[0]-E[0],S[1]-E[1]),.5)||1e-4,l=0+o(i,t),h=l+o(t,e),c=h+o(e,n),u=l+(h-l)*s,f=(E,S,b,B)=>[(E[0]*(B-u)+S[0]*(u-b))/(B-b),(E[1]*(B-u)+S[1]*(u-b))/(B-b)],d=f(i,t,0,l),g=f(t,e,l,h),x=f(e,n,h,c),p=f(d,g,0,h),m=f(g,x,l,c);return f(p,m,l,h)}function hf(i){let t=i.length,e=[];for(let C=0;C<t;C++){let _=i[(C-1+t)%t],v=i[C],y=i[(C+1)%t],I=i[(C+2)%t],H=Math.max(20,Math.ceil(Math.hypot(y[0]-v[0],y[1]-v[1])/2));for(let j=0;j<H;j++)e.push(cy(_,v,y,I,j/H))}let n=[0];for(let C=1;C<=e.length;C++){let _=e[C-1],v=e[C%e.length];n.push(n[C-1]+Math.hypot(v[0]-_[0],v[1]-_[1]))}let s=n[n.length-1],r=Math.floor(s/kt.step),o=new Float32Array(r),a=new Float32Array(r),l=0;for(let C=0;C<r;C++){let _=C*s/r;for(;n[l+1]<_;)l++;let v=(_-n[l])/(n[l+1]-n[l]),y=e[l],I=e[(l+1)%e.length];o[C]=y[0]+(I[0]-y[0])*v,a[C]=y[1]+(I[1]-y[1])*v}let h=s/r,c=new Float32Array(r),u=new Float32Array(r),f=new Float32Array(r);for(let C=0;C<r;C++){let _=(C-1+r)%r,v=(C+1)%r,y=o[v]-o[_],I=a[v]-a[_],H=Math.hypot(y,I);c[C]=y/H,u[C]=I/H}for(let C=0;C<r;C++){let _=(C-3+r)%r,v=(C+3)%r,y=Math.atan2(u[v],c[v])-Math.atan2(u[_],c[_]);for(;y>Math.PI;)y-=2*Math.PI;for(;y<-Math.PI;)y+=2*Math.PI;f[C]=y/(6*h)}let d=1e9,g=-1e9,x=1e9,p=-1e9;for(let C=0;C<r;C++)d=Math.min(d,o[C]),g=Math.max(g,o[C]),x=Math.min(x,a[C]),p=Math.max(p,a[C]);let m={N:r,LEN:s,ds:h,X:o,Z:a,TX:c,TZ:u,CU:f,box:{x0:d,x1:g,z0:x,z1:p}},E=20,S=Math.floor(d/E)*E-400,b=Math.floor(x/E)*E-400,B=Math.ceil((g-S+400)/E)+2,T=new Map;for(let C=0;C<r;C++){let _=Math.floor((o[C]-S)/E)+Math.floor((a[C]-b)/E)*B;T.has(_)||T.set(_,[]),T.get(_).push(C)}return m.nearest=(C,_,v=2)=>{let y=Math.floor((C-S)/E),I=Math.floor((_-b)/E),H=-1,j=1e18;for(let ot=0;ot<=v;ot++){for(let et=-ot;et<=ot;et++)for(let z=-ot;z<=ot;z++){if(Math.max(Math.abs(et),Math.abs(z))!==ot)continue;let it=T.get(y+et+(I+z)*B);if(it)for(let J of it){let yt=(o[J]-C)**2+(a[J]-_)**2;yt<j&&(j=yt,H=J)}}if(H>=0&&Math.sqrt(j)<ot*E)break}return H<0?{i:-1,d:1e9}:{i:H,d:Math.sqrt(j)}},m.track=(C,_,v)=>{let y=v,I=1e18;for(let H=-40;H<=40;H++){let j=(v+H+r)%r,ot=(o[j]-C)**2+(a[j]-_)**2;ot<I&&(I=ot,y=j)}return y},m.frame=(C,_,v)=>{let y=C-o[v],I=_-a[v];return{lat:y*-u[v]+I*c[v],lon:y*c[v]+I*u[v]}},m.at=(C,_=0)=>{C=(C%s+s)%s;let v=C/h,y=Math.floor(v)%r,I=(y+1)%r,H=v-Math.floor(v),j=o[y]+(o[I]-o[y])*H,ot=a[y]+(a[I]-a[y])*H,et=c[y]+(c[I]-c[y])*H,z=u[y]+(u[I]-u[y])*H,it=Math.hypot(et,z);return{x:j-z/it*_,z:ot+et/it*_,y:m.Y?m.Y[y]+(m.Y[I]-m.Y[y])*H:0,tx:et/it,tz:z/it,i:y}},m.sec=C=>Math.round((C%1+1)%1*r)%r,m.inSec=(C,_)=>{let v=C/r;for(let[y,I]of _)if(y<=I?v>=y&&v<=I:v>=y||v<=I)return!0;return!1},m}function uf(i,t){let{N:e,X:n,Z:s,TX:r,TZ:o}=i,a=kt.half,l=new Float32Array(e);for(let p=0;p<e;p++){let m=t.nat(n[p],s[p]);t.roadAdj&&(m=t.roadAdj(p,p/e,m)),l[p]=m}if(t.water)for(let p=0;p<e;p++)t.water(n[p],s[p])<6&&(l[p]=Math.max(l[p],t.deckH||4));let h=t.smooth||30;for(let p=0;p<4;p++){let m=new Float32Array(e),E=0;for(let S=-h;S<=h;S++)E+=l[(S+e)%e];for(let S=0;S<e;S++)m[S]=E/(2*h+1),E+=l[(S+h+1)%e]-l[(S-h+e)%e];l=m}i.Y=l;let c=new Uint8Array(e),u=new Uint8Array(e),f=new Uint8Array(e),d=new Float32Array(e);for(let p=0;p<e;p++){let m=-o[p],E=r[p],S=1e9,b=-1e9;for(let B of[-a-1,0,a+1]){let T=n[p]+m*B,C=s[p]+E*B,_=t.nat(T,C);S=Math.min(S,_),b=Math.max(b,_),t.water&&t.water(T,C)<3&&(S=-99)}l[p]-S>3.2&&(c[p]=1),d[p]=b-l[p]}if(t.bridges)for(let p=0;p<e;p++)i.inSec(p,t.bridges)&&(c[p]=1);if(t.noBridge)for(let p=0;p<e;p++)i.inSec(p,t.noBridge)&&(c[p]=0);let g=new Uint8Array(e);for(let p=0;p<e;p++)if(c[p])for(let m=-8;m<=8;m++)g[(p+m+e)%e]=1;if(t.tunnels)for(let p=0;p<e;p++)i.inSec(p,t.tunnels)&&(u[p]=1,g[p]=0);if(t.town)for(let p=0;p<e;p++)i.inSec(p,t.town)&&(f[p]=1);i.BR=g,i.TU=u,i.TOWN=f,i.CUT=d,i.def=t;let x=new Float32Array(e);for(let p=0;p<e;p++)x[p]=g[p]?a-.95:u[p]?a-.7:f[p]?a-.9:t.lim?t.lim(p):a+2.2;return i.LIM=x,i.wet=t.water?(p,m)=>t.water(p,m):()=>99,i}function ff(i,t,e,n=14){let s=i.def,r=s.nat(t,e),o=i.nearest(t,e,4);if(o.i<0)return r;let a=i.Y[o.i],l=kt.half;if(i.BR[o.i]&&r<a-1)return o.d<l+3?Math.min(r,a-4):r;if(i.TU[o.i])return Math.max(r,a+10);let h=te(l+n,l+n+30,o.d),c=a-.35-.3*te(l+1,l+n,o.d);return c+(r-c)*h}function df(i,t,e){let n=e.lights[t.light]||e.lights.day,s=$n(e.seed||7),r=new ki,o=[],a=kt.half,l=new $t(n.fog);r.fog=new Vs(l,n.fogN||300,n.fogF||3e3),r.background=l.clone();let h=new An({side:$e,depthWrite:!1,fog:!1,uniforms:{zen:{value:new $t(n.zen)},hor:{value:new $t(n.hor)},low:{value:new $t(n.low)},sd:{value:new X(...n.dir).normalize()},sc:{value:new $t(n.sun)},cl:{value:n.clouds||0}},vertexShader:"varying vec3 vd; void main(){ vd = normalize(position); vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w*.9999; }",fragmentShader:"uniform vec3 zen,hor,low,sc,sd; uniform float cl; varying vec3 vd; float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){ float y=vd.y; vec3 c = y>0. ? mix(hor,zen,pow(clamp(y*1.5,0.,1.),.62)) : mix(hor,low,clamp(-y*6.,0.,1.)); float s=max(dot(normalize(vd),normalize(sd)),0.); c += sc*(pow(s,600.)*3.+pow(s,10.)*.3); if(cl>0. && y>0.02){ vec2 q=vd.xz/(y+.12)*1.6; float n=n2(q)*.55+n2(q*2.1+3.)*.3+n2(q*4.3)*.15; float a=smoothstep(.56,.78,n)*cl*smoothstep(.02,.2,y); c=mix(c, mix(vec3(1.),sc,.25)*1.02, a*.8);} gl_FragColor=vec4(c,1.); }"}),c=new Qt(new Qn(3e3,32,16),h);c.frustumCulled=!1,c.renderOrder=-1,r.add(c),o.push(R=>c.position.copy(R.position));let u=new Bi(n.hemiS,n.hemiG,n.hemiI);r.add(u);let f=new Js(n.sun,n.sunI),d=new X(...n.dir).normalize();if(r.add(f),r.add(f.target),t.shadows){f.castShadow=!0,f.shadow.mapSize.set(t.shadowSize||1024,t.shadowSize||1024);let R=f.shadow.camera;R.left=-70,R.right=70,R.top=70,R.bottom=-70,R.near=1,R.far=500,f.shadow.bias=-6e-4,f.shadow.normalBias=.4}o.push((R,K)=>{let A=K?K.x:R.position.x,O=K?K.z:R.position.z,U=K?K.y:0,F=K?K.fx*35:0,L=K?K.fz*35:0;f.target.position.set(A+F,U,O+L),f.position.set(A+F+d.x*250,U+d.y*250,O+L+d.z*250)});let g=new xe({vertexColors:!0}),x=new xe({vertexColors:!0,side:Te}),p=(R,K=!0,A=!0)=>(R.castShadow=K&&!!t.shadows,R.receiveShadow=A&&!!t.shadows,r.add(R),R),m=(R,K)=>ff(i,R,K,e.band||14),E=[];for(let R=0;R<i.N;R+=8)E.push(R);let S=(R,K,A=1e9)=>{let O=i.nearest(R,K,4);if(O.i>=0)return O.d;let U=A*A;for(let F of E){let L=(i.X[F]-R)**2+(i.Z[F]-K)**2;L<U&&(U=L)}return Math.sqrt(U)},b=i.box,B=e.margin||900,T=512,C=Math.floor((b.x0-B)/T)*T,_=Math.ceil((b.x1+B)/T)*T,v=Math.floor((b.z0-B)/T)*T,y=Math.ceil((b.z1+B)/T)*T,I=Un(256,256,(R,K,A)=>{let O=R.createImageData(K,A),U=$n(4);for(let F=0;F<K*A;F++){let L=222+(U()-.5)*46;O.data[F*4]=L,O.data[F*4+1]=L,O.data[F*4+2]=L,O.data[F*4+3]=255}R.putImageData(O,0,0);for(let F=0;F<420;F++){let L=.6+U()*2.2,V=U()<.5?170:255;R.fillStyle=`rgba(${V},${V},${V},${.25+U()*.35})`,R.beginPath(),R.arc(U()*K,U()*A,L,0,7),R.fill()}},!0);I.colorSpace=_n;let H=new xe({vertexColors:!0,map:I}),j=i.TU.some(R=>R)?new Uint8Array(i.N):null;if(j){for(let R=0;R<i.N;R++)if(i.TU[R])for(let K=-2;K<=2;K++)j[(R+K+i.N)%i.N]=1}let ot=(R,K,A)=>{let O=i.nearest(R,K,2);return O.i>=0&&j[O.i]&&O.d<a+2+A*.75},et=0;for(let R=v;R<y;R+=T)for(let K=C;K<_;K+=T){let A=S(K+T/2,R+T/2),O=A<T*.72+110?e.fineCell||8:A<T*.72+650?16:32,U=T/O,F=U+1,L=U+3,V=new Float32Array(L*L);for(let Ct=0;Ct<L;Ct++)for(let Nt=0;Nt<L;Nt++)V[Ct*L+Nt]=m(K+(Nt-1)*O,R+(Ct-1)*O);let Q=[],w=[],M=[],k=[],nt=[],lt=new X;for(let Ct=0;Ct<F;Ct++)for(let Nt=0;Nt<F;Nt++){let Wt=K+Nt*O,Lt=R+Ct*O,ee=V[(Ct+1)*L+Nt+1],Zt=V[(Ct+1)*L+Nt+2]-V[(Ct+1)*L+Nt],ge=V[(Ct+2)*L+Nt+1]-V[Ct*L+Nt+1];lt.set(-Zt/(2*O),1,-ge/(2*O)).normalize(),Q.push(Wt,ee,Lt),nt.push(Wt/9,Lt/9),w.push(lt.x,lt.y,lt.z);let W=e.groundColor(Wt,Lt,ee,1-lt.y,i);M.push(W[0]*1.15,W[1]*1.15,W[2]*1.15)}for(let Ct=0;Ct<U;Ct++)for(let Nt=0;Nt<U;Nt++){let Wt=Ct*F+Nt,Lt=Wt+1,ee=Wt+F,Zt=ee+1,ge=K+(Nt+.5)*O,W=R+(Ct+.5)*O;j&&ot(ge,W,O)||e.hole&&e.hole(ge,W,O)||k.push(Wt,ee,Lt,Lt,ee,Zt)}let at=Ct=>{for(let Nt=0;Nt<Ct.length-1;Nt++){let Wt=Ct[Nt],Lt=Ct[Nt+1],ee=Q.length/3;for(let Zt of[Wt,Lt])Q.push(Q[Zt*3],Q[Zt*3+1]-6,Q[Zt*3+2]),nt.push(nt[Zt*2],nt[Zt*2+1]),w.push(w[Zt*3],w[Zt*3+1],w[Zt*3+2]),M.push(M[Zt*3],M[Zt*3+1],M[Zt*3+2]);k.push(Wt,ee,Lt,Lt,ee,ee+1,Wt,Lt,ee,Lt,ee+1,ee)}},bt=[],pt=[],xt=[],Tt=[];for(let Ct=0;Ct<F;Ct++)bt.push(Ct),pt.push(U*F+Ct),xt.push(Ct*F),Tt.push(Ct*F+U);[bt,pt,xt,Tt].forEach(at);let _t=new ue;_t.setAttribute("position",new Jt(Q,3)),_t.setAttribute("normal",new Jt(w,3)),_t.setAttribute("color",new Jt(M,3)),_t.setAttribute("uv",new Jt(nt,2)),_t.setIndex(k),_t.computeBoundingSphere(),et+=Q.length/3,p(new Qt(_t,H),!1,!0)}{let R=new Ne(14e3,14e3);R.rotateX(-Math.PI/2),R.translate((C+_)/2,e.farY||-1.5,(v+y)/2);let K=new Qt(R,new xe({color:e.farColor}));r.add(K)}if(e.ring){let R=e.ring,K=260,A=[],O=[],U=[],F=$n(3),L=(b.x0+b.x1)/2,V=(b.z0+b.z1)/2;for(let M=0;M<=K;M++){let k=M/K*Math.PI*2,nt=Math.cos(k),lt=Math.sin(k),at=R.r+260*fe(M/9,3),bt=R.h0+R.h1*Math.pow(fe(M/13,7),1.5)+R.h2*fe(M/3.2,1),pt=R.rows||[[0,-10,R.foot],[.55,.5,R.mid],[1,1,R.top]];for(let[xt,Tt,_t]of pt)A.push(L+nt*(at+xt*300),Tt<0?Tt:bt*Tt*(R.snow&&Tt===1&&bt>R.snow,1),V+lt*(at+xt*300)),O.push(...Pe(R.snow&&Tt===1&&bt>R.snow?R.snowC:_t));if(M<K){let xt=pt.length,Tt=M*xt;for(let _t=0;_t<xt-1;_t++)U.push(Tt+_t,Tt+xt+_t,Tt+_t+1,Tt+_t+1,Tt+xt+_t,Tt+xt+_t+1)}}let Q=new ue;Q.setAttribute("position",new Jt(A,3)),Q.setAttribute("color",new Jt(O,3)),Q.setIndex(U),Q.computeVertexNormals();let w=new Qt(Q,new xe({vertexColors:!0,side:Te,fog:!0}));w.frustumCulled=!1,r.add(w)}if(e.waterY!=null){let R=Un(256,256,(A,O,U)=>{let F=A.createImageData(O,U);for(let L=0;L<U;L++)for(let V=0;V<O;V++){let Q=Math.sin(V/O*Math.PI*8+Math.sin(L/U*Math.PI*4)*1.5)*.5+Math.sin((V+L)/O*Math.PI*12)*.3,w=Math.cos(L/U*Math.PI*10+Math.sin(V/O*Math.PI*6))*.5+Math.cos((V-L)/O*Math.PI*8)*.3,M=(L*O+V)*4;F.data[M]=128+Q*50,F.data[M+1]=128+w*50,F.data[M+2]=255,F.data[M+3]=255}A.putImageData(F,0,0)},!0);R.colorSpace=_n,R.repeat.set(260,260),R.anisotropy=1;let K=new Qt(new Ne(1e4,1e4),new vn({color:n.water||2785178,roughness:.08,metalness:.05,transparent:!0,opacity:.88,normalMap:R,normalScale:new It(.3,.3),envMapIntensity:1.1}));K.rotation.x=-Math.PI/2,K.position.set((C+_)/2,e.waterY,(v+y)/2),r.add(K),o.push((A,O,U)=>{R.offset.set(U*.004,U*.0025)})}let z=e.road||{},it=Un(256,512,(R,K,A)=>{R.fillStyle=z.asphalt||"#45484b",R.fillRect(0,0,K,A);for(let F=0;F<9e3;F++){let L=(z.grain||58)+Math.random()*40|0;R.fillStyle=`rgba(${L+(z.warm||0)},${L+2},${L+4-(z.warm||0)},.5)`,R.fillRect(Math.random()*K,Math.random()*A,1.5,1.5)}let O=a-.35,U=F=>(F+a)/(2*a)*K;if(R.fillStyle=z.edge||"#f2f2ee",R.fillRect(U(-O)-3,0,6,A),R.fillRect(U(O)-3,0,6,A),R.fillStyle=z.center||"#f1c94a",z.dashed?R.fillRect(U(0)-3,0,6,A*.45):(R.fillRect(U(0)-6,0,4,A),R.fillRect(U(0)+2,0,4,A)),z.cracks){R.strokeStyle="rgba(20,20,20,.35)",R.lineWidth=1.2;for(let F=0;F<14;F++){R.beginPath();let L=Math.random()*K,V=Math.random()*A;R.moveTo(L,V);for(let Q=0;Q<5;Q++)L+=(Math.random()-.5)*30,V+=Math.random()*18,R.lineTo(L,V);R.stroke()}}},!0);it.wrapS=zn;let J=new xe({map:it}),yt=900;for(let R=0;R<i.N;R+=yt){let K=Math.min(i.N,R+yt),A=K-R+1,O=new Float32Array(A*6),U=new Float32Array(A*4),F=[];for(let V=0;V<A;V++){let Q=(R+V)%i.N,w=-i.TZ[Q],M=i.TX[Q],k=i.Y[Q];O.set([i.X[Q]-w*a,k,i.Z[Q]-M*a,i.X[Q]+w*a,k,i.Z[Q]+M*a],V*6);let nt=(R+V)*i.ds/10;U.set([0,nt,1,nt],V*4),V<A-1&&F.push(V*2,V*2+1,V*2+2,V*2+1,V*2+3,V*2+2)}let L=new ue;L.setAttribute("position",new Be(O,3)),L.setAttribute("uv",new Be(U,2)),L.setIndex(F),L.computeVertexNormals(),L.computeBoundingSphere(),p(new Qt(L,J),!1,!0)}{let R=Pe(e.shoulder||12165242),K=Pe(e.shoulder2||e.shoulder||12165242),A=Pe(14605010),O=Pe(e.pave||13617339),U=Pe(e.deck||12236462),F=Pe(e.rail||96133);for(let L=0;L<i.N;L+=yt){let V=[],Q=[],w=[],M=0,k=(lt,at,bt,pt,xt,Tt)=>{V.push(...lt,...at,...bt,...pt),Q.push(...xt,...xt,...Tt||xt,...Tt||xt),w.push(M,M+2,M+1,M+1,M+2,M+3),M+=4};for(let lt=L;lt<Math.min(i.N,L+yt);lt++){let at=(lt+1)%i.N,bt=[-i.TZ[lt],i.TX[lt]],pt=[-i.TZ[at],i.TX[at]],xt=(Tt,_t,Ct)=>[i.X[Tt]+(Tt===lt?bt:pt)[0]*_t,i.Y[Tt]+Ct,i.Z[Tt]+(Tt===lt?bt:pt)[1]*_t];for(let Tt of[-1,1])if(!i.TU[lt]){if(i.BR[lt]){k(xt(lt,Tt*a,0),xt(at,Tt*a,0),xt(lt,Tt*(a+.5),0),xt(at,Tt*(a+.5),0),U),k(xt(lt,Tt*(a+.5),0),xt(at,Tt*(a+.5),0),xt(lt,Tt*(a+.5),-1.4),xt(at,Tt*(a+.5),-1.4),U),k(xt(lt,Tt*(a+.25),1.05),xt(at,Tt*(a+.25),1.05),xt(lt,Tt*(a+.25),.82),xt(at,Tt*(a+.25),.82),F),k(xt(lt,Tt*(a+.25),.82),xt(at,Tt*(a+.25),.82),xt(lt,Tt*(a+.25),1.05),xt(at,Tt*(a+.25),1.05),F),k(xt(lt,Tt*(a+.25),.45),xt(at,Tt*(a+.25),.45),xt(lt,Tt*(a+.25),.35),xt(at,Tt*(a+.25),.35),F);continue}if(i.TOWN[lt]){k(xt(lt,Tt*a,.16),xt(at,Tt*a,.16),xt(lt,Tt*(a+3.2),.16),xt(at,Tt*(a+3.2),.16),O),k(xt(lt,Tt*a,0),xt(at,Tt*a,0),xt(lt,Tt*a,.16),xt(at,Tt*a,.16),A);continue}k(xt(lt,Tt*a,-.02),xt(at,Tt*a,-.02),xt(lt,Tt*(a+2.4),-.05),xt(at,Tt*(a+2.4),-.05),R),k(xt(lt,Tt*(a+2.4),-.05),xt(at,Tt*(a+2.4),-.05),xt(lt,Tt*(a+5.5),-.5),xt(at,Tt*(a+5.5),-.5),R,K)}}if(!V.length)continue;let nt=new ue;nt.setAttribute("position",new Jt(V,3)),nt.setAttribute("color",new Jt(Q,3)),nt.setIndex(w),nt.computeVertexNormals(),nt.computeBoundingSphere(),p(new Qt(nt,x),!0,!0)}}let Y=[],ct=(R,K,A,O=!0,U,F)=>{let L=new Map,V=F&&F<500?300:F?420:640;A.forEach(at=>{let bt=Math.floor(at.x/V)+","+Math.floor(at.z/V);L.has(bt)||L.set(bt,[]),L.get(bt).push(at)});let Q=[],w=new be,M=new yn,k=new nn,nt=new X,lt=new X;for(let at of L.values()){let bt=new Vn(R,K,at.length);at.forEach((pt,xt)=>{k.set(pt.rx||0,pt.ry||0,pt.rz||0),M.setFromEuler(k),nt.set(pt.x,pt.y,pt.z),lt.set(pt.sx||pt.s||1,pt.sy||pt.s||1,pt.sz||pt.s||1),w.compose(nt,M,lt),bt.setMatrixAt(xt,w),U&&bt.setColorAt(xt,q.set(pt.c))}),bt.computeBoundingSphere(),p(bt,O,!0),Q.push(bt),F&&Y.push({m:bt,c:bt.boundingSphere.center.clone(),r:bt.boundingSphere.radius,far:F})}return Q},q=new $t,st=0;o.push(R=>{if(!(--st>0)){st=8;for(let K of Y)K.m.visible=K.c.distanceTo(R.getWorldPosition(N))<K.far+K.r}});let N=new X,D=[],tt=(R,K,A,O=3)=>{if(i.wet(R,K)<A*.6+4||i.nearest(R,K,3).d<a+O+A)return!1;for(let F of D)if((F.x-R)**2+(F.z-K)**2<(F.r+A)**2)return!1;return!0},$=(R,K,A)=>D.push({x:R,z:K,r:A}),gt=(R,K)=>Math.atan2(-K*-R.tz,-K*R.tx);function dt(R,K){let A=R.length,O=2,U=Math.ceil(A/O),F=256*Math.max(4,U),L=Un(1024,F,w=>{R.forEach((M,k)=>{let nt=k%O*512,lt=Math.floor(k/O)*256;w.save(),w.translate(nt,lt),M.draw?M.draw(w):Et(w,M),w.restore()})}),V=[],Q=[];for(let w of K){let M=R[w.k],k=i.at(w.s,(w.side||1)*(a+(w.off||2.6))),nt=M.w||3.2,lt=M.h||1.6,at=new Ne(nt,lt),bt=at.attributes.uv,pt=w.k%O*.5,xt=1-(Math.floor(w.k/O)+1)*256/F,Tt=256/F,_t=M.uw||1;for(let Lt=0;Lt<bt.count;Lt++)bt.setXY(Lt,pt+(.5-_t/2+bt.getX(Lt)*_t)*.5,xt+bt.getY(Lt)*Tt);let Ct=Math.atan2(-k.tx,-k.tz)+(w.side<0,0);at.rotateY(Ct);let Nt=w.y||2.6;at.translate(k.x,k.y+Nt,k.z),V.push(at);let Wt=new De(.06,.06,Nt,6);Wt.translate(k.x,k.y+Nt/2-.1,k.z),Q.push(He(Wt,9081753))}V.length&&(p(new Qt(_e(V),new xe({map:L,side:Te})),!0,!0),p(new Qt(_e(Q),g)))}function Et(R,K){if(K.speed){R.fillStyle="#fff",R.fillRect(128,0,256,256),R.strokeStyle="#111",R.lineWidth=8,R.strokeRect(140,12,232,232),R.fillStyle="#111",R.textAlign="center",R.font="800 40px Manrope, Arial, sans-serif",R.fillText("SPEED",256,62),R.fillText("LIMIT",256,104),R.font="800 110px Manrope, Arial, sans-serif",R.fillText(K.t,256,210);return}if(K.warn){if(R.save(),R.translate(256,128),R.rotate(Math.PI/4),R.fillStyle="#111",R.fillRect(-88,-88,176,176),R.fillStyle="#f5c31c",R.fillRect(-80,-80,160,160),R.restore(),R.strokeStyle="#111",R.fillStyle="#111",R.lineWidth=14,R.lineCap="round",R.lineJoin="round",R.beginPath(),K.warn==="hairpin")R.moveTo(226,190),R.lineTo(226,110),R.arc(256,110,30,Math.PI,0),R.lineTo(286,160),R.stroke(),R.beginPath(),R.moveTo(270,150),R.lineTo(286,176),R.lineTo(302,150),R.fill();else if(K.warn==="curve")R.moveTo(236,196),R.bezierCurveTo(236,140,290,140,290,80),R.stroke(),R.beginPath(),R.moveTo(270,88),R.lineTo(290,56),R.lineTo(310,88),R.fill();else if(K.warn==="rocks"){R.lineWidth=0;for(let[A,O,U]of[[236,170,22],[276,178,16],[256,136,14],[292,140,10]])R.beginPath(),R.arc(A,O,U,0,7),R.fill()}else K.warn==="deer"&&(R.font="120px serif",R.textAlign="center",R.textBaseline="middle",R.fillText("\u{1F98C}",256,132));return}if(K.mile){R.fillStyle="#fff",R.fillRect(176,0,160,256),R.fillStyle="#1d6b3a",R.fillRect(184,8,144,240),R.fillStyle="#fff",R.textAlign="center",R.font="800 34px Manrope, Arial, sans-serif",R.fillText("MILE",256,70),R.font="800 96px Manrope, Arial, sans-serif",R.fillText(K.t,256,190);return}R.fillStyle="#fff",R.fillRect(0,0,512,256),R.fillStyle=K.bg,R.fillRect(8,8,496,240),R.strokeStyle=K.fg||"#fff",R.lineWidth=6,R.strokeRect(22,22,468,212),R.fillStyle=K.fg||"#fff",R.textAlign="center",R.textBaseline="middle",R.font=K.serif===!1?"800 58px Manrope, Arial, sans-serif":"700 60px Gilda Display, Georgia, serif",R.fillText(K.t,256,K.sub?108:128,440),K.sub&&(R.font="700 34px Manrope, Arial, sans-serif",R.fillText(K.sub,256,180,440))}let Mt={scene:r,T:i,L:n,R:s,upd:o,occ:D,add:p,inst:ct,lam:g,lam2:x,free:tt,take:$,gH:m,roadDist:S,faceRoad:gt,signs:dt,prep:He,box:Gt,cyl:ya,colorize:xa,rngF:$n,lin:Pe,canvasTex:Un,mergeGeometries:_e,H:a,opts:t,fbm:fe,sstep:te,sun:f};if(i.TU.some(R=>R)){hy(Mt,e);let R=f.intensity,K=u.intensity,A=1;o.push((O,U)=>{if(!U)return;let F=i.TU[U.i]?1:0;A+=((F?.18:1)-A)*.08,f.intensity=R*A,u.intensity=K*(.35+.65*A)})}return e.scenery(Mt),Mt.stats={gverts:et},{scene:r,sun:f,upd:o,L:n,ctx:Mt}}function hy(i,t){let{T:e,H:n}=i,s=[],r=-1;for(let h=0;h<=e.N;h++){let c=h<e.N&&e.TU[h];c&&r<0&&(r=h),!c&&r>=0&&(s.push([r,h-1]),r=-1)}let o=i.lin(t.tunnelWall||9276036),a=i.lin(16773568),l=i.lin(t.tunnelRock||8157812);for(let[h,c]of s){let u=[],f=[],d=[],g=0,x=14,p=n+1.6;for(let b=h;b<=c+1;b+=2){let B=Math.min(b,c+1)%e.N,T=-e.TZ[B],C=e.TX[B];for(let _=0;_<=x;_++){let v=_/x*Math.PI,y=Math.cos(v)*p,I=Math.sin(v)*6.4;u.push(e.X[B]+T*y,e.Y[B]+I-.2,e.Z[B]+C*y);let H=(_===x/2||_===x/2+1)&&b%16<4;f.push(...H?a:o)}}let m=Math.floor((c+1-h)/2)+1;for(let b=0;b<m-1;b++)for(let B=0;B<x;B++){let T=b*(x+1)+B,C=T+1,_=T+x+1,v=_+1;d.push(T,C,_,C,v,_)}let E=new ue;E.setAttribute("position",new Jt(u,3)),E.setAttribute("color",new Jt(f,3)),E.setIndex(d),E.computeVertexNormals();let S=new Qt(E,new xe({vertexColors:!0,side:Te,emissive:4867644}));i.scene.add(S);for(let[b,B]of[[h,1],[c,-1]]){let T=e.at(b*e.ds),C=Math.atan2(T.tx,T.tz),_=new Ai;_.moveTo(-34,-6),_.lineTo(34,-6),_.lineTo(30,22),_.lineTo(16,30),_.lineTo(-18,29),_.lineTo(-31,21),_.lineTo(-34,-6);let v=new Ws;v.moveTo(-p,-.2),v.lineTo(p,-.2);for(let H=0;H<=16;H++){let j=H/16*Math.PI;v.lineTo(Math.cos(j)*p,Math.sin(j)*6.4-.2)}_.holes.push(v);let y=new Oi(_,{depth:6,bevelEnabled:!1});y.translate(0,0,B>0?-5.5:-.5),y.rotateY(C),y.translate(T.x,T.y,T.z);let I=new Qt(i.prep(y,t.portal||10130828),i.lam);i.add(I)}}}function uy(){let i=[Gt(2.5,1.2,2.6,0,1.3,6.2,16777215),Gt(2.5,2,2.2,0,2.6,5.6,16777215),Gt(2.4,.9,1.4,0,1.25,7.9,16777215)],t=[Gt(2.6,3.2,11.5,0,2.75,-1.2,15659250),Gt(2.62,.3,11.6,0,1.05,-1.2,3159611),Gt(2.2,.8,.08,0,2.9,6.72,1911347),Gt(2,.9,.08,0,2.7,4.48,1911347),Gt(2.3,.5,.1,0,1,8.62,10134442),Gt(.4,.16,.06,-.8,1.35,8.62,16643800),Gt(.4,.16,.06,.8,1.35,8.62,16643800),Gt(.3,.2,.06,-1,1.2,-7,13642282),Gt(.3,.2,.06,1,1.2,-7,13642282),Gt(.16,1.6,.16,-.9,3.6,4.6,10134442),Gt(.16,1.6,.16,.9,3.6,4.6,10134442)];for(let n of[-5.6,-4.3,4.6])for(let s of[-1.05,1.05]){let r=new De(.5,.5,.4,12);r.rotateZ(Math.PI/2),r.translate(s,.5,n),t.push(He(r,1776927))}let e=new De(.5,.5,.4,12);return e.rotateZ(Math.PI/2),{body:_e(i),trim:_e(t),wheel:He(e,1776927),W:2.12,wb:5.6,len:15.5,wz:7}}function fy(){let i=[Gt(1.9,.8,5.2,0,.85,0,16777215),Gt(1.88,.8,2,0,1.6,.55,16777215),Gt(1.9,.5,.1,0,1.45,-2.55,16777215),Gt(.1,.5,2.4,-.9,1.45,-1.4,16777215),Gt(.1,.5,2.4,.9,1.45,-1.4,16777215)],t=[Gt(1.92,.55,1.4,0,1.68,.6,1911347),Gt(1.6,.5,.1,0,1.65,1.56,1911347),Gt(1.7,.2,2.3,0,1.22,-1.4,2764595),Gt(1.95,.22,.14,0,.5,2.62,10134442),Gt(1.95,.22,.14,0,.5,-2.62,10134442),Gt(.36,.14,.06,-.65,.95,2.62,16643800),Gt(.36,.14,.06,.65,.95,2.62,16643800),Gt(.2,.3,.06,-.85,1.1,-2.62,13642282),Gt(.2,.3,.06,.85,1.1,-2.62,13642282)],e=new De(.42,.42,.3,12);return e.rotateZ(Math.PI/2),{body:_e(i),trim:_e(t),wheel:He(e,1776927),W:1.86,wb:1.7,len:5.4}}function pf(i){return i==="truck"?uy():i==="pickup"?fy():sf(i)}var Qc=(i,t,e,n,s,r)=>Array.from({length:r+1},(o,a)=>{let l=(n+(s-n)*a/r)*Math.PI/180;return[Math.round(i+e*Math.cos(l)),Math.round(t+e*Math.sin(l))]}),dy=[[-600,900],[0,905],[600,895],[1100,880],[1380,760],[1480,520],[1400,300],[1220,160],[1300,-20],[1500,-200],[1440,-360],[1250,-410],...Qc(1080,-470,60,90,270,4),[1250,-560],...Qc(1330,-620,60,90,-90,4),[1150,-700],...Qc(990,-760,60,90,270,4),[1160,-850],[1220,-960],[1080,-1060],[700,-1060],[350,-990],[0,-1050],[-300,-980],[-560,-880],[-800,-770],[-1e3,-610],[-1180,-420],[-1300,-200],[-1250,80],[-1350,380],[-1200,700],[-950,880]],py=[[-420,-930],[100,-905],[600,-895],[900,-880],[1330,-870],[1500,-1e3],[1450,-1350],[-300,-1400],[-560,-1180]];function my(i,t,e){let n=1e18,s=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){let[a,l]=e[r],[h,c]=e[o];l>t!=c>t&&i<(h-a)*(t-l)/(c-l)+a&&(s=!s);let u=h-a,f=c-l,d=Math.max(0,Math.min(1,((i-a)*u+(t-l)*f)/(u*u+f*f))),g=i-a-u*d,x=t-l-f*d;n=Math.min(n,g*g+x*x)}return(s?-1:1)*Math.sqrt(n)}var gf=i=>235+40*Math.sin(i/120)+.15*(i-1300),xf=i=>i>800&&i<2100,gy=[[-1720,260,120,110,1],[-1580,760,95,95,0],[-1900,-120,170,120,2],[-760,330,70,85,1],[-620,560,34,70,3],[-980,120,40,60,3],[-200,1350,160,95,2],[450,1260,85,105,1],[900,1400,120,80,0],[1700,1150,150,120,2],[1900,400,120,115,1],[1850,-300,95,90,0],[-1500,-700,120,100,0],[-1650,-1200,200,120,2],[700,420,90,75,0],[300,520,50,90,3],[-150,300,110,70,2],[1050,-150,60,70,1],[2300,900,200,140,2],[-2300,600,240,150,2]],ls=null;function mf(i,t){let e=4+7*(fe(i/300+4,t/300)-.45)+3.2*Math.sin(i/105+1.3)*Math.cos(t/260)+1.5*fe(i/40,t/40),n=my(i,t,py),s=78*(.3+.7*te(-460,300,i))+2*fe(i/60,t/60),r=i>860&&t>-900?560:i<-300?280:60,o=n<0?1:Math.max(0,1-n/r),a=r>200?Math.pow(o,.8):te(0,1,o);if(e=e+(s-e)*a*(n<0,1),n>0&&r<200&&(e+=10*Math.max(0,1-n/200)*fe(i/30,t/30)),ls){let h=1e18,c=0;for(let d=0;d<ls.length;d++){let g=(ls[d][0]-i)**2+(ls[d][1]-t)**2;g<h&&(h=g,c=d)}let u=Math.sqrt(h),f=te(0,14,c)*te(0,14,ls.length-1-c);u<330&&f>0&&(e+=58*f*te(15,42,u)*(1-te(170,330,u))*(.8+.4*fe(i/70,t/70)))}let l=Math.abs(t-gf(i));return l<70&&xf(i)&&(e-=9*(1-te(22,70,l))*te(800,900,i)*(1-te(2e3,2100,i))),e}var yf={id:"arizona",name:"Arizona",seed:21,cp:dy,nat:mf,smooth:34,band:14,fineCell:8,margin:1e3,trafficMul:2.2,kinds:["sedan","suv","truck","pickup"],runs:{run:[.29,.62],run2:[0,1]},town:[[.975,.035],[.8,.845]],init(i){ls=[];for(let t=i.sec(.695);t<i.sec(.795);t+=6)ls.push([i.X[t],i.Z[t]])},roadAdj(i,t,e){if(t>.255&&t<.3&&(e=Math.max(e,6.8*te(.255,.268,t)*(1-te(.287,.3,t))+e*0)),t>.36&&t<.53){let n=te(.372,.522,t);return 6+(mf(1080,-1e3)-6)*n}return e},noBridge:[[.32,.7]],bridges:[[.271,.283]],where:{what:"Drive across the Arizona desert: a long straight highway, a bridge over a dry wash, hairpins up a red-rock mesa, a canyon pass and the Relaxtay Arizona resort.",run:"the road up the mesa",run2:"the whole Arizona loop"},lights:{day:{zen:2783448,hor:15326411,low:13081196,sun:16773596,sunI:3,hemiS:13624063,hemiG:11696722,hemiI:1.05,fog:14468008,fogN:700,fogF:4300,dir:[-.5,.66,.42],exp:1,clouds:.3},sunset:{zen:2834316,hor:16752736,low:6961728,sun:16754792,sunI:2.5,hemiS:16763040,hemiG:8014394,hemiI:.85,fog:15245946,fogN:600,fogF:4e3,dir:[.72,.2,-.66],exp:1,clouds:.45}},farColor:13209438,farY:-2,ring:{r:2700,h0:70,h1:330,h2:60,rows:[[0,-10,11892300],[.5,.45,10119770],[1,1,9074064]]},road:{asphalt:"#3d3f42",grain:52,edge:"#f2f2ee",center:"#f2c230",warm:3,cracks:!0},shoulder:13148787,shoulder2:13805174,deck:12760226,rail:96133,pave:14206632,groundColor(i,t,e,n,s){let r=fe(i/55,t/55),o=fe(i/9,t/9),a=.78,l=.47,h=.26,c=te(.45,.7,fe(i/240+9,t/240));a+=(.62-a)*c,l+=(.27-l)*c,h+=(.13-h)*c;let u=te(.55,.75,r);a+=(.86-a)*u*.5,l+=(.62-l)*u*.5,h+=(.38-h)*u*.5;let f=te(.1,.3,n);if(f>0){let p=Math.sin(e*.42+fe(i/80,t/80)*3)*.5+.5,m=te(.86,.97,Math.sin(e*.13+1.7)*.5+.5),E=.46+.16*p+.28*m,S=.15+.1*p+.3*m,b=.06+.05*p+.2*m;a+=(E-a)*f,l+=(S-l)*f,h+=(b-h)*f}let d=Math.abs(t-gf(i));if(d<30&&xf(i)){let p=1-te(8,30,d);a+=(.9-a)*p,l+=(.72-l)*p,h+=(.5-h)*p}let g=Math.hypot(i+1240,t+300);if(g<230){let p=(1-te(150,230,g))*te(.35,.5,fe(i/30,t/30)+.2);a+=(.2-a)*p,l+=(.38-l)*p,h+=(.09-h)*p}if(e>40&&n<.1){let p=te(40,55,e)*.55;a+=(.55-a)*p,l+=(.33-l)*p,h+=(.17-h)*p}let x=.9+.2*o;return[a*x,l*x,h*x]},scenery:xy};function xy(i){let{T:t,R:e,inst:n,lam:s,lam2:r,free:o,take:a,gH:l,prep:h,box:c,cyl:u,lin:f,canvasTex:d,mergeGeometries:g,H:x,scene:p,add:m,faceRoad:E,rngF:S}=i,b=(Y,ct,q,st)=>{let N=S(st),D=[],tt=[],$=[],gt=44,dt=[],Et=q===3?[[0,1.5],[.08,1.15],[.16,.9],[.22,.8],[.4,.78],[.55,.74],[.7,.72],[.82,.7],[.86,.78],[.92,.76],[1,.72]]:[[0,1.6],[.1,1.32],[.2,1.12],[.28,1.03],[.32,1],[.45,.985],[.6,.97],[.63,.94],[.66,.935],[.8,.92],[.9,.9],[.93,.965],[.97,.955],[1,.93]],Mt=[];for(let L=0;L<5;L++)Mt.push([N()*6.28,.1+N()*.18,1+(N()*3|0)]);let R=L=>{let V=1;for(let[Q,w,M]of Mt)V+=w*Math.sin(L*M+Q);return q===2&&(V*=1+.55*Math.abs(Math.cos(L))),V},K=(L,V)=>{if(V)return[.52,.25,.12];let Q=[[0,[.48,.17,.07]],[.35,[.6,.24,.1]],[.6,[.66,.3,.13]],[.64,[.82,.55,.32]],[.7,[.62,.26,.11]],[.93,[.5,.19,.08]],[1,[.56,.24,.1]]];for(let w=1;w<Q.length;w++)if(L<=Q[w][0]){let M=(L-Q[w-1][0])/(Q[w][0]-Q[w-1][0]);return Q[w-1][1].map((k,nt)=>k+(Q[w][1][nt]-k)*M)}return Q[Q.length-1][1]};Et.forEach(([L,V],Q)=>{let w=[];for(let M=0;M<gt;M++){let k=M/gt*Math.PI*2,nt=Y*V*R(k)*(1+.06*(fe(k*3+st,L*9)-.5)+.025*(N()-.5))*(1-.05*Math.pow(Math.abs(Math.sin(k*22+st)),6)*(L>.1&&L<.9?1:0));w.push(D.length/3),D.push(Math.cos(k)*nt,L*ct-(Q===0?6:0),Math.sin(k)*nt);let lt=K(L,Q===0),at=.92+.16*N();tt.push(lt[0]*at,lt[1]*at,lt[2]*at)}dt.push(w)});for(let L=0;L<dt.length-1;L++)for(let V=0;V<gt;V++){let Q=dt[L][V],w=dt[L][(V+1)%gt],M=dt[L+1][V],k=dt[L+1][(V+1)%gt];$.push(Q,M,w,w,M,k)}let A=dt[dt.length-1],O=D.length/3;D.push(0,ct+1,0),tt.push(.58,.27,.12);for(let L=0;L<gt;L++)$.push(O,A[(L+1)%gt],A[L]);let U=new ue;U.setAttribute("position",new Jt(D,3)),U.setAttribute("color",new Jt(tt,3)),U.setIndex($),U=U.toNonIndexed(),U.computeVertexNormals();let F=[U];if(q===1){let L=b(Y*.22,ct*.92,3,st+5);L.translate(Y*1.45,0,Y*.2),F.push(L)}return F.length>1?g(F):U},B=new xe({vertexColors:!0,flatShading:!0});gy.forEach(([Y,ct,q,st,N],D)=>{let tt=b(q,st,N,100+D),$=new Qt(tt,B);$.position.set(Y,l(Y,ct)-2,ct),$.rotation.y=D*1.7,m($,!0,!0),a(Y,ct,q*1.6)});{let Y=t.sec(.705),ct=t.sec(.783),q=[],st=[],N=[],D=S(77);for(let $ of[-1,1]){let gt=!0,dt=null;for(let Et=Y;Et<=ct;Et+=4){let Mt=-t.TZ[Et],R=t.TX[Et],K=Math.min(1,(Et-Y)/60,(ct-Et)/60),A=(34+26*fe(Et/90,$*3))*(.25+.75*K),O=[],U=[[x+9,-4],[x+10+2*D(),.18],[x+12+4*D(),.42],[x+11+3*D(),.62],[x+15+4*D(),.66],[x+17+5*D(),.9],[x+26+8*D(),1],[x+70,1.02]];for(let[F,L]of U){O.push(q.length/3),q.push(t.X[Et]+Mt*F*$,t.Y[Et]+(L<0?L:L*A),t.Z[Et]+R*F*$);let V=L<.3?[.5,.19,.08]:L<.6?[.64,.28,.12]:L<.7?[.84,.56,.33]:[.58,.24,.1],Q=.9+.2*D();st.push(V[0]*Q,V[1]*Q,V[2]*Q)}if(dt)for(let F=0;F<O.length-1;F++){let L=dt[F],V=dt[F+1],Q=O[F],w=O[F+1];$>0?N.push(L,V,Q,V,w,Q):N.push(L,Q,V,V,Q,w)}dt=O}}let tt=new ue;tt.setAttribute("position",new Jt(q,3)),tt.setAttribute("color",new Jt(st,3)),tt.setIndex(N),tt=tt.toNonIndexed(),tt.computeVertexNormals(),m(new Qt(tt,new xe({vertexColors:!0,flatShading:!0,side:Te})),!0,!0)}let T=Y=>{let ct=S(Y),q=[],st=5603391,N=6+ct()*3,D=new De(.34,.42,N,8,2);D.translate(0,N/2,0),q.push(h(D,st));let tt=new Qn(.34,9,4,0,Math.PI*2,0,Math.PI/2);tt.translate(0,N,0),q.push(h(tt,st));let $=1+(ct()*3|0);for(let dt=0;dt<$;dt++){let Et=ct()*6.28,Mt=N*(.4+ct()*.25),R=.9+ct()*.5,K=1.6+ct()*1.8,A=Math.cos(Et),O=Math.sin(Et),U=new De(.24,.24,R,7);U.rotateZ(Math.PI/2),U.translate(R/2,0,0),U.rotateY(-Et),U.translate(0,Mt,0),q.push(h(U,st));let F=new De(.24,.26,K,7);F.translate(A*R,Mt+K/2,O*R),q.push(h(F,st));let L=new Qn(.24,7,3,0,Math.PI*2,0,Math.PI/2);L.translate(A*R,Mt+K,O*R),q.push(h(L,st))}let gt=g(q);{let dt=gt.attributes.color,Et=gt.attributes.position;for(let Mt=0;Mt<dt.count;Mt++){let R=.8+.3*Math.abs(Math.sin(Math.atan2(Et.getZ(Mt),Et.getX(Mt))*6));dt.setXYZ(Mt,dt.getX(Mt)*R,dt.getY(Mt)*R,dt.getZ(Mt)*R)}}return gt},C=[],_=[],v=[],y=[],I=[],H=S(5);for(let Y=0;Y<9e3&&C.length+_.length<1500;Y++){let ct=t.at(H()*t.LEN),q=H()<.5?-1:1,st=x+9+Math.pow(H(),1.6)*240,N=t.at(ct.i*t.ds,q*st);if(t.TOWN[N.i]||t.BR[N.i]||!o(N.x,N.z,1.5,6))continue;let D=l(N.x,N.z);D>50&&H()<.6||(H()<.5?C:_).push({x:N.x,y:D-.2,z:N.z,ry:H()*6.28,s:.75+H()*.5})}for(let Y=0;Y<7e3;Y++){let ct=t.at(H()*t.LEN),q=H()<.5?-1:1,st=x+6+Math.pow(H(),1.3)*200,N=t.at(ct.i*t.ds,q*st);if(t.BR[N.i]||t.nearest(N.x,N.z,3).d<x+5)continue;let tt=l(N.x,N.z),$=[7306565,9080661,8096335,10197604,6254140][H()*5|0];v.push({x:N.x,y:tt+.1,z:N.z,ry:H()*6,s:.5+H()*.9,c:$})}for(let Y=0;Y<3500;Y++){let ct=t.at(H()*t.LEN),q=H()<.5?-1:1,st=x+7+Math.pow(H(),1.5)*260,N=t.at(ct.i*t.ds,q*st);if(t.BR[N.i]||t.nearest(N.x,N.z,3).d<x+6)continue;let tt=.6+Math.pow(H(),3)*4;y.push({x:N.x,y:l(N.x,N.z)-tt*.2,z:N.z,ry:H()*6,rx:H()*.5,s:tt,sy:tt*(.6+H()*.4),c:[10504746,11754035,9388326,12610112][H()*4|0]})}for(let Y=0;Y<700;Y++){let ct=t.at(H()*t.LEN),q=H()<.5?-1:1,st=x+6+H()*60,N=t.at(ct.i*t.ds,q*st);t.nearest(N.x,N.z,3).d<x+5||t.BR[N.i]||I.push({x:N.x,y:l(N.x,N.z),z:N.z,ry:H()*6,s:.7+H()*.5})}n(T(3),s,C,!0,!1,900),n(T(8),s,_,!0,!1,900);{let Y=new vi(.8,0);Y.scale(1,.6,1);let ct=Y.attributes.position;for(let q=0;q<ct.count;q++){let st=.8+.4*fe(ct.getX(q)*3+1,ct.getZ(q)*3+ct.getY(q));ct.setXYZ(q,ct.getX(q)*st,ct.getY(q)*st,ct.getZ(q)*st)}n(h(Y,16777215),s,v,!1,!0,420)}{let Y=new qs(1,0),ct=Y.attributes.position;for(let q=0;q<ct.count;q++)ct.setY(q,Math.max(-.3,ct.getY(q)));n(h(Y,16777215),new xe({vertexColors:!0,flatShading:!0}),y,!0,!0,650)}{let Y=[];for(let[ct,q,st,N,D]of[[0,.45,0,0,1],[.35,.95,.1,.5,.8],[-.3,1,-.1,-.4,.75],[.1,1.45,0,.2,.6]]){let tt=new Qn(.42,6,4);tt.scale(1*D,1.15*D,.28*D),tt.rotateY(N),tt.translate(ct,q,st),Y.push(h(tt,7245637))}n(g(Y),s,I,!1,!1,300)}{let Y=[],ct=[];for(let D=30;D<t.LEN;D+=55){let tt=t.at(D).i,$=tt/t.N;if(!($<.3||$>.86)||t.BR[tt]||t.TOWN[tt])continue;let gt=t.at(D,-(x+13));Y.push({x:gt.x,y:l(gt.x,gt.z)-.3,z:gt.z,ry:Math.atan2(gt.tx,gt.tz)})}let q=[u(.13,.17,9,6,0,4.5,0,7232068),c(2.6,.14,.14,0,8.4,0,7232068),c(.1,.25,.1,-1.1,8.6,0,14211280),c(.1,.25,.1,1.1,8.6,0,14211280)];n(g(q),s,Y,!0,!1,900);let st=[];for(let D=0;D<Y.length-1;D++){let tt=Y[D],$=Y[D+1];if(!(Math.hypot(tt.x-$.x,tt.z-$.z)>80))for(let gt of[-1.1,1.1]){let dt=Math.cos(tt.ry),Et=Math.sin(tt.ry),Mt=Math.cos($.ry),R=Math.sin($.ry),K=[tt.x+dt*gt,tt.y+8.75,tt.z-Et*gt],A=[$.x+Mt*gt,$.y+8.75,$.z-R*gt];for(let O=0;O<6;O++){let U=O/6,F=(O+1)/6,L=V=>-1.1*4*V*(1-V);st.push(K[0]+(A[0]-K[0])*U,K[1]+(A[1]-K[1])*U+L(U),K[2]+(A[2]-K[2])*U,K[0]+(A[0]-K[0])*F,K[1]+(A[1]-K[1])*F+L(F),K[2]+(A[2]-K[2])*F)}}}let N=new ue;N.setAttribute("position",new Jt(st,3)),p.add(new Gs(N,new ns({color:2762274,fog:!0})))}let j=[],ot=(Y,ct,q)=>d(Y,ct,q),et=(Y,ct,q,st,N,D,tt,$=!0)=>{let gt=new Qt(new Ne(ct,q),new xe({map:Y,transparent:!0,side:$?Te:jn,emissive:16777215,emissiveMap:Y,emissiveIntensity:.25}));return gt.position.set(st,N,D),gt.rotation.y=tt,p.add(gt),gt},z=(Y,ct,q,st)=>{let N=t.at(Y,ct*q),D=l(N.x,N.z);return{q:N,y:D,ry:E(N,ct)}},it=(Y,ct,q,st,N,D)=>{let tt=new Qt(Y,ct||s);return tt.position.set(q,st,N),tt.rotation.y=D,m(tt,!0,!0),tt};{let{q:Y,y:ct,ry:q}=z(t.LEN*.992,-1,x+22);a(Y.x,Y.z,22);let st=[c(16,.9,10,0,5.4,0,16777215),c(16.2,.35,10.2,0,5,0,13120811),c(16.2,.25,10.2,0,5.95,0,96133)];for(let[tt,$]of[[-6,-3],[6,-3],[-6,3],[6,3]])st.push(c(.5,5,.5,tt,2.5,$,15658734));for(let tt of[-3.5,3.5]){st.push(c(2.6,.3,1.4,tt,.15,0,13619151));for(let $ of[-.3,.3])st.push(c(.8,1.7,.5,tt,1.15,$*2,13120811),c(.6,.5,.05,tt,1.5,$*2+($>0?.26:-.26),1911347))}st.push(c(12,4.2,7,0,2.1,-12,15853266),c(12.4,.5,7.4,0,4.4,-12,13120811),c(9,2,.1,0,1.6,-8.45,2310479),c(1.6,2.4,.12,-4.2,1.2,-8.45,5913124)),st.push(u(.18,.18,9,8,9.5,4.5,4.5,9081753)),it(g(st),s,Y.x,ct,Y.z,q);let N=ot(256,320,tt=>{tt.fillStyle="#fff",tt.fillRect(0,0,256,320),tt.fillStyle="#c8352b",tt.fillRect(10,10,236,110),tt.fillStyle="#fff",tt.font="800 78px Manrope, Arial, sans-serif",tt.textAlign="center",tt.fillText("GAS",128,92),tt.fillStyle="#111",tt.fillRect(10,130,236,180),tt.fillStyle="#ffd34d",tt.font="800 40px Manrope, Arial, sans-serif",["REG  3.49","PLUS 3.79","DSL  3.99"].forEach(($,gt)=>tt.fillText($,128,180+gt*52))}),D=new X(9.5,9.6,4.5).applyAxisAngle(new X(0,1,0),q);et(N,2.6,3.2,Y.x+D.x,ct+D.y,Y.z+D.z,q)}{let{q:Y,y:ct,ry:q}=z(t.LEN*.998,1,x+20);a(Y.x,Y.z,20);let st=[c(18,4.4,8,0,2.2,0,15265007),c(18.4,.5,8.4,0,4.6,0,96133),c(18.1,.6,8.1,0,1,0,13120811),c(16,1.8,.1,0,2.7,4.03,2310479),c(1.8,2.6,.12,6.5,1.3,4.06,9425882)],N=new De(4,4,4.4,16,1,!1,0,Math.PI);N.translate(0,2.2,0),N.rotateY(Math.PI/2),N.translate(9,0,0),st.push(h(N,15265007)),st.push(c(12,.2,6,-1,.1,9,9276036)),it(g(st),s,Y.x,ct,Y.z,q);let D=ot(512,192,$=>{$.clearRect(0,0,512,192),$.fillStyle="#0d1517",$.beginPath(),$.roundRect(6,6,500,180,40),$.fill(),$.strokeStyle="#2ad6e8",$.lineWidth=8,$.beginPath(),$.roundRect(18,18,476,156,32),$.stroke(),$.fillStyle="#ff5a5f",$.font="italic 800 110px Manrope, Arial, sans-serif",$.textAlign="center",$.textBaseline="middle",$.fillText("DINER",256,102)}),tt=new X(0,7.2,0).applyAxisAngle(new X(0,1,0),q);et(D,9,3.4,Y.x+tt.x,ct+tt.y,Y.z+tt.z,q)}{let{q:Y,y:ct,ry:q}=z(t.LEN*.012,1,x+24);a(Y.x,Y.z,26);let st=[c(34,3.4,8,0,1.7,0,15916224),c(35,.4,9.6,0,3.55,.6,9062958)];for(let $=0;$<9;$++){let gt=-15+$*3.75;st.push(c(1.1,2.2,.1,gt,1.1,4.03,[96133,13120811,15775034][$%3]),c(1.2,.9,.1,gt+1.4,1.9,4.03,2310479))}for(let $=0;$<8;$++)st.push(c(.18,3.2,.18,-15.8+$*4.5,1.6,4.9,7227954));it(g(st),s,Y.x,ct,Y.z,q);let N=ot(256,512,$=>{$.fillStyle="#017785",$.fillRect(0,0,256,512),$.fillStyle="#fff",$.font="800 92px Manrope, Arial, sans-serif",$.textAlign="center","MOTEL".split("").forEach((gt,dt)=>$.fillText(gt,128,100+dt*92)),$.strokeStyle="#ffd34d",$.lineWidth=10,$.strokeRect(12,12,232,488)}),D=new X(-19,8,5).applyAxisAngle(new X(0,1,0),q);et(N,3,6,Y.x+D.x,ct+D.y,Y.z+D.z,q);let tt=u(.2,.2,5,8,0,2.5,0,9081753);it(tt,s,Y.x+D.x,ct,Y.z+D.z,0)}{let{q:Y,y:ct}=z(t.LEN*.02,-1,x+46);a(Y.x,Y.z,10);let q=[];for(let[$,gt]of[[-3,-3],[3,-3],[-3,3],[3,3]])q.push(u(.25,.3,16,6,$,8,gt,10134442));let st=new De(5.5,5.5,6,20);st.translate(0,19,0),q.push(h(st,15265007));let N=new Fi(5.8,2.6,20);N.translate(0,23.3,0),q.push(h(N,13120811)),it(g(q),s,Y.x,ct,Y.z,0);let D=ot(512,128,$=>{$.clearRect(0,0,512,128),$.fillStyle="#017785",$.font="800 84px Manrope, Arial, sans-serif",$.textAlign="center",$.textBaseline="middle",$.fillText("RED MESA",256,68)}),tt=t.at(t.LEN*.02);et(D,9,2.2,Y.x-tt.tz*-5.6,ct+19,Y.z+tt.tx*-5.6,Math.atan2(-tt.tz,tt.tx)+Math.PI/2)}{let Y=()=>{let q=[c(9,3.6,8,0,1.8,0,16777215),c(9.4,.5,8.4,0,3.75,0,16777215)];for(let st=0;st<4;st++)q.push(c(.25,.25,1.2,-3.4+st*2.3,3.2,4.4,7227954));return q.push(c(1.2,2.2,.1,1.5,1.1,4.03,5913124),c(1.3,1.1,.1,-2,1.9,4.03,2310479),c(1.3,1.1,.1,-2,1.9,-4.03,2310479)),g(q)},ct=[];for(let q=-t.LEN*.03;q<t.LEN*.045;q+=9)for(let st of[-1,1]){if(e()<.45)continue;let N=x+14+e()*40,D=t.at(q,st*N);o(D.x,D.z,7,5)&&(a(D.x,D.z,7),ct.push({x:D.x,y:l(D.x,D.z)-.1,z:D.z,ry:E(D,st),c:[14726282,14196848,15254684,13604464,15782576][e()*5|0],s:.85+e()*.3}))}n(Y(),s,ct,!0,!0)}{let Y=()=>{let V=[];V.push(c(13,3.4,9,0,1.7,0,16250352),c(7.5,3,7,-2.6,4.9,-.6,16250352),c(13.4,.3,9.4,0,3.55,0,16250352),c(7.9,.3,7.4,-2.6,6.55,-.6,16250352));let Q=(w,M,k,nt,lt)=>[c(w+.1,.34,.16,k,nt,lt+M/2,96133),c(w+.1,.34,.16,k,nt,lt-M/2,96133),c(.16,.34,M,k+w/2,nt,lt,96133),c(.16,.34,M,k-w/2,nt,lt,96133)];V.push(...Q(13.4,9.4,0,3.62,0),...Q(7.9,7.4,-2.6,6.62,-.6)),V.push(c(6,2.4,.1,2.8,1.5,4.53,2310479),c(3,2,.1,-4.2,1.5,4.53,2310479),c(5.5,1.8,.1,-2.6,4.8,2.93,2310479)),V.push(c(9,.35,5,1.8,.18,7.4,15260868),c(7.2,.12,3.4,1.8,.4,7.4,3129552),c(7.4,.3,.2,1.8,.45,9.2,96133));for(let w of[3.8,6.2])V.push(c(.12,2.6,.12,w,1.3,9.6,9071178));return V.push(c(3,.14,2.4,5,2.6,8.4,9071178)),g(V)},ct=[],q=[],st=0;for(let U=t.LEN*.797;U<t.LEN*.85;U+=15)for(let F of[-1,1]){if(e()<.3)continue;let L=x+22+e()*30,V=t.at(U,F*L);o(V.x,V.z,10,10)&&(a(V.x,V.z,10),ct.push({x:V.x,y:l(V.x,V.z)-.1,z:V.z,ry:E(V,F),c:16777215,s:.95+e()*.1}),st++)}n(Y(),s,ct,!0,!0);let N=t.at(t.LEN*.823,-(x+48)),D=l(N.x,N.z),tt=E(N,-1);a(N.x,N.z,30);{let U=[c(30,6,16,0,3,0,16250352),c(31,.5,17,0,6.2,0,16250352),c(31.2,.4,.2,0,6.3,8.55,96133),c(31.2,.4,.2,0,6.3,-8.55,96133),c(26,3.6,.1,0,2.6,8.03,2310479),c(20,.4,12,0,.2,18,15260868),c(17,.12,9,0,.45,18,3129552)];for(let F=0;F<6;F++)U.push(c(.4,5.8,.4,-12.5+F*5,2.9,9.5,14206632));U.push(c(28,.5,3,0,6,9.6,14206632)),it(g(U),s,N.x,D,N.z,tt)}let $=new Image;$.src="/play-preview/img/logo.png";let gt=(U,F,L)=>{let V=ot(U,F,Q=>L(Q,!1));return $.onload=()=>{let Q=V.image,w=Q.getContext("2d");w.clearRect(0,0,U,F),L(w,!0),V.needsUpdate=!0},V},dt=gt(1024,256,(U,F)=>{U.clearRect(0,0,1024,256),U.fillStyle="#017785",U.textAlign="center",U.textBaseline="middle",U.font="400 120px Gilda Display, Georgia, serif",U.fillText("RELAXTAY",512,110),U.font="700 50px Manrope, Arial, sans-serif",U.fillText("A R I Z O N A",512,205)});{let U=new X(0,9.4,8).applyAxisAngle(new X(0,1,0),tt);et(dt,18,4.5,N.x+U.x,D+U.y,N.z+U.z,tt)}let Et=t.LEN*.797,Mt=t.at(Et),R=Mt.y,K=Math.atan2(Mt.tx,Mt.tz);{let U=[];for(let L of[-1,1])U.push(c(2.4,8,2.4,L*(x+2.6),4,0,13208154),c(2.9,.6,2.9,L*(x+2.6),8.2,0,11892300),c(3,.8,3,L*(x+2.6),.4,0,11892300));U.push(c(2*x+8,1.9,1.2,0,8.4,0,96133),c(2*x+8.4,.25,1.4,0,9.45,0,16777215)),it(g(U),s,Mt.x,R,Mt.z,K),a(Mt.x,Mt.z,8);let F=gt(2048,192,(L,V)=>{L.fillStyle="#017785",L.fillRect(0,0,2048,192),L.fillStyle="#fff",L.fillRect(0,10,2048,5),L.fillRect(0,177,2048,5),L.textAlign="center",L.textBaseline="middle",L.font="400 120px Gilda Display, Georgia, serif",L.fillText("RELAXTAY  ARIZONA",1024,102,1700)});for(let L of[1,-1]){let V=new Qt(new Ne(2*x+7,1.55),new xe({map:F,emissive:16777215,emissiveMap:F,emissiveIntensity:.2}));V.position.set(Mt.x-Mt.tx*.62*L,R+8.4,Mt.z-Mt.tz*.62*L),V.rotation.y=K+(L>0?Math.PI:0),p.add(V)}}let A=ga(S(11),9),O=[];for(let U=t.LEN*.79;U<t.LEN*.855;U+=11)for(let F of[-1,1]){let L=t.at(U+e()*4,F*(x+3.6+e()*1.5));t.BR[L.i]||O.push({x:L.x,y:l(L.x,L.z)-.1,z:L.z,ry:e()*6,s:.85+e()*.3})}for(let U=0;U<120;U++){let F=-1240+(e()-.5)*380,L=-300+(e()-.5)*420;o(F,L,2,6)&&O.push({x:F,y:l(F,L)-.1,z:L,ry:e()*6,s:.8+e()*.4})}n(A.trunk,s,O,!0,!1,900),n(A.fronds,r,O,!0,!1,900)}{let Y=[];for(let q=0;q<t.N;q+=14)if(t.BR[q]){let st=i.gH(t.X[q],t.Z[q]);if(t.Y[q]-st<2.5)continue;for(let N of[-1,1]){let D=t.at(q*t.ds,N*3.6);Y.push({x:D.x,y:t.Y[q]-1.3,z:D.z,sy:(t.Y[q]-1.3-st+1)/9})}}let ct=new De(.7,.8,9,10);ct.translate(0,-4.5,0),Y.length&&n(h(ct,12760226),s,Y)}let J=[{t:"Welcome to Red Mesa",sub:"Pop. 312 \xB7 Elev. 4,820 ft",bg:"#8a3a22"},{t:"65",speed:!0,w:1.3,h:1.6,uw:.55},{warn:"curve",w:1.8,h:1.8,uw:.55},{warn:"hairpin",w:1.8,h:1.8,uw:.55},{t:"Mesa Lookout",sub:"Scenic view \xB7 1 mi",bg:"#5a3a24"},{t:"Canyon Pass",sub:"Falling rocks",bg:"#8a3a22"},{t:"Relaxtay Arizona",sub:"Resort \xB7 Spa \xB7 Villas",bg:"#017785"},{t:"Dry Wash",sub:"Do not enter when flooded",bg:"#1f5f6b",serif:!1},{warn:"rocks",w:1.8,h:1.8,uw:.55},{t:"Valley Drive",sub:"Buttes \xB7 Scenic route",bg:"#5b6f2c"}];for(let Y=1;Y<=12;Y++)J.push({mile:!0,t:String(Y),w:.6,h:1,uw:.32});let yt=[{s:t.LEN*.955,k:0},{s:t.LEN*.05,k:1},{s:t.LEN*.19,k:2},{s:t.LEN*.268,k:7},{s:t.LEN*.36,k:3},{s:t.LEN*.43,k:3},{s:t.LEN*.48,k:3},{s:t.LEN*.55,k:4},{s:t.LEN*.69,k:5},{s:t.LEN*.72,k:8},{s:t.LEN*.78,k:6},{s:t.LEN*.86,k:9},{s:t.LEN*.9,k:1},{s:t.LEN*.3,k:2},{s:t.LEN*.62,k:1}];for(let Y=1;Y<=12;Y++){let ct=Y*805%t.LEN;ct>t.LEN-100||yt.push({s:ct,k:9+Y,off:3.2,y:1.3})}i.signs(J,yt.filter(Y=>!t.BR[t.at(Y.s).i]))}var Af=(i,t,e,n,s,r)=>Array.from({length:r+1},(o,a)=>{let l=(n+(s-n)*a/r)*Math.PI/180;return[Math.round(i+e*Math.cos(l)),Math.round(t+e*Math.sin(l))]}),yy=[[-300,420],[200,400],[600,370],[850,250],[880,60],...Af(960,-60,80,180,360,4),[1060,120],...Af(1140,160,80,180,0,4),[1230,-60],[1210,-300],[1060,-470],[800,-560],[450,-600],[100,-570],[-300,-530],[-650,-430],[-900,-250],[-960,50],[-800,300],[-560,420]],Fr=[[0,3.5],[.15,4],[.2,8],[.25,26],[.33,52],[.4,76],[.45,92],[.52,104],[.58,112],[.66,100],[.76,64],[.83,26],[.875,5],[.92,4],[1,3.5]],vf=i=>{i=(i%1+1)%1;for(let t=1;t<Fr.length;t++)if(i<=Fr[t][0]){let[e,n]=Fr[t-1],[s,r]=Fr[t],o=(i-e)/(s-e),a=o*o*(3-2*o);return n+(r-n)*a}return Fr[0][1]},Mf=[[.47,.5],[.605,.63]],Ay=i=>{let t=0;for(let[e,n]of Mf){let s=(e+n)/2,r=(n-e)/2,o=Math.abs(i-s);o>.5&&(o=1-o),t=Math.max(t,48*(1-te(r-.004,r+.05,o)))}return t},Qs=i=>492+25*Math.sin(i/170)+12*Math.sin(i/61),$c=i=>-880-1.2*(i-170)+18*Math.sin(i/50),Mn=null;function vy(i,t){let e=0,n=.5,s=1;for(let r=0;r<4;r++)e+=n*(1-Math.abs(2*fe(i*s,t*s)-1)),n*=.5,s*=2.1;return e}function My(i,t){let e=Qs(i);if(t>e-4&&t<e+950){let h=t-e;return Math.max(-14,1.2-h*.09)+(h>700?(h-700)*.8*(.6+.6*fe(i/200,t/200)):0)}let n=4,s=2e3,r=0;if(Mn){let h=(i-Mn.x0)/Mn.c,c=(t-Mn.z0)/Mn.c,u=Math.floor(h),f=Math.floor(c);if(u>=0&&f>=0&&u<Mn.nx-1&&f<Mn.nz-1){let d=h-u,g=c-f,x=f*Mn.nx+u,p=m=>(m[x]*(1-d)+m[x+1]*d)*(1-g)+(m[x+Mn.nx]*(1-d)+m[x+Mn.nx+1]*d)*g;n=p(Mn.y),s=p(Mn.d),r=p(Mn.bm)}}let o=Math.max(0,s-16),a=te(380,-200,t),l=n+(o*(.14+.36*a)+o*o*75e-5*(.4+a))*(.55+.9*vy(i/420,t/420))*(1-te(Qs(i)-180,Qs(i),t)*.85)+3*fe(i/30,t/30);if(l+=r*(1-te(80,600,s)),t>-150){let h=Math.abs(i-$c(t));h<70&&(l=Math.min(l,-2.2+60*te(9,70,h)+4*te(6,18,h)))}return l}function by(i,t){let e=Qs(i)-t;return t>-150&&(e=Math.min(e,Math.abs(i-$c(t))-9)),e}var bf={id:"mountains",name:"Mountains",seed:33,cp:yy,nat:My,water:by,smooth:28,band:12,fineCell:8,margin:1100,trafficMul:1.4,kinds:["sedan","suv","pickup"],runs:{run:[.17,.6],run2:[0,1]},tunnels:Mf,town:[[.535,.565]],deckH:4.5,waterY:.3,farColor:5992282,farY:-1,init(i){let e=i.box.x0-1200,n=i.box.z0-1200,s=Math.ceil((i.box.x1-e+1200)/30)+1,r=Math.ceil((i.box.z1-n+1200)/30)+1,o=new Float32Array(s*r),a=new Float32Array(s*r),l=new Float32Array(s*r),h=[];for(let c=0;c<i.N;c+=8)h.push([i.X[c],i.Z[c],vf(c/i.N),Ay(c/i.N)]);for(let c=0;c<r;c++)for(let u=0;u<s;u++){let f=e+u*30,d=n+c*30,g=1e18,x=0,p=0,m=0;for(let[S,b,B,T]of h){let C=(S-f)**2+(b-d)**2;C<g&&(g=C);let _=1/Math.pow(C+900,2);x+=_,p+=_*B,m+=_*T}let E=c*s+u;o[E]=p/x,l[E]=m/x,a[E]=Math.sqrt(g)}Mn={x0:e,z0:n,c:30,nx:s,nz:r,y:o,d:a,bm:l}},roadAdj(i,t,e){return vf(t)},where:{what:"Drive through the mountains: along a blue lake, up the hairpins through pine forest, through two tunnels to the Alpine Lodge, and home over the wooden bridge.",run:"up the mountain to the tunnels",run2:"the whole mountain loop"},lights:{day:{zen:2060240,hor:14215412,low:7309984,sun:16774374,sunI:2.8,hemiS:13952767,hemiG:7109210,hemiI:1.05,fog:13229032,fogN:500,fogF:3600,dir:[-.45,.7,.5],water:2785178,clouds:.45},sunset:{zen:2834316,hor:16757898,low:5914720,sun:16752752,sunI:2.3,hemiS:16764856,hemiG:5917264,hemiI:.85,fog:15251622,fogN:450,fogF:3300,dir:[.7,.2,-.6],water:3828368,clouds:.55}},ring:{r:2600,h0:220,h1:650,h2:90,rows:[[0,-10,5007952],[.45,.42,7043706],[1,1,9082530]],snow:380,snowC:16054266},road:{asphalt:"#3f4245",grain:56,edge:"#f2f2ee",center:"#f2f2ee",dashed:!0},shoulder:9079422,shoulder2:7305813,deck:9069632,rail:6965804,pave:13222578,portal:9407104,tunnelWall:10131086,groundColor(i,t,e,n,s){let r=fe(i/60,t/60),o=fe(i/8,t/8),a=.14,l=.26,h=.07,c=te(.35,.55,fe(i/140+3,t/140));a+=(.07-a)*c,l+=(.16-l)*c,h+=(.06-h)*c;let u=Math.max(te(.22,.45,n),te(150,230,e)*.8);a+=(.15-a)*u,l+=(.145-l)*u,h+=(.135-h)*u;let f=te(200+40*r,240+40*r,e)*(1-te(.3,.5,n));a+=(.78-a)*f,l+=(.8-l)*f,h+=(.84-h)*f;let d=Qs(i)-t;if(d<22&&d>-30){let x=1-te(4,22,d);a+=(.62-a)*x,l+=(.55-l)*x,h+=(.4-h)*x}if(t>-150){let x=Math.abs(i-$c(t));if(x<22){let p=1-te(10,22,x);a+=(.5-a)*p,l+=(.47-l)*p,h+=(.42-h)*p}}let g=.9+.2*o;return[a*g,l*g,h*g]},scenery:Sy};function Sy(i){let{T:t,R:e,inst:n,lam:s,lam2:r,free:o,take:a,gH:l,prep:h,box:c,cyl:u,canvasTex:f,mergeGeometries:d,H:g,scene:x,add:p,faceRoad:m,rngF:E}=i,S=(et,z)=>{let it=E(et),J=[u(.18,.26,z*.3,6,0,z*.15,0,5914154)],yt=4;for(let Y=0;Y<yt;Y++){let ct=Y/yt,q=(1-ct*.72)*z*.24,st=z*.36,N=new Fi(q,st,8);N.translate(0,z*(.22+ct*.62)+st/2,0),J.push(h(N,[2314286,2775603,2050603,3105336][Y]))}return d(J)},b=[],B=[],T=E(9);for(let et=0;et<16e3&&b.length+B.length<3600;et++){let z=t.at(T()*t.LEN),it=T()<.5?-1:1,J=g+8+Math.pow(T(),1.4)*330,yt=t.at(z.i*t.ds,it*J);if(t.TU[yt.i]||!o(yt.x,yt.z,1.6,5))continue;let Y=l(yt.x,yt.z);Y>205+30*T()||fe(yt.x/140+3,yt.z/140)<.33&&T()<.7||(T()<.5?b:B).push({x:yt.x,y:Y-.3,z:yt.z,ry:T()*6.28,s:.8+T()*.55})}for(let et=0;et<2500;et++){let z=t.box.x0-600+T()*(t.box.x1-t.box.x0+1200),it=t.box.z0-700+T()*(t.box.z1-t.box.z0+900);if(!o(z,it,2,8))continue;let J=l(z,it);J>200||J<1||(T()<.5?b:B).push({x:z,y:J-.3,z:it,ry:T()*6,s:.9+T()*.6})}n(S(1,11),s,b,!0,!1,900),n(S(2,15),s,B,!0,!1,900);let C=[];for(let et=0;et<1800;et++){let z=t.at(T()*t.LEN),it=T()<.5?-1:1,J=t.at(z.i*t.ds,it*(g+6+T()*120));if(t.TU[J.i]||t.BR[J.i]||!o(J.x,J.z,1,4))continue;let yt=.5+Math.pow(T(),3)*3;C.push({x:J.x,y:l(J.x,J.z)-yt*.25,z:J.z,ry:T()*6,rx:T()*.5,s:yt,c:[9078400,8025712,9867914][T()*3|0]})}{let et=new qs(1,0);n(h(et,16777215),new xe({vertexColors:!0,flatShading:!0}),C,!0,!0,600)}{let et=[];for(let it=0;it<t.N;it+=4){let J=it/t.N;if(J<.19||J>.84||t.TU[it]||t.BR[it]||t.TOWN[it])continue;let yt=(it+4)%t.N;for(let Y of[-1,1]){let ct=t.at(it*t.ds,Y*(g+1.4)),q=t.at(yt*t.ds,Y*(g+1.4)),st=q.x-ct.x,N=q.z-ct.z,D=Math.hypot(st,N),tt=new qe(.06,.32,D);tt.rotateY(Math.atan2(st,N)),tt.translate((ct.x+q.x)/2,(ct.y+q.y)/2+.62,(ct.z+q.z)/2),et.push(h(tt,12107460)),it%8===0&&et.push(u(.06,.06,.8,5,ct.x,ct.y+.3,ct.z,9081753))}}let z=d(et);p(new Qt(z,s),!1,!0)}{let et=[];for(let z=0;z<t.N;z+=3)if(t.BR[z]){let it=l(t.X[z],t.Z[z]);for(let J of[-1,1]){let yt=t.at(z*t.ds,J*(g+.3));z%6===0&&et.push(c(.22,1.6,.22,yt.x,t.Y[z]+.75,yt.z,6965804)),z%12===0&&t.Y[z]-it>1.5&&et.push(c(.6,t.Y[z]-it+1,.6,yt.x,it+(t.Y[z]-it)/2-.5,yt.z,5914150))}}et.length&&p(new Qt(d(et),s),!0,!0)}let _=()=>{let et=[c(10,5,8,0,2.5,0,9067062),c(10.2,.4,8.2,0,.2,0,9276036),c(8,1.4,.1,0,3.4,4.03,2310479),c(1.4,2.4,.12,-3,1.2,4.05,4861466),c(9,.25,1.6,0,4.4,4.8,6965804)],z=new ue,it=6.2,J=5,yt=5,Y=9.5;z.setAttribute("position",new Jt([-it,yt,-J,0,Y,-J,-it,yt,J,0,Y,-J,0,Y,J,-it,yt,J,it,yt,-J,it,yt,J,0,Y,-J,0,Y,-J,it,yt,J,0,Y,J,-it,yt,J,0,Y,J,it,yt,J,-it,yt,-J,it,yt,-J,0,Y,-J],3)),z.computeVertexNormals(),et.push(i.colorize(z,16054008));let ct=new ue;return ct.setAttribute("position",new Jt([-5,5,4.01,5,5,4.01,0,9,4.01,5,5,-4.01,-5,5,-4.01,0,9,-4.01],3)),ct.computeVertexNormals(),et.push(i.colorize(ct,8014378)),d(et)},v=[];for(let et=t.LEN*.525;et<t.LEN*.575;et+=12)for(let z of[-1,1]){if(e()<.35)continue;let it=t.at(et,z*(g+12+e()*26));o(it.x,it.z,8,7)&&(a(it.x,it.z,8),v.push({x:it.x,y:l(it.x,it.z)-.2,z:it.z,ry:m(it,z),s:.9+e()*.3,c:16777215}))}n(_(),s,v,!0,!1);let y=t.at(t.LEN*.55,-(g+40)),I=l(y.x,y.z),H=m(y,-1);a(y.x,y.z,26);{let et=[c(28,8,14,0,4,0,8015408),c(28.4,.5,14.4,0,.25,0,9276036),c(24,2.6,.1,0,4.4,7.03,2310479),c(26,.4,3,0,6.6,8.2,5914150)],z=new ue,it=16,J=8.5,yt=8,Y=15;z.setAttribute("position",new Jt([-it,yt,-J,0,Y,-J,-it,yt,J,0,Y,-J,0,Y,J,-it,yt,J,it,yt,-J,it,yt,J,0,Y,-J,0,Y,-J,it,yt,J,0,Y,J],3)),z.computeVertexNormals(),et.push(i.colorize(z,16054008));let ct=new Qt(d(et),s);ct.position.set(y.x,I,y.z),ct.rotation.y=H,p(ct,!0,!0);let q=f(1024,192,D=>{D.fillStyle="#3a2614",D.fillRect(0,0,1024,192),D.strokeStyle="#e8d2a8",D.lineWidth=6,D.strokeRect(14,14,996,164),D.fillStyle="#f4ead6",D.font="400 104px Gilda Display, Georgia, serif",D.textAlign="center",D.textBaseline="middle",D.fillText("Alpine Lodge",512,100)}),st=new Qt(new Ne(14,2.6),new xe({map:q})),N=new X(0,10,8.7).applyAxisAngle(new X(0,1,0),H);st.position.set(y.x+N.x,I+N.y,y.z+N.z),st.rotation.y=H,x.add(st)}{let et=[],z=new X(-y.tz,0,y.tx).multiplyScalar(-1),it=new X(y.x,I,y.z).addScaledVector(z,30),J=[];for(let st=0;st<9;st++){let N=it.x+z.x*st*70,D=it.z+z.z*st*70,tt=l(N,D);et.push({x:N,y:tt-.5,z:D,ry:Math.atan2(z.x,z.z)}),J.push([N,tt+11,D])}let yt=d([u(.35,.5,12,8,0,6,0,6975864),c(5,.4,.4,0,11.8,0,6975864)].map(st=>(st.rotateY(Math.PI/2),st)));n(yt,s,et,!0,!1);let Y=[],ct=[];for(let st=0;st<J.length-1;st++)for(let N of[-2.2,2.2]){let D=J[st],tt=J[st+1],$=z.z,gt=-z.x;Y.push(D[0]+$*N,D[1],D[2]+gt*N,tt[0]+$*N,tt[1],tt[2]+gt*N);for(let dt=1;dt<3;dt++){let Et=dt/3;ct.push({x:D[0]+(tt[0]-D[0])*Et+$*N,y:D[1]+(tt[1]-D[1])*Et-2.2,z:D[2]+(tt[2]-D[2])*Et+gt*N,ry:Math.atan2(z.x,z.z)})}}let q=new ue;q.setAttribute("position",new Jt(Y,3)),x.add(new Gs(q,new ns({color:3159611}))),n(d([c(.06,2.2,.06,0,1.1,0,3159611),c(1.6,.15,.7,0,.1,0,13120811),c(1.6,.7,.12,0,.45,-.35,13120811)]),s,ct,!1,!1,700)}{let et=[];for(let Y=0;Y<10;Y++){let ct=-900+e()*1800,q=Qs(ct)+60+e()*500;et.push({x:ct,y:.3,z:q,ry:e()*6})}let z=new ue;z.setAttribute("position",new Jt([0,.7,-1.8,0,7.5,-.4,0,.9,1.6],3)),z.computeVertexNormals(),n(d([c(1.6,.7,5,0,.25,0,16777215),i.colorize(z,16250871),u(.05,.05,7,4,0,4,-.4,6710886)].map(Y=>Y.index?Y.toNonIndexed():Y)),r,et,!1);let it=t.at(t.LEN*.06,g+14),J=[];for(let Y=0;Y<8;Y++)J.push(c(3,.3,4,0,.9,10+Y*4,9069632),u(.15,.15,3,6,1.3,-.4,10+Y*4,5914150),u(.15,.15,3,6,-1.3,-.4,10+Y*4,5914150));let yt=new Qt(d(J),s);yt.position.set(it.x,0,it.z),yt.rotation.y=Math.atan2(-it.tz,it.tx)-Math.PI/2,p(yt,!0,!0)}let j=[{t:"Lake View",sub:"Pine Lake \xB7 picnic area",bg:"#1f5f8b"},{t:"50",speed:!0,w:1.3,h:1.6,uw:.55},{warn:"hairpin",w:1.8,h:1.8,uw:.55},{warn:"deer",w:1.8,h:1.8,uw:.55},{t:"Tunnel",sub:"Lights on \xB7 300 m",bg:"#2a3b44",serif:!1},{t:"Alpine Lodge",sub:"Ski \xB7 Chairlift \xB7 Caf\xE9",bg:"#5a3e26"},{t:"Pine Ridge Pass",sub:"Elev. 1,920 m",bg:"#1d6b3a"},{t:"River Bridge",sub:"Wooden bridge \xB7 1 lane each way",bg:"#1d6b3a"},{warn:"curve",w:1.8,h:1.8,uw:.55},{warn:"rocks",w:1.8,h:1.8,uw:.55}],ot=[{s:.03,k:0},{s:.1,k:1},{s:.18,k:2},{s:.27,k:2},{s:.31,k:3},{s:.36,k:2},{s:.455,k:4},{s:.51,k:5},{s:.59,k:4},{s:.58,k:6},{s:.7,k:8},{s:.78,k:9},{s:.85,k:7},{s:.95,k:1},{s:.43,k:9}].map(et=>({...et,s:et.s*t.LEN}));i.signs(j,ot.filter(et=>!t.BR[t.at(et.s).i]&&!t.TU[t.at(et.s).i]))}var _y=[[-420,520],[-450,250],[-400,0],[-460,-250],[-380,-480],[-200,-580],[0,-590],[200,-580],[420,-520],[560,-380],[520,-180],[650,-20],[820,60],[860,260],[700,400],[640,600],[760,780],[620,940],[380,960],[200,880],[0,860],[-200,880],[-380,800]],Aa=i=>30+40*Math.sin(i/260),ei={x:1010,z:470,r:260},Wn={x:1040,z:470,r:70},ti=120,$s=14;function Ey(i,t){let e=2.4+.4*fe(i/200,t/200),n=Math.abs(i-Aa(t));n<60&&(e=Math.min(e,-3.5+6*te(36,44,n)));let s=Math.hypot(i-Wn.x,t-Wn.z);return s<Wn.r+12&&(e=Math.min(e,-2+4.4*te(Wn.r-6,Wn.r+10,s))),e}function th(i,t){return Math.min(Math.abs(i-Aa(t))-38,Math.hypot(i-Wn.x,t-Wn.z)-Wn.r)}var Sf=(i,t)=>Math.hypot(i-ei.x,t-ei.z)<ei.r,wy=(i,t)=>{let e=(i%ti+ti)%ti,n=(t%ti+ti)%ti;return e<$s||n<$s},_f={id:"city",name:"City",seed:44,cp:_y,nat:Ey,water:th,smooth:30,band:12,fineCell:8,margin:900,trafficMul:1.8,kinds:["sedan","suv","pickup","sedan"],runs:{run:[0,.5],run2:[0,1]},town:[[.74,.575]],deckH:6,waterY:.3,farColor:5921374,farY:-1,where:{what:"Drive through the city in the golden evening: tall towers with lit windows, traffic lights, two arch bridges over the river and Riverside Park.",run:"downtown and over the river",run2:"the whole city loop"},lights:{day:{zen:3105456,hor:16765088,low:5922928,sun:16763024,sunI:2.6,hemiS:12900095,hemiG:6971472,hemiI:.95,fog:15124136,fogN:420,fogF:2600,dir:[.62,.3,-.52],clouds:.4,win:.25,lamp:.5,water:3107464},sunset:{zen:1056846,hor:16748380,low:1712176,sun:16751206,sunI:1.3,hemiS:8030400,hemiG:3156016,hemiI:.75,fog:5196392,fogN:300,fogF:2200,dir:[.8,.1,-.55],exp:1.15,clouds:.3,win:1.15,lamp:1.4,water:2244698}},ring:{r:2300,h0:30,h1:120,h2:25,rows:[[0,-10,4872784],[.5,.45,5925480],[1,1,6977152]]},road:{asphalt:"#36393c",grain:50,edge:"#f2f2ee",center:"#f2c230"},shoulder:9079428,shoulder2:7371354,deck:12104876,rail:96133,pave:12894134,groundColor(i,t,e,n){let s=fe(i/8,t/8),r=.34,o=.33,a=.31;if(wy(i,t)&&(r=.09,o=.095,a=.1),Sf(i,t)){let c=1-te(ei.r-40,ei.r,Math.hypot(i-ei.x,t-ei.z));r+=(.12-r)*c,o+=(.26-o)*c,a+=(.07-a)*c,Math.abs(Math.hypot(i-Wn.x,t-Wn.z)-Wn.r-22)<3&&c>.5&&(r=.55,o=.5,a=.42)}Math.abs(i-Aa(t))<46&&(r=.35,o=.33,a=.3);let h=.9+.2*s;return[r*h,o*h,a*h]},scenery:Ty};function Ty(i){let{T:t,R:e,inst:n,lam:s,lam2:r,free:o,take:a,gH:l,prep:h,box:c,cyl:u,canvasTex:f,H:d,scene:g,add:x,faceRoad:p,rngF:m,roadDist:E,L:S,upd:b}=i,B=S.win||.5,T=S.lamp||.5,C=(q,st)=>{let N=m(st),D=[],tt=f(256,256,dt=>{dt.fillStyle=q?"#6a7e8e":"#d6cfc2",dt.fillRect(0,0,256,256);for(let Et=0;Et<8;Et++)for(let Mt=0;Mt<8;Mt++){let R=N()<.38;D.push(R);let K=Mt*32,A=Et*32;q?(dt.fillStyle=R?"#e9d6a8":["#7fa3c0","#93b8d4","#6d90ad"][N()*3|0],dt.fillRect(K+2,A+3,28,24),dt.fillStyle="rgba(255,255,255,.12)",dt.fillRect(K+1,A+2,30,6)):(dt.fillStyle=R?"#f0d9a0":"#3c4a56",dt.fillRect(K+9,A+8,14,17),dt.fillStyle="rgba(255,255,255,.15)",dt.fillRect(K+7,A+7,18,4))}dt.fillStyle=q?"#26313a":"#9a9388",dt.fillRect(0,0,3,3)},!0),$=0,gt=f(256,256,dt=>{dt.fillStyle="#000",dt.fillRect(0,0,256,256);for(let Et=0;Et<8;Et++)for(let Mt=0;Mt<8;Mt++)D[$++]&&(dt.fillStyle=["#ffd890","#fff0c8","#ffc870"][(Et+Mt)%3],q?dt.fillRect(Mt*32+2,Et*32+3,28,24):dt.fillRect(Mt*32+9,Et*32+8,14,17))},!0);return new xe({map:tt,emissive:16777215,emissiveMap:gt,emissiveIntensity:B,vertexColors:!0})},_=(q,st,N,D)=>{let tt=new qe(q,st,N);tt.translate(0,st/2,0),tt=tt.toNonIndexed();let $=tt.attributes.position,gt=tt.attributes.normal,dt=tt.attributes.uv;for(let Mt=0;Mt<$.count;Mt++)if(Math.abs(gt.getY(Mt))>.5)dt.setXY(Mt,.004,.004);else{let R=Math.abs(gt.getX(Mt))>.5?$.getZ(Mt):$.getX(Mt);dt.setXY(Mt,(R+64)/22,$.getY(Mt)/25)}let Et=[i.colorize(tt,16777215)];if(D){let Mt=new qe(q*.7,4,N*.7);Mt.translate(0,st+2,0),Mt=Mt.toNonIndexed();let R=Mt.attributes.uv;for(let K=0;K<R.count;K++)R.setXY(K,.004,.004);Et.push(i.colorize(Mt,14211288))}return _e(Et)},v=[[26,110,26,1,1],[30,72,24,1,0],[18,140,18,1,1],[28,36,22,0,0],[16,13,14,0,0],[22,50,22,0,1],[40,24,28,0,0],[24,88,30,1,1]],y=[C(!0,3),C(!1,5)],I=[[16777215,13623534,15262422,14215396],[16777215,15786700,15127748,14209220,16051424]],H=v.map(()=>[]),j=(q,st)=>Math.max(0,1-Math.hypot(q+150,st+250)/900),ot=(q,st,N,D,tt)=>{let $=Math.cos(tt),gt=Math.sin(tt);for(let[dt,Et]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]]){let Mt=q+(dt*N/2*$+Et*D/2*gt),R=st+(-dt*N/2*gt+Et*D/2*$);if(E(Mt,R,200)<d+6.5||th(Mt,R)<6||Sf(Mt,R))return!1}return!0},et=(q,st,N,D)=>{let[tt,$,gt,dt]=v[D],Et=Math.hypot(tt,gt)/2*.8;for(let Mt of i.occ||[]);if(!i.free(q,st,Et,1.2)&&E(q,st,200)<d+30,!ot(q,st,tt,gt,N))return!1;for(let Mt of z)if((Mt.x-q)**2+(Mt.z-st)**2<(Mt.r+Et)**2)return!1;return z.push({x:q,z:st,r:Et}),a(q,st,Et),H[D].push({x:q,y:l(q,st)-.3,z:st,ry:N,c:I[dt][e()*I[dt].length|0],sy:.8+e()*.45}),!0},z=[];for(let q=0;q<t.LEN;q+=14){let st=t.at(q);if(!(!t.TOWN[st.i]||t.BR[st.i]))for(let N of[-1,1]){let D=j(st.x,st.z),tt=e()<.25+D*.5?[0,2,7,1,5][e()*5|0]:[3,4,5,6,1][e()*5|0],[$,,gt]=v[tt],dt=t.at(q,N*(d+7+gt/2));et(dt.x,dt.z,p(dt,N),tt)}}for(let q=-1100;q<1500;q+=ti)for(let st=-1200;st<1500;st+=ti)for(let N=0;N<4;N++){let D=q+$s+10+e()*(ti-$s-20),tt=st+$s+10+e()*(ti-$s-20);if(E(D,tt,700)>650)continue;let gt=j(D,tt),dt=e()<.15+gt*.7?[0,2,7,1][e()*4|0]:[3,5,6,4][e()*4|0];et(D,tt,0,dt)}H.forEach((q,st)=>{q.length&&n(_(v[st][0],v[st][1],v[st][2],v[st][4]),y[v[st][3]],q,!0,!0)});{let q=t.at(t.LEN*.14,d+30),st=l(q.x,q.z),N=p(q,1),D=f(1024,384,dt=>{dt.fillStyle="#017785",dt.fillRect(0,0,1024,384),dt.fillStyle="#fff",dt.textAlign="center",dt.textBaseline="middle",dt.font="400 150px Gilda Display, Georgia, serif",dt.fillText("RELAXTAY",512,150),dt.font="700 52px Manrope, Arial, sans-serif",dt.fillText("Stay somewhere special",512,280),dt.strokeStyle="rgba(255,255,255,.6)",dt.lineWidth=8,dt.strokeRect(20,20,984,344)}),tt=new Qt(new Ne(26,9.75),new xe({map:D,emissive:16777215,emissiveMap:D,emissiveIntensity:.25+B*.4,side:Te}));tt.position.set(q.x,st+22,q.z),tt.rotation.y=N,g.add(tt);let $=[c(26.4,.4,.8,0,17,0,3159611)];for(let dt of[-10,0,10])$.push(c(.4,17,.4,dt,8.5,-.4,3159611));$.push(c(26,16,18,0,8,-10,14209220));let gt=new Qt(_e($),s);gt.position.set(q.x,st,q.z),gt.rotation.y=N,x(gt,!0,!0),a(q.x,q.z,16)}let it=q=>{let st=m(q),N=[u(.18,.26,3.4,6,0,1.7,0,5914672)];for(let D=0;D<3;D++){let tt=new vi(1.6+st()*.8,1);tt.translate((st()-.5)*1.6,3.8+st()*1.4,(st()-.5)*1.6),N.push(h(tt,[4160053,5212733,5937733][D]))}return _e(N)},J=[],yt=[];for(let q=0;q<t.LEN;q+=11+e()*4){let st=t.at(q);if(!t.BR[st.i])for(let N of[-1,1]){let D=t.at(q,N*(d+2.4));t.TOWN[st.i]&&e()<.45||(e()<.5?J:yt).push({x:D.x,y:l(D.x,D.z)+.1,z:D.z,ry:e()*6,s:.85+e()*.3})}}for(let q=0;q<900;q++){let st=e()*6.28,N=Math.sqrt(e())*(ei.r-10),D=ei.x+Math.cos(st)*N,tt=ei.z+Math.sin(st)*N;th(D,tt)<6||E(D,tt,50)<d+6||(e()<.5?J:yt).push({x:D,y:l(D,tt)-.1,z:tt,ry:e()*6,s:.9+e()*.5})}n(it(1),s,J,!0,!1,800),n(it(2),s,yt,!0,!1,800);{let q=[],st=[];for(let $=8;$<t.LEN;$+=32){let gt=t.at($);for(let dt of[-1,1]){let Et=t.BR[gt.i]?d+.3:d+1,Mt=t.at($+(dt>0?0:16),dt*Et),R=Math.atan2(Mt.tx,Mt.tz)+(dt>0?Math.PI/2:-Math.PI/2),K=t.BR[gt.i]?t.Y[gt.i]:l(Mt.x,Mt.z);q.push({x:Mt.x,y:K,z:Mt.z,ry:R});let A=Mt.x+Math.sin(R+Math.PI/2)*0,O=Mt.z;st.push({x:Mt.x-Math.cos(R)*1.45*-1*0+Math.sin(R)*0,y:K+6.2,z:Mt.z,ry:R})}}let N=[u(.08,.12,6.6,6,0,3.3,0,3818056),c(1.7,.1,.12,.8,6.5,0,3818056)];n(_e(N),s,q,!0,!1,700);let D=new qe(.7,.18,.34);D.translate(1.5,6.36,0);let tt=new Pn({color:new $t(16773312).multiplyScalar(.6+T*.5),fog:!0});if(n(D,tt,st,!1,!1,900),T>1){let $=new Ne(9,9);$.rotateX(-Math.PI/2),$.translate(1.5,.06,0);let gt=new Pn({map:f(64,64,dt=>{let Et=dt.createRadialGradient(32,32,0,32,32,32);Et.addColorStop(0,"rgba(255,220,150,.55)"),Et.addColorStop(1,"rgba(255,220,150,0)"),dt.fillStyle=Et,dt.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1,blending:Do});n($,gt,st.map(dt=>({...dt,y:dt.y-6.2+.02})),!1,!1,300)}}{let q=[.08,.19,.34,.47,.8,.93],st=[],N=[],D=[],tt=[[],[],[]];for(let Mt of q){let R=Mt*t.LEN,K=t.at(R);if(!t.BR[K.i]){for(let A of[1,-1]){let O=t.at(R+A*3,A*(d+1.2)),U=Math.atan2(O.tx,O.tz)+(A>0?0:Math.PI);st.push({x:O.x,y:l(O.x,O.z),z:O.z,ry:U});for(let F=0;F<3;F++){let L=-A*0,V=new X(-4.2,5.5-F*.42,-.25).applyAxisAngle(new X(0,1,0),U);tt[F].push({x:O.x+V.x,y:l(O.x,O.z)+V.y,z:O.z+V.z,ry:U})}}for(let A=-4;A<=4;A++){let O=t.at(R+9,A*1.05);D.push({x:O.x,y:K.y+.025,z:O.z,ry:Math.atan2(K.tx,K.tz)})}}}n(_e([u(.12,.14,6.2,6,0,3.1,0,2764595),c(.12,.12,4.6,0,6,0,2764595).rotateY(Math.PI/2).translate(-2.3,0,0),c(.5,1.45,.4,-4.2,5.1,0,1448219)].map(Mt=>Mt.index?Mt.toNonIndexed():Mt)),s,st,!0,!1,700);let $=[16726832,16756768,3199320],gt=$.map(Mt=>new Pn({color:Mt,fog:!0})),dt=new oa(.16,10);tt.forEach((Mt,R)=>n(dt,gt[R],Mt,!1,!1,700)),b.push((Mt,R,K)=>{let A=K%14/14,O=A<.45?2:A<.55?1:0;gt.forEach((U,F)=>U.color.setHex(F===O?$[F]:2763822))});let Et=new Ne(.55,3.4);Et.rotateX(-Math.PI/2),n(i.colorize(Et,15921902),s,D,!1,!1,400)}{let q=[],st=-1;for(let D=0;D<=t.N;D++){let tt=D<t.N&&t.BR[D];tt&&st<0&&(st=D),!tt&&st>=0&&(q.push([st,D-1]),st=-1)}let N=[];for(let[D,tt]of q){let $=tt-D;if(!($<40)){for(let gt of[-1,1]){let dt=[];for(let Et=0;Et<=24;Et++){let Mt=D+Math.round(Et/24*$),R=Et/24,K=t.at(Mt*t.ds,gt*(d+.6));dt.push(new X(K.x,t.Y[Mt]+.9+14*Math.sin(Math.PI*R),K.z))}N.push(h(new la(new Pr(dt),48,.45,6),15922421));for(let Et=2;Et<23;Et+=2){let Mt=dt[Et],R=t.Y[D+Math.round(Et/24*$)];N.push(c(.08,Mt.y-R-1,.08,Mt.x,(Mt.y+R+1)/2,Mt.z,14212318))}}for(let gt=D;gt<=tt;gt+=18){let dt=l(t.X[gt],t.Z[gt]);t.Y[gt]-dt>2.5&&N.push(c(3,t.Y[gt]-dt+2,6,t.X[gt],(t.Y[gt]+dt)/2-1.5,t.Z[gt],12104876))}}}N.length&&x(new Qt(_e(N),s),!0,!0)}{let q=[];for(let st=0;st<6;st++){let N=-450+st*230+e()*60;q.push({x:Aa(N)+(e()-.5)*30,y:.3,z:N,ry:e()*.4})}n(_e([c(3,1.2,12,0,.3,0,16777215),c(2.4,1.6,4,0,1.6,-1,2781066)]),s,q,!1)}let Y=[{t:"Downtown",sub:"Main St \xB7 Theatres \xB7 Shops",bg:"#1f3f6b"},{t:"40",speed:!0,w:1.3,h:1.6,uw:.55},{t:"River Bridge",sub:"Harbour Ave",bg:"#1f5f6b"},{t:"Riverside Park",sub:"Pond \xB7 Playground \xB7 Caf\xE9",bg:"#2d6a35"},{t:"Relaxtay City",sub:"Suites \xB7 next right",bg:"#017785"},{warn:"curve",w:1.8,h:1.8,uw:.55}],ct=[{s:.02,k:0},{s:.12,k:1},{s:.26,k:2},{s:.55,k:3},{s:.66,k:4},{s:.4,k:5},{s:.84,k:2},{s:.72,k:1}].map(q=>({...q,s:q.s*t.LEN}));i.signs(Y,ct.filter(q=>!t.BR[t.at(q.s).i]))}var Or={arizona:yf,mountains:bf,city:_f},Br=[{id:"seaside",name:"Seaside",sub:"Resort road by the sea",grad:"linear-gradient(160deg,#7fd3e0,#0d8a97 60%,#e9d6a6)"},{id:"arizona",name:"Arizona",sub:"Huge desert drive \xB7 red rocks",grad:"linear-gradient(160deg,#5aa0e6,#f1c08a 55%,#b5562e)"},{id:"mountains",name:"Mountains",sub:"Snowy peaks \xB7 lake \xB7 tunnels",grad:"linear-gradient(160deg,#9cc8ef,#f4f7fa 40%,#2f6238)"},{id:"city",name:"City",sub:"Towers \xB7 bridges \xB7 evening lights",grad:"linear-gradient(160deg,#2f62b0,#ffd0a0 55%,#3a4a58)"}].filter(i=>i.id==="seaside"||Or[i.id]);var eh={seaside:"data:image/jpeg;base64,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",arizona:"data:image/jpeg;base64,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",mountains:"data:image/jpeg;base64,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",city:"data:image/jpeg;base64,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"};var Ef={free:{mode:"free",vmax:25,traffic:10,assist:!0,coins:!0,light:"day"},sunset:{mode:"free",vmax:25,traffic:8,assist:!0,coins:!0,light:"sunset"},run:{mode:"run",vmax:30,traffic:8,assist:!0,vref:15,light:"day"},run2:{mode:"run",vmax:36,traffic:16,assist:!1,vref:21,light:"day"},coins:{mode:"coins",vmax:28,traffic:8,assist:!0,target:50,time:120,light:"day"},coins2:{mode:"coins",vmax:33,traffic:14,assist:!1,target:100,time:150,light:"sunset"}},zr=[["Ocean teal",424583],["Coral red",14172987],["Pearl white",15921903],["Midnight",1910577],["Sun yellow",15775034]],tr=i=>{i=Math.max(0,i);let t=Math.floor(i/60),e=Math.floor(i%60);return t+":"+String(e).padStart(2,"0")},Nn=(i,t,e)=>Math.max(t,Math.min(e,i)),wf=null,nh={};function Ry(i){if(i==="seaside")return wf||(wf=Qu());if(nh[i])return nh[i];let t=Or[i],e=hf(t.cp);return t.init&&t.init(e),uf(e,t),nh[i]=e}var Cy=i=>i==="seaside"||!!Or[i];function N1(i,t){/* twodev3-roadtrip: Play on 2 devices (roadtrip-friend.js) */if(t&&t.variant&&t.variant.friend){let d0=!1,m0=null;import("./roadtrip-friend.js"+new URL(import.meta.url).search).then(M=>{if(!d0)m0=M.mountFriend(i,t,{mountWorld:(el,c,id)=>Py(el,c,id,()=>{}),WORLDS:Br,THUMBS:eh})}).catch(er=>{console.error(er);i.innerHTML='<p class="empty">Couldn’t load. Check the connection and try again.</p>'});return{destroy(){d0=!0;m0&&m0.destroy()},pause(){},resume(){}}}let e=null;try{e=localStorage.getItem("rp:roadtrip:world")}catch{}Cy(e)||(e="seaside");let n=null,s=r=>{n&&n.destroy(),e=r;try{localStorage.setItem("rp:roadtrip:world",r)}catch{}n=Py(i,t,r,s)};return s(e),{destroy(){n&&n.destroy()},pause(){n&&n.pause()},resume(){n&&n.resume()}}}function Py(i,t,e,n){let s=e==="seaside"?null:Or[e],r=Br.find(T=>T.id===e)||Br[0],o=t.variant||{},a={...Ef[o.mode||o.id]||Ef.free};o.target&&(a.target=o.target),o.time&&(a.time=o.time);let l=a.mode==="free",h=T=>{try{return localStorage.getItem("rp:roadtrip:"+T)}catch{return null}},c=(T,C)=>{try{localStorage.setItem("rp:roadtrip:"+T,C)}catch{}},u=+(h("paint")||0)%zr.length,f=h("sound")!=="0",d=h("assist:"+a.mode)==null?a.assist:h("assist:"+a.mode)==="1",g=!1;i.innerHTML=`<style>
  .rt-wrap{position:relative;max-width:1400px;margin:0 auto;font-family:Manrope,system-ui,sans-serif;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .rt-box{position:relative;width:100%;height:clamp(300px,calc(100svh - 230px),1000px);border-radius:18px;overflow:hidden;overflow:clip;background:#cde6ee;touch-action:none;box-shadow:0 10px 30px rgba(1,75,84,.18)}
  .rt-box canvas.rt-gl{position:absolute;inset:0;width:100%;height:100%;display:block}
  .rt-ck{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  .rt-hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;padding:calc(10px + var(--roof,0px)) 12px 0;pointer-events:none;gap:8px}
  .rt-pills{display:flex;gap:8px;flex-wrap:wrap}
  .rt-pill{background:rgba(13,21,23,.62);color:#fff;border-radius:14px;padding:6px 12px;display:flex;flex-direction:column;align-items:flex-start;line-height:1.05;}
  .rt-pill small{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.8}.rt-pill b{font-size:22px;font-weight:800;font-variant-numeric:tabular-nums}
  .rt-pill.warn b{color:#ffd166}.rt-pill.hot{background:rgba(1,119,133,.88)}
  .rt-btns{display:flex;gap:8px;pointer-events:auto}
  .rt-btns button{width:48px;height:48px;border-radius:14px;border:0;background:rgba(13,21,23,.55);color:#fff;display:flex;align-items:center;justify-content:center;font:800 11px Manrope,sans-serif;;touch-action:manipulation;padding:0}
  .rt-btns button.on{background:rgba(1,119,133,.92)}.rt-btns svg{width:24px;height:24px;pointer-events:none}
  .rt-toast{position:absolute;left:50%;top:22%;transform:translate(-50%,-50%) scale(.9);background:rgba(1,119,133,.94);color:#fff;font:800 22px Manrope,sans-serif;padding:10px 22px;border-radius:16px;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.2)}
  .rt-toast.show{opacity:1;transform:translate(-50%,-50%) scale(1)}.rt-toast.bad{background:rgba(13,21,23,.85)}
  .rt-ped{position:absolute;bottom:14px;border:0;padding:0;background:none;touch-action:none;-webkit-tap-highlight-color:transparent;display:flex;flex-direction:column;align-items:center;gap:6px}
  .rt-ped .pad{display:block;border-radius:16px 16px 20px 20px;background:linear-gradient(180deg,#3a4045,#1d2124);box-shadow:0 6px 0 #0b0d0e,0 10px 18px rgba(0,0,0,.35),inset 0 2px 0 rgba(255,255,255,.12);position:relative;transition:transform .06s,box-shadow .06s}
  .rt-ped .pad:before{content:"";position:absolute;inset:12px 12px;border-radius:8px;background:repeating-linear-gradient(180deg,#121517 0 7px,#2c3236 7px 12px)}
  .rt-ped .lab{font:800 14px Manrope,sans-serif;letter-spacing:.08em;color:#fff;background:rgba(13,21,23,.7);padding:3px 10px;border-radius:10px;border-bottom:3px solid #2ad6e8}.rt-ped.brk .lab{border-bottom-color:#ff5a5f}
  .rt-ped .pad:after{content:"";position:absolute;left:10px;right:10px;top:4px;height:3px;border-radius:2px;background:#7d878d}
  .rt-ped.on .pad{transform:translateY(5px) scaleY(.96);box-shadow:0 1px 0 #0b0d0e,0 4px 10px rgba(0,0,0,.3),inset 0 2px 0 rgba(255,255,255,.12)}
  .rt-ped.gas.on .pad{box-shadow:0 1px 0 #0b0d0e,0 0 0 4px rgba(42,214,232,.75),0 4px 18px rgba(1,119,133,.6)}.rt-ped.brk.on .pad{box-shadow:0 1px 0 #0b0d0e,0 0 0 4px rgba(255,90,95,.75),0 4px 18px rgba(255,90,95,.45)}
  .rt-wheelhit{position:absolute;border-radius:50%;touch-action:none}
  .rt-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(1,52,58,.35);;padding:14px}
  .rt-card{background:#fff;border-radius:22px;padding:22px 24px;max-width:430px;width:100%;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25);max-height:100%;overflow:auto}
  .rt-card img{height:22px;margin-bottom:6px}.rt-card h3{font-family:'Gilda Display',Gilda,Georgia,serif;font-weight:400;font-size:28px;color:#0d1517;margin:2px 0 6px}
  .rt-card p{color:#33464a;font-size:15px;line-height:1.45;margin:0 0 12px}.rt-card .rot{display:flex;gap:10px;align-items:center;justify-content:center;background:var(--t50,#eef7f8);color:var(--brand-dd,#014b54);border-radius:14px;padding:8px 12px;font-weight:700;font-size:14px;margin-bottom:12px}
  .rt-sw{display:flex;gap:10px;justify-content:center;margin:4px 0 14px}.rt-sw button{width:44px;height:44px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #cfd8da;padding:0}.rt-sw button.sel{box-shadow:0 0 0 3px var(--brand,#017785)}
  .rt-go{background:var(--brand,#017785);color:#fff;border:0;border-radius:16px;font:800 20px Manrope,sans-serif;padding:16px 40px;min-width:200px;box-shadow:0 4px 0 var(--brand-dd,#014b54)}
  .rt-card2{max-width:560px;padding:18px 20px}.rt-card2 h3{margin:0 0 4px}.rt-card2 p{margin:0 0 10px;font-size:14px}
  .rt-lab{font-size:13px;font-weight:700;color:#557074;letter-spacing:.05em;text-transform:uppercase;margin:2px 0 6px}
  .rt-worlds{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 12px}
  .rt-wc{border:0;padding:0;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 0 0 2px #e1eaeb;cursor:pointer;text-align:left;font-family:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:box-shadow .15s,transform .15s}
  .rt-wc.sel{box-shadow:0 0 0 3px #017785,0 6px 16px rgba(1,119,133,.25);transform:translateY(-1px)}
  .rt-wc i{display:block;position:relative;aspect-ratio:16/10;background-size:cover;background-position:center}
  .rt-wc i em{position:absolute;right:6px;top:6px;width:22px;height:22px;border-radius:50%;background:#017785;color:#fff;font:800 13px/22px Manrope,sans-serif;text-align:center;font-style:normal;box-shadow:0 2px 6px rgba(0,0,0,.3)}
  .rt-wc b{display:block;font:800 14px Manrope,sans-serif;color:#0d1517;padding:6px 8px 0}
  .rt-wc small{display:block;font:600 11px/1.25 Manrope,sans-serif;color:#557074;padding:1px 8px 7px}
  .rt-go:disabled{opacity:.7}
  @media (max-width:600px){.rt-worlds{gap:6px}.rt-wc b{font-size:12px;padding:4px 6px 0}.rt-wc small{display:none}.rt-wc b{padding-bottom:6px}.rt-card2{padding:14px 12px}}
  .rt-card2{max-height:calc(100% - 12px);overflow-y:auto;-webkit-overflow-scrolling:touch} .rt-box.f1sh .rt-card2{padding:10px 14px}.rt-box.f1sh .rt-card2 img{height:22px;margin-bottom:0}.rt-box.f1sh .rt-card2 h3{font-size:18px;margin:0 0 2px}.rt-box.f1sh .rt-card2 p{font-size:12.5px;margin:0 0 4px;line-height:1.3}.rt-box.f1sh .rt-worlds{margin-bottom:6px;gap:6px}.rt-box.f1sh .rt-wc i{aspect-ratio:16/6}.rt-box.f1sh .rot{padding:4px 10px;font-size:12.5px;margin-bottom:6px}.rt-box.f1sh .rot svg{width:20px;height:20px}.rt-box.f1sh .rt-lab{margin:0 0 4px}.rt-box.f1sh .rt-sw{margin:0 0 8px}.rt-box.f1sh .rt-sw button{width:36px;height:36px}.rt-box.f1sh .rt-card2 .rt-go{padding:10px 30px;font-size:18px}/* fit1-20261108: a short box keeps the whole start card (and its Start button) in view */
  @media (max-height:900px){.rt-card2{padding:12px 18px}.rt-card2 img{height:28px;margin-bottom:2px}.rt-card2 h3{font-size:20px}.rt-card2 p{font-size:13px;margin:0 0 6px}.rt-worlds{margin-bottom:8px}.rt-wc i{aspect-ratio:16/8}.rt-wc small{display:none}.rt-wc b{padding:5px 8px 6px}.rt-card2 .rt-sw{margin:2px 0 8px}.rt-card2 .rt-go{padding:12px 34px}}
  @media (max-width:420px){.rt-wc b{font-size:11px;padding:4px 4px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}
  .rt-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#014b54;font:700 16px Manrope,sans-serif;background:linear-gradient(#cfeaf3,#eaf5f7)}
  @media (max-width:600px){.rt-pill b{font-size:18px}.rt-pill{padding:5px 9px}.rt-btns button{width:42px;height:42px}.rt-card h3{font-size:24px}.rt-ped .lab{font-size:12px}}
  </style>
  <div class="rt-wrap"><div class="rt-box" id="rtBox"><div class="rt-load" id="rtLoad">Building the road\u2026</div></div></div>`;let x=i.querySelector("#rtBox");x.addEventListener("scroll",()=>{(x.scrollTop||x.scrollLeft)&&(x.scrollTop=0,x.scrollLeft=0)});let p=!1,m=0;function E(T){let C=document.querySelector(".top"),_=document.querySelector(".tabbar"),v=C?C.getBoundingClientRect().height:0,y=_&&getComputedStyle(_).display!=="none"?_.getBoundingClientRect().height:0,I=window.innerHeight,H=x.getBoundingClientRect(),j=I-v-y-16,ot=T?I-y-v-12:Math.min(I-y-H.top-12,I-y-v-12),et=H.width,z=Math.max(320,Math.min(1e3,et*(et<600?2.4:1.6))),it=Math.max(260,Math.min(z,__f1Room(x)-Math.max(0,i.getBoundingClientRect().bottom-H.bottom)-2));x.classList.toggle("f1sh",it<640);/* fit1-20261108 */if(x.style.height!==Math.round(it)+"px"&&(x.style.height=Math.round(it)+"px",S.resize&&S.resize()),T){let J=x.getBoundingClientRect().top;(J+it>I-y+2||J<v)&&window.scrollTo({top:Math.max(0,window.scrollY+J-v-6),behavior:"instant"})}}let S={ready:!1};i._roadtrip=S,E(!1),setTimeout(()=>{if(!p)try{b()}catch(T){console.error(T),x.querySelector("#rtLoad").textContent="This device could not start the 3D view."}},30);function b(){let T=Ry(e),C=Math.min(screen.width,screen.height)<600,_=performance.now(),v,y=document.createElement("canvas");y.className="rt-gl",v=new Yo({canvas:y,antialias:!0,powerPreference:"high-performance",alpha:!1}),v.outputColorSpace=an,v.toneMapping=Oc,v.toneMappingExposure=1;let I=h("q"),H=I?+I:Math.min(window.devicePixelRatio||1,C?2:1.5);v.setPixelRatio(H);let j=h("shadows")!=="0",ot=h("dbg");nf(h("aniso")?+h("aniso"):Math.min(4,v.capabilities.getMaxAnisotropy())),v.shadowMap.enabled=j,v.shadowMap.type=kc,x.insertBefore(y,x.firstChild);let et=s?df(T,{light:a.light,shadows:j,shadowSize:C?1024:2048},s):rf(T,{light:a.light,shadows:j,shadowSize:C?1024:2048}),z=et.scene;s&&et.L.exp&&(v.toneMappingExposure=et.L.exp);{let G=new Hs(v),rt=new ki,ft=et.L,Z=z.children.find(mt=>mt.material&&mt.material.isShaderMaterial);if(Z){let mt=Z.clone();mt.position.set(0,0,0),rt.add(mt)}rt.add(new Bi(ft.hemiS,ft.hemiG,1)),z.environment=G.fromScene(rt,.04).texture,G.dispose()}let it=new dn(60,1,.1,3200);it.rotation.order="YXZ";let J=new di;z.add(J),J.add(it),it.position.set(.37,1.2,-.2);let yt=new vn({color:zr[u][1],metalness:.2,roughness:.24,envMapIntensity:.55});{let G=new Ne(1.86,2.4,18,12);G.rotateX(-Math.PI/2);let rt=G.attributes.position;for(let Vt=0;Vt<rt.count;Vt++){let ae=rt.getX(Vt),he=-rt.getZ(Vt),me=(he+1.2)/2.4;rt.setY(Vt,.99-.08*me-.12*me*me-.16*ae*ae*(.6+.4*me)+.025*Math.exp(-((Math.abs(ae)-.45)**2)/.004)*(1-me*.5)),rt.setZ(Vt,.62+me*2.3),rt.setX(Vt,ae*(1-.16*me*me))}G.computeVertexNormals();let ft=new Qt(G,yt);ft.material.side=Te,J.add(ft),ft.receiveShadow=!0;let Z=new Qt(new qe(1.95,.06,.26),new vn({color:1382684,roughness:.6}));Z.position.set(0,.985,.52),J.add(Z);let mt=new Ne(2.6,3.2,8,6);mt.rotateX(-Math.PI/2);let Ut=mt.attributes.position;for(let Vt=0;Vt<Ut.count;Vt++){let ae=Ut.getZ(Vt);Ut.setY(Vt,.955-(ae-.8)*.06*(ae>.8?1:.2))}mt.translate(0,0,-1.13);let oe=new Qt(mt,new Pn({color:2764852}));J.add(oe)}let Y=s&&s.kinds||["sedan","suv"],ct=Y.map(G=>pf(G)),q=[],st=[14172987,15921903,1910577,4164863,15775034,10134442,3122027,887447,8006458,16777215];{let G=Math.round(a.traffic*(s&&s.trafficMul||1));for(let rt=0;rt<G;rt++){let ft=rt%3===0?1:-1,Z=s?[0,1,0,2,0,1,3,0,2,1,3][rt%11]%Y.length:rt%3===2?1:0;q.push({s:(rt+.5)/G*T.LEN+(ft<0?37:0),dir:ft,lat:ft*kt.lane,v:11+rt*7%5,vt:11+rt*7%5,kind:Z,col:st[rt%st.length],stopT:0,honk:0,len:ct[Z].len||4.4})}}let N=ct.map((G,rt)=>{let ft=Math.max(1,q.filter(Vt=>Vt.kind===rt).length),Z=new Vn(G.body,new vn({vertexColors:!0,metalness:.5,roughness:.32,envMapIntensity:1.2}),ft),mt=new Vn(G.trim,new vn({vertexColors:!0,metalness:.2,roughness:.25,envMapIntensity:1.4}),ft),Ut=new Vn(G.wheel,new xe({vertexColors:!0}),ft*4);for(let Vt of[Z,mt,Ut])Vt.frustumCulled=!1,Vt.castShadow=!0,Vt.receiveShadow=!0,z.add(Vt),Vt.instanceMatrix.setUsage(Bu);let oe=0;return q.forEach(Vt=>{Vt.kind===rt&&(Vt.slot=oe,Z.setColorAt(oe,new $t(Vt.col)),oe++)}),Z.instanceColor&&(Z.instanceColor.needsUpdate=!0),{body:Z,trim:mt,wh:Ut,G}}),D=[],tt=(G,rt,ft)=>Un(512,128,(Z,mt,Ut)=>{Z.fillStyle=ft,Z.fillRect(0,0,mt,Ut),Z.fillStyle="rgba(255,255,255,.18)",Z.fillRect(0,0,mt,10),Z.fillRect(0,Ut-10,mt,10),Z.fillStyle="#fff",Z.font="800 64px Manrope, Arial, sans-serif",Z.textAlign="center",Z.textBaseline="middle",Z.fillText(G,mt/2,Ut/2+3)});function $(G,rt,ft){let Z=T.at(G),mt=new di,Ut=Math.atan2(Z.tx,Z.tz);mt.position.set(Z.x,Z.y,Z.z),mt.rotation.y=Ut;let oe=new vn({color:ft,roughness:.4,metalness:.2,emissive:0});for(let me of[-1,1]){let de=new Qt(new De(.22,.26,6,12),oe);de.position.set(me*(kt.half+1.3),3,0),de.castShadow=!0,mt.add(de)}let Vt=tt(rt,"",typeof ft=="number"?"#"+ft.toString(16).padStart(6,"0"):ft),ae=new vn({map:Vt,roughness:.5,emissive:16777215,emissiveMap:Vt,emissiveIntensity:.15,side:Te}),he=new Qt(new qe(2*kt.half+3.2,1.6,.25),[oe,oe,oe,oe,ae,ae]);return he.position.set(0,5.6,0),he.castShadow=!0,mt.add(he),z.add(mt),{s:G,g:mt,postM:oe,bm:ae,passed:!1}}let gt=[],dt=s&&s.runs&&a.mode==="run"?s.runs[o.mode||o.id]||s.runs.run:null,Et=dt?dt[0]*T.LEN+6:6,Mt=dt?(dt[1]-dt[0])*T.LEN:T.LEN;if(a.mode==="run"){let G=s?Math.max(8,Math.round(Mt/800)):8;for(let rt=1;rt<=G;rt++){let ft=rt/G*Mt;if(rt<G)for(let Z=0;Z<200&&T.BR[T.at(ft+(s?Et:0)).i];Z++)ft+=5;gt.push(rt===G?Mt:ft)}gt.forEach((rt,ft)=>D.push($((rt+(s?Et:0))%T.LEN+(ft===gt.length-1,0),ft===gt.length-1?"FINISH":"CHECKPOINT "+(ft+1),ft===gt.length-1?857367:96133))),D.forEach(rt=>{rt.g.visible=!0})}else $(0,l?s?"RELAXTAY ROAD TRIP \xB7 "+s.name.toUpperCase():"RELAXTAY ROAD TRIP":"COIN COLLECTOR",96133);let R=[];if(a.coins||a.mode==="coins"){let G=(()=>{let rt=99;return()=>(rt=rt*16807%2147483647)/2147483647})();for(let rt=70;rt<T.LEN-20;rt+=48+G()*22){let ft=G(),Z=5;for(let mt=0;mt<Z;mt++){let Ut=kt.lane*(G()<.5?1:-1);ft<.35?Ut=kt.lane:ft<.6?Ut=-kt.lane:Ut=kt.lane*Math.cos(mt/(Z-1)*Math.PI)*(ft<.8?1:-1),R.push({s:rt+mt*4.5,lat:Ut,got:!1,back:0})}}}let K=(()=>{let G=[[0,-.05],[.3,-.05],[.32,-.07],[.4,-.07],[.42,-.04],[.42,.04],[.4,.07],[.32,.07],[.3,.05],[0,.05]].map(([Ut,oe])=>new It(Ut,oe)),rt=new ra(G,28);rt.rotateX(Math.PI/2);let ft=new Ai;for(let Ut=0;Ut<10;Ut++){let oe=Ut/10*Math.PI*2-Math.PI/2,Vt=Ut%2?.1:.22;Ut?ft.lineTo(Math.cos(oe)*Vt,Math.sin(oe)*Vt):ft.moveTo(Math.cos(oe)*Vt,Math.sin(oe)*Vt)}let Z=new Oi(ft,{depth:.14,bevelEnabled:!1});Z.translate(0,0,-.07);let mt=_e([rt,Z].map(Ut=>(Ut=Ut.index?Ut.toNonIndexed():Ut,Ut.deleteAttribute("uv"),Ut)));return mt.computeVertexNormals(),mt})(),A=new vn({color:16762163,metalness:.9,roughness:.28,emissive:9067008,emissiveIntensity:.35,envMapIntensity:1.2}),O=R.length?new Vn(K,A,R.length):null;O&&(O.castShadow=!0,O.frustumCulled=!1,z.add(O)),R.forEach(G=>{let rt=T.at(G.s,G.lat);G.x=rt.x,G.z=rt.z,G.y=rt.y+1.05});let U="http://www.w3.org/2000/svg",F=document.createElementNS(U,"svg");F.setAttribute("class","rt-ck"),x.appendChild(F);let L=document.createElement("div");L.className="rt-hud",L.innerHTML=`<div class="rt-pills" id="rtPills"></div><div class="rt-btns"><button id="rtTilt" aria-label="Tilt to steer" title="Tilt to steer"><svg viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2.5" fill="none" stroke="currentColor" stroke-width="2" transform="rotate(-20 12 12)"/><path d="M3 9a9 9 0 0 1 3-4M21 15a9 9 0 0 1-3 4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button>${a.mode,'<button id="rtAssist" aria-label="Steering help" title="Steering help"><svg viewBox="0 0 24 24"><path d="M6 21L10 3M18 21L14 3M12 5v2M12 11v2M12 17v2" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg></button>'}<button id="rtSnd" aria-label="Sound"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path id="rtSndW" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button></div>`,x.appendChild(L);let V=document.createElement("div");V.className="rt-toast",x.appendChild(V);let Q=document.createElement("button"),w=document.createElement("button");Q.className="rt-ped brk",w.className="rt-ped gas",Q.innerHTML='<span class="pad"></span><span class="lab">BRAKE</span>',w.innerHTML='<span class="pad"></span><span class="lab">GAS</span>',Q.setAttribute("aria-label","Brake pedal"),w.setAttribute("aria-label","Gas pedal");let M=document.createElement("div");M.className="rt-wheelhit",M.setAttribute("aria-label","Steering wheel: drag to turn"),x.appendChild(M),x.appendChild(Q),x.appendChild(w);let k=(G,rt,ft)=>{let Z=document.createElementNS(U,G);for(let mt in rt)Z.setAttribute(mt,rt[mt]);return(ft||F).appendChild(Z),Z},nt=k("defs",{});nt.innerHTML=`<linearGradient id="rtDash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4247"/><stop offset=".12" stop-color="#262b2f"/><stop offset="1" stop-color="#121517"/></linearGradient>
    <linearGradient id="rtPil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#16191b"/><stop offset="1" stop-color="#2b3135"/></linearGradient>
    <linearGradient id="rtRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d4cb"/><stop offset="1" stop-color="#b9b3a8"/></linearGradient>
    <radialGradient id="rtFace" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#1d2a2e"/><stop offset="1" stop-color="#0a0f11"/></radialGradient>
    <linearGradient id="rtRim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5055"/><stop offset=".5" stop-color="#25292c"/><stop offset="1" stop-color="#151719"/></linearGradient>
    <linearGradient id="rtSpk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6268"/><stop offset="1" stop-color="#2a2f33"/></linearGradient>
    <radialGradient id="rtHub" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#3d4449"/><stop offset="1" stop-color="#181b1d"/></radialGradient>
    <linearGradient id="rtGlove" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4a33"/><stop offset="1" stop-color="#3e2a1d"/></linearGradient>
    <linearGradient id="rtMir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0e6"/><stop offset=".55" stop-color="#d6ecf2"/><stop offset=".56" stop-color="#7c8a86"/><stop offset="1" stop-color="#55605c"/></linearGradient>
    <linearGradient id="rtScr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2a30"/><stop offset="1" stop-color="#071417"/></linearGradient>`;let lt=k("g",{}),at=k("g",{}),bt=k("g",{}),pt=(G,rt)=>{let ft=document.createElement("div");return ft.className=G,ft.style.cssText="position:absolute;left:0;top:0;pointer-events:none;will-change:transform;transform-origin:0 0",rt&&(ft.innerHTML=rt),x.insertBefore(ft,M),ft},xt=pt("rt-arm"),Tt=pt("rt-arm"),_t=pt("rt-wheel"),Ct=pt("rt-hand"),Nt=pt("rt-hand"),Wt=pt("rt-need"),Lt=pt("rt-need"),ee=pt("rt-spd"),Zt=pt("rt-dot"),ge=pt("rt-fresh"),W={},Dt=(G,rt,ft,Z)=>`<svg xmlns="${U}" width="${G}" height="${rt}" viewBox="${ft}" style="display:block;overflow:visible">${Z}</svg>`;function St(){let G=x.clientWidth,rt=x.clientHeight;F.setAttribute("viewBox",`0 0 ${G} ${rt}`);let ft=rt>G*1.05,Z=ft?Math.min(G*.31,rt*.2):Math.min(G*.2,rt*.32,270),mt=G/2,Ut=rt-Z*(ft?.62:.5),oe=rt-(ft?Math.max(Z*1.3,rt*.34):Math.max(Z*1.05,rt*.25)),Vt=Z*.42,ae=Math.max(14,rt*.035),he=ft?G*.08:Math.min(G*.1,130);W={W:G,H:rt,R:Z,cx:mt,cy:Ut,dashTop:oe,port:ft},x.style.setProperty("--roof",ae+"px");let me=Math.min(G*.2,240),de=Math.min(G*.045,52);lt.innerHTML=`<path d="M0 0H${G}V${ae}Q${G/2} ${ae+10} 0 ${ae}Z" fill="url(#rtRoof)"/><path d="M0 ${ae}Q${G/2} ${ae+10} ${G} ${ae}" stroke="#8f897f" stroke-width="2" fill="none"/>
      <path d="M0 0H${he}L${he*.18} ${oe+8}H0Z" fill="url(#rtPil)"/><path d="M${G} 0H${G-he}L${G-he*.18} ${oe+8}H${G}Z" fill="url(#rtPil)"/>
      ${ft?"":`<g><rect x="${mt-me/2}" y="${ae+6}" width="${me}" height="${de}" rx="${de*.42}" fill="#202427"/><rect x="${mt-me/2+5}" y="${ae+11}" width="${me-10}" height="${de-10}" rx="${de*.42-4}" fill="url(#rtMir)"/><rect x="${mt-6}" y="${ae-2}" width="12" height="10" rx="3" fill="#202427"/></g>`}`;let mn=mt+(ft?G*.18:me/2-26),je=ae+(ft?6:de+4),Si=ft?26:34;lt.innerHTML+=`<line x1="${mn}" y1="${je}" x2="${mn}" y2="${je+Si}" stroke="#e9e4da" stroke-width="1.5"/>`,ge.innerHTML=Dt(50,30,"-25 -2 50 30",'<path d="M0 0c-2 4-2 10 0 22c2-12 2-18 0-22z" fill="#7a5233"/><path d="M0 2c-8-6-18-4-22 2c8-2 15 0 22-2zM0 2c8-6 18-4 22 2c-8-2-15 0-22-2zM0 2c-5-8-14-10-19-7c7 0 13 3 19 7zM0 2c5-8 14-10 19-7c-7 0-13 3-19 7z" fill="#017785"/>'),W.fresh={x:mn-25,y:je+Si-2};let Fe=oe,tn=Fe+Z*.05;at.innerHTML=`<path d="M0 ${tn}C${G*.2} ${tn-6} ${mt-Z*1.05} ${Fe+4} ${mt-Z*.85} ${Fe-Vt*.55}Q${mt} ${Fe-Vt*1.25} ${mt+Z*.85} ${Fe-Vt*.55}C${mt+Z*1.05} ${Fe+4} ${G*.8} ${tn-6} ${G} ${tn}V${rt}H0Z" fill="url(#rtDash)"/>
      <path d="M0 ${tn+3}C${G*.2} ${tn-3} ${mt-Z*1.05} ${Fe+7} ${mt-Z*.85} ${Fe-Vt*.55+3}Q${mt} ${Fe-Vt*1.25+3} ${mt+Z*.85} ${Fe-Vt*.55+3}C${mt+Z*1.05} ${Fe+7} ${G*.8} ${tn-3} ${G} ${tn+3}" stroke="#2ad6e8" stroke-opacity=".55" stroke-width="2" fill="none"/>
      <path d="M0 ${tn+14}C${G*.2} ${tn+8} ${mt-Z*1.1} ${Fe+18} ${mt-Z*.95} ${Fe+10}" stroke="#4a5257" stroke-width="1.2" stroke-dasharray="5 5" fill="none"/><path d="M${G} ${tn+14}C${G*.8} ${tn+8} ${mt+Z*1.1} ${Fe+18} ${mt+Z*.95} ${Fe+10}" stroke="#4a5257" stroke-width="1.2" stroke-dasharray="5 5" fill="none"/>
      ${ft?"":`<g fill="#0f1214" stroke="#3a4247" stroke-width="2"><rect x="${G*.04}" y="${tn+18}" width="${Math.min(G*.1,110)}" height="${Z*.2}" rx="${Z*.1}"/><rect x="${G*.96-Math.min(G*.1,110)}" y="${tn+18}" width="${Math.min(G*.1,110)}" height="${Z*.2}" rx="${Z*.1}"/></g>`}`;let Le=Math.min(Z*.36,ft?G*.13:90),_i=Fe-Vt*.2+Le*.55,or=mt-Le*1.25,ar=mt+Le*1.25,lr=(ne,Xt,Ue,Jn,to,Ca)=>{let Pa=`<circle cx="${ne}" cy="${Xt}" r="${Ue}" fill="url(#rtFace)" stroke="#5d676d" stroke-width="2"/><path d="M${ne+Math.cos(-225*Math.PI/180)*Ue*.94} ${Xt+Math.sin(-225*Math.PI/180)*Ue*.94}A${Ue*.94} ${Ue*.94} 0 1 1 ${ne+Math.cos(45*Math.PI/180)*Ue*.94} ${Xt+Math.sin(45*Math.PI/180)*Ue*.94}" fill="none" stroke="#2ad6e8" stroke-opacity=".35" stroke-width="${Ue*.05}"/>`;for(let Gi=0;Gi<=Jn;Gi+=to/2){let ds=(-225+Gi/Jn*270)*Math.PI/180,Ia=Gi%to===0,ph=Ue*(Ia?.74:.8),mh=Ue*.88;Pa+=`<line x1="${ne+Math.cos(ds)*ph}" y1="${Xt+Math.sin(ds)*ph}" x2="${ne+Math.cos(ds)*mh}" y2="${Xt+Math.sin(ds)*mh}" stroke="${Gi>Jn*.8&&Ca==="x1000"?"#ff5a5f":"#e9f3f4"}" stroke-width="${Ia?2.2:1.2}"/>`,Ia&&Ue>40&&(Pa+=`<text x="${ne+Math.cos(ds)*Ue*.58}" y="${Xt+Math.sin(ds)*Ue*.58+Ue*.06}" fill="#cfe3e6" font-size="${Ue*.15}" font-family="Manrope" font-weight="700" text-anchor="middle">${Ca==="x1000"?Gi/1e3:Gi}</text>`)}return Pa+`<text x="${ne}" y="${Xt+Ue*.52}" fill="#8fb1b6" font-size="${Ue*.12}" font-family="Manrope" font-weight="700" text-anchor="middle">${Ca}</text>`};at.innerHTML+=`<g>${lr(or,_i,Le,7e3,1e3,"x1000")}${lr(ar,_i,Le,200,20,"km/h")}<rect x="${mt-Le*.42}" y="${_i-Le*.55}" width="${Le*.84}" height="${Le*.86}" rx="${Le*.14}" fill="#071012" stroke="#2c3a3e"/></g>`,W.g={gxL:or,gxR:ar,gy:_i,gr:Le};let Xr=ne=>Dt(ne*.2,ne*1,`${-ne*.1} ${-ne*.85} ${ne*.2} ${ne*1}`,`<path d="M${-ne*.035} 0L0 ${-ne*.8}L${ne*.035} 0Z" fill="#ff5a3c"/><circle r="${ne*.09}" fill="#2a2f33" stroke="#7f898f"/>`);Wt.innerHTML=Lt.innerHTML=Xr(Le),W.need={ox:Le*.1,oy:Le*.85},ee.style.cssText+=`;width:${Le*.84}px;height:${Le*.86}px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font:800 ${Le*.4}px/1 Manrope,sans-serif;font-variant-numeric:tabular-nums`,ee.style.transform=`translate(${mt-Le*.42}px,${_i-Le*.55}px)`,ee.innerHTML=`<b style="font-size:${Le*.15}px;color:#2ad6e8;letter-spacing:.06em;margin-bottom:${Le*.05}px">D</b><span>0</span><small style="font-size:${Le*.12}px;color:#7fc9d2;margin-top:${Le*.05}px;font-weight:700">km/h</small>`,W.spdT=ee.children[1],W.gear=ee.children[0],W.spdLast=-1,W.gearLast="";let Ei=G-12-zt()-(mt+Z*1.12)-14,Rn=Ei>150?Math.min(Ei,240):Math.min(ft?G*.26:G*.17,170),Vi=Ei>150?Math.min(Rn*.66,Z*.8):Rn*.8,cr=Ei>150?mt+Z*1.12+(Ei-Rn)/2:G-Rn-12,hr=Ei>150?Fe+Z*.12:ae+72,Jr=1e9,Kr=-1e9,Yr=1e9,Zr=-1e9;for(let ne=0;ne<T.N;ne+=10)Jr=Math.min(Jr,T.X[ne]),Kr=Math.max(Kr,T.X[ne]),Yr=Math.min(Yr,T.Z[ne]),Zr=Math.max(Zr,T.Z[ne]);let jr=Math.min((Rn-20)/(Kr-Jr),(Vi-20)/(Zr-Yr)),Cf=cr+Rn/2-(Jr+Kr)/2*jr,Pf=hr+Vi/2-(Yr+Zr)/2*jr;W.mp=(ne,Xt)=>[Cf+ne*jr,Pf+Xt*jr];let wa="";for(let ne=0;ne<=T.N;ne+=12){let[Xt,Ue]=W.mp(T.X[ne%T.N],T.Z[ne%T.N]);wa+=(ne?"L":"M")+Xt.toFixed(1)+" "+Ue.toFixed(1)}let[Iy,If]=s?[0,hr+Vi+40]:W.mp(-2e3,Rt());bt.innerHTML=`<rect x="${cr-4}" y="${hr-4}" width="${Rn+8}" height="${Vi+8}" rx="14" fill="#14181a"/><clipPath id="rtMc"><rect x="${cr}" y="${hr}" width="${Rn}" height="${Vi}" rx="10"/></clipPath><g clip-path="url(#rtMc)"><rect x="${cr}" y="${hr}" width="${Rn}" height="${Vi}" fill="url(#rtScr)"/><rect x="${cr}" y="${If}" width="${Rn}" height="${Vi}" fill="#0d3f55"/></g><path d="${wa}Z" stroke="#2c5b62" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="${wa}Z" stroke="#bfe9ee" stroke-width="2.4" fill="none" stroke-linejoin="round"/><g id="rtMapG"></g>`,Zt.innerHTML='<div style="width:13px;height:13px;margin:-6.5px 0 0 -6.5px;border-radius:50%;background:#ff5a3c;border:2px solid #fff;box-sizing:border-box"></div>';let kn=Z*.15,si=Z+kn;_t.innerHTML=Dt(si*2,si*2,`${-si} ${-si} ${si*2} ${si*2}`,`<circle cx="0" cy="0" r="${Z}" fill="none" stroke="#0b0c0d" stroke-width="${kn+4}"/><circle cx="0" cy="0" r="${Z}" fill="none" stroke="url(#rtRim2)" stroke-width="${kn}"/><path d="M${-Z*.7} ${-Z*.72}A${Z} ${Z} 0 0 1 ${Z*.7} ${-Z*.72}" fill="none" stroke="#6a7277" stroke-opacity=".45" stroke-width="${kn*.2}" transform="translate(0 ${-kn*.2})" stroke-linecap="round"/>
      <path d="M${-Z*.06} ${-Z-kn/2}h${Z*.12}v${kn}h${-Z*.12}z" fill="#2ad6e8"/>
      <path d="M${-Z*.93} ${Z*.04}C${-Z*.6} ${-Z*.02} ${-Z*.35} ${-Z*.14} ${-Z*.26} ${-Z*.02}L${-Z*.22} ${Z*.2}C${-Z*.4} ${Z*.24} ${-Z*.7} ${Z*.3} ${-Z*.92} ${Z*.3}Z" fill="url(#rtSpk2)"/>
      <path d="M${Z*.93} ${Z*.04}C${Z*.6} ${-Z*.02} ${Z*.35} ${-Z*.14} ${Z*.26} ${-Z*.02}L${Z*.22} ${Z*.2}C${Z*.4} ${Z*.24} ${Z*.7} ${Z*.3} ${Z*.92} ${Z*.3}Z" fill="url(#rtSpk2)"/>
      <path d="M${-Z*.16} ${Z*.2}L${Z*.16} ${Z*.2}L${Z*.1} ${Z*.96}L${-Z*.1} ${Z*.96}Z" fill="url(#rtSpk2)"/>
      <rect x="${-Z*.34}" y="${-Z*.2}" width="${Z*.68}" height="${Z*.52}" rx="${Z*.16}" fill="url(#rtHub2)" stroke="#5c656b" stroke-width="1.5"/><circle cx="0" cy="${Z*.06}" r="${Z*.13}" fill="#017785"/><text x="0" y="${Z*.12}" fill="#fff" font-size="${Z*.17}" font-family="Gilda Display,Georgia,serif" text-anchor="middle">R</text>
      <circle cx="${-Z*.62}" cy="${Z*.13}" r="${Z*.035}" fill="#7f898f"/><circle cx="${-Z*.5}" cy="${Z*.13}" r="${Z*.035}" fill="#7f898f"/><circle cx="${Z*.62}" cy="${Z*.13}" r="${Z*.035}" fill="#7f898f"/><circle cx="${Z*.5}" cy="${Z*.13}" r="${Z*.035}" fill="#7f898f"/>
      <defs><linearGradient id="rtRim2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5055"/><stop offset=".5" stop-color="#25292c"/><stop offset="1" stop-color="#151719"/></linearGradient><linearGradient id="rtSpk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6268"/><stop offset="1" stop-color="#2a2f33"/></linearGradient><radialGradient id="rtHub2" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#3d4449"/><stop offset="1" stop-color="#181b1d"/></radialGradient></defs>`),_t.style.transformOrigin=`${si}px ${si}px`,W.wE=si;let fh=ne=>{let Xt=kn,Ue="";for(let Jn=0;Jn<4;Jn++){let to=(-1.05+Jn*.7)*Xt*.95;Ue+=`<rect x="${to-Xt*.3}" y="${-Xt*1.08}" width="${Xt*.6}" height="${Xt*1}" rx="${Xt*.3}" fill="url(#rtGk${ne})" stroke="#111315" stroke-width="1"/>`}return Dt(Xt*4,Xt*4,`${-Xt*2} ${-Xt*2} ${Xt*4} ${Xt*4}`,`<defs><linearGradient id="rtGl${ne}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5157"/><stop offset=".55" stop-color="#2b2f33"/><stop offset="1" stop-color="#1c1f22"/></linearGradient><linearGradient id="rtGk${ne}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6067"/><stop offset="1" stop-color="#2e3236"/></linearGradient></defs>
        ${Ue}<path d="M${-Xt*1.3} ${-Xt*.45}Q${-Xt*1.35} ${Xt*.9} ${-Xt*.55} ${Xt*1.35}L${Xt*.55} ${Xt*1.35}Q${Xt*1.35} ${Xt*.9} ${Xt*1.3} ${-Xt*.45}Q0 ${-Xt*.75} ${-Xt*1.3} ${-Xt*.45}Z" fill="url(#rtGl${ne})" stroke="#111315" stroke-width="1.2"/>
        <path d="M${-Xt*.95} ${-Xt*.2}Q0 ${-Xt*.45} ${Xt*.95} ${-Xt*.2}" stroke="#b08a5a" stroke-width="1" stroke-dasharray="2.5 2.5" fill="none"/>
        <g fill="#15171a">${[-.5,-.2,.1,.4].map(Jn=>`<circle cx="${Jn*Xt}" cy="${Xt*.45}" r="${Xt*.055}"/><circle cx="${(Jn+.15)*Xt}" cy="${Xt*.7}" r="${Xt*.055}"/>`).join("")}</g>
        <path d="M${ne*Xt*.9} ${Xt*.25}C${ne*Xt*1.65} ${Xt*.2} ${ne*Xt*1.75} ${Xt*.95} ${ne*Xt*1.15} ${Xt*1.15}" stroke="#111315" stroke-width="1.1" fill="#33383d"/>`)};Ct.innerHTML=fh(-1),Nt.innerHTML=fh(1),Ct.style.transformOrigin=Nt.style.transformOrigin=`${kn*2}px ${kn*2}px`;let Qr=Z*.3,Ta=Z*3;for(let ne of[xt,Tt])ne.style.width=Qr+"px",ne.style.height=Ta+"px",ne.style.borderRadius=Qr/2+"px",ne.style.background="linear-gradient(180deg,#f1ede4 0,#e2ddd2 6%,rgba(0,0,0,0) 6%),linear-gradient(90deg,#063f46,#0f6f7b 30%,#1a8794 52%,#0b5560)",ne.style.boxShadow="inset 0 0 0 1.5px rgba(0,0,0,.25)",ne.style.transformOrigin=`${Qr/2}px ${Ta}px`;W.rw=kn,W.aw=Qr,W.AL=Ta;let $r=Z*1.25;Object.assign(M.style,{left:mt-$r+"px",top:Ut-$r+"px",width:$r*2+"px",height:$r*2+"px"});let Ra=zt(),dh=Ra*1.25;for(let[ne,Xt]of[[Q,!0],[w,!1]]){let Ue=ne.querySelector(".pad");Ue.style.width=(Xt?Ra*1.08:Ra*.82)+"px",Ue.style.height=(Xt?dh*.8:dh)+"px",ne.style.left=Xt?"12px":"",ne.style.right=Xt?"":"12px"}W.mapG=bt.querySelector("#rtMapG"),Bt(),wn(!0)}function Rt(){return 318}function zt(){let G=x.clientWidth;return x.clientHeight>G*1.05?Math.max(62,Math.min(G*.18,96)):Math.max(84,Math.min(G*.1,124))}function Bt(){if(!W.mapG)return;let G="";D.forEach((rt,ft)=>{let Z=T.at(rt.s),[mt,Ut]=W.mp(Z.x,Z.z);G+=`<circle cx="${mt}" cy="${Ut}" r="${ft===wt.next?5:3.5}" fill="${rt.passed?"#7fd4dc":ft===wt.next?"#ffd166":"#5f7f84"}" stroke="#071417"/>`}),W.mapG.innerHTML=G}let wt={state:"ready",t:0,left:0,next:0,coins:0,bumps:0,dist:0,startProg:0,msgT:0,done:!1,paused:!1},Ft=of(T,a.vmax,Et),ie={wheel:0,gas:0,brake:0,touchW:!1,keyL:0,keyR:0,tiltW:0},Se=[{g:-62,lo:-150,hi:-12,shown:-62},{g:62,lo:12,hi:150,shown:62}],Xe=(G,rt)=>{G._tf!==rt&&(G.style.transform=rt,G._tf=rt)};function wn(G){if(!W.R)return;let rt=ie.wheel,{R:ft,cx:Z,cy:mt,rw:Ut,wE:oe}=W;Xe(_t,`translate(${(Z-oe).toFixed(1)}px,${(mt-oe).toFixed(1)}px) rotate(${rt.toFixed(1)}deg)`),Se.forEach((je,Si)=>{let Fe=rt+je.g;(Fe<je.lo||Fe>je.hi)&&(je.g=(Fe>je.hi?je.lo+25:je.hi-25)-rt,Fe=rt+je.g),je.shown+=(Fe-je.shown)*(G?1:.35);let tn=(je.shown-90)*Math.PI/180,Le=Z+Math.cos(tn)*ft,_i=mt+Math.sin(tn)*ft;Xe(Si?Nt:Ct,`translate(${(Le-Ut*2).toFixed(1)}px,${(_i-Ut*2).toFixed(1)}px) rotate(${je.shown.toFixed(1)}deg)`);let or=Z+(Si?1:-1)*ft*1,ar=W.H+ft*1.1,lr=Le-or,Xr=_i+Ut*.5-ar,Ei=Math.hypot(lr,Xr),Rn=Math.atan2(lr,-Xr)*180/Math.PI;Xe(Si?Tt:xt,`translate(${(or-W.aw/2).toFixed(1)}px,${(ar-W.AL).toFixed(1)}px) rotate(${Rn.toFixed(1)}deg) scaleY(${(Ei/W.AL).toFixed(3)})`)});let Vt=Math.abs(Ft.v)*3.6,ae=qn(Ft.v),he=W.g,me=W.need;Xe(Wt,`translate(${(he.gxR-me.ox).toFixed(1)}px,${(he.gy-me.oy).toFixed(1)}px) rotate(${(-135+Nn(Vt/200,0,1)*270).toFixed(1)}deg)`),Wt.style.transformOrigin=`${me.ox}px ${me.oy}px`,Xe(Lt,`translate(${(he.gxL-me.ox).toFixed(1)}px,${(he.gy-me.oy).toFixed(1)}px) rotate(${(-135+Nn(ae/7e3,0,1)*270).toFixed(1)}deg)`),Lt.style.transformOrigin=`${me.ox}px ${me.oy}px`;let de=Math.round(Vt);de!==W.spdLast&&(W.spdT.textContent=de,W.spdLast=de);let mn=Ft.v<-.2?"R":"D"+er(Ft.v);if(mn!==W.gearLast&&(W.gear.textContent=mn,W.gearLast=mn),W.mp){let[je,Si]=W.mp(Ft.x,Ft.z);Xe(Zt,`translate(${je.toFixed(1)}px,${Si.toFixed(1)}px)`)}ge.style.transformOrigin="25px 2px",Xe(ge,`translate(${W.fresh.x.toFixed(1)}px,${W.fresh.y.toFixed(1)}px) rotate(${Nn(Ft.latAcc*2.2,-24,24).toFixed(0)}deg)`)}let cs=[0,7,13,19,25,31,99],er=G=>{G=Math.abs(G);let rt=1;for(;rt<6&&G>cs[rt];)rt++;return rt},qn=G=>{let rt=Math.abs(G),ft=er(G),Z=cs[ft-1],mt=Math.min(cs[ft],40);return 850+Nn((rt-Z)/(mt-Z+.001),0,1)*4800+(ie.gas?400:0)},nr=i.querySelector("#rtPills");function Hr(){return a.mode==="run"?`<div class="rt-pill ${wt.left<8?"warn":""} hot"><small>Time</small><b>${tr(wt.left)}</b></div><div class="rt-pill"><small>${wt.next>=D.length-1?"Finish":"Checkpoint"}</small><b>${Math.min(wt.next+1,D.length)} / ${D.length}</b></div><div class="rt-pill"><small>Next</small><b>${Math.max(0,Math.round((gt[wt.next]||0)-(Ft.prog-wt.startProg)))} m</b></div>`:a.mode==="coins"?`<div class="rt-pill hot ${wt.left<10?"warn":""}"><small>Time</small><b>${tr(wt.left)}</b></div><div class="rt-pill"><small>Coins</small><b>${wt.coins} / ${a.target}</b></div>`:`<div class="rt-pill hot"><small>${a.light==="sunset"?"Sunset drive":"Free drive"}</small><b>${wt.dist<1e3?Math.round(wt.dist)+" m":(wt.dist/1e3).toFixed(1)+" km"}</b></div>${R.length?`<div class="rt-pill"><small>Coins</small><b>${wt.coins}</b></div>`:""}`}let ir="";function hs(){let G=Hr();G!==ir&&(nr.innerHTML=G,ir=G)}let us=0;function cn(G,rt){V.textContent=G,V.className="rt-toast show"+(rt?" bad":""),us=1.8}let Re=null,ni=null;function fs(){if(Re||!f)return;let G=window.AudioContext||window.webkitAudioContext;if(!G)return;try{Re=new G}catch{return}let rt=Re.createOscillator(),ft=Re.createOscillator(),Z=Re.createBiquadFilter(),mt=Re.createGain();rt.type="sawtooth",ft.type="triangle",Z.type="lowpass",Z.frequency.value=600,mt.gain.value=0,rt.connect(Z),ft.connect(Z),Z.connect(mt),mt.connect(Re.destination),rt.start(),ft.start(),ni={o1:rt,o2:ft,f:Z,g:mt}}function Dn(G,rt,ft="sine",Z=.12,mt){if(!Re||!f)return;let Ut=Re.createOscillator(),oe=Re.createGain(),Vt=Re.currentTime;Ut.type=ft,Ut.frequency.setValueAtTime(G,Vt),mt&&Ut.frequency.exponentialRampToValueAtTime(mt,Vt+rt),oe.gain.setValueAtTime(Z,Vt),oe.gain.exponentialRampToValueAtTime(.001,Vt+rt),Ut.connect(oe),oe.connect(Re.destination),Ut.start(Vt),Ut.stop(Vt+rt+.02)}let ii=null;function P(G){if(!(!Re||!f))if(G&&!ii){let rt=Re.createGain();rt.gain.value=.09,rt.connect(Re.destination),ii=[440,554].map(ft=>{let Z=Re.createOscillator();return Z.type="square",Z.frequency.value=ft,Z.connect(rt),Z.start(),Z}),ii.g=rt}else!G&&ii&&(ii.forEach(rt=>rt.stop()),ii.g.disconnect(),ii=null)}function ut(){if(!ni)return;let G=qn(Ft.v),rt=Re.currentTime;ni.o1.frequency.setTargetAtTime(G/60*1,rt,.05),ni.o2.frequency.setTargetAtTime(G/60*2,rt,.05),ni.f.frequency.setTargetAtTime(300+G/7e3*900+ie.gas*300,rt,.08),ni.g.gain.setTargetAtTime(f&&wt.state==="run"&&!wt.paused?.035+ie.gas*.03:0,rt,.1)}let At=L.querySelector("#rtSnd"),vt=L.querySelector("#rtTilt"),ht=L.querySelector("#rtAssist"),Pt=()=>{At.classList.toggle("on",f),At.querySelector("#rtSndW").style.display=f?"":"none",vt.classList.toggle("on",g),ht&&ht.classList.toggle("on",d)};Pt(),At.addEventListener("click",()=>{f=!f,c("sound",f?"1":"0"),f&&(fs(),Re&&Re.resume&&Re.resume()),Pt()}),ht&&ht.addEventListener("click",()=>{d=!d,c("assist:"+a.mode,d?"1":"0"),Pt(),cn(d?"Steering help on":"Steering help off")});let Ht=null,Kt=G=>{if(!g)return;let rt=screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:window.orientation||0,ft=rt===90?G.beta:rt===-90||rt===270?-G.beta:rt===180?-G.gamma:G.gamma;ft!=null&&(ie.tiltW=Nn(ft/32,-1,1)*bi)};vt.addEventListener("click",async()=>{if(g)g=!1,window.removeEventListener("deviceorientation",Kt),ie.tiltW=0,cn("Tilt off: use the wheel");else{try{if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission=="function"&&await DeviceOrientationEvent.requestPermission()!=="granted"){cn("Tilt is not allowed on this device",!0);return}}catch{cn("Tilt is not available here",!0);return}g=!0,window.addEventListener("deviceorientation",Kt),cn("Tilt the screen to steer")}Pt()});let qt=null,re=0,se=null,Yt=G=>{let rt=x.getBoundingClientRect();return Math.atan2(G.clientY-rt.top-W.cy,G.clientX-rt.left-W.cx)*180/Math.PI};M.addEventListener("pointerdown",G=>{if(G.preventDefault(),qt!=null)return;qt=G.pointerId;try{M.setPointerCapture(G.pointerId)}catch{}re=Yt(G);let rt=x.getBoundingClientRect();se={x:G.clientX,y:G.clientY,t:performance.now(),hub:Math.hypot(G.clientX-rt.left-W.cx,G.clientY-rt.top-W.cy)<W.R*.36,lx:G.clientX},ie.touchW=!0,se.hub&&P(!0),fs()}),M.addEventListener("pointermove",G=>{if(G.pointerId!==qt)return;G.preventDefault();let rt=x.getBoundingClientRect(),ft=Math.hypot(G.clientX-rt.left-W.cx,G.clientY-rt.top-W.cy),Z=Yt(G),mt=Z-re;for(;mt>180;)mt-=360;for(;mt<-180;)mt+=360;re=Z,ft<W.R*.35&&(mt=(G.clientX-se.lx)*180/(Math.PI*W.R)),se.lx=G.clientX,se.hub&&Math.hypot(G.clientX-se.x,G.clientY-se.y)>12&&(se.hub=!1,P(!1)),ie.wheel=Nn(ie.wheel+mt,-bi,bi)});let pe=G=>{G.pointerId===qt&&(qt=null,ie.touchW=!1,P(!1))};M.addEventListener("pointerup",pe),M.addEventListener("pointercancel",pe),M.addEventListener("lostpointercapture",pe);let we=(G,rt)=>{let ft=new Set,Z=()=>{ie[rt]=ft.size?1:0,G.classList.toggle("on",!!ft.size)};G.addEventListener("pointerdown",mt=>{mt.preventDefault(),ft.add(mt.pointerId);try{G.setPointerCapture(mt.pointerId)}catch{}Z(),fs(),wt.state==="ready"&&Ie.style.display});for(let mt of["pointerup","pointercancel","lostpointercapture"])G.addEventListener(mt,Ut=>{ft.delete(Ut.pointerId),Z()});G.addEventListener("contextmenu",mt=>mt.preventDefault())};we(w,"gas"),we(Q,"brake");let Ee=G=>{let rt=G.type==="keydown";if(["ArrowLeft","KeyA"].includes(G.code))ie.keyL=rt?1:0;else if(["ArrowRight","KeyD"].includes(G.code))ie.keyR=rt?1:0;else if(["ArrowUp","KeyW"].includes(G.code))ie.kg=rt?1:0;else if(["ArrowDown","KeyS"].includes(G.code))ie.kb=rt?1:0;else if(G.code==="KeyH")P(rt);else return;G.preventDefault()};document.addEventListener("keydown",Ee),document.addEventListener("keyup",Ee);let Ie=document.createElement("div");Ie.className="rt-ov",x.appendChild(Ie);let Me=a.mode==="run"?s?`Drive ${s.where[o.id==="run2"?"run2":"run"]} (${(Mt/1e3).toFixed(1)} km) through all ${D.length-1} checkpoints to the finish. Each checkpoint adds time to the clock.`:`Drive one lap of the resort road through all ${D.length-1} checkpoints to the finish. Each checkpoint adds time to the clock.`:a.mode==="coins"?`Collect ${a.target} gold coins on the road in ${tr(a.time)}. Switch lanes to grab them, and watch out for cars coming the other way.`:s?s.where.what+" No clock, no rush.":"Drive anywhere you like along the sea, over the bridges and through Palm Bay. No clock, no rush.";function jt(){let G=x.clientWidth,rt=x.clientHeight,ft=rt>G*1.05&&G<700,Z=`<div class="rt-lab">Pick a world</div><div class="rt-worlds">${Br.map(mt=>`<button class="rt-wc ${mt.id===e?"sel":""}" data-w="${mt.id}" aria-label="${pn(mt.name)}"><i style="background-image:${eh[mt.id]?`url(${eh[mt.id]})`:mt.grad}">${mt.id===e?"<em>\u2713</em>":""}</i><b>${pn(mt.name)}</b><small>${pn(mt.sub)}</small></button>`).join("")}</div>`;Ie.innerHTML=`<div class="rt-card rt-card2"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${pn(o.name?a.mode==="free"?a.light==="sunset"?"Sunset drive":"Free drive":a.mode==="run"?"Checkpoint run":"Coin collector":"Road Trip")}</h3>${Z}<p>${Me}</p><p style="font-size:14px">Turn the steering wheel with your finger. Hold <b>Gas</b> on the right and <b>Brake</b> on the left. Tap the middle of the wheel to honk.</p>
      ${ft?'<div class="rot"><svg width="26" height="26" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 3.5a9 9 0 0 1 9 1.5l-2 .3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>Best with your phone turned sideways</div>':""}
      <div class="rt-lab">Your car</div><div class="rt-sw">${zr.map((mt,Ut)=>`<button data-p="${Ut}" aria-label="${mt[0]}" class="${Ut===u?"sel":""}" style="background:#${mt[1].toString(16).padStart(6,"0")}"></button>`).join("")}</div>
      <button class="rt-go" id="rtGo">Start driving</button></div>`,Ie.style.display="",Ie.querySelectorAll("[data-p]").forEach(mt=>mt.addEventListener("click",()=>{u=+mt.dataset.p,c("paint",u),yt.color.set(zr[u][1]),Ie.querySelectorAll("[data-p]").forEach(Ut=>Ut.classList.toggle("sel",Ut===mt))})),Ie.querySelectorAll("[data-w]").forEach(mt=>mt.addEventListener("click",()=>{let Ut=mt.dataset.w;if(Ut===e)return;Ie.querySelectorAll("[data-w]").forEach(Vt=>Vt.classList.toggle("sel",Vt===mt));let oe=Ie.querySelector("#rtGo");oe.textContent="Building "+(Br.find(Vt=>Vt.id===Ut)||{}).name+"\u2026",oe.disabled=!0,setTimeout(()=>{p||n(Ut)},40)})),Ie.querySelector("#rtGo").addEventListener("click",Ae)}let pn=G=>String(G).replace(/[&<>"]/g,rt=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[rt]);function Ae(){wt.state==="ready"&&(Ie.style.display="none",fs(),Re&&Re.resume&&Re.resume(),wt.state="run",wt.t=0,wt.startProg=Ft.prog,a.mode==="run"?(wt.left=24+gt[0]/a.vref,t.status("Drive to checkpoint 1!")):a.mode==="coins"?(wt.left=a.time,t.status(`Collect ${a.target} coins!`)):t.status("Free drive: enjoy the road!"),E(!0),cn(a.mode==="run"?"Go! Checkpoint 1 ahead":a.mode==="coins"?"Go! Grab the coins":"Enjoy the drive"),Hi=0)}function hn(G,rt){if(!wt.done)if(wt.done=!0,wt.state="end",ie.gas=0,P(!1),G){let ft=+(h("best:"+(s?e+":":"")+(o.id||a.mode))||0),Z=wt.t,mt,Ut;a.mode==="run"?(Ut=Math.round(1e3+wt.left*20-wt.bumps*15),mt=`You drove ${s?s.where[o.id==="run2"?"run2":"run"]:"the whole resort road"} in ${tr(Z)} with ${tr(wt.left)} left on the clock!`,(!ft||Z<ft)&&c("best:"+(s?e+":":"")+(o.id||a.mode),Z.toFixed(1))):(Ut=wt.coins*10+Math.round(wt.left*5),mt=`You collected ${wt.coins} coins with ${tr(wt.left)} to spare!`),cn(a.mode==="run"?"Finish! \u{1F3C1}":"All the coins! \u{1F389}"),Dn(784,.18,"triangle",.14),setTimeout(()=>Dn(1047,.3,"triangle",.14),160),t.status(mt),setTimeout(()=>!p&&t.win({text:mt,score:Ut}),1300)}else{let ft=a.mode==="run"?`Time's up! You reached checkpoint ${wt.next} of ${D.length-1}.`:`Time's up! You collected ${wt.coins} of ${a.target} coins.`;cn("Time's up",!0),t.status(ft),setTimeout(()=>!p&&t.lose({title:"Time's up",text:ft+(a.mode==="run"?" Keep your foot on the gas on the straights, and stay in your lane.":" Switch lanes early to line up with the coins.")}),1300)}}let sn=new be,Ve=new yn,Tn=new nn(0,0,0,"YXZ"),ye=new X,Ze=new X(1,1,1),zi=[[.82,.36,1.35],[-.82,.36,1.35],[.82,.36,-1.35],[-.82,.36,-1.35]],Ge=G=>(G=(G%T.LEN+T.LEN)%T.LEN,G>T.LEN/2?G-T.LEN:G);function Xn(G){let rt=q;for(let ft of rt){let Z=1e9,mt=99;for(let me of rt)if(me!==ft&&me.dir===ft.dir){let de=Ge((me.s-ft.s)*ft.dir);de>0&&de<Z&&(Z=de,mt=me.v)}let Ut=Ge((Ft.prog-ft.s)*ft.dir),oe=Math.abs(Ft.lat-ft.lat);Ut>0&&Ut<Z&&oe<2.4&&(Z=Ut,mt=Math.max(0,Ft.v*ft.dir),ft.dir<0&&Ut<40&&(ft.honk=Math.max(ft.honk,.5)));let Vt=ft.vt;Z<30&&(Vt=Math.min(Vt,mt+(Z-9)*.5)),ft.stopT>0&&(ft.stopT-=G,Vt=0),Vt=Math.max(0,Vt),ft.v+=Nn(Vt-ft.v,-9*G,3*G),ft.s=((ft.s+ft.v*ft.dir*G)%T.LEN+T.LEN)%T.LEN;let ae=Ge(ft.s-Ft.prog),he=ft.lat-Ft.lat;Math.abs(ae)<(ft.len+4.4)/2&&Math.abs(he)<(ft.len>9?2.2:1.95)&&wt.state==="run"&&Vr(ft,ae)}}let un=0;function Vr(G,rt){if(un>0)return;un=1.2,wt.bumps++;let ft=G.dir>0;ft?Ft.v=Math.min(Ft.v,G.v*.85):(Ft.v=Math.min(-2,-Ft.v*.25),G.stopT=2.2,G.v=0);let Z=T.at(Ft.prog-(rt>0?1.5:-1.5),Ft.lat);Ft.x=Z.x,Ft.z=Z.z,sr=.5,Dn(120,.25,"square",.12,60),cn(ft?"Bump! Overtake on the left":"Bump! Stay in your lane",!0)}let sr=0;function ih(){let G=[0,0];for(let rt of q){let ft=T.at(rt.s,rt.lat),Z=Math.atan2(ft.tx,ft.tz)+(rt.dir<0?Math.PI:0),mt=N[rt.kind];Tn.set(0,Z,0),Ve.setFromEuler(Tn),ye.set(ft.x,ft.y,ft.z),sn.compose(ye,Ve,Ze),mt.body.setMatrixAt(rt.slot,sn),mt.trim.setMatrixAt(rt.slot,sn);let Ut=Math.cos(Z),oe=Math.sin(Z);zi.forEach((Vt,ae)=>{let he=Vt[0]*(mt.G.W/1.78),me=Vt[2]*(mt.G.wb/1.38);ye.set(ft.x+he*Ut+me*oe,ft.y+Vt[1],ft.z-he*oe+me*Ut),sn.compose(ye,Ve,Ze),mt.wh.setMatrixAt(rt.slot*4+ae,sn)})}N.forEach(rt=>{rt.body.instanceMatrix.needsUpdate=!0,rt.trim.instanceMatrix.needsUpdate=!0,rt.wh.instanceMatrix.needsUpdate=!0})}let rr=0;function sh(G){if(!O)return;rr+=G*3;let rt=Ft.prog,ft=0;for(let Z=0;Z<R.length;Z++){let mt=R[Z];if(mt.got&&(mt.back-=G,mt.back<=0&&Math.abs(Ge(mt.s-rt))>60&&(mt.got=!1)),!mt.got&&wt.state==="run"){let oe=Ge(mt.s-rt);Math.abs(oe)<2.6&&Math.abs(mt.lat-Ft.lat)<1.7&&(mt.got=!0,mt.back=35,wt.coins++,Dn(1320,.09,"sine",.1),setTimeout(()=>Dn(1760,.14,"sine",.1),70),a.mode==="coins"&&wt.coins>=a.target&&hn(!0))}if(s){if(mt.got||Math.abs(Ge(mt.s-rt))>420)continue;Tn.set(0,rr+Z*.3,0),Ve.setFromEuler(Tn),ye.set(mt.x,mt.y+Math.sin(rr*.7+Z)*.08,mt.z),Ze.set(1,1,1),sn.compose(ye,Ve,Ze),O.setMatrixAt(ft++,sn);continue}let Ut=mt.got?0:1;Tn.set(0,rr+Z*.3,0),Ve.setFromEuler(Tn),ye.set(mt.x,mt.y+Math.sin(rr*.7+Z)*.08,mt.z),Ze.set(Ut,Ut,Ut),sn.compose(ye,Ve,Ze),O.setMatrixAt(Z,sn)}s&&(O.count=ft),Ze.set(1,1,1),O.instanceMatrix.needsUpdate=!0}function Tf(G,rt){if(a.mode!=="run")return;let ft=Ft.prog-wt.startProg;if(D.forEach((Z,mt)=>{let Ut=mt===wt.next;Z.postM.emissive.setHex(Ut?2807528:0),Z.postM.emissiveIntensity=Ut?.35+.25*Math.sin(rt*6):0,Z.bm.emissiveIntensity=Ut?.35:Z.passed?.05:.12,Z.g.visible=!Z.passed}),wt.state==="run"&&wt.next<D.length&&ft>=gt[wt.next]){let Z=D[wt.next];if(Z.passed=!0,wt.next++,wt.next>=D.length){hn(!0);return}let mt=Math.round((gt[wt.next]-gt[wt.next-1])/a.vref);wt.left+=mt,cn(`Checkpoint ${wt.next}! +${mt} s`),Dn(988,.12,"triangle",.13),setTimeout(()=>Dn(1319,.2,"triangle",.13),110),t.status(wt.next===D.length-1?"Now drive to the finish!":`Checkpoint ${wt.next} of ${D.length-1}!`),Bt()}}function Gr(){let G=x.clientWidth,rt=x.clientHeight;v.setSize(G,rt,!1),it.aspect=G/rt;let ft=(rt>G?70:76)*Math.PI/180,Z=2*Math.atan(Math.tan(ft/2)/it.aspect)*180/Math.PI;it.fov=Nn(Z,50,rt>G?84:70),it.updateProjectionMatrix(),St(),W.pitch=rt>G?.13:.07}let Wr=window.ResizeObserver?new ResizeObserver(()=>{Gr(),ba()}):null;Wr&&Wr.observe(x);let rh=()=>{E(!1)};window.addEventListener("resize",rh);let va=0,Ma=0,qr=0;function oh(G,rt){J.position.set(Ft.x,Ft.y,Ft.z),J.rotation.set(0,Ft.h,0),va+=(Nn(-Ft.latAcc*.006,-.05,.05)-va)*Math.min(1,G*5),Ma+=(Nn(Ft.acc*.004,-.035,.03)-Ma)*Math.min(1,G*4),qr+=G*(4+Math.abs(Ft.v)*.4);let ft=(Math.abs(Ft.v)>1?.0025+(Ft.off?.012:0):.001)+sr*.02,Z=x.clientHeight>x.clientWidth;it.rotation.set(-(W.pitch||.05)+Ma+Math.sin(qr*2.1)*ft-Math.atan(Ft.slope||0)*0,Math.PI+Math.sin(qr*1.3)*ft*.5,va+Math.sin(qr)*ft*.5),it.position.y=1.2+(Z?-.02:0)}function ba(){v&&(oh(0,0),et.upd.forEach(G=>G(it,Ft,Rf())),v.render(z,it))}let Rf=()=>performance.now()/1e3,Hi=0,Sa=0,Je={frames:0,t0:0,fps:0,hist:[],slow:0,low:!1},_a=1/120,ah=0;function Ea(G){if(m=0,p||S.manual)return;if(m=requestAnimationFrame(Ea),wt.paused){Hi=0;return}let rt=G/1e3,ft=Hi?Math.min(.05,rt-Hi):1/60;Hi=rt,lh(ft,rt)}function lh(G,rt,ft=!0){let Z=performance.now();S.hook&&S.hook(G);let mt=ie.keyR-ie.keyL;if(mt&&(ie.wheel=Nn(ie.wheel+mt*260*G,-bi,bi)),g&&!ie.touchW)ie.wheel+=(ie.tiltW-ie.wheel)*Math.min(1,G*10);else if(!ie.touchW&&!mt){let de=0;d&&wt.state==="run"&&(de=lf(T,Ft));let mn=(180+Math.abs(Ft.v)*14)*G;ie.wheel+=Nn(de-ie.wheel,-mn,mn)}let Ut=(ie.gas||ie.kg)&&wt.state==="run"?1:0,oe=(ie.brake||ie.kb)&&wt.state==="run"?1:0,Vt=S.prof||(S.prof={}),ae=(de,mn)=>(Vt[de]=(Vt[de]||0)+performance.now()-mn,performance.now()),he=performance.now();for(Sa+=G;Sa>=_a;){Sa-=_a;let de=Ft.prog;cf(T,Ft,_a,{wheel:ie.wheel,gas:Ut,brake:wt.state==="run"?oe:1}),wt.dist+=Math.abs(Ft.prog-de)}he=ae("phys",he),Ft.hitWall>=1&&un<=0&&Math.abs(Ft.v)>4&&(un=.8,Dn(90,.15,"square",.06,50),sr=.25),un=Math.max(0,un-G),sr=Math.max(0,sr-G*1.5),Xn(G),he=ae("traf",he),ih(),he=ae("ptraf",he),sh(G),he=ae("coins",he),Tf(G,rt),he=ae("gates",he),wt.state==="run"&&(wt.t+=G,a.mode!=="free"&&(wt.left-=G,wt.left<=0&&(wt.left=0,hn(!1)))),us-=G,us<=0&&V.classList.contains("show")&&(V.className="rt-toast"),oh(G,rt),et.upd.forEach(de=>de(it,Ft,rt)),he=ae("cam",he),ot!=="ns"&&wn(!1),he=ae("dyn",he),hs(),he=ae("hud",he),ut(),he=ae("eng",he);for(let de of q)de.honk>0&&(de.honk-=G,de.honk>.45&&Dn(392,.25,"square",.03),de.honk=de.honk>.45?.3:de.honk);let me=performance.now();ot!=="nr"&&ft&&v.render(z,it),S.cpuMs=me-Z,S.renderMs=performance.now()-me,Je.frames++,Je.t0||(Je.t0=rt),rt-Je.t0>=1&&(Je.fps=Je.frames/(rt-Je.t0),Je.hist.push(Math.round(Je.fps)),Je.hist.length>60&&Je.hist.shift(),Je.frames=0,Je.t0=rt,Je.fps<45&&!S.noAdapt?++Je.slow>=2&&(Je.slow=0,H>1?(H=Math.max(1,H-.25),v.setPixelRatio(H),Gr()):v.shadowMap.enabled&&(v.shadowMap.enabled=!1,et.sun.castShadow=!1,z.traverse(de=>{de.material&&[].concat(de.material).forEach(mn=>mn.needsUpdate=!0)}),Je.low=!0)):Je.slow=0)}function ch(){wt.state!=="run"||wt.paused||(wt.paused=!0,ie.gas=ie.brake=0,w.classList.remove("on"),Q.classList.remove("on"),P(!1),ut())}function hh(){wt.paused&&(wt.paused=!1,Hi=0)}let uh=()=>{document.hidden?ch():hh()};document.addEventListener("visibilitychange",uh),x.querySelector("#rtLoad").remove(),Gr(),ih(),sh(0),ba(),jt(),m=requestAnimationFrame(Ea),t.status("Tap Start driving."),S.buildMs=performance.now()-_,S.resize=()=>{Gr(),ba()},Object.assign(S,{frame:(G=1/30,rt=1)=>{S.manual=!0;for(let ft=0;ft<rt;ft++)ah+=G,lh(G,ah,ft===rt-1)},auto:()=>{S.manual=!1,Hi=0,m||(m=requestAnimationFrame(Ea))},ready:!0,scene:z,camera:it,S:wt,car:Ft,T,D:a,input:ie,gates:D,gateS:gt,coins:R,TRAFFIC:q,start:Ae,pause:ch,resume:hh,fps:Je,renderer:v,LAY:W,WMAX:bi,setPaint:G=>{u=G,yt.color.set(zr[G][1])},teleport:(G,rt=kt.lane)=>{let ft=T.at(G,rt);Ft.x=ft.x,Ft.z=ft.z,Ft.h=Math.atan2(ft.tx,ft.tz),Ft.i=ft.i,Ft.prog+=Ge(G-Ft.prog),Ft.lat=rt}}),B=()=>{cancelAnimationFrame(m),Wr&&Wr.disconnect(),window.removeEventListener("resize",rh),document.removeEventListener("visibilitychange",uh),document.removeEventListener("keydown",Ee),document.removeEventListener("keyup",Ee),window.removeEventListener("deviceorientation",Kt),P(!1);try{Re&&Re.close()}catch{}z.traverse(G=>{G.geometry&&G.geometry.dispose(),G.material&&[].concat(G.material).forEach(rt=>{for(let ft in rt)rt[ft]&&rt[ft].isTexture&&rt[ft].dispose();rt.dispose()})}),v.dispose();try{v.forceContextLoss()}catch{}}}let B=()=>{};return{destroy(){p=!0,B()},pause(){S.pause&&S.pause()},resume(){S.resume&&S.resume()}}}export{N1 as mount};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

/* fit1-20261108: fit-to-screen helpers (the whole game fits between the page header and the bottom bar / iPad home bar, no scrolling) */
function __f1SafeB() { let p = document.getElementById('f1SafeB'); if (!p) { p = document.createElement('div'); p.id = 'f1SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; }
function __f1Lim() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight; return vh - Math.max(tabH, __f1SafeB()) - 10; }
function __f1Room(el) { return __f1Lim() - (el.getBoundingClientRect().top + window.scrollY); }   /* px from el's top down to the usable bottom (page scrolled to top) */
function __f1Over(el) { return el.getBoundingClientRect().bottom + window.scrollY - __f1Lim(); }   /* px el's bottom hangs below the usable bottom (<=0 fits) */
function __f1Later(fn, alive) { [60, 300, 900, 2000].forEach(t => setTimeout(() => { if (!alive || alive()) fn(); }, t)); try { document.fonts && document.fonts.ready.then(() => { if (!alive || alive()) fn(); }); } catch (e) { } }
function __f1FitW(stage, el, minW, prop) { prop = prop || 'maxWidth'; el.style[prop] = ''; for (let k = 0; k < 6; k++) { const o = __f1Over(stage); if (o <= 0.5) break; const r = el.getBoundingClientRect(); if (r.width <= minW + 0.5 || r.height < 20) break; el.style[prop] = Math.max(minW, Math.floor(r.width * (1 - (o + 1) / r.height))) + 'px'; } }   /* shrink a width-scaled element (board) until the whole stage fits */
function __f1Fit(stage, apply, lo, hi) { apply(hi); if (__f1Over(stage) <= 0.5) return hi; apply(lo); if (__f1Over(stage) > 0.5) return lo; for (let k = 0; k < 9 && hi - lo > 2; k++) { const m = Math.floor((lo + hi) / 2); apply(m); if (__f1Over(stage) <= 0.5) lo = m; else hi = m; } apply(lo); return lo; }   /* largest size in [lo,hi] whose stage fits */
function __f1Board(stage, el, min, after) { const fit = () => { if (!document.body.contains(el)) return; el.style.minWidth = '0'; el.style.width = ''; const full = Math.floor(el.getBoundingClientRect().width); __f1Fit(stage, w => { el.style.width = w + 'px'; }, Math.min(full, min), full); after && after(); };
  fit(); __f1Later(fit, () => document.body.contains(el)); addEventListener('resize', fit); addEventListener('orientationchange', fit); return () => { removeEventListener('resize', fit); removeEventListener('orientationchange', fit); }; }   /* a square/aspect board takes the width the screen height allows (natural CSS width is the cap) */
