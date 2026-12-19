// ================= 마크 블록·아이템 대량 추가 (데이터) =================
// 그림 타일은 100번부터 자동으로 만들어요
const TILEDEF=[];let TN=100,NB=48;
const tl=f=>{const t=TN++;TILEDEF.push([t,f]);return t};
const shade=(h,k)=>{const n=parseInt(h.slice(1,7),16),c=v=>Math.max(0,Math.min(255,Math.round(v*k)));return'#'+((1<<24)|(c(n>>16)<<16)|(c(n>>8&255)<<8)|c(n&255)).toString(16).slice(1)};
// ---- 자연스러운 무늬용 노이즈 (16칸 안에서 이어져요) ----
function vhash(x,y,s){let h=(x*374761393+y*668265263+s*1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function vnoise(px,py,per,s){const f=16/per,x=px/f,y=py/f,x0=Math.floor(x),y0=Math.floor(y),tx=x-x0,ty=y-y0,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty),w=a=>((a%per)+per)%per;
 const a=vhash(w(x0),w(y0),s),b=vhash(w(x0+1),w(y0),s),c=vhash(w(x0),w(y0+1),s),d=vhash(w(x0+1),w(y0+1),s);return a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy}
function fbm(px,py,s){const v=vnoise(px,py,4,s)*.5+vnoise(px,py,8,s+7)*.3+vhash(px,py,s+13)*.2;return Math.max(0,Math.min(.999,(v-.5)*1.9+.5))}
const palQ=(v,pal)=>pal[Math.max(0,Math.min(pal.length-1,Math.floor(v*pal.length)))];
let TSEED=500;
function oreMask(seed,n){const sp=new Set();for(let k=0;k<n;k++){const a=2+Math.floor(vhash(k,1,seed)*11),b=2+Math.floor(vhash(k,2,seed)*11),sh=[[0,0],[1,0],[0,1],[1,1],[2,0],[0,2],[2,1],[1,2]].slice(0,3+Math.floor(vhash(k,3,seed)*5));for(const [u,v] of sh)sp.add((b+v)*16+a+u)}return sp}
function oreTex(base,oc,seed,n){const sp=oreMask(seed,n||5),has=(x,y)=>sp.has(y*16+x);return(px,py)=>{if(has(px,py)){const hi=!has(px-1,py)||!has(px,py-1),lo=!has(px+1,py)||!has(px,py+1);return hi?oc[oc.length-1]:lo?oc[0]:oc[Math.min(1,oc.length-1)]}if(has(px-1,py)||has(px,py-1))return shade(base(px,py),.72);return base(px,py)}}
const STONEP=['#6f7480','#7b808c','#868b97','#9196a2','#9ca1ad'];
const stoneAt=(px,py)=>vnoise(px,py,8,3)>.47&&vnoise(px,py,8,3)<.5?'#656a75':palQ(fbm(px,py,1),STONEP);
function cobbleTex(c,seed){const pts=[];for(let k=0;k<9;k++)pts.push([vhash(k,0,seed)*16,vhash(k,1,seed)*16]);return(px,py)=>{let d1=99,d2=99,id=0;for(let k=0;k<pts.length;k++){let dx=Math.abs(px+.5-pts[k][0]),dy=Math.abs(py+.5-pts[k][1]);dx=Math.min(dx,16-dx);dy=Math.min(dy,16-dy);const d=Math.hypot(dx,dy);if(d<d1){d2=d1;d1=d;id=k}else if(d<d2)d2=d}
 if(d2-d1<1.05)return shade(c,.55);const k=.82+vhash(id,5,seed)*.3+(vhash(px,py,seed)-.5)*.1;return shade(c,d2-d1<2.1&&vhash(px,py,seed+1)<.5?k*.86:k)}}
const PT={
 noise:(c,a)=>{const sd=TSEED++,A=[...(a||[.86,.93,1,1.07,1.12])].sort((x,y)=>x-y);return(px,py)=>shade(c,palQ(fbm(px,py,sd),A))},
 flat:c=>(px,py,P)=>shade(c,P.pick([.97,1,1,1.03])),
 plank:c=>{const sd=TSEED++;return(px,py)=>{const row=Math.floor(py/4),end=(px+[0,8,4,12][row])%16===0;if(py%4===3)return shade(c,.58);if(end)return shade(c,.66);const g=vnoise(px,(py%4)*4+row*16,4,sd+row)*.7+vhash(px,row,sd)*.3;return shade(c,palQ(g,[.84,.9,.96,1.02,1.08])*(py%4===0?1.06:1))}},
 logS:c=>{const sd=TSEED++;return(px,py)=>{const w=Math.floor(vnoise(px,py,4,sd)*2.2),g=(px+w)%4;return shade(c,g===0?.62:g===1?.82:palQ(fbm(px,py,sd+3),[.9,.97,1.03,1.1]))}},
 birchS:()=>(px,py,P)=>((py*7+px*3)%11===0||(py%5===0&&px%6<2))?'#2a2a2a':P.pick(['#e8e4d8','#f2efe6','#dedad0']),
 logT:(c,inner)=>{const sd=TSEED++;return(px,py)=>{const d=Math.max(Math.abs(px-7.5),Math.abs(py-7.5));if(d>6.5)return shade(c,(px+py)%3?.85:.7);const r=Math.hypot(px-7.5,py-7.5)*.6+d*.4+vnoise(px,py,4,sd)*1.1;return shade(inner,d<1.1?.78:(Math.floor(r)%2)?.86:1.06)}},
 leaves:c=>{const sd=TSEED++;return(px,py)=>{const h=vhash(px,py,sd);if(h<.09)return shade(c,.45);const v=fbm(px,py,sd+2);return shade(c,palQ(v,[.7,.82,.94,1.04,1.16])*(h>.94?1.15:1))}},
 brick:(c,m)=>(px,py,P)=>{const off=Math.floor(py/4)%2?4:0;return py%4===3||(px+off)%8===7?m:shade(c,P.pick([.9,1,1.08]))},
 sbrick:(c,m)=>(px,py,P)=>{const off=Math.floor(py/8)%2?8:0;return py%8===7||(px+off)%16===15?m:shade(c,P.pick([.92,1,1.05]))},
 chis:(c)=>(px,py,P)=>(px===0||py===0||px===15||py===15)?shade(c,.7):(px>=4&&px<=11&&py>=4&&py<=11)?((px===4||py===4||px===11||py===11)?shade(c,.75):shade(c,1.08)):shade(c,P.pick([.95,1.02])),
 pillar:(c)=>(px,py,P)=>(px===0||px===15)?shade(c,.75):px%5===2?shade(c,.88):shade(c,P.pick([.97,1.03])),
 wool:c=>{const sd=TSEED++;return(px,py)=>shade(c,((px+py*2)%4===0||(px*2+py)%5===0?.9:1)*palQ(fbm(px,py,sd),[.93,.97,1,1.04]))},
 glass:c=>(px,py)=>(px===0||py===0||px===15||py===15)?shade(c,.85):((px===py+3||px===py+4)&&px>4&&px<12)?shade(c,1.25):null,
 terra:c=>{const sd=TSEED++;return(px,py)=>shade(c,palQ(fbm(px,py,sd),[.92,.96,1,1.03]))},
 powder:c=>{const sd=TSEED++;return(px,py)=>shade(c,palQ(fbm(px,py,sd),[.84,.92,1,1.07])*(vhash(px,py,sd)<.06?.8:1))},
 block:(c)=>(px,py)=>px===0||py===0?shade(c,1.25):px===15||py===15?shade(c,.7):(px+py)%7===0?shade(c,1.15):c,
 ore:(oc)=>oreTex(stoneAt,[shade(oc[0],.62),oc[0],shade(oc[0],1.28)],TSEED++,5),
 oreOn:(base,oc)=>{const sd=TSEED++;return oreTex((px,py)=>shade(base,palQ(fbm(px,py,sd),[.82,.9,1,1.1])),[shade(oc[0],.62),oc[0],shade(oc[0],1.28)],sd+1,6)},
 cobble:(c)=>cobbleTex(c,TSEED++),
 cross:(stem,flower)=>(px,py)=>{if(px>=7&&px<=8&&py>=7)return stem;const d=Math.hypot(px-7.5,py-5);return flower&&d<2.6?(d<1.2?shade(flower,1.3):flower):(py>=9&&(px===5&&py>11||px===10&&py>10))?stem:null},
 grassX:(c)=>(px,py,P)=>(px%3!==1)?null:(16-py<4+((px*7)%9))?shade(c,P.pick([.85,1,1.15])):null,
 shroom:(c,dot)=>(px,py)=>{if(px>=7&&px<=8&&py>=9)return'#e8dcc8';if(py>=4&&py<=9&&Math.abs(px-7.5)<=6-(py<6?2:0))return(dot&&(px+py)%4===0)?dot:c;return null},
 door:(c,win)=>(px,py,P)=>(px===0||px===15||py===0||py===15||py===8)?shade(c,.65):(win&&py<7&&px>2&&px<13&&(px===7||px===8||py===3)?shade(c,.65):win&&py<7&&px>2&&px<13?'#bfe6ff':shade(c,P.pick([.92,1,1.06]))),
 trap:(c)=>(px,py,P)=>(px===0||px===15||py===0||py===15||px===7||px===8||py===7||py===8)?shade(c,.65):((px%5===2&&py%5===2)?null:shade(c,P.pick([.92,1.05]))),
 ladder:(c)=>(px,py)=>(px===2||px===13||px===3||px===12)?shade(c,.8):(py%4===1)?c:null,
 bars:()=>(px,py)=>(px%4===1)||(py===0||py===15)?'#6a6a72':null,
 dust:(c)=>(px,py)=>((px===7||px===8)&&py>1&&py<14)||((py===7||py===8)&&px>1&&px<14)?c:null,
 web:()=>(px,py)=>(px===py||px===15-py||px===7||py===7||Math.abs(Math.hypot(px-7.5,py-7.5)-5)<.6)?'#eeeeee':null,
 cactusS:()=>(px,py,P)=>(px===0||px===15)?null:(px===1||px===14)?'#2e6a24':(px%4===2&&py%4===1)?'#1c1c1c':P.pick(['#3f9a3a','#4aa845','#358a30']),
 lever:()=>(px,py)=>(px>=7&&px<=8&&py>=2&&py<=12)?'#8a5a2b':(py>=12&&px>=4&&px<=11)?'#8d93a0':null,
 tnt:(top)=>(px,py,P)=>top?((px-7.5)**2+(py-7.5)**2<9?'#3a3a3a':'#d23a3a'):(py>=5&&py<=10)?(py===5||py===10?'#e8e4d8':(px%4===1?'#2a2a2a':'#f4f0e6')):shade('#d23a3a',P.pick([.9,1,1.08])),
 water:()=>(px,py,P)=>P.pick(['#2f6fd6','#3478e0','#2a66c8','#3a82e8']),
 lava:()=>(px,py,P)=>P.pick(['#ff7a1a','#ff9a2a','#e85a10','#ffb030','#d84a08']),
};
const DYES=[['white','하얀','#e9ecec'],['orange','주황','#f07613'],['magenta','자홍','#bd44b3'],['light_blue','하늘색','#3aafd9'],['yellow','노란','#f8c527'],['lime','연두','#70b919'],['pink','분홍','#ed8dac'],['gray','회색','#3e4447'],
 ['light_gray','밝은 회색','#8e8e86'],['cyan','청록','#158991'],['purple','보라','#792aac'],['blue','파란','#35399d'],['brown','갈색','#724728'],['green','초록','#546d1b'],['red','빨간','#a12722'],['black','검은','#141519']];
const TAG={};const tag=(t,k)=>{(TAG[t]=TAG[t]||[]).push(k)};
// ---- 블록 하나 만들기 ----
function defB(key,name,o){o=o||{};const id=o.id??NB++;B[o.B||key.toUpperCase()]=id;const all=o.all;
 BD[id]={t:o.t??all,s:o.s??all,b:o.b??o.t??all,h:o.h??1.5,d:o.drop===undefined?key:o.drop,...(o.x||{})};
 if(!o.noItem&&!ITEM[key])ITEM[key]={n:name,b:id,...(o.it||{})};if(o.tool)KIND[id]=o.tool;if(o.need)PICK_NEED[id]=o.need;if(o.cross)CROSS.add(id);if(o.fall)FALLB.add(id);if(o.light)BRIGHT.add(id);
 if(o.tr)BD[id].tr=1;if(o.pass)BD[id].pass=1;if(o.tag)tag(o.tag,key);return id}
const cube=(key,name,tex,o)=>defB(key,name,{all:tl(tex),...o});
// 모양 블록 (반 블록·계단·울타리 …): 방향마다 번호를 따로 써요
function defShape(key,name,shape,mat,o){o=o||{};const n=o.n||{stairs:4,ladder:4,panel:4,door:16,trapdoor:2,gate:4,lever:2,button:2,plate:2}[shape]||1,base=NB;NB+=n;
 for(let i=0;i<n;i++){BD[base+i]={t:mat.t,s:mat.s,b:mat.b,h:o.h??mat.h,d:key,shape,base,st:i,...(o.x||{})};if(o.tool)KIND[base+i]=o.tool;if(o.need)PICK_NEED[base+i]=o.need;if(o.pass)BD[base+i].pass=1}
 B[key.toUpperCase()]=base;ITEM[key]={n:name,b:base,...(o.it||{})};if(o.tag)tag(o.tag,key);return base}
const M=b=>BD[b];
// ---------- 나무 6종 ----------
const WOODS=[['oak','참나무',null],['spruce','가문비나무','#6b4a2a','#3a2614','#2f5a3a'],['birch','자작나무','#d8c88a','birch','#80a755'],['jungle','정글 나무','#a8744e','#55431f','#30bb0b'],['acacia','아카시아 나무','#ad5d32','#676157','#7fa828'],['dark_oak','짙은 참나무','#4a3018','#3c2a14','#2f6a20']];
const WOOD={};
for(const [w,wn,pc,bark,lc] of WOODS){if(w==='oak'){WOOD.oak={log:B.LOG,plank:B.PLANK,leaves:B.LEAVES,sapling:B.SAPLING};tag('plank','plank');tag('log','log');tag('leaves','leaves');tag('sapling','sapling');continue}
 const top=tl(PT.logT(bark==='birch'?'#e8e4d8':bark,pc)),side=tl(bark==='birch'?PT.birchS():PT.logS(bark));
 const log=defB(w+'_log',wn+' 원목',{t:top,s:side,b:top,h:1.2,tool:'axe',drop:w+'_log',tag:'log'});
 const pl=cube(w+'_plank',wn+' 판자',PT.plank(pc),{h:1,tool:'axe',tag:'plank'});
 const lv=cube(w+'_leaves',wn+' 잎',PT.leaves(lc),{h:.3,tool:'shears',tr:1,tag:'leaves'});
 const sp=defB(w+'_sapling',wn+' 묘목',{all:tl(PT.cross('#6b4423',shade(lc,1.1))),h:.05,cross:1,tag:'sapling'});
 WOOD[w]={log,plank:pl,leaves:lv,sapling:sp,lc};}
// ---------- 돌 · 모래 · 흙 종류 ----------
cube('cobble','조약돌',PT.cobble('#8d93a0'),{h:2,tool:'pick',need:1});
cube('mossy_cobble','이끼 낀 조약돌',(px,py,P)=>P.r()<.3?P.pick(['#4a8a3a','#5a9a44']):PT.cobble('#8d93a0')(px,py,P),{h:2,tool:'pick',need:1});
cube('stone_bricks','석재 벽돌',PT.sbrick('#8d93a0','#5f6470'),{h:1.5,tool:'pick',need:1});
cube('mossy_stone_bricks','이끼 낀 석재 벽돌',(px,py,P)=>P.r()<.25?'#4a8a3a':PT.sbrick('#8d93a0','#5f6470')(px,py,P),{h:1.5,tool:'pick',need:1});
cube('cracked_stone_bricks','금 간 석재 벽돌',(px,py,P)=>(px===py+2&&px<12)||(px===10-py&&py<9)?'#4a4f5a':PT.sbrick('#8d93a0','#5f6470')(px,py,P),{h:1.5,tool:'pick',need:1});
cube('chiseled_stone_bricks','조각된 석재 벽돌',PT.chis('#8d93a0'),{h:1.5,tool:'pick',need:1});
for(const [k,n,c] of [['granite','화강암','#9a6a55'],['diorite','섬록암','#c8c8cc'],['andesite','안산암','#888a8c']]){cube(k,n,PT.noise(c,[.82,.92,1,1.1,1.2]),{h:1.5,tool:'pick',need:1});cube('polished_'+k,'윤나는 '+n,PT.block(c),{h:1.5,tool:'pick',need:1})}
cube('bricks','벽돌',PT.brick('#a0503a','#c9b8a8'),{h:2,tool:'pick',need:1});
cube('clay','점토',PT.noise('#a0a6b4'),{h:.6,tool:'shovel',drop:'clay_ball',x:{dn:4}});
cube('red_sand','붉은 모래',PT.noise('#c8682a'),{h:.5,tool:'shovel',fall:1});
cube('red_sandstone','붉은 사암',(px,py,P)=>py<3?'#d27a3a':py%5===0?'#a8552a':shade('#c8682a',P.pick([.95,1.05])),{h:.8,tool:'pick',need:1});
cube('chiseled_sandstone','조각된 사암',PT.chis('#e0c880'),{h:.8,tool:'pick',need:1});cube('smooth_sandstone','깎은 사암',PT.flat('#e8d08a'),{h:.8,tool:'pick',need:1});
cube('coarse_dirt','거친 흙',PT.noise('#7d4f2c',[.7,.85,1,1.1]),{h:.5,tool:'shovel'});
defB('podzol','회백토',{t:tl(PT.noise('#6a4a24')),s:tl((px,py,P)=>py<3?'#6a4a24':P.pick(['#8a5a34','#7d4f2c'])),b:2,h:.5,tool:'shovel',drop:'dirt'});
defB('mycelium','균사체',{t:tl(PT.noise('#8a7a8a')),s:tl((px,py,P)=>py<3?'#8a7a8a':P.pick(['#8a5a34','#7d4f2c'])),b:2,h:.6,tool:'shovel',drop:'dirt'});
cube('snow_block','눈 블록',PT.noise('#f4f8ff',[.96,1,1.02]),{h:.3,tool:'shovel',drop:'snowball',x:{dn:4}});
cube('packed_ice','단단한 얼음',PT.noise('#a8c8ff',[.95,1,1.05]),{h:.8,tool:'pick',drop:null});
cube('bedrock','기반암',PT.noise('#4a4a4a',[.5,.8,1,1.3]),{h:9999});
cube('sponge','스펀지',(px,py,P)=>(px%4===1&&py%4===1)?'#a8a030':P.pick(['#d8d050','#e0d860','#c8c040']),{h:.6});
// 광석과 광물 블록
cube('emerald_ore','에메랄드 광석',PT.ore(['#2ad86a','#17b858']),{h:3,tool:'pick',need:3,drop:'emerald'});
cube('redstone_ore','붉은 광석',PT.ore(['#ff2a2a','#c81010']),{h:3,tool:'pick',need:3,drop:'redstone'});
cube('emerald_block','에메랄드 블록',PT.block('#2ad86a'),{h:5,tool:'pick',need:3});
cube('redstone_block','붉은 가루 블록',PT.block('#c81010'),{h:5,tool:'pick',need:1,light:1});
cube('lapis_block','청금석 블록',PT.block('#2a5ad8'),{h:3,tool:'pick',need:2});
cube('quartz_block','석영 블록',PT.block('#ece6df'),{h:.8,tool:'pick',need:1});cube('chiseled_quartz','조각된 석영 블록',PT.chis('#ece6df'),{h:.8,tool:'pick',need:1});
defB('quartz_pillar','석영 기둥',{t:tl(PT.block('#ece6df')),s:tl(PT.pillar('#ece6df')),h:.8,tool:'pick',need:1});
cube('slime_block','슬라임 블록',(px,py)=>(px===0||py===0||px===15||py===15)?'#5fc84a':(px>3&&px<12&&py>3&&py<12)?'#6ad850':'#7de060',{h:.05});
cube('glowstone','발광석',(px,py,P)=>P.pick(['#ffd86a','#f0c050','#ffe8a0','#c89a3a']),{h:.3,light:1,drop:'glowstone_dust',x:{dn:3}});
// 지옥(네더)
cube('netherrack','지옥암',PT.noise('#7a2a2a',[.75,.9,1,1.1]),{h:.4,tool:'pick',need:1});
cube('nether_bricks','지옥 벽돌',PT.brick('#3a1a1e','#1e0c10'),{h:2,tool:'pick',need:1});
cube('red_nether_bricks','붉은 지옥 벽돌',PT.brick('#5a0c0c','#2e0406'),{h:2,tool:'pick',need:1});
cube('soul_sand','영혼 모래',(px,py,P)=>((px-4)**2+(py-5)**2<3||(px-11)**2+(py-6)**2<3)?'#3a2a20':P.pick(['#5a4434','#4e3a2c','#665040']),{h:.5,tool:'shovel'});
cube('nether_quartz_ore','지옥 석영 광석',PT.oreOn('#7a2a2a',['#f4ece4','#e0d4c8']),{h:3,tool:'pick',need:1,drop:'quartz'});
cube('magma','마그마 블록',(px,py,P)=>(px+py*3)%7<2?P.pick(['#ff8a1a','#ffb030']):P.pick(['#5a1a0a','#6a200c','#4a1408']),{h:.5,tool:'pick',need:1,light:1});
cube('nether_wart_block','지옥 사마귀 블록',PT.noise('#8a1010'),{h:1,tool:'hoe'});
// 끝(엔드)
cube('end_stone','끝 돌',PT.noise('#e8eab0',[.9,.96,1,1.04]),{h:3,tool:'pick',need:1});
cube('end_bricks','끝 돌 벽돌',PT.brick('#e8eab0','#c0c080'),{h:3,tool:'pick',need:1});
cube('purpur','보라 벽돌',PT.sbrick('#a87aa8','#8a5a8a'),{h:1.5,tool:'pick',need:1});
defB('purpur_pillar','보라 기둥',{t:tl(PT.block('#a87aa8')),s:tl(PT.pillar('#a87aa8')),h:1.5,tool:'pick',need:1});
// 바다
cube('prismarine','바다돌',(px,py,P)=>P.pick(['#5aa89a','#6ab8a8','#4a9888','#62a0a0']),{h:1.5,tool:'pick',need:1});
cube('prismarine_bricks','바다돌 벽돌',PT.sbrick('#62b8a8','#3a8878'),{h:1.5,tool:'pick',need:1});
cube('dark_prismarine','짙은 바다돌',PT.sbrick('#2a5a4a','#183a30'),{h:1.5,tool:'pick',need:1});
cube('sea_lantern','바다 랜턴',(px,py)=>(px%5===0||py%5===0)?'#c8e8e0':'#f0fffa',{h:.3,light:1,drop:'prismarine_crystals',x:{dn:2}});
// 색깔 블록 16색
for(const [c,cn,hex] of DYES){
 if(c!=='white')cube(c+'_wool',cn+' 양털',PT.wool(hex),{h:.8,tool:'shears',tag:'wool'});
 cube(c+'_glass',cn+' 색유리',PT.glass(hex),{h:.3,tr:1,drop:null});
 cube(c+'_terracotta',cn+' 테라코타',PT.terra(shade(hex,.75)),{h:1.25,tool:'pick',need:1});
 cube(c+'_concrete',cn+' 콘크리트',PT.flat(hex),{h:1.8,tool:'pick',need:1});
 cube(c+'_powder',cn+' 콘크리트 가루',PT.powder(hex),{h:.5,tool:'shovel',fall:1});}
tag('wool','wool');ITEM.wool.n='하얀 양털';
cube('terracotta','테라코타',PT.terra('#985e43'),{h:1.25,tool:'pick',need:1});
// 그 밖의 블록
defB('tnt','TNT',{t:tl(PT.tnt(1)),s:tl(PT.tnt(0)),b:tl(PT.tnt(1)),h:.05});
defB('cactus','선인장',{t:tl((px,py)=>(px===0||px===15||py===0||py===15)?null:(px===1||py===1||px===14||py===14)?'#2e6a24':'#4aa845'),s:tl(PT.cactusS()),b:tl(PT.flat('#4aa845')),h:.4,x:{shape:'cactus'}});
defB('cobweb','거미줄',{all:tl(PT.web()),h:4,cross:1,tool:'sword',drop:'string'});
defB('red_mushroom','빨간 버섯',{all:tl(PT.shroom('#d23a3a','#ffffff')),h:.05,cross:1});
defB('brown_mushroom','갈색 버섯',{all:tl(PT.shroom('#a0704a')),h:.05,cross:1});
defB('tall_grass','풀',{all:tl(PT.grassX('#5aa845')),h:.05,cross:1,drop:null});
defB('fern','고사리',{all:tl(PT.grassX('#3f8a3a')),h:.05,cross:1,drop:null});
defB('dead_bush','죽은 덤불',{all:tl(PT.grassX('#8a6a3a')),h:.05,cross:1,drop:'stick'});
const FLOWERS=[['dandelion','민들레','#f8d527','yellow'],['poppy','양귀비','#d8282a','red'],['blue_orchid','파란 난초','#3aafd9','light_blue'],['allium','알리움','#bd44b3','magenta'],['azure_bluet','선애기별꽃','#e8ecf0','light_gray'],
 ['red_tulip','빨간 튤립','#e83a2a','red'],['orange_tulip','주황 튤립','#f07613','orange'],['white_tulip','하얀 튤립','#f4f4f4','light_gray'],['pink_tulip','분홍 튤립','#ed8dac','pink'],['oxeye_daisy','데이지','#f4f4f4','light_gray']];
for(const [k,n,c] of FLOWERS)defB(k,n,{all:tl(PT.cross('#3f8a3a',c)),h:.05,cross:1,tag:'flower'});
// 농작물: 단계마다 블록 하나
const CROPS={};function defCrop(name,seed,col,ripe,soil){const ids=[];for(let st=0;st<4;st++){const id=NB++;ids.push(id);BD[id]={t:0,s:tl((px,py)=>{const h=3+st*4;if(15-py>h||px%3!==1)return null;return st===3&&15-py>h-3?ripe:(15-py>h-2?shade(col,1.2):col)}),b:0,h:.05,d:null,crop:name,st};BD[id].t=BD[id].b=BD[id].s;CROSS.add(id)}CROPS[name]={ids,seed,soil:soil||25};B[name.toUpperCase()+'0']=ids[0];return ids}
defCrop('carrot','carrot','#4aa845','#ff8a1a');defCrop('potato','potato','#4aa845','#d8b86a');defCrop('beet','beet_seeds','#4aa845','#a81a3a');
CROPS.wheat={ids:[26,27,28,29],seed:'seeds',soil:25};[26,27,28,29].forEach((id,i)=>{BD[id].crop='wheat';BD[id].st=i});
defCrop('wart','nether_wart','#8a1010','#c82020');CROPS.wart.soil=B.SOUL_SAND;
defCrop('pstem','pumpkin_seeds','#7aa83a','#c8a83a');defCrop('mstem','melon_seeds','#7aa83a','#c8a83a');
// ---------- 모양 블록 ----------
const MAT=k=>BD[ITEM[k].b];
const SLABS=[],STAIRS=[];
for(const [k,n,full] of [['oak','참나무','plank'],['spruce','가문비나무','spruce_plank'],['birch','자작나무','birch_plank'],['jungle','정글 나무','jungle_plank'],['acacia','아카시아 나무','acacia_plank'],['dark_oak','짙은 참나무','dark_oak_plank'],
 ['stone','돌','stone'],['cobble','조약돌','cobble'],['sandstone','사암','sandstone'],['brick','벽돌','bricks'],['stone_brick','석재 벽돌','stone_bricks'],['nether_brick','지옥 벽돌','nether_bricks'],['quartz','석영','quartz_block'],['red_sandstone','붉은 사암','red_sandstone'],['purpur','보라','purpur']]){
 const mt=MAT(full),wood=['oak','spruce','birch','jungle','acacia','dark_oak'].includes(k),o={tool:wood?'axe':'pick',need:wood?0:1};
 const sb=defShape(k+'_slab',n+' 반 블록','slab',mt,{...o,x:{full:ITEM[full].b}});SLABS.push([k+'_slab',full,sb]);if(wood)tag('wslab',k+'_slab');
 if(k!=='stone'){defShape(k+'_stairs',n+' 계단','stairs',mt,o);STAIRS.push([k+'_stairs',full])}}
const FENCES=[];
for(const [w,wn] of WOODS){const pk=w==='oak'?'plank':w+'_plank',mt=MAT(pk);
 defShape(w+'_fence',wn+' 울타리','fence',mt,{tool:'axe'});defShape(w+'_gate',wn+' 울타리 문','gate',mt,{tool:'axe'});
 const dt=tl(PT.door(w==='oak'?'#c08a50':WOODS.find(q=>q[0]===w)[2],w==='oak'||w==='spruce'));defShape(w+'_door',wn+' 문','door',{t:dt,s:dt,b:dt,h:1.5},{tool:'axe',it:{kind:'door'}});
 FENCES.push(w)}
defShape('nether_fence','지옥 벽돌 울타리','fence',MAT('nether_bricks'),{tool:'pick',need:1});
{const dt=tl(PT.door('#d0d2da',1));defShape('iron_door','철문','door',{t:dt,s:dt,b:dt,h:5},{tool:'pick',need:1,it:{kind:'door'}})}
{const tt=tl(PT.trap('#c08a50'));defShape('trapdoor','나무 다락문','trapdoor',{t:tt,s:tt,b:tt,h:1.5},{tool:'axe'})}
{const tt=tl(PT.trap('#d0d2da'));defShape('iron_trapdoor','철 다락문','trapdoor',{t:tt,s:tt,b:tt,h:5},{tool:'pick',need:1})}
defShape('cobble_wall','조약돌 담장','wall',MAT('cobble'),{tool:'pick',need:1});defShape('mossy_wall','이끼 낀 조약돌 담장','wall',MAT('mossy_cobble'),{tool:'pick',need:1});
{const lt=tl(PT.ladder('#a0703c'));defShape('ladder','사다리','ladder',{t:lt,s:lt,b:lt,h:.4},{tool:'axe',pass:1})}
{const vt=tl((px,py,P)=>((px*5+py*3)%7<3)?P.pick(['#3f8a3a','#2e7d2a']):null);defShape('vine','덩굴','ladder',{t:vt,s:vt,b:vt,h:.2},{tool:'shears',pass:1})}
{const bt=tl(PT.bars());defShape('iron_bars','철창','pane',{t:bt,s:bt,b:bt,h:5},{tool:'pick',need:1})}
defShape('glass_pane','유리판','pane',MAT('glass'),{h:.3,x:{tr:1}});
for(const [c,cn] of DYES){defShape(c+'_pane',cn+' 색유리판','pane',MAT(c+'_glass'),{h:.3});defShape(c+'_carpet',cn+' 카펫','carpet',MAT(c==='white'?'wool':c+'_wool'),{h:.1,pass:1})}
defShape('stone_plate','돌 압력판','plate',MAT('stone'),{tool:'pick',pass:1});defShape('wood_plate','나무 압력판','plate',MAT('plank'),{tool:'axe',pass:1});
defShape('stone_button','돌 버튼','button',MAT('stone'),{pass:1});defShape('wood_button','나무 버튼','button',MAT('plank'),{pass:1});
{const lt=tl(PT.lever());defShape('lever','레버','lever',{t:lt,s:lt,b:lt,h:.5},{pass:1})}
defShape('flower_pot','화분','pot',{t:tl(PT.flat('#7a3a2a')),s:tl(PT.flat('#8a4a30')),b:tl(PT.flat('#6a3020')),h:.05},{});
// 물 · 용암 (높이 0~7, 0이 원천)
const FLUID=new Set(),WATER=[],LAVA=[];{const wt=tl(PT.water()),lt=tl(PT.lava());for(let i=0;i<8;i++){const w=NB++,l=NB++;WATER.push(w);LAVA.push(l);BD[w]={t:wt,s:wt,b:wt,h:9999,d:null,fluid:'w',lv:i,pass:1,tr:1};BD[l]={t:lt,s:lt,b:lt,h:9999,d:null,fluid:'l',lv:i,pass:1};FLUID.add(w);FLUID.add(l);BRIGHT.add(l)}B.WATER=WATER[0];B.LAVA=LAVA[0]}
// 기존 블록 표시
for(const b of [5,15])BD[b].tr=1;BD[5].leaf=1;for(const w of Object.values(WOOD))BD[w.leaves].leaf=1;BD[B.BED].shape='bed';BD[B.FARM].shape='farm';
// ---------- 아이템 ----------
const IT=(k,n,c,o)=>{ITEM[k]={n,c,...(o||{})}};
IT('clay_ball','점토 덩이','#a0a6b4');IT('brick','벽돌 조각','#a0503a');IT('nether_brick','지옥 벽돌 조각','#3a1a1e');IT('glowstone_dust','발광석 가루','#ffd86a');IT('redstone','붉은 가루','#d81a1a');IT('quartz','지옥 석영','#f4ece4');
IT('emerald','에메랄드','#2ad86a');IT('gunpowder','화약','#5a5a5a');IT('snowball','눈덩이','#f4f8ff',{thr:'snow'});IT('ink_sac','먹물 주머니','#1a1a24');IT('cocoa','코코아 콩','#7a4a2a');
IT('iron_nugget','철 조각','#d8d8d8');IT('gold_nugget','금 조각','#ffd23f');IT('bowl','그릇','#8a5a2b');IT('spider_eye','거미 눈','#a81a3a',{food:2,poison:1});IT('rotten_flesh','썩은 살점','#8a6a4a',{food:4,hunger:1});
IT('slimeball','슬라임 볼','#7dff8a');delete ITEM.jelly;ITEM.jelly={n:'슬라임 볼',c:'#7dff8a',alias:'slimeball'};
IT('prismarine_shard','바다돌 조각','#5aa89a');IT('prismarine_crystals','바다 수정','#c8e8e0');IT('blaze_rod','불꽃 막대','#ffb030');IT('blaze_powder','불꽃 가루','#ffa020');IT('ender_pearl','순간이동 진주','#1a6a5a',{thr:'pearl'});
IT('ender_eye','순간이동의 눈','#3aa86a',{thr:'eye'});IT('ghast_tear','눈물 방울','#e8f4ff');IT('magma_cream','마그마 크림','#ff8a3a');IT('fermented_eye','발효된 거미 눈','#8a2a4a');IT('glistering_melon','반짝이는 수박','#ffd86a');
IT('nether_wart','지옥 사마귀','#a81a1a');IT('chorus_fruit','보라 열매','#a87aa8',{food:4,tele:1});IT('popped_chorus','구운 보라 열매','#c8a0c8');
IT('carrot','당근','#ff8a1a',{food:3});IT('potato','감자','#d8b86a',{food:1});IT('baked_potato','구운 감자','#c8902a',{food:5});IT('poison_potato','독 감자','#a8c84a',{food:2,poison:1});
IT('beetroot','비트','#a81a3a',{food:1});IT('beet_seeds','비트 씨앗','#d8c87a');IT('beet_soup','비트 수프','#a81a3a',{food:6,bowl:1});IT('mushroom_stew','버섯 스튜','#c8a07a',{food:6,bowl:1});IT('rabbit_stew','토끼 스튜','#a8703a',{food:10,bowl:1});
IT('golden_carrot','황금 당근','#ffd23f',{food:8});IT('pumpkin_seeds','호박 씨앗','#e8d8a0');IT('melon_seeds','수박 씨앗','#2a2a20');
IT('raw_fish','날생선','#8aa8c8',{food:2});IT('cooked_fish','구운 생선','#c8a87a',{food:5});IT('raw_salmon','날연어','#d86a5a',{food:2});IT('cooked_salmon','구운 연어','#c8703a',{food:6});IT('clownfish','흰동가리','#f07613',{food:1});IT('pufferfish','복어','#e8c83a',{food:1,poison:1});
IT('raw_rabbit','날토끼 고기','#e8a8a0',{food:3});IT('cooked_rabbit','구운 토끼 고기','#a8703a',{food:5});IT('rabbit_hide','토끼 가죽','#c8a87a');IT('raw_mutton','날양고기','#d8484a',{food:2});IT('cooked_mutton','구운 양고기','#8a4a2a',{food:6});
IT('glass_bottle','유리병','#d8f0ff');IT('water_bucket','물 양동이','#3478e0',{kind:'wbucket'});IT('lava_bucket','용암 양동이','#ff8a1a',{kind:'lbucket'});
IT('flint_steel','부싯돌과 부시','#8a8a8a',{kind:'fire',dur:64});IT('fishing_rod','낚싯대','#8a5a2b',{kind:'rod',dur:64});IT('compass','나침반','#c8c8d0',{hud:'compass'});IT('clock','시계','#ffd23f',{hud:'clock'});IT('map','지도','#e8dcb8',{hud:'map'});
IT('name_tag','이름표','#e8dcb8');IT('lead','끈','#c8a87a');IT('saddle','안장','#8a4a2a');IT('book_quill','책과 깃펜','#8a4a2a');IT('painting','그림','#c89a3a');IT('item_frame','아이템 액자','#a0703c');IT('armor_stand','갑옷 거치대','#c08a50');
IT('sign','표지판','#c08a50');IT('jukebox_disc','음반','#2a2a2a',{disc:1});IT('totem','(없음)','#000');delete ITEM.totem;
for(const [c,cn,hex] of DYES)IT('dye_'+c,cn+' 염료',hex,{dye:c});
// 금 도구
for(const [k,nm,kind] of [['pick_g','금 곡괭이','pick'],['axe_g','금 도끼','axe'],['shovel_g','금 삽','shovel'],['hoe_g','금 괭이','hoe'],['sword_g','금 칼','sword']])ITEM[k]={n:nm,c:'#ffd23f',kind,tier:1,dur:32,mat:'gold',...(kind==='sword'?{dmg:4}:{tool:kind==='hoe'?1:12})};
// 사슬 갑옷 (상자에서만 나와요)
ARM_P.forEach(([p,pn],i)=>{ITEM[p+'_chain']={n:'사슬 '+pn,c:'#9aa0ad',kind:'armor',part:i,def:[2,5,4,1][i],dur:15*[11,16,15,13][i]}});
// 새 블록 아이템 이름 보충
ITEM.stone.n='돌';ITEM.snow.n='눈';
// ---------- 태그 ----------
tag('stonetool','cobble');tag('stonetool','stone');tag('coaly','coal');tag('planks4','plank');
for(const w of ['spruce','birch','jungle','acacia','dark_oak'])tag('planks4',w+'_plank');
const tagHas=(want,k)=>k===want||(TAG[want]&&TAG[want].includes(k))||(ITEM[k]&&ITEM[k].alias===want);
// ---------- 조합법 ----------
const R=(o,n,pat,key,x)=>RCP.push({o,n,pat,key,...(x||{})});
const SL=(o,n,list,x)=>RCP.push({o,n,shapeless:list,...(x||{})});
// 기존 레시피에서 판자·조약돌은 종류 상관없이
for(const r of RCP)for(const [ch,k] of Object.entries(r.key||{})){if(k==='stone'&&/^(pick|axe|shovel|sword|hoe)2$|^furnace$/.test(r.o))r.key[ch]='stonetool';}
for(const [w] of WOODS){if(w==='oak')continue;R(w+'_plank',4,['L'],{L:w+'_log'})}
R('cobble_slab',6,['CCC'],{C:'cobble'});
for(const [sk,full] of SLABS){if(sk==='cobble_slab')continue;R(sk,6,['CCC'],{C:full})}
for(const [st,full] of STAIRS)R(st,4,['C..','CC.','CCC'],{C:full});
for(const w of FENCES){const pk=w==='oak'?'plank':w+'_plank';R(w+'_fence',3,['PSP','PSP'],{P:pk,S:'stick'});R(w+'_gate',1,['SPS','SPS'],{P:pk,S:'stick'});R(w+'_door',3,['PP','PP','PP'],{P:pk})}
R('nether_fence',6,['NBN','NBN'],{N:'nether_bricks',B:'nether_brick'});R('iron_door',3,['II','II','II'],{I:'iron'});R('trapdoor',2,['PPP','PPP'],{P:'planks4'});R('iron_trapdoor',1,['II','II'],{I:'iron'});
R('cobble_wall',6,['CCC','CCC'],{C:'cobble'});R('mossy_wall',6,['CCC','CCC'],{C:'mossy_cobble'});R('ladder',3,['S.S','SSS','S.S'],{S:'stick'});R('iron_bars',16,['III','III'],{I:'iron'});R('glass_pane',16,['GGG','GGG'],{G:'glass'});
R('stone_plate',1,['SS'],{S:'stone'});R('wood_plate',1,['PP'],{P:'planks4'});SL('stone_button',1,['stone']);SL('wood_button',1,['planks4']);R('lever',1,['S','C'],{S:'stick',C:'cobble'});R('flower_pot',1,['B.B','.B.'],{B:'brick'});
R('stone_bricks',4,['SS','SS'],{S:'stone'});SL('mossy_cobble',1,['cobble','vine']);SL('mossy_stone_bricks',1,['stone_bricks','vine']);R('chiseled_stone_bricks',1,['S','S'],{S:'stone_brick_slab'});
SL('diorite',2,['cobble','cobble','quartz','quartz']);SL('granite',1,['diorite','quartz']);SL('andesite',2,['diorite','cobble']);for(const k of ['granite','diorite','andesite'])R('polished_'+k,4,['SS','SS'],{S:k});
R('bricks',1,['BB','BB'],{B:'brick'});R('clay',1,['CC','CC'],{C:'clay_ball'});R('red_sandstone',1,['SS','SS'],{S:'red_sand'});R('chiseled_sandstone',1,['S','S'],{S:'sandstone_slab'});R('smooth_sandstone',4,['SS','SS'],{S:'sandstone'});
SL('coarse_dirt',4,['dirt','gravel','dirt','gravel']);R('snow_block',1,['SS','SS'],{S:'snowball'});R('packed_ice',1,['III','III','III'],{I:'ice'});
R('emerald_block',1,['III','III','III'],{I:'emerald'});SL('emerald',9,['emerald_block']);R('redstone_block',1,['III','III','III'],{I:'redstone'});SL('redstone',9,['redstone_block']);R('lapis_block',1,['III','III','III'],{I:'lapis'});SL('lapis',9,['lapis_block']);
R('quartz_block',1,['QQ','QQ'],{Q:'quartz'});R('chiseled_quartz',1,['S','S'],{S:'quartz_slab'});R('quartz_pillar',2,['Q','Q'],{Q:'quartz_block'});R('slime_block',1,['SSS','SSS','SSS'],{S:'slimeball'});SL('slimeball',9,['slime_block']);
R('glowstone',1,['GG','GG'],{G:'glowstone_dust'});R('nether_bricks',1,['NN','NN'],{N:'nether_brick'});R('red_nether_bricks',1,['NW','WN'],{N:'nether_brick',W:'nether_wart'});R('magma',1,['MM','MM'],{M:'magma_cream'});R('nether_wart_block',1,['WWW','WWW','WWW'],{W:'nether_wart'});
R('end_bricks',4,['EE','EE'],{E:'end_stone'});R('purpur',4,['PP','PP'],{P:'popped_chorus'});R('purpur_pillar',1,['S','S'],{S:'purpur_slab'});
R('prismarine',1,['SS','SS'],{S:'prismarine_shard'});R('prismarine_bricks',1,['SSS','SSS','SSS'],{S:'prismarine_shard'});R('dark_prismarine',1,['SSS','SIS','SSS'],{S:'prismarine_shard',I:'ink_sac'});R('sea_lantern',1,['SCS','CCC','SCS'],{S:'prismarine_shard',C:'prismarine_crystals'});
R('tnt',1,['GSG','SGS','GSG'],{G:'gunpowder',S:'sand'});R('iron_block',1,['NNN','NNN','NNN'],{N:'iron_nugget'},{alt:1});R('iron',1,['NNN','NNN','NNN'],{N:'iron_nugget'});SL('iron_nugget',9,['iron']);R('gold',1,['NNN','NNN','NNN'],{N:'gold_nugget'});SL('gold_nugget',9,['gold']);
RCP.splice(RCP.findIndex(r=>r.o==='iron_block'&&r.alt),1);
// 색깔
const dyeSrc={white:['bone_meal'],red:['poppy'],yellow:['dandelion'],light_blue:['blue_orchid'],magenta:['allium'],light_gray:['azure_bluet'],orange:['orange_tulip'],pink:['pink_tulip'],black:['ink_sac'],brown:['cocoa'],blue:['lapis']};
for(const [c,srcs] of Object.entries(dyeSrc))for(const s of srcs)SL('dye_'+c,c==='red'||c==='yellow'?2:1,[s]);SL('dye_red',1,['red_tulip']);SL('dye_light_gray',1,['white_tulip']);SL('dye_light_gray',1,['oxeye_daisy']);
const mix=(o,n,a)=>SL('dye_'+o,n,a.map(x=>'dye_'+x));mix('orange',2,['red','yellow']);mix('magenta',2,['purple','pink']);mix('light_blue',2,['blue','white']);mix('lime',2,['green','white']);mix('pink',2,['red','white']);mix('gray',2,['black','white']);mix('light_gray',2,['gray','white']);mix('cyan',2,['blue','green']);mix('purple',2,['red','blue']);
for(const [c] of DYES){if(c!=='white')SL(c+'_wool',1,['dye_'+c,'wool']);R(c+'_glass',8,['GGG','GDG','GGG'],{G:'glass',D:'dye_'+c});R(c+'_terracotta',8,['TTT','TDT','TTT'],{T:'terracotta',D:'dye_'+c});
 SL(c+'_powder',8,['dye_'+c,'sand','sand','sand','sand','gravel','gravel','gravel','gravel']);R(c+'_pane',16,['GGG','GGG'],{G:c+'_glass'});R(c+'_carpet',3,['WW'],{W:c==='white'?'wool':c+'_wool'})}
// 음식 · 도구 · 기타
SL('mushroom_stew',1,['red_mushroom','brown_mushroom','bowl']);SL('beet_soup',1,['beetroot','beetroot','beetroot','beetroot','beetroot','beetroot','bowl']);R('bowl',4,['P.P','.P.'],{P:'planks4'});
R('golden_carrot',1,['NNN','NCN','NNN'],{N:'gold_nugget',C:'carrot'});R('glistering_melon',1,['NNN','NMN','NNN'],{N:'gold_nugget',M:'melon_slice'});SL('pumpkin_seeds',4,['pumpkin']);SL('melon_seeds',1,['melon_slice']);R('melon',1,['MMM','MMM','MMM'],{M:'melon_slice'});
SL('blaze_powder',2,['blaze_rod']);SL('ender_eye',1,['ender_pearl','blaze_powder']);SL('magma_cream',1,['slimeball','blaze_powder']);SL('fermented_eye',1,['spider_eye','brown_mushroom','sugar']);R('glass_bottle',3,['G.G','.G.'],{G:'glass'});
SL('flint_steel',1,['iron','flint']);R('fishing_rod',1,['..S','.ST','S.T'],{S:'stick',T:'string'});R('compass',1,['.I.','IRI','.I.'],{I:'iron',R:'redstone'});R('clock',1,['.G.','GRG','.G.'],{G:'gold',R:'redstone'});R('map',1,['PPP','PCP','PPP'],{P:'paper',C:'compass'});
R('lead',2,['SS.','SB.','..S'],{S:'string',B:'slimeball'});SL('book_quill',1,['book','ink_sac','feather']);R('painting',1,['SSS','SWS','SSS'],{S:'stick',W:'wool'});R('item_frame',1,['SSS','SLS','SSS'],{S:'stick',L:'leather'});R('armor_stand',1,['SSS','.S.','SBS'],{S:'stick',B:'stone_slab'});
R('sign',3,['PPP','PPP','.S.'],{P:'planks4',S:'stick'});R('leather',1,['HH','HH'],{H:'rabbit_hide'});R('rabbit_stew',1,['.R.','CPM','.B.'],{R:'cooked_rabbit',C:'carrot',P:'baked_potato',M:'brown_mushroom',B:'bowl'});
for(const [k,,kind] of [['pick_g','','pick'],['axe_g','','axe'],['shovel_g','','shovel'],['hoe_g','','hoe'],['sword_g','','sword']]){const P={pick:['MMM','.S.','.S.'],axe:['MM','MS','.S'],shovel:['M','S','S'],hoe:['MM','.S','.S'],sword:['M','M','S']}[kind];R(k,1,P,{M:'gold',S:'stick'})}
// 굽기
Object.assign(SMELT,{cobble:'stone',clay_ball:'brick',clay:'terracotta',netherrack:'nether_brick',potato:'baked_potato',raw_fish:'cooked_fish',raw_salmon:'cooked_salmon',raw_rabbit:'cooked_rabbit',raw_mutton:'cooked_mutton',cactus:'dye_green',chorus_fruit:'popped_chorus',
 stone_bricks:'cracked_stone_bricks',wet_sponge:'sponge',red_sand:'glass',iron_ore:'iron',gold_ore:'gold',dia_ore:'crystal',coal_ore:'coal',emerald_ore:'emerald',redstone_ore:'redstone',lapis_ore:'lapis',nether_quartz_ore:'quartz',
 pick_g:'gold_nugget',axe_g:'gold_nugget',shovel_g:'gold_nugget',sword_g:'gold_nugget',hoe_g:'gold_nugget',pick3:'iron_nugget',axe3:'iron_nugget',shovel3:'iron_nugget',sword3:'iron_nugget',hoe3:'iron_nugget'});
for(const [w] of WOODS)if(w!=='oak')SMELT[w+'_log']='coal';
Object.assign(FUEL,{lava_bucket:100,blaze_rod:12,stick:.5,sapling:.5,bowl:.5,wool:.5,carpet:.3});for(const t of ['plank','log','wslab'])for(const k of TAG[t]||[])FUEL[k]=FUEL[k]||(t==='wslab'?.75:1.5);for(const k of Object.keys(ITEM))if(/_fence$|_gate$|_door$|_stairs$/.test(k)&&!/iron|nether|cobble|stone|brick|quartz|sandstone|purpur/.test(k))FUEL[k]=1.5;
// 판자는 나무 종류 상관없이 (마크와 같아요)
for(const r of RCP)if(r.o!=='plank')for(const [ch,k] of Object.entries(r.key||{}))if(k==='plank')r.key[ch]='planks4';
// 레시피 크기 다시 계산 (모양 없는 것은 칸 수로)
function prepR(r){if(r.shapeless){const L=r.shapeless,key={},pat=[],W=L.length<=4?2:3;const chars='ABCDEFGHI';let row='';L.forEach((k,i)=>{const ch=chars[i];key[ch]=k;row+=ch;if(row.length===W){pat.push(row);row=''}});if(row)pat.push(row);r.pat=pat;r.key=key}
 r.h=r.pat.length;r.w=Math.max(...r.pat.map(x=>x.length));r.size=r.shapeless?(r.shapeless.length<=4?2:3):(Math.max(r.h,r.w)<=2?2:3)}
for(const r of RCP)prepR(r);
