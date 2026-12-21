
// =====================================================================
//  원블록 업데이트: 식량의 마을 · 촌장 · 역병의 모찌 · 역병의 왕 · 멀미 · 물약 제작대 제작
// =====================================================================
const VX=CX+141,VZ=CZ+141,VR=75,VT=32,VDEP=20;// 시작 자리에서 섬 끝까지 50칸
const inVil=(x,z)=>Math.hypot(x-VX,z-VZ)<=VR;
// ---------- 새 블록 ----------
const tVil={
 frame:tl((px,py)=>{const v=fbm(px,py,131);return v>.78?'#7ad84a':v>.6?'#4a7a3a':v>.35?'#3a2f48':'#2c2438'}),
 off:tl((px,py)=>{const v=fbm(px*.7,py*.7,132);return v>.7?'#3a2a4a':v>.4?'#241a30':'#1a1224'}),
 open:tl((px,py)=>{const a=Math.atan2(py-7.5,px-7.5),r=Math.hypot(px-7.5,py-7.5),v=(Math.sin(a*3-r*1.1)+1)/2;return v>.78?'#e8ff9a':v>.5?'#8aff4a':v>.25?'#4ab02a':'#7a3aa8'}),
 btnT:tl((px,py)=>{const d=Math.hypot(px-7.5,py-7.5);return d<3?'#ff6a5a':d<4.5?'#d8283a':d<5.6?'#ffd23f':(px+py)%5===0?'#8a8f9a':'#a7acb8'}),
 btnS:tl((px,py)=>py<3?'#ffd23f':(px+py)%5===0?'#8a8f9a':'#a7acb8')};
defB('plague_frame','역병의 돌',{all:tVil.frame,h:999999,drop:null,x:{unb:1}});
defB('plague_portal_off','닫힌 역병 포탈',{all:tVil.off,h:999999,drop:null,x:{unb:1}});
defB('plague_portal','역병 포탈',{all:tVil.open,h:999999,drop:null,light:1,pass:1,x:{unb:1}});
defB('vil_button','마을 버튼',{t:tVil.btnT,s:tVil.btnS,b:tVil.btnS,h:999999,drop:null,light:1,x:{unb:1}});
LIGHT_LV.plague_portal=12;LIGHT_LV.vil_button=7;
for(const k of ['plague_frame','plague_portal_off','plague_portal','vil_button'])delete ITEM[k];
// ---------- 새 물건 ----------
IT('plague_goo','역병 점액','#8ad84a');
ITEM.plague_crown={n:'역병의 왕관',c:'#ffd23f',kind:'armor',part:0,def:3,dur:500,trophy:1};
ITEM.plague_goo.spr=x=>{x.fillStyle='#3a6a1a';x.fillRect(4,6,8,7);x.fillStyle='#8ad84a';x.fillRect(5,5,6,7);x.fillRect(3,8,10,4);x.fillStyle='#c8ff7a';x.fillRect(6,6,2,2);x.fillStyle='#7a3aa8';x.fillRect(9,9,2,2);return true};
ITEM.plague_crown.spr=x=>{x.fillStyle='#b8860b';x.fillRect(2,8,12,5);x.fillStyle='#ffd23f';x.fillRect(2,7,12,5);for(const a of [2,6,10])x.fillRect(a,3,3,5);x.fillStyle='#8aff4a';x.fillRect(7,9,2,2);x.fillStyle='#d45aff';x.fillRect(3,9,2,2);x.fillRect(11,9,2,2);x.fillStyle='#fff6c0';x.fillRect(3,4,1,1);x.fillRect(7,4,1,1);x.fillRect(11,4,1,1);return true};
FX.nausea=['멀미','#b06ad8'];
// ---------- 물약: 양조기 없이 제작대에서도 만들어요 (물병 + 재료) ----------
SL('potion_water',1,['glass_bottle','water_bucket'],{ret:['bucket',1]});
for(const [ing,fx] of Object.entries(BREWR.awkward))if(ITEM[ing]&&ITEM['potion_'+fx])SL('potion_'+fx,1,['potion_water',ing]);
SL('potion_weak',1,['potion_water','fermented_eye']);
for(const fx of Object.keys(FX)){if(!ITEM['potion_'+fx])continue;if(ITEM['potion_'+fx+'_long'])SL('potion_'+fx+'_long',1,['potion_'+fx,'redstone']);if(ITEM['potion_'+fx+'_2'])SL('potion_'+fx+'_2',1,['potion_'+fx,'glowstone_dust']);if(ITEM['splash_'+fx])SL('splash_'+fx,1,['potion_'+fx,'gunpowder'])}
for(const [a,b] of Object.entries(CORRUPT))if(ITEM['potion_'+a]&&ITEM['potion_'+b])SL('potion_'+b,1,['potion_'+a,'fermented_eye']);
for(const r of RCP)if(!r.h)prepR(r);

// ================= 식량의 마을 만들기 =================
// 밭 4개 (처음엔 곡식이 다 말라 죽어 있어요 · 역병의 왕을 잡으면 다시 자라요)
const VPLOTS=[[VX+12,VZ+14],[VX+24,VZ+14],[VX+12,VZ+26],[VX+24,VZ+26]];
const CHIEF_AT=[VX+.5,VT+1,VZ-20.5];
const PORTAL_IN=[];for(let a=-1;a<=1;a++)for(let y=2;y<=5;y++)PORTAL_IN.push([VX+a,VT+y,VZ]);
const BTN=[VX,VT,VZ+4];
function genVil(w,seed){const r=rng(seed^0x51a6),I=(x,y,z)=>(y*OWZ+z)*OWX+x,ok=(x,y,z)=>x>=0&&y>=0&&z>=0&&x<OWX&&y<OWY&&z<OWZ,put=(x,y,z,b,force)=>{if(!ok(x,y,z)||b==null)return;const i=I(x,y,z);if(force||!w[i])w[i]=b},get=(x,y,z)=>ok(x,y,z)?w[I(x,y,z)]:0;
 const T=VT,chests=[];
 // 떠 있는 섬 (아이스 섬처럼 위는 평평하고 아래는 둥글게)
 for(let x=VX-VR;x<=VX+VR;x++)for(let z=VZ-VR;z<=VZ+VR;z++){const d=Math.hypot(x-VX,z-VZ);if(d>VR)continue;const dep=Math.max(1,Math.floor(VDEP*Math.sqrt(Math.max(0,1-(d/VR)**2))*(.85+.3*vhash(x>>2,z>>2,301))));
  for(let y=T-dep;y<=T;y++){const ft=T-y;put(x,y,z,ft===0?B.GRASS:ft<=3?B.DIRT:B.STONE)}}
 for(let k=0;k<30;k++){const a=r()*6.283,dd=r()*60,x=Math.round(VX+Math.cos(a)*dd),z=Math.round(VZ+Math.sin(a)*dd),y=T-5-Math.floor(r()*14),ore=[B.COAL,B.COAL,B.IRON,B.IRON,B.GOLD,B.CRYSTAL,B.LAPIS][Math.floor(r()*7)];
  for(let i=0;i<5;i++){const X=x+Math.floor(r()*2),Y=y+Math.floor(r()*2),Z=z+Math.floor(r()*2);if(get(X,Y,Z)===B.STONE)w[I(X,Y,Z)]=ore}}
 // 나무 · 풀 (마을 가운데는 비워요)
 for(let k=0;k<26;k++){const a=r()*6.283,dd=44+r()*28,x=Math.round(VX+Math.cos(a)*dd),z=Math.round(VZ+Math.sin(a)*dd);if(get(x,T,z)!==B.GRASS||get(x,T+1,z))continue;const h=4+Math.floor(r()*3);
  for(let y=1;y<=h;y++)put(x,T+y,z,B.LOG,true);for(let y=h-2;y<=h+1;y++){const rad=y>=h?1:2;for(let a2=-rad;a2<=rad;a2++)for(let c=-rad;c<=rad;c++){if(!a2&&!c&&y<=h)continue;if(Math.abs(a2)===rad&&Math.abs(c)===rad&&r()<.6)continue;put(x+a2,T+y,z+c,B.LEAVES)}}}
 for(let k=0;k<150;k++){const a=r()*6.283,dd=20+r()*52,x=Math.round(VX+Math.cos(a)*dd),z=Math.round(VZ+Math.sin(a)*dd);if(get(x,T,z)===B.GRASS&&!get(x,T+1,z))put(x,T+1,z,r()<.15&&B.FERN?B.FERN:B.TALL_GRASS)}
 // 마을 터: 풀·나무를 치우고 평평하게
 for(let x=VX-40;x<=VX+40;x++)for(let z=VZ-40;z<=VZ+40;z++){if(Math.hypot(x-VX,z-VZ)>42)continue;for(let y=T+1;y<T+14;y++)put(x,y,z,0,true);if(!get(x,T,z))put(x,T,z,B.GRASS,true)}
 // 광장 + 길
 const road=B.GRAVEL||B.COBBLE,plaza=B.STONE_BRICKS||B.COBBLE,cob=B.COBBLE||B.STONE;
 for(let x=VX-10;x<=VX+10;x++)for(let z=VZ-10;z<=VZ+10;z++){const d=Math.hypot(x-VX,z-VZ);if(d>10.4)continue;put(x,T,z,d>9.4?cob:plaza,true)}
 const roadR=(x0,z0,x1,z1)=>{for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)for(let z=Math.min(z0,z1);z<=Math.max(z0,z1);z++)if(Math.hypot(x-VX,z-VZ)>9.4)put(x,T,z,road,true)};
 roadR(VX-1,VZ-21,VX+1,VZ-9);roadR(VX+9,VZ-1,VX+20,VZ+1);roadR(VX-22,VZ-1,VX-9,VZ+1);roadR(VX-31,VZ+2,VX-29,VZ+9);roadR(VX-31,VZ-1,VX-22,VZ+1);roadR(VX+9,VZ+11,VX+33,VZ+12);roadR(VX+6,VZ+6,VX+10,VZ+12);
 // 집 짓기
 const house=(x0,z0,W,D,H,door,o)=>{const x1=x0+W-1,z1=z0+D-1;
  for(let x=x0-1;x<=x1+1;x++)for(let z=z0-1;z<=z1+1;z++)for(let y=T+1;y<=T+H+Math.ceil(Math.min(W,D)/2)+2;y++)put(x,y,z,0,true);
  for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)put(x,T,z,o.floor,true);
  const dc=door==='s'||door==='n'?[Math.floor((x0+x1)/2),door==='s'?z1:z0]:[door==='e'?x1:x0,Math.floor((z0+z1)/2)];
  for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const edge=x===x0||x===x1||z===z0||z===z1;if(!edge)continue;const corner=(x===x0||x===x1)&&(z===z0||z===z1);
   for(let y=T+1;y<=T+H;y++){let b=corner?o.corner:o.wall;const along=(x===x0||x===x1)?z-z0:x-x0;if(!corner&&y===T+2&&along%3===1&&Math.hypot(x-dc[0],z-dc[1])>1.5)b=B.GLASS;if(x===dc[0]&&z===dc[1]&&y<=T+2)b=0;put(x,y,z,b,true)}}
  for(let k=0;;k++){const a0=x0-1+k,a1=x1+1-k,c0=z0-1+k,c1=z1+1-k;if(a0>a1||c0>c1)break;for(let x=a0;x<=a1;x++)for(let z=c0;z<=c1;z++)put(x,T+H+1+k,z,o.roof,true)}
  put(x0+1,T+H,z0+1,B.LAMP,true);put(x1-1,T+H,z1-1,B.LAMP,true);
  return dc};
 const plank=B.PLANK,log=B.LOG;
 // 촌장 집 (북쪽 · 문이 광장을 봐요)
 house(VX-6,VZ-30,13,9,5,'s',{floor:plank,wall:plank,corner:log,roof:B.BRICK||plank});
 for(let x=VX-5;x<=VX+5;x++)put(x,VT+1,VZ-29,B.SHELF||plank,true);put(VX-4,VT+1,VZ-25,B.TABLE,true);put(VX+4,VT+1,VZ-25,B.STORE,true);chests.push([VX+4,VT+1,VZ-25,'chief']);
 put(VX-2,VT+1,VZ-21,B.HAY||plank,true);put(VX+2,VT+1,VZ-21,B.HAY||plank,true);
 // 대장간 (동쪽)
 house(VX+20,VZ-5,11,11,5,'w',{floor:cob,wall:cob,corner:B.STONE_BRICKS||B.STONE,roof:B.STONE_BRICKS||cob});
 put(VX+28,VT+1,VZ-3,B.FURNACE,true);put(VX+29,VT+1,VZ-3,B.FURNACE,true);put(VX+28,VT+1,VZ+3,B.ANVIL||B.IRONB,true);put(VX+24,VT+1,VZ-3,B.TABLE,true);put(VX+29,VT+1,VZ+3,B.STORE,true);chests.push([VX+29,VT+1,VZ+3,'smith']);put(VX+22,VT+1,VZ+3,B.IRONB||cob,true);
 // 집 1 (서쪽)
 house(VX-30,VZ-5,9,9,4,'e',{floor:plank,wall:plank,corner:log,roof:B.SPRUCE_LOG||log});
 put(VX-28,VT+1,VZ-3,B.TABLE,true);put(VX-28,VT+1,VZ+2,B.STORE,true);chests.push([VX-28,VT+1,VZ+2,'home']);put(VX-25,VT+1,VZ-3,B.HAY||plank,true);
 // 집 2 (남서쪽 · 물약 집)
 house(VX-34,VZ+10,9,8,4,'n',{floor:plank,wall:B.SANDSTONE||plank,corner:log,roof:B.SPRUCE_LOG||log});
 if(B.BREWING)put(VX-32,VT+1,VZ+15,B.BREWING,true);put(VX-28,VT+1,VZ+15,B.STORE,true);chests.push([VX-28,VT+1,VZ+15,'potion']);put(VX-32,VT+1,VZ+12,B.TABLE,true);
 // 말라 죽은 밭
 for(const [x0,z0] of VPLOTS){for(let a=0;a<9;a++)for(let c=0;c<9;c++){const x=x0+a,z=z0+c,edge=!a||!c||a===8||c===8;put(x,T,z,edge?log:c===4?B.WATER:(B.COARSE_DIRT||B.DIRT),true);put(x,T+1,z,0,true);if(!edge&&c!==4&&B.DEAD_BUSH&&r()<.65)put(x,T+1,z,B.DEAD_BUSH,true)}}
 // 광장 가운데: 역병 포탈 (닫혀 있어요) + 버튼
 for(let a=-2;a<=2;a++)for(let y=1;y<=6;y++){const fr=Math.abs(a)===2||y===1||y===6;put(VX+a,T+y,VZ,fr?B.PLAGUE_FRAME:B.PLAGUE_PORTAL_OFF,true)}
 put(BTN[0],BTN[1],BTN[2],B.VIL_BUTTON,true);
 for(const [a,c] of [[-7,-7],[7,-7],[-7,7],[7,7]]){for(let y=1;y<=3;y++)put(VX+a,T+y,VZ+c,log,true);put(VX+a,T+4,VZ+c,B.LAMP,true)}
 return chests}
function vilChestLoot(kind){const a=new Array(27).fill(null),L={chief:[['bread',6],['emerald',4],['golden_apple',1],['book',2],['apple',5]],smith:[['iron',8],['coal',12],['iron_pick',0],['shield',0],['arrow',16]],home:[['bread',4],['carrot',6],['potato',6],['wool',4],['seeds',8]],
  potion:[['nether_wart',8],['blaze_powder',4],['glass_bottle',6],['sugar',6],['spider_eye',3],['potion_water',3],['redstone',4],['glowstone_dust',4],['gunpowder',3]]}[kind]||[];
 let i=0;for(const [k0,n] of L){const k=k0==='iron_pick'?(ITEM.pick3?'pick3':null):k0;if(!k||!ITEM[k])continue;const it=ITEM[k];const q={k,n:Math.max(1,n)};if(it.dur)q.d=it.dur;if(!stackable(k))q.n=1;a[i]=q;i+=2;if(i>=27)break;
  if(!stackable(k)&&n>1)for(let j=1;j<n&&i<27;j++){a[i]={k,n:1};i+=2}}return a}
// 예전(반지름 150) 마을 섬을 반으로 줄여요: 바깥쪽의 땅 · 나무 · 풀만 치워요 (한 번만)
function trimVil(w){const nat=new Set([B.GRASS,B.DIRT,B.STONE,B.COAL,B.IRON,B.GOLD,B.CRYSTAL,B.LAPIS,B.LOG,B.LEAVES,B.TALL_GRASS,B.FERN]);let n=0;for(let x=VX-152;x<=VX+152;x++)for(let z=VZ-152;z<=VZ+152;z++){if(x<0||z<0||x>=OWX||z>=OWZ||Math.hypot(x-VX,z-VZ)<=VR+.5||Math.hypot(x-440,z-230)<=56)continue;for(let y=0;y<80;y++){const i=(y*OWZ+z)*OWX+x;if(w[i]&&nat.has(w[i])){w[i]=0;n++}}}S.vilSm=1;return n}
// 예전 아이스 섬 자리 (152,152)는 이제 마을이라서 치워요
function clearOldIce(w){const I=(x,y,z)=>(y*OWZ+z)*OWX+x,R=73,C=320;for(let x=C-R;x<=C+R;x++)for(let z=C-R;z<=C+R;z++){if(x<0||z<0||x>=OWX||z>=OWZ||Math.hypot(x-C,z-C)>R)continue;for(let y=0;y<64;y++)w[I(x,y,z)]=0}
 const inOld=k=>{const [x,,z]=k.split(',').map(Number);return Math.hypot(x-C,z-C)<=R};for(const o of [S.chests,S.furn,S.signs,S.notes,S.jukes,S.frames,S.stands,S.brew])if(o)for(const k of Object.keys(o))if(inOld(k))delete o[k];
 if(S.spawn&&Math.hypot(S.spawn[0]-C,S.spawn[2]-C)<=R)S.spawn=null;S.oldIceCleared=1}
// 예전 마을 자리 (214,214 · 섬 끝까지 107칸)를 치우고 50칸 거리로 옮겨요
function clearOldVil(w){const I=(x,y,z)=>(y*OWZ+z)*OWX+x,C=382,R=152;for(let x=C-R;x<=C+R;x++)for(let z=C-R;z<=C+R;z++){if(x<0||z<0||x>=OWX||z>=OWZ||Math.hypot(x-C,z-C)>R)continue;for(let y=0;y<64;y++)w[I(x,y,z)]=0}
 const inOld=k=>{const [x,,z]=k.split(',').map(Number);return Math.hypot(x-C,z-C)<=R};for(const o of [S.chests,S.furn,S.signs,S.notes,S.jukes,S.frames,S.stands,S.brew])if(o)for(const k of Object.keys(o))if(inOld(k))delete o[k];
 if(S.spawn&&Math.hypot(S.spawn[0]-C,S.spawn[2]-C)<=R)S.spawn=null;S.oldVilCleared=1}
function regrow(w0,ox,oz,dx=0,dz=0){const w=new Uint16Array(OWX*OWY*OWZ),sx0=Math.max(0,-dx),sx1=Math.min(ox,OWX-dx);if(sx1<=sx0)return w;for(let y=0;y<64;y++)for(let z=0;z<oz;z++){const nz=z+dz;if(nz<0||nz>=OWZ)continue;const a=(y*oz+z)*ox,b=(y*OWZ+nz)*OWX;w.set(w0.subarray(a+sx0,a+sx1),b+sx0+dx)}return w}
// 예전 월드(원블록이 32,32)를 새 자리(CX,CZ)로 통째로 옮겨요: 블록 · 상자 · 위치 · 침대 모두
function migrateOrigin(data){if(!data||typeof data!=='object')return data;const org=typeof data.org==='number'?data.org:32,d=CX-org;if(!d)return data;data={...data,org:CX};
 let isOld=()=>false;if(data.w){const sz=Array.isArray(data.sz)&&data.sz[0]>64?data.sz:[64,64,64],old=unpackWorld(data.w,sz[0]*64*sz[2]);isOld=(x,y,z)=>x>=0&&z>=0&&y>=0&&x<sz[0]&&z<sz[2]&&y<64&&!!old[(y*sz[2]+z)*sz[0]+x];data.__w=regrow(old,sz[0],sz[2],d,d)}
 const mv=k=>{const p=String(k).split(',').map(Number);if(p.length!==3||p.some(isNaN)||!isOld(p[0],p[1],p[2]))return k;return(p[0]+d)+','+p[1]+','+(p[2]+d)},out=k=>{const p=String(k).split(',').map(Number);return p.length===3&&(p[0]>=OWX||p[2]>=OWZ)};
 for(const f of ['chests','furn','notes','signs','jukes','frames','stands','brew'])if(data[f]&&typeof data[f]==='object'){const o={};for(const [k,v] of Object.entries(data[f])){const nk=mv(k);if(nk!==k&&out(nk))continue;o[nk]=v}data[f]=o}
 if(Array.isArray(data.grow))data.grow=data.grow.map(mv).filter(k=>!out(k));
 const inO=!data.dim||data.dim==='o'||data.dim==='b';if(inO&&Array.isArray(data.pos))data.pos=[data.pos[0]+d,data.pos[1],data.pos[2]+d];
 if(Array.isArray(data.spawn))data.spawn=[data.spawn[0]+d,data.spawn[1],data.spawn[2]+d];
 if(inO&&Array.isArray(data.ents))data.ents=data.ents.map(e=>e&&typeof e==='object'?{...e,x:e.x+d,z:e.z+d}:e);
 if(inO&&Array.isArray(data.mobs))data.mobs=data.mobs.map(m=>Array.isArray(m)?[m[0],+m[1]+d,m[2],+m[3]+d]:m);
 return data}

// ================= 촌장 · 역병의 모찌 · 역병의 왕 =================
MOBT.push('chief','plague','plague_king');
MOB.chief={n:'촌장',hp:999,sp:0,pass:1,stay:1,vil:1,npc:1};
MOB.plague={n:'역병의 모찌',hp:40,sp:1.8,dmg:[0,2,3],xp:8,vil:1,stay:1,psn:2};
MOB.plague_king={n:'역병의 왕',hp:180,sp:1.3,xp:150,vil:1,stay:1,boss:1,sc:2.3};
MESH.chief=v=>MESH.villager(v);
// 모찌 촌장: 하얀 찹쌀떡 몸 · 하얀 수염 · 밀짚모자 · 나무 지팡이 (어느 화면에서나 늘 집 앞에 있어요)
const CHIEF_MESH=v=>{const bx=G.Vox.box,c='#fff4e2',sh='#f0dcc0';
 bx(v,-.38,.04,-.32,.38,.6,.32,c);bx(v,-.32,.6,-.27,.32,.72,.27,c);bx(v,-.4,0,-.34,.4,.1,.34,sh);
 bx(v,-.2,.42,.32,-.1,.52,.33,'#22243a');bx(v,.1,.42,.32,.2,.52,.33,'#22243a');bx(v,-.17,.49,.33,-.13,.52,.335,'#ffffff');bx(v,.13,.49,.33,.17,.52,.335,'#ffffff');
 bx(v,-.24,.54,.32,-.06,.57,.335,'#e8e8f0');bx(v,.06,.54,.32,.24,.57,.335,'#e8e8f0');
 bx(v,-.32,.36,.32,-.22,.42,.335,'#ffb0c0');bx(v,.22,.36,.32,.32,.42,.335,'#ffb0c0');
 bx(v,-.2,.1,.32,.2,.38,.37,'#ffffff');bx(v,-.14,.02,.33,.14,.1,.38,'#f4f4fa');bx(v,-.06,.3,.36,.06,.36,.39,'#ffd0b0');
 bx(v,-.48,.7,-.42,.48,.76,.42,'#d8a84a');bx(v,-.3,.76,-.26,.3,.98,.26,'#e8c060');bx(v,-.31,.78,-.27,.31,.83,.27,'#b83a2a');
 bx(v,.44,0,.06,.5,.9,.12,'#8a5a2b');bx(v,.4,.88,.02,.54,.98,.16,'#6b4423');bx(v,.38,.4,.02,.46,.48,.2,c)};
// 역병의 모찌: 축 처진 보라·초록 찹쌀떡 · 곰팡이 점 · 뚝뚝 떨어지는 점액 · 멍한 눈
MESH.plague=v=>{const bx=G.Vox.box,c='#9a7ab8',dk='#6a4a88',g='#8ad84a',gd='#4a8a2a';
 bx(v,-.38,.04,-.32,.38,.58,.32,c);bx(v,-.32,.58,-.27,.32,.7,.27,c);bx(v,-.4,0,-.34,.4,.12,.34,dk);
 for(const [a,b,s] of [[-.3,.45,.06],[.18,.52,.05],[-.05,.3,.05],[.28,.2,.05],[-.22,.15,.04]])bx(v,a-s,b-s,.32,a+s,b+s,.335,g);
 for(const [a,b] of [[-.32,-.1],[.3,.12],[0,-.27]])bx(v,a-.05,.5,b-.05,a+.05,.66,b+.05,g);
 bx(v,-.2,.36,.32,-.09,.48,.33,'#1a0a1a');bx(v,.09,.36,.32,.2,.48,.33,'#1a0a1a');bx(v,-.17,.44,.33,-.13,.47,.335,'#c8ff7a');bx(v,.12,.44,.33,.16,.47,.335,'#c8ff7a');
 bx(v,-.2,.47,.32,-.08,.5,.335,dk);bx(v,.08,.47,.32,.2,.5,.335,dk);
 bx(v,-.12,.2,.32,.12,.26,.335,'#2a1a2a');bx(v,-.06,.12,.32,-.02,.2,.335,g);bx(v,.04,.08,.32,.08,.2,.335,g);
 bx(v,-.52,.32,-.08,-.38,.42,.34,c);bx(v,.38,.32,-.08,.52,.42,.34,c);bx(v,-.5,.28,.3,-.4,.34,.4,g);bx(v,.4,.28,.3,.5,.34,.4,g);
 bx(v,-.1,.7,-.04,.1,.74,.04,gd)};
// 역병의 왕: 큰 역병의 모찌 + 왕관
MESH.plague_king=v=>{const bx=G.Vox.box,gold='#ffd23f';MESH.plague(v);
 bx(v,-.3,.72,-.25,.3,.8,.25,gold);for(const [a,c] of [[-.27,-.22],[0,-.22],[.27,-.22],[-.27,.22],[0,.22],[.27,.22]])bx(v,a-.04,.8,c-.04,a+.04,.94,c+.04,gold);
 bx(v,-.05,.8,.22,.05,.88,.26,'#8aff4a');bx(v,-.2,.74,.25,-.12,.78,.26,'#d45aff');bx(v,.12,.74,.25,.2,.78,.26,'#d45aff');bx(v,-.36,.56,-.36,.36,.62,-.3,'#5a2a7a')};
// 마을 상태: q 0 아직 · 1 퀘스트 받음 · 2 모찌들이 나오는 중 · 3 역병의 왕 · 4 끝
const VNUM=10;
function vilState(){if(!S.vil||typeof S.vil!=='object')S.vil={q:0};return S.vil}
function vilLoad(d){S.vil=d&&typeof d==='object'?{q:Math.max(0,Math.min(4,d.q|0))}:{q:0};if(S.vil.q===2||S.vil.q===3)S.vil.q=1;S.vilSeen=S.vil.q;S.vfx=[];S.gas=[];S.vilPortal=0}
const vilSnap=()=>S.vil?{q:S.vil.q|0}:null;
function setPortal(open){const b=open?B.PLAGUE_PORTAL:B.PLAGUE_PORTAL_OFF;for(const [x,y,z] of PORTAL_IN)if(getB(x,y,z)!==b&&(getB(x,y,z)===B.PLAGUE_PORTAL||getB(x,y,z)===B.PLAGUE_PORTAL_OFF))ed(x,y,z,b)}
function poof(x,y,z,n,c){for(let i=0;i<n;i++)S.parts.push({x,y:y+.4+Math.random(),z,vx:(Math.random()-.5)*4,vy:Math.random()*4,vz:(Math.random()-.5)*4,t:0,c:c||(i%2?'#8aff4a':'#a85ad8')})}
function spawnPlague(t,x,z){const m=newMob(t,x,VT+1,z);m.keep=1;m.yaw=0;S.mobs.push(m);poof(m.x,m.y,m.z,t==='plague_king'?40:14);return m}
const hostLike=()=>!MP.on||MP.host;
// 촌장과 이야기
const CHIEF_TALK=['이 마을은 한때는 곡식이 풍부한 마을이었지.','그런데 갑자기 역병의 모찌들이 쳐들어와서…','우리 마을의 곡식들이 다 죽었네.','역병의 모찌들을 처리해 줄 수 있겠나?\n\n보상: 황금 당근 64개\n(마을 가운데 버튼을 밟으면 시작된다네)'];
function talkChief(m){const V=vilState();chiefHide();
 if(V.q===4){showDialog('촌장','고맙네, 용사여!\n자네 덕분에 마을에 다시 곡식이 자라기 시작했어.',[{label:'다행이에요',main:true}]);return}
 if(V.q===2||V.q===3){showDialog('촌장','어서! 역병의 모찌들을 물리쳐 주게!',[{label:'알겠어요',main:true}]);return}
 if(V.q===1){showDialog('촌장','마을 가운데에 있는 버튼을 밟으면 포탈이 열린다네.\n역병의 모찌는 독이 있으니 조심하게!',[{label:'알겠어요',main:true}]);return}
 let i=0;const next=()=>{const last=i===CHIEF_TALK.length-1;showDialog('촌장',CHIEF_TALK[i],last?[{label:'맡겨 주세요!',main:true,fn:acceptQuest},{label:'다음에 할게요'}]:[{label:'다음',main:true,fn:()=>{i++;setTimeout(next,0)}}])};next()}
// 친구도 방장처럼 퀘스트를 받고 버튼을 밟을 수 있어요 (방장에게 부탁해요)
function vilAsk(k){MP.vr=[++MP.vrs,k];MP.sendT=0}
function vilGuestReq(k,who){const V=vilState();if(k==='a'&&V.q===0){acceptQuest();toast(`${who}님이 촌장의 퀘스트를 받았어요`)}else if(k==='s'&&V.q===1){startWave();toast(`${who}님이 마을 버튼을 밟았어요`)}}
function acceptQuest(){const V=vilState();if(MP.on&&!MP.host){if(V.q===0){vilAsk('a');banner('퀘스트: 역병의 모찌','마을 가운데 버튼을 밟으면 포탈이 열려요 · 보상: 황금 당근 64개')}return}if(V.q>0)return;V.q=1;S.vilSeen=1;banner('퀘스트: 역병의 모찌','마을 가운데 버튼을 밟으면 포탈이 열려요 · 보상: 황금 당근 64개');if(MP.on)MP.sendT=0}
function startWave(){const V=vilState();V.q=2;V.sp=0;S.vilST=.6;S.vilBT=0;setPortal(true);S.shake=.4;snd('boom',null,VX,VT+3,VZ);poof(VX+.5,VT+2,VZ+.5,40);if(MP.on)MP.sendT=0}
// 매 프레임 (방장 · 혼자일 때 몬스터를 만들어요. 화면 효과는 모두)
function vilTick(dt){if(!S||S.dim!=='o'||S.ice<2){chiefHide();return}const V=vilState(),host=hostLike();
 // 상태가 바뀌면 모두에게 알려요
 if(S.vilSeen!==V.q){const p=S.vilSeen;S.vilSeen=V.q;const near=Math.hypot(PL.x-VX,PL.z-VZ)<90;
  if(V.q===2)banner('역병 포탈이 열렸어요!','역병의 모찌 10마리가 몰려와요 · 독을 조심해요');
  else if(V.q===3){banner('누가 나의 아이들을 해쳤는가!','역병의 왕이 포탈에서 나타나요!');S.shake=.6}
  else if(V.q===4&&p!=null&&p>=2){reviveFarms();banner('역병의 왕을 물리쳤어요!','마을에 다시 곡식이 자라요 · 보상: 황금 당근 64개');if(near){const left=addInv('golden_carrot',64,true);if(left>0)spawnDrop('golden_carrot',left,PL.x,PL.y+.5,PL.z,0,2,0)}}}
 // 버튼 밟기 (친구도 돼요)
 {const ub=getB(Math.floor(PL.x),Math.floor(PL.y-.1),Math.floor(PL.z));
  if(ub===B.VIL_BUTTON&&PL.ground&&!S.dead){if(!S.vilBtn){S.vilBtn=1;snd('click');if(V.q===0)toast('촌장님께 먼저 말을 걸어 보세요 (북쪽 큰 집 앞)');else if(V.q===1){if(host)startWave();else{vilAsk('s');toast('포탈을 여는 중…')}}else if(V.q===4)toast('마을은 이제 평화로워요')}}else S.vilBtn=0}
 if(host){
  if(S.mobs.some(m=>m.t==='chief'))S.mobs=S.mobs.filter(m=>m.t!=='chief');
  if(V.q===2){S.vilST=(S.vilST||0)-dt;if((V.sp|0)<VNUM&&S.vilST<=0){S.vilST=.8;V.sp=(V.sp|0)+1;spawnPlague('plague',VX+.5+(Math.random()-.5)*2.4,VZ+1.6)}
   if((V.sp|0)>=VNUM&&!S.mobs.some(m=>m.t==='plague')){V.q=3;S.vilBT=2.5;if(MP.on)MP.sendT=0}}
  else if(V.q===3){if(S.vilBT>0){S.vilBT-=dt;if(S.vilBT<=0){const k=spawnPlague('plague_king',VX+.5,VZ+2.5);k.spT=3;snd('boom',null,VX,VT+3,VZ)}}
   else if(!S.mobs.some(m=>m.t==='plague_king')){V.q=1;setPortal(false)}}
  if((V.q===2||V.q===3)&&getB(VX,VT+3,VZ)===B.PLAGUE_PORTAL_OFF)setPortal(true);
  if((V.q<2||V.q===4)&&getB(VX,VT+3,VZ)===B.PLAGUE_PORTAL)setPortal(false)}
 if(S.vilRevive){S.vilRevive=0;reviveFarms()}chiefTick(dt);vfxStep(dt);gasStep(dt);nauseaCss()}
function chiefTick(dt){const d=Math.hypot(PL.x-CHIEF_AT[0],PL.z-CHIEF_AT[2]),near=d<3.6&&Math.abs(PL.y-CHIEF_AT[1])<3&&!S.dead;
 const want=d<10?Math.atan2(PL.x-CHIEF_AT[0],PL.z-CHIEF_AT[2]):0;let dy=want-(S.chiefYaw||0);while(dy>Math.PI)dy-=6.283;while(dy<-Math.PI)dy+=6.283;S.chiefYaw=(S.chiefYaw||0)+dy*Math.min(1,dt*5);
 let b=$('obTalk');if(!b){b=document.createElement('button');b.id='obTalk';b.className='nb glass';b.textContent='💬 촌장과 대화';b.onclick=e=>{e.stopPropagation();talkChief()};b.addEventListener('pointerdown',e=>e.stopPropagation());$('ob').appendChild(b)}
 const show=near&&panelKind!=='dlg';if(b.style.display!==(show?'block':'none'))b.style.display=show?'block':'none';
 if(near&&!S.chiefHi){S.chiefHi=1;floatT(CHIEF_AT[0],CHIEF_AT[1]+1.6,CHIEF_AT[2],'촌장: 어서 오게, 젊은이!','#ffe08a')}else if(d>6)S.chiefHi=0}
function chiefHide(){const b=$('obTalk');if(b)b.style.display='none'}
// 몬스터 움직임 (bossStep에서 불러요)
function vilStep(m,dt,tg,near,nd){const M=MOB[m.t];
 if(m.t==='chief'){m.x=CHIEF_AT[0];m.z=CHIEF_AT[2];m.kx=m.kz=0;m.vy=Math.max(-26,m.vy-22*dt);moveBody(m,0,m.vy*dt,0);if(m.y<VT){m.y=CHIEF_AT[1];m.vy=0}
  let best=null,bd=9;for(const p of [[PL.x,PL.y,PL.z],...[...MP.peers.values()].filter(r=>r.x!=null).map(r=>[r.x,r.y,r.z])]){const d=Math.hypot(p[0]-m.x,p[2]-m.z);if(d<bd){bd=d;best=p}}
  const want=best?Math.atan2(best[0]-m.x,best[2]-m.z):0;let dy=want-m.yaw;while(dy>Math.PI)dy-=6.283;while(dy<-Math.PI)dy+=6.283;m.yaw+=dy*Math.min(1,dt*5);m.walk=0;return true}
 // 가장 가까운 사람을 멀리서도 쫓아가요
 let tgt=null,td=99;for(const p of tg){const d=Math.hypot(p[0]-m.x,p[1]-m.y,p[2]-m.z);if(d<td){td=d;tgt=p}}
 let mx=0,mz=0,sp=M.sp*(m.slowT>0?.5:1);if(m.slowT>0)m.slowT-=dt;
 if(m.t==='plague_king'){const half=m.hp<M.hp*.5;
  if(tgt&&td<40){const dx=tgt[0]-m.x,dz=tgt[2]-m.z,l=Math.hypot(dx,dz)||1;m.yaw=Math.atan2(dx,dz);if(l>3.2){mx=dx/l;mz=dz/l}
   if(Math.hypot(m.x-VX,m.z-VZ)>26){const bx=VX-m.x,bz=VZ-m.z,bl=Math.hypot(bx,bz)||1;mx=bx/bl;mz=bz/bl}
   // 붙으면 밀쳐내요
   if(l<2.7){m.push=(m.push||0)-dt;if(m.push<=0){m.push=1.8;poof(m.x,m.y,m.z,12);if(Math.hypot(PL.x-m.x,PL.z-m.z)<2.9){S.hurtT=Math.min(S.hurtT,0);hurt([0,3,4][DIFF_I()]||3,'plague_king',(PL.x-m.x)/l*2,(PL.z-m.z)/l*2)}}}
   // 5초마다 1 · 2 · 3번 중 하나
   m.spT=(m.spT??5)-dt;if(m.spT<=0){m.spT=half?4.2:5;let p=1+Math.floor(Math.random()*3);if(p===3&&S.mobs.filter(q=>q.t==='plague').length>=6)p=1+Math.floor(Math.random()*2);
    if(p===1){vfxAdd({k:'pg',x:m.x,z:m.z,r:7,t:1});snd('hiss',null,m.x,m.y,m.z)}
    else if(p===2){vfxAdd({k:'ng',x:tgt[0],z:tgt[2],r:5,t:2})}
    else{for(let i=0;i<3;i++){const a=Math.random()*6.283;spawnPlague('plague',m.x+Math.cos(a)*2.5,m.z+Math.sin(a)*2.5)}banner('역병의 모찌 소환!','역병의 왕이 아이들을 불렀어요');S.vilSum=1}}}
  sp=M.sp*(half?1.25:1)}
 else if(tgt&&td<48){const dx=tgt[0]-m.x,dz=tgt[2]-m.z,l=Math.hypot(dx,dz)||1;m.yaw=Math.atan2(dx,dz);if(l>.7){mx=dx/l;mz=dz/l}}
 else{m.ai.tt-=dt;if(m.ai.tt<=0){m.ai.tt=2+Math.random()*3;m.ai.go=Math.random()<.5;m.yaw=Math.random()*6.283}if(m.ai.go){mx=Math.sin(m.yaw);mz=Math.cos(m.yaw)}}
 if((mx||mz)&&m.ground&&!groundAhead(m.x+mx*.8,m.y+.1,m.z+mz*.8)){mx=mz=0}
 const hit=moveBody(m,(mx*sp+m.kx)*dt,0,(mz*sp+m.kz)*dt);m.kx*=Math.exp(-5*dt);m.kz*=Math.exp(-5*dt);if(hit&&m.ground&&(mx||mz)){m.vy=7.4;m.ground=false}
 m.vy=Math.max(-26,m.vy-22*dt);moveBody(m,0,m.vy*dt,0);m.walk=mx||mz?1:0;if(m.y<-8)m.gone=true;
 if(Math.random()<dt*3)S.parts.push({x:m.x+(Math.random()-.5)*.6,y:m.y+.3,z:m.z+(Math.random()-.5)*.6,vx:0,vy:.5,vz:0,t:.3,c:'#8ad84a'});return true}
function vilLoot(t,x,y,z){const r=n=>Math.floor(Math.random()*(n+1));if(t==='plague'){spawnDrop('plague_goo',1+r(1),x,y+.4,z,(Math.random()-.5)*2,3,(Math.random()-.5)*2);if(Math.random()<.3&&ITEM.spider_eye)spawnDrop('spider_eye',1,x,y+.4,z,(Math.random()-.5)*2,3,(Math.random()-.5)*2);addXp(8,x,y+1,z)}}
function vilBossDead(m){const V=vilState();V.q=4;setPortal(false);for(const q of S.mobs)if(q.t==='plague'){q.gone=true;poof(q.x,q.y,q.z,10)}addXp(150);spawnDrop('plague_crown',1,m.x,m.y+1.2,m.z,0,4,0);spawnDrop('plague_goo',6,m.x,m.y+1,m.z,1,4,0);
 S.vfx=[];S.shake=.6;if(MP.on)MP.sendT=0}
// 밭 되살리기: 칸이 많아서 친구 서버로 보내지 않고 각자 화면에서 똑같이 바꿔요 (방장 월드는 저장돼요)
function reviveFarms(){for(const [x0,z0] of VPLOTS)for(let a=1;a<8;a++)for(let c=1;c<8;c++){if(c===4)continue;const x=x0+a,z=z0+c;if(getB(x,VT,z)!==B.WATER){setB(x,VT,z,B.FARM);setB(x,VT+1,z,B.WHEAT3)}}
 for(let i=0;i<60;i++)S.parts.push({x:VX+18+Math.random()*24,y:VT+1.5,z:VZ+18+Math.random()*24,vx:0,vy:2+Math.random()*2,vz:0,t:0,c:i%2?'#ffe14a':'#8ad84a'})}
// ---------- 가스 공격: 범위 표시 → 터짐 ----------
let vfxId=0;
function vfxAdd(o){o.id=++vfxId;o.t0=o.t;S.vfx=S.vfx||[];S.vfx.push(o);if(MP.on&&MP.host)MP.sendT=0}
function vfxStep(dt){if(!S.vfx)return;for(const f of S.vfx){f.t-=dt;if(f.t>0||f.done)continue;f.done=1;
  const pois=f.k==='pg',col=pois?['#5aff3a','#8ad84a','#3a8a1a','#a85ad8']:['#ff8ad8','#d46aff','#ffd23f','#b06ad8'];
  for(let i=0;i<(pois?70:50);i++){const a=Math.random()*6.283,d=Math.sqrt(Math.random())*f.r;S.gas.push({x:f.x+Math.cos(a)*d,y:VT+1+Math.random()*1.6,z:f.z+Math.sin(a)*d,t:0,life:1.4+Math.random()*1.2,r:.5+Math.random()*.9,c:col[i%4]})}
  S.shake=Math.max(S.shake||0,.25);snd('boom',null,f.x,VT+1,f.z);
  if(!S.dead&&!creative()&&Math.hypot(PL.x-f.x,PL.z-f.z)<=f.r&&Math.abs(PL.y-(VT+1))<4){S.fx=S.fx||{};if(pois){const c=S.fx.poison;S.fx.poison={t:Math.max(10,c?c.t:0),lv:1,a:c?c.a:0};floatT(PL.x,PL.y+1.7,PL.z,'☠ 독가스!','#8aff4a')}
   else{S.fx.nausea={t:5,lv:1};floatT(PL.x,PL.y+1.7,PL.z,'@ 멀미 가스!','#ff8ad8')}}}
 S.vfx=S.vfx.filter(f=>!f.done||f.t>-.3)}
function gasStep(dt){if(!S.gas)S.gas=[];for(const g of S.gas){g.t+=dt;g.y+=dt*.35}S.gas=S.gas.filter(g=>g.t<g.life)}
function vilDraw(x,m){if(S.dim!=='o')return;if(S.ice>=2&&Math.hypot(PL.x-CHIEF_AT[0],PL.z-CHIEF_AT[2])<30){const s=project(m,[CHIEF_AT[0],CHIEF_AT[1]+1.45,CHIEF_AT[2]]);if(s){x.font='700 13px Galmuri11,sans-serif';x.textAlign='center';const t='촌장',w=x.measureText(t).width+12;x.fillStyle='rgba(16,14,34,.7)';x.fillRect(s[0]-w/2,s[1]-16,w,19);x.fillStyle='#ffe08a';x.fillText(t,s[0],s[1]-2)}}if(!S.gas||!S.gas.length)return;for(const g of S.gas){const s=project(m,[g.x,g.y,g.z]);if(!s||s[2]>60)continue;const k=g.t/g.life,rr=Math.max(3,g.r*(1+k)*VH/(2*Math.tan(FOV/2))/s[2]);x.globalAlpha=.42*(1-k);x.fillStyle=g.c;x.beginPath();x.arc(s[0],s[1],rr,0,7);x.fill()}x.globalAlpha=1}
// 범위 표시 그림 (원 · 가운데 기둥)
const VCOL={pg:['#3aff2a','#8aff4a','#e8ff9a'],ng:['#ff3ad8','#ff8ad8','#ffe14a']};
const vRing=(R,k)=>v=>{const bx=G.Vox.box,[C,,H]=VCOL[k],n=Math.round(R*9);for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.cos(a)*R,z=Math.sin(a)*R;bx(v,x-.22,0,z-.22,x+.22,.22,z+.22,C)}bx(v,-.1,0,-.1,.1,6,.1,H);bx(v,-.3,6,-.3,.3,6.6,.3,H)};
const vDisc=k=>v=>{const bx=G.Vox.box,F=VCOL[k][1];for(let i=-10;i<10;i++){const z0=i/10,z1=(i+1)/10,zm=(z0+z1)/2,hw=Math.sqrt(Math.max(0,1-zm*zm));bx(v,-hw,0,z0,hw,.02,z1,F)}};
function vilMeshes(ml){if(S.dim!=='o'||S.ice<2)return;const now=performance.now()/1000;
 ml.push({key:'mochi_chief',make:CHIEF_MESH,x:CHIEF_AT[0],y:CHIEF_AT[1]+Math.abs(Math.sin(now*2))*.03,z:CHIEF_AT[2],yaw:S.chiefYaw||0,s:1.15});if(!S.vfx)return;
 for(const f of S.vfx){if(f.done)continue;const p=1-Math.max(0,f.t)/f.t0,blink=f.t<.8?Math.floor(now*(f.t<.4?16:9))%2:Math.floor(now*3)%2,tint=blink?[1,1,.7,.55]:null;
  ml.push({key:'vring'+f.k+f.r,make:vRing(f.r,f.k),x:f.x,y:VT+1.02,z:f.z,tint,lit:1,glow:1});ml.push({key:'vdisc'+f.k,make:vDisc(f.k),x:f.x,y:VT+1.01,z:f.z,s:Math.max(.05,p)*f.r,tint,lit:1,glow:1})}}
// 친구 서버: 상태 · 범위 표시 나누기
function vilSyncOut(o){if(!MP.host)return;if(S.vil)o.vq=S.vil.q|0;if(S.vfx&&S.vfx.length)o.vf=S.vfx.filter(f=>!f.done).slice(-12).map(f=>[f.id,f.k==='pg'?0:1,Math.round(f.x*10),Math.round(f.z*10),f.r,Math.round(f.t*10),Math.round(f.t0*10)])}
function vilSyncIn(o){if(typeof o.vq==='number'){vilState().q=Math.max(0,Math.min(4,o.vq|0))}if(!Array.isArray(o.vf))return;S.vfx=S.vfx||[];const have=new Set(S.vfx.map(f=>f.id));for(const a of o.vf){if(!Array.isArray(a)||have.has(a[0]))continue;S.vfx.push({id:a[0],k:a[1]?'ng':'pg',x:a[2]/10,z:a[3]/10,r:+a[4]||7,t:a[5]/10,t0:a[6]/10||1,remote:1})}}
// ---------- 멀미: 화면이 울렁울렁 ----------
function nauseaK(){const e=S&&S.fx&&S.fx.nausea;if(!e)return 0;return Math.min(1,e.t/1.2)}
function nauseaCam(cam){const k=nauseaK();if(!k)return cam;const t=performance.now()/1000,f=cam.f,yw=Math.sin(t*1.3)*.22*k+Math.sin(t*3.1)*.06*k,pt=Math.sin(t*1.9)*.14*k;
 const c=Math.cos(yw),s=Math.sin(yw);let nf=[f[0]*c+f[2]*s,f[1]+pt,-f[0]*s+f[2]*c];const l=Math.hypot(...nf)||1;nf=nf.map(v=>v/l);return{...cam,f:nf}}
function nauseaUp(cam){const k=nauseaK();if(!k)return null;const t=performance.now()/1000,a=(Math.sin(t*1.6)*.3+Math.sin(t*2.7)*.1)*k,f=cam.f,U=[0,1,0],c=[f[1]*U[2]-f[2]*U[1],f[2]*U[0]-f[0]*U[2],f[0]*U[1]-f[1]*U[0]],cl=Math.hypot(...c)||1;
 return[U[0]*Math.cos(a)+c[0]/cl*Math.sin(a),U[1]*Math.cos(a)+c[1]/cl*Math.sin(a),U[2]*Math.cos(a)+c[2]/cl*Math.sin(a)]}
function nauseaCss(){if(!cv)return;const k=nauseaK();if(!k){if(S.nCss){S.nCss=0;cv.style.transform='';cv.style.filter=''}return}S.nCss=1;const t=performance.now()/1000;
 cv.style.transform=`scale(${1.06+.04*k}) skewX(${(Math.sin(t*2.2)*5*k).toFixed(2)}deg) skewY(${(Math.sin(t*1.7)*3*k).toFixed(2)}deg)`;cv.style.filter=`hue-rotate(${Math.round(Math.sin(t*1.1)*35*k)}deg) saturate(${(1+.5*k).toFixed(2)})`}
function clearNausea(){chiefHide();if(cv){cv.style.transform='';cv.style.filter=''}if(S)S.nCss=0}
