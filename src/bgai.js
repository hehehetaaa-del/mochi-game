// =====================================================================
//  bgai: 봇 두뇌 — 보기·듣기·기억 · 조준(점점 정확해짐) · 무기 고르기 · 엄폐 · 회복
//        · 쫓기 · 수류탄 · 총소리 확인 · 자기장 미리 들어가기 · 자리 잡고 지키기
// =====================================================================
// err: 한 발마다 흔들림(라디안) · react: 처음 보고 쏘기까지 · turn: 도는 빠르기 · settle: 조준이 맞아가는 빠르기
// track: 움직이는 적을 따라가다 뒤처지는 정도 · tap: 단발총 쏘는 틈 · hs: 머리 노리기 · cover/nade/aggr: 엄폐·수류탄·싸우러 가기
const DIFF={
 easy:{err:.032,react:.65,turn:4.2,settle:1.4,track:.45,tap:.36,hs:.04,cover:.45,nade:.35,aggr:.25,sense:.8},
 normal:{err:.017,react:.4,turn:6.5,settle:2.4,track:.28,tap:.22,hs:.14,cover:.85,nade:.75,aggr:.5,sense:1},
 hard:{err:.0095,react:.24,turn:9.5,settle:3.6,track:.16,tap:.15,hs:.28,cover:1,nade:1,aggr:.75,sense:1.2}};
const wrapA=a=>((a+Math.PI*3)%(Math.PI*2))-Math.PI;
function botInit(b){const p=S.plane;b.jumpT=rnd(4,(660/p.sp)-4);b.land=null;b.think=Math.random()*.3;b.strafe=Math.random()<.5?-1:1;b.strafeT=0;b.stuck=0;b.lastP=[0,0];b.detour=0;b.goal=null;b.path=[];b.lootSeen=new Set();
 b.ao=[0,0];b.seeT=0;b.mem=null;b.mode='loot';b.burst=0;b.rest=0;b.tapT=0;b.swapT=0;b.coverP=null;b.coverT=0;b.scanT=0;b.nadeT=rnd(2,6);b.inv=null;b.hold=null;b.lookAt=null;b.prevWant=null;b.aggr=Math.random()}
function botPickLanding(b){const pts=W.loot,cand=[];const p=planePos(b.jumpT);S.lands=S.lands||[];for(let i=0;i<22;i++){const l=pts[Math.floor(Math.random()*pts.length)]||W.loot[0];cand.push(l)}cand.sort((a,c)=>Math.hypot(a.x-p[0],a.z-p[2])-Math.hypot(c.x-p[0],c.z-p[2]));const crowd=q=>S.lands.reduce((n,o)=>{const d=Math.hypot(o.x-q.x,o.z-q.z);return n+(d<25?2:d<60?1:0)},0);cand.sort((a,c)=>(Math.hypot(a.x-p[0],a.z-p[2])+crowd(a)*140)-(Math.hypot(c.x-p[0],c.z-p[2])+crowd(c)*140));const l=cand[Math.floor(Math.random()*2)];b.land={x:l.x+rnd(-8,8),z:l.z+rnd(-8,8)};S.lands.push(b.land);b.landT=null}
function hasGun(b){for(const sl of ['p1','p2','s']){const w=b.slots[sl];if(w&&(w.mag>0||b.ammo[WEAP[w.k].ammo]>0))return sl}return null}
// ---------- 무기 ----------
const BT_TIER={sr:5,ar:5,smg:4,sg:4,pt:1};
function ammoOf(b,sl){const w=b.slots[sl];if(!w)return 0;const d=WEAP[w.k];if(!d||d.melee)return 0;return w.mag+(b.ammo[d.ammo]||0)}
function slotScore(k,d){if(k==='sg')return d<9?10:d<16?7:d<25?2:.4;if(k==='smg')return d<20?8:d<45?6:2.5;if(k==='ar')return d<12?6.5:d<100?8:6;if(k==='sr')return d>60?10:d>30?7.5:d>15?3:1;if(k==='pt')return d<25?3:1.2;return 0}
function bestSlot(b,d){let bs=null,sc=-1;for(const sl of ['p1','p2','s']){const w=b.slots[sl];if(!w||ammoOf(b,sl)<=0)continue;let s=slotScore(w.k,d);if(w.mag<=0)s*=d<18?.25:.8;if(sl===b.cur)s*=1.15;if(s>sc){sc=s;bs=sl}}return bs}
function swapTo(b,sl){if(!sl||b.cur===sl)return;b.cur=sl;b.reloadT=0;b.swapT=.4;b.burst=0}
function otherLoaded(b){for(const sl of ['p1','p2','s'])if(sl!==b.cur&&b.slots[sl]&&b.slots[sl].mag>0)return sl;return null}
function healItem(b){for(const k of (b.hp<50?['med','kit','band']:['band','kit','med']))if(!canHeal(b,k))return k;return null}
// ---------- 보기 ----------
function botSee(b,D){const w=curW(b),range=(w&&w.k==='sr'?240:150)*D.sense,f=aimDir(b),fl=Math.hypot(f[0],f[2])||1,cand=[];
 for(const e of S.ents){if(e===b||!e.alive||e.st!=='ground')continue;const dx=e.x-b.x,dz=e.z-b.z,d=Math.hypot(dx,dz);if(d>range)continue;
  const dot=(dx*f[0]+dz*f[2])/(d*fl||1),known=b.alert===e||(b.mem&&b.mem.e===e&&S.time-b.mem.t<5)||(b.heard&&b.heard.e===e&&S.time-b.heard.t<4);
  // 앞쪽(약 210도)은 잘 보이고, 뒤쪽은 아주 가깝거나 이미 알고 있을 때만 · 웅크린 적은 멀리서 덜 보여요
  const vr=(e.crouch?.65:1)*(e.spd>5?1.15:1);if(!(known||(dot>-.3&&d<range*vr)||d<9))continue;
  const early=S.time-(b.landT||0)<55;if(early&&d>10&&b.alert!==e&&!hasGun(e))continue;const eng=b.alert===e||b.tgt===e?1e9:w&&w.k==='sr'?(e.bot?110:160):early?(e.bot?22:32):e.bot?48:85;if(d>eng){if(dot>-.3&&(!b.lookAt||S.time-b.lookAt.t>2))b.lookAt={x:e.x,z:e.z,t:S.time};continue}
  cand.push({e,d,s:d-(b.alert===e?40:0)-(b.tgt===e?25:0)-(e.hp<40?15:0)})}
 cand.sort((a,c)=>a.s-c.s);for(let i=0;i<Math.min(4,cand.length);i++)if(los(b,cand[i].e))return cand[i];return null}
// ---------- 엄폐할 곳: 적 눈에서 가슴 높이가 가려지는 가까운 자리 ----------
function findCover(b,e){const o=[e.x,eyeY(e),e.z],de0=Math.hypot(b.x-e.x,b.z-e.z);let best=null,bc=1e9;const z=S.zone;
 for(const r of [3,5.5,8.5,12])for(let i=0;i<10;i++){const a=i*.628+r*.7,x=b.x+Math.cos(a)*r,zz=b.z+Math.sin(a)*r;if(Math.abs(x)>HALF-8||Math.abs(zz)>HALF-8)continue;const g=hAt(x,zz);if(g<WATER-.6)continue;
  const de=Math.hypot(x-e.x,zz-e.z);if(de<7)continue;let c=r+(de<de0-2?8:0)+(Math.hypot(x-z.cx,zz-z.cz)>z.r*.95?30:0);if(c>=bc)continue;
  const gy=groundAt(x,zz,g+2),tp=[x,gy+1.4,zz],dv=V3.sub(tp,o),L=V3.len(dv),h=ray(o,V3.mul(dv,1/L),L,null,true);
  // 가는 길이 벽으로 막혔으면 빼요
  if(h.t<L-1.2){const p0=[b.x,b.y+.8,b.z],dv2=V3.sub([x,gy+.8,zz],p0),L2=V3.len(dv2),h2=ray(p0,V3.mul(dv2,1/L2),L2,b,true);if(h2.t<L2-.5)c+=6;if(c<bc){best={x,z:zz};bc=c}}}
 return best}
function fleePoint(b,e){const c=findCover(b,e);if(c)return c;const dx=b.x-e.x,dz=b.z-e.z,L=Math.hypot(dx,dz)||1;return{x:clampN(b.x+dx/L*25,-226,226),z:clampN(b.z+dz/L*25,-226,226)}}
// 수류탄: 떨어질 곳을 계산해서 던져요 (굴러가니 조금 앞에)
function throwAt(b,tx,ty,tz){if(b.nades<=0||b.healT>0||b.fireT>0)return false;const dx=tx-b.x,dz=tz-b.z,Dd=Math.hypot(dx,dz)*.86,h=ty+.3-eyeY(b);let best=null,be=1.4;
 for(let p=-.25;p<=1.1;p+=.04){const vh=Math.cos(p)*14,vy=Math.sin(p)*14+3.5,t=Dd/vh;if(t>3)continue;const y=vy*t-.5*GRAV*t*t,er=Math.abs(y-h);if(er<be){be=er;best=p}}
 if(best==null)return false;const yaw=Math.atan2(-dx,-dz),o=[b.x,eyeY(b),b.z],dir=[-Math.sin(yaw)*Math.cos(best),Math.sin(best),-Math.cos(yaw)*Math.cos(best)];if(ray(o,dir,4,b,true).k)return false;
 const cur=b.cur,py=b.yaw,pp=b.pitch;b.yaw=yaw;b.pitch=best;b.cur='g';const ok=fire(b);b.cur=b.nades>0||cur!=='g'?cur:(b.slots.p1?'p1':'m');if(!ok){b.yaw=py;b.pitch=pp}return ok}
// ---------- 자기장: 달려서 몇 초 걸리는지 보고 미리 들어가요 ----------
function botZone(b){const z=S.zone;if(!z)return;const Z=ZONES[clampN(z.i,0,ZONES.length-1)],dC=Math.hypot(b.x-z.cx,b.z-z.cz),dN=Math.hypot(b.x-z.nx,b.z-z.nz);
 const need=Math.max(0,dN-z.nr*.72)/5.6,left=z.st==='wait'?z.t+Z.shr*.55:z.st==='shrink'?z.t*.55:0;
 b.urgent=dC>z.r*.94||(z.st!=='done'&&need>0&&need>left-14);b.zoneSoon=need>0&&(need>left-28||z.i>=2)}
function zoneGoal(b){const z=S.zone,dx=b.x-z.nx,dz=b.z-z.nz,d=Math.hypot(dx,dz)||1,r=Math.min(d,z.nr*rnd(.25,.6));return{x:clampN(z.nx+dx/d*r+rnd(-4,4),-224,224),z:clampN(z.nz+dz/d*r+rnd(-4,4),-224,224)}}
// 지킬 자리: 다음 원 안에서 옆에 나무·바위·벽이 있는 곳
function holdSpot(b){const z=S.zone;let best=null,bs=-1;for(let i=0;i<14;i++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*z.nr*.6,x=clampN(z.nx+Math.cos(a)*r,-222,222),zz=clampN(z.nz+Math.sin(a)*r,-222,222);if(hAt(x,zz)<WATER-.5)continue;
  const n=gNear(x-2.5,zz-2.5,x+2.5,zz+2.5).length,s=Math.min(n,3)*10-Math.hypot(x-b.x,zz-b.z)*.15;if(s>bs){bs=s;best={x,z:zz}}}return best}
// ---------- 생각 (0.2~0.3초마다) ----------
function botThink(b,D){const z=S.zone;botZone(b);const gun=hasGun(b),seen=botSee(b,D);b.nadeT-=.25;
 if(b.alert&&(!b.alert.alive||S.time-(b.hitAt||0)>6))b.alert=null;
 if(seen){const e=seen.e,d=seen.d;if(b.tgt!==e){b.tgt=e;b.seeT=b.alert===e?D.react*.4:0;b.ao=[rnd(-1,1)*(D.err*4+.03),rnd(-.6,.6)*(D.err*3+.02)];b.head=Math.random()<D.hs;b.prevWant=null}
  b.vis=true;b.mem={e,x:e.x,y:e.y,z:e.z,t:S.time};b.inv=null;b.hold=null;
  if(!gun){// 총이 없으면: 아주 가까우면 프라이팬, 총 든 적이면 숨어요, 아니면 하던 일
   if(d<6&&b.slots.m&&!b.urgent&&Math.abs(e.y-b.y)<1.5&&S.time>(b.noMelee||0)){if(b.mode!=='melee')b.meleeT=0;b.cur='m';b.mode='melee';return}
   if(hasGun(e)&&d<45){if(b.mode!=='flee'){b.mode='flee';setGoal(b,fleePoint(b,e));b.lootT=null}return}
   b.vis=false;b.tgt=null}
  else if(b.urgent&&d>40){b.vis=false;b.tgt=null}
  else{if(b.healT>0&&d<14){b.healT=0;b.healK=null}const sl=bestSlot(b,d);if(sl&&sl!==b.cur&&b.swapT<=0&&b.reloadT<=0)swapTo(b,sl);
   if(b.mode==='cover'&&b.coverT>0&&d>9)return;
   const w=curW(b),wd=w&&WEAP[w.k],low=b.hp<45&&healItem(b),empty=wd&&wd.ammo&&w.mag<=0&&!otherLoaded(b);
   if((low||(empty&&d>10))&&Math.random()<D.cover){const c=findCover(b,e);if(c){b.mode='cover';b.coverTry=0;b.coverP=c;b.goal=c;b.path=[];b.dest=c;b.coverT=low?12:5;b.lootT=null;return}}
   if(b.nades>0&&b.nadeT<=0&&d>10&&d<30&&(e.crouch||e.spd<1)&&Math.random()<D.nade*.12){if(throwAt(b,e.x,e.y,e.z)){b.nadeT=rnd(8,14);return}}
   b.mode='fight';return}}
 b.vis=false;
 if(b.mode==='cover'&&b.coverT>0&&!b.urgent)return;
 if(b.mode==='melee'||b.mode==='fight')b.mode='loot';
 // 안 보이는 적한테 맞았어요 → 그쪽을 보고 숨어요
 if(b.alert&&S.time-(b.hitAt||0)<1.2&&b.mode!=='cover'&&!b.urgent){const e=b.alert;b.lookAt={x:e.x,z:e.z,t:S.time};if(Math.random()<D.cover){const c=findCover(b,e);if(c){b.mode='cover';b.coverP=c;b.goal=c;b.path=[];b.dest=c;b.coverT=4;b.lootT=null;b.mem={e,x:e.x,y:e.y,z:e.z,t:S.time-1};return}}}
 // 방금 본 적: 숨었으면 수류탄, 건강하면 쫓아가요
 const m=b.mem;if(m&&m.e.alive&&gun&&!b.urgent){const age=S.time-m.t,dm=Math.hypot(m.x-b.x,m.z-b.z);
  if(age<7){if(b.nades>0&&b.nadeT<=0&&age>.7&&dm>9&&dm<32&&Math.random()<D.nade){if(throwAt(b,m.x,m.y,m.z)){b.nadeT=rnd(7,12);return}}
   if(b.hp>55&&(b.aggr<D.aggr+.3||age<3)){b.mode='chase';if(!b.goal||b.path.length===0||Math.hypot(b.path[b.path.length-1].x-m.x,b.path[b.path.length-1].z-m.z)>3)setGoal(b,{x:m.x,z:m.z});b.lookAt={x:m.x,z:m.z,t:S.time};b.lootT=null;if(dm<3)b.mem=null;return}
   b.lookAt={x:m.x,z:m.z,t:S.time}}}
 if(b.mode==='chase')b.mode='loot';
 // 회복 (안전할 때)
 const safe=!m||S.time-m.t>3;
 if(b.healT<=0&&safe&&b.reloadT<=0&&!b.urgent){const k=b.hp<75||(b.hp<100&&b.heals.med>0&&b.hp<55)?healItem(b):null;if(k){startHeal(b,k);return}if(b.boost<50&&b.heals.drink>0&&b.hp<100){startHeal(b,'drink');return}}
 // 쓸 총알 채우기
 {const w=curW(b),wd=w&&WEAP[w.k];if(safe&&wd&&wd.ammo&&w.mag<wd.mag*.6&&b.reloadT<=0&&b.healT<=0&&b.ammo[wd.ammo]>0)startReload(b)}
 // 자기장
 if(b.urgent||((b.zoneSoon||b.mode==='zone')&&Math.hypot(b.x-z.nx,b.z-z.nz)>z.nr*.75)){if(!b.zoneGoal||!b.goal||Math.hypot(b.zoneGoal.x-z.nx,b.zoneGoal.z-z.nz)>z.nr){const zg=zoneGoal(b);b.zoneGoal={...zg};setGoal(b,zg);b.lootT=null}b.mode='zone';return}
 b.zoneGoal=null;if(b.mode==='zone')b.mode='loot';
 // 총소리가 나면: 싸우러 가거나 그쪽을 봐요
 if(b.heard&&S.time-b.heard.t<5){const h=b.heard,dh=Math.hypot(h.x-b.x,h.z-b.z);b.lookAt={x:h.x,z:h.z,t:S.time};if(gun&&b.hp>65&&dh>30&&dh<160&&!b.inv&&b.aggr<D.aggr*.6&&S.time-(b.landT||0)>70&&curW(b))b.inv={x:h.x,z:h.z,t:S.time}}
 if(b.inv&&S.time-b.inv.t<25&&gun){const dx=b.inv.x-b.x,dz=b.inv.z-b.z,d=Math.hypot(dx,dz);if(d>28){b.mode='inv';setGoal(b,{x:b.x+dx/d*Math.min(d-24,30),z:b.z+dz/d*Math.min(d-24,30)});return}b.inv=null}
 if(b.mode==='inv')b.mode='loot';
 // 물건 줍기
 if(!b.lootT||!S.items.includes(b.lootT)){b.lootT=null;const it=botWant(b,z,gun);if(it){b.lootT=it;setGoal(b,{x:it.x,z:it.z});b.mode='loot';b.hold=null;return}}
 else return;
 // 할 일이 없으면 엄폐물 옆에 자리를 잡고 지켜요
 if(!b.hold||Math.hypot(b.hold.x-z.nx,b.hold.z-z.nz)>z.nr*.85){b.hold=holdSpot(b);if(b.hold)setGoal(b,{...b.hold})}
 b.mode='hold'}
function botWant(b,z,gun){const cw=curW(b),needGun=!gun,ammoLow=gun&&ammoOf(b,gun)<40;let bi=null,bs=-1;const far=needGun?150:ammoLow?90:65;
 const prim=['p1','p2'].map(s=>b.slots[s]),worst=Math.min(...prim.map(w=>w?BT_TIER[w.k]||0:-1));
 for(const it of S.items){if(b.lootSeen.has(it.id))continue;const d=Math.hypot(it.x-b.x,it.z-b.z);if(d>far||Math.abs(it.y-b.y)>12)continue;if((z.i>0||b.zoneSoon)&&Math.hypot(it.x-z.nx,it.z-z.nz)>z.nr*1.05)continue;if(Math.hypot(it.x-z.cx,it.z-z.cz)>z.r*.9)continue;const k=it.k;let v=0;
  if(WEAP[k]&&WEAP[k].slot==='p'){const t=BT_TIER[k]||0,same=prim.some(w=>w&&w.k===k);if(worst<0)v=needGun?30:same?2:12+t;else if(t>worst&&!same)v=4+(t-worst)*3;if(v&&!b.ammo[WEAP[k].ammo]&&!(it.mag>0))v*=.6}
  else if(WEAP[k]&&WEAP[k].slot==='s')v=!b.slots.s?(needGun?20:3):0;else if(k==='pan')v=!b.slots.m?2:0;else if(k==='nade')v=b.nades<3?4:0;
  else if(k[0]==='a'&&AMMO[k.slice(1)]){const a=k.slice(1),uses=['p1','p2','s'].some(s=>b.slots[s]&&WEAP[b.slots[s].k].ammo===a);v=uses&&b.ammo[a]<((a==='12'||a==='762')?30:120)?(b.ammo[a]<30?9:4):0}
  else if(HEAL[k])v=b.heals[k]<(k==='band'?6:k==='drink'?3:2)?(k==='med'||k==='kit'?6:3):0;else if(ARMOR[k]){const c=ARMOR[k].part==='h'?b.helm:b.vest;v=!c?9:ARMOR[c.k].red<ARMOR[k].red?6:0}
  if(v<=0)continue;const s=v/(1+d/14);if(s>bs){bs=s;bi=it}}
 return bi}
function botTake(b,it){if(WEAP[it.k]&&WEAP[it.k].slot==='p'&&b.slots.p1&&b.slots.p2){const t1=BT_TIER[b.slots.p1.k]||0,t2=BT_TIER[b.slots.p2.k]||0;b.cur=t1<=t2?'p1':'p2'}
 if(pickup(b,it,true)){const sl=bestSlot(b,30)||hasGun(b);if(sl)b.cur=sl;const w=curW(b);if(w&&WEAP[w.k]&&WEAP[w.k].ammo&&w.mag<WEAP[w.k].mag)startReload(b)}else b.lootSeen.add(it.id)}
// ---------- 조준 · 사격 ----------
function botAim(b,t,D,dt){const dx=t.x-b.x,dz=t.z-b.z,d=Math.hypot(dx,dz)||.01,ty=t.y+(b.head?(t.crouch?1.17:1.64):(t.crouch?.85:1.15))-eyeY(b);
 const want=Math.atan2(-dx,-dz),wp=Math.atan2(ty,d);{const tp=b.tp&&b.tp[2]===t?b.tp:[t.x,t.z,t],pw=Math.atan2(-(tp[0]-b.x),-(tp[1]-b.z));if(Math.hypot(t.x-tp[0],t.z-tp[1])<3)b.ao[0]-=wrapA(want-pw)*D.track;b.tp=[t.x,t.z,t]}
 // 조준은 처음엔 빗나가다가 계속 보고 있으면 맞아가요
 const k=Math.exp(-dt*D.settle);b.ao[0]*=k;b.ao[1]*=k;if(b.hurtT>0){b.ao[0]+=rnd(-1,1)*D.err*.6;b.ao[1]+=rnd(-1,1)*D.err*.4}
 const dy=wrapA(want+b.ao[0]-b.yaw),dp=wp+b.ao[1]-b.pitch,mt=D.turn*dt;b.yaw+=clampN(dy*Math.min(1,dt*14),-mt,mt);b.pitch+=clampN(dp*Math.min(1,dt*14),-mt,mt);
 return{d,err:Math.abs(wrapA(want+b.ao[0]-b.yaw))+Math.abs(wp+b.ao[1]-b.pitch)*.5,tru:Math.abs(wrapA(want-b.yaw))+Math.abs(wp-b.pitch)*.5}}
function botFire(b,t,D,dt,a){const w=curW(b);if(!w||b.swapT>0||b.healT>0||b.seeT<D.react)return;const wd=WEAP[w.k];if(!wd)return;const d=a.d;
 if(wd.melee){if(d<2.3&&a.err<.4&&b.fireT<=0)fire(b);return}
 if(w.mag<=0){const o=d<15&&otherLoaded(b);if(o)swapTo(b,o);else if(b.reloadT<=0)startReload(b);return}
 if(d>wd.range*2.2+20)return;const sr=w.k==='sr',tol=sr?Math.max(.006,.2/d):Math.max(.02,.4/d);if(a.err>tol)return;
 // 단발총은 조준이 거의 맞을 때까지 기다려요 (오래 보면 조금 서둘러요)
 if(!wd.auto&&a.tru>tol*(sr?1.4:2.5)+(b.seeT>2.5?.02:0))return;
 const er=D.err*(t.bot?1.9:1)*(1+d/150)*(b.spd>2?1.35:1)*(b.ads?1:1.25)*(sr&&b.spd<1?.22:1),ad=aimDir(b),dir=V3.norm([ad[0]+rnd(-1,1)*er,ad[1]+rnd(-.7,.7)*er,ad[2]+rnd(-1,1)*er]);
 // 봇끼리 싸울 땐 조금 느긋하게 쏴요 (사람이 끼어들 틈이 생기게)
 const bb=t.bot?1:0;
 if(wd.auto){if(b.rest>0)return;if(fire(b,dir)){b.burst++;if((d>24||bb)&&b.burst>=(bb?3:d>60?3:5)){b.burst=0;b.rest=rnd(.18,.4)*(d>60?1.4:1)+(bb?rnd(.35,.7):0)}}}
 else if(b.tapT<=0&&b.fireT<=0){if(fire(b,dir))b.tapT=D.tap*(w.k==='sr'?2.2:w.k==='sg'?.5:1)+rnd(0,.12)+(bb?rnd(.5,.9):0)}}
// ---------- 한 프레임 ----------
function botStep(b,dt){const D=DIFF[S.diff]||DIFF.normal;if(b.goal){b.goal.x=clampN(b.goal.x,-226,226);b.goal.z=clampN(b.goal.z,-226,226)}
 if(b.st==='plane'){if(S.plane.t>=b.jumpT){jumpOut(b);botPickLanding(b)}return}
 if(b.st==='fall'||b.st==='chute'){const L=b.land||{x:b.x,z:b.z},dx=L.x-b.x,dz=L.z-b.z,d=Math.hypot(dx,dz);moveEnt(b,dt,d>3?dx/d:0,d>3?dz/d:0,false,false);if(d>1)b.yaw=Math.atan2(-dx,-dz);return}
 if(!b.alive)return;if(b.landT==null)b.landT=S.time;
 reloadStep(b,dt);healStep(b,dt);b.fireT=Math.max(0,b.fireT-dt);b.recoil=Math.max(0,b.recoil-dt*6);b.swapT-=dt;b.tapT-=dt;b.rest-=dt;b.coverT-=dt;b.hurtT=Math.max(0,b.hurtT-dt);
 b.think-=dt;if(b.think<=0){b.think=rnd(.18,.3);botThink(b,D)}
 let mx=0,mz=0,run=false,jump=false;const t=b.tgt;b.ads=false;
 if(t&&t.alive&&b.vis){b.seeT+=dt;const a=botAim(b,t,D,dt),d=a.d,w=curW(b),k=w?w.k:'pan';b.ads=d>14&&k!=='sg'&&k!=='pan';botFire(b,t,D,dt,a);
  const fx=(t.x-b.x)/d,fz=(t.z-b.z)/d;
  if(b.mode==='melee'){mx=fx;mz=fz;run=true;b.meleeT=(b.meleeT||0)+dt;if(b.meleeT>5){b.noMelee=S.time+12;b.mode='loot';b.tgt=null;b.vis=false}}
  else if(b.mode==='flee'||b.mode==='cover'){b.ads=false;const g=b.goal||b.coverP;if(g){const gx=g.x-b.x,gz=g.z-b.z,gd=Math.hypot(gx,gz);if(gd>1.5){mx=gx/gd;mz=gz/gd;run=true}else if(b.mode==='cover')coverAct(b)}}
  else{const pref={sg:6,smg:14,ar:28,sr:80,pt:12}[k]||20;let fwd=d>pref*1.4?1:d<pref*.55?-.7:0;if(t.reloadT>0||t.healT>0||(t.hp<35&&b.hp>55))fwd=Math.max(fwd,d>4?.9:0);
   b.strafeT-=dt;if(b.strafeT<=0){b.strafeT=rnd(.3,1.1);if(Math.random()<.75)b.strafe=-b.strafe;if(d<22&&Math.random()<.18)jump=true}
   const still=(k==='sr'&&d>30)||(k==='ar'&&d>55);b.crouch=still&&fwd<=0&&b.reloadT<=0;const sa=still?.12:.9;
   mx=fx*fwd-fz*b.strafe*sa;mz=fz*fwd+fx*b.strafe*sa;if(b.crouch){mx*=.4;mz*=.4}}
  if(b.urgent){const z=S.zone,zx=z.nx-b.x,zz=z.nz-b.z,zl=Math.hypot(zx,zz)||1;mx=mx*.35+zx/zl;mz=mz*.35+zz/zl;run=true;b.crouch=false}}
 else{b.seeT=Math.max(0,b.seeT-dt*2);b.crouch=false;if(b.mode==='cover'&&b.coverP&&(Math.hypot(b.coverP.x-b.x,b.coverP.z-b.z)<=1.6||(b.mem&&S.time-b.mem.t>.4))){coverAct(b);if(b.mem)faceTo(b,b.mem.x,b.mem.z,dt)}
  else if(b.goal){const g=b.goal,dx=g.x-b.x,dz=g.z-b.z,d=Math.hypot(dx,dz);
   if(d>.6){mx=dx/d;mz=dz/d;const careful=(b.mode==='chase'&&d<18)||b.mode==='inv';run=d>6&&!careful;
    if(careful&&b.lookAt)faceTo(b,b.lookAt.x,b.lookAt.z,dt);else faceTo(b,b.x+dx,b.z+dz,dt);b.pitch*=.9}
   else{b.goal=b.path.shift()||null;if(!b.goal&&b.lootT){const it=b.lootT;b.lootT=null;if(S.items.includes(it)&&Math.hypot(it.x-b.x,it.z-b.z)<2.6)botTake(b,it)}else if(!b.goal&&b.mode==='chase')b.mem=null}}
  else{// 서서 지켜요: 소리 난 쪽이나 여기저기를 둘러봐요
   b.scanT-=dt;if(b.lookAt&&S.time-b.lookAt.t<4)faceTo(b,b.lookAt.x,b.lookAt.z,dt);else{if(b.scanT<=0){b.scanT=rnd(1.5,3.5);b.scanY=b.yaw+rnd(-2.2,2.2)}if(b.scanY!=null)b.yaw+=clampN(wrapA(b.scanY-b.yaw),-2*dt,2*dt)}b.pitch*=.9;b.crouch=b.mode==='hold'&&S.zone.i>=2}}
 // 막혔으면 옆으로 돌아가요
 if(b.detour>0){b.detour-=dt;const c=Math.cos(b.detAng),s=Math.sin(b.detAng);const nx=mx*c-mz*s,nz=mx*s+mz*c;mx=nx;mz=nz}
 b.stuck+=dt;if(b.stuck>.9){const mvd=Math.hypot(b.x-b.lastP[0],b.z-b.lastP[1]);if((mx||mz)&&mvd<.45){b.stuckN=(b.stuckN||0)+1;b.detour=rnd(.7,1.4)*(b.stuckN>2?2:1);b.detAng=(Math.random()<.5?1:-1)*rnd(1.2,2);if(b.stuckN>4){setGoal(b,{x:b.x+rnd(-15,15),z:b.z+rnd(-15,15)});b.lootT=null;b.coverP=null;if(b.mode==='cover')b.coverT=0;b.stuckN=0}if(Math.random()<.3)jump=true}b.stuck=0;if(mvd>2)b.stuckN=0;b.lastP=[b.x,b.z]}
 // 3초 동안 목표에 가까워지지 않으면 옆으로 크게 돌아가요 (벽·바위에 비비는 것 막기)
 b.progT=(b.progT||0)+dt;if(b.progT>2.5){b.progT=0;const g=b.goal;if(g&&!b.vis&&b.mode!=='cover'){const gd=Math.hypot(g.x-b.x,g.z-b.z);
  if(b.progG===g&&gd>3&&b.progD-gd<1.5){b.progN=(b.progN||0)+1;const sb=siteAt(b.x,b.z);if(sb&&b.progN<3&&W.doors.some(d=>d.s===sb)){const fin=b.path.length?b.path[b.path.length-1]:(b.dest||g);setGoal(b,fin);if(b.goal!==fin){b.progG=b.goal;b.progD=1e9;return moveEnt(b,dt,mx,mz,run,false)}}const ux=(g.x-b.x)/gd,uz=(g.z-b.z)/gd,sd=(b.progN%2?1:-1)*(Math.random()<.5?1:-1),r=rnd(10,18)*(b.progN>2?1.6:1),bk=b.progN>2?-6:2;
   const wp={x:clampN(b.x-uz*sd*r+ux*bk,-224,224),z:clampN(b.z+ux*sd*r+uz*bk,-224,224)};if(b.progN>4){b.lootT=null;b.path=[];b.progN=0;b.goal=wp}else{b.path.unshift(g);b.goal=wp}jump=true}
  else if(b.progG!==g||b.progD-gd>=1.5)b.progN=0;b.progG=b.goal;b.progD=b.goal?Math.hypot(b.goal.x-b.x,b.goal.z-b.z):0}}
 if(b.healT>0){mx*=.4;mz*=.4;run=false}moveEnt(b,dt,mx,mz,run,jump&&b.ground)}
function faceTo(b,x,z,dt){const want=Math.atan2(-(x-b.x),-(z-b.z));b.yaw+=clampN(wrapA(want-b.yaw),-5*dt,5*dt)}
// 엄폐한 자리에서: 회복 → 장전 → 다 되면 다시 싸우러
function coverAct(b){if(b.healT>0||b.reloadT>0)return;if(b.vis&&b.tgt&&(b.coverTry||0)<2){b.coverTry=(b.coverTry||0)+1;const c=findCover(b,b.tgt);if(c&&Math.hypot(c.x-b.x,c.z-b.z)>1.5){b.coverP=c;b.goal=c;b.dest=c;return}}const k=b.hp<80?healItem(b):null;if(k){startHeal(b,k);return}const w=curW(b),wd=w&&WEAP[w.k];if(wd&&wd.ammo&&w.mag<wd.mag&&b.ammo[wd.ammo]>0){startReload(b);return}
 for(const sl of ['p1','p2','s']){const v=b.slots[sl];if(v&&WEAP[v.k].ammo&&v.mag<WEAP[v.k].mag*.5&&b.ammo[WEAP[v.k].ammo]>0){swapTo(b,sl);return}}b.coverT=Math.min(b.coverT,.2)}
// 건물 안팎을 오갈 땐 문을 지나서 가요
function siteAt(x,z){for(const s of W.sites){const q=s.bb;if(q&&x>q.x0+.15&&x<q.x1-.15&&z>q.z0+.15&&z<q.z1-.15)return s}return null}
// 선분이 건물 상자를 지나가는지 (2D)
function segHit(ax,az,bx,bz,q,m){let t0=0,t1=1;const dx=bx-ax,dz=bz-az;for(const [o,d,lo,hi] of [[ax,dx,q.x0-m,q.x1+m],[az,dz,q.z0-m,q.z1+m]]){if(Math.abs(d)<1e-9){if(o<=lo||o>=hi)return false;continue}let ta=(lo-o)/d,tb=(hi-o)/d;if(ta>tb){const t=ta;ta=tb;tb=t}t0=Math.max(t0,ta);t1=Math.min(t1,tb);if(t0>=t1)return false}return true}
// 건물을 돌아가는 모서리 (1~2개)
function around(p,g,q){const m=1.6,C=[[q.x0-m,q.z0-m],[q.x1+m,q.z0-m],[q.x1+m,q.z1+m],[q.x0-m,q.z1+m]].map(([x,z])=>({x,z}));const ok=(a,c)=>!segHit(a.x,a.z,c.x,c.z,q,.7);let best=null,bd=1e9;
 for(const c of C)if(ok(p,c)&&ok(c,g)){const d=Math.hypot(c.x-p.x,c.z-p.z)+Math.hypot(g.x-c.x,g.z-c.z);if(d<bd){bd=d;best=[c]}}
 if(!best)for(let k=0;k<4;k++)for(const s of [1,3]){const c1=C[k],c2=C[(k+s)%4];if(ok(p,c1)&&ok(c2,g)){const d=Math.hypot(c1.x-p.x,c1.z-p.z)+Math.hypot(c2.x-c1.x,c2.z-c1.z)+Math.hypot(g.x-c2.x,g.z-c2.z);if(d<bd){bd=d;best=[c1,c2]}}}
 return best||[]}
function routeTo(p,g,skip,out){let cur=p;for(let n=0;n<3;n++){let hit=null,hd=1e9;for(const s of W.sites){if(s===skip||!s.bb)continue;if(Math.hypot(s.x-cur.x,s.z-cur.z)>Math.hypot(g.x-cur.x,g.z-cur.z)+s.rad+4)continue;if(segHit(cur.x,cur.z,g.x,g.z,s.bb,.7)){const d=Math.hypot(s.x-cur.x,s.z-cur.z);if(d<hd){hd=d;hit=s}}}
  if(!hit)break;const cs=around(cur,g,hit.bb);if(!cs.length)break;out.push(...cs);cur=cs[cs.length-1]}out.push(g);return out}
function viaDoors(b,g){const sb=siteAt(b.x,b.z),sg=siteAt(g.x,g.z),out=[];let cur={x:b.x,z:b.z};
 if(sb&&sb!==sg){const d=W.doors.find(d=>d.s===sb);if(d){out.push({x:d.in.x,z:d.in.z},{x:d.out.x,z:d.out.z});cur=d.out}}
 if(sg&&sg!==sb){const d=W.doors.find(d=>d.s===sg);if(d){routeTo(cur,{x:d.out.x,z:d.out.z},sg,out);out.push({x:d.in.x,z:d.in.z},g);return out}}
 return routeTo(cur,g,sg,out)}
function setGoal(b,g){b.dest=g;b.path=viaDoors(b,g);b.goal=b.path.shift()}
function pathTo(b,it){return viaDoors(b,{x:it.x,z:it.z})}
