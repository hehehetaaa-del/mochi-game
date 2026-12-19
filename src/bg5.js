
// =====================================================================
//  bg5: 그리기 · 화면 표시(HUD) · 조작 · 소리 · 로비 · 결과
// =====================================================================
const SUN=V3.norm([.42,.7,.3]),SUNC=[2.8,2.6,2.3],SKYC=[.56,.67,.86],GNDC=[.38,.34,.27],FOGC=[.73,.79,.86],ZEN=[.29,.5,.86],FOGD=.0029;
let vmProj=null,PROJ=null,VIEW=null,VP=null,CAM=null,FOVB=1.25,fovCur=1.25,mapImg=null;
// ---------- 카메라 ----------
function camera(){const me=S.me;let eye,yaw=me.yaw,pitch=me.pitch,tp=false;
 if(me.st==='plane'){const p=planePos(S.plane.t);eye=[p[0]-S.plane.dx*28,p[1]+9,p[2]-S.plane.dz*28];yaw=S.camYaw;pitch=S.camPitch;tp=true;const f=[-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)];eye=V3.sub([p[0],p[1]+2,p[2]],V3.mul(f,30))}
 else if(me.st==='fall'||me.st==='chute'||(!me.alive&&S.phase==='end')){yaw=S.camYaw;pitch=S.camPitch;const f=[-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)];const tgt=[me.x,me.y+(me.st==='chute'?2:1),me.z];const dist=me.alive?(me.st==='chute'?9:7):6;eye=V3.sub(tgt,V3.mul(f,dist));const g=hAt(eye[0],eye[2])+.5;if(eye[1]<g)eye[1]=g;tp=true}
 else{const bob=Math.min(1,me.spd/5)*(me.ground?1:0)*(me.ads?.25:1);eye=[me.x+Math.cos(yaw)*Math.sin(me.walk*1.2)*.025*bob,eyeY(me)+Math.abs(Math.cos(me.walk*1.2))*.045*bob,me.z-Math.sin(yaw)*Math.sin(me.walk*1.2)*.025*bob];
  if(S.shake>0){eye=V3.add(eye,[(Math.random()-.5)*S.shake*.15,(Math.random()-.5)*S.shake*.15,(Math.random()-.5)*S.shake*.15])}}
 const f=[-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)];return{eye,f,yaw,pitch,tp}}
// ---------- 그리기 ----------
function setCommon(P,vp,shOn,shVP,noFog){const U=P.U;gl.useProgram(P.p);gl.uniformMatrix4fv(U.uVP,false,vp);gl.uniform1f(U.uT,S.time);
 if(U.uSun){gl.uniform3fv(U.uSun,SUN);gl.uniform3fv(U.uSunC,SUNC);gl.uniform3fv(U.uSky,SKYC);gl.uniform3fv(U.uGnd,GNDC);gl.uniform3fv(U.uFog,FOGC);gl.uniform3fv(U.uCam,CAM.eye);gl.uniform1f(U.uFogD,FOGD);gl.uniform1f(U.uWater,WATER);gl.uniform1f(U.uSz,SHN);
  gl.uniform1f(U.uShOn,shOn?1:0);if(shOn&&U.uShVP){gl.uniformMatrix4fv(U.uShVP,false,shVP);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shTex);gl.uniform1i(U.uSh,0)}if(U.uNoFog)gl.uniform1f(U.uNoFog,noFog?1:0);if(U.uTint)gl.uniform3fv(U.uTint,[1,1,1])}}
const tint=(P,c)=>{if(P.U.uTint)gl.uniform3fv(P.U.uTint,c||[1,1,1])};
function partM(root,p,yaw,pitch,roll,s){return M4.mul(root,M4.trs(p,yaw,pitch,roll,s))}
// 팔다리: 어깨(p)에서 목표(q)로 뻗은 막대 변환
function limbTo(root,p,q){const d=V3.sub(q,p),L=V3.len(d)||1e-3,y=V3.mul(d,-1/L);let x=V3.norm(V3.cross([0,0,1],y));if(V3.len(V3.cross([0,0,1],y))<1e-3)x=[1,0,0];const z=V3.cross(x,y);const s=L/.34;
 return M4.mul(root,new Float32Array([x[0],x[1],x[2],0,y[0]*s,y[1]*s,y[2]*s,0,z[0],z[1],z[2],0,p[0],p[1],p[2],1]))}
// 들고 있는 총 위치(몸 기준): 오른손 = 손잡이, 왼손 = 총열 덮개
const HOLD={ar:[.06,-.38],smg:[.06,-.25],sg:[.06,-.34],sr:[.06,-.32],pt:[.05,-.06],pan:[.04,-.12],nade:[.02,-.02]};
function drawSoldier(P,e,shadow){const L=e.look;let root=M4.trs([e.x,e.y,e.z],e.yaw);const dead=!e.alive;
 if(dead){const k=Math.min(1,e.deathT/.6);root=M4.mul(root,M4.trs([0,.12*k,0],0,-Math.PI/2*k*.98))}
 else if(e.st==='fall')root=M4.mul(root,M4.trs([0,1,0],0,-1.25,0));
 const cr=e.crouch&&e.st==='ground',hipY=cr?.62:.95,ph=e.walk*1.3,mv=Math.min(1,(e.spd||0)/4)*(e.st==='ground'&&e.alive?1:0);
 const sw=Math.sin(ph)*.55*mv,kn=Math.max(0,-Math.cos(ph))*.6*mv;
 for(const sd of [-1,1]){const s=sd*sw,k=cr?1.5:sd>0?kn:Math.max(0,Math.cos(ph))*.6*mv;const th=cr?-1.2+s*.2:s+(e.st==='fall'?.3*sd:0);
  const T1=partM(root,[sd*.1,hipY,0],0,th,0);tint(P,L.pants);drawMesh(P,MDL.thigh,T1);const T2=M4.mul(T1,M4.trs([0,-.44,0],0,k,0));drawMesh(P,MDL.shin,T2);tint(P,[1,1,1]);drawMesh(P,MDL.boot,M4.mul(T2,M4.trs([0,-.44,0],0,-k-th+(cr?.2:0),0)))}
 tint(P,L.pants);drawMesh(P,MDL.hips,partM(root,[0,hipY+.05,0]));
 const lean=cr?.12:0,tor=partM(root,[0,hipY+.02,0],0,-lean);tint(P,L.top);drawMesh(P,MDL.torso,tor);
 if(e.vest){tint(P,[1,1,1]);drawMesh(P,MDL[e.vest.k],M4.mul(tor,M4.trs([0,.02,0],0,0,0,[1.02,1,1.05])))}
 tint(P,L.pack);drawMesh(P,MDL.pack,tor);
 const hd=M4.mul(tor,M4.trs([0,.58,0],0,clampN(e.pitch,-.6,.6)*.6));tint(P,L.skin);drawMesh(P,MDL.head,hd);if(!shadow){tint(P,[1,1,1]);drawMesh(P,MDL.eyes,hd)}
 if(e.helm){tint(P,[1,1,1]);drawMesh(P,MDL[e.helm.k],M4.mul(hd,M4.trs([0,.17,.01])))}else{tint(P,L.hair);drawMesh(P,MDL.hair,hd)}
 // 총과 팔
 const w=e.alive?curW(e):null;const gk=w?w.k:null;const aimP=e.st==='ground'?clampN(e.pitch,-1,1):0;
 const sh=[[-.22,.5,0],[.22,.5,0]];let hands=[[-.2,.18,-.25],[.2,.18,-.18]];
 if(gk&&e.st==='ground'){const H=HOLD[gk],sw2=e.swingT>0?Math.sin(e.swingT/.35*Math.PI)*1.2:0;const G=M4.mul(tor,M4.trs([.14,.36,-.28],0,aimP-sw2*.6,0));tint(P,[1,1,1]);drawMesh(P,MDL[gk],G);
  const pr=M4.tp(M4.mul(tor,M4.trs([.14,.36,-.28],0,aimP-sw2*.6,0)),[0,-.02,0]),pl=M4.tp(G,[0,-.01,H[1]]);const inv=a=>{const l=V3.sub(a,[e.x,e.y,e.z]);const c=Math.cos(-e.yaw),s=Math.sin(-e.yaw);return[l[0]*c+l[2]*s,l[1],-l[0]*s+l[2]*c]};
  if(!dead){hands=[inv(pl),inv(pr)];hands=hands.map(h=>[h[0],h[1]-hipY-.02,h[2]])}}
 else if(e.st==='chute'){hands=[[-.25,.85,0],[.25,.85,0]]}
 for(let i=0;i<2;i++){const sp=sh[i],hp=hands[i],el=[(sp[0]+hp[0])/2+(i?.08:-.08),(sp[1]+hp[1])/2-.08,(sp[2]+hp[2])/2+.04];tint(P,L.top);drawMesh(P,MDL.limbU,limbTo(tor,sp,el));drawMesh(P,MDL.limbL,limbTo(tor,el,hp));tint(P,L.skin);drawMesh(P,MDL.hand,M4.mul(tor,M4.trs(hp)))}
 if(e.st==='chute'){tint(P,[1,1,1]);drawMesh(P,MDL.chute,M4.trs([e.x,e.y+5.2,e.z],e.yaw))}tint(P,[1,1,1])}
function drawItemsP(P,near){for(const it of S.items){const d=Math.hypot(it.x-CAM.eye[0],it.z-CAM.eye[2]);if(d>near)continue;const m=MDL[it.k]||MDL.a9;
 const flat=WEAP[it.k]&&WEAP[it.k].ammo||it.k==='pan';const M=flat?M4.trs([it.x,it.y+.05,it.z],it.spin,0,Math.PI/2):M4.trs([it.x,it.y+(ARMOR[it.k]&&ARMOR[it.k].part==='h'?.14:0)+.02,it.z],it.spin);drawMesh(P,m,M)}
 for(const c of S.crates){if(Math.hypot(c.x-CAM.eye[0],c.z-CAM.eye[2])<near)drawMesh(P,MDL.crate,M4.trs([c.x,c.y,c.z],c.yaw))}
 for(const n of S.nades)drawMesh(P,MDL.nade,M4.trs([n.x,n.y,n.z],n.spin,n.spin*.7))}
function inView(x,z,r){const dx=x-CAM.eye[0],dz=z-CAM.eye[2],d=Math.hypot(dx,dz);if(d<r+5)return true;if(d-r>330)return false;const f=CAM.f,fl=Math.hypot(f[0],f[2])||1;const dot=(dx*f[0]+dz*f[2])/(d*fl);return dot>Math.cos(fovCur*.5*VW/VH+.25)-r/d}
function render(){const me=S.me;CAM=camera();{const asp=VW/VH;FOVB=asp>1?2*Math.atan(Math.tan(1.52/2)/asp):1.2;FOVB=clampN(FOVB,.72,1.2)}const zoom=me.st==='ground'&&me.ads&&curW(me)&&WEAP[curW(me).k].zoom?WEAP[curW(me).k].zoom:1;const tf=FOVB/zoom;fovCur+=(tf-fovCur)*Math.min(1,S.dtR*12);
 PROJ=M4.persp(fovCur,VW/VH,.06,700);VIEW=M4.look(CAM.eye,V3.add(CAM.eye,CAM.f),[0,1,0]);VP=M4.mul(PROJ,VIEW);
 // ---- 그림자 ----
 let shVP=null;const shOn=false;if(shOn){const c=V3.add(CAM.eye,V3.mul([CAM.f[0],0,CAM.f[2]],28)),hs=S.gfx>1?75:55,tx=hs*2/SHN;c[0]=Math.round(c[0]/tx)*tx;c[2]=Math.round(c[2]/tx)*tx;c[1]=hAt(c[0],c[2]);
  const lp=V3.add(c,V3.mul(SUN,220)),LV=M4.look(lp,c,[0,1,0]);shVP=M4.mul(M4.ortho(-hs,hs,-hs,hs,10,480),LV);
  gl.bindFramebuffer(gl.FRAMEBUFFER,shFB);gl.viewport(0,0,SHN,SHN);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
  const P=PR.shadow;setCommon(P,shVP);for(const t of W.tiles){if(Math.hypot(t.cx-c[0],t.cz-c[2])>hs+50)continue;drawMesh(P,t.solid)}
  for(const e of S.ents)if(e.st!=='plane'&&Math.hypot(e.x-c[0],e.z-c[2])<hs)drawSoldier(P,e,true);drawItemsP(P,40);unbind(P);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...FOGC,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 // ---- 하늘 ----
 {const P=PR.sky,f=CAM.f,rl=Math.hypot(f[2],f[0])||1,r=[-f[2]/rl,0,f[0]/rl],u=V3.cross(r,f),ty=Math.tan(fovCur/2);gl.useProgram(P.p);gl.uniform3fv(P.U.f,f);gl.uniform3fv(P.U.r,r);gl.uniform3fv(P.U.u,u);gl.uniform1f(P.U.tx,ty*VW/VH);gl.uniform1f(P.U.ty,ty);
  gl.uniform3fv(P.U.uSun,SUN);gl.uniform3fv(P.U.uFog,FOGC);gl.uniform3fv(P.U.uZen,ZEN);gl.uniform1f(P.U.uT,S.time);gl.disable(gl.DEPTH_TEST);gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf);const a=P.A.a;gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);gl.disableVertexAttribArray(a);gl.enable(gl.DEPTH_TEST)}
 // ---- 땅 · 나무 · 건물 ----
 const P=PR.main;setCommon(P,VP,shOn,shVP);drawMesh(P,W.outer);for(const t of W.tiles){if(Math.hypot(t.cx-CAM.eye[0],t.cz-CAM.eye[2])>(CAM.eye[1]-hAt(CAM.eye[0],CAM.eye[2])>60?520:300))continue;if(!inView(t.cx,t.cz,TILE*.75))continue;drawMesh(P,t.solid)}
 if(S.gfx>0)for(const t of W.tiles){if(!t.grass)continue;const d=Math.hypot(t.cx-CAM.eye[0],t.cz-CAM.eye[2]);if(d>(S.gfx>1?110:70)||!inView(t.cx,t.cz,TILE*.75))continue;drawMesh(P,t.grass)}
 drawItemsP(P,90);for(const e of S.ents){if(e.me&&!CAM.tp)continue;if(e.st==='plane')continue;if(Math.hypot(e.x-CAM.eye[0],e.z-CAM.eye[2])>260)continue;if(!inView(e.x,e.z,3))continue;drawSoldier(P,e,false)}
 if(S.phase==='plane'||S.plane.t<40){const p=planePos(S.plane.t);drawMesh(P,MDL.plane,M4.trs(p,Math.atan2(-S.plane.dx,-S.plane.dz)+Math.PI))}
 unbind(P);
 // ---- 물 ----
 if(W.water&&W.water.n){const Pw=PR.water;setCommon(Pw,VP,shOn,shVP);gl.uniform3fv(Pw.U.uZen,ZEN);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
  gl.bindBuffer(gl.ARRAY_BUFFER,W.water.buf);gl.enableVertexAttribArray(Pw.A.aP);gl.vertexAttribPointer(Pw.A.aP,3,gl.FLOAT,false,16,0);gl.enableVertexAttribArray(Pw.A.aD);gl.vertexAttribPointer(Pw.A.aD,1,gl.FLOAT,false,16,12);gl.drawArrays(gl.TRIANGLES,0,W.water.n);gl.disableVertexAttribArray(Pw.A.aP);gl.disableVertexAttribArray(Pw.A.aD);gl.depthMask(true);gl.disable(gl.BLEND)}
 // ---- 빛 · 연기 · 총알 궤적 ----
 drawSprites();
 // ---- 1인칭 손과 총 ----
 if(me.alive&&me.st==='ground'&&!CAM.tp)drawViewModel()}
function drawSprites(){const v=[],cr=V3.norm(V3.cross(CAM.f,[0,1,0])),cu=V3.cross(cr,CAM.f);const quad=(p,s,c,a)=>{const r=V3.mul(cr,s),u=V3.mul(cu,s);const P=[V3.sub(V3.sub(p,r),u),V3.sub(V3.add(p,r),u),V3.add(V3.add(p,r),u),V3.add(V3.sub(p,r),u)],U=[[0,0],[1,0],[1,1],[0,1]];for(const k of [0,1,2,0,2,3])v.push(...P[k],...U[k],c[0],c[1],c[2],a)};
 const line=(a,b,w,c,al)=>{const d=V3.norm(V3.sub(b,a)),side=V3.mul(V3.norm(V3.cross(d,V3.sub(CAM.eye,a))),w);const P=[V3.sub(a,side),V3.add(a,side),V3.add(b,side),V3.sub(b,side)],U=[[.5,0],[.5,0],[.5,0],[.5,0]];for(const k of [0,1,2,0,2,3])v.push(...P[k],...U[k],c[0],c[1],c[2],al)};
 for(const t of S.tracers){const k=t.t/t.life,a=V3.lerp(t.a,t.b,Math.max(0,k-.25)),b=V3.lerp(t.a,t.b,Math.min(1,k+.15));line(a,b,.018,[1.6,1.4,.9],.85)}
 for(const f of S.flashes){const e=f.e;if(e.me&&!CAM.tp)continue;const d=aimDir(e);const p=V3.add([e.x,eyeY(e)-.2,e.z],V3.mul(d,.95));quad(p,.28,[2,1.6,.8],1-f.t/.06)}
 for(const f of S.fx){const k=f.t/f.life;if(f.k==='puff')quad(f.p,.15+k*.35,f.c,(1-k)*.8);else if(f.k==='boom'){quad(f.p,1+k*5,[2.4,1.5,.6],Math.max(0,1-k*2.2));quad(V3.add(f.p,[0,k*2,0]),2+k*4,[.25,.23,.21],(1-k)*.6)}else if(f.k==='smoke')quad(f.p,f.s*(.6+k),[.35,.34,.32],(1-k)*.5)}
 for(const it of S.items){const d=Math.hypot(it.x-CAM.eye[0],it.z-CAM.eye[2]);if(d>28||d<1.2)continue;quad([it.x,it.y+.25+Math.sin(S.time*3+it.id)*.04,it.z],.22,[1.3,1.15,.6],.35*(1-d/28))}
 if(!v.length)return;const P=PR.spr;gl.useProgram(P.p);gl.uniformMatrix4fv(P.U.uVP,false,VP);gl.bindBuffer(gl.ARRAY_BUFFER,sprBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.DYNAMIC_DRAW);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);for(const [n,k,o] of [['aP',3,0],['aU',2,12],['aC',4,20]]){gl.enableVertexAttribArray(P.A[n]);gl.vertexAttribPointer(P.A[n],k,gl.FLOAT,false,36,o)}
 gl.drawArrays(gl.TRIANGLES,0,v.length/9);for(const n of ['aP','aU','aC'])gl.disableVertexAttribArray(P.A[n]);gl.depthMask(true);gl.disable(gl.BLEND)}
// 1인칭: 카메라를 기준으로 손과 총을 그려요
const SIGHT_Y={ar:.1,smg:.095,sg:.078,sr:.11,pt:.062,pan:0,nade:0};
function drawViewModel(){const me=S.me,w=curW(me);gl.clear(gl.DEPTH_BUFFER_BIT);const P=PR.main;const vp=M4.mul(M4.persp(clampN(FOVB*.92,.7,1.05),VW/VH,.01,10),VIEW);setCommon(P,vp,false,null,true);
 const C=M4.trs(CAM.eye,CAM.yaw,CAM.pitch);const k=S.adsK,mv=Math.min(1,me.spd/5)*(me.ground?1:0)*(1-k*.85),t=me.walk*1.2;
 const bob=[Math.sin(t)*.012*mv,-Math.abs(Math.cos(t))*.012*mv,0],kick=S.kick;
 if(!w){// 빈손
  for(const sd of [-1,1]){const L=M4.mul(C,M4.trs([sd*.2+bob[0],-.28+bob[1],-.42],0,.3,0));tint(P,me.look.top);drawMesh(P,MDL.limbL,M4.mul(L,M4.trs([0,.0,.3],0,-1.4,0)));tint(P,me.look.skin);drawMesh(P,MDL.hand,L)}unbind(P);tint(P,[1,1,1]);return}
 const sy=SIGHT_Y[w.k]||.08;const reload=me.reloadT>0?Math.sin(Math.min(1,(WEAP[w.k].rl-me.reloadT)/WEAP[w.k].rl)*Math.PI):0,heal=me.healT>0?1:0,sw=me.swingT>0?Math.sin(me.swingT/.35*Math.PI):0;
 const hip=[.17,-.19,-.42],ads=[0,-sy,-.3];let p=V3.lerp(hip,ads,k);p=V3.add(p,bob);p[2]+=kick*.06;p[1]-=reload*.12+heal*.3;
 const G=M4.mul(C,M4.trs(p,(1-k)*.04+sw*.9,kick*.12-reload*.5-heal*.8+sw*.6,reload*.4+sw*.3));
 if(!(w.k==='sr'&&k>.85)){tint(P,[1,1,1]);drawMesh(P,MDL[w.k],G);
  // 손(장갑)과 소매: 화면 아래 어깨 쪽에서 총으로 뻗어요
  const H=HOLD[w.k]||[.05,-.2],pt=w.k==='pt';const pr=M4.mul(G,M4.trs([0,-.03,.02],0,-.3)),pl=M4.mul(G,M4.trs([pt?-.01:0,-.025,pt?.0:H[1]],0,0,-.4));tint(P,[1,1,1]);drawMesh(P,MDL.glove,pr);drawMesh(P,MDL.glove,pl);
  const toCam=Mw=>M4.tp(VIEW,[Mw[12],Mw[13],Mw[14]]),hr=toCam(pr),hl=toCam(pl),sleeve=[.24,.25,.19];tint(P,sleeve);
  const sR=[.3,-.42,.1],sL=pt?[-.24,-.44,.05]:[-.26,-.4,-.02];const eR=[(sR[0]+hr[0])/2+.05,(sR[1]+hr[1])/2-.05,(sR[2]+hr[2])/2],eL=[(sL[0]+hl[0])/2-.06,(sL[1]+hl[1])/2-.06,(sL[2]+hl[2])/2];
  const CAMM=M4.trs(CAM.eye,CAM.yaw,CAM.pitch);for(const [a2,b2] of [[sR,eR],[eR,hr],[sL,eL],[eL,hl]])drawMesh(P,MDL.sleeve,limbTo(CAMM,a2,b2))}
 unbind(P);tint(P,[1,1,1])}
// ---------- 미니맵 그림 ----------
function makeMapImg(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const wx=i/N*MAP-HALF,wz=j/N*MAP-HALF,h=hAt(wx,wz),n=nAt(wx,wz);let col;
  if(h<WATER)col=[46,92,112];else if(h<WATER+1.2)col=[176,160,120];else if(n[1]<.8)col=[120,118,110];else{const g=fbm(wx*.045,wz*.045,2);col=[70+g*30+h*.6,100+g*30-h*.2,48+g*10]}
  if(W.roadD(wx,wz)<2.6)col=[132,112,82];const sh=clampN((n[0]*-.6+n[2]*-.4)*1.8+1,.7,1.25);const o=(j*N+i)*4;im.data[o]=col[0]*sh;im.data[o+1]=col[1]*sh;im.data[o+2]=col[2]*sh;im.data[o+3]=255}
 x.putImageData(im,0,0);x.fillStyle='rgba(24,46,22,.35)';for(const t of W.trees){x.fillRect((t.x+HALF)/MAP*N-1,(t.z+HALF)/MAP*N-1,2,2)}
 x.fillStyle='#3a3530';for(const b of W.boxes){if(b.y1-b.y0<.6)continue;x.fillRect((b.x0+HALF)/MAP*N,(b.z0+HALF)/MAP*N,Math.max(1,(b.x1-b.x0)/MAP*N),Math.max(1,(b.z1-b.z0)/MAP*N))}
 mapImg=c}
