
// ================= 물약 · 양조기 · 새 몹 · 주크박스 · 소리 블록 · 차원 상자 · 표지판 · 그림 · 액자 · 갑옷 거치대 =================
const PAINT=[0,1,2,3,4,5].map(i=>tl((px,py)=>{if(px===0||py===0||px===15||py===15)return'#6b4423';const P=[
 ()=>py>9?'#4aa845':py>7?(px%4<2?'#2e7d2a':'#4aa845'):(Math.hypot(px-11,py-4)<2.2?'#ffd23f':'#7ec8ff'),
 ()=>py>10?'#2f6fd6':Math.hypot(px-8,py-11)<4?'#ff7a1a':'#ffb0c8',
 ()=>(px+py)%5<2?'#c77dff':'#2a2238',
 ()=>py>11?'#8a5a34':Math.abs(px-8)<2&&py>5?'#6b4423':Math.hypot(px-8,py-5)<3.5?'#3f9a3a':'#cfe8ff',
 ()=>Math.hypot(px-8,py-8)<5?(Math.hypot(px-6,py-7)<1||Math.hypot(px-10,py-7)<1?'#22243a':'#fff4e2'):'#ffd6e0',
 ()=>py<8?'#1a1a4a':(px*3+py)%7===0?'#ffffff':'#2a2a6a'][i];return P()}));
const flatT=c=>tl(PT.flat(c));
defShape('painting','그림','panel',{t:PAINT[0],s:PAINT[0],b:PAINT[0],h:.2},{x:{art:1,pass:1}});
defShape('item_frame','아이템 액자','panel',{t:flatT('#a0703c'),s:tl((px,py)=>(px<2||py<2||px>13||py>13)?'#a0703c':'#c9a36a'),b:flatT('#a0703c'),h:.2},{x:{small:1,pass:1}});
defShape('sign','표지판','sign',{t:flatT('#c08a50'),s:tl(PT.plank('#c08a50')),b:flatT('#c08a50'),h:.5},{tool:'axe',x:{boxes:[[.4375,0,.4375,.5625,.6,.5625],[0,.6,.4375,1,1.1,.5625]]}});
defShape('armor_stand','갑옷 거치대','stand',{t:flatT('#c08a50'),s:flatT('#c08a50'),b:flatT('#c08a50'),h:.2},{x:{pass:1,boxes:[[.125,0,.125,.875,.0625,.875],[.4375,0,.4375,.5625,.95,.5625],[.2,.7,.4375,.8,.78,.5625]]}});
for(const k of ['painting','item_frame','armor_stand'])delete ITEM[k].c;
const BREWB=defShape('brewing','양조기','brew',{t:flatT('#5a5560'),s:tl((px,py)=>px>=7&&px<=8?'#ffd23f':py>13?'#5a5560':null),b:flatT('#5a5560'),h:.5},{tool:'pick',need:1,x:{tr:1,boxes:[[.0625,0,.0625,.9375,.125,.9375],[.4375,0,.4375,.5625,.875,.5625],[.1,.125,.4,.3,.5,.6],[.7,.125,.4,.9,.5,.6]]}});
cube('jukebox','주크박스',(px,py,P)=>(px===0||py===0||px===15||py===15)?'#5e3a1c':(px>4&&px<11&&py>4&&py<11)?'#2a2a2a':P.pick(['#8a5a34','#7d4f2c']),{h:2,tool:'axe'});
cube('note_block','소리 블록',(px,py,P)=>(px>3&&px<12&&py>3&&py<12&&((px===6&&py>4&&py<10)||(py===5&&px>5&&px<10)||(px===9&&py>4&&py<10)))?'#1a1a1a':P.pick(['#8a5a34','#7d4f2c','#93602e']),{h:.8,tool:'axe'});
cube('ender_chest','차원 상자',(px,py)=>(px===0||py===0||px===15||py===15)?'#0d1a1a':(py>=6&&py<=8&&px>=6&&px<=9)?'#3aa86a':py===7?'#0d1a1a':'#1a2a30',{h:22,tool:'pick',need:1,drop:'obsidian',x:{dn:8}});
cube('redstone_lamp','붉은 램프',(px,py,P)=>(px+py)%4===0?'#6a3a1a':P.pick(['#8a5a2a','#7a4a20']),{h:.3});
ITEM.armor_stand.n='갑옷 거치대';
R('brewing',1,['.B.','CCC'],{B:'blaze_rod',C:'cobble'});R('jukebox',1,['PPP','PDP','PPP'],{P:'planks4',D:'crystal'});R('note_block',1,['PPP','PRP','PPP'],{P:'planks4',R:'redstone'});R('ender_chest',1,['OOO','OEO','OOO'],{O:'obsidian',E:'ender_eye'});R('redstone_lamp',1,['.R.','RGR','.R.'],{R:'redstone',G:'glowstone'});
IT('rabbit_foot','토끼 발','#e8d8b8');
// ---------- 음반 ----------
const DISCS=[['plaza','광장'],['cave','수정 동굴'],['castle','성벽'],['tag','술래잡기'],['jump','점프 타워'],['kart0','카트 1'],['kart1','카트 2'],['kart2','카트 3'],['kart3','카트 4'],['curl','컬링'],['balloon','풍선'],['draw','그림'],['oneblock','원블록 낮'],['obnight','원블록 밤']];
const DCOL=['#ff3d8b','#3aafd9','#ffd23f','#5fd36a','#c77dff','#ff7a1a','#7ec8ff','#e8e8f0','#a0503a','#2ad86a','#ff9ab0','#6ff3ff','#ffe08a','#3a3a8a'];
DISCS.forEach(([s2,n],i)=>{ITEM['disc_'+s2]={n:'음반 ('+n+')',c:DCOL[i],disc:s2,kind:'disc'}});ITEM.jukebox_disc={n:'음반 (아무 곡)',c:'#2a2a2a',disc:'?',kind:'disc'};
// ---------- 물약 ----------
const FX={speed:['신속','#7cafc6',[180,480,90]],slow:['감속','#5a6c81',[90,240,20]],strength:['힘','#c83a2a',[180,480,90]],weak:['나약함','#484d48',[90,240]],heal:['치유','#f82423'],harm:['피해','#430a09'],
 regen:['재생','#cd5cab',[45,90,22]],poison:['독','#4e9331',[45,90,21]],fire_res:['화염 저항','#e49a3a',[180,480]],night:['야간 투시','#1f1fa1',[180,480]],invis:['투명','#7f8392',[180,480]],jump:['도약','#22ff4c',[180,480,90]],water_breath:['수중 호흡','#2e5299',[180,480]]};
const POT=(k,n,c,o)=>{ITEM['potion_'+k]={n,c,kind:'potion',...o};if(o&&o.fx)ITEM['splash_'+k]={n:'던지는 '+n,c,kind:'splash',thr:'splash_'+k,...o}};
POT('water','물병','#3478e0',{});POT('awkward','이상한 물약','#3478e0',{});POT('mundane','평범한 물약','#3478e0',{});POT('thick','진한 물약','#3478e0',{});
for(const [fx,[n,c,du]] of Object.entries(FX)){POT(fx,n+' 물약',c,{fx,lv:1,du:du?du[0]:0});if(du&&du[1])POT(fx+'_long',n+' 물약 (길게)',c,{fx,lv:1,du:du[1]});if(!du||du[2])POT(fx+'_2',n+' 물약 II',c,{fx,lv:2,du:du?du[2]:0})}
delete ITEM.splash_water;
const BREWR={water:{nether_wart:'awkward',fermented_eye:'weak',redstone:'mundane',glowstone_dust:'thick'},awkward:{sugar:'speed',magma_cream:'fire_res',glistering_melon:'heal',spider_eye:'poison',ghast_tear:'regen',blaze_powder:'strength',golden_carrot:'night',rabbit_foot:'jump',pufferfish:'water_breath'}};
const CORRUPT={speed:'slow',jump:'slow',heal:'harm',poison:'harm',night:'invis'};
function brewOut(pk,ing){const m=/^(potion|splash)_(.+)$/.exec(pk||'');if(!m)return null;const [,kind,base]=m;
 if(ing==='gunpowder')return kind==='potion'&&ITEM['splash_'+base]?'splash_'+base:null;
 const fx=base.replace(/_long$|_2$/,'');let out=null;
 if(BREWR[base]&&BREWR[base][ing])out=BREWR[base][ing];
 else if(ing==='fermented_eye'&&CORRUPT[fx])out=CORRUPT[fx];
 else if(ing==='redstone'&&FX[fx]&&base===fx&&ITEM['potion_'+fx+'_long'])out=fx+'_long';
 else if(ing==='glowstone_dust'&&FX[fx]&&base===fx&&ITEM['potion_'+fx+'_2'])out=fx+'_2';
 if(!out)return null;return kind+'_'+out}
const BREW_ING=new Set(['nether_wart','fermented_eye','redstone','glowstone_dust','gunpowder','sugar','magma_cream','glistering_melon','spider_eye','ghast_tear','blaze_powder','golden_carrot','rabbit_foot','pufferfish']);
function applyFx(fx,lv,du){if(creative()&&fx==='harm')return;if(fx==='heal'){S.hp=Math.min(20,S.hp+4*2**(lv-1));floatT(PL.x,PL.y+1.5,PL.z,'치유!','#ff8a9a');return}if(fx==='harm'){S.hurtT=0;hurt(6*2**(lv-1),'magic');return}
 const cur=S.fx[fx];if(!cur||cur.lv<lv||cur.t<du)S.fx[fx]={t:du,lv};floatT(PL.x,PL.y+1.5,PL.z,FX[fx][0]+(lv>1?' II':''),FX[fx][1])}
function drink(k){const it=ITEM[k];S.slots[S.sel]=creative()?S.slots[S.sel]:{k:'glass_bottle',n:1};S.invV++;if(it.fx)applyFx(it.fx,it.lv,it.du);else floatT(PL.x,PL.y+1.4,PL.z,'꿀꺽','#cfe8ff');
 for(let i=0;i<8;i++)S.parts.push({x:PL.x,y:PL.y+.8,z:PL.z,vx:(Math.random()-.5)*2,vy:1+Math.random()*2,vz:(Math.random()-.5)*2,t:0,c:it.c})}
function splashAt(k,x,y,z){const it=ITEM[k];if(!it||!it.fx)return;for(let i=0;i<24;i++)S.parts.push({x,y:y+.3,z,vx:(Math.random()-.5)*6,vy:Math.random()*4,vz:(Math.random()-.5)*6,t:0,c:it.c});
 if(Math.hypot(PL.x-x,PL.y-y,PL.z-z)<4)applyFx(it.fx,it.lv,Math.round((it.du||0)*.75));
 if(it.fx==='harm'||it.fx==='heal')for(const m of mobList())if(Math.hypot(m.x-x,m.y-y,m.z-z)<4&&!MOB[m.t].pass&&it.fx==='harm'){if(MP.on&&!MP.host)MP.hq.push([++MP.hseq,m.id,6*it.lv,0,0]);else hitMob(m,6*it.lv,0,0,MP.me)}}
function fxStep(dt){if(!S.fx)return;for(const [fx,e] of Object.entries(S.fx)){e.t-=dt;if(e.t<=0){delete S.fx[fx];continue}e.a=(e.a||0)+dt;
  if(fx==='regen'&&e.a>=2.5/e.lv){e.a=0;if(S.hp<20)S.hp=Math.min(20,S.hp+1)}
  if(fx==='poison'&&e.a>=1.25/e.lv){e.a=0;if(S.hp>1&&!creative()){S.hp-=1;S.flash=.2}}
  if(fx==='hunger'){exhaust(dt*.5)}}}
const fxLv=f=>(S.fx&&S.fx[f]&&S.fx[f].lv)|0;
function drawFx(x){if(!S.fx)return;let i=0;x.font='700 11px Galmuri11,sans-serif';x.textAlign='right';for(const [fx,e] of Object.entries(S.fx)){const N=FX[fx]?FX[fx][0]:fx==='hunger'?'배고픔':fx,mm=Math.floor(e.t/60),ss=String(Math.floor(e.t%60)).padStart(2,'0'),t=`${N}${e.lv>1?' II':''} ${mm}:${ss}`;
  x.fillStyle='rgba(16,14,34,.7)';const w=x.measureText(t).width+12;x.fillRect(VW-w-10,(window.__sat||0)+64+i*18,w,16);x.fillStyle=FX[fx]?FX[fx][1]:'#c8a030';x.fillRect(VW-w-10,(window.__sat||0)+64+i*18,3,16);x.fillStyle='#fff';x.fillText(t,VW-14,(window.__sat||0)+76+i*18);i++}x.textAlign='center'}
// ---------- 양조기 ----------
function brewOf(){if(!S.ui||S.ui.kind!=='brew')return null;return S.brew[S.ui.fk]||(S.brew[S.ui.fk]={b:[null,null,null],i:null,f:null,fuel:0,prog:0})}
function brewStep(dt){for(const [k,Bw] of Object.entries(S.brew||{})){const outs=Bw.i?Bw.b.map(q=>q?brewOut(q.k,Bw.i.k):null):[];const can=outs.some(Boolean);
  if(can&&Bw.fuel<=0&&Bw.f){Bw.fuel=20;Bw.f.n--;if(Bw.f.n<=0)Bw.f=null;S.invV++}
  if(can&&Bw.fuel>0){Bw.prog+=dt;if(Bw.prog>=6){Bw.prog=0;Bw.fuel--;Bw.b=Bw.b.map((q,i)=>outs[i]?{k:outs[i],n:1}:q);Bw.i.n--;if(Bw.i.n<=0)Bw.i=null;S.invV++}}else Bw.prog=0}}
// ---------- 차원 상자 (모든 월드에서 같이 써요) ----------
const ENDER_KEY=()=>'mochi_ender_'+((G.account&&G.account.id)||'guest');
function enderInv(){if(S.ender)return S.ender;let a=[];try{a=JSON.parse(localStorage.getItem(ENDER_KEY())||'[]')}catch(e){}return S.ender=[...Array(27).keys()].map(i=>unpackQ(a[i]))}
function enderSave(){if(S.ender)try{localStorage.setItem(ENDER_KEY(),JSON.stringify(S.ender.map(packQ)))}catch(e){}}
// ---------- 주크박스 · 소리 블록 ----------
function useJukebox(x,y,z){const key=x+','+y+','+z,cur=S.jukes[key];if(cur){S.jukes[key]=null;spawnDrop(cur,1,x+.5,y+1.2,z+.5,0,3,0);S.disc=null;toast('음반을 꺼냈어요');return}
 const k=held(),it=k&&ITEM[k];if(!it||!it.disc){toast('음반을 들고 눌러요');return}takeInv(k,1,S.sel);S.jukes[key]=k;const songs=DISCS.map(d=>d[0]);S.disc=it.disc==='?'?songs[Math.floor(Math.random()*songs.length)]:it.disc;if(G.Music&&!G.Music.on)toast('메뉴에서 음악을 켜면 들려요');else toast('♪ 음반을 틀었어요')}
const INSTR=b=>{const d=BD[b];if(!d)return'triangle';if(KIND[b]==='pick')return'square';if(b===B.SAND||b===B.GRAVEL)return'sawtooth';if(d.tr)return'sine';return'triangle'};
function playNote(x,y,z){const key=x+','+y+','+z;S.notes[key]=((S.notes[key]??-1)+1)%25;const p=S.notes[key];if(G.Music&&G.Music.beep)G.Music.beep(185*2**(p/12),.6,INSTR(getB(x,y-1,z)));S.fl.push({x:x+.5,y:y+1.2,z:z+.5,text:'♪',col:`hsl(${p*14},90%,65%)`,t:0})}
// ---------- 표지판 · 액자 · 거치대 ----------
function editSign(key){openPanel('obsign','표지판 글씨','<input id="obSignT" class="tin" maxlength="24" style="width:100%" placeholder="여기에 글씨를 써요"><div class="btns"><button class="pb main" id="obSignOk">다 썼어요</button></div>',p=>{const t=$('obSignT');t.value=S.signs[key]||'';setTimeout(()=>t.focus(),50);$('obSignOk').onclick=()=>{S.signs[key]=clean2(t.value);dq('s',key,S.signs[key]);closePanel()}})}
const clean2=v=>String(v||'').replace(/[<>&"']/g,'').slice(0,24);
function useFrame(x,y,z){const key=x+','+y+','+z,cur=S.frames[key],k=held();if(cur){S.frames[key]=null;spawnDrop(cur.k,1,x+.5,y+.6,z+.5,0,2,0,cur.d,.3,cur.e);dq('f',key,0);return}if(!k)return;const q=S.slots[S.sel];S.frames[key]={k:q.k,n:1,d:q.d,e:q.e};if(!creative()){q.n--;if(q.n<=0)S.slots[S.sel]=null}S.invV++;dq('f',key,packQ(S.frames[key]))}
function useStand(x,y,z){const key=x+','+y+','+z,cur=S.stands[key]||(S.stands[key]=[null,null,null,null]),k=held(),it=k&&ITEM[k];
 if(it&&it.kind==='armor'){const old=cur[it.part];cur[it.part]=S.slots[S.sel];S.slots[S.sel]=old;S.invV++;dq('t',key,cur.map(packQ));return}const i=cur.findIndex(Boolean);if(i>=0){giveQ(cur[i]);cur[i]=null;dq('t',key,cur.map(packQ))}}
const STAND_MESH=(parts)=>v=>{const bx=G.Vox.box;const col=k=>ITEM[k]?ITEM[k].c:'#888';if(parts[0])bx(v,-.2,.95,-.2,.2,1.3,.2,col(parts[0].k));if(parts[1])bx(v,-.28,.55,-.14,.28,.95,.14,col(parts[1].k));if(parts[2])bx(v,-.22,.25,-.12,.22,.55,.12,col(parts[2].k));if(parts[3])bx(v,-.22,.05,-.13,.22,.2,.13,col(parts[3].k))};
function drawDeco(x,m){x.font='700 11px Galmuri11,sans-serif';for(const [k,t] of Object.entries(S.signs||{})){if(!t)continue;const [X,Y,Z]=k.split(',').map(Number);if(getB(X,Y,Z)!==B.SIGN){delete S.signs[k];continue}const s2=project(m,[X+.5,Y+.86,Z+.5]);if(!s2||s2[2]>12)continue;
  const w=x.measureText(t).width+10;x.fillStyle='rgba(60,38,18,.85)';x.fillRect(s2[0]-w/2,s2[1]-9,w,16);x.fillStyle='#fff4e2';x.fillText(t,s2[0],s2[1]+3)}
 for(const [k,q] of Object.entries(S.frames||{})){if(!q)continue;const [X,Y,Z]=k.split(',').map(Number),b=getB(X,Y,Z),d=BD[b];if(!d||d.shape!=='panel'){delete S.frames[k];continue}const [dx,dz]=DIRS[d.st];const s2=project(m,[X+.5-dx*.4,Y+.5,Z+.5-dz*.4]);if(!s2||s2[2]>14)continue;const sz=.5*VH/1.29/s2[2],img=iconImg(q.k);if(img.complete)x.drawImage(img,s2[0]-sz/2,s2[1]-sz/2,sz,sz)}}
// ---------- 새 몹 ----------
MOBT.push('zombie','rabbit','squid','blaze','magma_cube','enderman','ghast');
Object.assign(MOB,{zombie:{n:'좀비',hp:20,sp:1.6,dmg:[0,2,3],xp:5},rabbit:{n:'토끼',hp:3,sp:2.2,pass:1},squid:{n:'오징어',hp:10,sp:1,pass:1,water:1},blaze:{n:'불꽃 정령',hp:20,sp:1.5,xp:10,fly:1,fire:1,stay:1},
 magma_cube:{n:'마그마 슬라임',hp:16,sp:2.6,dmg:[0,3,4],xp:4,stay:1},enderman:{n:'그림자 키다리',hp:40,sp:2.8,dmg:[0,4,7],xp:5,neutral:1,stay:1},ghast:{n:'눈물 유령',hp:10,sp:1,xp:5,fly:1,fire:1,big:1,stay:1}});
Object.assign(MESH,{zombie:v=>{const bx=G.Vox.box,c='#9ab0a0';bx(v,-.36,.06,-.3,.36,.62,.3,c);bx(v,-.3,.62,-.25,.3,.72,.25,c);bx(v,-.36,0,-.3,.36,.18,.3,'#5a4a7a');bx(v,-.5,.38,-.1,-.36,.48,.4,c);bx(v,.36,.38,-.1,.5,.48,.4,c);
  bx(v,-.2,.38,.3,-.1,.48,.31,'#2a1a1a');bx(v,.1,.38,.3,.2,.48,.31,'#2a1a1a');for(let i=0;i<4;i++)bx(v,-.15+i*.08,.24,.3,-.11+i*.08,.3,.31,'#2a1a1a')},
 rabbit:v=>{const bx=G.Vox.box,c='#c8a87a';bx(v,-.15,0,-.2,.15,.25,.15,c);bx(v,-.11,.15,.1,.11,.35,.3,c);bx(v,-.08,.35,.12,-.03,.6,.17,c);bx(v,.03,.35,.12,.08,.6,.17,c);bx(v,-.07,.26,.3,-.03,.3,.31,'#1a1a1a');bx(v,.03,.26,.3,.07,.3,.31,'#1a1a1a');bx(v,-.05,.08,-.26,.05,.18,-.2,'#ffffff')},
 squid:v=>{const bx=G.Vox.box,c='#3a4a8a';bx(v,-.3,.3,-.3,.3,.9,.3,c);for(let i=0;i<8;i++){const a=i/8*6.283;bx(v,Math.sin(a)*.22-.04,0,Math.cos(a)*.22-.04,Math.sin(a)*.22+.04,.32,Math.cos(a)*.22+.04,'#2a3a6a')}bx(v,-.2,.6,.3,-.1,.7,.31,'#ffffff');bx(v,.1,.6,.3,.2,.7,.31,'#ffffff')},
 blaze:v=>{const bx=G.Vox.box;bx(v,-.25,.6,-.25,.25,1.1,.25,'#ffb030');bx(v,-.15,.8,.25,-.05,.9,.26,'#3a1a0a');bx(v,.05,.8,.25,.15,.9,.26,'#3a1a0a');for(let i=0;i<6;i++){const a=i/6*6.283;bx(v,Math.sin(a)*.45-.05,.1+(i%2)*.2,Math.cos(a)*.45-.05,Math.sin(a)*.45+.05,.5+(i%2)*.2,Math.cos(a)*.45+.05,'#ffd23f')}},
 magma_cube:v=>{const bx=G.Vox.box;bx(v,-.4,0,-.4,.4,.7,.4,'#5a1a0a');for(let i=0;i<4;i++)bx(v,-.41,.1+i*.15,-.41,.41,.14+i*.15,.41,'#ff8a1a');bx(v,-.25,.4,.4,-.1,.52,.41,'#ffe03a');bx(v,.1,.4,.4,.25,.52,.41,'#ffe03a')},
 enderman:v=>{const bx=G.Vox.box,c='#1a1a24';bx(v,-.22,1.2,-.22,.22,1.62,.22,c);bx(v,-.18,1.35,.22,-.06,1.4,.23,'#c060ff');bx(v,.06,1.35,.22,.18,1.4,.23,'#c060ff');bx(v,-.18,.7,-.1,.18,1.2,.1,c);
  bx(v,-.14,0,-.05,-.06,.7,.05,c);bx(v,.06,0,-.05,.14,.7,.05,c);bx(v,-.28,.35,-.05,-.2,1.18,.05,c);bx(v,.2,.35,-.05,.28,1.18,.05,c)},
 ghast:v=>{const bx=G.Vox.box;bx(v,-.7,.6,-.7,.7,2,.7,'#f4f4f8');bx(v,-.4,1.3,.7,-.2,1.4,.71,'#3a3a44');bx(v,.2,1.3,.7,.4,1.4,.71,'#3a3a44');bx(v,-.2,1,.7,.2,1.1,.71,'#3a3a44');bx(v,-.4,1.1,.7,-.3,1.3,.71,'#c8e0ff');
  for(let i=0;i<9;i++)bx(v,-.5+(i%3)*.45,0,-.5+Math.floor(i/3)*.45,-.42+(i%3)*.45,.6,-.42+Math.floor(i/3)*.45,'#e8e8f0')}});
Object.assign(DEATH,{zombie:'좀비에게 당했어요',blaze:'불꽃 정령의 불덩이에 맞았어요',magma_cube:'마그마 슬라임에게 당했어요',enderman:'그림자 키다리에게 당했어요',ghast:'눈물 유령의 불덩이에 맞았어요',magic:'마법에 당했어요',fire:'불에 탔어요'});
function mobFire(m,tg){const o=[m.x,m.y+(MOB[m.t].big?1.2:.9),m.z],dx=tg[0]-o[0],dy=tg[1]+.6-o[1],dz=tg[2]-o[2],d=Math.hypot(dx,dy,dz)||1,blk=ray(o,[dx/d,dy/d,dz/d],d);if(blk&&blk.t<d-.6)return;const sp=12;
 shootArrow({x:o[0]+dx/d*.8,y:o[1]+dy/d*.8,z:o[2]+dz/d*.8,vx:dx/d*sp,vy:dy/d*sp,vz:dz/d*sp,own:'m',dmg:[0,4,6][DIFF_I()],kb:1,fb:MOB[m.t].big?2:1,src:m.t})}
function lootExtra(t){const r=n=>Math.floor(Math.random()*(n+1));return{zombie:[['rotten_flesh',r(2)],...(Math.random()<.03?[[['carrot','potato','iron'][r(2)],1]]:[])],rabbit:[['raw_rabbit',r(1)],['rabbit_hide',r(1)],...(Math.random()<.1?[['rabbit_foot',1]]:[])],squid:[['ink_sac',1+r(2)]],
 blaze:[['blaze_rod',r(1)]],magma_cube:[['magma_cream',r(1)]],enderman:[['ender_pearl',r(1)]],ghast:[['ghast_tear',r(1)],['gunpowder',r(2)]]}[t]}
for(const r of RCP)if(!r.size)prepR(r);
