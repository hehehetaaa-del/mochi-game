
// =====================================================================
//  원블록 업데이트: 별조각 6개 → 별 핵 → 중간 보스 「프리즘 군주」
//  파이어·사막·번개·정글·산호·달빛 섬의 보스를 쓰러트리면 별조각이 나와요.
// =====================================================================
const FRAG={fire:['불꽃','#ff7a2a'],sd:['태양','#f0c040'],st:['번개','#8fd8ff'],jg:['숲','#3fc060'],oc:['바다','#3fd8d0'],dk:['달빛','#c898ff']};
for(const k in FRAG)IT('frag_'+k,FRAG[k][0]+'의 별조각',FRAG[k][1]);
IT('star_core','별 핵','#fff2a0');
ITEM.star_crown={n:'별빛 왕관',c:'#fff2a0',kind:'armor',part:0,def:5,dur:900,trophy:1};
ITEM.star_blade={n:'별빛 검',c:'#fff2a0',kind:'sword',tier:4,dur:4000,dmg:14,mat:'sl'};
R('star_core',1,['ABC','DEF'],{A:'frag_fire',B:'frag_sd',C:'frag_st',D:'frag_jg',E:'frag_oc',F:'frag_dk'});
for(const r of RCP)if(!r.h)prepR(r);
{const fr=(x,c,a)=>{x.fillStyle=c;for(const q of a)x.fillRect(q[0],q[1],q[2],q[3])};
 for(const k in FRAG)ITEM['frag_'+k].spr=(x,it)=>{const c=it.c;fr(x,'#222a44',[[7,1,2,2],[6,3,4,3],[5,6,6,4],[4,9,8,3],[6,12,4,2]]);fr(x,c,[[7,2,2,2],[6,4,4,2],[6,6,4,4],[5,9,6,2],[6,11,4,2]]);fr(x,'#ffffff',[[7,3,1,2],[7,6,1,2]]);return true};
 ITEM.star_core.spr=x=>{fr(x,'#6a5a20',[[4,2,8,12],[2,4,12,8],[3,3,10,10]]);const cs=['#ff7a2a','#f0c040','#8fd8ff','#3fc060','#3fd8d0','#c898ff'];cs.forEach((c,i)=>fr(x,c,[[4+(i%3)*3,4+Math.floor(i/3)*4,3,4]]));fr(x,'#ffffff',[[7,7,2,2]]);return true};
 ITEM.star_crown.spr=x=>{fr(x,'#8a7a20',[[2,8,12,5]]);fr(x,'#fff2a0',[[2,7,12,5]]);for(const a of [2,6,10])fr(x,'#fff2a0',[[a,3,3,5]]);fr(x,'#ff7a2a',[[3,9,2,2]]);fr(x,'#3fc060',[[7,9,2,2]]);fr(x,'#8fd8ff',[[11,9,2,2]]);fr(x,'#ffffff',[[3,2,1,2],[7,2,1,2],[11,2,1,2]]);return true};
 ITEM.star_blade.spr=(x,it)=>{spr(x,SP.sword,Object.assign({},RAMP(it.c),{S:'#8a5a2b',T:'#5e3a1a',U:'#b07a45',G:shade(it.c,.55)}));x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,16,0,0);['#ff7a2a','#f0c040','#8fd8ff','#c898ff'].forEach((c,i,a)=>g.addColorStop(i/(a.length-1),c));x.globalAlpha=.5;x.fillStyle=g;x.fillRect(0,0,16,16);x.globalAlpha=1;x.globalCompositeOperation='source-over';return true}}
// ---------- 별조각 주기 ----------
function giveFrag(id,x,y,z){S.frag=S.frag||{};if(S.frag[id])return;S.frag[id]=1;spawnDrop('frag_'+id,1,x,y,z,.6,4,.6);toast('✨ '+FRAG[id][0]+'의 별조각을 얻었어요! 여섯 개를 모아 별 핵을 만들어요')}
const FRAG_OK={fire:()=>S.fgob&&S.fgob.staff,sd:()=>S.i2&&S.i2.sd&&S.i2.sd.boss,st:()=>S.i2&&S.i2.st&&S.i2.st.boss,jg:()=>S.i3&&S.i3.jg&&S.i3.jg.boss,oc:()=>S.i3&&S.i3.oc&&S.i3.oc.boss,dk:()=>S.i3&&S.i3.dk&&S.i3.dk.boss};
// 이미 보스를 잡은 월드 · 바닥에서 사라진 조각을 다시 챙겨 줘요
function fragTick(dt){if(!S||S.dim!=='o'||S.dead||(MP.on&&!MP.host))return;S.fragT=(S.fragT||0)-dt;if(S.fragT>0)return;S.fragT=3;S.frag=S.frag||{};if(S.fragDone)return;
 const hasCore=cnt('star_core')>0||S.mobs.some(q=>q.t==='prism_lord'&&!q.gone);
 for(const k in FRAG){if(!FRAG_OK[k]())continue;if(!S.frag[k])giveFrag(k,PL.x,PL.y+1,PL.z);else if(!hasCore&&cnt('frag_'+k)===0&&!S.drops.some(d=>d.k==='frag_'+k)&&S.fragSeen&&S.fragSeen[k]){S.fragSeen[k]=0;spawnDrop('frag_'+k,1,PL.x,PL.y+1,PL.z,.6,4,.6)}}
 S.fragSeen=S.fragSeen||{};for(const k in FRAG)if(S.frag[k]&&(cnt('frag_'+k)>0||S.drops.some(d=>d.k==='frag_'+k)))S.fragSeen[k]=1}
// ---------- 별 핵 쓰기 → 프리즘 군주 ----------
MOBT.push('prism_lord');
MOB.prism_lord={n:'프리즘 군주',hp:900,sp:2.3,xp:600,i2:1,i3:1,stay:1,boss:1,sc:2.5,hr:1.3,hc:1.9};
DEATH.prism_lord='프리즘 군주의 빛에 당했어요';
MESH.prism_lord=v=>{const bx=G.Vox.box,w='#f4f0ff',d='#3a3060';
 bx(v,-.3,0,-.2,-.06,.45,.2,d);bx(v,.06,0,-.2,.3,.45,.2,d);bx(v,-.4,.45,-.26,.4,1.05,.26,w);bx(v,-.44,.95,-.28,.44,1.1,.28,'#fff2a0');
 bx(v,-.58,.55,-.1,-.4,1.0,.1,w);bx(v,.4,.55,-.1,.58,1.0,.1,w);bx(v,-.3,1.1,-.24,.3,1.55,.24,'#e8e4ff');bx(v,-.18,1.3,.24,-.06,1.4,.25,'#1a1a1a');bx(v,.06,1.3,.24,.18,1.4,.25,'#1a1a1a');bx(v,-.14,1.33,.25,-.1,1.37,.255,'#ffffff');bx(v,.1,1.33,.25,.14,1.37,.255,'#ffffff');
 bx(v,-.3,1.55,-.24,.3,1.62,.24,'#fff2a0');const cs=['#ff7a2a','#f0c040','#8fd8ff','#3fc060','#3fd8d0','#c898ff'];cs.forEach((c,i)=>{const a=i/6*6.283;const x=Math.cos(a)*.7,z=Math.sin(a)*.7;bx(v,x-.1,1.2+((i%2)?.25:0),z-.1,x+.1,1.4+((i%2)?.25:0),z+.1,c)});
 for(let i=0;i<5;i++)bx(v,-.2+i*.1-.03,1.62,-.03,-.2+i*.1+.03,1.82-(i%2)*.1,.03,cs[i])};
function useCore(){if(S.dead||S.dim!=='o')return;if(MP.on&&!MP.host){toast('같이 하기에서는 방장이 써야 해요');return}if(S.mobs.some(q=>q.t==='prism_lord'&&!q.gone)){toast('이미 프리즘 군주가 있어요');return}if(!PL.ground){toast('땅 위에서 써 주세요');return}
 for(let tr=0;tr<30;tr++){const a=Math.random()*6.283,x=Math.floor(PL.x+Math.cos(a)*8),z=Math.floor(PL.z+Math.sin(a)*8);let y=Math.floor(PL.y)+4;while(y>PL.y-6&&!solidB(getB(x,y,z)))y--;if(!solidB(getB(x,y,z))||getB(x,y+1,z)||getB(x,y+2,z)||getB(x,y+3,z))continue;
  const m=newMob('prism_lord',x+.5,y+1,z+.5);m.keep=1;m.yaw=a+3.14;m.t0=0;const L=Math.min(5,S.chal|0);m.lv=L;S.prismL=L;m.hp=m.mhp=Math.round(900*(1+.4*L));S.mobs.push(m);S.shake=.6;snd('boom',null,m.x,m.y,m.z);for(let i=0;i<30;i++)S.parts.push({x:m.x,y:m.y+1,z:m.z,vx:(Math.random()-.5)*6,vy:Math.random()*5,vz:(Math.random()-.5)*6,t:0,c:['#ff7a2a','#f0c040','#8fd8ff','#3fc060','#3fd8d0','#c898ff'][i%6]});
  banner(L?'프리즘 군주 · 도전 '+(L+1)+'단계':'프리즘 군주',L?'더 단단하고 더 아파요! 이기면 프리즘 파편을 얻어요':'여섯 섬의 힘을 모두 써요! 빛깔마다 공격이 달라요 · 체력이 줄면 더 빨라져요');return}
 toast('주변이 너무 좁아요 · 넓은 땅에서 써 주세요')}
const EL={sd:[1,'slow','태양','#f0c040'],jg:[3,'poison','숲','#3fc060'],oc:[4,'fatigue','바다','#3fd8d0'],st:[2,'weak','번개','#8fd8ff'],dk:[5,'nausea','달빛','#c898ff']},EL_IDS=['sd','jg','oc','st','dk'];
function prismShot(m,id,aa,o){const e=EL[id],a=Object.assign({zap:e[0],fx:e[1],fm:id,sp:18,y:1.7},o||{});if(a.dmg)a.dmg+=(m.lv|0);i2Shot(m,aa,a)}
function prismAI(m,dt,near,nd){const M=MOB[m.t],p=m.hp/(m.mhp||M.hp),rage=p<.3,ph=Math.min(4,Math.floor((1-p)*5)),id=EL_IDS[ph];if(S.dim!=='o'){m.gone=true;return true}
 if(m.ph!==ph){m.ph=ph;S.shake=.4;const e=EL[id];banner('프리즘 군주 · '+e[2]+'의 빛',ph?'공격 빛깔이 바뀌었어요!':'')}
 if(rage&&!m.rage){m.rage=1;S.shake=.6;banner('프리즘 군주가 폭주해요!','모든 빛이 한꺼번에 나와요')}
 let mx=0,mz=0;if(near){[mx,mz]=i2Strafe(m,near,nd,5,10);m.yaw=Math.atan2(near[0]-m.x,near[2]-m.z);const k=rage?.65:1;
  if(nd<3.4){m.push=(m.push||0)-dt;if(m.push<=0){m.push=1.6;const l=Math.hypot(PL.x-m.x,PL.z-m.z)||1;if(l<3.6){S.hurtT=Math.min(S.hurtT,0);hurt([0,6,8][DIFF_I()]||6,'prism_lord',(PL.x-m.x)/l*2.6,(PL.z-m.z)/l*2.6);i2Fx(EL[id][1],3,id)}S.shake=.25}}
  m.fan=(m.fan??2)-dt;if(m.fan<=0){m.fan=2.2*k;const n=rage?5:3,ids=rage?EL_IDS:[id];for(let i=0;i<n;i++){const e=rage?EL_IDS[i%5]:id;prismShot(m,e,m.yaw+(i-(n-1)/2)*.2,{tg:near,dmg:[0,5,6][DIFF_I()]||5})}}
  m.rain=(m.rain??5)-dt;if(m.rain<=0){m.rain=6.5*k;const N=rage?8:5,e=EL[id];for(let i=0;i<N;i++){const a=Math.random()*6.283,d=i?1+Math.random()*5.5:0,x=near[0]+Math.cos(a)*d,z=near[2]+Math.sin(a)*d,y=Math.floor(near[1]),ei=rage?EL_IDS[i%5]:id,ee=EL[ei];S.i2fx=S.i2fx||[];S.i2fx.push({x,y,z,t:1.3,t0:1.3});shootArrow({x,y:y+17,z,vx:0,vy:-13,vz:0,own:'m',dmg:[0,5,6][DIFF_I()]||5,kb:0,ng:1,zap:ee[0],big:1,fx:ee[1],fm:ei,fxt:3,src:'prism_lord'})}}
  m.ring=(m.ring??7)-dt;if(m.ring<=0){m.ring=8.5*k;const n=rage?14:10,o=Math.random()*6.283;for(let i=0;i<n;i++)prismShot(m,rage?EL_IDS[i%5]:id,o+i/n*6.283,{sp:11,y:1.3,dmg:[0,3,4][DIFF_I()]||3})}
  m.sm=(m.sm??10)-dt;if(m.sm<=0){m.sm=12*k;if(S.mobs.filter(q=>q.boss2&&!q.gone).length<6){const at=[m.x,m.y,m.z];if(id==='sd')spawnMinions('sd',2,at);else if(id==='st')spawnMinions('st',2,at);else spawn3(id,2,at);banner('프리즘 군주가 '+EL[id][2]+' 몬스터를 불렀어요','')}}}
 i2Walk(m,dt,mx,mz,M.sp*(rage?1.25:1));if(Math.random()<dt*14)S.parts.push({x:m.x+(Math.random()-.5)*1.6,y:m.y+2.6+Math.random()*1,z:m.z+(Math.random()-.5)*1.6,vx:0,vy:1.5,vz:0,t:0,c:EL[EL_IDS[Math.floor(Math.random()*5)]][3]});return true}
function prismBoss(m){const first=!S.fragDone;S.fragDone=1;S.chal=(S.chal|0)+1;const CL=S.chal;addXp(600+150*Math.min(5,CL-1));for(const q of S.mobs)if(q.boss2)q.gone=true;S.i2fx=[];if(!creative())takeInv('star_core',1,S.sel);
 const dr=(k,n,vx,vz)=>{if(ITEM[k])spawnDrop(k,n,m.x,m.y+1.2,m.z,vx||0,4,vz||0)};if(first){dr('star_crown',1,1,0);dr('star_blade',1,-1,0)}dr('prism_shard',3,.5,.5);dr('emerald',10+3*Math.min(5,CL-1),0,1);dr('golden_apple',3,0,-1);dr('crystal',8,1,1);dr('xp_bottle',6+2*Math.min(5,CL-1),-1,-1);
 banner('프리즘 군주를 물리쳤어요!'+(first?'':' (도전 '+CL+'번째)'),first?'별빛 왕관 · 별빛 검 · 보석 · 프리즘 파편 3개!':'프리즘 파편 3개 + 에메랄드 1개로 별 핵을 또 만들 수 있어요');S.shake=.8}
