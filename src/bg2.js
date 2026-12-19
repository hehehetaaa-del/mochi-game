
// =====================================================================
//  bg2: 야생 지형 만들기 — 언덕 · 호수 · 흙길 · 숲 · 바위 · 풀숲 · 마을(오두막 · 창고 · 폐허)
// =====================================================================
const MAP=480,HALF=240,CELL=4,GN=MAP/CELL,WATER=0,TILE=60,TN=MAP/TILE;
let W=null; // 월드 (씨앗으로 매번 같은 지형)
function genWorld(seed){srand(seed);const off=[srn(0,900),srn(0,900)];
 const lake={x:srn(-90,90),z:srn(-90,90),r:srn(45,62)};
 // 마을 자리: 물과 가장자리에서 멀고 평평한 곳
 const raw=(x,z)=>{let h=(fbm((x+off[0])*.0055,(z+off[1])*.0055,5)-.42)*62+(vnoise((x+off[1])*.02,(z+off[0])*.02)-.5)*5;
  const dl=Math.hypot(x-lake.x,z-lake.z)/lake.r;if(dl<1.6)h=lerpN(h,-5.5+dl*dl*4.5,Math.max(0,1-Math.max(0,dl-.55)/1.05)**1.4);
  const de=Math.max(Math.abs(x),Math.abs(z));h+=Math.max(0,(de-190)/50)**2*42;return h+7};
 const sites=[];const TYPES=['cabin','cabin','cabin','shed','ruin','cabin','shed','ruin','cabin','cabin','shed','cabin','ruin','cabin'];
 const villages=[];for(let v=0;v<5;v++){for(let k=0;k<60;k++){const x=srn(-170,170),z=srn(-170,170);if(Math.hypot(x-lake.x,z-lake.z)<lake.r+35)continue;if(villages.some(o=>Math.hypot(o.x-x,o.z-z)<95))continue;const h=raw(x,z);if(h<3)continue;villages.push({x,z,h});break}}
 let ti=0;for(const vg of villages){const n=3+Math.floor(sr()*3);for(let i=0;i<n;i++){for(let k=0;k<40;k++){const x=vg.x+srn(-32,32),z=vg.z+srn(-32,32);if(sites.some(s=>Math.hypot(s.x-x,s.z-z)<s.rad+14))continue;const t=TYPES[ti%TYPES.length];
  const rad=t==='shed'?11:t==='ruin'?8:7;sites.push({x:Math.round(x),z:Math.round(z),t,rad,rot:Math.floor(sr()*4),h:raw(x,z),vg});ti++;break}}}
 // 흙길: 마을끼리 잇기
 const roads=[];const vs=[...villages].sort((a,b)=>a.x-b.x);for(let i=0;i+1<vs.length;i++)roads.push([vs[i],vs[i+1]]);if(vs.length>3)roads.push([vs[0],vs[vs.length-1]]);
 const roadD=(x,z)=>{let m=1e9;for(const [a,b] of roads){const dx=b.x-a.x,dz=b.z-a.z,L=dx*dx+dz*dz;let t=((x-a.x)*dx+(z-a.z)*dz)/L;t=clampN(t,0,1);const wob=Math.sin(t*9+a.x)*6;const px=a.x+dx*t+(-dz/Math.sqrt(L))*wob,pz=a.z+dz*t+(dx/Math.sqrt(L))*wob;m=Math.min(m,Math.hypot(x-px,z-pz))}return m};
 // 높이 칸 (건물 자리는 평평하게)
 const H=new Float32Array((GN+1)*(GN+1));for(let j=0;j<=GN;j++)for(let i=0;i<=GN;i++){const x=i*CELL-HALF,z=j*CELL-HALF;let h=raw(x,z);
  for(const s of sites){const d=Math.hypot(x-s.x,z-s.z);if(d<s.rad+10)h=lerpN(s.h,h,clampN((d-s.rad)/10,0,1)**2)}
  const rd=roadD(x,z);if(rd<9)h=lerpN(h,h*.92+raw(x+3,z+3)*.08,.4);H[j*(GN+1)+i]=h}
 W={seed,raw,H,lake,sites,villages,roads,roadD,boxes:[],cyls:[],sphs:[],loot:[],doors:[],grid:new Map(),tiles:[],water:null,trees:[]}
 return W}
// 높이 (삼각형 두 개로 나눈 칸 — 화면에 그린 땅과 똑같아요)
function hAt(x,z){if(!W)return 0;let fx=(x+HALF)/CELL,fz=(z+HALF)/CELL;fx=clampN(fx,0,GN-.0001);fz=clampN(fz,0,GN-.0001);const i=Math.floor(fx),j=Math.floor(fz),u=fx-i,v=fz-j,R=GN+1,H=W.H;
 const h00=H[j*R+i],h10=H[j*R+i+1],h01=H[(j+1)*R+i],h11=H[(j+1)*R+i+1];return u+v<1?h00+(h10-h00)*u+(h01-h00)*v:h11+(h01-h11)*(1-u)+(h10-h11)*(1-v)}
function nAt(x,z){const e=1;return V3.norm([hAt(x-e,z)-hAt(x+e,z),2*e,hAt(x,z-e)-hAt(x,z+e)])}
// 충돌용 격자 (16m)
const GC=16;function gKey(x,z){return(Math.floor((x+HALF)/GC))*100+Math.floor((z+HALF)/GC)}
function gAdd(o,x0,z0,x1,z1){for(let x=Math.floor((x0+HALF)/GC);x<=Math.floor((x1+HALF)/GC);x++)for(let z=Math.floor((z0+HALF)/GC);z<=Math.floor((z1+HALF)/GC);z++){const k=x*100+z;let a=W.grid.get(k);if(!a){a=[];W.grid.set(k,a)}a.push(o)}}
function gNear(x0,z0,x1,z1){const out=new Set();for(let x=Math.floor((Math.min(x0,x1)+HALF)/GC);x<=Math.floor((Math.max(x0,x1)+HALF)/GC);x++)for(let z=Math.floor((Math.min(z0,z1)+HALF)/GC);z<=Math.floor((Math.max(z0,z1)+HALF)/GC);z++){const a=W.grid.get(x*100+z);if(a)for(const o of a)out.add(o)}return out}
function addBox(x0,y0,z0,x1,y1,z1,mat){const o={k:'b',x0:Math.min(x0,x1),y0:Math.min(y0,y1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),y1:Math.max(y0,y1),z1:Math.max(z0,z1),mat:mat||'wood'};W.boxes.push(o);gAdd(o,o.x0,o.z0,o.x1,o.z1);return o}
function addCyl(x,z,r,y0,y1,mat){const o={k:'c',x,z,r,y0,y1,mat:mat||'wood'};W.cyls.push(o);gAdd(o,x-r,z-r,x+r,z+r);return o}
function addSph(x,y,z,r){const o={k:'s',x,y,z,r,mat:'rock'};W.sphs.push(o);gAdd(o,x-r,z-r,x+r,z+r);return o}
// 타일별 메시 모으기
function tileOf(x,z){const i=clampN(Math.floor((x+HALF)/TILE),0,TN-1),j=clampN(Math.floor((z+HALF)/TILE),0,TN-1);return W.tiles[j*TN+i]}
const C=(r,g,b)=>[r,g,b],jc=(c,k)=>{const f=1+(sr()-.5)*2*k;return[c[0]*f,c[1]*f,c[2]*f]};

function buildWorld(seed){genWorld(seed);for(let j=0;j<TN;j++)for(let i=0;i<TN;i++)W.tiles.push({i,j,cx:(i+.5)*TILE-HALF,cz:(j+.5)*TILE-HALF,mb:new MB(),gb:new MB(),solid:null,grass:null,miny:1e9,maxy:-1e9});
 // ---- 땅 ----
 const R=GN+1,H=W.H,hv=(i,j)=>H[clampN(j,0,GN)*R+clampN(i,0,GN)];
 const nrm=(i,j)=>V3.norm([hv(i-1,j)-hv(i+1,j),2*CELL,hv(i,j-1)-hv(i,j+1)]);
 for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){const t=W.tiles[Math.floor(j*CELL/TILE)*TN+Math.floor(i*CELL/TILE)];const P=(a,b)=>[a*CELL-HALF,hv(a,b),b*CELL-HALF];
  const rc=(a,b)=>{const x=a*CELL-HALF,z=b*CELL-HALF,rd=W.roadD(x,z);return[1-clampN((rd-1.8)/3.2,0,1),0,0]};
  const v=[[i,j],[i+1,j],[i,j+1],[i+1,j+1]];const p=v.map(q=>P(q[0],q[1])),n=v.map(q=>nrm(q[0],q[1])),c=v.map(q=>rc(q[0],q[1]));
  for(const k of [0,2,1,3,1,2]){t.mb.vert(p[k],n[k],c[k],0,0,1)}for(const q of p){t.miny=Math.min(t.miny,q[1]);t.maxy=Math.max(t.maxy,q[1])}}
 // ---- 물 ----
 {const wb={v:[],n:0};const st=2;for(let z=-HALF;z<HALF;z+=st)for(let x=-HALF;x<HALF;x+=st){if(hAt(x+1,z+1)>WATER+3)continue;const d=[[x,z],[x+st,z],[x+st,z+st],[x,z+st]].map(([a,b])=>WATER-hAt(a,b));if(Math.max(...d)<-.3)continue;
   const q=[[x,z,d[0]],[x+st,z,d[1]],[x+st,z+st,d[2]],[x,z+st,d[3]]];for(const k of [0,1,2,0,2,3]){wb.v.push(q[k][0],WATER,q[k][1],Math.max(0,q[k][2]));wb.n++}}
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(wb.v),gl.STATIC_DRAW);W.water={buf:b,n:wb.n}}
 // ---- 건물 ----
 for(const s of W.sites){const n0=W.boxes.length;building(s);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=n0;i<W.boxes.length;i++){const o=W.boxes[i];if(o.y1-o.y0<1.2)continue;x0=Math.min(x0,o.x0);x1=Math.max(x1,o.x1);z0=Math.min(z0,o.z0);z1=Math.max(z1,o.z1)}s.bb=x0<x1?{x0,x1,z0,z1}:null}
 // ---- 나무 ----
 let nt=0;for(let k=0;k<5200&&nt<380;k++){const x=srn(-225,225),z=srn(-225,225),h=hAt(x,z);if(h<WATER+1.6)continue;const n=nAt(x,z);if(n[1]<.86)continue;
  if(W.sites.some(s=>Math.hypot(s.x-x,s.z-z)<s.rad+7))continue;if(W.roadD(x,z)<5)continue;const f=fbm(x*.012+40,z*.012+11,3);if(sr()>(f>.52?.75:.1))continue;
  if(W.trees.some(t=>Math.abs(t.x-x)<3.2&&Math.abs(t.z-z)<3.2))continue;const pine=sr()<(h>18?.8:.45);tree(x,z,h,pine);nt++}
 // ---- 바위 ----
 for(let k=0;k<900&&W.sphs.length<130;k++){const x=srn(-228,228),z=srn(-228,228),h=hAt(x,z);if(h<WATER-.5)continue;const n=nAt(x,z);const steep=n[1]<.9;if(!steep&&sr()>.25)continue;if(W.sites.some(s=>Math.hypot(s.x-x,s.z-z)<s.rad+5))continue;if(W.roadD(x,z)<4)continue;
  const r=srn(.6,steep?2.8:1.8);rock(x,z,h,r)}
 // ---- 덤불 ----
 for(let k=0;k<600;k++){const x=srn(-225,225),z=srn(-225,225),h=hAt(x,z);if(h<WATER+1)continue;if(nAt(x,z)[1]<.88)continue;if(W.sites.some(s=>Math.hypot(s.x-x,s.z-z)<s.rad+3))continue;if(sr()>.12)continue;
  const t=tileOf(x,z),c=jc(C(.18,.28,.09),.2),r=srn(.5,1.1);t.mb.sph(M4.trs([x,h+r*.45,z],sr()*6,0,0,[1,.75,1]),r,7,5,c,2,.28,Math.floor(sr()*1e6))}
 // ---- 풀 포기 ----
 for(let k=0;k<26000&&true;k++){const x=srn(-226,226),z=srn(-226,226),h=hAt(x,z);if(h<WATER+1.1)continue;const n=nAt(x,z);if(n[1]<.9)continue;if(W.roadD(x,z)<3.2)continue;
  const den=fbm(x*.03+3,z*.03+9,3);if(sr()>(den>.5?.9:.35))continue;if(W.sites.some(s=>Math.abs(s.x-x)<s.rad&&Math.abs(s.z-z)<s.rad))continue;
  const t=tileOf(x,z),a=sr()*Math.PI,w=srn(.45,.75),hh=srn(.28,.5)*(den>.6?1.35:1),c=jc(sr()<.3?C(.5,.5,.27):C(.32,.4,.17),.12);
  for(const aa of [a,a+Math.PI/2]){const dx=Math.cos(aa)*w/2,dz=Math.sin(aa)*w/2,p0=[x-dx,h-.03,z-dz],p1=[x+dx,h-.03,z+dz],p2=[x+dx,h+hh,z+dz],p3=[x-dx,h+hh,z-dz],up=[0,1,0];
   t.gb.vert(p0,up,c,0,0,3);t.gb.vert(p1,up,c,1,0,3);t.gb.vert(p2,up,c,1,1,3);t.gb.vert(p0,up,c,0,0,3);t.gb.vert(p2,up,c,1,1,3);t.gb.vert(p3,up,c,0,1,3)}
  if(t.gb.n>16000)break}
 // ---- 밖 루팅 자리 ----
 for(let k=0;k<400&&W.loot.length<W.sites.length*5+45;k++){const x=srn(-200,200),z=srn(-200,200),h=hAt(x,z);if(h<WATER+1)continue;if(nAt(x,z)[1]<.9)continue;if(W.sites.some(s=>Math.hypot(s.x-x,s.z-z)<s.rad+4))continue;W.loot.push({x,y:h,z,out:1})}
 outerRing();
 for(const t of W.tiles){t.solid=t.mb.gpu();t.grass=t.gb.n?t.gb.gpu():null;t.mb=null;t.gb=null}
 return W}
// 지도 바깥: 멀리 보이는 산 (걸어서는 못 가요)
function outerRing(){const m=new MB(),R=1040,st=40,N=Math.round(R*2/st);const hh=(x,z)=>{const de=Math.max(Math.abs(x),Math.abs(z));if(de<=HALF)return hAt(x,z);const k=Math.min(1,(de-HALF)/120);const far=Math.min(1,(de-HALF)/500);return lerpN(hAt(clampN(x,-HALF,HALF),clampN(z,-HALF,HALF)),45+fbm(x*.005+3,z*.005+7,4)*110*(.5+far)+Math.max(0,vnoise(x*.011,z*.011)-.55)*90,k)};
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x0=-R+i*st,z0=-R+j*st,x1=x0+st,z1=z0+st;const B2=HALF+st,ox=x0>=HALF||x1<=-HALF,oz=z0>=HALF||z1<=-HALF;if(x0>=-B2&&x1<=B2&&z0>=-B2&&z1<=B2&&!(ox&&oz))continue;
  const P=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]].map(([x,z])=>{const cx=clampN(x,-HALF,HALF),cz=clampN(z,-HALF,HALF);return[x,(x===cx&&z===cz)?hAt(x,z):hh(x,z),z]});
  const n=V3.norm(V3.cross(V3.sub(P[2],P[0]),V3.sub(P[1],P[0])));const nn=n[1]<0?V3.mul(n,-1):n;for(const k of [0,2,1,3,1,2])m.vert(P[k],nn,[0,0,0],0,0,1)}
 // 지도 안 가장자리와 이어지는 띠 (4m 칸)
 for(let i=0;i<GN;i++)for(const side of [0,1,2,3]){const a=i*CELL-HALF,b=a+CELL;const E=(u,s)=>side===0?[u,-HALF-s]:side===1?[u,HALF+s]:side===2?[-HALF-s,u]:[HALF+s,u];
  const p=[E(a,0),E(b,0),E(a,st),E(b,st)].map(([x,z])=>[x,hh(x,z),z]);const n=V3.norm(V3.cross(V3.sub(p[2],p[0]),V3.sub(p[1],p[0])));const nn=n[1]<0?V3.mul(n,-1):n;for(const k of [0,2,1,3,1,2])m.vert(p[k],nn,[0,0,0],0,0,1)}
 W.outer=m.gpu()}
function tree(x,z,h,pine){const t=tileOf(x,z),bark=jc(C(.33,.26,.2),.15);
 if(pine){const H2=srn(10,16),r=srn(.2,.32);t.mb.cyl(M4.trs([x,h-.3,z]),r,r*.3,H2,8,bark,0);const L=7+Math.floor(sr()*2),g=jc(C(.21,.31,.18),.15),seg=10;
  // 아래로 처진 가지 층 (부드러운 법선 · 끝은 밝고 안쪽은 어둡게)
  for(let i=0;i<L;i++){const k=i/(L-1),y=h+2.2+k*(H2-2.6),rr=lerpN(3,.55,Math.pow(k,.9))*srn(.85,1.1),drop=rr*.42,rot=sr()*6;const ring=[];
   for(let q=0;q<=seg;q++){const a=rot+q/seg*Math.PI*2,j=q===seg?ring[0].j:srn(.78,1.18);ring.push({a,j})}
   for(let q=0;q<seg;q++){const A=ring[q],B=ring[q+1];const pt=(R,dy,an,jj)=>[x+Math.cos(an)*R*jj,y+dy,z+Math.sin(an)*R*jj];
    const i0=pt(.18,.55,A.a,1),i1=pt(.18,.55,B.a,1),o0=pt(rr,-drop*A.j,A.a,A.j),o1=pt(rr,-drop*B.j,B.a,B.j);
    const nA=V3.norm([Math.cos(A.a),.9,Math.sin(A.a)]),nB=V3.norm([Math.cos(B.a),.9,Math.sin(B.a)]),cIn=[g[0]*.72,g[1]*.72,g[2]*.72],cA=jc(g,.15),cB=jc(g,.15);
    t.mb.vert(i0,nA,cIn,0,1,2);t.mb.vert(o0,nA,cA,0,0,2);t.mb.vert(o1,nB,cB,0,0,2);t.mb.vert(i0,nA,cIn,0,1,2);t.mb.vert(o1,nB,cB,0,0,2);t.mb.vert(i1,nB,cIn,0,1,2);
    // 가지 끝 아래쪽
    const u0=pt(rr*.55,-drop*.9,A.a,A.j),u1=pt(rr*.55,-drop*.9,B.a,B.j),dn=[0,-1,0],cd=[g[0]*.6,g[1]*.62,g[2]*.6];t.mb.vert(o0,dn,cd,0,0,2);t.mb.vert(u0,dn,cd,0,0,2);t.mb.vert(u1,dn,cd,0,0,2);t.mb.vert(o0,dn,cd,0,0,2);t.mb.vert(u1,dn,cd,0,0,2);t.mb.vert(o1,dn,cd,0,0,2)}}
  addCyl(x,z,r+.12,h-1,h+H2,'wood');W.trees.push({x,z,h,H:H2,pine:1})}
 else{const H2=srn(4.2,6),r=srn(.22,.34);t.mb.cyl(M4.trs([x,h-.3,z],0,srn(-.05,.05)),r,r*.6,H2,8,bark,0);
  for(let b=0;b<4;b++){const a=sr()*6.28;t.mb.cyl(M4.trs([x,h+H2*srn(.5,.75),z],a,0,srn(.5,.95)),r*.45,r*.15,H2*.5,5,bark,0)}
  const g=jc(sr()<.5?C(.24,.33,.14):C(.3,.37,.15),.12),cy=h+H2+.8,CR=srn(2.4,3.2),n=13+Math.floor(sr()*5);
  // 작은 잎 덩어리 여러 개를 모으고, 법선은 나무 전체 둥근 모양을 따라요 (뭉실뭉실)
  for(let i=0;i<n;i++){const u=sr()*6.28,v=Math.acos(srn(-.55,1)),d=CR*Math.cbrt(srn(.35,1));const px=x+Math.sin(v)*Math.cos(u)*d,py=cy+Math.cos(v)*d*.75,pz=z+Math.sin(v)*Math.sin(u)*d,rb=srn(.9,1.45);
   const seg=7,rings=5,cc=jc(g,.12);srand(Math.floor(sr()*1e9));const P2=[];for(let a2=0;a2<=rings;a2++)for(let b2=0;b2<=seg;b2++){const th=a2/rings*Math.PI,ph=b2/seg*Math.PI*2,j=1+(sr()-.5)*.35;P2.push([Math.sin(th)*Math.cos(ph)*rb*j,Math.cos(th)*rb*j*.85,Math.sin(th)*Math.sin(ph)*rb*j])}
   const K=(a2,b2)=>P2[a2*(seg+1)+(b2%seg)];for(let a2=0;a2<rings;a2++)for(let b2=0;b2<seg;b2++){const q=[K(a2,b2),K(a2+1,b2),K(a2+1,b2+1),K(a2,b2+1)].map(o=>[px+o[0],py+o[1],pz+o[2]]);
    const nv=q.map(o=>V3.norm(V3.add(V3.mul(V3.norm([o[0]-x,(o[1]-cy)*1.3,o[2]-z]),.7),V3.mul(V3.norm([o[0]-px,o[1]-py,o[2]-pz]),.5)))),cv2=q.map(o=>{const k=clampN((o[1]-cy+CR)/(2*CR),0,1)*.5+.6;return[cc[0]*k,cc[1]*k,cc[2]*k]});
    for(const k of [0,1,2,0,2,3])t.mb.vert(q[k],nv[k],cv2[k],0,0,2)}}
  addCyl(x,z,r+.12,h-1,h+H2,'wood');W.trees.push({x,z,h,H:H2+2})}}
function rock(x,z,h,r){const t=tileOf(x,z),g=srn(.36,.5),c=[g,g*.98,g*.94];const y=h+r*.25;
 t.mb.sph(M4.trs([x,y,z],sr()*6,srn(-.3,.3),srn(-.3,.3),[1,srn(.55,.85),srn(.8,1.1)]),r,9,7,c,0,.2,Math.floor(sr()*1e6),p=>p[1]>r*.35?[c[0]*.82,c[1]*.95,c[2]*.7]:c);addSph(x,y,z,r*.85)}
// ---- 건물 ----
// 축 정렬 벽 하나: (x0,z0)→(x1,z1), 구멍(문·창) 목록 → 상자 조각 + 충돌 상자
function wall(t,x0,z0,x1,z1,y,hgt,th,col,holes,mat){const horiz=Math.abs(z1-z0)<.01,L=horiz?x1-x0:z1-z0,s=Math.sign(L)||1,len=Math.abs(L);
 const pieces=[];const hs=(holes||[]).slice().sort((a,b)=>a.at-b.at);let cur=0;
 for(const o of hs){if(o.at-o.w/2>cur)pieces.push([cur,o.at-o.w/2,0,hgt]);if(o.y0>0)pieces.push([o.at-o.w/2,o.at+o.w/2,0,o.y0]);if(o.y0+o.h<hgt)pieces.push([o.at-o.w/2,o.at+o.w/2,o.y0+o.h,hgt]);cur=o.at+o.w/2}
 if(cur<len)pieces.push([cur,len,0,hgt]);
 for(const [a,b,ya,yb] of pieces){const m=(a+b)/2,wl=b-a,hh=yb-ya;const cx=horiz?x0+s*m:x0,cz=horiz?z0:z0+s*m;
  t.mb.box(M4.trs([cx,y+ya+hh/2,cz]),horiz?wl:th,hh,horiz?th:wl,jc(col,.05),{wood:10,metal:11,stone:12}[mat||'wood']||10,1);
  addBox(cx-(horiz?wl:th)/2,y+ya,cz-(horiz?th:wl)/2,cx+(horiz?wl:th)/2,y+yb,cz+(horiz?th:wl)/2,mat)}}
function building(s){const t=tileOf(s.x,s.z),y=s.h,rot=s.rot;
 // 회전: 0~3 (90도씩) — 로컬 (u,v) → 월드
 const P=(u,v)=>rot===0?[s.x+u,s.z+v]:rot===1?[s.x-v,s.z+u]:rot===2?[s.x-u,s.z-v]:[s.x+v,s.z-u];
 const W2=(u0,v0,u1,v1,hgt,th,col,holes,mat)=>{const a=P(u0,v0),b=P(u1,v1);let [x0,z0]=a,[x1,z1]=b;let hl=holes;
  if(Math.abs(z1-z0)<.01){if(x1<x0){const L=x0-x1;hl=(holes||[]).map(o=>({...o,at:L-o.at}));[x0,x1]=[x1,x0]}}else{if(z1<z0){const L=z0-z1;hl=(holes||[]).map(o=>({...o,at:L-o.at}));[z0,z1]=[z1,z0]}}wall(t,x0,z0,x1,z1,y,hgt,th,col,hl,mat)};
 const loot=(u,v)=>{const [x,z]=P(u,v);W.loot.push({x,y:y+.05,z,site:s})};const door=(uo,vo,ui,vi)=>{const a=P(uo,vo),b=P(ui,vi);W.doors.push({s,out:{x:a[0],z:a[1]},in:{x:b[0],z:b[1]}})};
 if(s.t==='cabin'){const w=8,d=6,h=2.9,col=jc(C(.52,.39,.26),.12),fl=C(.33,.25,.17);
  t.mb.box(M4.trs([s.x,y+.06,s.z]),rot%2?d:w,.2,rot%2?w:d,fl,0);
  W2(-w/2,-d/2,w/2,-d/2,h,.2,col,[{at:2,w:1.1,y0:0,h:2.1},{at:5.6,w:1.2,y0:1,h:.9}]);W2(-w/2,d/2,w/2,d/2,h,.2,col,[{at:4,w:1.4,y0:1,h:.9}]);
  W2(-w/2,-d/2,-w/2,d/2,h,.2,col,[{at:3,w:1,y0:1.05,h:.85}]);W2(w/2,-d/2,w/2,d/2,h,.2,col,[]);
  // 박공 지붕
  const rc=jc(C(.22,.16,.14),.1),ov2=.5;for(const sd of [-1,1]){const a=P(-w/2-ov2,0),b=P(w/2+ov2,0),c=P(w/2+ov2,sd*(d/2+ov2)),e=P(-w/2-ov2,sd*(d/2+ov2));
   const A=[a[0],y+h+1.6,a[1]],Bq=[b[0],y+h+1.6,b[1]],Cq=[c[0],y+h-.15,c[1]],D=[e[0],y+h-.15,e[1]];const n=V3.norm(V3.cross(V3.sub(Bq,A),V3.sub(D,A)));const nn=n[1]<0?V3.mul(n,-1):n;
   for(const [p,q,r] of [[A,Bq,Cq],[A,Cq,D]]){t.mb.vert(p,nn,rc,0,0,12);t.mb.vert(q,nn,rc,0,0,12);t.mb.vert(r,nn,rc,0,0,12)}}
  const PN=(u,v)=>rot===0?[u,0,v]:rot===1?[-v,0,u]:rot===2?[-u,0,-v]:[v,0,-u];for(const sd of [-1,1]){const a=P(sd*w/2,-d/2),b=P(sd*w/2,d/2),c=P(sd*w/2,0),n=PN(sd,0);t.mb.vert([a[0],y+h,a[1]],n,col,0,0,10);t.mb.vert([b[0],y+h,b[1]],n,col,0,0,10);t.mb.vert([c[0],y+h+1.6,c[1]],n,col,0,0,10)}
  addBox(...(()=>{const a=P(-w/2,-d/2),b=P(w/2,d/2);return[a[0],y+h,a[1],b[0],y+h+1.2,b[1]]})(),'wood');
  loot(-2.5,-1.2);loot(2.4,1.5);loot(0,1.8);if(sr()<.5)loot(-2.6,1.6);door(-w/2+2,-d/2-1.6,-w/2+2,-d/2+1.2)}
 else if(s.t==='shed'){const w=16,d=10,h=4.6,col=jc(C(.38,.42,.36),.08),fl=C(.4,.39,.36);
  t.mb.box(M4.trs([s.x,y+.06,s.z]),rot%2?d:w,.2,rot%2?w:d,fl,0);
  W2(-w/2,-d/2,w/2,-d/2,h,.15,col,[{at:8,w:4.2,y0:0,h:3.6}],'metal');W2(-w/2,d/2,w/2,d/2,h,.15,col,[{at:3,w:1.1,y0:0,h:2.1},{at:12,w:2.2,y0:2.6,h:.8}],'metal');
  W2(-w/2,-d/2,-w/2,d/2,h,.15,col,[{at:5,w:2,y0:2.6,h:.8}],'metal');W2(w/2,-d/2,w/2,d/2,h,.15,col,[],'metal');
  const a=P(-w/2-.3,-d/2-.3),b=P(w/2+.3,d/2+.3);t.mb.box(M4.trs([(a[0]+b[0])/2,y+h+.12,(a[1]+b[1])/2]),Math.abs(b[0]-a[0]),.25,Math.abs(b[1]-a[1]),C(.36,.37,.35),11);addBox(a[0],y+h,a[1],b[0],y+h+.3,b[1],'metal');
  // 안쪽 상자 더미 (엄폐물)
  for(const [u,v,sz] of [[-5,2.5,1.4],[-3.6,2.5,1.1],[5,-2,1.3],[4.6,2.8,1]]){const [x,z]=P(u,v);t.mb.box(M4.trs([x,y+sz/2+.1,z],sr()*.3),sz,sz,sz,jc(C(.45,.34,.2),.1),0,1);addBox(x-sz/2,y,z-sz/2,x+sz/2,y+sz+.1,z+sz/2,'wood')}
  loot(-6,-3);loot(0,0);loot(6,1);loot(-1.5,3.5);loot(2,-3.5);door(-w/2+8,-d/2-2,-w/2+8,-d/2+2)}
 else{const w=10,d=8,col=jc(C(.55,.53,.5),.06);t.mb.box(M4.trs([s.x,y+.04,s.z]),rot%2?d:w,.15,rot%2?w:d,C(.45,.44,.42),0);
  W2(-w/2,-d/2,w/2,-d/2,2.4,.35,col,[{at:3,w:1.4,y0:0,h:2.4},{at:7,w:1.3,y0:.9,h:.9}],'stone');W2(-w/2,d/2,w/2,d/2,1.3,.35,col,[{at:6,w:2,y0:0,h:1.3}],'stone');
  W2(-w/2,-d/2,-w/2,d/2,3.1,.35,col,[{at:4,w:1.2,y0:1,h:1}],'stone');W2(w/2,-d/2,w/2,d/2,1.9,.35,col,[],'stone');W2(-1,-d/2,-1,1,2.2,.3,col,[{at:2.8,w:1,y0:0,h:2}],'stone');
  for(let i=0;i<4;i++){const [x,z]=P(srn(-w/2,w/2),srn(-d/2,d/2));const r=srn(.3,.7);t.mb.sph(M4.trs([x,y+r*.3,z],sr()*6,0,0,[1,.6,1]),r,6,4,col,0,.25,Math.floor(sr()*1e6))}
  loot(-3,0);loot(3,-2);loot(2.5,2);loot(-3.5,2.8);door(-w/2+3,-d/2-1.5,-w/2+3,-d/2+1.2)}}
