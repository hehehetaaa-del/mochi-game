
// =====================================================================
//  원블록 업데이트: 파이어 섬 · 화산 도깨비 · 화염 거인(보스) · 불씨 장비 · 화염 지팡이 · 불꽃 고추
// =====================================================================
// ---------- 새 블록 ----------
const tFire={
 scorch:tl((px,py,P)=>{const v=fbm(px,py,131),c=vhash(px>>1,py>>1,132);return c<.05?'#ff7a1a':c<.09?'#c8400e':palQ(v,['#2a2226','#352a2c','#3f3134','#241c20'])}),
 ash:tl((px,py,P)=>{const v=fbm(px,py,133);return vhash(px,py,134)<.06?'#e8e0d8':palQ(v,['#6f6a6a','#7c7676','#8a8282','#625c5e'])}),
 ore:tl((px,py,P)=>{const d=vhash(px>>1,py>>1,135);return d<.16?(vhash(px,py,136)<.5?'#ffb030':'#ff6a1a'):palQ(fbm(px,py,137),['#5a5258','#666068','#4e4850'])}),
 primal:tl((px,py,P)=>{const v=fbm(px,py,138);return(px+py*3)%11===0?'#7a1a10':palQ(v,['#2c1414','#381a18','#24100f','#40201c'])}),
 primalLit:tl((px,py,P)=>{const d=Math.hypot(px-7.5,py-7.5);return d<3?'#fff0a0':d<5?'#ff9a2a':palQ(fbm(px,py,139),['#381a18','#2c1414','#40201c'])}),
 burn:tl((px,py,P)=>{const v=(Math.sin(px*.9+py*.4)+Math.sin(py*1.1-px*.3)+2)/4;return v>.78?'#fff0a0':v>.55?'#ffb030':v>.3?'#ff6a1a':'#c8300e'}),
 portal:tl((px,py,P)=>{const a=Math.atan2(py-7.5,px-7.5),r=Math.hypot(px-7.5,py-7.5),v=(Math.sin(a*3-r*.9)+1)/2;return v>.75?'#fff4c0':v>.45?'#ffb030':v>.2?'#ff5a1a':'#a8200e'}),
 emberB:tl((px,py,P)=>{const e=px===0||py===0||px===15||py===15;if(e)return'#8a2a0a';return palQ(fbm(px,py,140),['#ff6a1a','#ff8a2a','#ffb030','#e8500e'])})
};
defB('scorched_rock','그을린 바위',{all:tFire.scorch,h:2.2,tool:'pick',need:1});
defB('ash_block','화산재',{all:tFire.ash,h:.6,tool:'shovel'});
defB('ember_ore','불씨 광석',{all:tFire.ore,h:4,tool:'pick',need:3,drop:'ember',light:1});
defB('ember_block','불씨 블록',{all:tFire.emberB,h:3,tool:'pick',need:1,light:1});
defB('primal_basalt','태초의 현무암',{all:tFire.primal,h:999999,drop:null,x:{unb:1}});
defB('primal_basalt_lit','빛나는 태초의 현무암',{all:tFire.primalLit,h:999999,drop:null,light:1,x:{unb:1}});
defB('burning_floor','타오르는 바닥',{all:tFire.burn,h:999999,drop:null,light:1,x:{unb:1,burn:1}});
defB('fire_portal','불꽃 포탈',{all:tFire.portal,h:999999,drop:null,light:1,pass:1,x:{unb:1}});
LIGHT_LV.primal_basalt_lit=15;LIGHT_LV.fire_portal=13;LIGHT_LV.burning_floor=12;LIGHT_LV.ember_block=11;LIGHT_LV.ember_ore=6;
for(const k of ['primal_basalt','primal_basalt_lit','burning_floor','fire_portal'])delete ITEM[k];
// ---------- 새 물건 ----------
IT('ember','불씨 조각','#ff8a2a');
IT('fire_pepper','불꽃 고추','#ff3a1a',{food:3,heal:3});
ITEM.giant_horns={n:'화염 거인의 뿔 투구',c:'#ff6a1a',kind:'armor',part:0,def:4,dur:700,trophy:1};
ITEM.fire_staff={n:'화염 지팡이',c:'#ff6a1a',kind:'bow',firestaff:1};
FX.burn=['불붙음','#ff6a1a'];
const FRC='#ff7a2a';
gearSet('fr','불씨',FRC,10,9,2600,[3,8,6,3],40,{fire:1});
for(const [k,p] of [['pick_fr',['MMM','.S.','.S.']],['axe_fr',['MM','MS','.S']],['shovel_fr',['M','S','S']],['sword_fr',['M','M','S']]])R(k,1,p,{M:'ember',S:'stick'});
R('helm_fr',1,['MMM','M.M'],{M:'ember'});R('chest_fr',1,['M.M','MMM','MMM'],{M:'ember'});R('legs_fr',1,['MMM','M.M','M.M'],{M:'ember'});R('feet_fr',1,['M.M','M.M'],{M:'ember'});
R('ember_block',1,['EEE','EEE','EEE'],{E:'ember'});SL('ember',9,['ember_block']);
R('fire_staff',1,['..E','.B.','B..'],{E:'ember_block',B:'blaze_rod'});
for(const r of RCP)if(!r.h)prepR(r);
// 아이콘
{const STK={S:'#8a5a2b',T:'#5e3a1a',U:'#b07a45'};
 const frPaint=x=>{x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,16,0,0);['#c8300e','#ff6a1a','#ffb030','#fff0a0'].forEach((c,i,a)=>g.addColorStop(i/(a.length-1),c));x.globalAlpha=.45;x.fillStyle=g;x.fillRect(0,0,16,16);x.globalAlpha=1;x.globalCompositeOperation='source-over'};
 for(const t of ['pick','axe','shovel','sword'])ITEM[t+'_fr'].spr=(x,it)=>{spr(x,SP[t],Object.assign({},RAMP(it.c),STK,{G:shade(it.c,.55)}));frPaint(x);return true};
 ARM_P.forEach(([p],i)=>{ITEM[p+'_fr'].spr=(x,it)=>{spr(x,SP[['helm','chest','legs','feet'][i]],RAMP(it.c));frPaint(x);return true}});
 ITEM.ember.spr=x=>{spr(x,SP.shard,RAMP('#ff8a2a'));return true};
 ITEM.fire_pepper.spr=x=>{x.fillStyle='#3a8a2a';x.fillRect(7,1,2,3);x.fillRect(9,2,2,1);x.fillStyle='#c81a0e';x.fillRect(5,4,6,4);x.fillRect(6,8,5,3);x.fillRect(7,11,3,2);x.fillRect(8,13,2,2);x.fillStyle='#ff5a3a';x.fillRect(6,5,2,4);x.fillStyle='#ffd0a0';x.fillRect(6,5,1,1);return true};
 ITEM.fire_staff.spr=x=>{x.fillStyle='#5e3a1a';for(let i=0;i<10;i++)x.fillRect(2+i,13-i,2,2);x.fillStyle='#ffb030';x.fillRect(11,2,4,4);x.fillStyle='#ff5a1a';x.fillRect(12,1,2,1);x.fillRect(10,3,1,2);x.fillRect(15,3,1,2);x.fillRect(12,6,2,1);x.fillStyle='#fff0a0';x.fillRect(12,3,2,2);return true};
 ITEM.giant_horns.spr=x=>{x.fillStyle='#3a2226';x.fillRect(3,5,10,9);x.fillStyle='#ff6a1a';x.fillRect(3,5,10,2);x.fillStyle='#e8d8c0';x.fillRect(1,1,2,5);x.fillRect(13,1,2,5);x.fillRect(0,0,2,2);x.fillRect(14,0,2,2);x.fillStyle='#ffb030';x.fillRect(5,9,2,2);x.fillRect(9,9,2,2);x.fillStyle='#7a1a10';x.fillRect(6,12,4,1);return true};
}
function frSet(){return gearSetCount('fr')}
// 불꽃 고추: 먹으면 잠깐 화염 저항 · 몸이 후끈!
const _eatSp=eatSpecial;eatSpecial=function(k){_eatSp(k);if(k==='fire_pepper'){S.fx.fire_res={t:90,lv:1};S.fx.speed={t:20,lv:1};floatT(PL.x,PL.y+1.9,PL.z,'맵다! 화염 저항','#ff6a1a')}};
// 불붙음 (플레이어): 1초마다 1씩 · 불씨 갑옷 2개면 짧게, 4개면 안 붙어요 · 물에 들어가면 꺼져요
function setBurn(t){if(fxLv('fire_res')||frSet()>=4)return;const du=frSet()>=2?t/2:t;S.fx.burn={t:Math.max((S.fx.burn&&S.fx.burn.t)||0,du),lv:1}}
function burnTick(dt){if(frSet()>=4&&S.dim!=='n'){S.fx.fire_res={t:Math.max(1.5,(S.fx.fire_res&&S.fx.fire_res.t)||0),lv:1}}
 if(S.fx.burn){if(fxLv('fire_res')){delete S.fx.burn}else{S.burnA=(S.burnA||0)+dt;if(S.burnA>=1){S.burnA=0;S.hurtT=Math.min(S.hurtT,0);hurt(1,'fire');for(let i=0;i<6;i++)S.parts.push({x:PL.x,y:PL.y+.3+Math.random()*1.2,z:PL.z,vx:(Math.random()-.5),vy:1.5+Math.random(),vz:(Math.random()-.5),t:0,c:i%2?'#ffb030':'#ff5a1a'})}}}
 // 몬스터 불붙음 (화염 지팡이)
 if(MP.on&&!MP.host)return;for(const m of S.mobs){if(!(m.burnT>0))continue;m.burnT-=dt;m.burnA=(m.burnA||0)+dt;if(Math.random()<dt*8)S.parts.push({x:m.x+(Math.random()-.5)*.6,y:m.y+Math.random()*1.4,z:m.z+(Math.random()-.5)*.6,vx:0,vy:1.5,vz:0,t:0,c:'#ff8a2a'});
  if(m.burnA>=1&&!(MOB[m.t]&&MOB[m.t].fi)){m.burnA=0;if(m.hp<=2){m.hurt=0;hitMob(m,2,0,0,MP.me)}else{m.hp-=2;m.hurt=.3}}}}

// ================= 파이어 섬 =================
const FCX=CX+115,FCZ=CZ-115,FIR=60,FTOP=32,FDEP=28,FGEN=1,VOLR=17,VOLH=12;// 아이스 섬 · 마을과 떨어진 곳 · 원블록에서 섬 끝까지 약 100칸
const inFire=(x,z)=>Math.hypot(x-FCX,z-FCZ)<=FIR;
const volH=d=>d>=VOLR?0:Math.max(0,Math.round(VOLH*(1-d/VOLR)**.9));// 화산 높이 (가운데로 갈수록 높아요 · 한 칸씩이라 걸어서 올라가요)
const CRAT=4;// 분화구 반지름
function genFire(w,seed){const r=rng(seed^0xf1e),I=(x,y,z)=>(y*OWZ+z)*OWX+x,put=(x,y,z,b,force)=>{if(x<0||y<0||z<0||x>=OWX||y>=64||z>=OWZ)return;const i=I(x,y,z);if(force||!w[i])w[i]=b};
 const chests=[];
 // 섬: 위는 화산재와 그을린 바위, 아래는 둥글게 (바닥에는 마그마)
 for(let x=FCX-FIR;x<=FCX+FIR;x++)for(let z=FCZ-FIR;z<=FCZ+FIR;z++){const d=Math.hypot(x-FCX,z-FCZ);if(d>FIR)continue;const dep=Math.max(1,Math.floor(FDEP*Math.sqrt(Math.max(0,1-(d/FIR)**2)))),vh=volH(d),top=FTOP+vh;
  for(let y=FTOP-dep;y<=top;y++){const fromTop=top-y,fromBot=y-(FTOP-dep);let b=fromTop===0?(vh>0||vhash(x,z,141)<.45?B.SCORCHED_ROCK:B.ASH_BLOCK):fromTop<=2?B.SCORCHED_ROCK:fromBot<=1?B.MAGMA:B.STONE;put(x,y,z,b)}}
 // 분화구: 가운데를 파내고 바닥에 포탈 (보스방으로)
 const ct=FTOP+VOLH-3;
 for(let x=FCX-CRAT-1;x<=FCX+CRAT+1;x++)for(let z=FCZ-CRAT-1;z<=FCZ+CRAT+1;z++){const d=Math.hypot(x-FCX,z-FCZ);if(d>CRAT+.5)continue;for(let y=ct+1;y<=FTOP+VOLH+1;y++)put(x,y,z,0,true);put(x,ct,z,B.OBSIDIAN,true)}
 for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(FCX+a,ct,FCZ+c,B.FIRE_PORTAL,true);
 for(const [a,c] of [[-3,-3],[3,-3],[-3,3],[3,3]].map(([a,c])=>[Math.round(a*.8),Math.round(c*.8)])){put(FCX+a,ct+1,FCZ+c,B.OBSIDIAN,true);put(FCX+a,ct+2,FCZ+c,B.GLOWSTONE,true)}
 // 화산 옆 용암 줄기 (마그마 블록 · 밟으면 데어요)
 for(let k=0;k<4;k++){const a=k/4*6.283+r()*.5;for(let d=CRAT+2;d<VOLR+3;d++){const x=Math.round(FCX+Math.cos(a)*d),z=Math.round(FCZ+Math.sin(a)*d);let y=FTOP+VOLH+2;while(y>FTOP-2&&!w[I(x,y,z)])y--;if(w[I(x,y,z)])w[I(x,y,z)]=B.MAGMA}}
 // 불씨 광석 · 석탄 · 금 덩어리
 for(let k=0;k<30;k++){const a=r()*6.283,dd=r()*48,x=Math.round(FCX+Math.cos(a)*dd),z=Math.round(FCZ+Math.sin(a)*dd),y=FTOP-5-Math.floor(r()*14),ore=[B.EMBER_ORE,B.EMBER_ORE,B.EMBER_ORE,B.COAL,B.GOLD,B.IRON,B.REDSTONE_ORE][Math.floor(r()*7)];
  for(let i=0;i<5;i++){const X=x+Math.floor(r()*2),Y=y+Math.floor(r()*2),Z=z+Math.floor(r()*2);if(w[I(X,Y,Z)]===B.STONE)w[I(X,Y,Z)]=ore}}
 const farVol=(x,z,m)=>Math.hypot(x-FCX,z-FCZ)>VOLR+m;
 // 흑요석 보물 금고 (안에 보물 상자) — 다이아몬드 곡괭이로 캐거나 TNT로 열어요
 const vt=[];for(let k=0;k<5;k++){let x,z,t=0;do{const a=k/5*6.283+r()*.7,dd=VOLR+10+r()*(FIR-VOLR-20);x=Math.round(FCX+Math.cos(a)*dd);z=Math.round(FCZ+Math.sin(a)*dd);t++}while(t<20&&vt.some(g=>Math.hypot(g[0]-x,g[1]-z)<14));vt.push([x,z]);
  for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)for(let y=0;y<=4;y++){const e=Math.abs(a)===2||Math.abs(c)===2||y===0||y===4;if(Math.abs(a)===2&&Math.abs(c)===2&&y===4)continue;put(x+a,FTOP+y,z+c,e?B.OBSIDIAN:0,true)}
  put(x,FTOP+1,z,B.STORE,true);put(x,FTOP+3,z,B.GLOWSTONE,true);chests.push([x,FTOP+1,z])}
 const nearVault=(x,z,m)=>vt.some(g=>Math.hypot(g[0]-x,g[1]-z)<m);
 // 용암 웅덩이 (작고 얕아요 · 둘레는 막혀 있어요)
 for(let k=0;k<6;k++){const a=r()*6.283,dd=VOLR+6+r()*(FIR-VOLR-16),x=Math.round(FCX+Math.cos(a)*dd),z=Math.round(FCZ+Math.sin(a)*dd);if(nearVault(x,z,7))continue;const rr=1+Math.floor(r()*2);
  for(let a2=-rr;a2<=rr;a2++)for(let c=-rr;c<=rr;c++){if(a2*a2+c*c>rr*rr+.5)continue;put(x+a2,FTOP,z+c,LAVA[0],true);put(x+a2,FTOP-1,z+c,B.MAGMA,true)}
  for(let a2=-rr-1;a2<=rr+1;a2++)for(let c=-rr-1;c<=rr+1;c++){const q=a2*a2+c*c;if(q>rr*rr+.5&&q<=(rr+1)*(rr+1)+.5)put(x+a2,FTOP,z+c,B.SCORCHED_ROCK,true)}}
 // 흑요석 가시
 for(let k=0;k<10;k++){const a=r()*6.283,dd=VOLR+4+r()*(FIR-VOLR-10),x=Math.round(FCX+Math.cos(a)*dd),z=Math.round(FCZ+Math.sin(a)*dd);if(nearVault(x,z,6))continue;const h=4+Math.floor(r()*7);
  for(let y=1;y<=h;y++){const rad=y<h*.4?1:0;for(let a2=-rad;a2<=rad;a2++)for(let c=-rad;c<=rad;c++)if(Math.abs(a2)+Math.abs(c)<=rad)put(x+a2,FTOP+y,z+c,B.OBSIDIAN)}if(r()<.5)put(x,FTOP+h+1,z,B.MAGMA)}
 // 불탄 나무 (잎이 없어요)
 for(let k=0;k<26;k++){const a=r()*6.283,dd=VOLR+3+r()*(FIR-VOLR-8),x=Math.round(FCX+Math.cos(a)*dd),z=Math.round(FCZ+Math.sin(a)*dd);if(nearVault(x,z,5)||w[I(x,FTOP+1,z)]||w[I(x,FTOP,z)]===LAVA[0])continue;const h=3+Math.floor(r()*4);
  for(let y=1;y<=h;y++)put(x,FTOP+y,z,B.SPRUCE_LOG||B.LOG,true);const br=Math.floor(r()*4),dx=[1,-1,0,0][br],dz=[0,0,1,-1][br];put(x+dx,FTOP+h-1,z+dz,B.SPRUCE_LOG||B.LOG);put(x-dx,FTOP+h,z-dz,B.SPRUCE_LOG||B.LOG)}
 return chests}
function fireChestLoot(r){const P=[['ember',4],['blaze_rod',2],['fire_pepper',3],['golden_apple',2],['return_ticket',1],['magma_cream',4],['obsidian',6],['gold',6],['xp_bottle',6],['crystal',2],['ebook',1],['ember_block',1]],out=[];
 const n=4+Math.floor(r()*3);for(let i=0;i<n;i++){const [k,m]=P[Math.floor(r()*P.length)];
  if(k==='ebook'){const E=['prot','sharp','eff','unb','fort','power'][Math.floor(r()*6)];out.push({k:'ebook',n:1,e:{[E]:2+Math.floor(r()*2)}});continue}if(!ITEM[k])continue;out.push({k,n:1+Math.floor(r()*m)})}
 const a=new Array(27).fill(null);out.forEach((q,i)=>{a[i*3%27]=q});return a}
// 섬이 없는 월드(예전 월드 · 새 월드)에 파이어 섬을 놓아요
function ensureFire(){if((S.fire|0)>=FGEN)return;const ow=S.worlds.o;if(!ow||ow.length!==OWX*OWY*OWZ)return;const sd=seedOf((S.code||'w')+'fire');
 const ch=genFire(ow,sd),r=rng(sd^99);for(const [x,y,z] of ch){const k=x+','+y+','+z;if(!S.chests[k])S.chests[k]=fireChestLoot(r)}S.fire=FGEN;S.fgob=S.fgob||{sp:0,left:6,staff:0};for(const c of chunks)c.dirty=true;LT.dirty=true}

// ================= 화산 도깨비 · 화염 거인 =================
MOBT.push('fire_goblin','fire_giant');
MOB.fire_goblin={n:'화산 도깨비',hp:30,sp:2.8,xp:14,fi:1,stay:1};
MOB.fire_giant={n:'화염 거인',hp:420,sp:1.4,xp:260,fi:1,stay:1,boss:1,sc:2.3,hr:1.25,hc:1.7};
Object.assign(DEATH,{fire_goblin:'화산 도깨비의 불덩이에 맞았어요',fire_giant:'화염 거인에게 당했어요'});
MESH.fire_goblin=v=>{const bx=G.Vox.box,skin='#e8502a',dk='#9a2a14',belly='#ffb070',horn='#f4e8d0';
 bx(v,-.16,0,-.08,-.04,.4,.06,dk);bx(v,.04,0,-.08,.16,.4,.06,dk);bx(v,-.24,.4,-.14,.24,.92,.14,skin);bx(v,-.14,.46,.14,.14,.8,.15,belly);bx(v,-.26,.4,-.16,.26,.5,.16,'#5a3a1a');
 bx(v,-.34,.5,-.06,-.24,.9,.06,skin);bx(v,.24,.5,-.06,.34,.9,.06,skin);bx(v,-.24,.92,-.2,.24,1.34,.2,skin);
 bx(v,-.22,1.32,-.04,-.14,1.52,.04,horn);bx(v,.14,1.32,-.04,.22,1.52,.04,horn);bx(v,-.2,1.5,-.02,-.16,1.58,.02,horn);bx(v,.16,1.5,-.02,.2,1.58,.02,horn);
 bx(v,-.15,1.12,.2,-.05,1.2,.21,'#fff0a0');bx(v,.05,1.12,.2,.15,1.2,.21,'#fff0a0');bx(v,-.1,.98,.2,.1,1.02,.21,'#4a0a0a');bx(v,-.08,1.0,.2,-.04,1.04,.215,'#ffffff');bx(v,.04,1.0,.2,.08,1.04,.215,'#ffffff');
 bx(v,.32,.6,.06,.38,1.3,.12,'#5e3a1a');bx(v,.28,1.28,.02,.42,1.42,.16,'#ffb030');bx(v,.31,1.42,.05,.39,1.5,.13,'#ff5a1a')};
MESH.fire_giant=v=>{const bx=G.Vox.box,rk='#3a2226',rk2='#4a2c2e',lava='#ff6a1a',hot='#ffb030';
 bx(v,-.22,0,-.12,-.04,.44,.1,rk);bx(v,.04,0,-.12,.22,.44,.1,rk);bx(v,-.3,.44,-.18,.3,1.02,.18,rk2);
 for(const [a,b2] of [[-.18,.6],[.08,.78],[-.05,.52],[.16,.9],[-.2,.88]])bx(v,a,b2,.18,a+.08,b2+.04,.19,lava);bx(v,-.1,.62,.18,.1,.82,.19,hot);
 bx(v,-.42,.5,-.1,-.3,1.0,.1,rk);bx(v,.3,.5,-.1,.42,1.0,.1,rk);bx(v,-.44,.42,-.12,-.3,.54,.12,lava);bx(v,.3,.42,-.12,.44,.54,.12,lava);
 bx(v,-.22,1.02,-.2,.22,1.4,.2,rk2);bx(v,-.16,1.16,.2,-.06,1.24,.21,hot);bx(v,.06,1.16,.2,.16,1.24,.21,hot);bx(v,-.12,1.06,.2,.12,1.09,.21,lava);
 bx(v,-.32,1.3,-.04,-.22,1.4,.06,'#e8d8c0');bx(v,-.38,1.38,-.03,-.3,1.58,.05,'#e8d8c0');bx(v,.22,1.3,-.04,.32,1.4,.06,'#e8d8c0');bx(v,.3,1.38,-.03,.38,1.58,.05,'#e8d8c0');
 for(const a of [-.14,-.02,.1])bx(v,a,1.4,-.06,a+.06,1.48+Math.abs(a)*.6,.04,lava)};
function fTop(x,z){let y=Math.min(WY-2,FTOP+VOLH+4);while(y>0&&!solidB(getB(x,y,z)))y--;return y}
// 섬 땅을 밟으면 도깨비 6마리가 나타나요 (한 번 잡으면 다시는 안 나와요)
function fireTick(dt){burnTick(dt);fireRoomTick(dt);if(S.dim!=='o'||!S.fgob||(MP.on&&!MP.host))return;const E=S.fgob;
 if(!E.sp){if(S.dead||!inFire(PL.x,PL.z)||!PL.ground||PL.y<FTOP+.5||PL.y>FTOP+VOLH+6)return;E.sp=1;E.left=6;spawnGoblins(6);banner('파이어 섬','화산 도깨비들이 나타났어요! 불덩이를 조심해요');return}
 if(E.left>0&&!S.fgobLoaded){S.fgobLoaded=1;const have=S.mobs.filter(m=>m.t==='fire_goblin'&&!m.boss2).length;if(have<E.left)spawnGoblins(E.left-have)}}
function spawnGoblins(n,at){for(let k=0;k<n;k++){for(let t=0;t<40;t++){let x,z,y;if(at){const a=Math.random()*6.283;x=Math.floor(at[0]+Math.cos(a)*6);z=Math.floor(at[2]+Math.sin(a)*6);y=at[1]-1}else{const a=Math.random()*6.283,dd=VOLR+4+Math.random()*(FIR-VOLR-10);x=Math.floor(FCX+Math.cos(a)*dd);z=Math.floor(FCZ+Math.sin(a)*dd);if(Math.hypot(x-PL.x,z-PL.z)<10)continue;y=fTop(x,z);if(y<FTOP-2)continue}
  if(getB(x,y+1,z)||getB(x,y+2,z)||!solidB(getB(x,y,z)))continue;const m=newMob('fire_goblin',x+.5,y+1,z+.5);m.keep=1;if(at)m.boss2=1;S.mobs.push(m);
  for(let i=0;i<14;i++)S.parts.push({x:m.x,y:m.y+.6,z:m.z,vx:(Math.random()-.5)*3,vy:Math.random()*3,vz:(Math.random()-.5)*3,t:0,c:i%2?'#ffb030':'#ff5a1a'});break}}}
function fireStep(m,dt,tg,near,nd){if(m.t==='fire_goblin')return goblinAI(m,dt,near,nd);if(m.t==='fire_giant')return giantAI(m,dt,tg,near,nd);return false}
function fireShot(m,tg,o){o=o||{};const h0=o.y||1.1,org=[m.x,m.y+h0,m.z],dx=tg[0]-org[0],dy=tg[1]+.6-org[1],dz=tg[2]-org[2],d3=Math.hypot(dx,dy,dz)||1;if(!o.noBlock){const blk=ray(org,[dx/d3,dy/d3,dz/d3],d3);if(blk&&blk.t<d3-.6)return}
 const sp=o.sp||14;shootArrow({x:org[0]+dx/d3*.7,y:org[1]+dy/d3*.7,z:org[2]+dz/d3*.7,vx:dx/d3*sp,vy:dy/d3*sp,vz:dz/d3*sp,own:'m',dmg:o.dmg||[0,3,4][DIFF_I()]||3,kb:1,fb:o.big?2:1,fire:1,src:m.t});snd('bow',null,m.x,m.y,m.z)}
function goblinAI(m,dt,near,nd){const M=MOB[m.t];let mx=0,mz=0;m.slowT=Math.max(0,(m.slowT||0)-dt);const sp=M.sp*(m.slowT>0?.5:1);
 if(near&&nd<24){const dx=near[0]-m.x,dz=near[2]-m.z,l=Math.hypot(dx,dz)||1;m.yaw=Math.atan2(dx,dz);
  if(nd<2.2){m.hit=(m.hit??.6)-dt;if(m.hit<=0){m.hit=1.2;S.hurtT=Math.min(S.hurtT,0);hurt([0,3,4][DIFF_I()]||3,'fire_goblin',dx/l*.8,dz/l*.8);setBurn(3)}}
  else if(nd<6){mx=-dx/l*.7;mz=-dz/l*.7}else if(nd>13){mx=dx/l;mz=dz/l}else{const s=(m.id%2?1:-1);mx=-dz/l*s*.6;mz=dx/l*s*.6}
  m.shoot=(m.shoot??1.4)-dt;if(m.shoot<=0&&nd<20&&nd>=2.2){m.shoot=2.2+Math.random()*1.2;fireShot(m,near)}}
 else{m.ai.tt-=dt;if(m.ai.tt<=0){m.ai.tt=2+Math.random()*3;m.ai.go=Math.random()<.6;m.yaw=Math.random()*6.283}if(m.ai.go){mx=Math.sin(m.yaw);mz=Math.cos(m.yaw)}}
 if((mx||mz)&&m.ground&&!groundAhead(m.x+mx*.8,m.y+.1,m.z+mz*.8)){mx=mz=0;m.ai.tt=0}
 const hit=moveBody(m,(mx*sp+m.kx)*dt,0,(mz*sp+m.kz)*dt);m.kx*=Math.exp(-5*dt);m.kz*=Math.exp(-5*dt);if(hit&&m.ground&&(mx||mz)){m.vy=7.4;m.ground=false}
 m.vy=Math.max(-26,m.vy-22*dt);moveBody(m,0,m.vy*dt,0);m.walk=mx||mz?1:0;if(m.y<-8){m.gone=true}return true}
function fireLoot(t,x,y,z){const r=n=>Math.floor(Math.random()*(n+1));
 if(t==='fire_goblin'){spawnDrop('ember',1+r(1),x,y+.4,z,(Math.random()-.5)*2,3,(Math.random()-.5)*2);if(Math.random()<.5)spawnDrop('coal',1+r(2),x,y+.4,z,(Math.random()-.5)*2,3,(Math.random()-.5)*2);if(Math.random()<.3)spawnDrop('fire_pepper',1,x,y+.4,z,(Math.random()-.5)*2,3,(Math.random()-.5)*2);addXp(14,x,y+1.2,z);
  if(S.dim!=='o')return;const E=S.fgob||{};E.left=Math.max(0,(E.left||1)-1);const give=!E.staff&&(Math.random()<.3||E.left===0);if(give){E.staff=1;spawnDrop('fire_staff',1,x,y+.6,z,0,4,0);banner('화염 지팡이!','도깨비의 지팡이를 얻었어요. 화살 없이 불덩이를 쏘고 부서지지 않아요')}
  if(E.left===0)banner('화산 도깨비를 모두 물리쳤어요!','화산 꼭대기 분화구의 포탈로 들어가면 화염 거인이 기다려요');S.fgob=E}}

// ================= 화염 거인 보스방 (아이스 섬 보스방 자리를 같이 써요 · S.bossK='fire') =================
// 1: 화염 숨결 (날아갈 길을 보여 주고 2.5초 뒤에 큰 불덩이 · 맞으면 불붙어요) · 계속
// 2: 운석 (3×3 범위를 보여 주고 2초 뒤에 떨어져요 · 그 자리가 8초 동안 타올라요)
// 3: 불기둥 (떨어질 곳들을 보여 주고 2초 뒤에 솟아요)
// 체력이 절반이 되면 화를 내며 도깨비 2마리를 불러요 · 더 빨라져요
const FKING=()=>S.mobs.find(m=>m.t==='fire_giant')||[...(MP.mobs?MP.mobs.values():[])].find(m=>m.t==='fire_giant');
function giantAI(m,dt,tg,near,nd){const M=MOB[m.t];m.slowT=Math.max(0,(m.slowT||0)-dt);if(S.dim!=='b'){m.gone=true;return true}
 const half=m.hp<M.hp*.5;if(half&&!m.rage){m.rage=1;S.shake=.5;banner('화염 거인이 화가 났어요!','도깨비 2마리가 나타났어요 · 공격이 빨라져요');spawnGoblins(2,[m.x,BR.fy+1,m.z])}
 m.ang=(m.ang||0)+dt*(half?.55:.3);const T=[32+Math.cos(m.ang)*7,32+Math.sin(m.ang*1.3)*7],dx0=T[0]-m.x,dz0=T[1]-m.z,l0=Math.hypot(dx0,dz0)||1,spd=M.sp*(m.slowT>0?.5:1);
 if(l0>.5)moveBody(m,dx0/l0*spd*dt,0,dz0/l0*spd*dt);m.vy=Math.max(-26,m.vy-22*dt);moveBody(m,0,m.vy*dt,0);m.walk=1;
 if(Math.random()<dt*10)S.parts.push({x:m.x+(Math.random()-.5)*1.2,y:m.y+2.6+Math.random()*.8,z:m.z+(Math.random()-.5)*1.2,vx:0,vy:2,vz:0,t:0,c:Math.random()<.5?'#ffb030':'#ff5a1a'});
 if(near){m.yaw=Math.atan2(near[0]-m.x,near[2]-m.z);
  // 너무 가까이 오면 땅을 쾅! (밀쳐내요 · 불붙어요)
  if(nd<2.9){m.push=(m.push||0)-dt;if(m.push<=0){m.push=1.6;const l=Math.hypot(PL.x-m.x,PL.z-m.z)||1;if(Math.hypot(PL.x-m.x,PL.z-m.z)<3.1){S.hurtT=Math.min(S.hurtT,0);hurt([0,5,7][DIFF_I()]||5,'fire_giant',(PL.x-m.x)/l*2.4,(PL.z-m.z)/l*2.4);setBurn(3)}S.shake=.25;for(let i=0;i<9;i++)S.parts.push({x:m.x,y:m.y+.4,z:m.z,vx:(Math.random()-.5)*9,vy:Math.random()*2,vz:(Math.random()-.5)*9,t:0,c:i%2?'#ff8a2a':'#3a2226'})}}
  m.p1=(m.p1??2.5)-dt;if(m.p1<=0){m.p1=half?1.6:2.3;const a=Math.atan2(near[0]-m.x,near[2]-m.z);bfxAdd({k:'fline',x:m.x,z:m.z,a,len:42,t:2.5,y:BR.fy+1})}
  m.spT=(m.spT??4)-dt;if(m.spT<=0){m.spT=half?3.6:4.6;if(Math.random()<.5){const cx=Math.floor(near[0])+.5,cz=Math.floor(near[2])+.5;bfxAdd({k:'fsq',x:cx,z:cz,t:2,y:BR.fy+1});if(half){const a=Math.random()*6.283;bfxAdd({k:'fsq',x:clamp(Math.floor(near[0]+Math.cos(a)*4)+.5,BR.x0+2,BR.x1-1),z:clamp(Math.floor(near[2]+Math.sin(a)*4)+.5,BR.z0+2,BR.z1-1),t:2.4,y:BR.fy+1})}}
   else{const N=half?11:8;bfxAdd({k:'fdot',x:near[0],z:near[2],t:2,y:BR.fy+1});for(let i=1;i<N;i++){const a=i/N*6.283+Math.random()*.4,d=3+Math.random()*4;bfxAdd({k:'fdot',x:clamp(near[0]+Math.cos(a)*d,BR.x0+1,BR.x1),z:clamp(near[2]+Math.sin(a)*d,BR.z0+1,BR.z1),t:2+Math.random()*.4,y:BR.fy+1})}}}}
 return true}
// 보스방 공격 터뜨리기 (bfxFire에서 불러요)
function fireBfx(f){const k=FKING();
 if(f.k==='fline'){if(!MP.on||MP.host){const sx=k?k.x:f.x,sz=k?k.z:f.z;shootArrow({x:sx+Math.sin(f.a)*1.4,y:BR.fy+2.2,z:sz+Math.cos(f.a)*1.4,vx:Math.sin(f.a)*26,vy:-.2,vz:Math.cos(f.a)*26,own:'m',dmg:[0,5,6][DIFF_I()]||5,kb:1.5,fb:2,fire:1,ng:1,src:'fire_giant'})}snd('bow')}
 else if(f.k==='fsq'){S.bfxv.push({k:'meteor',x:f.x,y:BR.fy+12,z:f.z,vx:0,vy:-34,vz:0,t:0,life:.32});setTimeout(()=>{if(!S||S.dim!=='b')return;S.shake=.4;snd('boom',null,f.x,BR.fy+1,f.z);
   for(let i=0;i<14;i++)S.parts.push({x:f.x,y:BR.fy+1.2,z:f.z,vx:(Math.random()-.5)*8,vy:Math.random()*5,vz:(Math.random()-.5)*8,t:0,c:i%3?'#ff8a2a':'#3a2226'});
   if(!S.dead&&Math.abs(PL.x-f.x)<=1.6&&Math.abs(PL.z-f.z)<=1.6&&onFloor()){S.hurtT=Math.min(S.hurtT,0);hurt([0,8,10][DIFF_I()]||8,'fire_giant',0,0);setBurn(4)}
   if(!MP.on||MP.host)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const X=Math.floor(f.x)+a,Z=Math.floor(f.z)+c;if(X<BR.x0||X>BR.x1||Z<BR.z0||Z>BR.z1)continue;if(getB(X,BR.fy,Z)===B.PRIMAL_BASALT){ed(X,BR.fy,Z,B.BURNING_FLOOR);S.slicks.push([X,BR.fy,Z,B.PRIMAL_BASALT,S.t+8])}}},320)}
 else if(f.k==='fdot'){S.bfxv.push({k:'pillar',x:f.x,y:BR.fy+1,z:f.z,vx:0,vy:0,vz:0,t:0,life:.7});setTimeout(()=>{if(!S||S.dim!=='b'||S.dead)return;for(let i=0;i<8;i++)S.parts.push({x:f.x+(Math.random()-.5),y:BR.fy+1.2,z:f.z+(Math.random()-.5),vx:0,vy:5+Math.random()*4,vz:0,t:0,c:i%2?'#ffb030':'#ff5a1a'});
   if(Math.hypot(PL.x-f.x,PL.z-f.z)<1.6&&PL.y<BR.fy+4){S.hurtT=Math.min(S.hurtT,0);hurt([0,5,6][DIFF_I()]||5,'fire_giant',0,0);setBurn(3)}},150)}}
// 타오르는 바닥: 밟으면 데고 불붙어요 · 8초 뒤에 식어요
function fireRoomTick(dt){if(S.dim!=='b'||S.bossK!=='fire')return;if(!MP.on||MP.host){const keep=[];for(const s of S.slicks||[]){if(s[4]&&S.t>=s[4]){if(getB(s[0],s[1],s[2])===B.BURNING_FLOOR)ed(s[0],s[1],s[2],s[3]);continue}keep.push(s)}S.slicks=keep}
 const under=getB(Math.floor(PL.x),Math.floor(PL.y-.1),Math.floor(PL.z));if(PL.ground&&under===B.BURNING_FLOOR&&!S.dead){S.fireFl=(S.fireFl||0)+dt;if(S.fireFl>=.6){S.fireFl=0;if(!fxLv('fire_res')){S.hurtT=Math.min(S.hurtT,0);hurt(2,'fire')}setBurn(2)}}else S.fireFl=.4}
function giantDead(m){giveFrag('fire',m.x,m.y+1.2,m.z);S.bossOut=(S.bossOut||0)+1;revertSlick();S.bfx=[];addXp(260);for(const q of S.mobs)if(q.t==='fire_goblin'&&q.boss2)q.gone=true;
 const n=6+Math.floor(Math.random()*7);spawnDrop('ember',n,m.x,m.y+1,m.z,0,4,0);spawnDrop('giant_horns',1,m.x,m.y+1.2,m.z,1,4,0);spawnDrop('ember_block',1,m.x,m.y+1.2,m.z,-1,4,1);
 let np=1;if(MP.on)for(const r of MP.peers.values())if(r.x!=null&&(r.dim||'o')==='b')np++;spawnDrop('return_ticket',np,m.x,m.y+1.2,m.z,-1,4,0);
 const E=S.fgob||(S.fgob={sp:1,left:0,staff:0});if(!E.staff){E.staff=1;spawnDrop('fire_staff',1,m.x,m.y+1.2,m.z,0,4,-1)}
 banner('화염 거인을 물리쳤어요!',`불씨 조각 ${n}개 · 뿔 투구 · 불씨 블록 · 귀환권${np>1?` ${np}장 (한 사람에 하나씩)`:''}! 귀환권을 쓰면 원블록으로 돌아가요`);S.shake=.7}
// ---- 그리기: 공격 표시 · 떨어지는 운석 · 불기둥 ----
const FT_COL='#ff3a0a',FT_FILL='#ff7a2a',FT_HI='#fff0a0';
const fLineMesh=L=>v=>{const bx=G.Vox.box;bx(v,-.8,0,0,.8,.03,L,FT_FILL);bx(v,-.85,0,0,-.62,.16,L,FT_COL);bx(v,.62,0,0,.85,.16,L,FT_COL);bx(v,-.14,.02,0,.14,.07,L,FT_HI);for(let z=2;z<L;z+=3)bx(v,-.5,.03,z,.5,.08,z+.35,FT_HI)};
const fSqMesh=v=>{const bx=G.Vox.box;bx(v,-1.55,0,-1.55,1.55,.18,-1.3,FT_COL);bx(v,-1.55,0,1.3,1.55,.18,1.55,FT_COL);bx(v,-1.55,0,-1.55,-1.3,.18,1.55,FT_COL);bx(v,1.3,0,-1.55,1.55,.18,1.55,FT_COL);bx(v,-.12,0,-.12,.12,5,.12,FT_COL);bx(v,-.35,5,-.35,.35,5.7,.35,FT_HI)};
const fSqFill=v=>{G.Vox.box(v,-1.5,0,-1.5,1.5,.02,1.5,FT_FILL)};
const fRing=v=>{const bx=G.Vox.box;for(let i=0;i<20;i++){const a=i/20*6.283,x=Math.cos(a)*1.45,z=Math.sin(a)*1.45;bx(v,x-.2,0,z-.2,x+.2,.16,z+.2,FT_COL)}bx(v,-.08,0,-.08,.08,6,.08,FT_HI)};
const fDot=v=>{G.Vox.box(v,-1.05,0,-1.05,1.05,.02,1.05,FT_FILL)};
const METEOR_MESH=v=>{const bx=G.Vox.box;bx(v,-.6,-.6,-.6,.6,.6,.6,'#3a2226');bx(v,-.45,-.7,-.45,.45,-.5,.45,'#ff6a1a');bx(v,-.3,.5,-.3,.3,1.4,.3,'#ff9a2a');bx(v,-.15,1.4,-.15,.15,2.2,.15,'#ffd060');bx(v,.2,0,.6,.4,.2,.62,'#ffb030');bx(v,-.62,.1,-.2,-.6,.3,0,'#ffb030')};
const PILLAR_MESH=v=>{const bx=G.Vox.box;bx(v,-.5,0,-.5,.5,1.6,.5,'#ff5a1a');bx(v,-.35,1.6,-.35,.35,3.2,.35,'#ff9a2a');bx(v,-.2,3.2,-.2,.2,4.4,.2,'#ffd060');bx(v,-.1,4.4,-.1,.1,5,.1,'#fff0a0')};
function fireMeshes(ml,now){for(const f of S.bfx||[]){if(f.done||f.k[0]!=='f')continue;const p=1-Math.max(0,f.t)/f.t0,blink=f.t<1.2?Math.floor(now*(f.t<.5?16:9))%2:Math.floor(now*3)%2,tint=blink?[1,1,.7,.55]:null;
  if(f.k==='fline'){const k=FKING(),x=k?k.x:f.x,z=k?k.z:f.z;ml.push({key:'ftl42',make:fLineMesh(42),x,y:f.y+.02,z,yaw:f.a,tint,lit:1,glow:1})}
  else if(f.k==='fsq'){ml.push({key:'ftsq',make:fSqMesh,x:f.x,y:f.y+.02,z:f.z,tint,lit:1,glow:1});ml.push({key:'ftsqf',make:fSqFill,x:f.x,y:f.y+.01,z:f.z,s:Math.max(.05,p),tint,lit:1,glow:1})}
  else if(f.k==='fdot'){ml.push({key:'ftring',make:fRing,x:f.x,y:f.y+.02,z:f.z,tint,lit:1,glow:1});ml.push({key:'ftdot',make:fDot,x:f.x,y:f.y+.01,z:f.z,s:Math.max(.05,p),tint,lit:1,glow:1})}}
 for(const v of S.bfxv||[]){if(v.k==='meteor')ml.push({key:'fmeteor',make:METEOR_MESH,x:v.x,y:v.y,z:v.z,yaw:now*4,lit:1,glow:1});else if(v.k==='pillar')ml.push({key:'fpillar',make:PILLAR_MESH,x:v.x,y:v.y,z:v.z,s:Math.min(1,v.t/.15),yaw:now*2,lit:1,glow:1})}}
