// =====================================================================
//  bgpr: 연습장 — 여러 무기를 골라 쓰고, 가만히 있는 표적 · 움직이는 표적을 맞혀 봐요
//        (봇·자기장·비행기 없음 · 총알과 수류탄은 무한 · 나는 다치지 않아요)
// =====================================================================
const PR_SEED=4242;
// d: 거리(m) · s: 옆 위치 · mv: 움직이는 빠르기(m/s) · amp: 움직이는 폭 · cr: 앉아 있음 · ar: 방어구 입음
const PR_T=[{d:10,s:-2.5,l:'10m'},{d:25,s:-7,l:'25m'},{d:25,s:7,cr:1,l:'25m 앉음'},{d:50,s:-9,ar:1,l:'50m 방어구'},{d:100,s:7,l:'100m'},
 {d:18,s:0,mv:2.6,amp:7,l:'18m 걷기'},{d:40,s:0,mv:5.5,amp:11,l:'40m 달리기'},{d:70,s:0,mv:5.5,amp:13,l:'70m 달리기'}];
const PR_GUNS=['ar','smg','sg','sr','pt','pan','nade'];
// 평평하고 앞이 트인 곳을 찾아요 (씨앗이 같으면 늘 같은 곳)
function prLane(seed){const r=mkRng(seed||PR_SEED);let best=null,bs=-1e9;
 for(let i=0;i<5000;i++){const x=r()*380-190,z=r()*380-190,a=Math.floor(r()*8)*Math.PI/4,fx=-Math.sin(a),fz=-Math.cos(a),sx=Math.cos(a),sz=-Math.sin(a),h0=hAt(x,z);if(h0<WATER+1)continue;let ok=true,dev=0;
  for(let d=-8;d<=108&&ok;d+=4)for(let s=-15;s<=15&&ok;s+=5){const px=x+fx*d+sx*s,pz=z+fz*d+sz*s;if(Math.abs(px)>HALF-10||Math.abs(pz)>HALF-10){ok=false;break}const h=hAt(px,pz);if(h<WATER+.5||Math.abs(h-h0)>3)ok=false;dev+=Math.abs(h-h0)}
  if(!ok)continue;if(gNear(x-4,z-4,x+4,z+4).length)continue;
  // 표적마다 머리·가슴·발이 보이는지 세요
  const eye=[x,h0+1.6,z];let vis=0,tot=0;for(const t of PR_T)for(const s of t.mv?[-t.amp,-t.amp/2,0,t.amp/2,t.amp]:[t.s]){const px=x+fx*t.d+sx*s,pz=z+fz*t.d+sz*s;
    for(const hy of [.4,1.1,1.7]){tot++;const tp=[px,hAt(px,pz)+hy,pz],dv=V3.sub(tp,eye),L=V3.len(dv);if(ray(eye,V3.mul(dv,1/L),L,null,true).t>=L-.4)vis++}}
  const sc=vis/tot*100-dev*.02;if(sc>bs){bs=sc;best={x,z,a,fx,fz,sx,sz,h0,vis,tot}}if(vis===tot&&dev<60)break}
 return best||{x:0,z:0,a:0,fx:0,fz:-1,sx:1,sz:0,h0:hAt(0,0),vis:0,tot:1}}
function prSetup(){const L=prLane();S.practice=true;S.pr={shots:0,hits:0,hs:0,kills:0,dmg:0,hit:false,hh:false,lane:L};
 S.phase='play';S.plane.t=999;Object.assign(S.zone,{st:'done',r:9999,nr:9999,cx:L.x,cz:L.z,nx:L.x,nz:L.z,t:0});S.items.length=0;S.crates.length=0;S.n=1;
 const me=S.me;me.st='ground';me.x=L.x;me.z=L.z;me.y=groundAt(L.x,L.z,L.h0+2);me.yaw=L.a;me.pitch=0;me.vx=me.vy=me.vz=0;S.camYaw=L.a;
 me.slots={p1:{k:'ar',mag:WEAP.ar.mag},p2:{k:'sr',mag:WEAP.sr.mag},s:{k:'pt',mag:WEAP.pt.mag},m:{k:'pan',mag:0}};me.cur='p1';me.heals={band:5,kit:2,med:1,drink:2};prStock(me);
 S.targets=[];for(const t of PR_T){const e=newEnt({name:t.l,target:true,nid:'t'+S.targets.length,look:{skin:[.95,.8,.66],hair:[.22,.16,.1],top:t.ar?[.25,.45,.95]:[1,.42,.08],pants:[.92,.92,.88],pack:[.3,.3,.22]}});
  e.pt=t;e.st='ground';e.crouch=!!t.cr;e.ph=t.mv?Math.random()*6.28:0;prArmor(e);prPlace(e,0);S.ents.push(e);S.targets.push(e)}
 prBar()}
function prArmor(e){if(!e.pt.ar)return;e.helm={k:'helm2',d:ARMOR.helm2.dur};e.vest={k:'vest2',d:ARMOR.vest2.dur}}
// 총알 · 수류탄은 줄지 않아요
function prStock(me){for(const a in AMMO)me.ammo[a]=Math.max(me.ammo[a]||0,240);me.nades=5}
function prPlace(e,dt){const L=S.pr.lane,t=e.pt;let s=t.s;
 if(t.mv){e.ph+=dt*t.mv/t.amp;s=Math.sin(e.ph)*t.amp;const v=Math.cos(e.ph)*t.mv,dir=v>=0?1:-1;e.vx=L.sx*v;e.vz=L.sz*v;e.spd=Math.abs(v);e.walk+=Math.abs(v)*dt*1.6;e.yaw=Math.atan2(-L.sx*dir,-L.sz*dir)}
 else{e.spd=0;e.vx=e.vz=0;e.yaw=L.a+Math.PI}
 e.x=L.x+L.fx*t.d+L.sx*s;e.z=L.z+L.fz*t.d+L.sz*s;e.y=groundAt(e.x,e.z,hAt(e.x,e.z)+2);e.vy=0;e.ground=true}
function prStep(dt){const me=S.me;prStock(me);me.hp=100;
 for(const e of S.targets){e.hurtT=Math.max(0,(e.hurtT||0)-dt);if(e.alive){prPlace(e,dt);continue}e.deathT+=dt;if(e.deathT>2.2){e.alive=true;e.hp=100;e.deathT=0;prArmor(e);prPlace(e,0)}}}
// 표적이 쓰러지면 잠깐 누웠다가 다시 일어나요
function prDie(t,src){t.alive=false;t.hp=0;t.deathT=0;if(src&&src.me){S.pr.kills++;S.hitMark={t:0,head:false,kill:true};sfx('kill')}}
function prShot(){S.pr.shots++;S.pr.hit=false;S.pr.hh=false}
function prHit(real,part,wk){const p=S.pr;p.dmg+=real;if(wk==='pan'||wk==='nade')return;if(!p.hit&&p.shots>0){p.hit=true;p.hits++}if(part==='head'&&!p.hh&&p.shots>0){p.hh=true;p.hs++}}
function prReset(){Object.assign(S.pr,{shots:0,hits:0,hs:0,kills:0,dmg:0,hit:false,hh:false});for(const e of S.targets){e.alive=true;e.hp=100;e.deathT=0;prArmor(e);prPlace(e,0)}toast('기록을 지우고 표적을 다시 세웠어요')}
// 무기 고르기 줄
function prBar(){const el=$('bgPr');if(!el)return;el.innerHTML=PR_GUNS.map(k=>`<button class="nb glass" data-pg="${k}">${k==='nade'?'수류탄':WEAP[k].n}</button>`).join('')+'<button class="nb glass" data-pg="reset">기록 지우기</button>';
 el.querySelectorAll('[data-pg]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();prGive(b.dataset.pg)})}
function prGive(k){const me=S&&S.me;if(!me||!S.practice)return;if(k==='reset'){prReset();return}me.reloadT=0;me.healT=0;
 if(k==='nade'){me.nades=5;me.cur='g'}else if(k==='pan'){me.slots.m={k:'pan',mag:0};me.cur='m'}else if(k==='pt'){me.slots.s={k:'pt',mag:WEAP.pt.mag};me.cur='s'}
 else{const sl=me.cur==='p2'?'p2':'p1',o=sl==='p1'?'p2':'p1';if(me.slots[o]&&me.slots[o].k===k){me.cur=o}else{me.slots[sl]={k,mag:WEAP[k].mag};me.cur=sl}}
 me.ads=false;sfx('pick');toast((k==='nade'?'수류탄':WEAP[k].n)+' 들었어요')}
// 표적 위 이름표 · 체력 줄, 오른쪽 위 기록
function prHud(x,VWp,y0){const p=S.pr,acc=p.shots?Math.round(p.hits/p.shots*100):0;x.textAlign='right';
 const lines=[`연습장`,`쏜 수 ${p.shots}  ·  맞힘 ${p.hits} (${acc}%)`,`머리 ${p.hs}  ·  쓰러뜨림 ${p.kills}`,`준 피해 ${Math.round(p.dmg)}`];
 lines.forEach((t,i)=>{x.fillStyle='rgba(0,0,0,.4)';const w=x.measureText(t).width;x.fillRect(VWp-18-w,y0+i*17-8,w+12,16);x.fillStyle=i?'#fff':'#ffd23f';x.font=i?'600 12px Galmuri11,system-ui':'800 13px Galmuri11,system-ui';x.fillText(t,VWp-12,y0+i*17)});
 if(!VP)return;x.textAlign='center';
 for(const e of S.targets){const p3=[e.x,e.y+(e.alive?(e.crouch?1.45:1.98):.6),e.z],q=M4.tp(VP,p3),w=VP[3]*p3[0]+VP[7]*p3[1]+VP[11]*p3[2]+VP[15];if(w<=.1)continue;const sx=(q[0]/w*.5+.5)*VW,sy=(1-(q[1]/w*.5+.5))*VH;if(sx<-60||sx>VW+60)continue;
  x.font='700 11px Galmuri11,system-ui';const t=e.alive?e.name:'다시 일어나는 중…',tw=x.measureText(t).width;x.fillStyle='rgba(0,0,0,.45)';x.fillRect(sx-tw/2-4,sy-9,tw+8,15);x.fillStyle=e.alive?'#fff':'#bbb';x.fillText(t,sx,sy-1);
  if(e.alive){const bw=34;x.fillStyle='rgba(0,0,0,.5)';x.fillRect(sx-bw/2-1,sy+8,bw+2,5);x.fillStyle=e.hp>50?'#7dff8a':e.hp>25?'#ffb340':'#ff4a3a';x.fillRect(sx-bw/2,sy+9,bw*Math.max(0,e.hp)/100,3)}}}
