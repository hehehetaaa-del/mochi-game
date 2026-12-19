
// =====================================================================
//  모찌 서바이벌 — 실사풍 3D 배틀로얄 (비행기에서 뛰어내려 총을 줍고 마지막까지 살아남아요)
//  bg1: 수학 · WebGL 도우미 · 셰이더 (그림자 · 하늘 · 물 · 지형 섞기)
// =====================================================================
const BG=(()=>{
let gl=null,cv=null,ov=null,ox=null,VW=1,VH=1,DPR=1,running=false,raf=0,last=0,S=null,EXT={};
// ---------- 수학 (열 우선 4x4) ----------
const V3={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(a[0],a[1],a[2]),norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},
 lerp:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
const M4={
 id:()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),
 mul(a,b){const r=new Float32Array(16);for(let c=0;c<4;c++)for(let rr=0;rr<4;rr++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+rr]*b[c*4+k];r[c*4+rr]=s}return r},
 persp(f,a,n,fa){const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0])},
 ortho(l,r,b,t,n,f){return new Float32Array([2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1])},
 look(e,c,u){const z=V3.norm(V3.sub(e,c)),x=V3.norm(V3.cross(u,z)),y=V3.cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V3.dot(x,e),-V3.dot(y,e),-V3.dot(z,e),1])},
 // 위치 · 회전(요·피치·롤) · 크기
 trs(p,yaw,pitch,roll,s){const cy=Math.cos(yaw||0),sy=Math.sin(yaw||0),cp=Math.cos(pitch||0),sp=Math.sin(pitch||0),cr=Math.cos(roll||0),sr=Math.sin(roll||0);const k=s==null?1:s,kx=Array.isArray(k)?k[0]:k,ky=Array.isArray(k)?k[1]:k,kz=Array.isArray(k)?k[2]:k;
  // R = Ry(yaw) * Rx(pitch) * Rz(roll)
  const m00=cy*cr+sy*sp*sr,m01=-cy*sr+sy*sp*cr,m02=sy*cp,m10=cp*sr,m11=cp*cr,m12=-sp,m20=-sy*cr+cy*sp*sr,m21=sy*sr+cy*sp*cr,m22=cy*cp;
  return new Float32Array([m00*kx,m10*kx,m20*kx,0,m01*ky,m11*ky,m21*ky,0,m02*kz,m12*kz,m22*kz,0,p[0],p[1],p[2],1])},
 tp(m,p){return[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]]},
 tn(m,n){return V3.norm([m[0]*n[0]+m[4]*n[1]+m[8]*n[2],m[1]*n[0]+m[5]*n[1]+m[9]*n[2],m[2]*n[0]+m[6]*n[1]+m[10]*n[2]])}};
const clampN=(v,a,b)=>v<a?a:v>b?b:v,lerpN=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
function hash2(x,y){let h=(x*374761393+y*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296}
function vnoise(x,y){const X=Math.floor(x),Y=Math.floor(y),fx=x-X,fy=y-Y,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);return lerpN(lerpN(hash2(X,Y),hash2(X+1,Y),ux),lerpN(hash2(X,Y+1),hash2(X+1,Y+1),ux),uy)}
function fbm(x,y,o){let s=0,a=.5,f=1;for(let i=0;i<(o||4);i++){s+=a*vnoise(x*f,y*f);f*=2.03;a*=.5}return s}
let RS=1;const srand=s=>{RS=(s>>>0)||1},sr=()=>{RS^=RS<<13;RS^=RS>>>17;RS^=RS<<5;return((RS>>>0)%1e9)/1e9},srn=(a,b)=>a+sr()*(b-a);

// ---------- 메시 만들기 (위치3 · 법선3 · 색3 · uv2 · 재질1 = 12칸) ----------
// 재질: 0 보통 · 1 지형 · 2 나뭇잎(바람) · 3 풀(투명 잎 · 바람) · 4 금속 · 5 플라스틱 · 6 빛나는 것 · 7 유리 · 8 피부 · 9 천
class MB{constructor(){this.v=[];this.n=0}
 vert(p,n,c,u,v,m){this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2],u,v,m);this.n++}
 tri(a,b,c,col,m,na,nb,nc,ua,ub,uc){const fn=V3.norm(V3.cross(V3.sub(b,a),V3.sub(c,a)));this.vert(a,na||fn,col,ua?ua[0]:0,ua?ua[1]:0,m);this.vert(b,nb||fn,col,ub?ub[0]:0,ub?ub[1]:0,m);this.vert(c,nc||fn,col,uc?uc[0]:0,uc?uc[1]:0,m)}
 quad(a,b,c,d,col,m,uv){this.tri(a,b,c,col,m,null,null,null,uv&&uv[0],uv&&uv[1],uv&&uv[2]);this.tri(a,c,d,col,m,null,null,null,uv&&uv[0],uv&&uv[2],uv&&uv[3])}
 // 상자: 중심 0, 크기 sx,sy,sz → T 변환
 box(T,sx,sy,sz,col,m,shade){const x=sx/2,y=sy/2,z=sz/2,P=[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]].map(p=>M4.tp(T,p));
  const F=[[4,5,6,7,[0,0,1]],[1,0,3,2,[0,0,-1]],[5,1,2,6,[1,0,0]],[0,4,7,3,[-1,0,0]],[7,6,2,3,[0,1,0]],[0,1,5,4,[0,-1,0]]];
  for(const f of F){const n=M4.tn(T,f[4]),k=shade?(f[4][1]>0?1.04:f[4][1]<0?.82:.94):1,c=[col[0]*k,col[1]*k,col[2]*k];this.vert(P[f[0]],n,c,0,0,m);this.vert(P[f[1]],n,c,1,0,m);this.vert(P[f[2]],n,c,1,1,m);this.vert(P[f[0]],n,c,0,0,m);this.vert(P[f[2]],n,c,1,1,m);this.vert(P[f[3]],n,c,0,1,m)}}
 // 모서리를 깎은 상자 (총 몸통처럼 매끈한 금속 느낌)
 bbox(T,sx,sy,sz,b,col,m){const x=sx/2,y=sy/2,z=sz/2;b=Math.min(b,x*.9,y*.9,z*.9);
  this.box(T,sx-2*b,sy,sz-2*b,col,m);this.box(T,sx,sy-2*b,sz-2*b,col,m);this.box(T,sx-2*b,sy-2*b,sz,col,m);
  // 긴 모서리(z방향 4개)를 비스듬히 깎아요
  for(const [dx,dy] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const a=M4.tp(T,[dx*x,dy*(y-b),-z+b]),c2=M4.tp(T,[dx*(x-b),dy*y,-z+b]),a2=M4.tp(T,[dx*x,dy*(y-b),z-b]),c3=M4.tp(T,[dx*(x-b),dy*y,z-b]),n=M4.tn(T,V3.norm([dx,dy,0]));
   this.vert(a,n,col,0,0,m);this.vert(c2,n,col,0,0,m);this.vert(c3,n,col,0,0,m);this.vert(a,n,col,0,0,m);this.vert(c3,n,col,0,0,m);this.vert(a2,n,col,0,0,m)}
 }
 // 원기둥 (아래 반지름 r0, 위 r1, 높이 h, y축) · cap
 cyl(T,r0,r1,h,seg,col,m,cap,col2){const P=[],Q=[];for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2,c=Math.cos(a),s=Math.sin(a);P.push([c,s])}
  const sl=(r0-r1)/h;for(let i=0;i<seg;i++){const [c0,s0]=P[i],[c1,s1]=P[i+1];const a=M4.tp(T,[c0*r0,0,s0*r0]),b=M4.tp(T,[c1*r0,0,s1*r0]),c=M4.tp(T,[c1*r1,h,s1*r1]),d=M4.tp(T,[c0*r1,h,s0*r1]);
   const na=M4.tn(T,V3.norm([c0,sl,s0])),nb=M4.tn(T,V3.norm([c1,sl,s1]));this.vert(a,na,col,i/seg,0,m);this.vert(c,nb,col,(i+1)/seg,1,m);this.vert(b,nb,col,(i+1)/seg,0,m);this.vert(a,na,col,i/seg,0,m);this.vert(d,na,col,i/seg,1,m);this.vert(c,nb,col,(i+1)/seg,1,m)}
  if(cap){const cc=col2||col;for(const [yy,r,up] of [[0,r0,-1],[h,r1,1]]){if(r<=0)continue;const ce=M4.tp(T,[0,yy,0]),n=M4.tn(T,[0,up,0]);for(let i=0;i<seg;i++){const a=M4.tp(T,[P[i][0]*r,yy,P[i][1]*r]),b=M4.tp(T,[P[i+1][0]*r,yy,P[i+1][1]*r]);if(up>0){this.vert(ce,n,cc,.5,.5,m);this.vert(b,n,cc,0,0,m);this.vert(a,n,cc,0,0,m)}else{this.vert(ce,n,cc,.5,.5,m);this.vert(a,n,cc,0,0,m);this.vert(b,n,cc,0,0,m)}}}}}
 // 구 (위도·경도) · jit: 울퉁불퉁 정도 (바위·나뭇잎 덩어리)
 sph(T,r,seg,rings,col,m,jit,seed,colF){const pts=[];const key=(i,j)=>i*(seg+1)+j;srand(seed||7);const J=[];for(let i=0;i<=rings;i++)for(let j=0;j<=seg;j++)J.push(1+(jit?(sr()-.5)*2*jit:0));
  for(let i=0;i<=rings;i++){const th=i/rings*Math.PI;for(let j=0;j<=seg;j++){const ph=j/seg*Math.PI*2;let k=J[key(i,j===seg?0:j)];if(i===0||i===rings)k=J[key(i,0)];pts.push([Math.sin(th)*Math.cos(ph)*r*k,Math.cos(th)*r*k,Math.sin(th)*Math.sin(ph)*r*k])}}
  for(let i=0;i<rings;i++)for(let j=0;j<seg;j++){const a=pts[key(i,j)],b=pts[key(i+1,j)],c=pts[key(i+1,j+1)],d=pts[key(i,j+1)];const A=M4.tp(T,a),Bp=M4.tp(T,b),C=M4.tp(T,c),D=M4.tp(T,d);
   const na=jit?null:M4.tn(T,V3.norm(a)),nb=jit?null:M4.tn(T,V3.norm(b)),nc=jit?null:M4.tn(T,V3.norm(c)),nd=jit?null:M4.tn(T,V3.norm(d));const cl=colF?colF(a):col;
   if(jit){const fn=V3.norm(V3.cross(V3.sub(Bp,A),V3.sub(C,A)));const s1=V3.norm(V3.add(fn,V3.mul(M4.tn(T,V3.norm(a)),1.2)));this.tri(A,Bp,C,cl,m,s1,s1,s1);const fn2=V3.norm(V3.cross(V3.sub(C,A),V3.sub(D,A)));const s2=V3.norm(V3.add(fn2,V3.mul(M4.tn(T,V3.norm(a)),1.2)));this.tri(A,C,D,cl,m,s2,s2,s2)}
   else{this.tri(A,Bp,C,cl,m,na,nb,nc);this.tri(A,C,D,cl,m,na,nc,nd)}}}
 // 캡슐 (y축, 길이 h, 반지름 r)
 cap(T,r,h,col,m,seg){seg=seg||10;this.cyl(M4.mul(T,M4.trs([0,r,0])),r,r,Math.max(0,h-2*r),seg,col,m);this.sph(M4.mul(T,M4.trs([0,r,0],0,0,0,[1,1,1])),r,seg,6,col,m,0,0,p=>p[1]<0?col:col);this.sph(M4.mul(T,M4.trs([0,h-r,0])),r,seg,6,col,m)}
 add(o,T){for(let i=0;i<o.v.length;i+=12){const p=M4.tp(T,[o.v[i],o.v[i+1],o.v[i+2]]),n=M4.tn(T,[o.v[i+3],o.v[i+4],o.v[i+5]]);this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],o.v[i+6],o.v[i+7],o.v[i+8],o.v[i+9],o.v[i+10],o.v[i+11])}this.n+=o.n}
 gpu(){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(this.v),gl.STATIC_DRAW);return{buf:b,n:this.n}}}

// ---------- 셰이더 ----------
const HP='#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n';
const VS_MAIN=`attribute vec3 aP,aN,aC;attribute vec2 aU;attribute float aM;uniform mat4 uVP,uM;uniform float uT;
varying vec3 vP,vN,vC;varying vec2 vU;varying float vM;
void main(){vec4 w=uM*vec4(aP,1.);float m=aM;
 if(m>1.5&&m<3.5){float k=m>2.5?aU.y*aU.y:.25;float ph=w.x*.21+w.z*.17;w.x+=sin(uT*1.6+ph)*.12*k;w.z+=cos(uT*1.25+ph*1.3)*.09*k;}
 vP=w.xyz;vN=normalize((uM*vec4(aN,0.)).xyz);vC=aC;vU=aU;vM=m;gl_Position=uVP*w;}`;
const FS_COMMON=HP+`uniform vec3 uSun,uSunC,uSky,uGnd,uFog,uCam;uniform float uFogD,uT,uShOn,uWater,uSz;uniform sampler2D uSh;uniform mat4 uShVP;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.03)*.25+vn(p*4.1)*.125;}
float unp(vec4 c){return dot(c,vec4(1.,1./255.,1./65025.,1./16581375.));}
float shd(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec4 s=uShVP*vec4(p+n*.12,1.);vec3 q=s.xyz*.5+.5;if(q.x<.01||q.x>.99||q.y<.01||q.y>.99)return 1.;float d=q.z-.0012,t=1./uSz,r=0.;
 r+=d>unp(texture2D(uSh,q.xy+vec2(-t,-t)))?0.:1.;r+=d>unp(texture2D(uSh,q.xy+vec2(t,-t)))?0.:1.;r+=d>unp(texture2D(uSh,q.xy+vec2(-t,t)))?0.:1.;r+=d>unp(texture2D(uSh,q.xy+vec2(t,t)))?0.:1.;
 float e=max(max(abs(q.x-.5),abs(q.y-.5))*2.-.8,0.)*5.;return mix(r*.25,1.,clamp(e,0.,1.));}
vec3 fogit(vec3 c,vec3 p){float d=length(p-uCam);float f=1.-exp(-d*uFogD);float hf=exp(-max((p.y+uCam.y)*.5-uWater-8.,0.)*.011);return mix(c,uFog,clamp(f*(.25+.75*hf),0.,1.));}
vec3 lin(vec3 c){return c*c;}
// 실제 카메라처럼: 밝기를 부드럽게 눌러 담고(ACES) 화면 색으로 바꿔요
vec3 tone(vec3 c){c*=.9;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return sqrt(clamp(c,0.,1.));}
`;
const FS_MAIN=FS_COMMON+`varying vec3 vP,vN,vC;varying vec2 vU;varying float vM;uniform float uNoFog;uniform vec3 uTint;
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing&&vM>1.5&&vM<3.5)n=-n;vec3 alb=vC*uTint;float spec=.04,gls=10.,m=vM,wrap=0.;
 if(m>.5&&m<1.5){ // 지형: 경사·높이·잡음으로 풀/마른 풀/흙/바위/모래를 섞어요
  float sl=1.-n.y,h=vP.y-uWater;float a=fb(vP.xz*.045),b=fb(vP.xz*.31),c=vn(vP.xz*1.7),d1=vn(vP.xz*6.3),d2=vn(vP.xz*23.);
  vec3 g1=vec3(.25,.31,.15),g2=vec3(.33,.38,.19),dry=vec3(.52,.49,.31),dirt=vec3(.41,.33,.24),rock=vec3(.47,.46,.44),sand=vec3(.68,.62,.48),road=vec3(.46,.39,.29);
  vec3 g=mix(g1,g2,smoothstep(.3,.7,a));g=mix(g,dry,smoothstep(.55,.82,b*.6+a*.5)*.75);g*=.82+.22*c+.12*d1+.08*d2;
  g=mix(g,dirt*(.85+.25*c+.1*d2),smoothstep(.64,.82,fb(vP.xz*.09+7.))*.8);
  g=mix(g,road*(.82+.2*d1+.12*d2),clamp(vC.r*1.15-.08,0.,1.));
  vec3 rk=rock*(.72+.35*fb(vP.xz*.6+vec2(vP.y*.5))+.1*d2);g=mix(g,rk,smoothstep(.27,.44,sl+(b-.5)*.15));
  g=mix(sand*(.88+.12*c+.06*d2),g,smoothstep(.6,2.2,h+(b-.5)*.8));alb=g;spec=.02;}
 else if(m>2.5&&m<3.5){ // 풀 포기: 가는 잎 여러 장
  float id=floor(vU.x*7.),bx=fract(vU.x*7.),ht=.55+.45*h2(vec2(id,floor(vP.x+vP.z))),w=(1.-vU.y/ht)*.36;if(vU.y>ht||abs(bx-.5-sin(vU.y*4.+id)*.18*vU.y)>w)discard;
  alb=alb*(.45+.75*vU.y)*(.85+.3*h2(vec2(id,3.)));n=normalize(vec3(0.,1.,0.)+n*.25);wrap=.6;}
 else if(m>1.5&&m<2.5){alb=alb*(.78+.3*vn(vP.xz*2.3+vP.y*1.7)+.12*vn(vP.xz*9.+vP.y*7.));wrap=.5;}
 else if(m>3.5&&m<4.5){spec=.8;gls=48.;}
 else if(m>4.5&&m<5.5){spec=.3;gls=22.;}
 else if(m>5.5&&m<6.5){gl_FragColor=vec4(vC,1.);return;}
 else if(m>6.5&&m<7.5){spec=1.4;gls=90.;}
 else if(m>7.5&&m<8.5){spec=.1;gls=12.;wrap=.25;}
 else if(m>8.5&&m<9.5){alb=alb*(.88+.14*vn(vU*40.));spec=.03;}
 else if(m>9.5&&m<10.5){ // 나무 판자: 가로 판자 줄 · 나뭇결
  float y=vP.y*4.2,pl=floor(y),f=fract(y);alb=alb*(.82+.22*h2(vec2(pl,floor((vP.x+vP.z)*.4))))*(.9+.12*vn(vec2((vP.x+vP.z)*7.,y*.6)));alb*=smoothstep(.0,.08,f)*.35+.65;spec=.04;}
 else if(m>10.5&&m<11.5){ // 골함석: 세로 골 · 녹
  float u=(vP.x+vP.z)*9.;n=normalize(n+vec3(abs(n.z),0.,abs(n.x))*sin(u)*.35);alb=alb*(.85+.15*sin(u))*(.9+.2*fb(vP.xz*.8+vP.y));alb=mix(alb,vec3(.45,.27,.15),smoothstep(.62,.8,fb(vec2(vP.x+vP.z,vP.y)*1.3))*.5);spec=.45;gls=30.;}
 else if(m>11.5&&m<12.5){alb=alb*(.78+.3*fb(vec2(vP.x+vP.z,vP.y)*1.7)+.08*vn(vec2(vP.x+vP.z,vP.y)*14.));spec=.03;}
 alb=lin(alb);
 float sh=shd(vP,n);float ndr=dot(n,uSun);float nd=wrap>0.?clamp((ndr+wrap)/(1.+wrap),0.,1.):max(ndr,0.);vec3 hemi=mix(lin(uGnd),lin(uSky),n.y*.5+.5);
 vec3 V=normalize(uCam-vP),H=normalize(uSun+V);float sp=pow(max(dot(n,H),0.),gls)*spec*(gls+8.)/32.;
 float fr=pow(1.-max(dot(n,V),0.),4.)*.1*(spec>.4?1.:.15);float tr=wrap>0.?pow(max(dot(-V,uSun),0.),6.)*.35*sh:0.;
 vec3 col=alb*(hemi*.9+uSunC*nd*sh)+uSunC*sp*sh*(ndr>0.?1.:0.)+lin(uSky)*fr+alb*uSunC*tr;
 vec3 o=tone(col);if(uNoFog<.5)o=fogit(o,vP);gl_FragColor=vec4(o,1.);}`;
const FS_SHADOW=HP+`varying vec3 vP,vN,vC;varying vec2 vU;varying float vM;
void main(){if(vM>2.5&&vM<3.5){float bx=fract(vU.x*4.),w=(1.-vU.y)*.42+.04;if(abs(bx-.5)>w)discard;}
 vec4 e=fract(vec4(1.,255.,65025.,16581375.)*gl_FragCoord.z);e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}`;
// 하늘: 지평선 안개색 → 머리 위 파란색, 해와 빛무리, 구름
const VS_SKY='attribute vec2 a;varying vec2 sp;void main(){sp=a;gl_Position=vec4(a,.99999,1.);}';
const FS_SKY=HP+`varying vec2 sp;uniform vec3 f,r,u,uSun,uFog,uZen,uCam;uniform float tx,ty,uT;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h2(i),h2(i+vec2(1,0)),q.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),q.x),q.y);}
void main(){vec3 d=normalize(f+r*sp.x*tx+u*sp.y*ty);float el=d.y;vec3 c=mix(uFog,uZen,pow(clamp(el,0.,1.),.55));if(el<0.)c=uFog*.92;
 float sd=max(dot(d,uSun),0.);c+=vec3(1.,.85,.6)*pow(sd,8.)*.35+vec3(1.,.95,.8)*pow(sd,200.)*.8;if(sd>.9994)c=vec3(1.,1.,.96);
 if(el>.02){vec2 p=d.xz/el*900.+vec2(uT*4.,uT*1.5);float n=vn(p*.0016)*.55+vn(p*.0041)*.28+vn(p*.011)*.17;float cl=smoothstep(.58,.84,n)*smoothstep(.02,.2,el);
  vec3 cc=mix(vec3(.74,.77,.82),vec3(.98,.98,.97),smoothstep(.55,.85,n))+vec3(1.,.9,.7)*pow(sd,6.)*.25;c=mix(c,cc,cl*.9);}
 gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;
// 물: 물결 법선 · 하늘 반사 · 햇빛 반짝임 · 깊이에 따라 투명
const VS_WATER='attribute vec3 aP;attribute float aD;uniform mat4 uVP;varying vec3 vP;varying float vD;void main(){vP=aP;vD=aD;gl_Position=uVP*vec4(aP,1.);}';
const FS_WATER=FS_COMMON+`varying vec3 vP;varying float vD;uniform vec3 uZen;
void main(){vec2 p=vP.xz;float t=uT;float e=.15;
 float h0=vn(p*.35+vec2(t*.35,t*.2))+vn(p*.9-vec2(t*.5,-t*.3))*.5,hx=vn((p+vec2(e,0.))*.35+vec2(t*.35,t*.2))+vn((p+vec2(e,0.))*.9-vec2(t*.5,-t*.3))*.5,hz=vn((p+vec2(0.,e))*.35+vec2(t*.35,t*.2))+vn((p+vec2(0.,e))*.9-vec2(t*.5,-t*.3))*.5;
 vec3 n=normalize(vec3(-(hx-h0)/e*.35,1.,-(hz-h0)/e*.35));vec3 V=normalize(uCam-vP);float fr=.03+.6*pow(1.-max(dot(n,V),0.),5.);
 vec3 R=reflect(-V,n);vec3 sky=mix(uFog*.85,uZen*.9,pow(clamp(R.y,0.,1.),.35));vec3 deep=vec3(.05,.15,.2),shal=vec3(.16,.28,.27);vec3 body=mix(shal,deep,clamp(vD/4.,0.,1.));
 float sp=pow(max(dot(R,uSun),0.),220.)*2.5*shd(vP,vec3(0.,1.,0.));vec3 col=mix(body*(.5+.5*max(uSun.y,0.)),sky,fr)+vec3(1.,.95,.85)*sp;
 col=fogit(col,vP);float a=clamp(.35+vD*.35+fr*.4,0.,.96);gl_FragColor=vec4(clamp(col,0.,1.),a);}`;
// 2D 그림(조준경 · 빛 · 연기 같은 것): 카메라를 보는 사각형
const VS_SPR='attribute vec3 aP;attribute vec2 aU;attribute vec4 aC;uniform mat4 uVP;varying vec2 vU;varying vec4 vC;void main(){vU=aU;vC=aC;gl_Position=uVP*vec4(aP,1.);}';
const FS_SPR=HP+'varying vec2 vU;varying vec4 vC;void main(){vec2 d=vU-.5;float r=length(d)*2.;float a=vC.a*(1.-smoothstep(.55,1.,r));if(a<.01)discard;gl_FragColor=vec4(vC.rgb,a);}';
function shader(src,type){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s),src.slice(0,200));throw new Error('셰이더 오류: '+gl.getShaderInfoLog(s))}return s}
function program(vs,fs){const p=gl.createProgram();gl.attachShader(p,shader(vs,gl.VERTEX_SHADER));gl.attachShader(p,shader(fs,gl.FRAGMENT_SHADER));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('셰이더 연결 오류: '+gl.getProgramInfoLog(p));
 const U={},A={};const nu=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<nu;i++){const n=gl.getActiveUniform(p,i).name;U[n]=gl.getUniformLocation(p,n)}const na=gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);for(let i=0;i<na;i++){const n=gl.getActiveAttrib(p,i).name;A[n]=gl.getAttribLocation(p,n)}return{p,U,A}}
let PR={},shFB=null,shTex=null,SHN=1024,skyBuf=null,sprBuf=null;
function initGL(){if(PR.main)return true;try{
 PR.main=program(VS_MAIN,FS_MAIN);PR.shadow=program(VS_MAIN,FS_SHADOW);PR.sky=program(VS_SKY,FS_SKY);PR.water=program(VS_WATER,FS_WATER);PR.spr=program(VS_SPR,FS_SPR);
 SHN=Math.min(2048,gl.getParameter(gl.MAX_TEXTURE_SIZE)||1024,(Math.min(screen.width,screen.height)>500?2048:1024));
 shTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,SHN,SHN,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,SHN,SHN);
 shFB=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shFB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,shTex,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){shFB=null}gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 skyBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);sprBuf=gl.createBuffer();return true}catch(e){console.error(e);PR={};return false}}
// 메시 그리기 (주 셰이더 · 그림자 셰이더 공용)
function bindMesh(P,m){gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);const A=P.A,st=48;
 const at=[['aP',3,0],['aN',3,12],['aC',3,24],['aU',2,36],['aM',1,44]];for(const [n,k,o] of at){const l=A[n];if(l==null||l<0)continue;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,st,o)}}
function unbind(P){for(const n in P.A){const l=P.A[n];if(l>=0)gl.disableVertexAttribArray(l)}}
function drawMesh(P,m,M){if(!m||!m.n)return;gl.uniformMatrix4fv(P.U.uM,false,M||IDM);bindMesh(P,m);gl.drawArrays(gl.TRIANGLES,0,m.n)}
const IDM=M4.id();
