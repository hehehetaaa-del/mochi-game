
// =====================================================================
//  원블록 업데이트: 사막 섬 · 번개 섬 (아주 멀리 있는 두 섬) · 미라 모찌 · 파라오 · 번개 모찌 · 번개 군주
//  두 섬 가운데에는 하늘 높이까지 닿는 빛기둥이 있어서 다른 섬에서도 보여요.
// =====================================================================
// ---------- 새 물건 ----------
IT('scarab','스카라베','#2fb5a8');
IT('storm_shard','번개 조각','#ffe45a');
IT('date_fruit','대추야자','#8a4a1a',{food:4,heal:4});
IT('storm_candy','번개 사탕','#ffd23f',{food:2,heal:2});
ITEM.pharaoh_mask={n:'파라오의 가면',c:'#f0c040',kind:'armor',part:0,def:4,dur:700,trophy:1};
ITEM.storm_crown={n:'번개 왕관',c:'#8fd8ff',kind:'armor',part:0,def:4,dur:700,trophy:1};
gearSet('sd','태양석','#e8b84a',10,9,2600,[3,8,6,3],40,{sd:1});
gearSet('st','번개','#7fd0ff',11,10,2800,[3,8,6,3],42,{st:1});
for(const [m,mat] of [['sd','scarab'],['st','storm_shard']]){
 for(const [k,p] of [['pick_',['MMM','.S.','.S.']],['axe_',['MM','MS','.S']],['shovel_',['M','S','S']],['sword_',['M','M','S']]])R(k+m,1,p,{M:mat,S:'stick'});
 R('helm_'+m,1,['MMM','M.M'],{M:mat});R('chest_'+m,1,['M.M','MMM','MMM'],{M:mat});R('legs_'+m,1,['MMM','M.M','M.M'],{M:mat});R('feet_'+m,1,['M.M','M.M'],{M:mat})}
for(const r of RCP)if(!r.h)prepR(r);
{const STK={S:'#8a5a2b',T:'#5e3a1a',U:'#b07a45'};
 const paint=(x,cols)=>{x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,16,0,0);cols.forEach((c,i,a)=>g.addColorStop(i/(a.length-1),c));x.globalAlpha=.45;x.fillStyle=g;x.fillRect(0,0,16,16);x.globalAlpha=1;x.globalCompositeOperation='source-over'};
 for(const [m,cols] of [['sd',['#8a5a10','#d8a030','#ffd860','#fff0b0']],['st',['#2a5aa8','#4a9ae8','#9fe0ff','#ffffff']]]){
  for(const t of ['pick','axe','shovel','sword'])ITEM[t+'_'+m].spr=(x,it)=>{spr(x,SP[t],Object.assign({},RAMP(it.c),STK,{G:shade(it.c,.55)}));paint(x,cols);return true};
  ARM_P.forEach(([p],i)=>{ITEM[p+'_'+m].spr=(x,it)=>{spr(x,SP[['helm','chest','legs','feet'][i]],RAMP(it.c));paint(x,cols);return true}})}
 ITEM.scarab.spr=x=>{x.fillStyle='#0f6a62';x.fillRect(5,4,6,9);x.fillStyle='#2fb5a8';x.fillRect(6,3,4,9);x.fillStyle='#7ae8dc';x.fillRect(7,5,2,4);x.fillStyle='#0a3a36';x.fillRect(3,5,2,1);x.fillRect(11,5,2,1);x.fillRect(3,8,2,1);x.fillRect(11,8,2,1);x.fillRect(3,11,2,1);x.fillRect(11,11,2,1);x.fillStyle='#f0c040';x.fillRect(6,1,4,2);return true};
 ITEM.storm_shard.spr=x=>{x.fillStyle='#b8860b';x.fillRect(8,1,4,2);x.fillRect(6,3,4,2);x.fillRect(5,5,5,2);x.fillRect(7,7,4,2);x.fillRect(5,9,4,2);x.fillRect(4,11,3,3);x.fillStyle='#ffe45a';x.fillRect(8,1,3,2);x.fillRect(6,3,3,2);x.fillRect(6,5,4,2);x.fillRect(7,7,3,2);x.fillRect(5,9,3,2);x.fillRect(4,11,2,2);x.fillStyle='#fffbe0';x.fillRect(8,2,1,1);x.fillRect(7,6,1,1);return true};
 ITEM.date_fruit.spr=x=>{x.fillStyle='#5a2a0a';x.fillRect(5,3,6,10);x.fillRect(4,5,8,6);x.fillStyle='#9a5a24';x.fillRect(6,4,4,8);x.fillRect(5,6,6,4);x.fillStyle='#c8884a';x.fillRect(6,5,1,3);x.fillStyle='#3a8a2a';x.fillRect(7,1,2,3);return true};
 ITEM.storm_candy.spr=x=>{x.fillStyle='#ffd23f';x.fillRect(5,5,6,6);x.fillStyle='#fff0a0';x.fillRect(6,6,3,3);x.fillStyle='#ffd23f';x.fillRect(2,6,3,4);x.fillRect(11,6,3,4);x.fillStyle='#8fd8ff';x.fillRect(2,7,1,2);x.fillRect(13,7,1,2);x.fillStyle='#b8860b';x.fillRect(7,9,2,1);return true};
 ITEM.pharaoh_mask.spr=x=>{x.fillStyle='#2a5ad8';x.fillRect(2,2,12,12);x.fillStyle='#f0c040';x.fillRect(4,2,8,12);x.fillRect(3,3,10,3);x.fillStyle='#2a5ad8';x.fillRect(3,6,2,7);x.fillRect(11,6,2,7);x.fillStyle='#e8b890';x.fillRect(5,5,6,7);x.fillStyle='#0a0a0a';x.fillRect(5,7,2,1);x.fillRect(9,7,2,1);x.fillStyle='#3affd8';x.fillRect(5,7,1,1);x.fillRect(10,7,1,1);x.fillStyle='#e82a2a';x.fillRect(7,3,2,2);x.fillStyle='#b8902a';x.fillRect(7,11,2,3);return true};
 ITEM.storm_crown.spr=x=>{x.fillStyle='#4a7ab8';x.fillRect(2,8,12,5);x.fillStyle='#8fd8ff';x.fillRect(2,7,12,5);for(const a of [2,6,10])x.fillRect(a,3,3,5);x.fillStyle='#ffe45a';x.fillRect(3,2,1,2);x.fillRect(7,2,1,2);x.fillRect(11,2,1,2);x.fillStyle='#fff';x.fillRect(7,9,2,2);x.fillStyle='#ffe45a';x.fillRect(3,9,2,2);x.fillRect(11,9,2,2);return true}}
const _eatSp2=eatSpecial;eatSpecial=function(k){_eatSp2(k);if(k==='date_fruit'){S.fx.speed={t:40,lv:1};floatT(PL.x,PL.y+1.9,PL.z,'달콤해요! 신속','#e8b84a')}else if(k==='storm_candy'){S.fx.speed={t:30,lv:1};S.fx.jump={t:30,lv:1};floatT(PL.x,PL.y+1.9,PL.z,'찌릿! 신속 · 점프','#ffe45a')}};

// ================= 두 섬 =================
// 원블록(200,200)에서 270칸 · 240칸 · 다른 섬 가운데에서도 빛기둥이 보여요
const ISL={sd:{k:'sd',n:'사막 섬',cx:60,cz:435,R:52,T:32,D:26},st:{k:'st',n:'번개 섬',cx:440,cz:230,R:50,T:34,D:26}},IGEN2=1,BEAM_TOP=OWY-12;
const inIsl=(I,x,z)=>Math.hypot(x-I.cx,z-I.cz)<=I.R;
const sm2=(x,z,s,k)=>{const gx=Math.floor(x/s),gz=Math.floor(z/s),fx=x/s-gx,fz=z/s-gz,u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz),h=(a,b)=>vhash(a,b,k);return(h(gx,gz)*(1-u)+h(gx+1,gz)*u)*(1-v)+(h(gx,gz+1)*(1-u)+h(gx+1,gz+1)*u)*v};
const mkPut=w=>{const I=(x,y,z)=>(y*OWZ+z)*OWX+x;return{I,put:(x,y,z,b,f)=>{if(x<0||y<0||z<0||x>=OWX||y>=OWY||z>=OWZ)return;const i=I(x,y,z);if(f||!w[i])w[i]=b}}};
const ang=(r,k,n)=>k/n*6.283+r()*.4;
// ---------- 사막 섬: 모래 언덕 · 오아시스 · 큰 피라미드 · 유적 4곳 ----------
function genSand(w,seed){const{I,put}=mkPut(w),r=rng(seed^0x5a4d),L=ISL.sd,cx=L.cx,cz=L.cz,T=L.T,R=L.R,chests=[],OA=[cx-27,cz+17];
 const flat=(x,z)=>Math.min(1,Math.max(0,(Math.max(Math.abs(x-cx),Math.abs(z-cz))-25)/7),Math.max(0,(Math.hypot(x-OA[0],z-OA[1])-9)/6)),topAt=(x,z)=>T+Math.round(3.2*sm2(x,z,13,311)*flat(x,z));
 for(let x=cx-R;x<=cx+R;x++)for(let z=cz-R;z<=cz+R;z++){const d=Math.hypot(x-cx,z-cz);if(d>R)continue;const dep=Math.max(1,Math.floor(L.D*Math.sqrt(Math.max(0,1-(d/R)**2)))),top=topAt(x,z);
  for(let y=T-dep;y<=top;y++){const ft=top-y,fb=y-(T-dep);put(x,y,z,ft<=1?B.SAND:ft<=4?B.SANDSTONE:fb<=1?B.RED_SANDSTONE:B.STONE)}}
 for(let k=0;k<30;k++){const a=r()*6.283,dd=r()*44,x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=T-6-Math.floor(r()*14),ore=[B.COAL,B.GOLD,B.GOLD,B.IRON,B.LAPIS,B.CRYSTAL][Math.floor(r()*6)];
  for(let i=0;i<5;i++){const X=x+Math.floor(r()*2),Y=y+Math.floor(r()*2),Z=z+Math.floor(r()*2);if(w[I(X,Y,Z)]===B.STONE)w[I(X,Y,Z)]=ore}}
 // 오아시스 (물 + 풀 + 야자나무)
 for(let x=OA[0]-9;x<=OA[0]+9;x++)for(let z=OA[1]-9;z<=OA[1]+9;z++){const d=Math.hypot(x-OA[0],z-OA[1]);if(d>8)continue;for(let y=T+1;y<=T+4;y++)put(x,y,z,0,true);
  if(d<5.8){put(x,T,z,WATER[0],true);put(x,T-1,z,WATER[0],true)}else{put(x,T,z,B.GRASS,true);if(d>6.4&&r()<.25)put(x,T+1,z,B.TALL_GRASS,true)}}
 for(let k=0;k<6;k++){const a=ang(r,k,6),x=Math.round(OA[0]+Math.cos(a)*7),z=Math.round(OA[1]+Math.sin(a)*7),h=6+Math.floor(r()*3);for(let y=1;y<=h;y++)put(x,T+y,z,B.JUNGLE_LOG,true);
  for(let a2=-2;a2<=2;a2++)for(let c=-2;c<=2;c++){if(Math.abs(a2)+Math.abs(c)>3)continue;put(x+a2,T+h,z+c,B.JUNGLE_LEAVES);if(Math.abs(a2)+Math.abs(c)<=1)put(x+a2,T+h+1,z+c,B.JUNGLE_LEAVES)}}
 // 선인장 · 마른 덤불
 for(let k=0;k<70;k++){const a=r()*6.283,dd=10+r()*(R-14),x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd);if(Math.max(Math.abs(x-cx),Math.abs(z-cz))<=24||Math.hypot(x-OA[0],z-OA[1])<10)continue;const y=topAt(x,z);if(w[I(x,y,z)]!==B.SAND||w[I(x,y+1,z)])continue;
  if(k%2){const h=1+Math.floor(r()*3);for(let i=1;i<=h;i++)put(x,y+i,z,B.CACTUS,true)}else put(x,y+1,z,B.DEAD_BUSH,true)}
 // 큰 피라미드: 계단식 · 가운데에 빈 방 · 남쪽에 입구
 const H=20;for(let k=0;k<H;k++){const hw=H-k,y=T+1+k;for(let x=cx-hw;x<=cx+hw;x++)for(let z=cz-hw;z<=cz+hw;z++)put(x,y,z,k%5===4?B.CHISELED_SANDSTONE:(x+z+k)%7===0?B.SMOOTH_SANDSTONE:B.SANDSTONE,true)}
 for(let x=cx-8;x<=cx+8;x++)for(let z=cz-8;z<=cz+8;z++){put(x,T,z,B.SMOOTH_SANDSTONE,true);for(let y=T+1;y<=T+8;y++)put(x,y,z,0,true)}
 for(let x=cx-1;x<=cx+1;x++)for(let z=cz+8;z<=cz+21;z++)for(let y=T+1;y<=T+3;y++)put(x,y,z,0,true);
 for(let z=cz+10;z<=cz+20;z+=5)for(const dx of [-2,2])put(cx+dx,T+2,z,B.GLOWSTONE,true);
 for(const[a,c]of[[-4,-4],[4,-4],[-4,4],[4,4]]){for(let y=T+1;y<=T+8;y++)put(cx+a,y,cz+c,B.CHISELED_SANDSTONE,true);put(cx+a,T+9,cz+c,B.GLOWSTONE,true)}
 for(const dx of [-7,0,7]){put(cx+dx,T+1,cz-7,B.STORE,true);chests.push([cx+dx,T+1,cz-7])}
 for(const dx of [-7,7])put(cx+dx,T+3,cz-8,B.GLOWSTONE,true);
 // 빛기둥: 황금 기둥이 하늘 높이까지 (다른 섬에서도 보여요)
 for(let y=T+H+1;y<BEAM_TOP;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(cx+a,y,cz+c,B.GOLDB,true);
 for(let y=BEAM_TOP;y<BEAM_TOP+3;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(cx+a,y,cz+c,B.GLOWSTONE,true);
 // 유적 4곳 (작은 돌집 + 보물 상자)
 for(let k=0;k<4;k++){const a=[25,95,215,310][k]/180*Math.PI,x0=Math.round(cx+Math.cos(a)*37),z0=Math.round(cz+Math.sin(a)*37),y0=topAt(x0,z0);
  for(let a2=-3;a2<=3;a2++)for(let c=-3;c<=3;c++){put(x0+a2,y0,z0+c,B.SMOOTH_SANDSTONE,true);const e=Math.abs(a2)===3||Math.abs(c)===3;for(let y=1;y<=4;y++){const door=c===3&&Math.abs(a2)<=1&&y<=2;put(x0+a2,y0+y,z0+c,e&&!door&&!(y>=3&&r()<.35)?B.SANDSTONE:0,true)}if(Math.abs(a2)<=1&&Math.abs(c)<=3&&Math.abs(c)>=2&&r()<.4)put(x0+a2,y0+4,z0+c,0,true)}
  put(x0,y0+1,z0,B.STORE,true);chests.push([x0,y0+1,z0]);put(x0,y0+1,z0-2,B.GOLDB,true)}
 return chests}
// ---------- 번개 섬: 구름 밑바닥 · 풀밭 · 번개 탑 · 피뢰침 · 하늘 계단 · 돌집 4곳 ----------
function genStorm(w,seed){const{I,put}=mkPut(w),r=rng(seed^0x57b9),L=ISL.st,cx=L.cx,cz=L.cz,T=L.T,R=L.R,chests=[];
 const topAt=(x,z)=>T+Math.round(2.4*sm2(x,z,12,411)*Math.min(1,Math.max(0,(Math.hypot(x-cx,z-cz)-18)/8)));
 for(let x=cx-R;x<=cx+R;x++)for(let z=cz-R;z<=cz+R;z++){const d=Math.hypot(x-cx,z-cz);if(d>R)continue;const dep=Math.max(1,Math.floor(L.D*Math.sqrt(Math.max(0,1-(d/R)**2)))),top=topAt(x,z);
  for(let y=T-dep;y<=top;y++){const ft=top-y,fb=y-(T-dep);put(x,y,z,ft===0?(vhash(x,z,412)<.16?B.STONE:B.GRASS):ft<=3?B.DIRT:fb<=2?B.WHITE_CONCRETE:B.STONE)}}
 for(let k=0;k<26;k++){const a=r()*6.283,dd=r()*42,x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=T-6-Math.floor(r()*14),ore=[B.COAL,B.IRON,B.IRON,B.GOLD,B.CRYSTAL,B.REDSTONE_ORE,B.LAPIS][Math.floor(r()*7)];
  for(let i=0;i<5;i++){const X=x+Math.floor(r()*2),Y=y+Math.floor(r()*2),Z=z+Math.floor(r()*2);if(w[I(X,Y,Z)]===B.STONE)w[I(X,Y,Z)]=ore}}
 // 가운데 넓은 마당 + 번개 탑
 for(let x=cx-16;x<=cx+16;x++)for(let z=cz-16;z<=cz+16;z++){if(Math.hypot(x-cx,z-cz)>15.5)continue;for(let y=T+1;y<=T+14;y++)put(x,y,z,0,true);put(x,T,z,(x+z)&1?B.QUARTZ_BLOCK:B.LIGHT_GRAY_CONCRETE,true)}
 for(let y=T+1;y<=T+38;y++)for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){const co=Math.abs(a)===3&&Math.abs(c)===3,ed2=Math.abs(a)===3||Math.abs(c)===3;put(cx+a,y,cz+c,(y-T)%8===0&&ed2&&!co?B.SEA_LANTERN:co?B.QUARTZ_PILLAR:B.QUARTZ_BLOCK,true)}
 for(let y=T+39;y<BEAM_TOP;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(cx+a,y,cz+c,B.QUARTZ_PILLAR,true);
 for(let y=BEAM_TOP;y<BEAM_TOP+3;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(cx+a,y,cz+c,B.SEA_LANTERN,true);
 // 피뢰침 8개
 for(let k=0;k<8;k++){const a=k/8*6.283,x=Math.round(cx+Math.cos(a)*13),z=Math.round(cz+Math.sin(a)*13);for(let y=1;y<=5;y++)put(x,T+y,z,B.IRONB,true);put(x,T+6,z,B.SEA_LANTERN,true)}
 // 번개 맞은 나무 · 풀
 for(let k=0;k<24;k++){const a=r()*6.283,dd=20+r()*(R-26),x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=topAt(x,z);if(w[I(x,y,z)]!==B.GRASS||w[I(x,y+1,z)])continue;const h=4+Math.floor(r()*4);for(let i=1;i<=h;i++)put(x,y+i,z,B.LOG,true);
  if(k%3){for(let a2=-2;a2<=2;a2++)for(let c=-2;c<=2;c++){if(Math.abs(a2)+Math.abs(c)>3)continue;put(x+a2,y+h,z+c,B.LEAVES);if(Math.abs(a2)+Math.abs(c)<=1)put(x+a2,y+h+1,z+c,B.LEAVES)}}}
 for(let k=0;k<220;k++){const a=r()*6.283,dd=17+r()*(R-20),x=Math.round(cx+Math.cos(a)*dd),z=Math.round(cz+Math.sin(a)*dd),y=topAt(x,z);if(w[I(x,y,z)]===B.GRASS&&!w[I(x,y+1,z)])put(x,y+1,z,r()<.2?B.FERN:B.TALL_GRASS)}
 // 돌집 4곳 (지붕 위에 피뢰침 · 안에 보물 상자)
 for(let k=0;k<4;k++){const a=(30+k*90)/180*Math.PI,x0=Math.round(cx+Math.cos(a)*32),z0=Math.round(cz+Math.sin(a)*32),y0=topAt(x0,z0);
  for(let a2=-3;a2<=3;a2++)for(let c=-3;c<=3;c++){put(x0+a2,y0,z0+c,B.STONE_BRICKS,true);const e=Math.abs(a2)===3||Math.abs(c)===3;for(let y=1;y<=3;y++){const door=c===3&&Math.abs(a2)<=1&&y<=2;put(x0+a2,y0+y,z0+c,e&&!door?B.STONE_BRICKS:0,true)}put(x0+a2,y0+4,z0+c,B.STONE_BRICK_SLAB||B.STONE_BRICKS,true)}
  put(x0,y0+1,z0,B.STORE,true);chests.push([x0,y0+1,z0]);put(x0,y0+3,z0,B.SEA_LANTERN,true);for(let y=5;y<=8;y++)put(x0,y0+y,z0,B.IRONB,true);put(x0,y0+9,z0,B.SEA_LANTERN,true)}
 // 하늘 계단: 섬 가장자리에서 구름 길을 따라 높이 올라가면 하늘 보물방
 const a0=Math.PI*.9,rr=40,N=200,sx=cx+Math.cos(a0)*rr,sz=cz+Math.sin(a0)*rr,yb=topAt(Math.round(sx),Math.round(sz));let ex=0,ez=0,ey=0;
 for(let i=0;i<N;i++){const a=a0+i*.01875,y=yb+1+Math.floor(i/7);for(let o=-1;o<=1;o++){const x=Math.round(cx+Math.cos(a)*(rr+o)),z=Math.round(cz+Math.sin(a)*(rr+o));put(x,y,z,B.WHITE_CONCRETE,true);put(x,y-1,z,B.WHITE_CONCRETE,true)}
  if(i%10===0){const x=Math.round(cx+Math.cos(a)*(rr+2)),z=Math.round(cz+Math.sin(a)*(rr+2));put(x,y+1,z,B.SEA_LANTERN,true)}ex=Math.round(cx+Math.cos(a)*rr);ez=Math.round(cz+Math.sin(a)*rr);ey=y}
 for(let a2=-5;a2<=5;a2++)for(let c=-5;c<=5;c++){if(a2*a2+c*c>27)continue;put(ex+a2,ey,ez+c,B.QUARTZ_BLOCK,true);put(ex+a2,ey-1,ez+c,B.WHITE_CONCRETE,true)}
 for(const[a2,c]of[[-3,-3],[3,-3],[-3,3],[3,3]]){for(let y=1;y<=3;y++)put(ex+a2,ey+y,ez+c,B.QUARTZ_PILLAR,true);put(ex+a2,ey+4,ez+c,B.SEA_LANTERN,true)}
 put(ex,ey+1,ez,B.STORE,true);put(ex+1,ey+1,ez,B.STORE,true);chests.push([ex,ey+1,ez,'sky'],[ex+1,ey+1,ez,'sky']);
 return chests}
// ---------- 보물 상자 ----------
function isleChestLoot(id,r,kind){const sd=id==='sd',P=sd?[['scarab',3],['date_fruit',4],['gold',6],['golden_apple',2],['return_ticket',1],['emerald',5],['xp_bottle',6],['crystal',2],['ebook',1],['sandstone',16]]:[['storm_shard',3],['storm_candy',4],['iron',8],['golden_apple',2],['return_ticket',1],['emerald',5],['xp_bottle',6],['crystal',2],['ebook',1],['redstone',8]],out=[];
 const n=(kind==='sky'?6:4)+Math.floor(r()*3);for(let i=0;i<n;i++){const[k,m]=P[Math.floor(r()*P.length)];if(k==='ebook'){const E=['prot','sharp','eff','unb','fort','power'][Math.floor(r()*6)];out.push({k:'ebook',n:1,e:{[E]:2+Math.floor(r()*2)}});continue}if(!ITEM[k])continue;out.push({k,n:1+Math.floor(r()*m)})}
 if(kind==='sky'&&ITEM.storm_crown&&r()<.5)out.push({k:'storm_shard',n:4+Math.floor(r()*4)});
 const a=new Array(27).fill(null);out.forEach((q,i)=>{a[i*3%27]=q});return a}
// ---------- 섬 만들기 (섬이 없는 월드에만 한 번) ----------
function i2Load(d){const c=o=>o&&typeof o==='object'?{sp:o.sp|0,left:Math.max(0,Math.min(8,o.left??8)),boss:o.boss|0}:{sp:0,left:8,boss:0};return{g:d&&typeof d==='object'?d.g|0:0,sd:c(d&&d.sd),st:c(d&&d.st)}}
function ensureIsle2(){const ow0=S.worlds.o;if(!S.vilSm&&ow0&&ow0.length===OWX*OWY*OWZ){trimVil(ow0);for(const c of chunks)c.dirty=true;LT.dirty=true}if(S.i2&&S.i2.g>=IGEN2)return;const ow=S.worlds.o;if(!ow||ow.length!==OWX*OWY*OWZ)return;S.i2=S.i2||i2Load(null);const sd=seedOf((S.code||'w')+'isl2');
 for(const[id,gen]of[['sd',genSand],['st',genStorm]]){const r=rng(sd^(id==='sd'?11:22));for(const[x,y,z,kind]of gen(ow,sd)){const k=x+','+y+','+z;if(!S.chests[k])S.chests[k]=isleChestLoot(id,r,kind)}}
 S.i2.g=IGEN2;for(const c of chunks)c.dirty=true;LT.dirty=true}
// ================= 미라 모찌 · 파라오 · 번개 모찌 · 번개 군주 =================
MOBT.push('mummy','pharaoh','spark','storm_lord');
MOB.mummy={n:'미라 모찌',hp:34,sp:2.4,xp:14,i2:1,stay:1};
MOB.pharaoh={n:'파라오',hp:400,sp:1.6,xp:280,i2:1,stay:1,boss:1,sc:2.2,hr:1.2,hc:1.6};
MOB.spark={n:'번개 모찌',hp:30,sp:2.6,xp:14,i2:1,stay:1};
MOB.storm_lord={n:'번개 군주',hp:400,sp:1.9,xp:280,i2:1,stay:1,boss:1,sc:2.3,hr:1.25,hc:1.7};
Object.assign(DEATH,{mummy:'미라 모찌에게 당했어요',pharaoh:'파라오의 저주에 당했어요',spark:'번개 모찌에게 감전됐어요',storm_lord:'번개 군주의 번개에 맞았어요'});
MESH.mummy=v=>{const bx=G.Vox.box,c='#e8dcc0',d='#c0aa80';
 bx(v,-.38,.04,-.32,.38,.6,.32,c);bx(v,-.32,.6,-.27,.32,.72,.27,c);bx(v,-.4,0,-.34,.4,.1,.34,d);for(const y of[.16,.3,.44,.58])bx(v,-.39,y,-.33,.39,y+.035,.33,d);
 bx(v,-.2,.38,.32,-.09,.5,.33,'#1a1a1a');bx(v,.09,.38,.32,.2,.5,.33,'#1a1a1a');bx(v,-.17,.43,.33,-.12,.47,.335,'#3affd8');bx(v,.12,.43,.33,.17,.47,.335,'#3affd8');
 bx(v,-.52,.3,-.1,-.38,.4,.36,c);bx(v,.38,.3,-.1,.52,.4,.36,c);bx(v,-.5,.28,.3,-.4,.34,.4,d);bx(v,.4,.28,.3,.5,.34,.4,d);bx(v,-.1,.7,-.05,.1,.76,.05,d)};
MESH.pharaoh=v=>{const bx=G.Vox.box,gold='#f0c040',blue='#2a5ad8',lin='#f4ecd8';
 bx(v,-.2,0,-.1,-.04,.4,.1,lin);bx(v,.04,0,-.1,.2,.4,.1,lin);bx(v,-.3,.4,-.16,.3,.98,.16,lin);bx(v,-.32,.78,-.18,.32,.9,.18,gold);bx(v,-.1,.5,.16,.1,.75,.17,blue);
 bx(v,-.42,.55,-.08,-.3,.95,.08,lin);bx(v,.3,.55,-.08,.42,.95,.08,lin);bx(v,-.44,.5,-.1,-.3,.6,.1,gold);bx(v,.3,.5,-.1,.44,.6,.1,gold);
 bx(v,-.22,.98,-.2,.22,1.4,.2,'#e8b890');bx(v,-.3,.96,-.26,.3,1.5,-.12,blue);bx(v,-.3,.96,-.26,-.22,1.2,.2,blue);bx(v,.22,.96,-.26,.3,1.2,.2,blue);
 bx(v,-.26,1.4,-.24,.26,1.5,.24,gold);bx(v,-.04,1.5,-.04,.04,1.65,.04,'#e82a2a');
 bx(v,-.15,1.14,.2,-.05,1.2,.21,'#0a0a0a');bx(v,.05,1.14,.2,.15,1.2,.21,'#0a0a0a');bx(v,-.14,1.15,.205,-.08,1.19,.215,'#3affd8');bx(v,.08,1.15,.205,.14,1.19,.215,'#3affd8');bx(v,-.04,.98,.2,.04,1.04,.28,gold);
 bx(v,.4,.2,.1,.46,1.6,.16,'#8a5a2b');bx(v,.36,1.5,.06,.5,1.7,.2,gold);bx(v,.38,1.55,.08,.48,1.65,.18,'#3affd8')};
MESH.spark=v=>{const bx=G.Vox.box,c='#fff2a8',d='#ffd23f';
 bx(v,-.34,.06,-.3,.34,.56,.3,c);bx(v,-.28,.56,-.24,.28,.66,.24,c);bx(v,-.36,0,-.32,.36,.1,.32,d);
 bx(v,-.18,.32,.3,-.08,.46,.31,'#1a2a5a');bx(v,.08,.32,.3,.18,.46,.31,'#1a2a5a');bx(v,-.15,.4,.31,-.11,.44,.315,'#ffffff');bx(v,.11,.4,.31,.15,.44,.315,'#ffffff');
 bx(v,-.1,.2,.3,.1,.26,.31,'#8a5a0a');for(const[a,b2]of[[-.3,.7],[0,.76],[.3,.7]])bx(v,a-.04,b2,-.04,a+.04,b2+.28,.04,'#8fd8ff');bx(v,-.5,.34,-.04,-.34,.42,.06,d);bx(v,.34,.34,-.04,.5,.42,.06,d)};
MESH.storm_lord=v=>{const bx=G.Vox.box,cl='#3a4a7a',cl2='#5a6aa0',wh='#f4f8ff',gold='#ffe45a';
 bx(v,-.3,0,-.2,.3,.3,.2,cl2);bx(v,-.36,.24,-.24,.36,.62,.24,cl);bx(v,-.3,.62,-.2,.3,1.0,.2,cl2);bx(v,-.4,.5,-.12,-.3,.9,.12,cl);bx(v,.3,.5,-.12,.4,.9,.12,cl);
 bx(v,-.22,1.0,-.2,.22,1.4,.2,'#c8d8f0');bx(v,-.24,.7,.2,.24,1.08,.28,wh);bx(v,-.18,.5,.2,.18,.72,.26,wh);
 bx(v,-.16,1.16,.2,-.06,1.24,.21,gold);bx(v,.06,1.16,.2,.16,1.24,.21,gold);bx(v,-.2,1.28,.2,-.04,1.31,.21,wh);bx(v,.04,1.28,.2,.2,1.31,.21,wh);
 bx(v,-.26,1.4,-.22,.26,1.46,.22,gold);for(const a of[-.2,-.07,.07,.2])bx(v,a-.03,1.46,-.04,a+.03,1.66,.04,gold);bx(v,-.04,1.62,-.04,.04,1.72,.04,'#8fd8ff');
 bx(v,.4,.6,.1,.46,1.5,.16,'#8a5a2b');bx(v,.36,1.5,.06,.5,1.8,.2,'#8fd8ff');bx(v,.4,1.8,.1,.46,2.0,.16,gold);for(const[a,b2]of[[-.45,.2],[.45,.2],[0,.1]])bx(v,a-.1,b2,-.16,a+.1,b2+.16,.16,cl2)};
// ---------- 맞았을 때 · 부딪혔을 때 ----------
function i2Fx(k,t,mat){const n=gearSetCount(mat);if(n>=4){floatT(PL.x,PL.y+1.8,PL.z,'장비가 막았어요!','#bff0ff');return}S.fx[k]={t:n>=2?t/2:t,lv:1};floatT(PL.x,PL.y+1.6,PL.z,FX[k][0],FX[k][1])}
function i2Zap(a){if(a.fx)i2Fx(a.fx,a.fxt||3,a.fm);for(let i=0;i<8;i++)S.parts.push({x:a.x,y:a.y,z:a.z,vx:(Math.random()-.5)*4,vy:Math.random()*3,vz:(Math.random()-.5)*4,t:0,c:ZC(a.zap,i)})}
function i2Burst(a){for(let i=0;i<10;i++)S.parts.push({x:a.x,y:a.y,z:a.z,vx:(Math.random()-.5)*5,vy:Math.random()*3,vz:(Math.random()-.5)*5,t:0,c:ZC(a.zap,i)});if(a.zap===2&&a.big)snd('boom',null,a.x,a.y,a.z)}
function i2Shot(m,aa,o){o=o||{};const sp=o.sp||15,org=[m.x+Math.sin(aa)*1.1,m.y+(o.y||1.5),m.z+Math.cos(aa)*1.1],tg=o.tg,dy=tg?(tg[1]+.8-org[1]):0,hz=tg?Math.max(1,Math.hypot(tg[0]-org[0],tg[2]-org[2])):1,vy=tg?dy/hz*sp:0;
 shootArrow({x:org[0],y:org[1],z:org[2],vx:Math.sin(aa)*sp,vy,vz:Math.cos(aa)*sp,own:'m',dmg:o.dmg||[0,4,5][DIFF_I()]||4,kb:1,ng:1,zap:o.zap||1,fx:o.fx,fm:o.fm,fxt:o.fxt||3,src:m.t});snd('bow',null,m.x,m.y,m.z)}
function i2Walk(m,dt,mx,mz,sp){m.slowT=Math.max(0,(m.slowT||0)-dt);const s=sp*(m.slowT>0?.5:1);if((mx||mz)&&m.ground&&!groundAhead(m.x+mx*.8,m.y+.1,m.z+mz*.8)){mx=mz=0;m.ai.tt=0}
 const hit=moveBody(m,(mx*s+m.kx)*dt,0,(mz*s+m.kz)*dt);m.kx*=Math.exp(-5*dt);m.kz*=Math.exp(-5*dt);if(hit&&m.ground&&(mx||mz)){m.vy=7.4;m.ground=false}m.vy=Math.max(-26,m.vy-22*dt);moveBody(m,0,m.vy*dt,0);m.walk=mx||mz?1:0;if(m.y<-8)m.gone=true}
function i2Wander(m,dt){let mx=0,mz=0;m.ai.tt-=dt;if(m.ai.tt<=0){m.ai.tt=2+Math.random()*3;m.ai.go=Math.random()<.6;m.yaw=Math.random()*6.283}if(m.ai.go){mx=Math.sin(m.yaw);mz=Math.cos(m.yaw)}return[mx,mz]}
function i2Strafe(m,near,nd,lo,hi){const dx=near[0]-m.x,dz=near[2]-m.z,l=Math.hypot(dx,dz)||1;m.yaw=Math.atan2(dx,dz);if(nd<lo)return[-dx/l*.8,-dz/l*.8];if(nd>hi)return[dx/l,dz/l];const s=m.id%2?1:-1;return[-dz/l*s*.6,dx/l*s*.6]}
function isle2Step(m,dt,tg,near,nd){const M=MOB[m.t];
 if(m.t==='mummy'){let mx=0,mz=0;if(near&&nd<20){const dx=near[0]-m.x,dz=near[2]-m.z,l=Math.hypot(dx,dz)||1;m.yaw=Math.atan2(dx,dz);if(nd<1.9){m.hit=(m.hit??.5)-dt;if(m.hit<=0){m.hit=1.2;S.hurtT=Math.min(S.hurtT,0);hurt([0,3,4][DIFF_I()]||3,'mummy',dx/l*.7,dz/l*.7);i2Fx('slow',3,'sd')}}else{mx=dx/l;mz=dz/l}}else[mx,mz]=i2Wander(m,dt);i2Walk(m,dt,mx,mz,M.sp);return true}
 if(m.t==='spark'){let mx=0,mz=0;if(near&&nd<26){[mx,mz]=i2Strafe(m,near,nd,6,13);m.shoot=(m.shoot??1.2)-dt;if(m.shoot<=0&&nd<22){m.shoot=2+Math.random()*1;i2Shot(m,m.yaw,{tg:near,zap:2,fx:'weak',fm:'st',sp:20,y:1.1,dmg:[0,3,4][DIFF_I()]||3})}
   if(nd<1.8){m.hit=(m.hit??.4)-dt;if(m.hit<=0){m.hit=1.1;const dx=near[0]-m.x,dz=near[2]-m.z,l=Math.hypot(dx,dz)||1;S.hurtT=Math.min(S.hurtT,0);hurt([0,3,4][DIFF_I()]||3,'spark',dx/l*.7,dz/l*.7);i2Fx('weak',3,'st')}}}else[mx,mz]=i2Wander(m,dt);i2Walk(m,dt,mx,mz,M.sp);return true}
 if(m.t==='pharaoh')return pharaohAI(m,dt,near,nd);if(m.t==='storm_lord')return lordAI(m,dt,near,nd);return isle3Step(m,dt,tg,near,nd)}
function i2Home(id){return S.i2&&S.i2[id]}
function pharaohAI(m,dt,near,nd){const M=MOB[m.t],half=m.hp<M.hp*.5;if(S.dim!=='o'){m.gone=true;return true}
 if(half&&!m.rage){m.rage=1;S.shake=.5;banner('파라오가 화났어요!','미라 모찌들이 더 나타났어요 · 공격이 빨라져요');spawnMinions('sd',3,[m.x,m.y,m.z])}
 let mx=0,mz=0;if(near){[mx,mz]=i2Strafe(m,near,nd,4,9);m.yaw=Math.atan2(near[0]-m.x,near[2]-m.z);
  if(nd<2.9){m.push=(m.push||0)-dt;if(m.push<=0){m.push=1.6;const l=Math.hypot(PL.x-m.x,PL.z-m.z)||1;if(Math.hypot(PL.x-m.x,PL.z-m.z)<3.2){S.hurtT=Math.min(S.hurtT,0);hurt([0,5,7][DIFF_I()]||5,'pharaoh',(PL.x-m.x)/l*2.4,(PL.z-m.z)/l*2.4);i2Fx('slow',3,'sd')}S.shake=.2;for(let i=0;i<8;i++)S.parts.push({x:m.x,y:m.y+.4,z:m.z,vx:(Math.random()-.5)*8,vy:Math.random()*2,vz:(Math.random()-.5)*8,t:0,c:i%2?'#e8c070':'#c89a40'})}}
  m.fan=(m.fan??2)-dt;if(m.fan<=0){m.fan=half?1.5:2.3;const a=Math.atan2(near[0]-m.x,near[2]-m.z),n=half?5:3;for(let i=0;i<n;i++)i2Shot(m,a+(i-(n-1)/2)*.2,{tg:near,fx:'slow',fm:'sd',sp:15,y:1.7})}
  m.sm=(m.sm??7)-dt;if(m.sm<=0){m.sm=half?7:10;if(S.mobs.filter(q=>q.t==='mummy'&&!q.gone).length<6){spawnMinions('sd',half?3:2,[m.x,m.y,m.z]);banner('파라오가 미라를 불렀어요','')}}}
 i2Walk(m,dt,mx,mz,M.sp);if(Math.random()<dt*8)S.parts.push({x:m.x+(Math.random()-.5)*1.2,y:m.y+2.4+Math.random()*.8,z:m.z+(Math.random()-.5)*1.2,vx:0,vy:1.5,vz:0,t:0,c:Math.random()<.5?'#f0c040':'#3affd8'});return true}
function lordAI(m,dt,near,nd){const M=MOB[m.t],half=m.hp<M.hp*.5;if(S.dim!=='o'){m.gone=true;return true}
 if(half&&!m.rage){m.rage=1;S.shake=.5;banner('번개 군주가 화났어요!','번개 모찌 2마리가 나타났어요 · 번개가 더 많이 떨어져요');spawnMinions('st',2,[m.x,m.y,m.z])}
 let mx=0,mz=0;if(near){[mx,mz]=i2Strafe(m,near,nd,5,11);m.yaw=Math.atan2(near[0]-m.x,near[2]-m.z);
  m.bolt=(m.bolt??2)-dt;if(m.bolt<=0){m.bolt=half?1.8:2.6;i2Shot(m,m.yaw,{tg:near,zap:2,fx:'weak',fm:'st',sp:28,y:1.8,dmg:[0,5,6][DIFF_I()]||5})}
  m.rain=(m.rain??4)-dt;if(m.rain<=0){m.rain=half?4.2:5.5;const N=half?7:5;for(let i=0;i<N;i++){const a=Math.random()*6.283,d=i?1+Math.random()*5.5:0,x=near[0]+Math.cos(a)*d,z=near[2]+Math.sin(a)*d,y=Math.floor(near[1]);i2Rain(x,y,z)}}
  if(nd<3){m.push=(m.push||0)-dt;if(m.push<=0){m.push=1.8;const l=Math.hypot(PL.x-m.x,PL.z-m.z)||1;if(Math.hypot(PL.x-m.x,PL.z-m.z)<3.2){S.hurtT=Math.min(S.hurtT,0);hurt([0,5,7][DIFF_I()]||5,'storm_lord',(PL.x-m.x)/l*2.4,(PL.z-m.z)/l*2.4);i2Fx('weak',3,'st')}S.shake=.2}}}
 i2Walk(m,dt,mx,mz,M.sp*(half?1.2:1));if(Math.random()<dt*10)S.parts.push({x:m.x+(Math.random()-.5)*1.2,y:m.y+2.6+Math.random()*.8,z:m.z+(Math.random()-.5)*1.2,vx:0,vy:1.5,vz:0,t:0,c:Math.random()<.5?'#ffe45a':'#bff0ff'});return true}
// 번개 비: 떨어질 자리를 보여 주고, 하늘에서 번개 구슬이 내려와요
function i2Rain(x,y,z){S.i2fx=S.i2fx||[];S.i2fx.push({x,y,z,t:1.3,t0:1.3});shootArrow({x,y:y+17,z,vx:0,vy:-13,vz:0,own:'m',dmg:[0,5,6][DIFF_I()]||5,kb:0,ng:1,zap:2,big:1,fx:'weak',fm:'st',fxt:3,src:'storm_lord'})}
// ---------- 섬 지키기: 땅을 밟으면 몬스터가 나타나요 · 보스는 가운데 방/마당에 들어가면 나타나요 ----------
function isleTop(I,x,z){let y=Math.min(OWY-2,I.T+8);while(y>0&&!solidB(getB(x,y,z)))y--;return y}
function spawnMinions(id,n,at){const I=ISL[id],t=id==='sd'?'mummy':'spark';for(let k=0;k<n;k++){for(let tr=0;tr<40;tr++){let x,z,y;
  if(at){const a=Math.random()*6.283;x=Math.floor(at[0]+Math.cos(a)*6);z=Math.floor(at[2]+Math.sin(a)*6);y=Math.floor(at[1])-1}
  else{const a=Math.random()*6.283,dd=16+Math.random()*(I.R-24);x=Math.floor(I.cx+Math.cos(a)*dd);z=Math.floor(I.cz+Math.sin(a)*dd);if(Math.hypot(x-PL.x,z-PL.z)<10)continue;if(id==='sd'&&Math.max(Math.abs(x-I.cx),Math.abs(z-I.cz))<24)continue;if(id==='st'&&Math.hypot(x-I.cx,z-I.cz)<18)continue;y=isleTop(I,x,z);if(y<I.T-3||y>I.T+4)continue}
  if(getB(x,y+1,z)||getB(x,y+2,z)||!solidB(getB(x,y,z)))continue;const m=newMob(t,x+.5,y+1,z+.5);m.keep=1;if(at)m.boss2=1;S.mobs.push(m);
  for(let i=0;i<10;i++)S.parts.push({x:m.x,y:m.y+.6,z:m.z,vx:(Math.random()-.5)*3,vy:Math.random()*3,vz:(Math.random()-.5)*3,t:0,c:id==='sd'?(i%2?'#e8c070':'#3affd8'):(i%2?'#ffe45a':'#bff0ff')});break}}}
const BOSS_AT={sd:I=>[I.cx+.5,I.T+1,I.cz-4.5],st:I=>[I.cx+9.5,I.T+1,I.cz+.5]};
const inArena=(id,I)=>id==='sd'?Math.abs(PL.x-I.cx)<=8&&Math.abs(PL.z-I.cz)<=8&&PL.y>=I.T+.5&&PL.y<=I.T+9:Math.hypot(PL.x-I.cx,PL.z-I.cz)<=13&&PL.y>=I.T+.5&&PL.y<=I.T+8;
function isle2Tick(dt){if(!S||S.dim!=='o')return;if(S.i2fx){for(const f of S.i2fx)f.t-=dt;S.i2fx=S.i2fx.filter(f=>f.t>-.2)}
 const stI=ISL.st;if(!S.dead&&inIsl(stI,PL.x,PL.z)&&PL.y>stI.T-10){S.stormT=(S.stormT||2)-dt;if(S.stormT<=0){S.stormT=4+Math.random()*6;const a=Math.random()*6.283,r2=8+Math.random()*34,X=stI.cx+Math.cos(a)*r2,Z=stI.cz+Math.sin(a)*r2;let Y=stI.T+4;const pts=[];let x=X,z=Z;for(let yy=Y+34;yy>Y+1;yy-=4){pts.push([x,yy,z]);x+=(Math.random()-.5)*2.2;z+=(Math.random()-.5)*2.2}pts.push([X,Y+1,Z]);S.bolt={pts,t:.35};snd('boom',null,X,Y,Z)}}
 if(!S.i2||(MP.on&&!MP.host))return;S.i2L=S.i2L||{};
 for(const id of['sd','st']){const I=ISL[id],E=S.i2[id];if(!E)continue;
  if(!E.sp){if(S.dead||!inIsl(I,PL.x,PL.z)||!PL.ground||PL.y<I.T-1||PL.y>I.T+12)continue;E.sp=1;E.left=id==='sd'?8:6;spawnMinions(id,E.left);banner(I.n,id==='sd'?'미라 모찌들이 깨어났어요! 피라미드 안에는 파라오가 있어요':'번개 모찌들이 나타났어요! 가운데 탑 마당에는 번개 군주가 있어요')}
  else if(E.left>0&&!S.i2L[id]){S.i2L[id]=1;const t=id==='sd'?'mummy':'spark',have=S.mobs.filter(q=>q.t===t&&!q.boss2).length;if(have<E.left)spawnMinions(id,E.left-have)}
  const bt=id==='sd'?'pharaoh':'storm_lord',bm=S.mobs.find(q=>q.t===bt&&!q.gone);
  if(!E.boss&&!bm&&!S.dead&&inArena(id,I)){const p=BOSS_AT[id](I),m=newMob(bt,p[0],p[1],p[2]);m.keep=1;m.yaw=id==='sd'?0:-Math.PI/2;m.fan=3;m.bolt=3;m.rain=5;S.mobs.push(m);S.shake=.4;banner(MOB[bt].n,id==='sd'?'파라오가 깨어났어요! 모래 화살을 피하고 미라를 조심해요':'번개 군주가 나타났어요! 땅에 보이는 파란 표시를 피해요');spawnMinions(id,2,[p[0],p[1],p[2]])}
  if(bm&&Math.hypot(bm.x-PL.x,bm.z-PL.z)>85)bm.gone=true}}
function isle2Loot(t,x,y,z){if(MOB[t]&&MOB[t].i3){if(P3[t])isle3Loot(t,x,y,z);return}if(t==='pharaoh'||t==='storm_lord')return;const r=n=>Math.floor(Math.random()*(n+1)),sd=t==='mummy',id=sd?'sd':'st',dr=(k,n)=>{if(n>0&&ITEM[k])spawnDrop(k,n,x,y+.4,z,(Math.random()-.5)*2,3,(Math.random()-.5)*2)};
 if(sd){if(Math.random()<.7)dr('scarab',1+r(1));dr('bone',r(1));if(Math.random()<.25)dr('date_fruit',1)}else{dr('storm_shard',1+r(1));if(Math.random()<.4)dr('redstone',1+r(1));if(Math.random()<.2)dr('storm_candy',1)}
 addXp(14,x,y+1.2,z);if(S.dim!=='o'||!S.i2)return;const E=S.i2[id];if(!E)return;E.left=Math.max(0,(E.left||1)-1);if(E.left===0)banner(ISL[id].n+'의 몬스터를 모두 물리쳤어요!',sd?'피라미드 안으로 들어가면 파라오가 기다려요':'가운데 탑 마당에 서면 번개 군주가 나타나요')}
function isle2Boss(m){if(!MOB[m.t].i3)giveFrag(m.t==='pharaoh'?'sd':'st',m.x,m.y+1.2,m.z);if(MOB[m.t].i3){isle3Boss(m);return}const sd=m.t==='pharaoh',id=sd?'sd':'st',E=S.i2&&S.i2[id];if(E)E.boss=1;addXp(280);for(const q of S.mobs)if(q.boss2)q.gone=true;S.i2fx=[];
 const dr=(k,n,vx,vz)=>{if(ITEM[k])spawnDrop(k,n,m.x,m.y+1.2,m.z,vx||0,4,vz||0)},n=6+Math.floor(Math.random()*7);
 if(sd){dr('scarab',n);dr('pharaoh_mask',1,1,0);dr('gold',8,-1,1);dr('golden_apple',2,0,-1)}else{dr('storm_shard',n);dr('storm_crown',1,1,0);dr('storm_candy',4,-1,1);dr('crystal',3,0,-1)}
 let np=1;if(MP.on)for(const r of MP.peers.values())if(r.x!=null&&(r.dim||'o')==='o')np++;dr('return_ticket',np,-1,0);
 banner((sd?'파라오':'번개 군주')+'를 물리쳤어요!',`${sd?'스카라베':'번개 조각'} ${n}개 · ${sd?'파라오의 가면':'번개 왕관'} · 귀환권! 귀환권을 쓰면 원블록으로 돌아가요`);S.shake=.7}
// ---- 그리기: 번개 비 떨어질 자리 표시 ----
const zRing=v=>{const bx=G.Vox.box;for(let i=0;i<20;i++){const a=i/20*6.283,x=Math.cos(a)*1.45,z=Math.sin(a)*1.45;bx(v,x-.2,0,z-.2,x+.2,.16,z+.2,'#3a9aff')}bx(v,-.08,0,-.08,.08,6,.08,'#ffffff')},zDot=v=>{G.Vox.box(v,-1.05,0,-1.05,1.05,.02,1.05,'#8fd8ff')};
function isle2Meshes(ml){const now=performance.now()/1000;for(const f of S.i2fx||[]){if(f.t<0)continue;const p=1-Math.max(0,f.t)/f.t0,blink=f.t<.6?Math.floor(now*14)%2:Math.floor(now*4)%2,tint=blink?[1,1,.7,.6]:null;ml.push({key:'i2ring',make:zRing,x:f.x,y:f.y+.02,z:f.z,tint,lit:1,glow:1});ml.push({key:'i2dot',make:zDot,x:f.x,y:f.y+.01,z:f.z,s:Math.max(.05,p),tint,lit:1,glow:1})}}
