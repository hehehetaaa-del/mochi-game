
// =====================================================================
//  원블록 업데이트: 정글 섬 · 산호 섬 · 달빛 섬 (먼 섬 3개) + 덩굴 모찌/나무왕 · 해파리 모찌/바다 수호자 · 그림자 모찌/달빛 여왕
//  세 섬 가운데에도 하늘 끝까지 닿는 빛기둥이 있어서 다른 섬에서도 보여요.
// =====================================================================
IT('jade','비취','#2fbf6a');
IT('pearl','진주','#f4f4ff');
IT('moon_shard','달 조각','#b070ff');
IT('mango','망고','#ffb02e',{food:4,heal:4});
IT('seaweed_roll','김밥','#2a5a3a',{food:4,heal:3});
IT('star_cake','별 케이크','#d8b8ff',{food:3,heal:3});
ITEM.jungle_crown={n:'나무왕의 왕관',c:'#3fc060',kind:'armor',part:0,def:4,dur:750,trophy:1};
ITEM.coral_crown={n:'산호 왕관',c:'#ff7a8a',kind:'armor',part:0,def:4,dur:750,trophy:1};
ITEM.moon_tiara={n:'달빛 티아라',c:'#c898ff',kind:'armor',part:0,def:4,dur:750,trophy:1};
gearSet('jg','정글','#3fc060',11,10,2700,[3,8,6,3],41,{jg:1});
gearSet('oc','산호','#3fb8c8',11,10,2800,[3,8,6,3],42,{oc:1});
gearSet('dk','달빛','#9a5ae0',12,11,3000,[3,8,6,3],44,{dk:1});
for(const [m,mat] of [['jg','jade'],['oc','pearl'],['dk','moon_shard']]){
 for(const [k,p] of [['pick_',['MMM','.S.','.S.']],['axe_',['MM','MS','.S']],['shovel_',['M','S','S']],['sword_',['M','M','S']]])R(k+m,1,p,{M:mat,S:'stick'});
 R('helm_'+m,1,['MMM','M.M'],{M:mat});R('chest_'+m,1,['M.M','MMM','MMM'],{M:mat});R('legs_'+m,1,['MMM','M.M','M.M'],{M:mat});R('feet_'+m,1,['M.M','M.M'],{M:mat})}
for(const r of RCP)if(!r.h)prepR(r);
{const STK={S:'#8a5a2b',T:'#5e3a1a',U:'#b07a45'};
 const paint=(x,cols)=>{x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,16,0,0);cols.forEach((c,i,a)=>g.addColorStop(i/(a.length-1),c));x.globalAlpha=.45;x.fillStyle=g;x.fillRect(0,0,16,16);x.globalAlpha=1;x.globalCompositeOperation='source-over'};
 for(const [m,cols] of [['jg',['#0a4a1a','#1f8a3a','#5fd070','#d0ffd8']],['oc',['#0a3a5a','#1a8aa8','#4fd8d8','#e0ffff']],['dk',['#2a0a4a','#6a2aa8','#b070ff','#f0e0ff']]]){
  for(const t of ['pick','axe','shovel','sword'])ITEM[t+'_'+m].spr=(x,it)=>{spr(x,SP[t],Object.assign({},RAMP(it.c),STK,{G:shade(it.c,.55)}));paint(x,cols);return true};
  ARM_P.forEach(([p],i)=>{ITEM[p+'_'+m].spr=(x,it)=>{spr(x,SP[['helm','chest','legs','feet'][i]],RAMP(it.c));paint(x,cols);return true}})}
 const fr=(x,c,a)=>{x.fillStyle=c;for(const q of a)x.fillRect(q[0],q[1],q[2],q[3])};
 ITEM.jade.spr=x=>{fr(x,'#0d6a34',[[4,3,8,10],[3,5,10,6]]);fr(x,'#2fbf6a',[[5,3,6,9],[4,5,8,5]]);fr(x,'#8af0b0',[[6,4,2,3]]);return true};
 ITEM.pearl.spr=x=>{fr(x,'#9aa8c8',[[4,4,8,8],[5,3,6,10]]);fr(x,'#f4f4ff',[[5,4,6,7],[4,5,8,5]]);fr(x,'#ffffff',[[6,5,2,2]]);return true};
 ITEM.moon_shard.spr=x=>{fr(x,'#4a1a8a',[[7,1,3,3],[6,4,4,4],[5,8,4,4],[6,12,2,2]]);fr(x,'#b070ff',[[7,1,2,3],[6,4,3,4],[5,8,3,4]]);fr(x,'#f0e0ff',[[7,2,1,1],[6,5,1,2]]);return true};
 ITEM.mango.spr=x=>{fr(x,'#a85a0a',[[4,5,8,8],[5,4,6,10]]);fr(x,'#ffb02e',[[5,5,6,7],[4,6,8,5]]);fr(x,'#ffe070',[[6,6,2,3]]);fr(x,'#3a8a2a',[[8,2,3,2]]);return true};
 ITEM.seaweed_roll.spr=x=>{fr(x,'#1a3a24',[[3,5,10,7]]);fr(x,'#2a5a3a',[[4,4,8,8]]);fr(x,'#f4f4e8',[[6,6,4,4]]);fr(x,'#e8602a',[[7,7,2,2]]);return true};
 ITEM.star_cake.spr=x=>{fr(x,'#6a4a9a',[[3,7,10,6]]);fr(x,'#d8b8ff',[[3,6,10,5]]);fr(x,'#fff',[[4,6,8,1]]);fr(x,'#ffe45a',[[7,2,2,4],[6,3,4,2]]);return true};
 const crown=(c1,c2,c3)=>x=>{fr(x,c1,[[2,8,12,5]]);fr(x,c2,[[2,7,12,5]]);for(const a of [2,6,10])fr(x,c2,[[a,3,3,5]]);fr(x,c3,[[3,2,1,2],[7,2,1,2],[11,2,1,2],[7,9,2,2]]);return true};
 ITEM.jungle_crown.spr=crown('#0a4a1a','#3fc060','#ffe45a');ITEM.coral_crown.spr=crown('#a83a4a','#ff7a8a','#f4f4ff');ITEM.moon_tiara.spr=crown('#4a1a8a','#c898ff','#ffffff')}
const _eatSp3=eatSpecial;eatSpecial=function(k){_eatSp3(k);if(k==='mango'){S.fx.speed={t:40,lv:1};floatT(PL.x,PL.y+1.9,PL.z,'새콤달콤! 신속','#ffb02e')}else if(k==='seaweed_roll'){S.fx.haste={t:40,lv:1};floatT(PL.x,PL.y+1.9,PL.z,'바다 맛! 성급함','#4fd8d8')}else if(k==='star_cake'){S.fx.strength={t:30,lv:1};floatT(PL.x,PL.y+1.9,PL.z,'반짝! 힘','#d8b8ff')}};

// ================= 세 섬 =================
// 원블록(200,200)에서 258칸 · 340칸 · 188칸
const ISL3={jg:{k:'jg',n:'정글 섬',cx:240,cz:445,R:48,T:33,D:24,mn:22,left:7},oc:{k:'oc',n:'산호 섬',cx:445,cz:50,R:44,T:30,D:22,mn:24,left:7},dk:{k:'dk',n:'달빛 섬',cx:52,cz:250,R:46,T:36,D:26,mn:18,left:8}},IGEN3=1,I3IDS=['jg','oc','dk'];
const Bk=(n,f)=>B[n]!==undefined?B[n]:f;
function genJungle(w,seed){const{I,put}=mkPut(w),r=rng(seed^0x6a67),L=ISL3.jg,cx=L.cx,cz=L.cz,T=L.T,R=L.R,chests=[],MC=Bk('MOSSY_COBBLE',B.STONE),PZ=Bk('PODZOL',B.DIRT);
 const topAt=(x,z)=>T+Math.round(3.2*sm2(x,z,12,611)*Math.min(1,Math.max(0,(Math.max(Math.abs(x-cx),Math.abs(z-cz))-20)/8)));
 for(let x=cx-R;x<=cx+R;x++)for(let z=cz-R;z<=cz+R;z++){const d=Math.hypot(x-cx,z-cz);if(d>R)continue;const dep=Math.max(1,Math.floor(L.D*Math.sqrt(Math.max(0,1-(d/R)**2)))),top=topAt(x,z);
  for(let y=T-dep;y<=top;y++){const ft=top-y,fb=y-(T-dep);put(x,y,z,ft===0?(vhash(x,z,612)<.25?PZ:B.GRASS):ft<=3?B.DIRT:fb<=2?MC:B.STONE)}}
 for(let k=0;k<28;k++){const a=r()*6.283,dd=r()*42,x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=T-6-Math.floor(r()*14),ore=[B.COAL,B.IRON,B.GOLD,B.EMERALD_ORE,B.LAPIS,B.CRYSTAL][Math.floor(r()*6)];
  for(let i=0;i<5;i++){const X=x+Math.floor(r()*2),Y=y+Math.floor(r()*2),Z=z+Math.floor(r()*2);if(w[I(X,Y,Z)]===B.STONE)w[I(X,Y,Z)]=ore}}
 // 큰 이끼 신전: 계단식 · 안에 넓은 방 · 남쪽 입구
 const H=16;for(let k=0;k<H;k++){const hw=H-k,y=T+1+k;for(let x=cx-hw;x<=cx+hw;x++)for(let z=cz-hw;z<=cz+hw;z++)put(x,y,z,k%4===3?B.STONE_BRICKS:(x*7+z*3+k)%5===0?MC:B.STONE_BRICKS,true)}
 for(let x=cx-6;x<=cx+6;x++)for(let z=cz-6;z<=cz+6;z++){put(x,T,z,(x+z)&1?MC:B.STONE_BRICKS,true);for(let y=T+1;y<=T+8;y++)put(x,y,z,0,true)}
 for(let x=cx-1;x<=cx+1;x++)for(let z=cz+6;z<=cz+17;z++)for(let y=T+1;y<=T+3;y++)put(x,y,z,0,true);
 for(let z=cz+9;z<=cz+16;z+=7)for(const dx of [-2,2])put(cx+dx,T+2,z,B.GLOWSTONE,true);
 for(const[a,c]of[[-5,-5],[5,-5],[-5,5],[5,5]]){for(let y=T+1;y<=T+7;y++)put(cx+a,y,cz+c,B.JUNGLE_LOG,true);put(cx+a,T+8,cz+c,B.GLOWSTONE,true)}
 for(const dx of [-4,0,4]){put(cx+dx,T+1,cz-5,B.STORE,true);chests.push([cx+dx,T+1,cz-5])}
 for(const dx of [-6,6])put(cx+dx,T+4,cz-1,B.GLOWSTONE,true);
 // 빛기둥: 초록 보석 기둥
 for(let y=T+H+1;y<BEAM_TOP;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(cx+a,y,cz+c,Bk('EMERALD_BLOCK',B.GOLDB),true);
 for(let y=BEAM_TOP;y<BEAM_TOP+3;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(cx+a,y,cz+c,B.GLOWSTONE,true);
 // 정글 나무
 for(let k=0;k<70;k++){const a=r()*6.283,dd=21+r()*(R-23),x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=topAt(x,z);if((w[I(x,y,z)]!==B.GRASS&&w[I(x,y,z)]!==PZ)||w[I(x,y+1,z)])continue;const h=7+Math.floor(r()*6);for(let i=1;i<=h;i++)put(x,y+i,z,B.JUNGLE_LOG,true);
  for(let a2=-3;a2<=3;a2++)for(let c=-3;c<=3;c++){const q=Math.abs(a2)+Math.abs(c);if(q>4)continue;put(x+a2,y+h-1,z+c,B.JUNGLE_LEAVES);if(q<=3)put(x+a2,y+h,z+c,B.JUNGLE_LEAVES);if(q<=1)put(x+a2,y+h+1,z+c,B.JUNGLE_LEAVES)}
  if(B.VINE&&r()<.6)for(let i=1;i<=3;i++)put(x+(i%2?3:-3),y+h-1-i,z,B.VINE)}
 for(let k=0;k<260;k++){const a=r()*6.283,dd=14+r()*(R-16),x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=topAt(x,z);if(Math.max(Math.abs(x-cx),Math.abs(z-cz))<=18)continue;if(w[I(x,y,z)]===B.GRASS&&!w[I(x,y+1,z)])put(x,y+1,z,r()<.3?B.FERN:B.TALL_GRASS)}
 // 이끼 돌집 4곳
 for(let k=0;k<4;k++){const a=(45+k*90)/180*Math.PI,x0=Math.round(cx+Math.cos(a)*35),z0=Math.round(cz+Math.sin(a)*35),y0=topAt(x0,z0);
  for(let a2=-3;a2<=3;a2++)for(let c=-3;c<=3;c++){put(x0+a2,y0,z0+c,MC,true);const e=Math.abs(a2)===3||Math.abs(c)===3;for(let y=1;y<=4;y++){const door=c===3&&Math.abs(a2)<=1&&y<=2;put(x0+a2,y0+y,z0+c,e&&!door&&!(y>=3&&r()<.3)?(r()<.5?MC:B.STONE_BRICKS):0,true)}}
  put(x0,y0+1,z0,B.STORE,true);chests.push([x0,y0+1,z0]);put(x0,y0+1,z0-2,B.GLOWSTONE,true)}
 return chests}
function genReef(w,seed){const{I,put}=mkPut(w),r=rng(seed^0x7265),L=ISL3.oc,cx=L.cx,cz=L.cz,T=L.T,R=L.R,chests=[],PR=Bk('PRISMARINE',B.STONE),PB=Bk('PRISMARINE_BRICKS',B.STONE_BRICKS),CL=Bk('CLAY',B.SAND),SP=Bk('SPONGE',B.SAND);
 const topAt=(x,z)=>T+Math.round(1.6*sm2(x,z,10,711)*Math.min(1,Math.max(0,(Math.hypot(x-cx,z-cz)-24)/8)));
 for(let x=cx-R;x<=cx+R;x++)for(let z=cz-R;z<=cz+R;z++){const d=Math.hypot(x-cx,z-cz);if(d>R)continue;const dep=Math.max(1,Math.floor(L.D*Math.sqrt(Math.max(0,1-(d/R)**2)))),top=topAt(x,z);
  for(let y=T-dep;y<=top;y++){const ft=top-y,fb=y-(T-dep);put(x,y,z,ft<=2?(vhash(x,z,712)<.12?CL:B.SAND):fb<=3?PR:(vhash(x,y,z)<.03?SP:B.STONE))}}
 for(let k=0;k<26;k++){const a=r()*6.283,dd=r()*40,x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=T-6-Math.floor(r()*12),ore=[B.COAL,B.IRON,B.GOLD,B.LAPIS,B.CRYSTAL,B.CRYSTAL][Math.floor(r()*6)];
  for(let i=0;i<5;i++){const X=x+Math.floor(r()*2),Y=y+Math.floor(r()*2),Z=z+Math.floor(r()*2);if(w[I(X,Y,Z)]===B.STONE)w[I(X,Y,Z)]=ore}}
 // 둥근 연못(물길): 가운데 섬 둘레. 동서남북 모래 다리 4개
 for(let x=cx-23;x<=cx+23;x++)for(let z=cz-23;z<=cz+23;z++){const d=Math.hypot(x-cx,z-cz);if(d<14||d>22||Math.abs(x-cx)<=1||Math.abs(z-cz)<=1)continue;
  for(let y=T-3;y<=T-1;y++)put(x,y,z,y===T-3?PR:WATER[0],true);for(let y=T;y<=T+3;y++)put(x,y,z,0,true)}
 // 바다 신전: 둥근 지붕 + 안에 방 + 남쪽 입구
 for(let x=cx-12;x<=cx+12;x++)for(let z=cz-12;z<=cz+12;z++)for(let y=0;y<=11;y++){const d=Math.sqrt((x-cx)**2+(z-cz)**2+y*y);if(d>10.4&&d<=11.4)put(x,T+1+y,z,(x*3+z+y)%9===0?B.SEA_LANTERN:PB,true);else if(d<=10.4&&y>=0){put(x,T+1+y,z,0,true)}}
 for(let x=cx-10;x<=cx+10;x++)for(let z=cz-10;z<=cz+10;z++)if(Math.hypot(x-cx,z-cz)<=11)put(x,T,z,(x+z)&1?PR:PB,true);
 for(let x=cx-1;x<=cx+1;x++)for(let z=cz+9;z<=cz+13;z++)for(let y=T+1;y<=T+3;y++)put(x,y,z,0,true);
 for(const dx of [-5,0,5]){put(cx+dx,T+1,cz-6,B.STORE,true);chests.push([cx+dx,T+1,cz-6])}
 for(const[a,c]of[[-6,-2],[6,-2],[0,7]])put(cx+a,T+1,cz+c,B.SEA_LANTERN,true);
 // 빛기둥: 다이아 기둥
 for(let y=T+12;y<BEAM_TOP;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(cx+a,y,cz+c,B.DIAB,true);
 for(let y=BEAM_TOP;y<BEAM_TOP+3;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(cx+a,y,cz+c,B.SEA_LANTERN,true);
 // 모래 위 소품: 스펀지 · 바다 등불 기둥 · 작은 신전집 4곳
 for(let k=0;k<4;k++){const a=(45+k*90)/180*Math.PI,x0=Math.round(cx+Math.cos(a)*33),z0=Math.round(cz+Math.sin(a)*33),y0=topAt(x0,z0);
  for(let a2=-3;a2<=3;a2++)for(let c=-3;c<=3;c++){put(x0+a2,y0,z0+c,PB,true);const e=Math.abs(a2)===3||Math.abs(c)===3;for(let y=1;y<=4;y++){const door=c===3&&Math.abs(a2)<=1&&y<=2;put(x0+a2,y0+y,z0+c,e&&!door?(y===4?B.SEA_LANTERN:PR):0,true)}if(a2*a2+c*c<=9)put(x0+a2,y0+5,z0+c,PB,true)}
  put(x0,y0+1,z0,B.STORE,true);chests.push([x0,y0+1,z0])}
 for(let k=0;k<40;k++){const a=r()*6.283,dd=24+r()*(R-27),x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=topAt(x,z);if(w[I(x,y,z)]===B.SAND&&!w[I(x,y+1,z)]){const h=1+Math.floor(r()*3);for(let i=1;i<=h;i++)put(x,y+i,z,k%4?PR:SP,true);if(k%5===0)put(x,y+h+1,z,B.SEA_LANTERN,true)}}
 return chests}
function genMoon(w,seed){const{I,put}=mkPut(w),r=rng(seed^0x6d6f),L=ISL3.dk,cx=L.cx,cz=L.cz,T=L.T,R=L.R,chests=[],ES=Bk('END_STONE',B.STONE),EB=Bk('END_BRICKS',B.STONE_BRICKS),PU=Bk('PURPUR',B.QUARTZ_BLOCK),PP=Bk('PURPUR_PILLAR',B.QUARTZ_PILLAR),OB=B.OBSIDIAN;
 const topAt=(x,z)=>T+Math.round(2.6*sm2(x,z,11,811)*Math.min(1,Math.max(0,(Math.hypot(x-cx,z-cz)-17)/8)));
 for(let x=cx-R;x<=cx+R;x++)for(let z=cz-R;z<=cz+R;z++){const d=Math.hypot(x-cx,z-cz);if(d>R)continue;const dep=Math.max(1,Math.floor(L.D*Math.sqrt(Math.max(0,1-(d/R)**2)))),top=topAt(x,z);
  for(let y=T-dep;y<=top;y++){const ft=top-y,fb=y-(T-dep);put(x,y,z,ft<=3?ES:fb<=2?OB:(vhash(x,y,z)<.5?ES:B.STONE))}}
 for(let k=0;k<26;k++){const a=r()*6.283,dd=r()*40,x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=T-6-Math.floor(r()*14),ore=[B.COAL,B.GOLD,B.LAPIS,B.CRYSTAL,B.EMERALD_ORE,B.CRYSTAL][Math.floor(r()*6)];
  for(let i=0;i<5;i++){const X=x+Math.floor(r()*2),Y=y+Math.floor(r()*2),Z=z+Math.floor(r()*2);if(w[I(X,Y,Z)]===B.STONE||w[I(X,Y,Z)]===ES)w[I(X,Y,Z)]=ore}}
 // 가운데 둥근 마당 + 보라 기둥 4개 + 빛기둥
 for(let x=cx-16;x<=cx+16;x++)for(let z=cz-16;z<=cz+16;z++){const d=Math.hypot(x-cx,z-cz);if(d>15.5)continue;for(let y=T+1;y<=T+14;y++)put(x,y,z,0,true);put(x,T,z,(Math.floor(d)%2)?OB:EB,true);if(d>14&&d<=15.5)for(let y=T+1;y<=T+1;y++)put(x,y,z,PU,true)}
 for(let k=0;k<4;k++){const a=k/4*6.283+.785,x=Math.round(cx+Math.cos(a)*11),z=Math.round(cz+Math.sin(a)*11);for(let y=1;y<=10;y++)put(x,T+y,z,PP,true);put(x,T+11,z,B.GLOWSTONE,true)}
 for(let y=T+1;y<BEAM_TOP;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(cx+a,y,cz+c,y<T+4?OB:PP,true);
 for(let y=BEAM_TOP;y<BEAM_TOP+3;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(cx+a,y,cz+c,B.GLOWSTONE,true);
 // 바깥 탑 6개 + 작은 사당 4곳 (보물 상자)
 for(let k=0;k<6;k++){const a=k/6*6.283+.3,x=Math.round(cx+Math.cos(a)*30),z=Math.round(cz+Math.sin(a)*30),y0=topAt(x,z),h=9+Math.floor(r()*8);for(let y=1;y<=h;y++)for(let a2=-1;a2<=1;a2++)for(let c=-1;c<=1;c++)put(x+a2,y0+y,z+c,y%5===0?PU:PP,true);put(x,y0+h+1,z,B.GLOWSTONE,true)}
 for(let k=0;k<4;k++){const a=(k*90)/180*Math.PI,x0=Math.round(cx+Math.cos(a)*35),z0=Math.round(cz+Math.sin(a)*35),y0=topAt(x0,z0);
  for(let a2=-3;a2<=3;a2++)for(let c=-3;c<=3;c++){put(x0+a2,y0,z0+c,EB,true);const e=Math.abs(a2)===3||Math.abs(c)===3;for(let y=1;y<=3;y++){const door=c===3&&Math.abs(a2)<=1&&y<=2;put(x0+a2,y0+y,z0+c,e&&!door?EB:0,true)}put(x0+a2,y0+4,z0+c,PU,true)}
  put(x0,y0+1,z0,B.STORE,true);chests.push([x0,y0+1,z0]);put(x0,y0+3,z0,B.GLOWSTONE,true)}
 // 하늘에 떠 있는 작은 돌덩이 · 별빛
 for(let k=0;k<22;k++){const a=r()*6.283,dd=8+r()*(R+6),x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=T+18+Math.floor(r()*40),n=2+Math.floor(r()*3);for(let a2=-n;a2<=n;a2++)for(let c=-n;c<=n;c++)for(let b=-1;b<=1;b++)if(a2*a2+c*c+b*b*4<=n*n)put(x+a2,y+b,z+c,b<0&&r()<.3?B.GLOWSTONE:ES,true)}
 return chests}
// ---------- 보물 상자 · 저장 · 만들기 ----------
function isleChestLoot3(id,r,kind){const P={jg:[['jade',3],['mango',4],['gold',6],['golden_apple',2],['return_ticket',1],['emerald',5],['xp_bottle',6],['crystal',2],['ebook',1],['melon',4]],oc:[['pearl',3],['seaweed_roll',4],['gold',6],['golden_apple',2],['return_ticket',1],['emerald',5],['xp_bottle',6],['crystal',2],['ebook',1],['sand',16]],dk:[['moon_shard',3],['star_cake',3],['gold',6],['golden_apple',2],['return_ticket',1],['emerald',5],['xp_bottle',6],['crystal',3],['ebook',1],['obsidian',4]]}[id],out=[];
 const n=4+Math.floor(r()*3);for(let i=0;i<n;i++){const[k,m]=P[Math.floor(r()*P.length)];if(k==='ebook'){const E=['prot','sharp','eff','unb','fort','power'][Math.floor(r()*6)];out.push({k:'ebook',n:1,e:{[E]:2+Math.floor(r()*2)}});continue}if(!ITEM[k])continue;out.push({k,n:1+Math.floor(r()*m)})}
 const a=new Array(27).fill(null);out.forEach((q,i)=>{a[i*3%27]=q});return a}
function i3Load(d){const c=o=>o&&typeof o==='object'?{sp:o.sp|0,left:Math.max(0,Math.min(9,o.left??8)),boss:o.boss|0}:{sp:0,left:8,boss:0};return{g:d&&typeof d==='object'?d.g|0:0,jg:c(d&&d.jg),oc:c(d&&d.oc),dk:c(d&&d.dk)}}
function ensureIsle3(){if(S.i3&&S.i3.g>=IGEN3)return;const ow=S.worlds.o;if(!ow||ow.length!==OWX*OWY*OWZ)return;S.i3=S.i3||i3Load(null);const sd=seedOf((S.code||'w')+'isl3');
 for(const[id,gen]of[['jg',genJungle],['oc',genReef],['dk',genMoon]]){const r=rng(sd^(id==='jg'?33:id==='oc'?44:55));for(const[x,y,z]of gen(ow,sd)){const k=x+','+y+','+z;if(!S.chests[k])S.chests[k]=isleChestLoot3(id,r)}}
 S.i3.g=IGEN3;for(const c of chunks)c.dirty=true;LT.dirty=true}
// ================= 몬스터 · 보스 =================
MOBT.push('vine','treant','jelly','guardian','shade','moon_queen');
MOB.vine={n:'덩굴 모찌',hp:34,sp:2.2,xp:14,i2:1,i3:1,stay:1};
MOB.treant={n:'나무왕',hp:450,sp:1.5,xp:320,i2:1,i3:1,stay:1,boss:1,sc:2.3,hr:1.25,hc:1.7};
MOB.jelly={n:'해파리 모찌',hp:30,sp:2.4,xp:14,i2:1,i3:1,stay:1};
MOB.guardian={n:'바다 수호자',hp:450,sp:1.7,xp:320,i2:1,i3:1,stay:1,boss:1,sc:2.2,hr:1.2,hc:1.6};
MOB.shade={n:'그림자 모찌',hp:32,sp:3.1,xp:15,i2:1,i3:1,stay:1};
MOB.moon_queen={n:'달빛 여왕',hp:450,sp:2.1,xp:320,i2:1,i3:1,stay:1,boss:1,sc:2.2,hr:1.2,hc:1.7};
Object.assign(DEATH,{vine:'덩굴 모찌에게 당했어요',treant:'나무왕의 뿌리에 당했어요',jelly:'해파리 모찌에게 감전됐어요',guardian:'바다 수호자의 빛에 당했어요',shade:'그림자 모찌에게 당했어요',moon_queen:'달빛 여왕의 마법에 당했어요'});
MESH.vine=v=>{const bx=G.Vox.box,g='#3fa04a',d='#1f6a2a';
 bx(v,-.3,.05,-.28,.3,.55,.28,g);bx(v,-.36,.4,-.34,.36,.62,.34,d);bx(v,-.24,.62,-.2,.24,.78,.2,g);bx(v,-.34,0,-.3,.34,.1,.3,d);
 bx(v,-.18,.4,.28,-.08,.5,.29,'#1a1a1a');bx(v,.08,.4,.28,.18,.5,.29,'#1a1a1a');bx(v,-.15,.43,.29,-.11,.47,.295,'#ffe45a');bx(v,.11,.43,.29,.15,.47,.295,'#ffe45a');
 for(const a of[-.45,.45])bx(v,a-.05,.1,-.05,a+.05,.55,.05,d);bx(v,-.1,.78,-.04,.1,.9,.04,'#e85a8a');bx(v,-.04,.9,-.04,.04,.98,.04,'#ffd23f')};
MESH.treant=v=>{const bx=G.Vox.box,br='#6a4220',br2='#8a5a2b',lf='#2f8a3a',lf2='#4fb85a';
 bx(v,-.3,0,-.2,-.06,.4,.2,br);bx(v,.06,0,-.2,.3,.4,.2,br);bx(v,-.4,.4,-.28,.4,1.0,.28,br2);bx(v,-.44,.9,-.3,.44,1.1,.3,lf);
 bx(v,-.62,.5,-.12,-.4,1.0,.12,br);bx(v,.4,.5,-.12,.62,1.0,.12,br);bx(v,-.66,.4,-.14,-.38,.55,.14,br2);bx(v,.38,.4,-.14,.66,.55,.14,br2);
 bx(v,-.3,1.1,-.26,.3,1.5,.26,br2);bx(v,-.18,1.26,.26,-.06,1.36,.28,'#1a1a1a');bx(v,.06,1.26,.26,.18,1.36,.28,'#1a1a1a');bx(v,-.15,1.29,.28,-.09,1.33,.29,'#9aff6a');bx(v,.09,1.29,.28,.15,1.33,.29,'#9aff6a');bx(v,-.1,1.12,.26,.1,1.18,.3,br);
 bx(v,-.5,1.5,-.4,.5,1.75,.4,lf);bx(v,-.36,1.75,-.3,.36,2.0,.3,lf2);bx(v,-.2,2.0,-.2,.2,2.15,.2,lf);for(const[a,b2]of[[-.5,.3],[.5,-.3],[0,.45]])bx(v,a-.08,1.4,b2-.08,a+.08,1.55,b2+.08,'#e85a8a')};
MESH.jelly=v=>{const bx=G.Vox.box,c='#7ad8f0',d='#3a9ac8';
 bx(v,-.34,.3,-.3,.34,.6,.3,c);bx(v,-.28,.6,-.24,.28,.74,.24,c);bx(v,-.2,.74,-.16,.2,.82,.16,'#b8f0ff');
 bx(v,-.16,.4,.3,-.08,.5,.31,'#1a2a5a');bx(v,.08,.4,.3,.16,.5,.31,'#1a2a5a');
 for(const[a,b2]of[[-.24,-.2],[.24,-.2],[-.24,.2],[.24,.2],[0,0]])bx(v,a-.04,0,b2-.04,a+.04,.3,b2+.04,d);bx(v,-.1,.46,.3,.1,.5,.305,'#ff7a9a')};
MESH.guardian=v=>{const bx=G.Vox.box,c='#2a9a98',d='#1a5a6a',s='#ffb86a';
 bx(v,-.5,.1,-.5,.5,1.1,.5,c);bx(v,-.56,.2,-.4,.56,1.0,.4,c);bx(v,-.4,.1,-.56,.4,1.0,.56,c);bx(v,-.42,.14,-.42,.42,1.06,.42,d);
 for(const[a,b2]of[[-.5,.5],[.5,.5],[-.5,-.5],[.5,-.5],[0,.62],[0,-.62],[.62,0],[-.62,0]])bx(v,a-.05,.45,b2-.05,a+.05,.8,b2+.05,s);
 bx(v,-.2,.4,.5,.2,.8,.56,'#f4f4ff');bx(v,-.1,.5,.55,.1,.7,.6,'#e83a1a');bx(v,-.04,.56,.58,.04,.64,.62,'#1a0a0a');
 bx(v,-.5,1.1,-.1,.5,1.3,.1,s);bx(v,-.1,1.1,-.5,.1,1.3,.5,s);bx(v,-.5,0,-.1,.5,.14,.1,s);bx(v,-.1,0,-.5,.1,.14,.5,s)};
MESH.shade=v=>{const bx=G.Vox.box,c='#3a1a5a',d='#1a0a30';
 bx(v,-.3,.2,-.24,.3,.7,.24,c);bx(v,-.24,.7,-.2,.24,.86,.2,c);bx(v,-.36,.05,-.3,.36,.3,.3,d);bx(v,-.2,0,-.2,.2,.1,.2,d);
 bx(v,-.18,.5,.24,-.06,.6,.25,'#ffffff');bx(v,.06,.5,.24,.18,.6,.25,'#ffffff');bx(v,-.14,.53,.25,-.1,.57,.255,'#c898ff');bx(v,.1,.53,.25,.14,.57,.255,'#c898ff');
 bx(v,-.5,.4,-.06,-.3,.5,.06,c);bx(v,.3,.4,-.06,.5,.5,.06,c);bx(v,-.56,.3,-.05,-.48,.44,.05,d);bx(v,.48,.3,-.05,.56,.44,.05,d)};
MESH.moon_queen=v=>{const bx=G.Vox.box,rb='#2a1a5a',rb2='#4a2a8a',gl='#c898ff',sv='#e8e0ff';
 bx(v,-.4,0,-.3,.4,.5,.3,rb);bx(v,-.34,.5,-.24,.34,1.0,.24,rb2);bx(v,-.4,.44,-.28,.4,.56,.28,gl);bx(v,-.5,.55,-.1,-.34,.95,.1,rb);bx(v,.34,.55,-.1,.5,.95,.1,rb);
 bx(v,-.2,1.0,-.2,.2,1.4,.2,'#e8d8f8');bx(v,-.26,.96,-.24,.26,1.5,-.12,rb);bx(v,-.26,.96,-.24,-.2,1.2,.2,rb);bx(v,.2,.96,-.24,.26,1.2,.2,rb);
 bx(v,-.14,1.14,.2,-.04,1.22,.21,gl);bx(v,.04,1.14,.2,.14,1.22,.21,gl);
 bx(v,-.24,1.42,-.2,.24,1.5,.2,sv);for(const a of[-.18,0,.18])bx(v,a-.03,1.5,-.03,a+.03,1.7,.03,sv);bx(v,-.04,1.66,-.04,.04,1.8,.04,gl);
 bx(v,.42,.2,.1,.48,1.7,.16,'#8a7ac8');bx(v,.36,1.6,.04,.54,1.82,.22,gl);bx(v,.4,1.64,.08,.5,1.78,.18,'#ffffff')};
// ---------- 맞았을 때 색 · 화살 ----------
const ZC=(z,i)=>z===2?(i%2?'#ffe45a':'#bff0ff'):z===3?(i%2?'#7ae85a':'#2f8a3a'):z===4?(i%2?'#7ae8f0':'#e0ffff'):z===5?(i%2?'#c898ff':'#6a2aa8'):(i%2?'#e8c070':'#c89a40');
const BOSS3={jg:'treant',oc:'guardian',dk:'moon_queen'},MIN3={jg:'vine',oc:'jelly',dk:'shade'},ZAP3={jg:3,oc:4,dk:5},FX3={jg:'poison',oc:'fatigue',dk:'nausea'};
const P3={vine:{id:'jg',rng:[5,12],every:3,sp:15,dmg:3,y:1},jelly:{id:'oc',rng:[6,13],every:2.6,sp:19,dmg:3,y:1.1},shade:{id:'dk',rng:[1,4],every:0,sp:0,dmg:4,y:1}};
function isle3Step(m,dt,tg,near,nd){const M=MOB[m.t],P=P3[m.t];
 if(P){const id=P.id;let mx=0,mz=0;if(near&&nd<26){
   if(P.every){[mx,mz]=i2Strafe(m,near,nd,P.rng[0],P.rng[1]);m.shoot=(m.shoot??1.2)-dt;if(m.shoot<=0&&nd<22){m.shoot=P.every+Math.random()*1;i2Shot(m,m.yaw,{tg:near,zap:ZAP3[id],fx:FX3[id],fm:id,sp:P.sp,y:P.y,dmg:[0,P.dmg,P.dmg+1][DIFF_I()]||P.dmg})}}
   else{const dx=near[0]-m.x,dz=near[2]-m.z,l=Math.hypot(dx,dz)||1;m.yaw=Math.atan2(dx,dz);mx=dx/l;mz=dz/l;if(nd<7&&nd>2.5){m.lunge=(m.lunge??2)-dt;if(m.lunge<=0){m.lunge=3.5;m.kx+=mx*9;m.kz+=mz*9}}}
   if(nd<1.9){m.hit=(m.hit??.5)-dt;if(m.hit<=0){m.hit=1.15;const dx=near[0]-m.x,dz=near[2]-m.z,l=Math.hypot(dx,dz)||1;S.hurtT=Math.min(S.hurtT,0);hurt([0,3,4][DIFF_I()]||3,m.t,dx/l*.7,dz/l*.7);i2Fx(FX3[id],3,id)}}}else[mx,mz]=i2Wander(m,dt);i2Walk(m,dt,mx,mz,M.sp);return true}
 if(m.t==='treant')return treantAI(m,dt,near,nd);if(m.t==='guardian')return guardianAI(m,dt,near,nd);if(m.t==='moon_queen')return queenAI(m,dt,near,nd);if(m.t==='prism_lord'||m.t==='sky_titan'||m.t==='void_lord')return prismAI(m,dt,near,nd);return false}
function i3Rain(x,y,z,id,dmg){S.i2fx=S.i2fx||[];S.i2fx.push({x,y,z,t:1.3,t0:1.3});shootArrow({x,y:y+17,z,vx:0,vy:-13,vz:0,own:'m',dmg:dmg||[0,5,6][DIFF_I()]||5,kb:0,ng:1,zap:ZAP3[id],big:1,fx:FX3[id],fm:id,fxt:3,src:BOSS3[id]})}
function i3Ring(m,id,n,sp,dmg,y){const o=Math.random()*6.283;for(let i=0;i<n;i++)i2Shot(m,o+i/n*6.283,{sp,y:y||1.3,zap:ZAP3[id],fx:FX3[id],fm:id,dmg})}
function i3Push(m,id,nm,cd,r){m.push=(m.push||0)-cd[0];if(m.push<=0){m.push=cd[1];const l=Math.hypot(PL.x-m.x,PL.z-m.z)||1;if(l<r){S.hurtT=Math.min(S.hurtT,0);hurt([0,5,7][DIFF_I()]||5,nm,(PL.x-m.x)/l*2.4,(PL.z-m.z)/l*2.4);i2Fx(FX3[id],3,id)}S.shake=.2;for(let i=0;i<8;i++)S.parts.push({x:m.x,y:m.y+.4,z:m.z,vx:(Math.random()-.5)*8,vy:Math.random()*2,vz:(Math.random()-.5)*8,t:0,c:ZC(ZAP3[id],i)})}}
function i3Aura(m,dt,h,id){if(Math.random()<dt*9)S.parts.push({x:m.x+(Math.random()-.5)*1.2,y:m.y+h+Math.random()*.8,z:m.z+(Math.random()-.5)*1.2,vx:0,vy:1.5,vz:0,t:0,c:ZC(ZAP3[id],Math.floor(Math.random()*2))})}
function treantAI(m,dt,near,nd){const M=MOB[m.t],half=m.hp<M.hp*.5;if(S.dim!=='o'){m.gone=true;return true}
 if(half&&!m.rage){m.rage=1;S.shake=.5;banner('나무왕이 화났어요!','덩굴 모찌가 더 나타났어요 · 뿌리가 더 많이 솟아요');spawn3('jg',3,[m.x,m.y,m.z])}
 let mx=0,mz=0;if(near){[mx,mz]=i2Strafe(m,near,nd,3,8);m.yaw=Math.atan2(near[0]-m.x,near[2]-m.z);
  if(nd<3.4)i3Push(m,'jg','treant',[dt,1.8],3.6);
  m.fan=(m.fan??2)-dt;if(m.fan<=0){m.fan=half?1.6:2.4;const a=m.yaw,n=half?5:3;for(let i=0;i<n;i++)i2Shot(m,a+(i-(n-1)/2)*.22,{tg:near,zap:3,fx:'poison',fm:'jg',sp:15,y:1.6})}
  m.rain=(m.rain??5)-dt;if(m.rain<=0){m.rain=half?5:7;const N=half?7:5;for(let i=0;i<N;i++){const a=Math.random()*6.283,d=i?1+Math.random()*5.5:0;i3Rain(near[0]+Math.cos(a)*d,Math.floor(near[1]),near[2]+Math.sin(a)*d,'jg')}}
  m.sm=(m.sm??8)-dt;if(m.sm<=0){m.sm=half?8:11;if(S.mobs.filter(q=>q.t==='vine'&&!q.gone).length<6){spawn3('jg',half?3:2,[m.x,m.y,m.z]);banner('나무왕이 덩굴을 불렀어요','')}}}
 i2Walk(m,dt,mx,mz,M.sp);i3Aura(m,dt,2.6,'jg');return true}
function guardianAI(m,dt,near,nd){const M=MOB[m.t],half=m.hp<M.hp*.5;if(S.dim!=='o'){m.gone=true;return true}
 if(half&&!m.rage){m.rage=1;S.shake=.5;banner('바다 수호자가 화났어요!','빛이 더 빨라졌어요 · 해파리 모찌가 나타났어요');spawn3('oc',3,[m.x,m.y,m.z])}
 let mx=0,mz=0;if(near){[mx,mz]=i2Strafe(m,near,nd,5,10);m.yaw=Math.atan2(near[0]-m.x,near[2]-m.z);
  if(nd<3.2)i3Push(m,'oc','guardian',[dt,1.7],3.4);
  m.bolt=(m.bolt??2)-dt;if(m.bolt<=0){m.bolt=half?1.4:2.1;const n=half?3:1;for(let i=0;i<n;i++)i2Shot(m,m.yaw+(i-(n-1)/2)*.16,{tg:near,zap:4,fx:'fatigue',fm:'oc',sp:32,y:1.5,dmg:[0,5,6][DIFF_I()]||5})}
  m.ring=(m.ring??5)-dt;if(m.ring<=0){m.ring=half?5:7;i3Ring(m,'oc',half?12:9,11,[0,3,4][DIFF_I()]||3);S.shake=.25}
  m.sm=(m.sm??8)-dt;if(m.sm<=0){m.sm=half?8:11;if(S.mobs.filter(q=>q.t==='jelly'&&!q.gone).length<6){spawn3('oc',half?3:2,[m.x,m.y,m.z]);banner('바다 수호자가 해파리를 불렀어요','')}}}
 i2Walk(m,dt,mx,mz,M.sp*(half?1.2:1));i3Aura(m,dt,2.2,'oc');return true}
function queenAI(m,dt,near,nd){const M=MOB[m.t],half=m.hp<M.hp*.5,I=ISL3.dk;if(S.dim!=='o'){m.gone=true;return true}
 if(half&&!m.rage){m.rage=1;S.shake=.5;banner('달빛 여왕이 화났어요!','그림자 모찌 2마리가 나타났어요 · 더 자주 순간이동해요');spawn3('dk',2,[m.x,m.y,m.z])}
 let mx=0,mz=0;if(near){m.yaw=Math.atan2(near[0]-m.x,near[2]-m.z);[mx,mz]=i2Strafe(m,near,nd,5,11);
  m.blink=(m.blink??5)-dt;if(m.blink<=0){m.blink=half?3.6:5.2;for(let tr=0;tr<12;tr++){const a=Math.random()*6.283,x=Math.floor(near[0]+Math.cos(a)*8),z=Math.floor(near[2]+Math.sin(a)*8);if(Math.hypot(x-I.cx,z-I.cz)>I.R-4)continue;const y=isleTop(I,x,z);if(y<I.T-1||getB(x,y+1,z)||getB(x,y+2,z)||getB(x,y+3,z))continue;
    for(let i=0;i<12;i++)S.parts.push({x:m.x,y:m.y+1,z:m.z,vx:(Math.random()-.5)*4,vy:Math.random()*3,vz:(Math.random()-.5)*4,t:0,c:ZC(5,i)});m.x=x+.5;m.z=z+.5;m.y=y+1;m.vy=0;snd('boom',null,m.x,m.y,m.z);i3Ring(m,'dk',half?10:8,10,[0,3,4][DIFF_I()]||3,1.2);break}}
  m.bolt=(m.bolt??2)-dt;if(m.bolt<=0){m.bolt=half?1.8:2.6;i2Shot(m,m.yaw,{tg:near,zap:5,fx:'nausea',fm:'dk',sp:24,y:1.7,dmg:[0,4,5][DIFF_I()]||4})}
  m.rain=(m.rain??4)-dt;if(m.rain<=0){m.rain=half?4.5:6;const N=half?7:5;for(let i=0;i<N;i++){const a=Math.random()*6.283,d=i?1+Math.random()*5.5:0;i3Rain(near[0]+Math.cos(a)*d,Math.floor(near[1]),near[2]+Math.sin(a)*d,'dk')}}
  if(nd<3)i3Push(m,'dk','moon_queen',[dt,1.8],3.2)}
 i2Walk(m,dt,mx,mz,M.sp*(half?1.15:1));i3Aura(m,dt,2.4,'dk');return true}
// ---------- 섬 지키기 ----------
function spawn3(id,n,at){const I=ISL3[id],t=MIN3[id];for(let k=0;k<n;k++){for(let tr=0;tr<40;tr++){let x,z,y;
  if(at){const a=Math.random()*6.283;x=Math.floor(at[0]+Math.cos(a)*6);z=Math.floor(at[2]+Math.sin(a)*6);y=Math.floor(at[1])-1}
  else{const a=Math.random()*6.283,dd=I.mn+Math.random()*(I.R-8-I.mn);x=Math.floor(I.cx+Math.cos(a)*dd);z=Math.floor(I.cz+Math.sin(a)*dd);if(Math.hypot(x-PL.x,z-PL.z)<10)continue;y=isleTop(I,x,z);if(y<I.T-3||y>I.T+5)continue}
  if(getB(x,y+1,z)||getB(x,y+2,z)||!solidB(getB(x,y,z)))continue;const m=newMob(t,x+.5,y+1,z+.5);m.keep=1;if(at)m.boss2=1;S.mobs.push(m);
  for(let i=0;i<10;i++)S.parts.push({x:m.x,y:m.y+.6,z:m.z,vx:(Math.random()-.5)*3,vy:Math.random()*3,vz:(Math.random()-.5)*3,t:0,c:ZC(ZAP3[id],i)});break}}}
const BOSS_AT3={jg:I=>[I.cx+.5,I.T+1,I.cz-3.5],oc:I=>[I.cx+.5,I.T+1,I.cz-3.5],dk:I=>[I.cx+9.5,I.T+1,I.cz+.5]};
const inArena3=(id,I)=>PL.y>=I.T+.5&&PL.y<=I.T+10&&(id==='jg'?Math.abs(PL.x-I.cx)<=6&&Math.abs(PL.z-I.cz)<=6:id==='oc'?Math.hypot(PL.x-I.cx,PL.z-I.cz)<=9.5:Math.hypot(PL.x-I.cx,PL.z-I.cz)<=13);
const I3TXT={jg:['덩굴 모찌들이 깨어났어요! 가운데 신전 안에는 나무왕이 있어요','신전 안으로 들어가면 나무왕이 기다려요','나무왕이 깨어났어요! 독 가시와 솟는 뿌리를 피해요'],oc:['해파리 모찌들이 나타났어요! 가운데 신전 안에는 바다 수호자가 있어요','신전 안으로 들어가면 바다 수호자가 기다려요','바다 수호자가 깨어났어요! 빛을 피하고 동그란 거품을 조심해요'],dk:['그림자 모찌들이 나타났어요! 가운데 마당에는 달빛 여왕이 있어요','가운데 마당에 서면 달빛 여왕이 나타나요','달빛 여왕이 나타났어요! 땅의 파란 표시를 피하고 순간이동을 조심해요']};
function isle3Tick(dt){if(!S||S.dim!=='o'||!S.i3||(MP.on&&!MP.host))return;S.i3L=S.i3L||{};
 for(const id of I3IDS){const I=ISL3[id],E=S.i3[id];if(!E)continue;
  if(!E.sp){if(S.dead||!inIsl(I,PL.x,PL.z)||!PL.ground||PL.y<I.T-1||PL.y>I.T+12)continue;E.sp=1;E.left=I.left;spawn3(id,E.left);banner(I.n,I3TXT[id][0])}
  else if(E.left>0&&!S.i3L[id]){S.i3L[id]=1;const t=MIN3[id],have=S.mobs.filter(q=>q.t===t&&!q.boss2).length;if(have<E.left)spawn3(id,E.left-have)}
  const bt=BOSS3[id],bm=S.mobs.find(q=>q.t===bt&&!q.gone);
  if(!E.boss&&!bm&&!S.dead&&inArena3(id,I)){const p=BOSS_AT3[id](I),m=newMob(bt,p[0],p[1],p[2]);m.keep=1;m.yaw=id==='dk'?-Math.PI/2:0;m.fan=3;m.bolt=3;m.rain=5;m.blink=6;m.ring=6;S.mobs.push(m);S.shake=.4;banner(MOB[bt].n,I3TXT[id][2]);spawn3(id,2,[p[0],p[1],p[2]])}
  if(bm&&Math.hypot(bm.x-PL.x,bm.z-PL.z)>85)bm.gone=true}}
function isle3Loot(t,x,y,z){const r=n=>Math.floor(Math.random()*(n+1)),id=P3[t].id,dr=(k,n)=>{if(n>0&&ITEM[k])spawnDrop(k,n,x,y+.4,z,(Math.random()-.5)*2,3,(Math.random()-.5)*2)};
 if(id==='jg'){if(Math.random()<.7)dr('jade',1+r(1));if(Math.random()<.3)dr('mango',1);dr('stick',r(1))}else if(id==='oc'){if(Math.random()<.7)dr('pearl',1+r(1));if(Math.random()<.3)dr('seaweed_roll',1);dr('sand',r(1))}else{if(Math.random()<.7)dr('moon_shard',1+r(1));if(Math.random()<.25)dr('star_cake',1);dr('bone',r(1))}
 addXp(14,x,y+1.2,z);if(S.dim!=='o'||!S.i3)return;const E=S.i3[id];if(!E)return;E.left=Math.max(0,(E.left||1)-1);if(E.left===0)banner(ISL3[id].n+'의 몬스터를 모두 물리쳤어요!',I3TXT[id][1])}
function isle3Boss(m){if(m.t==='prism_lord'){prismBoss(m);return}if(m.t==='sky_titan'||m.t==='void_lord'){midBoss(m);return}giveFrag({treant:'jg',guardian:'oc',moon_queen:'dk'}[m.t],m.x,m.y+1.2,m.z);const id=m.t==='treant'?'jg':m.t==='guardian'?'oc':'dk',E=S.i3&&S.i3[id];if(E)E.boss=1;addXp(320);for(const q of S.mobs)if(q.boss2)q.gone=true;S.i2fx=[];
 const dr=(k,n,vx,vz)=>{if(ITEM[k])spawnDrop(k,n,m.x,m.y+1.2,m.z,vx||0,4,vz||0)},n=6+Math.floor(Math.random()*7),mat={jg:'jade',oc:'pearl',dk:'moon_shard'}[id];
 dr(mat,n);dr({jg:'jungle_crown',oc:'coral_crown',dk:'moon_tiara'}[id],1,1,0);dr({jg:'mango',oc:'seaweed_roll',dk:'star_cake'}[id],4,-1,1);dr(id==='dk'?'golden_apple':'crystal',id==='dk'?2:3,0,-1);
 let np=1;if(MP.on)for(const r of MP.peers.values())if(r.x!=null&&(r.dim||'o')==='o')np++;dr('return_ticket',np,-1,0);
 banner(MOB[m.t].n+'를 물리쳤어요!',`${ITEM[mat].n} ${n}개 · ${ITEM[{jg:'jungle_crown',oc:'coral_crown',dk:'moon_tiara'}[id]].n} · 귀환권! 귀환권을 쓰면 원블록으로 돌아가요`);S.shake=.7}
