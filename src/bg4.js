
// =====================================================================
//  bg4: 게임 규칙 — 이동·충돌 · 사격·피격 · 줍기 · 회복 · 수류탄 · 자기장 · 비행기 · 봇 AI
// =====================================================================
const EYE=1.58,EYE_C=1.08,PR_R=.34,GRAV=18;
const ZONES=[{wait:75,shr:45,r:165,dmg:1},{wait:50,shr:38,r:95,dmg:2},{wait:40,shr:32,r:50,dmg:4},{wait:30,shr:26,r:22,dmg:7},{wait:22,shr:22,r:0,dmg:11}];
const BOT_NAMES=['초코모찌','말랑이','쑥떡','콩고물','인절미','찹쌀이','꿀떡','바람떡','송편','경단','호떡','붕어빵','곶감','약과','유과','강정','수수','팥떡','꽃떡','개떡','시루','증편','단자','화전','부꾸미','주악','빙떡','오메기'];
let entId=1;let GR=Math.random;const mkRng=seed=>{let a=seed>>>0||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
function newEnt(o){return Object.assign({id:entId++,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,hp:100,boost:0,alive:true,st:'plane',slots:{p1:null,p2:null,s:null,m:null},cur:'p1',nades:0,
 ammo:{556:0,9:0,12:0,762:0},heals:{band:0,kit:0,med:0,drink:0},helm:null,vest:null,crouch:false,ads:false,reloadT:0,healT:0,healK:null,fireT:0,swingT:0,kills:0,dmg:0,walk:0,deathT:0,ground:false,hurtT:0,recoil:0,place:0,look:newLook(Math.random)},o)}
const curW=e=>e.cur==='g'?(e.nades>0?{k:'nade',mag:1}:null):e.slots[e.cur];
const eyeY=e=>e.y+(e.crouch?EYE_C:EYE);
function aimDir(e){const cp=Math.cos(e.pitch);return[-Math.sin(e.yaw)*cp,Math.sin(e.pitch),-Math.cos(e.yaw)*cp]}
// ---------- 땅 · 충돌 ----------
function groundAt(x,z,y){let g=hAt(x,z);for(const o of gNear(x-.5,z-.5,x+.5,z+.5)){if(o.k==='b'&&x>o.x0-.05&&x<o.x1+.05&&z>o.z0-.05&&z<o.z1+.05&&o.y1<=y+.55&&o.y1>g)g=o.y1}return g}
function collide(e){const r=PR_R,top=e.y+(e.crouch?1.2:1.75);for(let it=0;it<2;it++)for(const o of gNear(e.x-1,e.z-1,e.x+1,e.z+1)){
 if(o.k==='b'){if(o.y1<=e.y+.55||o.y0>=top)continue;const cx=clampN(e.x,o.x0,o.x1),cz=clampN(e.z,o.z0,o.z1),dx=e.x-cx,dz=e.z-cz,d=Math.hypot(dx,dz);
  if(d<r){if(d>1e-4){e.x=cx+dx/d*r;e.z=cz+dz/d*r}else{const l=[e.x-o.x0,o.x1-e.x,e.z-o.z0,o.z1-e.z],m=Math.min(...l),k=l.indexOf(m);if(k===0)e.x=o.x0-r;else if(k===1)e.x=o.x1+r;else if(k===2)e.z=o.z0-r;else e.z=o.z1+r}}}
 else if(o.k==='c'){if(o.y1<e.y||o.y0>top)continue;const dx=e.x-o.x,dz=e.z-o.z,d=Math.hypot(dx,dz),m=r+o.r;if(d<m&&d>1e-4){e.x=o.x+dx/d*m;e.z=o.z+dz/d*m}}
 else if(o.k==='s'){const hy=clampN(o.y,e.y,top),dy=hy-o.y,rr=Math.sqrt(Math.max(0,o.r*o.r-dy*dy));if(rr<=0)continue;const dx=e.x-o.x,dz=e.z-o.z,d=Math.hypot(dx,dz),m=r+rr;if(d<m&&d>1e-4){if(o.y+o.r<e.y+.6){continue}e.x=o.x+dx/d*m;e.z=o.z+dz/d*m}}}
 e.x=clampN(e.x,-HALF+3,HALF-3);e.z=clampN(e.z,-HALF+3,HALF-3)}
// ---------- 광선 (총알 · 시야) ----------
function rayBox(o,d,b,maxT){let t0=0,t1=maxT;for(const [a,lo,hi] of [[0,b.x0,b.x1],[1,b.y0,b.y1],[2,b.z0,b.z1]]){if(Math.abs(d[a])<1e-9){if(o[a]<lo||o[a]>hi)return -1;continue}let ta=(lo-o[a])/d[a],tb=(hi-o[a])/d[a];if(ta>tb){const t=ta;ta=tb;tb=t}t0=Math.max(t0,ta);t1=Math.min(t1,tb);if(t0>t1)return -1}return t0}
function rayCyl(o,d,x,z,r,y0,y1,maxT){const ox=o[0]-x,oz=o[2]-z,a=d[0]*d[0]+d[2]*d[2];if(a<1e-9)return -1;const b=ox*d[0]+oz*d[2],c=ox*ox+oz*oz-r*r,D=b*b-a*c;if(D<0)return -1;const t=(-b-Math.sqrt(D))/a;if(t<0||t>maxT)return c<0?0:-1;const y=o[1]+d[1]*t;return y>=y0&&y<=y1?t:-1}
function raySph(o,d,x,y,z,r,maxT){const ox=o[0]-x,oy=o[1]-y,oz=o[2]-z,b=ox*d[0]+oy*d[1]+oz*d[2],c=ox*ox+oy*oy+oz*oz-r*r,D=b*b-c;if(D<0)return -1;const t=-b-Math.sqrt(D);return t>=0&&t<=maxT?t:-1}
function rayTerrain(o,d,maxT){let prev=0;const st=1.5;for(let t=st;t<=maxT+st;t+=st){const tt=Math.min(t,maxT),p=[o[0]+d[0]*tt,o[1]+d[1]*tt,o[2]+d[2]*tt];if(p[1]<hAt(p[0],p[2])){let a=prev,b=tt;for(let i=0;i<10;i++){const m=(a+b)/2,q=[o[0]+d[0]*m,o[1]+d[1]*m,o[2]+d[2]*m];if(q[1]<hAt(q[0],q[2]))b=m;else a=m}return b}prev=tt;if(tt>=maxT)break}return -1}
// 몸통 · 머리 맞았는지
function entHit(o,d,e,maxT){if(!e.alive)return null;const top=e.crouch?1.12:1.5,hy=e.y+(e.crouch?1.17:1.66);let best=null;
 const th=raySph(o,d,e.x,hy,e.z,.15,maxT);if(th>=0)best={t:th,part:'head'};const tb=rayCyl(o,d,e.x,e.z,.27,e.y+.05,e.y+top,maxT);if(tb>=0&&(!best||tb<best.t))best={t:tb,part:'body'};return best}
function ray(o,d,maxT,skip,noEnt){let best={t:maxT,k:null};const tt=rayTerrain(o,d,maxT);if(tt>=0&&tt<best.t)best={t:tt,k:'terrain'};
 const e2=[o[0]+d[0]*best.t,o[2]+d[2]*best.t];
 for(const c of gNearLine(o[0],o[2],e2[0],e2[1])){let t=-1;if(c.k==='b')t=rayBox(o,d,c,best.t);else if(c.k==='c')t=rayCyl(o,d,c.x,c.z,c.r,c.y0,c.y1,best.t);else t=raySph(o,d,c.x,c.y,c.z,c.r,best.t);if(t>=0&&t<best.t)best={t,k:c.k,mat:c.mat}}
 if(!noEnt&&S)for(const e of S.ents){if(e===skip||!e.alive||e.st!=='ground')continue;if(Math.abs(e.x-o[0])>best.t+2&&Math.abs(e.z-o[2])>best.t+2)continue;const h=entHit(o,d,e,best.t);if(h&&h.t<best.t)best={t:h.t,k:'ent',ent:e,part:h.part}}
 best.p=[o[0]+d[0]*best.t,o[1]+d[1]*best.t,o[2]+d[2]*best.t];return best}
// 선분이 지나가는 격자 칸만 모아요
function gNearLine(x0,z0,x1,z1){const out=new Set(),L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.ceil(L/(GC*.7)));for(let i=0;i<=n;i++){const x=lerpN(x0,x1,i/n),z=lerpN(z0,z1,i/n);for(const o of gNear(x-GC*.5,z-GC*.5,x+GC*.5,z+GC*.5))out.add(o)}return out}
function los(a,b){const o=[a.x,eyeY(a),a.z],t=[b.x,b.y+(b.crouch?.9:1.3),b.z],d=V3.sub(t,o),L=V3.len(d);if(L<.5)return true;const r=ray(o,V3.mul(d,1/L),L,a,true);return r.t>=L-.3}
// ---------- 물건 ----------
let itemId=1;
function dropItem(k,n,x,z,y,extra){const live=S.lootReady&&MP.on;const it={id:live?MP.me+':'+(++MP.seq):itemId++,k,n:n||1,x,z,y:y!=null?y:groundAt(x,z,99),spin:Math.random()*6,...(extra||{})};S.items.push(it);if(live)push(MP.drops,[it.id,k,it.n,Math.round(x*10),Math.round(it.y*10),Math.round(z*10),it.mag|0,it.d||0],40);return it}
function pickTable(){let s=0;for(const [,w] of LOOT_T)s+=w;let r=GR()*s;for(const [k,w] of LOOT_T){r-=w;if(r<=0)return k}return'band'}
function spawnLoot(){for(const p of W.loot){if(GR()>(p.out?.5:.78))continue;const k=pickTable(),ang=GR()*6.28,ox=Math.cos(ang)*.4,oz=Math.sin(ang)*.4;
 if(WEAP[k]&&WEAP[k].ammo){dropItem(k,1,p.x,p.z,p.y,{mag:GR()<.5?WEAP[k].mag:0});dropItem('a'+WEAP[k].ammo,AMMO_BOX[WEAP[k].ammo]*(1+(GR()<.4?1:0)),p.x+ox,p.z+oz,p.y)}
 else if(k[0]==='a'&&AMMO[k.slice(1)])dropItem(k,AMMO_BOX[k.slice(1)],p.x,p.z,p.y);else dropItem(k,k==='band'?5:k==='nade'?2:1,p.x,p.z,p.y)}}
// 물건 줍기 (총은 빈 칸부터 · 다 차면 들고 있는 총과 바꿔요)
function pickup(e,it,quiet){if(!S.items.includes(it))return false;const k=it.k;let took=0;
 if(WEAP[k]){const d=WEAP[k];if(k==='nade'){const c=Math.min(it.n,5-e.nades);if(c<=0)return say(e,'수류탄이 가득 찼어요',quiet);e.nades+=c;it.n-=c;took=c}
  else{const w={k,mag:it.mag|0};if(d.slot==='p'){let sl=!e.slots.p1?'p1':!e.slots.p2?'p2':null;if(!sl){sl=e.cur==='p2'?'p2':'p1';const old=e.slots[sl];dropItem(old.k,1,e.x+.6,e.z+.3,null,{mag:old.mag})}e.slots[sl]=w;if(!curW(e)||e.cur==='m'||e.cur==='s'&&sl)e.cur=sl}
   else{const sl=d.slot;if(e.slots[sl]){const old=e.slots[sl];dropItem(old.k,1,e.x+.6,e.z+.3,null,{mag:old.mag})}e.slots[sl]=w;if(!curW(e))e.cur=sl}it.n=0;took=1}}
 else if(k[0]==='a'&&AMMO[k.slice(1)]){const a=k.slice(1),c=Math.min(it.n,(a==='12'||a==='762'?60:240)-e.ammo[a]);if(c<=0)return say(e,'탄약이 가득 찼어요',quiet);e.ammo[a]+=c;it.n-=c;took=c}
 else if(HEAL[k]){const c=Math.min(it.n,HEAL[k].max-e.heals[k]);if(c<=0)return say(e,HEAL[k].n+'이(가) 가득 찼어요',quiet);e.heals[k]+=c;it.n-=c;took=c}
 else if(ARMOR[k]){const A=ARMOR[k],cur=A.part==='h'?e.helm:e.vest;if(cur&&ARMOR[cur.k].red>=A.red&&cur.d>=it.d*.6){return say(e,'이미 더 좋은 '+(A.part==='h'?'헬멧':'조끼')+'이 있어요',quiet)}if(cur)dropItem(cur.k,1,e.x+.6,e.z-.3,null,{d:cur.d});const nw={k,d:it.d||A.dur};if(A.part==='h')e.helm=nw;else e.vest=nw;it.n=0;took=1}
 if(it.n<=0){S.items.splice(S.items.indexOf(it),1);if(MP.on)push(MP.picks,it.id,80)}if(took&&e.me){sfx('pick');say(e,itemName(k)+(took>1?` ${took}개`:'')+' 주웠어요',quiet)}return took>0}
function say(e,m,quiet){if(e.me&&!quiet)toast(m);return false}
function nearItems(e,r){return S.items.filter(it=>Math.hypot(it.x-e.x,it.z-e.z)<(r||2.4)&&Math.abs(it.y-e.y)<2.2).sort((a,b)=>Math.hypot(a.x-e.x,a.z-e.z)-Math.hypot(b.x-e.x,b.z-e.z))}
// ---------- 사격 ----------
function spreadDir(d,deg){if(deg<=0)return d;const a=Math.random()*6.28,r=Math.sqrt(Math.random())*deg*Math.PI/180;const up=Math.abs(d[1])>.95?[1,0,0]:[0,1,0],x=V3.norm(V3.cross(d,up)),y=V3.cross(x,d);return V3.norm(V3.add(d,V3.add(V3.mul(x,Math.cos(a)*Math.tan(r)),V3.mul(y,Math.sin(a)*Math.tan(r)))))}
function curSpread(e,d){if(e.bot)return e.ads?d.ads*1.3:d.hip;const mv=Math.hypot(e.vx,e.vz),air=e.ground?0:1;let s=e.ads?d.ads:d.hip;s*=1+mv*.12+air*1.5;if(e.crouch)s*=.75;return s+e.recoil*.15}
function fire(e,aimOverride){const w=curW(e);if(!w||!e.alive||e.st!=='ground'||e.fireT>0||e.healT>0)return false;const d=WEAP[w.k];
 if(d.melee){e.fireT=d.rate;e.swingT=.35;setTimeout(()=>meleeHit(e,d),120);if(e.me)sfx('swing');return true}
 if(w.k==='nade'){if(e.nades<=0)return false;e.nades--;e.fireT=1;throwNade(e);if(e.nades<=0&&e.cur==='g')e.cur=e.slots.p1?'p1':e.slots.p2?'p2':e.slots.s?'s':'m';return true}
 if(e.reloadT>0){if(d.shell&&w.mag>0){e.reloadT=0}else return false}
 if(w.mag<=0){startReload(e);if(e.me)sfx('dry');return false}
 w.mag--;e.fireT=d.rate;if(e.me&&S.practice)prShot();const o=[e.x,eyeY(e),e.z],base=aimOverride||aimDir(e),sp=curSpread(e,d),pel=d.pel||1;let hitAny=null;
 for(let i=0;i<pel;i++){const dir=spreadDir(base,sp);const r=ray(o,dir,d.range*3+60,e);const muz=V3.add(o,V3.add(V3.mul(dir,.9),[0,-.12,0]));S.tracers.push({a:muz,b:r.p,t:0,life:Math.min(.12,r.t/700+.05)});
  if(r.k==='ent'){const fall=clampN(1-Math.max(0,r.t-d.range)/(d.range*2.5),.3,1);const dm=d.dmg*fall*(r.part==='head'?(d.hs||2):1);hurt(r.ent,dm,r.part,e,w.k,dir);hitAny=r}
  else if(r.k){S.fx.push({k:'puff',p:r.p,t:0,life:.5,c:r.k==='terrain'?[.45,.38,.28]:r.mat==='metal'?[.9,.8,.5]:[.55,.5,.45]})}}
 if(MP.on&&(e.me||(MP.host&&e.bot))){const r0=S.tracers[S.tracers.length-1];if(r0)push(MP.shots,[++MP.seq,...r0.a.map(v=>Math.round(v*10)),...r0.b.map(v=>Math.round(v*10)),d.snd,nidOf(e)],8)}S.flashes.push({e,t:0});e.recoil=Math.min(e.recoil+d.rec,8);if(e.me){S.kick=Math.min(1,S.kick+.35+d.rec*.08);e.pitch=Math.min(1.45,e.pitch+d.rec*Math.PI/180*(e.ads?.6:.9));e.yaw+=(Math.random()-.5)*d.rec*.25*Math.PI/180}
 sfx('shot_'+d.snd,e);noise(e,d.snd==='sr'?220:140);if(w.mag<=0&&e.me)setTimeout(()=>{if(S&&e.alive&&curW(e)===w&&w.mag<=0)startReload(e)},250);return true}
function meleeHit(e,d){if(!S||!e.alive)return;const f=aimDir(e);for(const t of S.ents){if(t===e||!t.alive)continue;const dx=t.x-e.x,dz=t.z-e.z,dist=Math.hypot(dx,dz);if(dist>d.melee||Math.abs(t.y-e.y)>1.6)continue;const dot=(dx*f[0]+dz*f[2])/(dist*Math.hypot(f[0],f[2])||1);if(dot<.75)continue;hurt(t,d.dmg,'body',e,'pan',[dx/dist,0,dz/dist]);if(e.me||t.me)sfx('pan');break}}
function startReload(e){const w=curW(e);if(!w||e.healT>0)return;const d=WEAP[w.k];if(!d||!d.ammo||d.melee)return;if(w.mag>=d.mag||e.ammo[d.ammo]<=0){if(e.me&&e.ammo[d.ammo]<=0&&w.mag<=0)toast(AMMO[d.ammo]+' 탄약이 없어요');return}e.reloadT=d.shell?d.rl:d.rl;e.ads=e.bot?e.ads:false;if(e.me)sfx('reload')}
function reloadStep(e,dt){if(e.reloadT<=0)return;e.reloadT-=dt;if(e.reloadT>0)return;const w=curW(e);if(!w)return;const d=WEAP[w.k];if(!d||!d.ammo)return;
 if(d.shell){if(e.ammo[d.ammo]>0&&w.mag<d.mag){w.mag++;e.ammo[d.ammo]--;if(e.me)sfx('shell');if(w.mag<d.mag&&e.ammo[d.ammo]>0)e.reloadT=d.rl}}
 else{const need=d.mag-w.mag,c=Math.min(need,e.ammo[d.ammo]);w.mag+=c;e.ammo[d.ammo]-=c}}
function hurt(t,dm,part,src,wk,dir){if(!t.alive)return;if(mpRoute(t,dm,part,src,wk))return;hurtLocal(t,dm,part,src,wk,dir)}
function hurtLocal(t,dm,part,src,wk,dir){if(!t.alive||(S.phase==='end'&&!MP.on))return;if(S.practice&&t.me)return;let red=0;const ar=part==='head'?t.helm:t.vest;if(ar&&wk!=='zone'&&wk!=='fall'){red=ARMOR[ar.k].red;ar.d-=dm*.6;if(ar.d<=0){if(part==='head')t.helm=null;else t.vest=null;if(t.me)toast((part==='head'?'헬멧':'조끼')+'이 부서졌어요')}}
 const real=dm*(1-red);t.hp-=real;t.hurtT=.25;if(S.practice&&src&&src.me)prHit(real,part,wk);if(src&&src!==t){src.dmg+=real;if(src.me){dmgNum(t,real,part==='head');S.hitMark={t:0,head:part==='head',kill:t.hp<=0};sfx(part==='head'?'hithead':'hit')}t.lastHit={by:src,t:S.time};if(t.bot&&src.alive){t.alert=src;t.hitAt=S.time;t.think=Math.min(t.think,.04)}}
 if(t.me&&src&&src!==t){S.dmgDir.push({a:Math.atan2(src.x-t.x,src.z-t.z),t:0});S.redT=.35;sfx('hurt')}
 if(t.healT>0&&wk!=='zone'){}
 if(t.hp<=0)die(t,src,wk)}
function die(t,src,wk){if(t.target){prDie(t,src);return}if(MP.on){if(t.me)MP.dd={by:nidOf(src),w:wk};else if(t.bot&&MP.host)push(MP.bdd,[++MP.seq,t.nid,nidOf(src),wk],12)}t.alive=false;t.hp=0;t.deathT=0;t.healT=0;t.reloadT=0;t.place=S.ents.filter(e=>e.alive).length+1;
 // 가진 물건을 상자에 담아 떨어뜨려요
 const box={x:t.x,z:t.z,y:groundAt(t.x,t.z,t.y+.5)};const add=(k,n,ex)=>{if(n>0){const a=Math.random()*6.28,r=Math.random()*.9;dropItem(k,n,box.x+Math.cos(a)*r,box.z+Math.sin(a)*r,box.y,ex)}};
 for(const sl of ['p1','p2','s','m'])if(t.slots[sl])add(t.slots[sl].k,1,{mag:t.slots[sl].mag});add('nade',t.nades);for(const a in t.ammo)add('a'+a,t.ammo[a]);for(const h in t.heals)add(h,t.heals[h]);if(t.helm)add(t.helm.k,1,{d:t.helm.d});if(t.vest)add(t.vest.k,1,{d:t.vest.d});
 const cid=(MP.me||'L')+'c'+(++MP.seq);S.crates.push({id:cid,x:box.x,y:box.y,z:box.z,yaw:Math.random()*6});if(MP.on){MP.crates=MP.crates||[];push(MP.crates,[cid,Math.round(box.x*10),Math.round(box.y*10),Math.round(box.z*10)],20)}
 if(src&&src!==t)src.kills++;const wn=wk==='zone'?'자기장':wk==='fall'?'추락':wk==='nade'?'수류탄':WEAP[wk]?WEAP[wk].n:'';
 S.feed.unshift({t:0,a:src&&src!==t?src.name:'',v:t.name,w:wn,me:(src&&src.me)||t.me});if(S.feed.length>5)S.feed.pop();
 if(src&&src.me&&src!==t){toast(`${t.name} 쓰러뜨림! (${src.kills}킬)`);sfx('kill')}
 if(t.me){S.phase='end';S.endT=0;S.result={place:t.place,win:false,by:src&&src!==t?src.name:wn}}if(MP.on&&MP.host&&t.bot){}
 checkWin()}
function checkWin(){if(S.practice)return;const alive=S.ents.filter(e=>e.alive);if(alive.length===1&&alive[0].me&&S.me.alive&&!(S.result&&S.result.win)){S.phase='end';S.endT=0;alive[0].place=1;S.result={place:1,win:true};sfx('win')}}
// 총소리를 들은 봇은 그쪽을 경계해요
function noise(src,r){for(const b of S.ents){if(!b.bot||!b.alive||b===src)continue;if(Math.hypot(b.x-src.x,b.z-src.z)<r&&!b.tgt){b.heard={x:src.x,z:src.z,t:S.time,e:src}}}}
// ---------- 수류탄 ----------
function throwNade(e){const d=aimDir(e),sp=e.bot?14:17;const nd={x:e.x+d[0]*.5,y:eyeY(e)-.1+d[1]*.5,z:e.z+d[2]*.5,vx:d[0]*sp+e.vx*.5,vy:d[1]*sp+3.5,vz:d[2]*sp+e.vz*.5,t:0,fuse:3.3,own:e,spin:0};S.nades.push(nd);if(MP.on&&(e.me||(MP.host&&e.bot)))push(MP.nades,[++MP.seq,...[nd.x,nd.y,nd.z,nd.vx,nd.vy,nd.vz].map(v=>Math.round(v*10))],4);if(e.me)sfx('throw')}
function nadeStep(dt){for(let i=S.nades.length-1;i>=0;i--){const n=S.nades[i];n.t+=dt;n.vy-=GRAV*dt;n.spin+=dt*8;let nx=n.x+n.vx*dt,ny=n.y+n.vy*dt,nz=n.z+n.vz*dt;
 const g=groundAt(nx,nz,ny+.3);if(ny<g+.05){ny=g+.05;n.vy=-n.vy*.32;n.vx*=.55;n.vz*=.55;if(Math.abs(n.vy)<1)n.vy=0}
 for(const o of gNear(nx-.3,nz-.3,nx+.3,nz+.3)){if(o.k==='b'&&nx>o.x0&&nx<o.x1&&nz>o.z0&&nz<o.z1&&ny>o.y0&&ny<o.y1){if(n.x<=o.x0||n.x>=o.x1)n.vx=-n.vx*.4;else n.vz=-n.vz*.4;nx=n.x;nz=n.z}}
 n.x=nx;n.y=ny;n.z=nz;if(n.t>=n.fuse){S.nades.splice(i,1);boom(n)}}}
function boom(n){S.fx.push({k:'boom',p:[n.x,n.y+.3,n.z],t:0,life:1.4});for(let i=0;i<14;i++)S.fx.push({k:'smoke',p:[n.x+rnd(-1,1),n.y+rnd(0,1.5),n.z+rnd(-1,1)],v:[rnd(-1.5,1.5),rnd(.5,2.5),rnd(-1.5,1.5)],t:0,life:rnd(1.5,3),s:rnd(1,2.2)});
 sfx('boom',n);if(n.remote){if(S.me&&S.me.alive){const d=Math.hypot(S.me.x-n.x,S.me.z-n.z);if(d<35)S.shake=Math.max(S.shake,1-d/35)}return}for(const e of S.ents){if(!e.alive||e.st!=='ground')continue;const d=Math.hypot(e.x-n.x,e.y+1-n.y,e.z-n.z);if(d>7.5)continue;
  const o=[n.x,n.y+.4,n.z],t=[e.x,e.y+1,e.z],dv=V3.sub(t,o),L=V3.len(dv);const r=ray(o,V3.mul(dv,1/L),L,null,true);if(r.t<L-.4)continue;hurt(e,115*Math.pow(1-d/7.5,1.3),'body',n.own,'nade',V3.mul(dv,1/L))}
 if(S.me&&S.me.alive){const d=Math.hypot(S.me.x-n.x,S.me.z-n.z);if(d<35)S.shake=Math.max(S.shake,1-d/35)}}
// ---------- 회복 ----------
function canHeal(e,k){const h=HEAL[k];if(!h||e.heals[k]<=0)return'없어요';if(h.boost)return e.boost>=100?'이미 가득해요':'';if(h.cap&&e.hp>=h.cap)return`체력 ${h.cap}까지만 채울 수 있어요`;if(e.hp>=(h.to||100))return'체력이 이미 가득해요';return''}
function startHeal(e,k){const why=canHeal(e,k);if(why){if(e.me)toast(HEAL[k].n+': '+why);return false}e.healT=HEAL[k].t;e.healK=k;e.healMax=HEAL[k].t;e.ads=false;e.reloadT=0;if(e.me)sfx('heal');return true}
function healStep(e,dt){if(e.healT<=0)return;e.healT-=dt;if(e.healT>0)return;const k=e.healK,h=HEAL[k];e.heals[k]--;if(h.boost)e.boost=Math.min(100,e.boost+h.boost);else if(h.add)e.hp=Math.min(h.cap,e.hp+h.add);else e.hp=Math.max(e.hp,h.to);e.healK=null;if(e.me)sfx('healdone')}
// ---------- 이동 (사람 · 봇 공용) ----------
function moveEnt(e,dt,mx,mz,run,jump){
 if(e.st==='fall'||e.st==='chute'){const ch=e.st==='chute';const sp=ch?9:22;const tx=mx*sp,tz=mz*sp;e.vx+=(tx-e.vx)*Math.min(1,dt*(ch?1.2:1.6));e.vz+=(tz-e.vz)*Math.min(1,dt*(ch?1.2:1.6));
  e.vy+=((ch?-5.5:-38)-e.vy)*Math.min(1,dt*(ch?2:1));e.x+=e.vx*dt;e.z+=e.vz*dt;e.y+=e.vy*dt;e.x=clampN(e.x,-HALF+5,HALF-5);e.z=clampN(e.z,-HALF+5,HALF-5);
  const g=groundAt(e.x,e.z,e.y);if(!ch&&e.y-g<(e.bot?55+e.id%20:65)){e.st='chute';if(e.me)sfx('chute')}
  if(e.y<=g+.02){e.y=g;e.st='ground';e.vy=0;e.ground=true;if(e.me){sfx('land');toast('착지! 무기를 찾아요')}}return}
 const sp=(e.crouch?2.3:run&&!e.ads?6.3:4.5)*(e.healT>0?.4:1)*(e.ads&&!e.crouch?.75:1)*(e.boost>60?1.05:1)*(e.y<WATER-.6?.55:1);
 const tx=mx*sp,tz=mz*sp,acc=e.ground?14:3;e.vx+=(tx-e.vx)*Math.min(1,dt*acc);e.vz+=(tz-e.vz)*Math.min(1,dt*acc);
 if(jump&&e.ground&&!e.crouch){e.vy=5.4;e.ground=false}
 e.vy-=GRAV*dt;const ox=e.x,oz=e.z;e.x+=e.vx*dt;e.z+=e.vz*dt;collide(e);
 const g=groundAt(e.x,e.z,e.y);let ny=e.y+e.vy*dt;
 // 물: 깊으면 떠 있어요
 if(g<WATER-1.25&&ny<WATER-1.25){ny=WATER-1.25;e.vy=Math.max(e.vy,0);e.ground=true}
 if(ny<=g){if(!e.ground&&e.vy<-13){const dm=(-e.vy-13)*7;if(dm>2)hurt(e,dm,'body',null,'fall')}ny=g;e.vy=0;e.ground=true}else if(ny>g+.05){if(e.ground&&ny-g<.45&&e.vy<=0){ny=g}else e.ground=false}
 // 머리 위 막힘
 for(const o of gNear(e.x-.4,e.z-.4,e.x+.4,e.z+.4))if(o.k==='b'&&e.x>o.x0-PR_R*.5&&e.x<o.x1+PR_R*.5&&e.z>o.z0-PR_R*.5&&e.z<o.z1+PR_R*.5&&ny+1.75>o.y0&&e.y+1.75<=o.y0+.05&&e.vy>0){e.vy=0;ny=e.y}
 e.y=ny;const moved=Math.hypot(e.x-ox,e.z-oz);e.walk+=moved*1.6;e.spd=moved/Math.max(dt,1e-4)}
// ---------- 자기장 ----------
function zoneInit(){S.zone={cx:0,cz:0,r:360,ox:0,oz:0,or:360,nx:0,nz:0,nr:360,i:-1,st:'wait',t:0,dmg:.5};zoneNext()}
function zoneNext(){const z=S.zone;z.i++;if(z.i>=ZONES.length){z.st='done';return}const Z=ZONES[z.i];z.st='wait';z.t=Z.wait;z.ox=z.cx;z.oz=z.cz;z.or=z.r;
 for(let k=0;k<40;k++){const a=GR()*6.28,maxD=Math.max(0,Math.min(z.r,200)-Z.r)*(z.i===0?.5:1),d=Math.sqrt(GR())*maxD,x=clampN(z.cx+Math.cos(a)*d,-HALF+Z.r*.6+10,HALF-Z.r*.6-10),zz=clampN(z.cz+Math.sin(a)*d,-HALF+Z.r*.6+10,HALF-Z.r*.6-10);
  z.nx=x;z.nz=zz;if(hAt(x,zz)>WATER+1||k===39)break}z.nr=Z.r;if(S.me&&S.zoneMsg!==z.i){S.zoneMsg=z.i;toast(z.i===0?'자기장이 곧 줄어들어요. 지도에서 하얀 원을 확인하세요':`자기장 ${z.i+1}단계 · 하얀 원 안으로 가요`)}}
function zoneStep(dt){if(S.practice)return;const z=S.zone;if(!z||z.st==='done'){if(z)z.dmg=ZONES[ZONES.length-1].dmg;}else{z.t-=dt;const Z=ZONES[z.i];
 if(z.st==='wait'&&z.t<=0){z.st='shrink';z.t=Z.shr;if(S.me)sfx('zone')}else if(z.st==='shrink'){const k=1-Math.max(0,z.t)/Z.shr;z.cx=lerpN(z.ox,z.nx,k);z.cz=lerpN(z.oz,z.nz,k);z.r=lerpN(z.or,z.nr,k);z.dmg=Z.dmg;if(z.t<=0){z.r=z.nr;zoneNext()}}}
 S.zoneTick=(S.zoneTick||0)+dt;if(S.zoneTick>=1){S.zoneTick=0;for(const e of S.ents){if(!e.alive||e.st!=='ground')continue;if(MP.on&&!(e.me||(e.bot&&MP.host)))continue;if(Math.hypot(e.x-z.cx,e.z-z.cz)>z.r)hurt(e,Math.max(.6,z.dmg),'body',null,'zone')}}}
// ---------- 비행기 ----------
function planeInit(){const a=GR()*6.28,off=(GR()*140-70),dx=Math.cos(a),dz=Math.sin(a);S.plane={x0:-dx*330-dz*off,z0:-dz*330+dx*off,dx,dz,t:0,sp:42,alt:hAt(0,0)+210,y:0};S.plane.y=S.plane.alt}
function planePos(t){const p=S.plane;return[p.x0+p.dx*p.sp*t,p.alt,p.z0+p.dz*p.sp*t]}
function overMap(p){return Math.abs(p[0])<HALF-25&&Math.abs(p[2])<HALF-25}
function jumpOut(e){if(e.st!=='plane')return;const p=planePos(S.plane.t);if(!overMap(p)&&e.me){toast('아직 지도 밖이에요. 조금 기다려요');return}e.st='fall';e.x=p[0];e.y=p[1]-4;e.z=p[2];e.vx=S.plane.dx*30;e.vz=S.plane.dz*30;e.vy=-5;if(e.me){sfx('jump');toast('뛰어내렸어요! 조이스틱으로 방향을 정해요')}}
