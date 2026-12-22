
// ================= 주민 거래 · 길들이기 · 비교기 · 신호기 · 깃발 · 날개 망토 · 폭죽 · 조개 상자 · 차원(지옥·끝) · 위더 · 끝의 용 =================
// ---------- 새 블록 ----------
const tW={portal:tl((px,py,P)=>P.pick(['#7a2ad8','#9a4af0','#5a1ab8','#b06aff'])),endp:tl((px,py,P)=>P.r()<.06?P.pick(['#ffffff','#7ad8c8','#c8a0ff']):P.pick(['#0a0a18','#10102a','#06060f'])),
 frameT:tl((px,py)=>(px>3&&px<12&&py>3&&py<12)?'#2a4a3a':(px+py)%3===0?'#c8d8a0':'#a8c088'),frameE:tl((px,py)=>(px>4&&px<11&&py>4&&py<11)?((px-7.5)**2+(py-7.5)**2<4?'#1a1a1a':'#3aa86a'):(px+py)%3===0?'#c8d8a0':'#a8c088'),
 frameS:tl((px,py)=>py<4?'#3a6a4a':(px+py)%3===0?'#c8d8a0':'#a8c088'),beacon:tl((px,py)=>(px===0||py===0||px===15||py===15)?'#bfe6ff':(px>3&&px<12&&py>3&&py<12)?'#7ff0ff':'#e0f8ff'),
 shulker:tl((px,py,P)=>py<6?P.pick(['#9a6aa8','#a87ab8']):py===6?'#5a3a6a':P.pick(['#8a5a98','#7a4a88'])),egg:tl((px,py,P)=>P.r()<.1?'#c060ff':P.pick(['#0a0a10','#14101c'])),skull:tl((px,py)=>(py>5&&py<9&&(px===4||px===5||px===10||px===11))?'#000':'#2a2a2a')};
defShape('nether_portal','지옥문','portal',{t:tW.portal,s:tW.portal,b:tW.portal,h:9999},{n:2,pass:1,x:{d:null,tr:1}});delete ITEM.nether_portal;for(let i=0;i<2;i++)BRIGHT.add(B.NETHER_PORTAL+i);
defShape('end_portal','끝 차원문','endp',{t:tW.endp,s:tW.endp,b:tW.endp,h:9999},{pass:1,x:{d:null,boxes:[[0,0,0,1,.75,1]]}});delete ITEM.end_portal;
defShape('end_frame','끝 차원문 틀','eframe',{t:tW.frameT,s:tW.frameS,b:tW.frameS,h:9999},{n:2,x:{boxes:[[0,0,0,1,.8125,1]]}});
cube('beacon','신호기',(px,py)=>(px===0||py===0||px===15||py===15)?'#bfe6ff':(px>3&&px<12&&py>3&&py<12)?'#7ff0ff':'#e0f8ff',{h:3,light:1,tr:1});
cube('shulker_box','조개 상자',(px,py,P)=>py<6?P.pick(['#9a6aa8','#a87ab8']):py===6?'#5a3a6a':P.pick(['#8a5a98','#7a4a88']),{h:2,tool:'pick'});
defShape('dragon_egg','드래곤 알','egg',{t:tW.egg,s:tW.egg,b:tW.egg,h:3},{x:{boxes:[[.25,0,.25,.75,.15,.75],[.125,.15,.125,.875,.6,.875],[.25,.6,.25,.75,.9,.75],[.375,.9,.375,.625,1,.625]],light:1}});
defShape('wither_skull','검은 해골','skull',{t:tW.skull,s:tW.skull,b:tW.skull,h:1},{x:{boxes:[[.25,0,.25,.75,.5,.75]]}});
const BANNERS={};for(const [c,cn,hex] of DYES){const t=tl((px,py,P)=>(px===0||px===15)?shade(hex,.8):shade(hex,P.pick([.95,1,1.04])));BANNERS[c]=defShape(c+'_banner',cn+' 깃발','banner',{t,s:t,b:tl(PT.flat('#8a5a2b')),h:1},{n:4,tool:'axe',pass:1,x:{bcol:hex}});
 R(c+'_banner',1,['WWW','WWW','.S.'],{W:c==='white'?'wool':c+'_wool',S:'stick'})}
// 비교기
const tCmp=tl((px,py)=>(px===7||px===8)&&py>2&&py<13?'#8a8a92':(py===3&&px>4&&px<11)?'#c81010':'#a8a8b0');
RS.cmp=defShape('comparator','비교기','comparator',{t:tCmp,s:tRS.cob,b:tRS.cob,h:.05},{n:4,x:{rs:1,rsc:1}});
// ---------- 새 아이템 ----------
IT('nether_star','지옥의 별','#ffffe0');ITEM.shulker_box.kind='shulker';IT('shulker_shell','조개 껍데기','#9a6aa8');IT('elytra','날개 망토','#8a8ab8',{kind:'armor',part:1,def:0,dur:432,glide:1});
IT('firework','폭죽','#ff5a5a',{kind:'firework'});IT('xp_bottle','경험치 병','#7dff3a',{thr:'xp_bottle'});IT('end_crystal','끝 수정','#e8c8ff',{kind:'crystal'});
ITEM.wither_skull.n='검은 해골';ITEM.dragon_egg.n='드래곤 알';
R('beacon',1,['GGG','GSG','OOO'],{G:'glass',S:'nether_star',O:'obsidian'});R('shulker_box',1,['S','C','S'],{S:'shulker_shell',C:'store'});R('end_frame',1,['GEG','OOO'],{G:'glass',E:'ender_eye',O:'end_stone'});
SL('firework',3,['paper','gunpowder']);R('end_crystal',1,['GGG','GEG','GTG'],{G:'glass',E:'ender_eye',T:'ghast_tear'});R('comparator',1,['.T.','TQT','SSS'],{T:'rs_torch',Q:'quartz',S:'stone'});
for(const r of RCP)if(!r.size)prepR(r);
FX.haste=['성급함','#d9c043'];FX.levitate=['공중 부양','#cefffb'];
// ---------- 날개 망토 · 폭죽 ----------
function glideStep(dt,cam){const ely=S.armor[1]&&ITEM[S.armor[1].k].glide;if(!ely||PL.ground||S.ride){S.glide=false;return false}
 if(!S.glide){if(input.jumpT>0&&PL.vy<0&&!PL.ground){S.glide=true;S.gsp=Math.max(4,Math.hypot(PL.vy,1));input.jumpT=0}else return false}
 const f=camVec();S.gsp=clamp((S.gsp||6)+(-f[1]*18-1.2)*dt+(S.boost>0?22*dt:0),2,28);if(S.boost>0)S.boost-=dt;
 const vx=f[0]*S.gsp,vz=f[2]*S.gsp,vy=f[1]*S.gsp-1.5;const hit=moveBody(PL,vx*dt,0,vz*dt);PL.vy=vy;moveBody(PL,0,vy*dt,0);PL.peak=PL.y;PL.face=Math.atan2(vx,vz);
 if(hit&&S.gsp>12){S.hurtT=0;hurt(Math.round((S.gsp-10)/2),'fall');S.gsp=3}if(PL.ground)S.glide=false;
 S.elyT=(S.elyT||0)+dt;if(S.elyT>1){S.elyT=0;const a=S.armor[1];if(a&&!creative()){a.d--;if(a.d<=1){toast('날개 망토가 거의 부서졌어요');S.glide=false}}}return true}
function useFirework(){if(!creative())takeInv('firework',1,S.sel);if(S.glide){S.boost=1.2;toast('슝!')}for(let i=0;i<30;i++){const a=Math.random()*6.283,b=Math.random()*3.14;S.parts.push({x:PL.x,y:PL.y+(S.glide?0:6),z:PL.z,vx:Math.cos(a)*Math.sin(b)*6,vy:Math.cos(b)*6,vz:Math.sin(a)*Math.sin(b)*6,t:0,c:['#ff5a5a','#ffd23f','#5fd36a','#6ff3ff','#c77dff'][i%5]})}}
// ---------- 조개 상자: 부숴도 안의 물건이 그대로 ----------
function shulkerDrop(x,y,z){const k=rsK(x,y,z),a=S.chests[k];const q={k:'shulker_box',n:1};if(a&&a.some(Boolean))q.c=a.map(packQ);delete S.chests[k];spawnDrop2(q,x+.5,y+.5,z+.5)}
function spawnDrop2(q,x,y,z){spawnDrop(q.k,q.n,x,y,z,(Math.random()-.5)*2,2.5,(Math.random()-.5)*2,q.d,.3,q.e);if(q.c)S.drops[S.drops.length-1].c=q.c}
// ---------- 비교기 ----------
function cmpLevel(x,y,z){const inv=invOf(x,y,z);if(inv){let f=0;for(const s of inv)if(s)f+=s.n/(stackable(s.k)?STACK:1);return f?1+Math.floor(f/inv.length*14):0}if(getB(x,y,z)===B.FURNACE){const F=S.furn[rsK(x,y,z)];return F&&(F.i||F.f||F.o)?5:0}return -1}
// ---------- 신호기 ----------
const BEACON_BASE=()=>new Set([B.IRONB,B.GOLDB,B.DIAB,B.EMERALD_BLOCK]);
function beaconLevel(x,y,z){const base=BEACON_BASE();let L=0;for(let l=1;l<=4;l++){for(let a=-l;a<=l;a++)for(let c=-l;c<=l;c++)if(!base.has(getB(x+a,y-l,z+c)))return L;L=l}return L}
function beaconStep(){S.bcT=(S.bcT||0)-1;S.beams=[];for(let i=world.indexOf(B.BEACON);i>=0;i=world.indexOf(B.BEACON,i+1)){const x=i%WX,z=Math.floor(i/WX)%WZ,y=Math.floor(i/(WX*WZ));const L=beaconLevel(x,y,z);if(!L)continue;let clear=true;for(let Y=y+1;Y<WY;Y++){const b=getB(x,Y,z);if(b&&opq(b)){clear=false;break}}if(!clear)continue;
  S.beams.push([x,y,z,L]);if(Math.hypot(PL.x-x-.5,PL.z-z-.5)<10+10*L&&!creative()){const fx=['speed','haste','strength','regen'].slice(0,L);for(const f of fx){const c=S.fx[f];if(!c||c.t<12)S.fx[f]={t:13,lv:1}}}}}
const BEAM_MESH=v=>{G.Vox.box(v,-.18,0,-.18,.18,40,.18,'#bff4ff')};
// ---------- 이름표 · 끈 ----------
function nameMob(m){openPanel('obname','이름 짓기','<input id="obNmT" class="tin" maxlength="12" style="width:100%" placeholder="이름"><div class="btns"><button class="pb main" id="obNmOk">짓기</button></div>',()=>{const t=$('obNmT');setTimeout(()=>t.focus(),50);$('obNmOk').onclick=()=>{const v=clean2(t.value);if(v){m.name=v;m.keep=1;if(!creative())takeInv('name_tag',1,S.sel)}closePanel()}})}
// ---------- 새 몹: 주민 · 늑대 · 말 · 위더 해골 · 셜커 · 위더 · 끝의 용 ----------
MOBT.push('villager','wolf','horse','wskel','shulker','wither','dragon');
Object.assign(MOB,{villager:{n:'주민',hp:20,sp:1,pass:1},wolf:{n:'늑대',hp:8,sp:2.6,pass:1},horse:{n:'말',hp:20,sp:2,pass:1},wskel:{n:'검은 해골 전사',hp:20,sp:2,dmg:[0,4,6],xp:5,stay:1},
 shulker:{n:'조개 괴물',hp:30,sp:0,xp:5,stay:1,turret:1},wither:{n:'해골 마왕',hp:300,sp:3,xp:50,fly:1,stay:1,boss:1},dragon:{n:'끝의 용',hp:200,sp:8,xp:500,stay:1,boss:1}});
Object.assign(MESH,{villager:v=>{const bx=G.Vox.box;bx(v,-.25,.9,-.22,.25,1.4,.25,'#c89a7a');bx(v,-.06,1.02,.25,.06,1.22,.36,'#b8805a');bx(v,-.18,1.2,.25,-.08,1.28,.26,'#3a6a2a');bx(v,.08,1.2,.25,.18,1.28,.26,'#3a6a2a');bx(v,-.28,.2,-.18,.28,.9,.2,'#7a5a3a');bx(v,-.3,.5,.05,.3,.72,.3,'#6a4a2a');bx(v,-.16,0,-.1,-.02,.2,.1,'#4a3a2a');bx(v,.02,0,-.1,.16,.2,.1,'#4a3a2a')},
 wolf:(v,tame)=>{const bx=G.Vox.box,c='#d8d4cc';bx(v,-.18,.3,-.45,.18,.6,.25,c);bx(v,-.15,.38,.25,.15,.65,.5,c);bx(v,-.08,.4,.5,.08,.52,.62,'#a8a49c');bx(v,-.12,.62,.3,-.04,.74,.38,c);bx(v,.04,.62,.3,.12,.74,.38,c);bx(v,-.1,.55,.5,-.04,.6,.51,'#1a1a1a');bx(v,.04,.55,.5,.1,.6,.51,'#1a1a1a');
  for(const [a,b2] of [[-.15,-.4],[.07,-.4],[-.15,.12],[.07,.12]])bx(v,a,0,b2,a+.08,.3,b2+.08,c);bx(v,-.04,.45,-.6,.04,.55,-.42,c);if(tame)bx(v,-.16,.48,.24,.16,.55,.28,'#e83a3a')},
 horse:(v,sad)=>{const bx=G.Vox.box,c='#8a5a34',d='#5a3a1c';bx(v,-.3,.7,-.7,.3,1.2,.6,c);bx(v,-.15,1,.5,.15,1.6,.8,c);bx(v,-.13,1.4,.8,.13,1.6,1.1,c);bx(v,-.05,1.3,.45,.05,1.8,.55,d);for(const [a,b2] of [[-.28,-.65],[.16,-.65],[-.28,.45],[.16,.45]])bx(v,a,0,b2,a+.12,.7,b2+.12,c);bx(v,-.05,.8,-.85,.05,1.1,-.7,d);if(sad)bx(v,-.32,1.2,-.2,.32,1.28,.25,'#4a2a1a')},
 wskel:v=>{const bx=G.Vox.box,c='#2a2a2e';bx(v,-.24,1.1,-.22,.24,1.6,.24,c);bx(v,-.16,1.3,.24,-.06,1.4,.25,'#ff3a3a');bx(v,.06,1.3,.24,.16,1.4,.25,'#ff3a3a');bx(v,-.18,.6,-.08,.18,1.1,.08,c);bx(v,-.1,0,-.05,-.03,.6,.03,c);bx(v,.03,0,-.05,.1,.6,.03,c);bx(v,.2,.6,.05,.27,1.05,.1,c);bx(v,.24,.5,.1,.28,1.2,.14,'#5a5a62')},
 shulker:v=>{const bx=G.Vox.box;bx(v,-.5,0,-.5,.5,.5,.5,'#8a5a98');bx(v,-.5,.5,-.5,.5,.8,.5,'#a87ab8');bx(v,-.25,.45,.5,.25,.6,.51,'#e8e0a0');bx(v,-.1,.5,.51,.1,.56,.52,'#1a1a1a')},
 wither:v=>{const bx=G.Vox.box,c='#1e1e22';bx(v,-.35,1.6,-.3,.35,2.2,.3,c);bx(v,-1.1,1.5,-.25,-.55,1.95,.25,c);bx(v,.55,1.5,-.25,1.1,1.95,.25,c);for(const x0 of [-.25,-.95,.7])bx(v,x0,1.75+(x0===-.25?.1:0),.25+(x0===-.25?.05:0),x0+.12,1.85+(x0===-.25?.1:0),.32,'#e8e8ff');
  bx(v,-.9,1.4,-.1,.9,1.5,.1,c);bx(v,-.08,.5,-.08,.08,1.4,.08,c);for(let i=0;i<3;i++)bx(v,-.3,.7+i*.22,-.06,.3,.76+i*.22,.06,c);bx(v,-.06,.1,-.3,.06,.5,-.1,c)},
 dragon:v=>{const bx=G.Vox.box,c='#1a1a22',e='#c060ff';bx(v,-.8,1,-2.5,.8,2.2,2,c);bx(v,-.4,1.6,2,.4,2.2,3.4,c);bx(v,-.6,1.4,3.4,.6,2.4,4.6,c);bx(v,-.45,2.1,4.6,-.2,2.25,4.61,e);bx(v,.2,2.1,4.6,.45,2.25,4.61,e);bx(v,-.3,1.4,4.6,.3,1.7,5.4,'#2a2a32');
  bx(v,-5,2,-1.5,-.8,2.15,1.2,'#2a2a34');bx(v,.8,2,-1.5,5,2.15,1.2,'#2a2a34');bx(v,-.3,1.2,-5.5,.3,1.8,-2.5,c);bx(v,-.15,1.3,-7,.15,1.6,-5.5,c);for(const [a,b2] of [[-.8,-1.5],[.5,-1.5],[-.8,1.2],[.5,1.2]])bx(v,a,0,b2,a+.3,1,b2+.3,c);for(let i=0;i<5;i++)bx(v,-.08,2.2,-2+i*.9,.08,2.6,-1.7+i*.9,'#3a3a44')}});
Object.assign(DEATH,{wskel:'검은 해골 전사에게 당했어요',shulker:'조개 괴물에게 당했어요',wither:'해골 마왕에게 당했어요',dragon:'끝의 용에게 당했어요'});
// 주민 거래
const TRADES={farmer:[[['wheat',20],['emerald',1]],[['emerald',1],['bread',6]],[['pumpkin',6],['emerald',1]],[['emerald',1],['apple',4]],[['carrot',15],['emerald',1]],[['emerald',1],['cookie',8]]],
 librarian:[[['paper',24],['emerald',1]],[['emerald',8],['ebook',1]],[['book',4],['emerald',1]],[['emerald',1],['bookshelf',1]],[['emerald',4],['compass',1]],[['emerald',2],['glass',4]]],
 smith:[[['coal',16],['emerald',1]],[['iron',7],['emerald',1]],[['emerald',3],['pick3',1]],[['emerald',4],['sword3',1]],[['emerald',12],['chest_crystal',1]],[['emerald',6],['shield',1]]],
 cleric:[[['rotten_flesh',32],['emerald',1]],[['emerald',1],['redstone',2]],[['emerald',1],['lapis',4]],[['emerald',4],['ender_pearl',1]],[['emerald',3],['xp_bottle',1]],[['emerald',2],['glowstone',1]]],
 butcher:[[['raw_meat',14],['emerald',1]],[['raw_chicken',14],['emerald',1]],[['emerald',1],['cooked_meat',5]],[['emerald',1],['steak',4]],[['coal',16],['emerald',1]],[['emerald',1],['cooked_chicken',6]]]};
const PROF={farmer:'농부',librarian:'사서',smith:'대장장이',cleric:'성직자',butcher:'정육점 주인'};
function openTrade(m){if(!m.prof){const ks=Object.keys(TRADES);m.prof=ks[m.id%ks.length]}S.tradeM=m;openPanel('obtrade',`${PROF[m.prof]} 주민과 거래`,'<div id="obtr"></div>',renderTrade)}
function renderTrade(){const el=$('obtr'),m=S.tradeM;if(!el||!m)return;const T=TRADES[m.prof];el.innerHTML=`<p class="mchelp">에메랄드로 물건을 사고팔아요. 지금 에메랄드: ${cnt('emerald')}개</p>`+T.map(([g,r],i)=>{const ok=cnt(g[0])>=g[1];return`<button class="mcop${ok?' ok':''}" data-tr="${i}"><img src="${icon(g[0])}" style="width:24px;height:24px;image-rendering:pixelated"><span>${ITEM[g[0]].n} ${g[1]}개 → ${ITEM[r[0]].n} ${r[1]}개</span></button>`}).join('');
 el.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>{const [g,r]=T[+b.dataset.tr];if(cnt(g[0])<g[1]){toast(`${ITEM[g[0]].n}이(가) 모자라요`);return}takeInv(g[0],g[1]);if(r[0]==='ebook'){const es=Object.keys(ENCH),e=es[Math.floor(Math.random()*es.length)];giveQ({k:'ebook',n:1,e:{[e]:1+Math.floor(Math.random()*ENCH[e].max)}})}else addInv(r[0],r[1]);addXp(2);floatTip&&toast('거래했어요!');renderTrade()})}
// 늑대 · 말 (방장 쪽에서 움직여요)
function tameUse(m,k){const M=MOB[m.t];
 if(m.t==='villager'){openTrade(m);return true}
 if(m.t==='chief'){talkChief(m);return true}
 if(k==='name_tag'){nameMob(m);return true}
 if(m.t==='wolf'){if(!m.owner&&k==='bone'){takeInv('bone',1,S.sel);if(Math.random()<.34){m.owner=MP.me;m.keep=1;floatT(m.x,m.y+1,m.z,'♥ 길들였어요!','#ff9ab0')}else floatT(m.x,m.y+1,m.z,'…','#cfe3ff');return true}
  if(m.owner&&ITEM[k]&&ITEM[k].food&&/meat|beef|chicken|steak|mutton|rabbit|flesh/.test(k)){takeInv(k,1,S.sel);m.hp=Math.min(20,m.hp+ITEM[k].food*2);floatT(m.x,m.y+1,m.z,'♥','#ff9ab0');return true}
  if(m.owner===MP.me){m.sit=!m.sit;floatT(m.x,m.y+1,m.z,m.sit?'앉아!':'따라와!','#ffffff');return true}return false}
 if(m.t==='horse'){if(m.tame&&k==='saddle'&&!m.saddle){takeInv('saddle',1,S.sel);m.saddle=1;floatT(m.x,m.y+1.5,m.z,'안장을 얹었어요','#ffffff');return true}
  if(m.tame&&m.saddle){S.ride={t:'horse',mob:m};toast('말에 탔어요 (톡 누르면 내려요)');return true}
  if(!m.tame){if(Math.random()<.3){m.tame=1;m.keep=1;floatT(m.x,m.y+1.5,m.z,'♥ 길들였어요! 안장을 얹어 보세요','#ff9ab0')}else{floatT(m.x,m.y+1.5,m.z,'히힝! (다시 해 봐요)','#ffffff');PL.vy=5}return true}
  if(m.tame&&!m.saddle){toast('안장을 들고 눌러야 탈 수 있어요 (안장은 상자·낚시·거래로 얻어요)');return true}}
 return false}
function petStep(m,dt,tg){if(m.t==='wolf'&&m.owner){const o=m.owner===MP.me?[PL.x,PL.y,PL.z]:[...MP.peers.values()].find(r=>r.id===m.owner);const op=Array.isArray(o)?o:o?[o.x,o.y,o.z]:null;if(!op)return null;
  if(m.sit)return[0,0];let tgt=null,td=8;for(const q of S.mobs){if(q===m||MOB[q.t].pass||MOB[q.t].boss)continue;const d=Math.hypot(q.x-op[0],q.z-op[2]);if(d<td){td=d;tgt=q}}
  if(tgt){const dx=tgt.x-m.x,dz=tgt.z-m.z,l=Math.hypot(dx,dz)||1;m.yaw=Math.atan2(dx,dz);m.bite=(m.bite||0)-dt;if(l<1.2&&m.bite<=0){m.bite=1;hitMob(tgt,4,dx/l,dz/l,m.owner)}return[dx/l,dz/l]}
  const dx=op[0]-m.x,dz=op[2]-m.z,l=Math.hypot(dx,dz);if(l>15){m.x=op[0]+.8;m.y=op[1];m.z=op[2];return[0,0]}if(l>2.5){m.yaw=Math.atan2(dx,dz);return[dx/l,dz/l]}return[0,0]}
 if(m.t==='horse'&&S.ride&&S.ride.mob===m)return'ride';if(m.t==='horse'&&m.ridden)return'ride';
 if(M_TURRET(m))return[0,0];return null}
const M_TURRET=m=>MOB[m.t].turret;
function rideHorse(dt,mx,mz){const m=S.ride.mob;if(!m||m.gone||m.hp<=0){S.ride=null;return}const f=[Math.sin(PL.yaw),Math.cos(PL.yaw)],R=[-Math.cos(PL.yaw),Math.sin(PL.yaw)],wx=(R[0]*mx+f[0]*mz)*8,wz=(R[1]*mx+f[1]*mz)*8;
 if(Math.hypot(wx,wz)>.5)m.yaw=Math.atan2(wx,wz);moveBody(m,wx*dt,0,wz*dt);if((keys[' ']||input.jumpT>0)&&m.ground){m.vy=9;m.ground=false;input.jumpT=0}m.vy=Math.max(-26,(m.vy||0)-22*dt);moveBody(m,0,m.vy*dt,0);
 m.walk=Math.hypot(wx,wz)>.5?1:0;m.ridden=1;Object.assign(PL,{x:m.x,y:m.y+1,z:m.z,vy:0,ground:true});PL.peak=PL.y;if(m.y<-8){m.gone=true;S.ride=null}}
// 보스 공격
function bossStep(m,dt,tg,near,nd){const M=MOB[m.t];if(M.ice)return iceStep(m,dt,tg,near,nd);if(M.fi)return fireStep(m,dt,tg,near,nd);if(M.i2)return isle2Step(m,dt,tg,near,nd);if(M.vil)return vilStep(m,dt,tg,near,nd);
 if(m.t==='dragon'){S.dragonSeen=1;m.ang=(m.ang||0)+dt*.35;let crystals=0;for(const E of S.ents)if(E.t==='crystal'){crystals++;if(m.hp<M.hp&&Math.random()<dt*.6)m.hp=Math.min(M.hp,m.hp+1)}
  m.mode=m.mode||'circle';m.mt=(m.mt||8)-dt;if(m.mt<=0){m.mode=m.mode==='circle'&&near?'dive':'circle';m.mt=m.mode==='dive'?5:10+Math.random()*6}
  const T=m.mode==='dive'&&near?[near[0],near[1]+1,near[2]]:[32+Math.cos(m.ang)*18,48,32+Math.sin(m.ang)*18];const dx=T[0]-m.x,dy=T[1]-m.y,dz=T[2]-m.z,l=Math.hypot(dx,dy,dz)||1,sp=m.mode==='dive'?11:8;
  m.x+=dx/l*sp*dt;m.y+=dy/l*sp*dt;m.z+=dz/l*sp*dt;m.yaw=Math.atan2(dx,dz);m.walk=1;
  if(near&&nd<4&&(m.bite=(m.bite||0)-dt)<=0){m.bite=1.2;S.hurtT=Math.min(S.hurtT,0);if(Math.hypot(PL.x-m.x,PL.z-m.z)<4)hurt([0,8,12][DIFF_I()]||8,'dragon',(PL.x-m.x)/nd,(PL.z-m.z)/nd);m.mode='circle';m.mt=8}
  m.shoot=(m.shoot??4)-dt;if(near&&m.shoot<=0&&nd<40){m.shoot=4+Math.random()*3;mobFire(m,near)}return true}
 if(m.t==='wither'){if(m.hp<M.hp&&Math.random()<dt)m.hp+=1;const T=near?[near[0],near[1]+4,near[2]]:[m.x,m.y,m.z];const dx=T[0]-m.x,dy=T[1]-m.y,dz=T[2]-m.z,l=Math.hypot(dx,dy,dz)||1;if(l>3){m.x+=dx/l*3*dt;m.z+=dz/l*3*dt}m.y+=clamp(dy,-2,2)*dt;if(near)m.yaw=Math.atan2(near[0]-m.x,near[2]-m.z);
  m.shoot=(m.shoot??2)-dt;if(near&&m.shoot<=0){m.shoot=1.4;mobFire(m,near);S.arrows[S.arrows.length-1].wsk=1}return true}
 if(m.t==='shulker'&&near&&nd<16){m.yaw=Math.atan2(near[0]-m.x,near[2]-m.z);m.shoot=(m.shoot??2)-dt;if(m.shoot<=0){m.shoot=3;mobFire(m,near);const a=S.arrows[S.arrows.length-1];a.lev=1;a.fb=1}return true}
 return false}
function bossLoot(m){dexBoss(m.t);if(m.t==='ice_king')kingDead(m);if(m.t==='fire_giant')giantDead(m);if(MOB[m.t]&&MOB[m.t].i2)isle2Boss(m);if(m.t==='plague_king')vilBossDead(m);if(m.t==='dragon'){S.dragonDead=1;addXp(500);banner('끝의 용을 물리쳤어요!','가운데에 돌아가는 문과 드래곤 알이 생겼어요');ed(32,31,32,B.DRAGON_EGG);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)if(a||c)ed(32+a,30,32+c,B.END_PORTAL);spawnDrop('elytra',1,32.5,33,32.5,0,4,0)}
 if(m.t==='wither'){spawnDrop('nether_star',1,m.x,m.y+.5,m.z,0,3,0);addXp(50);banner('해골 마왕을 물리쳤어요!','지옥의 별로 신호기를 만들 수 있어요')}}
// 위더 소환: 영혼 모래 T자 + 검은 해골 3개
function checkWither(x,y,z){for(const [ax,az] of [[1,0],[0,1]])for(let o=-2;o<=0;o++){const sx=x+(ax?o:0),sz=z+(az?o:0);const sk=[0,1,2].map(i=>[sx+(ax?i:0),y,sz+(az?i:0)]);if(!sk.every(([a,b2,c])=>getB(a,b2,c)===B.WITHER_SKULL))continue;
  const top=sk.map(([a,b2,c])=>[a,b2-1,c]),mid=[sk[1][0],y-2,sk[1][2]];if(!top.every(([a,b2,c])=>getB(a,b2,c)===B.SOUL_SAND)||getB(...mid)!==B.SOUL_SAND)continue;
  for(const p of [...sk,...top,mid])ed(...p,0);if(!MP.on||MP.host){const w=newMob('wither',mid[0]+.5,y-1,mid[2]+.5);S.mobs.push(w)}banner('해골 마왕이 깨어났어요!','조심하세요!');return}}
// ---------- 차원 ----------
const DIMS=['o','n','e'];
function seedOf(s){let h=7;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function genNether(seed){const w=new Uint16Array(WX*WY*WZ),r=rng(seed),I=(x,y,z)=>(y*WZ+z)*WX+x;const nz=(x,z,s)=>Math.sin(x*.17*s+seed%7)*Math.cos(z*.13*s+seed%5)+Math.sin((x+z)*.07);
 for(let x=0;x<WX;x++)for(let z=0;z<WZ;z++){const d=Math.hypot(x-32,z-32);if(d>30)continue;const h=Math.floor(20+nz(x,z,1)*4+nz(x*2,z*2,.7)*2-Math.max(0,d-22)*1.5);for(let y=8;y<=h;y++)w[I(x,y,z)]=B.NETHERRACK;if(h<17)for(let y=h+1;y<=16;y++)w[I(x,y,z)]=LAVA[0];
  if(r()<.03)w[I(x,h,z)]=B.NETHER_QUARTZ_ORE;else if(r()<.02)w[I(x,h,z)]=B.MAGMA;else if(r()<.04&&h>18)w[I(x,h,z)]=B.SOUL_SAND;  for(let y=9;y<h-1;y++)if(r()<.04)w[I(x,y,z)]=B.NETHER_QUARTZ_ORE}
 for(let k=0;k<6;k++){const x=4+Math.floor(r()*56),z=4+Math.floor(r()*56);for(let i=0;i<8;i++)w[I(x+Math.floor(r()*3),40+Math.floor(r()*4),z+Math.floor(r()*3))]=B.GLOWSTONE}
 // 지옥 요새 (다리와 방)
 const fz=12+Math.floor(r()*8);for(let x=6;x<58;x++)for(let dz=-1;dz<=1;dz++){w[I(x,26,fz+dz)]=B.NETHER_BRICKS;if(dz!==0&&x%3===0)w[I(x,27,fz+dz)]=ITEM.nether_fence.b}
 for(let x=40;x<50;x++)for(let z=fz-4;z<=fz+4;z++){w[I(x,26,z)]=B.NETHER_BRICKS;if(x===40||x===49||z===fz-4||z===fz+4)for(let y=27;y<=29;y++)w[I(x,y,z)]=B.NETHER_BRICKS}
 for(let z=fz-2;z<=fz+2;z+=2)w[I(45,27,z)]=B.SOUL_SAND;w[I(44,27,fz)]=B.STORE;return w}
function genEnd(seed){const w=new Uint16Array(WX*WY*WZ),r=rng(seed),I=(x,y,z)=>(y*WZ+z)*WX+x;
 for(let x=0;x<WX;x++)for(let z=0;z<WZ;z++){const d=Math.hypot(x-32,z-32);if(d>22)continue;const th=Math.floor((22-d)*.5+1);for(let y=30-th;y<=30;y++)w[I(x,y,z)]=B.END_STONE}
 const pillars=[];for(let i=0;i<6;i++){const a=i/6*6.283,px=Math.round(32+Math.cos(a)*14),pz=Math.round(32+Math.sin(a)*14),h=8+Math.floor(r()*8);for(let y=31;y<31+h;y++)for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)w[I(px+dx,y,pz+dz)]=B.OBSIDIAN;w[I(px,31+h,pz)]=B.BEDROCK;pillars.push([px+.5,32+h,pz+.5])}
 for(let x=31;x<=33;x++)for(let z=31;z<=33;z++)w[I(x,30,z)]=B.BEDROCK;
 for(let x=2;x<=6;x++)for(let z=30;z<=34;z++)w[I(x,24,z)]=B.OBSIDIAN;// 도착하는 곳
 return{w,pillars}}
function getWorld(d){if(S.worlds[d])return S.worlds[d];const keep=[WX,WY,WZ];setDimSize(d);const sd=seedOf(S.code+d);if(d==='n')S.worlds.n=genNether(sd);else if(d==='e'){const g=genEnd(sd);S.worlds.e=g.w;S.endPillars=g.pillars}else if(d==='b')S.worlds.b=genBoss();[WX,WY,WZ]=keep;return S.worlds[d]}
function switchDim(d,pos){if(d===S.dim)return;const from=S.dim;S.dimStore=S.dimStore||{};S.dimStore[from]={mobs:S.mobs,drops:S.drops,ents:S.ents};const st=S.dimStore[d]||{mobs:[],drops:[],ents:[]};
 const fresh=!S.worlds[d];world=getWorld(d);setDimSize(d);S.dim=d;if(from==='b'&&d!=='b'){$('ob').classList.remove('boss');revertSlick()}S.mobs=st.mobs;S.drops=st.drops;S.ents=st.ents;S.arrows=[];S.tnt=[];S.flowQ=[];S.sandQ=[];S.popQ=[];S.rsSet={};S.rsT=.2;S.ride=null;S.glide=false;
 for(let i=0,rt=rscTab();i<world.length;i++){const b=world[i];if(b&&rt[b]){const x=i%WX,z=Math.floor(i/WX)%WZ,y=Math.floor(i/(WX*WZ));S.rsSet[x+','+y+','+z]=1}}
 if(d==='e'&&fresh&&S.endPillars)for(const p of S.endPillars)S.ents.push({t:'crystal',x:p[0],y:p[1],z:p[2]});
 if(d==='e'&&!S.dragonDead&&!S.mobs.some(m=>m.t==='dragon')&&(!MP.on||MP.host))S.mobs.push(newMob('dragon',32,48,20));
 for(const c of chunks)c.dirty=true;Object.assign(PL,{x:pos[0],y:pos[1],z:pos[2],vy:0});PL.peak=PL.y;S.portT=0;S.portLock=true;
 banner(d==='n'?'지옥':d==='e'?'끝':'원래 세상',d==='n'?'용암을 조심해요! 지옥 요새에 불꽃 정령이 있어요':d==='e'?'끝의 용을 물리치면 돌아가는 문이 생겨요. 기둥 위 수정을 먼저 부숴요!':'돌아왔어요')}
function tryLightPortal(r){const sx=r.x+r.n[0],sy=r.y+r.n[1],sz=r.z+r.n[2];for(const ax of [[1,0],[0,1]]){let x=sx,y=sy,z=sz;while(y>0&&!getB(x,y-1,z))y--;if(getB(x,y-1,z)!==B.OBSIDIAN)continue;
  while(!getB(x-ax[0],y,z-ax[1])&&Math.abs(x-sx)+Math.abs(z-sz)<22){x-=ax[0];z-=ax[1]}if(getB(x-ax[0],y,z-ax[1])!==B.OBSIDIAN)continue;
  let w=0;while(!getB(x+ax[0]*w,y,z+ax[1]*w)&&w<22)w++;if(getB(x+ax[0]*w,y,z+ax[1]*w)!==B.OBSIDIAN||w<2)continue;let h=0;while(!getB(x,y+h,z)&&h<22)h++;if(getB(x,y+h,z)!==B.OBSIDIAN||h<3)continue;
  let ok=true;for(let i=0;i<w&&ok;i++){if(getB(x+ax[0]*i,y-1,z+ax[1]*i)!==B.OBSIDIAN||getB(x+ax[0]*i,y+h,z+ax[1]*i)!==B.OBSIDIAN)ok=false;for(let j=0;j<h&&ok;j++)if(getB(x+ax[0]*i,y+j,z+ax[1]*i))ok=false}
  for(let j=0;j<h&&ok;j++)if(getB(x-ax[0],y+j,z-ax[1])!==B.OBSIDIAN||getB(x+ax[0]*w,y+j,z+ax[1]*w)!==B.OBSIDIAN)ok=false;if(!ok)continue;
  for(let i=0;i<w;i++)for(let j=0;j<h;j++)ed(x+ax[0]*i,y+j,z+ax[1]*i,B.NETHER_PORTAL+(ax[0]?0:1));toast('지옥문이 열렸어요!');return true}return false}
function makePortalAt(x,z){let y=WY-6;while(y>1&&!opq(getB(x,y,z)))y--;y=Math.max(y+1,20);for(let i=-1;i<=2;i++)for(let j=-1;j<=3;j++){const edge=i===-1||i===2||j===-1||j===3;ed(x+i,y+j,z,edge?B.OBSIDIAN:B.NETHER_PORTAL)}for(let i=-2;i<=3;i++)for(let c=-2;c<=2;c++){if(!opq(getB(x+i,y-1,z+c)))ed(x+i,y-1,z+c,B.OBSIDIAN);for(let j=0;j<3;j++)if(c!==0&&getB(x+i,y+j,z+c)&&!BD[getB(x+i,y+j,z+c)].pass)ed(x+i,y+j,z+c,0)}return[x+.5,y,z+.5]}
function portalStep(dt){if(S.dead)return;if(iceGate(dt))return;S.portT=(S.portT||0);const b=getB(Math.floor(PL.x),Math.floor(PL.y+.3),Math.floor(PL.z)),d=BD[b];
 if(b===B.END_PORTAL||(d&&d.shape==='portal')){if(S.portLock)return}else{S.portLock=false}
 if(b===B.END_PORTAL){if(S.dim==='o'){getWorld('e');switchDim('e',[4.5,25,32.5])}else if(S.dim==='e'){switchDim('o',[CX+.5,CY+1,CZ+.5]);respawnQuiet()}return}
 if(d&&d.shape==='portal'){S.portT+=dt;if(S.portT>(creative()?.3:2)){const to=S.dim==='n'?'o':'n',X=Math.floor(PL.x),Z=Math.floor(PL.z);const W2=getWorld(to);let found=null;
   const Z2=DSZ(to);for(let i=0;i<W2.length&&!found;i++)if(W2[i]===B.NETHER_PORTAL||W2[i]===B.NETHER_PORTAL+1){const x=i%Z2[0],z=Math.floor(i/Z2[0])%Z2[2],y=Math.floor(i/(Z2[0]*Z2[2]));if(Math.hypot(x-X,z-Z)<20)found=[x+.5,y,z+.5]}
   switchDim(to,found||[X+.5,40,Z+.5]);if(!found){const p=makePortalAt(Math.max(4,Math.min(56,X)),Math.max(4,Math.min(58,Z)));Object.assign(PL,{x:p[0],y:p[1],z:p[2]})}}}else S.portT=0}
function useEyeOnFrame(x,y,z){const b=getB(x,y,z);if(b!==B.END_FRAME)return false;if(!creative())takeInv('ender_eye',1,S.sel);ed(x,y,z,B.END_FRAME+1);
 // 가운데 3×3이 틀 12개로 둘러싸이고 모두 눈이 있으면 열려요
 for(let cx=x-4;cx<=x+4;cx++)for(let cz=z-4;cz<=z+4;cz++){let ok=true;for(let a=-2;a<=2&&ok;a++)for(let c=-2;c<=2&&ok;c++){const edge=Math.abs(a)===2||Math.abs(c)===2,corner=Math.abs(a)===2&&Math.abs(c)===2;if(corner)continue;const bb=getB(cx+a,y,cz+c);if(edge&&bb!==B.END_FRAME+1)ok=false}
  if(ok){for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)ed(cx+a,y,cz+c,B.END_PORTAL);banner('끝 차원문이 열렸어요!','들어가면 끝의 용이 있는 끝 세상으로 가요');return true}}floatT(x+.5,y+1.2,z+.5,'순간이동의 눈을 끼웠어요','#3aa86a');return true}
function crystalHit(E){if(MP.on&&!MP.host)eqReq('del',E.id);E.gone=true;boomEffect(E.x,E.y,E.z);toast('끝 수정을 부쉈어요!')}
const CRYSTAL_MESH=v=>{G.Vox.box(v,-.35,.2,-.35,.35,.9,.35,'#e8c8ff');G.Vox.box(v,-.2,.35,-.2,.2,.75,.2,'#ff5ad8');G.Vox.box(v,-.4,0,-.4,.4,.2,.4,'#3a3a44')};
// 보스 체력 막대
function drawBoss(x){let best=null,bd=80;for(const m of mobList()){if(!MOB[m.t]||!MOB[m.t].boss)continue;const d=Math.hypot(m.x-PL.x,m.z-PL.z);if(d<bd){bd=d;best=m}}if(!best)return;const M=MOB[best.t],w=Math.min(320,VW*.6),x0=VW/2-w/2,y0=(window.__sat||0)+46;
 x.fillStyle='rgba(16,14,34,.8)';x.fillRect(x0-2,y0-2,w+4,12);x.fillStyle=best.t==='dragon'?'#c060ff':best.t==='ice_king'?'#6fd0ff':best.t==='fire_giant'?'#ff7a2a':best.t==='pharaoh'?'#f0c040':best.t==='storm_lord'?'#8fd8ff':best.t==='treant'?'#4fd060':best.t==='guardian'?'#3fd8d0':best.t==='moon_queen'?'#c898ff':best.t==='prism_lord'?'#fff2a0':'#8a8a9a';x.fillRect(x0,y0,w*Math.max(0,best.hp)/M.hp,8);x.font='700 12px Galmuri11,sans-serif';x.fillStyle='#fff';x.textAlign='center';x.fillText(M.n,VW/2,y0-5)}

function lootBoss(t){const r=n=>Math.floor(Math.random()*(n+1));return{wskel:[['coal',r(1)],['bone',r(2)],...(Math.random()<.2?[['wither_skull',1]]:[])],shulker:Math.random()<.5?[['shulker_shell',1]]:[],horse:[['leather',r(2)]],wolf:[],villager:[],wither:[],dragon:[]}[t]}
BD[B.SHULKER_BOX].d=null;
// ---------- 친구 서버: 탈것 · 표지판 · 액자 · 거치대 ----------
function decoBump(){MP.decoV=(MP.decoV||0)+1}
function syncOut(o){iceSyncOut(o);if(MP.host){o.en=(S.ents||[]).map(e=>[e.id,e.t==='cart'?0:e.t==='boat'?1:2,Math.round(e.x*20),Math.round(e.y*20),Math.round(e.z*20),Math.round((e.yaw||0)*100)]);o.dv=MP.decoV|0;
  if(MP.decoSent!==MP.decoV||!MP.decoStr){MP.decoStr={s:S.signs,f:Object.fromEntries(Object.entries(S.frames).filter(([,v])=>v).map(([k,v])=>[k,packQ(v)])),t:Object.fromEntries(Object.entries(S.stands).map(([k,v])=>[k,v.map(packQ)]))};MP.decoSent=MP.decoV}o.dc=MP.decoStr;
  o.mn=Object.fromEntries(S.mobs.filter(m=>m.name).map(m=>[m.id,m.name]))}
 else{if(S.ride&&S.ride.id&&S.ride.t!=='horse')o.rd=[S.ride.id,Math.round(S.ride.x*20),Math.round(S.ride.y*20),Math.round(S.ride.z*20),Math.round((S.ride.yaw||0)*100)];o.eq=MP.eq||[];o.dq=MP.dq||[]}}
function syncInHost(o,ap){if(Array.isArray(o.rd)){const E=S.ents.find(e=>e.id===o.rd[0]);if(E){E.x=o.rd[1]/20;E.y=o.rd[2]/20;E.z=o.rd[3]/20;E.yaw=o.rd[4]/100;E.rt=.5}}
 for(const e of Array.isArray(o.eq)?o.eq:[]){if(!Array.isArray(e)||e[0]<=(ap.eq||0))continue;ap.eq=e[0];if(e[1]==='add'&&(e[2]==='cart'||e[2]==='boat'))S.ents.push({id:++S.entId,t:e[2],x:+e[3]||0,y:+e[4]||0,z:+e[5]||0,v:0,vx:0,vz:0,ax:e[6]==='x'?'x':'z',dir:1,yaw:0});else if(e[1]==='del'){const E=S.ents.find(q=>q.id===e[2]);if(E){E.gone=true;if(E.t==='crystal')boomEffect(E.x,E.y,E.z)}}}
 for(const e of Array.isArray(o.dq)?o.dq:[]){if(!Array.isArray(e)||e[0]<=(ap.dq||0))continue;ap.dq=e[0];const [,kind,key,val]=e;if(typeof key!=='string'||key.length>20)continue;if(kind==='s')S.signs[key]=clean2(val);else if(kind==='f')S.frames[key]=unpackQ(val);else if(kind==='t'&&Array.isArray(val))S.stands[key]=val.slice(0,4).map(unpackQ);decoBump()}}
function syncInJoin(o){iceSyncIn(o);if(Array.isArray(o.en)){const T=['cart','boat','crystal'],mine=S.ride&&S.ride.t!=='horse'?S.ride:null,nx=[];
  for(const a of o.en){if(!Array.isArray(a)||!T[a[1]])continue;const old=S.ents.find(e=>e.id===a[0]);if(old&&old===mine){nx.push(old);continue}const e=old||{id:a[0]};Object.assign(e,{t:T[a[1]],tx:a[2]/20,ty:a[3]/20,tz:a[4]/20,yaw:a[5]/100,remote:1});if(e.x==null){e.x=e.tx;e.y=e.ty;e.z=e.tz}nx.push(e)}
  S.ents=nx;if(mine&&!nx.includes(mine))S.ride=null}
 if(o.dc&&typeof o.dc==='object'&&o.dv!==MP.decoIn){MP.decoIn=o.dv;S.signs=o.dc.s&&typeof o.dc.s==='object'?o.dc.s:{};S.frames={};for(const [k,v] of Object.entries(o.dc.f||{}))S.frames[k]=unpackQ(v);S.stands={};for(const [k,v] of Object.entries(o.dc.t||{}))S.stands[k]=(Array.isArray(v)?v:[]).map(unpackQ)}
 if(o.mn&&typeof o.mn==='object')for(const q of MP.mobs.values())q.name=o.mn[q.id]?clean2(o.mn[q.id]):null}
function dq(kind,key,val){if(!MP.on||MP.host){decoBump();return}MP.dq=MP.dq||[];MP.dqs=(MP.dqs||0)+1;MP.dq.push([MP.dqs,kind,key,val]);if(MP.dq.length>20)MP.dq.shift()}
function eqReq(...a){MP.eq=MP.eq||[];MP.eqs=(MP.eqs||0)+1;MP.eq.push([MP.eqs,...a]);if(MP.eq.length>20)MP.eq.shift()}
