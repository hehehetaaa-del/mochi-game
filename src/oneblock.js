
// =====================================================================
//  광장 남쪽 · 모찌 원블록 — 하늘에 블록 하나! 캐면 계속 새 블록이 나와요.
//  블록을 모아 섬을 넓히고, 며칠 버텼는지가 순위가 돼요. 월드는 저장되고 친구를 초대할 수 있어요.
// =====================================================================
const OneBlock=(()=>{
// 원래 세상(o)은 아이스 섬까지 넓어요 · 지옥 · 끝 · 보스방은 64칸
const OWX=704,OWZ=704,CS=16,CX=200,CY=32,CZ=200,OWY=128;/* 원블록을 월드 가운데쪽으로: 한쪽엔 마을, 반대쪽엔 아이스 섬 */let WX=OWX,WY=OWY,WZ=OWZ;const DSZ=d=>d==='o'?[OWX,OWY,OWZ]:[64,64,64];function setDimSize(d){const z=DSZ(d);WX=z[0];WY=z[1];WZ=z[2]}
// ---------------- 블록 ----------------
// t/s/b: 위/옆/아래 그림 번호, h: 맨손으로 캐는 시간(초), d: 나오는 물건
const B={AIR:0,GRASS:1,DIRT:2,STONE:3,LOG:4,LEAVES:5,PLANK:6,SAND:7,COAL:8,IRON:9,GOLD:10,CRYSTAL:11,OBSIDIAN:12,ICE:13,BRICK:14,GLASS:15,LAMP:16,LUCKY:17,RAINBOW:18,CHEST:19,MELON:20,SNOW:21,TABLE:22,FURNACE:23,SAPLING:24,FARM:25,WHEAT0:26,WHEAT1:27,WHEAT2:28,WHEAT3:29,STORE:30,BED:31,WOOL:32,ENCHANT:33,TORCH:34,CANE:35,GRAVEL:36,PUMPKIN:37,JACKO:38,HAY:39,SHELF:40,SANDSTONE:41,IRONB:42,GOLDB:43,DIAB:44,COALB:45,ANVIL:46,LAPIS:47};
const BD={1:{t:0,s:1,b:2,h:.6,d:'dirt'},2:{t:2,s:2,b:2,h:.5,d:'dirt'},3:{t:3,s:3,b:3,h:1.6,d:'stone'},4:{t:5,s:4,b:5,h:1.2,d:'log'},5:{t:6,s:6,b:6,h:.3,d:'leaves'},6:{t:7,s:7,b:7,h:1,d:'plank'},
 7:{t:8,s:8,b:8,h:.5,d:'sand'},8:{t:9,s:9,b:9,h:2,d:'coal'},9:{t:10,s:10,b:10,h:2.4,d:'raw_iron'},10:{t:11,s:11,b:11,h:2.8,d:'raw_gold'},11:{t:12,s:12,b:12,h:3.4,d:'crystal'},12:{t:13,s:13,b:13,h:6,d:'obsidian'},
 13:{t:14,s:14,b:14,h:.8,d:'ice'},14:{t:15,s:15,b:15,h:1.6,d:'brick'},15:{t:16,s:16,b:16,h:.4,d:'glass'},16:{t:17,s:17,b:17,h:.5,d:'lamp'},17:{t:18,s:18,b:18,h:.4,d:null},18:{t:19,s:19,b:19,h:.5,d:'rainbow'},
 19:{t:21,s:20,b:21,h:.8,d:null},20:{t:23,s:22,b:23,h:.8,d:'melon'},21:{t:24,s:24,b:2,h:.5,d:'snow'},22:{t:25,s:26,b:7,h:1.4,d:'table'},23:{t:28,s:27,b:28,h:3.5,d:'furnace'},24:{t:48,s:48,b:48,h:.05,d:'sapling'},25:{t:49,s:2,b:2,h:.5,d:'dirt'},26:{t:50,s:50,b:50,h:.05,d:'seeds'},27:{t:51,s:51,b:51,h:.05,d:'seeds'},28:{t:52,s:52,b:52,h:.05,d:'seeds'},29:{t:53,s:53,b:53,h:.05,d:'wheat'},
 30:{t:55,s:54,b:55,h:1.2,d:'store'},33:{t:59,s:60,b:12,h:5,d:'enchant'},34:{t:61,s:61,b:61,h:.05,d:'torch'},35:{t:62,s:62,b:62,h:.05,d:'sugar_cane'},36:{t:63,s:63,b:63,h:.6,d:'gravel'},
 37:{t:65,s:64,b:65,h:1,d:'pumpkin'},38:{t:65,s:66,b:65,h:1,d:'jacko'},39:{t:68,s:67,b:68,h:.5,d:'hay'},40:{t:7,s:69,b:7,h:1.5,d:'book'},41:{t:70,s:70,b:70,h:.8,d:'sandstone'},
 42:{t:71,s:71,b:71,h:5,d:'iron_block'},43:{t:72,s:72,b:72,h:3,d:'gold_block'},44:{t:73,s:73,b:73,h:5,d:'dia_block'},45:{t:74,s:74,b:74,h:5,d:'coal_block'},46:{t:75,s:76,b:76,h:5,d:'anvil'},47:{t:77,s:77,b:77,h:3,d:'lapis'},31:{t:56,s:57,b:7,h:.4,d:'bed'},32:{t:58,s:58,b:58,h:.8,d:'wool'}};
// 십자 모양으로 그리는 풀 같은 블록 (밟고 지나갈 수 있어요)
const CROSS=new Set([24,26,27,28,29,34,35]),FALLB=new Set([7,36]),BRIGHT=new Set([16,17,18,34,38]);
const ITEM={dirt:{n:'흙',b:2},stone:{n:'돌',b:3},log:{n:'나무',b:4},leaves:{n:'나뭇잎',b:5},plank:{n:'판자',b:6},sand:{n:'모래',b:7},coal:{n:'석탄',c:'#2a2a33'},iron:{n:'철',c:'#e8d6bd'},gold:{n:'금',c:'#ffd23f'},
 crystal:{n:'다이아몬드',c:'#6ff3ff'},obsidian:{n:'흑요석',b:12},ice:{n:'얼음',b:13},brick:{n:'구운 벽돌',b:14},glass:{n:'유리',b:15},lamp:{n:'등불',b:16},rainbow:{n:'무지개 블록',b:18},melon:{n:'수박',b:20},snow:{n:'눈',b:21},
 stick:{n:'막대',c:'#a0703c'},
 boots:{n:'점프 신발',c:'#ff7ab0',kind:'armor',part:3,def:1,myst:1,mat:'leather'},wind_cape:{n:'바람 망토',c:'#6fd8c8',kind:'armor',part:1,def:3,myst:1,mat:'feather'},cloud_boots:{n:'구름 신발',c:'#bfe6ff',kind:'armor',part:3,def:1,myst:1,mat:'feather'},magnet_stone:{n:'자석 돌',c:'#8a8f9a',kind:'magnet',myst:1},wings:{n:'깃털 날개',c:'#ffffff',pass:1},lucky:{n:'럭키 블록',b:17},table:{n:'제작대',b:22},furnace:{n:'화로',b:23},raw_iron:{n:'철 원석',c:'#c9a882'},raw_gold:{n:'금 원석',c:'#e0b84a'},
 sapling:{n:'묘목',b:24},seeds:{n:'씨앗',c:'#9acd4a'},wheat:{n:'밀',c:'#e8c35a'},bread:{n:'빵',c:'#c98a3a',food:5},apple:{n:'사과',c:'#ff4a4a',food:4},melon_slice:{n:'수박 조각',c:'#ff6a7a',food:2},
 raw_meat:{n:'날고기',c:'#ff8a9a',food:3},cooked_meat:{n:'구운 고기',c:'#a0522d',food:8},jelly:{n:'젤리',c:'#7dff8a',food:1},
 store:{n:'보관 상자',b:30},enchant:{n:'마법 책상',b:33},torch:{n:'횃불',b:34},sugar_cane:{n:'사탕수수',b:35},gravel:{n:'자갈',b:36},pumpkin:{n:'호박',b:37},jacko:{n:'잭오랜턴',b:38},hay:{n:'건초 더미',b:39},
 bookshelf:{n:'책장',b:40},sandstone:{n:'사암',b:41},iron_block:{n:'철 블록',b:42},gold_block:{n:'금 블록',b:43},dia_block:{n:'다이아몬드 블록',b:44},coal_block:{n:'석탄 블록',b:45},anvil:{n:'모루',b:46},lapis_ore:{n:'청금석 광석',b:47},
 lapis:{n:'청금석',c:'#2a5ad8'},book:{n:'책',c:'#8a4a2a'},paper:{n:'종이',c:'#f4f4ee'},sugar:{n:'설탕',c:'#ffffff'},leather:{n:'가죽',c:'#a0643a'},feather:{n:'깃털',c:'#f4f4f8'},string:{n:'실',c:'#e6e6ee'},bone:{n:'뼈',c:'#ecebd8'},bone_meal:{n:'뼛가루',c:'#f4f4ee'},
 flint:{n:'부싯돌',c:'#3a3a44'},egg:{n:'달걀',c:'#f2e2c4'},bucket:{n:'양동이',c:'#c9ccd6'},milk:{n:'우유 양동이',c:'#ffffff',kind:'milk'},arrow:{n:'화살',c:'#c9ccd6'},
 bow:{n:'활',c:'#8a5a2b',kind:'bow',dur:384},shield:{n:'방패',c:'#a0703c',kind:'shield',dur:336},ebook:{n:'마법이 걸린 책',c:'#c77dff',kind:'ebook'},
 raw_chicken:{n:'생닭',c:'#ffd0c0',food:2},cooked_chicken:{n:'구운 닭',c:'#c98a3a',food:6},raw_beef:{n:'생소고기',c:'#d8484a',food:3},steak:{n:'스테이크',c:'#7a3a1a',food:8},
 cake:{n:'케이크',c:'#fff4e2',food:14},pumpkin_pie:{n:'호박 파이',c:'#e08a3a',food:8},golden_apple:{n:'황금 사과',c:'#ffd23f',food:4,heal:4},cookie:{n:'쿠키',c:'#b87a3a',food:2},bed:{n:'침대',b:31},wool:{n:'양털',b:32},grass:{n:'잔디 블록',b:1},coal_ore:{n:'석탄 광석',b:8},iron_ore:{n:'철 광석',b:9},gold_ore:{n:'금 광석',b:10},dia_ore:{n:'다이아몬드 광석',b:11}};
// 갑옷: 머리·몸·다리·발 (막아 주는 정도 = def)
const ARM_P=[['helm','투구',[5,3,4,4]],['chest','갑옷',[8,6,8,8]],['legs','바지',[7,5,6,7]],['feet','신발',[4,2,3,4]]],ARM_M=[['iron','철','#e8d6bd',[2,6,5,2],15],['gold','금','#ffd23f',[2,5,3,1],7],['crystal','다이아몬드','#6ff3ff',[3,8,6,3],33],['leather','가죽','#a0643a',[1,3,2,1],5]];
ARM_M.forEach(([m,mn,col,def,dm])=>ARM_P.forEach(([p,pn,need],i)=>{ITEM[p+'_'+m]={n:mn+' '+pn,c:col,kind:'armor',part:i,def:def[i],dur:dm*[11,16,15,13][i]}}));
// 도구: 종류(곡괭이·도끼·삽·가위)와 단계(나무·돌·철·수정), 쓸 수 있는 횟수(내구도)
const TIERS=[['나무','#b07a45',2,60,'plank'],['돌','#9aa0ad',3,132,'stone'],['철','#e8d6bd',4.5,250,'iron'],['다이아몬드','#6ff3ff',6.5,1561,'crystal']];
const TOOLK={pick:['곡괭이',{c:3,s:2}],axe:['도끼',{c:3,s:2}],shovel:['삽',{c:1,s:2}]};
for(const [kind,[nm]] of Object.entries(TOOLK))TIERS.forEach(([tn,col,sp,dur],i)=>{ITEM[kind+(i+1)]={n:tn+' '+nm,c:col,tool:sp,tier:i+1,kind,dur}});
ITEM.shears={n:'가위',c:'#e8d6bd',tool:5,tier:1,kind:'shears',dur:238};
TIERS.forEach(([tn,col,sp,dur],i)=>{ITEM['sword'+(i+1)]={n:tn+' 칼',c:col,kind:'sword',dmg:4+i,tier:i+1,dur};ITEM['hoe'+(i+1)]={n:tn+' 괭이',c:col,kind:'hoe',tier:i+1,dur,tool:1}});
// 블록마다 빨리 캐지는 도구
const KIND={};for(const b of [3,8,9,10,11,12,13,14,16,23,33])KIND[b]='pick';for(const b of [4,6,19,20,22])KIND[b]='axe';for(const b of [1,2,7,21,25])KIND[b]='shovel';for(const b of [30,31,37,38,40])KIND[b]='axe';for(const b of [41,42,43,44,45,46,47])KIND[b]='pick';KIND[36]='shovel';KIND[39]='hoe';KIND[5]='shears';
// 레시피: 모양(pat)은 칸 배치, 글자는 key의 물건. 2줄·2칸 이하면 가방의 2×2 칸에서도 만들어요
const RCP=[{o:'plank',n:4,pat:['L'],key:{L:'log'}},{o:'stick',n:4,pat:['P','P'],key:{P:'plank'}},{o:'table',n:1,pat:['PP','PP'],key:{P:'plank'}},
 {o:'lamp',n:1,pat:['NNN','NTN','NNN'],key:{N:'iron_nugget',T:'torch'}},{o:'shears',n:1,pat:['I.','.I'],key:{I:'iron'}},
 {o:'furnace',n:1,pat:['SSS','S.S','SSS'],key:{S:'stone'}},{o:'store',n:1,pat:['PPP','P.P','PPP'],key:{P:'plank'}},{o:'enchant',n:1,pat:['.B.','CXC','XXX'],key:{B:'book',C:'crystal',X:'obsidian'}},
 {o:'paper',n:3,pat:['CCC'],key:{C:'sugar_cane'}},{o:'book',n:1,shapeless:['paper','paper','paper','leather']},{o:'bookshelf',n:1,pat:['PPP','BBB','PPP'],key:{P:'plank',B:'book'}},
 {o:'sugar',n:1,pat:['C'],key:{C:'sugar_cane'}},{o:'bone_meal',n:3,pat:['B'],key:{B:'bone'}},{o:'torch',n:4,pat:['C','S'],key:{C:'coaly',S:'stick'}},
 {o:'bow',n:1,pat:['.TS','T.S','.TS'],key:{T:'stick',S:'string'}},{o:'arrow',n:4,pat:['F','S','E'],key:{F:'flint',S:'stick',E:'feather'}},{o:'shield',n:1,pat:['PIP','PPP','.P.'],key:{P:'plank',I:'iron'}},
 {o:'bucket',n:1,pat:['I.I','.I.'],key:{I:'iron'}},{o:'anvil',n:1,pat:['BBB','.I.','III'],key:{B:'iron_block',I:'iron'}},
 {o:'iron_block',n:1,pat:['III','III','III'],key:{I:'iron'}},{o:'iron',n:9,pat:['B'],key:{B:'iron_block'}},{o:'gold_block',n:1,pat:['III','III','III'],key:{I:'gold'}},{o:'gold',n:9,pat:['B'],key:{B:'gold_block'}},
 {o:'dia_block',n:1,pat:['III','III','III'],key:{I:'crystal'}},{o:'crystal',n:9,pat:['B'],key:{B:'dia_block'}},{o:'coal_block',n:1,pat:['III','III','III'],key:{I:'coal'}},{o:'coal',n:9,pat:['B'],key:{B:'coal_block'}},
 {o:'hay',n:1,pat:['WWW','WWW','WWW'],key:{W:'wheat'}},{o:'wheat',n:9,pat:['H'],key:{H:'hay'}},{o:'sandstone',n:1,pat:['SS','SS'],key:{S:'sand'}},{o:'jacko',n:1,pat:['P','T'],key:{P:'pumpkin',T:'torch'}},
 {o:'cake',n:1,pat:['MMM','SES','WWW'],key:{M:'milk',S:'sugar',E:'egg',W:'wheat'},ret:['bucket',3]},{o:'pumpkin_pie',n:1,shapeless:['pumpkin','sugar','egg']},
 {o:'golden_apple',n:1,pat:['GGG','GAG','GGG'],key:{G:'gold',A:'apple'}},{o:'cookie',n:8,pat:['WSW'],key:{W:'wheat',S:'sugar'}},{o:'wool',n:1,pat:['SS','SS'],key:{S:'string'}},
 {o:'bread',n:1,pat:['WWW'],key:{W:'wheat'}},{o:'bed',n:1,pat:['WWW','PPP'],key:{W:'wool',P:'plank'}},
 ...ARM_M.flatMap(([m])=>[{o:'helm_'+m,n:1,pat:['MMM','M.M'],key:{M:m}},{o:'chest_'+m,n:1,pat:['M.M','MMM','MMM'],key:{M:m}},{o:'legs_'+m,n:1,pat:['MMM','M.M','M.M'],key:{M:m}},{o:'feet_'+m,n:1,pat:['M.M','M.M'],key:{M:m}}]),
 ...TIERS.flatMap(([,,,,mat],i)=>[{o:'pick'+(i+1),n:1,pat:['MMM','.S.','.S.'],key:{M:mat,S:'stick'}},{o:'axe'+(i+1),n:1,pat:['MM','MS','.S'],key:{M:mat,S:'stick'}},{o:'shovel'+(i+1),n:1,pat:['M','S','S'],key:{M:mat,S:'stick'}},{o:'sword'+(i+1),n:1,pat:['M','M','S'],key:{M:mat,S:'stick'}},{o:'hoe'+(i+1),n:1,pat:['MM','.S','.S'],key:{M:mat,S:'stick'}}])];
RCP.forEach(r=>{if(!r.pat)return;r.h=r.pat.length;r.w=Math.max(...r.pat.map(x=>x.length));r.size=Math.max(r.h,r.w)<=2?2:3});
// 화로: 굽는 것과 땔감
// 마법 부여: 경험치 레벨 + 수정으로 도구·칼·갑옷을 강하게 만들어요
const ENCH={eff:{n:'효율',max:5,on:['pick','axe','shovel']},unb:{n:'내구성',max:3,on:['pick','axe','shovel','sword','armor','hoe']},sharp:{n:'날카로움',max:5,on:['sword','axe']},kb:{n:'밀치기',max:2,on:['sword']},
 fort:{n:'행운',max:3,on:['pick']},prot:{n:'보호',max:4,on:['armor']},feath:{n:'가벼운 착지',max:4,on:['feet']},thorns:{n:'가시',max:3,on:['armor']},loot:{n:'약탈',max:3,on:['sword']},
 power:{n:'힘',max:5,on:['bow']},punch:{n:'밀어내기',max:2,on:['bow']},inf:{n:'무한',max:1,on:['bow']},silk:{n:'섬세한 손길',max:1,on:['pick','axe','shovel']}};
const ROMAN=['','I','II','III','IV','V'];
const enchOK=(k,e)=>{const it=ITEM[k];if(!it)return false;if(k==='book'||k==='ebook')return true;if(e==='unb'&&(it.kind==='bow'||it.kind==='shield'))return true;return ENCH[e].on.includes(it.kind)||(e==='feath'&&it.kind==='armor'&&it.part===3)};
const cleanE=o=>{const r={};for(const [a,v] of Object.entries(o||{}))if(ENCH[a])r[a]=Math.max(1,Math.min(ENCH[a].max,v|0));return Object.keys(r).length?r:null};
const ench=(q,e)=>(q&&q.e&&q.e[e])|0;
const qName=q=>ITEM[q.k].n+(q.e?' ('+Object.entries(q.e).map(([a,v])=>ENCH[a].n+' '+ROMAN[v]).join(', ')+')':'');
const SMELT={raw_iron:'iron',raw_gold:'gold',sand:'glass',log:'coal',raw_meat:'cooked_meat',raw_chicken:'cooked_chicken',raw_beef:'steak'},FUEL={coal_block:80,bookshelf:1.5,coal:8,plank:1.5,log:1.5,stick:.5,table:1.5},SMELT_T=3;
// 곡괭이로 캐야 하는 블록과 필요한 곡괭이 단계 (맨손이면 아주 느리고 아무것도 안 나와요)
const PICK_NEED={33:1,41:1,42:2,43:3,44:3,45:1,46:1,47:2,3:1,8:1,14:1,9:2,10:3,11:3,12:4,16:1,23:1};
/*@OBX_DATA@*/
// 원블록 단계: 캔 횟수에 따라 나오는 블록이 바뀌어요
const PHASES=[{n:'초원',at:0,p:[['GRASS',30],['DIRT',22],['LOG',16],['LEAVES',12],['MELON',3],['PUMPKIN',2]]},
 {n:'숲',at:40,p:[['LOG',18],['BIRCH_LOG',8],['SPRUCE_LOG',8],['LEAVES',10],['BIRCH_LEAVES',4],['SPRUCE_LEAVES',4],['DIRT',12],['GRASS',10],['STONE',12],['COAL',8],['PUMPKIN',2],['GRAVEL',4],['PODZOL',2]]},
 {n:'동굴',at:110,p:[['STONE',34],['COBBLE',6],['MOSSY_COBBLE',2],['GRANITE',4],['DIORITE',4],['ANDESITE',4],['COAL',16],['IRON',12],['DIRT',6],['LOG',4],['GRAVEL',8],['LAPIS',4],['REDSTONE_ORE',4],['CLAY',3]]},
 {n:'사막과 눈밭',at:200,p:[['RED_SAND',6],['TERRACOTTA',4],['ORANGE_TERRACOTTA',2],['PACKED_ICE',3],['SNOW_BLOCK',4],['SAND',28],['SANDSTONE',6],['LAPIS',4],['SNOW',12],['ICE',12],['STONE',14],['IRON',10],['GOLD',7]]},
 {n:'깊은 땅속',at:300,p:[['EMERALD_ORE',3],['REDSTONE_ORE',6],['STONE',24],['LAPIS',6],['OBSIDIAN',8],['GOLD',12],['CRYSTAL',6],['IRON',14],['COAL',10]]},
 {n:'하늘 끝',at:450,p:[['LOG',10],['STONE',14],['IRON',10],['GOLD',10],['CRYSTAL',9],['OBSIDIAN',6],['SAND',8],['GRASS',8],['ICE',6]]},
 {n:'정글과 사바나',at:600,p:[['JUNGLE_LOG',16],['JUNGLE_LEAVES',10],['ACACIA_LOG',10],['ACACIA_LEAVES',6],['DARK_OAK_LOG',10],['DARK_OAK_LEAVES',6],['GRASS',10],['PODZOL',4],['MYCELIUM',3],['MELON',4],['PUMPKIN',3],['DIRT',8]]},
 {n:'바다',at:750,p:[['PRISMARINE',14],['PRISMARINE_BRICKS',8],['DARK_PRISMARINE',5],['SEA_LANTERN',4],['SPONGE',2],['SAND',16],['CLAY',8],['GRAVEL',8],['STONE',8]]},
 {n:'지옥',at:900,p:[['NETHERRACK',34],['SOUL_SAND',10],['GLOWSTONE',6],['NETHER_QUARTZ_ORE',10],['MAGMA',6],['NETHER_BRICKS',6],['NETHER_WART_BLOCK',3],['GRAVEL',6],['GOLD',4]]},
 {n:'끝',at:1100,p:[['END_STONE',40],['END_BRICKS',8],['PURPUR',10],['PURPUR_PILLAR',4],['OBSIDIAN',8],['CRYSTAL',3],['EMERALD_ORE',2]]}];
const phaseOf=n=>{let k=0;for(let i=0;i<PHASES.length;i++)if(n>=PHASES[i].at)k=i;return k};
const DEF_SET={name:'모찌의 섬',mode:'survival',day:600,keep:1,perm:'build',pvp:1,regen:0,gift:1,diff:'easy'};
// ---------------- 상태 ----------------
let world=new Uint16Array(WX*WY*WZ),gl,cv,ov,o2,progW,atlasTex,atlasCv,chunks=[],running=false,raf=0,last=0,S=null;
const AT=32;
const idx=(x,y,z)=>(y*WZ+z)*WX+x,inW=(x,y,z)=>x>=0&&y>=0&&z>=0&&x<WX&&y<WY&&z<WZ;
const getB=(x,y,z)=>inW(x,y,z)?world[idx(x,y,z)]:0;
function setB(x,y,z,b){if(!inW(x,y,z))return;const i0=idx(x,y,z),o0=world[i0];world[i0]=b;if(LT.PASS&&(LT.PASS[o0]!==LT.PASS[b]||LT.EM[o0]!==LT.EM[b])){LT.dirty=true;const bb=LT.bb;if(bb){bb[0]=Math.min(bb[0],x);bb[1]=Math.min(bb[1],z);bb[2]=Math.max(bb[2],x);bb[3]=Math.max(bb[3],z)}}for(const dx of [-1,0,1])for(const dz of [-1,0,1]){const c=chunks.find(c=>c.cx===Math.floor((x+dx)/CS)&&c.cz===Math.floor((z+dz)/CS));if(c)c.dirty=true}}

// ===== 빛 (마크처럼 하늘빛·블록빛 0~15단계, 한 칸마다 1씩 약해져요) =====
const NW=WX*WY*WZ,LT={sky:new Uint8Array(NW),blk:new Uint8Array(NW),w:null,dim:null,dirty:true,t:0,q:new Int32Array(1<<19),PASS:null,EM:null,ms:0,bb:null};
const LIGHT_LV={torch:14,jacko:15,lamp:15,glowstone:15,sea_lantern:15,beacon:15,lucky:9,rainbow:11,magma:3,rs_torch:7,end_rod:14,lantern:15,soul_lantern:10,shroomlight:15,crying_obsidian:10,campfire:15};
function lightTables(){const P=new Uint8Array(65536),E=new Uint8Array(65536);P[0]=1;
 for(const k in BD){const b=+k,d=BD[b];if(!d||!b)continue;P[b]=opq(b)?0:(d.leaf||d.fluid==='w')?2:1;if(BRIGHT.has(b))E[b]=d.fluid==='l'?15:12}
 for(const k in LIGHT_LV){const it=ITEM[k];if(it&&it.b!=null&&BD[it.b])E[it.b]=LIGHT_LV[k]}
 if(B.NETHER_PORTAL)for(let i=0;i<4;i++)if(BD[B.NETHER_PORTAL+i])E[B.NETHER_PORTAL+i]=11;
 LT.PASS=P;LT.EM=E}
// 바뀐 곳 둘레(15칸)만 다시 계산해요. 월드가 통째로 바뀌면 전부 다시.
let RSCT=null;function rscTab(){if(RSCT)return RSCT;RSCT=new Uint8Array(65536);for(const k in BD)if(BD[k]&&BD[k].rsc)RSCT[+k]=1;return RSCT}
function relight(){const t0=performance.now();if(!LT.PASS)lightTables();const P=LT.PASS,E=LT.EM,w=world,q=LT.q,QM=q.length-1,PL2=WX*WZ,full=LT.w!==w||LT.dim!==S.dim||!LT.bb||LT.bb[0]>LT.bb[2];
 let x0=0,z0=0,x1=WX-1,z1=WZ-1;if(!full){x0=Math.max(0,LT.bb[0]-15);z0=Math.max(0,LT.bb[1]-15);x1=Math.min(WX-1,LT.bb[2]+15);z1=Math.min(WZ-1,LT.bb[3]+15)}
 let rest=false;if(full){if(LT.w&&LT.dim==='o'&&LT.w!==w&&LT.sky.length===NW)LT.stash={w:LT.w,sky:LT.sky,blk:LT.blk};if(LT.stash&&LT.stash.w===w){LT.sky=LT.stash.sky;LT.blk=LT.stash.blk;LT.stash=null;rest=true}else{if(S.dim==='o')LT.stash=null;LT.sky=new Uint8Array(WX*WY*WZ);LT.blk=new Uint8Array(WX*WY*WZ)}}
 if(rest){for(const c of chunks)c.dirty=true;LT.w=w;LT.dim=S.dim;LT.dirty=false;LT.bb=[1e9,1e9,-1e9,-1e9];LT.ms=performance.now()-t0;return}
 const sky=LT.sky,blk=LT.blk,RW=x1-x0+1,RD=z1-z0+1,oldS=new Uint8Array(RW*RD*WY),oldB=new Uint8Array(RW*RD*WY);
 for(let y=0;y<WY;y++)for(let z=z0;z<=z1;z++){const r=(y*RD+(z-z0))*RW,i=(y*WZ+z)*WX+x0;oldS.set(sky.subarray(i,i+RW),r);oldB.set(blk.subarray(i,i+RW),r);sky.fill(0,i,i+RW);blk.fill(0,i,i+RW)}
 const spread=(L,t)=>{let h=0;while(h!==t){const i=q[h];h=(h+1)&QM;const l=L[i];if(l<=1)continue;const x=i%WX,z=((i/WX)|0)%WZ,y=(i/PL2)|0;
   for(let f=0;f<6;f++){let n;if(f===0){if(x+1>=WX)continue;n=i+1}else if(f===1){if(!x)continue;n=i-1}else if(f===2){if(z+1>=WZ)continue;n=i+WX}else if(f===3){if(!z)continue;n=i-WX}else if(f===4){if(y+1>=WY)continue;n=i+PL2}else{if(!y)continue;n=i-PL2}
    const p=P[w[n]];if(!p)continue;const nl=l-p;if(nl>L[n]){L[n]=nl;q[t]=n;t=(t+1)&QM}}}};
 // 영역 바깥 테두리 칸의 빛은 그대로 두고, 안으로 퍼지게 줄에 넣어요
 const edge=(L)=>{let t=0;if(full)return 0;for(let y=0;y<WY;y++){for(let z=z0;z<=z1;z++)for(const x of [x0-1,x1+1])if(x>=0&&x<WX){const i=(y*WZ+z)*WX+x;if(L[i]>1){q[t]=i;t=(t+1)&QM}}
   for(let x=x0;x<=x1;x++)for(const z of [z0-1,z1+1])if(z>=0&&z<WZ){const i=(y*WZ+z)*WX+x;if(L[i]>1){q[t]=i;t=(t+1)&QM}}}return t};
 let t=0;
 if(S.dim==='o'){t=edge(sky);for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){let l=15;for(let y=WY-1;y>=0;y--){const i=(y*WZ+z)*WX+x,p=P[w[i]];if(!p)break;if(p===2)l--;if(l<=0)break;sky[i]=l;q[t]=i;t=(t+1)&QM}}
  spread(sky,t)}
 t=edge(blk);for(let y=0;y<WY;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const i=(y*WZ+z)*WX+x,e=E[w[i]];if(e){blk[i]=e;q[t]=i;t=(t+1)&QM}}
 if(S.rsCon&&typeof RS!=='undefined')for(const k in S.rsCon){if(!S.rsCon[k])continue;const [x,y,z]=k.split(',').map(Number);if(x>=x0&&x<=x1&&z>=z0&&z<=z1&&inW(x,y,z)&&getB(x,y,z)===RS.lamp){const i=idx(x,y,z);if(blk[i]<15){blk[i]=15;q[t]=i;t=(t+1)&QM}}}
 spread(blk,t);
 // 빛이 바뀐 곳의 조각만 다시 그려요
 const NC=OWZ/CS;
 if(full){for(const c of chunks)c.dirty=true}
 else{const mark=new Uint8Array(chunks.length);for(let y=0;y<WY;y++)for(let z=z0;z<=z1;z++){const r=(y*RD+(z-z0))*RW,i=(y*WZ+z)*WX+x0;for(let x=0;x<RW;x++){if(sky[i+x]===oldS[r+x]&&blk[i+x]===oldB[r+x])continue;const X=x+x0,cx=X>>4,cz=z>>4,lx=X&15,lz=z&15;
   for(let dx=lx===0?-1:0;dx<=(lx===15?1:0);dx++)for(let dz=lz===0?-1:0;dz<=(lz===15?1:0);dz++){const A=cx+dx,C=cz+dz;if(A>=0&&C>=0&&A<OWX/CS&&C<NC)mark[A*NC+C]=1}}}
  for(let j=0;j<chunks.length;j++)if(mark[j])chunks[j].dirty=true}
 LT.w=w;LT.dim=S.dim;LT.dirty=false;LT.bb=[1e9,1e9,-1e9,-1e9];LT.ms=performance.now()-t0}
const LSk=(x,y,z)=>inW(x,y,z)?LT.sky[idx(x,y,z)]:(y>=WY&&S.dim==='o'?15:0),LBk=(x,y,z)=>inW(x,y,z)?LT.blk[idx(x,y,z)]:0;
// 몹·모찌 밝기 (0~1): 셰이더와 같은 곡선
function lightCurve(v){return v/(4-3*v)*.6+v*.4}
function heldLight(){const k=held();if(!k)return 0;if(k==='lava_bucket')return 15;const it=ITEM[k];return it&&it.b!=null&&LT.EM?LT.EM[it.b]:0}
function lightAt(x,y,z,sk){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let s=0,b=0;for(const dy of [0,1]){s=Math.max(s,LSk(X,Y+dy,Z));b=Math.max(b,LBk(X,Y+dy,Z))}if(HB.hl)b=Math.max(b,HB.hl-Math.hypot(x-PL.x,y-PL.y-1,z-PL.z));
 return Math.max(lightCurve(s/15*sk.br),lightCurve(b/15),sk.amb)}
const solidB=b=>b!==0&&!CROSS.has(b)&&!(BD[b]&&BD[b].pass);
const opq=b=>{const d=BD[b];return!!d&&!d.tr&&!d.shape&&!d.fluid&&!CROSS.has(b)};
const PL={x:CX+.5,y:CY+1,z:CZ+.5,vy:0,ground:false,yaw:0,pitch:-.35,face:0,walkT:0,mineT:0,mineKey:null};
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

// ---------------- 그림 (16×16 픽셀 타일) ----------------
function makeAtlas(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');const r=rng(11),pick=a=>a[Math.floor(r()*a.length)];
 const tile=(i,f)=>{const ox=(i%AT)*16,oy=Math.floor(i/AT)*16;for(let py=0;py<16;py++)for(let px=0;px<16;px++){x.fillStyle=f(px,py);x.fillRect(ox+px,oy+py,1,1)}};
 const dirt=()=>pick(['#8a5a34','#7d4f2c','#956540','#80542f']),stone=()=>pick(['#8d93a0','#7f8594','#979dab','#888e9c']);

 const DIRTP=['#5e3a1e','#6e4527','#7d4f2c','#8a5a34','#996840'],GRASSP=['#3f8f37','#4aa040','#56b04a','#62bd54','#70c95e'];
 const dirtAt=(px,py)=>vhash(px,py,5)<.05?'#a8875e':vhash(px,py,6)<.04?'#4e3018':palQ(fbm(px,py,1),DIRTP);
 const grassAt=(px,py)=>{const h=vhash(px,py,8);return h<.06?'#367d2f':h>.965?'#86d870':palQ(fbm(px,py,2),GRASSP)};
 tile(0,grassAt);
 tile(1,(px,py)=>{const hb=2+Math.floor(vhash(px,0,9)*2.6)+(vhash(px,3,9)<.18?2:0);if(py<hb)return grassAt(px,py);if(py===hb&&vhash(px,1,9)<.55)return'#3a7a30';return dirtAt(px,py)});
 tile(2,dirtAt);tile(3,stoneAt);
 tile(4,(px,py)=>{const w=Math.floor(vnoise(px,py,4,21)*2.2),g=(px+w)%4;return g===0?'#3e2914':g===1?'#5a3d1f':palQ(fbm(px,py,22),['#664624','#6f4d28','#7a552d','#855d32'])});
 tile(5,(px,py)=>{const d=Math.max(Math.abs(px-7.5),Math.abs(py-7.5));if(d>6.5)return(px+py)%3?'#5a3d1f':'#46301a';const r=Math.hypot(px-7.5,py-7.5)*.6+d*.4+vnoise(px,py,4,23)*1.1;return d<1.1?'#9a7444':(Math.floor(r)%2)?'#b48a52':'#c9a36a'});
 tile(6,(px,py)=>{const h=vhash(px,py,24);if(h<.09)return'#1d4a19';return palQ(fbm(px,py,25),['#2a6a24','#347d2c','#3f9037','#4aa040','#58b04c'])});
 tile(7,(px,py)=>{const row=Math.floor(py/4);if(py%4===3)return'#6b4a28';if((px+[0,8,4,12][row])%16===0)return'#7d5630';const g=vnoise(px,(py%4)*4+row*16,4,26+row)*.7+vhash(px,row,27)*.3;return palQ(g,['#a6794a','#b3854f','#bf9058','#c99c62','#d2a66c'])});
 tile(8,(px,py)=>vhash(px,py,28)<.05?'#c4ad70':palQ(fbm(px,py,29),['#d4bf82','#ddc88b','#e5d195','#edd9a0']));
 const ore=(i,cols)=>tile(i,oreTex(stoneAt,cols,40+i,5));
 ore(9,['#141418','#24242c','#3a3a44']);ore(10,['#a8805a','#d8b892','#f0dcc0']);ore(11,['#b88a00','#ffd23f','#fff0a0']);ore(12,['#1aa8c8','#6ff3ff','#e0ffff']);
 tile(13,(px,py)=>pick(['#2a1838','#341e46','#22122e',(px*py)%11===0?'#6a3fa0':'#2a1838']));tile(14,(px,py)=>(px===0||py===0)?'#e8f6ff':pick(['#a9d8f5','#9bd0f0','#b8e2fa']));
 tile(15,(px,py)=>{const row=Math.floor(py/4),off=row%2?4:0;return py%4===3||(px+off)%8===7?'#5e6270':pick(['#a7acb8','#9ea3af','#b2b7c2'])});
 tile(16,(px,py)=>px===0||py===0||px===15||py===15?'#cfe9f5':(px===py&&px>3&&px<9)?'#ffffff':'#e2f4fb');
 tile(17,(px,py)=>{const d=Math.hypot(px-7.5,py-7.5);return px===0||py===0||px===15||py===15?'#6b4120':d<3?'#fff6c8':d<5.5?'#ffd23f':'#e0a03a'});
 const Q=['................','................','.....xxxxxx.....','....xx....xx....','....xx....xx....','..........xx....','.........xx.....','........xx......','.......xx.......','.......xx.......','................','.......xx.......','.......xx.......','................','................','................'];
 tile(18,(px,py)=>{if(px===0||py===0||px===15||py===15)return'#8a5a00';if(Q[py][px]==='x')return'#ffffff';return(px+py)%7===0?'#ffe46b':'#ffc81e'});
 const RB=['#ff5a5a','#ff9a3c','#ffe14a','#5fd36a','#4fb2ff','#9a6bff'];tile(19,(px,py)=>RB[Math.floor(((px+py)/32)*6)%6]);
 tile(20,(px,py)=>py===7||py===8?(px>=6&&px<=9?'#ffd23f':'#3a2410'):px===0||px===15?'#5e3d20':pick(['#a06a34','#93602e']));tile(21,(px,py)=>px===0||py===0||px===15||py===15?'#5e3d20':pick(['#a06a34','#93602e']));
 tile(22,(px)=>px%4<2?'#3f8f2e':'#2c6a20');tile(23,(px,py)=>Math.hypot(px-7.5,py-7.5)<6?'#4fa83a':'#3f8f2e');tile(24,()=>pick(['#f4fbff','#e6f2fb','#ffffff']));
 tile(27,(px,py)=>{if(px===0||py===0||px===15||py===15)return'#4a4e5c';if(py>=8&&py<=12&&px>=4&&px<=11)return py>=10?'#ff9a2e':'#1d1b22';if(py===3||py===4)return'#5e6270';return pick(['#7f8594','#888e9c','#767c8a'])});
 tile(28,(px,py)=>px===0||py===0||px===15||py===15?'#4a4e5c':pick(['#8d93a0','#7f8594','#979dab']));
 tile(25,(px,py)=>px===0||py===0||px===15||py===15?'#5e3d20':(px===5||px===10||py===5||py===10)?'#6b4423':pick(['#c08a50','#b47e46']));
 tile(26,(px,py)=>{if(py<3)return pick(['#c08a50','#b47e46']);if(px>=3&&px<=5&&py>=5&&py<=12)return py<7?'#9aa0ad':'#7a4a24';if(px>=10&&px<=12&&py>=4&&py<=12)return py<6?'#d0d4dc':'#7a4a24';return py%5===4?'#5e3d20':pick(['#8a5a2b','#7b4f25'])});
 const T=(i,f)=>{const ox=(i%AT)*16,oy=Math.floor(i/AT)*16;x.clearRect(ox,oy,16,16);for(let py=0;py<16;py++)for(let px=0;px<16;px++){const c=f(px,py);if(c){x.fillStyle=c;x.fillRect(ox+px,oy+py,1,1)}}};
 T(48,(px,py)=>{if(px>=7&&px<=8&&py>=8)return'#6b4423';const d=Math.hypot(px-7.5,py-5);return d<4.5?(r()<.25?'#2e7d2a':'#4aa845'):d<5.5&&py<9&&r()<.5?'#3f9a3a':null});
 T(49,(px,py)=>py%4===0?'#4a2e16':pick(['#6b4423','#5e3a1c','#77502a']));
 for(let st=0;st<4;st++)T(50+st,(px,py)=>{const h=4+st*4;if(15-py>h)return null;if(px%3!==1)return null;return st===3?(15-py>h-3?'#e8c35a':'#c9a23a'):(15-py>h-2?'#7dd36a':'#4aa845')});
 T(54,(px,py)=>{if(px===0||py===0||px===15||py===15)return'#5e3d20';if(py>=6&&py<=8&&px>=7&&px<=8)return'#d0d4dc';if(py===7)return'#5e3d20';return pick(['#a06a34','#93602e'])});
 T(55,(px,py)=>px===0||py===0||px===15||py===15?'#5e3d20':pick(['#a06a34','#93602e']));
 T(56,(px,py)=>py<5?(px===0||px===15?'#c9c9d6':'#f4f4ff'):px===0||px===15||py===15?'#8a1f1f':pick(['#d23a3a','#c43030']));
 T(57,(px,py)=>py<6?null:py<9?(px<5?'#f4f4ff':'#d23a3a'):py<12?'#8a5a2b':(px<3||px>12?'#6b4423':null));
 T(58,()=>pick(['#f4f4f8','#e6e6ee','#ffffff','#dcdce6']));
 T(59,(px,py)=>{if(px===0||py===0||px===15||py===15)return'#2a1a3a';if(px>=4&&px<=11&&py>=4&&py<=11)return(px+py)%3?'#f4ecdc':'#c9b89a';return pick(['#b83a5a','#a02a48'])});
 T(60,(px,py)=>py<4?pick(['#b83a5a','#a02a48']):py<6?'#ffd23f':(px+py*3)%7===0?'#6ff3ff':pick(['#2a2238','#3a2f4a','#231c30']));
 T(61,(px,py)=>{if(px<7||px>8||py<6)return null;if(py<8)return py===6?'#ffe08a':'#ff9a2e';return'#8a5a2b'});
 T(62,(px,py)=>{if(px%5===1||px%5===2){return py%5===0?'#6fae4a':'#9adf6a'}if(px%5===3&&py%5===2)return'#7dc35a';return null});
 T(63,()=>pick(['#8a8590','#77727d','#9a95a0','#6a6570','#a8a3ad']));
 T(64,(px,py)=>px%4===0?'#c86a1a':pick(['#e08a2a','#d97f22','#ea942e']));T(65,(px,py)=>(px>=6&&px<=9&&py>=6&&py<=9)?'#5a7a2a':px%4===0||py%4===0?'#c86a1a':pick(['#e08a2a','#d97f22']));
 T(66,(px,py)=>{if((py>=4&&py<=6&&(px>=3&&px<=5||px>=10&&px<=12))||(py>=10&&py<=11&&px>=3&&px<=12)||(py===12&&(px===4||px===8||px===11)))return'#ffe08a';return px%4===0?'#c86a1a':pick(['#e08a2a','#d97f22'])});
 T(67,(px,py)=>py===4||py===11?'#8a5a1a':pick(['#e8c35a','#d9b24a','#f0cc66']));T(68,(px,py)=>pick(['#e8c35a','#d9b24a','#c9a23a']));
 T(69,(px,py)=>{if(py===0||py===15||py===7||py===8)return'#a06a34';if(px===0||px===15)return'#8a5a2b';const c=['#b83a3a','#3a6ab8','#3a9a4a','#d8a83a','#7a3ab8'][Math.floor(px/3)%5];return px%3===2?'#3a2a1a':c});
 T(70,(px,py)=>py<3?'#f0dca0':py%5===0?'#c9b070':pick(['#e8d08a','#e0c880','#ecd690']));
 const blk=(i,a,b2)=>T(i,(px,py)=>px===0||py===0?b2:px===15||py===15?'#00000059':(px+py)%6===0?b2:a);blk(71,'#e0e2ea','#ffffff');blk(72,'#ffd23f','#fff3a0');blk(73,'#6ff3ff','#d0ffff');blk(74,'#24242c','#3a3a46');
 T(75,(px,py)=>px<2||px>13?'#2e2e36':pick(['#4a4a55','#55555f','#404049']));T(76,(px,py)=>(py<4||py>11||(px>4&&px<11))?pick(['#4a4a55','#55555f','#404049']):'#2e2e36');
 ore(77,['#163a98','#2a5ad8','#7aa8ff']);
 // 블록 금 가는 모양 8단계 (투명 바탕)
 const cr=rng(77),lines=[];for(let k=0;k<26;k++){let x0=7.5,y0=7.5,a=cr()*6.283;const L=[];for(let j=0;j<10;j++){x0+=Math.cos(a)*1.2;y0+=Math.sin(a)*1.2;a+=(cr()-.5)*1.4;L.push([Math.round(x0),Math.round(y0)])}lines.push(L)}
 for(let st=0;st<8;st++){const ox=((32+st)%AT)*16,oy=Math.floor((32+st)/AT)*16;x.clearRect(ox,oy,16,16);const n=3+st*3,len=2+st;x.fillStyle='#000';for(let k=0;k<n&&k<lines.length;k++)for(let j=0;j<Math.min(10,len);j++){const [a,b]=lines[k][j];if(a>=0&&a<16&&b>=0&&b<16)x.fillRect(ox+a,oy+b,1,1)}}
 {const P={r,pick};for(const [i,f] of TILEDEF)T(i,(px,py)=>f(px,py,P))}
 return c}
// ---------------- WebGL ----------------
function sh(src,ty){const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
function initGL(){if(gl)return;cv=$('obGl');gl=cv.getContext('webgl',{antialias:false,alpha:false});if(!gl)throw new Error('webgl');
 const p=gl.createProgram();gl.attachShader(p,sh('attribute vec3 p;attribute vec2 uv;attribute float l;attribute vec2 lt;uniform mat4 m;uniform vec3 cam,hp;uniform float hl;varying vec2 vu,vlt;varying float vl,vd;void main(){gl_Position=m*vec4(p,1.);vu=uv;vl=l;vlt=vec2(lt.x,max(lt.y,clamp((hl-distance(p,hp))/15.,0.,1.)));vd=distance(p,cam);}',gl.VERTEX_SHADER));
 gl.attachShader(p,sh('precision mediump float;uniform sampler2D t;uniform vec3 fc;uniform float fn,ff,br,cr,amb;varying vec2 vu,vlt;varying float vl,vd;float cv(float v){return v/(4.-3.*v)*.6+v*.4;}void main(){vec4 c=texture2D(t,vu);if(c.a<.5)discard;if(cr>.5){gl_FragColor=vec4(.06,.05,.07,.8);return;}vec3 col;if(vl>1.2){col=c.rgb*min(vl,1.15);}else{float s=cv(vlt.x*br),k=cv(vlt.y);float L=max(max(s,k),amb);vec3 wm=mix(vec3(1.),vec3(1.,.9,.74),clamp((k-s)*2.,0.,1.)*k);col=c.rgb*vl*L*wm;}col=max(mix(vec3(dot(col,vec3(.3,.59,.11))),col,1.32),0.);gl_FragColor=vec4(mix(col,fc,clamp((vd-fn)/(ff-fn),0.,1.)),1.);}',gl.FRAGMENT_SHADER));
 gl.linkProgram(p);progW=p;atlasCv=makeAtlas();atlasTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,atlasTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlasCv);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 for(let cx=0;cx<OWX/CS;cx++)for(let cz=0;cz<OWZ/CS;cz++)chunks.push({cx,cz,buf:gl.createBuffer(),n:0,dirty:true});S_lbuf=gl.createBuffer()}
let S_lbuf=null,crackBuf=null;
const FACES=[[[1,0,0],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],.8],[[-1,0,0],[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],.8],[[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],1],[[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],.5],[[0,0,1],[[1,0,1],[1,1,1],[0,1,1],[0,0,1]],.68],[[0,0,-1],[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],.68]];
const AOK=[.52,.7,.86,1],AO4=[3,3,3,3],AOO=[[0,1,2,0,2,3],[1,2,3,1,3,0]];
function buildChunk(c){const v=[],lv=[],x0=c.cx*CS,z0=c.cz*CS;const own=(x,y,z)=>{let s=Math.max(LSk(x,y,z),LSk(x,y+1,z)),k=Math.max(LBk(x,y,z),LBk(x,y+1,z));s/=15;k/=15;while(lv.length<v.length/3)lv.push(s,k)};
 for(let x=x0;x<x0+CS;x++)for(let z=z0;z<z0+CS;z++)for(let y=0;y<WY;y++){const b=world[idx(x,y,z)];if(!b)continue;const d=BD[b];if(!d)continue;
  if(CROSS.has(b)){const t=d.s,u0=(t%AT)/AT+.0006,v0=Math.floor(t/AT)/AT+.0006,us=1/AT-.0012,uv=[[u0,v0+us],[u0,v0],[u0+us,v0],[u0+us,v0+us]];
   for(const q of [[[.15,0,.15],[.15,1,.15],[.85,1,.85],[.85,0,.85]],[[.85,0,.15],[.85,1,.15],[.15,1,.85],[.15,0,.85]]])for(const ord of [[0,1,2,0,2,3],[0,2,1,0,3,2]])for(const k of ord){const o=q[k];v.push(x+o[0],y+o[1],z+o[2],uv[k][0],uv[k][1],.95)}own(x,y,z);continue}
  if(d.shape||d.fluid){emitShape(v,b,d,x,y,z);own(x,y,z);continue}
  const hy=1;
  for(let f=0;f<6;f++){const [n,q,s0]=FACES[f],nb=getB(x+n[0],y+n[1],z+n[2]);if(opq(nb))continue;if(nb===b&&d.tr&&!d.leaf)continue;
   const t=f===2?d.t:f===3?d.b:d.s,u0=(t%AT)/AT+.0006,v0=Math.floor(t/AT)/AT+.0006,us=1/AT-.0012,l=BRIGHT.has(b)?1.3:(x===CX&&y===CY&&z===CZ?s0*1.12:s0);
   const uv=[[u0,v0+us],[u0,v0],[u0+us,v0],[u0+us,v0+us]],br=BRIGHT.has(b);let ao=AO4,ord=AOO[0];
   let LL=null;if(!br){const a1=n[0]?1:0,a2=n[2]?1:2,bx=x+n[0],by=y+n[1],bz=z+n[2],bs=LSk(bx,by,bz),bb=LBk(bx,by,bz);LL=[];ao=q.map(o=>{const s1=[0,0,0],s2=[0,0,0];s1[a1]=o[a1]?1:-1;s2[a2]=o[a2]?1:-1;const X1=bx+s1[0],Y1=by+s1[1],Z1=bz+s1[2],X2=bx+s2[0],Y2=by+s2[1],Z2=bz+s2[2],X3=X1+s2[0],Y3=Y1+s2[1],Z3=Z1+s2[2];const A=opq(getB(X1,Y1,Z1))?1:0,Bq=opq(getB(X2,Y2,Z2))?1:0,C=opq(getB(X3,Y3,Z3))?1:0;
    // 부드러운 빛: 꼭짓점 둘레 네 칸의 빛을 평균내요 (막힌 칸은 빼고)
    let ss=bs,sb=bb,nn=1;if(!A){ss+=LSk(X1,Y1,Z1);sb+=LBk(X1,Y1,Z1);nn++}if(!Bq){ss+=LSk(X2,Y2,Z2);sb+=LBk(X2,Y2,Z2);nn++}if(!C&&!(A&&Bq)){ss+=LSk(X3,Y3,Z3);sb+=LBk(X3,Y3,Z3);nn++}LL.push([ss/nn/15,sb/nn/15]);
    return A&&Bq?0:3-A-Bq-C});ord=AOO[ao[0]+ao[2]<ao[1]+ao[3]?1:0]}
   for(const k of ord){const o=q[k];v.push(x+o[0],y+o[1]*hy,z+o[2],uv[k][0],uv[k][1],l*AOK[ao[k]]);if(LL)lv.push(LL[k][0],LL[k][1]);else lv.push(1,1)}}}
 const n=v.length/6,out=new Float32Array(n*8);for(let i=0;i<n;i++){const a=i*6,o=i*8;out[o]=v[a];out[o+1]=v[a+1];out[o+2]=v[a+2];out[o+3]=v[a+3];out[o+4]=v[a+4];out[o+5]=v[a+5];out[o+6]=lv[i*2]??1;out[o+7]=lv[i*2+1]??1}
 gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);gl.bufferData(gl.ARRAY_BUFFER,out,gl.STATIC_DRAW);c.n=n;c.dirty=false}
function persp(f,a,n,fa){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]}
function lookAt(e,c,u){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];let l=Math.hypot(...z);z=z.map(v=>v/l);let x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(...x);x=x.map(v=>v/l);
 const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1]}
function mul(a,b){const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r}
function project(m,p){const x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(w<=.05)return null;return[(x/w*.5+.5)*VW,(1-(y/w*.5+.5))*VH,w]}
function ray(o,d,max){let x=Math.floor(o[0]),y=Math.floor(o[1]),z=Math.floor(o[2]);const sx=Math.sign(d[0]),sy=Math.sign(d[1]),sz=Math.sign(d[2]),tdx=Math.abs(1/d[0]),tdy=Math.abs(1/d[1]),tdz=Math.abs(1/d[2]);
 let tx=(sx>0?x+1-o[0]:o[0]-x)*tdx,ty=(sy>0?y+1-o[1]:o[1]-y)*tdy,tz=(sz>0?z+1-o[2]:o[2]-z)*tdz,n=[0,0,0],t=0;
 for(let i=0;i<200&&t<=max;i++){if(inW(x,y,z)&&world[idx(x,y,z)]&&!FLUID.has(world[idx(x,y,z)])&&t>0)return{x,y,z,n,t};if(tx<ty&&tx<tz){x+=sx;t=tx;tx+=tdx;n=[-sx,0,0]}else if(ty<tz){y+=sy;t=ty;ty+=tdy;n=[0,-sy,0]}else{z+=sz;t=tz;tz+=tdz;n=[0,0,-sz]}}return null}
const HW=.3,PH=.9,FULL=[[0,0,0,1,1,1]];
function colBoxes(b,X,Y,Z){if(!solidB(b))return null;const d=BD[b];if(!d||!d.shape)return FULL;return shapeBoxes(b,X,Y,Z,true)}
function boxTop(x,y,z){let top=null;for(let X=Math.floor(x-HW);X<=Math.floor(x+HW-1e-4);X++)for(let Y=Math.floor(y)-1;Y<=Math.floor(y+PH-1e-4);Y++)for(let Z=Math.floor(z-HW);Z<=Math.floor(z+HW-1e-4);Z++){const b=getB(X,Y,Z);if(!b)continue;const bs=colBoxes(b,X,Y,Z);if(!bs)continue;
  for(const q of bs)if(x+HW>X+q[0]+1e-6&&x-HW<X+q[3]-1e-6&&y+PH>Y+q[1]+1e-6&&y<Y+q[4]-1e-6&&z+HW>Z+q[2]+1e-6&&z-HW<Z+q[5]-1e-6){const t=Y+q[4];if(top===null||t>top)top=t}}return top}
const boxHit=(x,y,z)=>boxTop(x,y,z)!==null;
function moveBody(e,dx,dy,dz){let hit=false;for(const [ax,dd] of [['x',dx],['z',dz]]){if(!dd)continue;e[ax]+=dd;const t=boxTop(e.x,e.y,e.z);if(t!==null){if(e.ground&&t-e.y<=.55&&t-e.y>0&&!boxHit(e.x,t+.001,e.z)){e.y=t+.001}else{e[ax]-=dd;hit=true}}}
 if(dy){e.ground=false;e.y+=dy;const t=boxTop(e.x,e.y,e.z);if(t!==null){if(dy<0){e.y=t;e.ground=true}else e.y-=dy;e.vy=0}}return hit}

// ---------------- 월드 만들기 · 저장 ----------------
function freshWorld(set){setDimSize('o');world=new Uint16Array(WX*WY*WZ);world[idx(CX,CY,CZ)]=B.GRASS;
 const slots=[];if(set.mode==='creative'){slots.push(['pick4',1],['axe4',1],['shovel4',1],['sword4',1],['hoe4',1],['shears',1]);for(const k in ITEM)if(ITEM[k].b&&k!=='lucky')slots.push([k,64])}else if(set.gift)slots.push(['pick1',1,60],['table',1],['dirt',10],['sapling',1],['seeds',3],['bread',3]);
 return{set:{...DEF_SET,...set},slots:slotsFrom({slots}),mined:0,t:set.day*.05,pos:[CX+.5,CY+1,CZ+.5]}}
function packWorld(W){W=W||(S&&S.worlds?S.worlds.o:world);const out=[];let i=0;const n=W.length;while(i<n){const v=W[i];let k=1;while(i+k<n&&W[i+k]===v&&k<65535)k++;out.push(v&255,v>>8,k&255,k>>8);i+=k}
 let s='';for(let j=0;j<out.length;j+=8192)s+=String.fromCharCode.apply(null,out.slice(j,j+8192));return'W3:'+btoa(s)}
function unpackWorld(b64,len){const w=new Uint16Array(len||WX*WY*WZ);if(b64.startsWith('W3:')){const s=atob(b64.slice(3));let p=0;for(let j=0;j+3<s.length&&p<w.length;j+=4){const v=s.charCodeAt(j)|(s.charCodeAt(j+1)<<8),k=s.charCodeAt(j+2)|(s.charCodeAt(j+3)<<8);w.fill(BD[v]||!v?v:0,p,Math.min(w.length,p+k));p+=k}return w}
 const s=atob(b64);let p=0;for(let j=0;j+2<s.length&&p<w.length;j+=3){const v=s.charCodeAt(j),k=s.charCodeAt(j+1)|(s.charCodeAt(j+2)<<8);w.fill(v,p,Math.min(w.length,p+k));p+=k}return w}
function growOld(w64){const w=new Uint16Array(OWX*OWY*OWZ);for(let y=0;y<64;y++)for(let z=0;z<64;z++){const a=(y*64+z)*64,b=(y*OWZ+z)*OWX;w.set(w64.subarray(a,a+64),b)}return w}
function unpackO(d){if(d.__w)return d.__w;if(!d.w)return null;if(d.sz&&d.sz[0]===496&&d.sz[2]===496&&(OWX!==496||OWZ!==496)){const h=Math.min(OWY,d.sz[1]|0||64),o=unpackWorld(d.w,496*h*496),g=new Uint16Array(OWX*OWY*OWZ);for(let y=0;y<h;y++)for(let z=0;z<496;z++){const a=(y*496+z)*496;g.set(o.subarray(a,a+496),(y*OWZ+z)*OWX)}return g}if(d.sz&&d.sz[0]===OWX&&d.sz[2]===OWZ){const h=Math.min(OWY,d.sz[1]|0||64),w=unpackWorld(d.w,OWX*h*OWZ);if(h===OWY)return w;const g=new Uint16Array(OWX*OWY*OWZ);g.set(w);return g}if(d.sz&&d.sz[0]>64)return regrow(unpackWorld(d.w,d.sz[0]*64*d.sz[2]),d.sz[0],d.sz[2]);return growOld(unpackWorld(d.w,64*64*64))}
const W64=64*64*64;
function snapshot(){return{v:4,org:CX,sz:[OWX,OWY,OWZ],ice:S.ice|0,elf:S.elf||null,fire:S.fire|0,fgob:S.fgob||null,i2:S.i2||null,i6:S.i6||null,i3:S.i3||null,frag:S.frag||{},fd:S.fragDone|0,ptl:S.ptl||null,tg:S.tipGiven|0,dex:S.dex||null,ch:S.chal|0,vsm:S.vilSm|0,vil:vilSnap(),w:packWorld(),...(S.worlds&&S.worlds.n?{wn:packWorld(S.worlds.n)}:{}),...(S.worlds&&S.worlds.e?{we:packWorld(S.worlds.e)}:{}),dim:S.dim==='b'?'o':(S.dim||'o'),dragonDead:S.dragonDead|0,set:S.set,slots:packSlots(),furn:S.furn||{},mined:S.mined,t:Math.round(S.t),pos:S.dim==='b'?bossHome():[+PL.x.toFixed(2),+PL.y.toFixed(2),+PL.z.toFixed(2)],seq:MP.seq,boots:S.boots|0,wings:S.wings|0,...lifeSnap(),chests:Object.fromEntries(Object.entries(S.chests||{}).map(([k,a])=>[k,a.map(packQ)])),grow:Object.keys(S.grow||{}),ents:(S.ents||[]).map(e=>({t:e.t,x:+e.x.toFixed(2),y:+e.y.toFixed(2),z:+e.z.toFixed(2),ax:e.ax,dir:e.dir,v:0,vx:0,vz:0,yaw:e.yaw||0})),fx:S.fx||{},notes:S.notes||{},signs:S.signs||{},jukes:S.jukes||{},frames:Object.fromEntries(Object.entries(S.frames||{}).filter(([,v])=>v).map(([k,v])=>[k,packQ(v)])),stands:Object.fromEntries(Object.entries(S.stands||{}).map(([k,v])=>[k,v.map(packQ)])),brew:Object.fromEntries(Object.entries(S.brew||{}).map(([k,v])=>[k,{b:v.b.map(packQ),i:packQ(v.i),f:packQ(v.f),fuel:v.fuel}])),mobs:(S.mobs||[]).filter(m=>MOB[m.t].pass).slice(0,12).map(m=>[m.t,+m.x.toFixed(1),+m.y.toFixed(1),+m.z.toFixed(1)])}}
const packQ=q=>q?[q.k,q.n,...(q.d!=null||q.e||q.c?[q.d??0]:[]),...(q.e||q.c?[q.e||0]:[]),...(q.c?[q.c]:[])]:0,unpackQ=v=>{if(!Array.isArray(v)||!ITEM[v[0]])return null;const q={k:v[0],n:Math.max(1,v[1]|0)};if(ITEM[v[0]].dur)q.d=v[2]||ITEM[v[0]].dur;const e=v[3]&&typeof v[3]==='object'?cleanE(v[3]):null;if(e)q.e=e;if(Array.isArray(v[4]))q.c=v[4].slice(0,27);return q};
function lifeSnap(){return{enchSeed:S.enchSeed|0,hp:+(S.hp??20).toFixed(1),food:S.food??20,sat:+(S.sat??5).toFixed(1),xp:S.xp|0,armor:(S.armor||[]).map(packQ),spawn:S.spawn||null,gm:S.gm==='s'?'s':'c'}}
function lifeLoad(d){S.hp=typeof d.hp==='number'&&d.hp>0?Math.min(20,d.hp):20;S.food=typeof d.food==='number'?clamp(d.food,0,20):20;S.sat=typeof d.sat==='number'?d.sat:5;S.gm=d.gm==='s'?'s':'c';S.xp=d.xp|0;S.armor=[0,1,2,3].map(i=>{const q=unpackQ((d.armor||[])[i]);return q&&ITEM[q.k].kind==='armor'&&ITEM[q.k].part===i?q:null});S.spawn=Array.isArray(d.spawn)&&d.spawn.length===3?d.spawn:null;S.enchSeed=d.enchSeed|0||Math.floor(Math.random()*1e9)}
const LOCAL_KEY='mochi_ob_local';
const loggedIn=()=>NET.mode==='ws'&&G.account&&G.account.key&&!G.guest;
function localWorlds(){try{return JSON.parse(localStorage.getItem(LOCAL_KEY)||'{}')||{}}catch(e){return{}}}
function api(path,body,ms){const base=(typeof wsBase==='function'&&wsBase())||'';return withTimeout(fetch(base+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{}),ms||20000).then(async r=>{let d=null;try{d=await r.json()}catch(e){}if(!r.ok){const e=new Error(String((d&&d.error)||r.status));e.code=(d&&d.error)||r.status;throw e}return d})}
async function listWorlds(){if(loggedIn()){try{return await api('/api/world/list',{id:G.account.id,key:G.account.key})}catch(e){toast('월드 목록을 불러오지 못했어요');return[]}}
 const L=localWorlds();return Object.entries(L).map(([code,w])=>({code,name:w.set&&w.set.name||'월드',t:w.saved||0,local:1,day:Math.floor((w.t||0)/((w.set&&w.set.day)||600))+1}))}
let saving=false;
async function save(quiet){if(!S||!S.owner||saving)return;saving=true;const data=snapshot();S.savedSeq=MP.seq;
 try{if(S.code&&!S.code.startsWith('local')&&loggedIn()){const rr=await api('/api/world/save',{id:G.account.id,key:G.account.key,code:S.code,name:S.set.name,day:dayNo(),data:JSON.stringify(data)},30000);if(rr&&rr.s)S.short=String(rr.s)}
  else{const L=localWorlds();L[S.code]={...data,saved:Date.now()};try{localStorage.setItem(LOCAL_KEY,JSON.stringify(L))}catch(e){if(!quiet)toast('기기 저장 공간이 부족해요')}}
  S.lastSave=Date.now();if(!quiet)toast('월드를 저장했어요')}catch(e){if(!quiet)toast('저장하지 못했어요. 잠시 뒤 다시 저장해요')}finally{saving=false}}
async function createWorld(set){const st=freshWorld(set);if(loggedIn()){try{world=new Uint16Array(WX*WY*WZ);world[idx(CX,CY,CZ)]=B.GRASS;const tmpS=S;S={...st,owner:true};
   const r=await api('/api/world/save',{id:G.account.id,key:G.account.key,name:set.name,day:1,data:JSON.stringify({...snapshot()})},30000);S=tmpS;return r.code}catch(e){S=null;toast(e.code==='max'?'월드는 3개까지 만들 수 있어요':'월드를 만들지 못했어요');return null}}
 const L=localWorlds();const codes=Object.keys(L);if(codes.length>=3){toast('월드는 3개까지 만들 수 있어요');return null}let k=1;while(L['local'+k])k++;const code='local'+k;
 world=new Uint16Array(WX*WY*WZ);world[idx(CX,CY,CZ)]=B.GRASS;const tmpS=S;S={...st,owner:true};MP.seq=0;L[code]={...snapshot(),saved:Date.now()};S=tmpS;localStorage.setItem(LOCAL_KEY,JSON.stringify(L));return code}
async function loadWorld(code){if(code.startsWith('local')){const w=localWorlds()[code];if(!w)throw new Error('none');return{data:w,owner:true}}
 const r=await api('/api/world/load?code='+encodeURIComponent(code),null,30000);return{data:JSON.parse(r.data),owner:loggedIn()&&r.o===G.account.id,ownerNick:r.on,name:r.name,code:r.code||code,s:r.s||''}}
async function deleteWorld(code){if(code.startsWith('local')){const L=localWorlds();delete L[code];localStorage.setItem(LOCAL_KEY,JSON.stringify(L));return}await api('/api/world/delete',{id:G.account.id,key:G.account.key,code})}

// ---------------- 게임 ----------------
const dayNo=()=>Math.floor(S.t/S.set.day)+1;
function nextBlock(){const ph=PHASES[phaseOf(S.mined)],r=Math.random();if(r<.035&&S.mined>3)return B.CHEST;let tot=0;for(const [,w] of ph.p)tot+=w;let k=Math.random()*tot;for(const [n,w] of ph.p){k-=w;if(k<=0)return B[n]}return B.DIRT}
const NSLOT=36,STACK=64;
const stackable=k=>!(ITEM[k]&&(ITEM[k].kind||ITEM[k].pass));
// 새 도구(안 쓴 것 · 마법 없음)는 같은 것끼리 한 칸에 16개까지 쌓여요 (럭키 블록에서 같은 도구가 또 나와도 한 칸)
const TSTACK=16,freshT=q=>q&&!stackable(q.k)&&Object.keys(q).every(k=>k==='k'||k==='n'||k==='d')&&(q.d==null||q.d>=(ITEM[q.k].dur||0)),toolSame=(a,b)=>!!(a&&b&&a.k===b.k&&freshT(a)&&freshT(b));
function cnt(k){if(inf(k))return Infinity;let n=0;for(const s of S.slots)if(s&&s.k===k)n+=s.n;return n}
function addInv(k,n,quiet){if(!ITEM[k])return 0;if(k==='boots')S.boots=1;if(k==='wings')S.wings=1;
 if(stackable(k))for(const s of S.slots){if(n<=0)break;if(s&&s.k===k&&s.n<STACK){const a=Math.min(n,STACK-s.n);s.n+=a;n-=a}}
 else for(const s of S.slots){if(n<=0)break;if(s&&s.k===k&&freshT(s)&&s.n<TSTACK){const a=Math.min(n,TSTACK-s.n);s.n+=a;n-=a}}
 while(n>0){const i=S.slots.findIndex(s=>!s);if(i<0){if(!quiet)toast('가방이 가득 찼어요!');break}const a=Math.min(n,stackable(k)?STACK:TSTACK);S.slots[i]={k,n:a};if(ITEM[k].dur)S.slots[i].d=ITEM[k].dur;n-=a}S.invV++;return n}
function takeInv(k,n,pref){if(inf(k))return true;if(cnt(k)<n)return false;const ord=[...(pref!=null?[pref]:[]),...[...Array(NSLOT).keys()].reverse()];
 for(const i of ord){const s=S.slots[i];if(!s||s.k!==k||n<=0)continue;const a=Math.min(n,s.n);s.n-=a;n-=a;if(s.n<=0)S.slots[i]=null}S.invV++;return true}
function slotsFrom(data){const sl=new Array(NSLOT).fill(null);if(Array.isArray(data.slots)){data.slots.slice(0,NSLOT).forEach((v,i)=>{sl[i]=unpackQ(v)})}
 else if(data.inv){let i=0;const ks=[...(Array.isArray(data.order)?data.order:[]),...Object.keys(data.inv)];const seen=new Set();for(const k0 of ks){const k=k0==='pick1'||k0==='pick2'||k0==='pick3'||k0==='pick4'?k0:k0;if(seen.has(k)||!ITEM[k]||!data.inv[k])continue;seen.add(k);let n=data.inv[k];while(n>0&&i<NSLOT){const a=stackable(k)?Math.min(n,STACK):1;sl[i++]={k,n:a,...(ITEM[k].dur?{d:ITEM[k].dur}:{})};n-=a}}}return sl}
const packSlots=()=>S.slots.map(packQ);
const held=()=>S.slots[S.sel]&&S.slots[S.sel].k;
function heldTier(){const k=held();return k&&ITEM[k]&&ITEM[k].kind==='pick'?ITEM[k].tier:0}
function mineTime(bt){const d=BD[bt];if(!d)return 1;if(d.unb)return 1e9;if(d.minT&&heldTier()<d.minT&&!creative()){if(!S.minW||S.minW<performance.now()){S.minW=performance.now()+2500;toast('빙하는 아주 단단해서 다이아몬드 곡괭이로만 캘 수 있어요 (TNT에는 잘 터져요)')}return 1e9}if(creative())return .05;const need=PICK_NEED[bt]||0,k=held(),it=k&&ITEM[k],right=it&&it.kind&&it.kind===KIND[bt];
 if(right)return d.h/it.tool/(1+.35*ench(S.slots[S.sel],'eff'))/(1+.2*fxLv('haste'));if(need)return d.h*3.2;return d.h}
function wearTool(){const s=S.slots[S.sel];if(!s||s.d==null||creative())return;if(Math.random()>1/(1+ench(s,'unb')))return;s.d--;S.invV++;if(s.d<=0){if(s.n>1){s.n--;s.d=ITEM[s.k].dur;toast(`${ITEM[s.k].n} 하나가 부서졌어요! (${s.n}개 남음)`)}else{S.slots[S.sel]=null;toast(`${ITEM[s.k].n}이(가) 부서졌어요!`)}burstTool()}}
function burstTool(){for(let i=0;i<10;i++)S.parts.push({x:PL.x,y:PL.y+.6,z:PL.z,vx:(Math.random()-.5)*3,vy:2+Math.random()*2,vz:(Math.random()-.5)*3,t:0,c:'#b07a45'})}
const canDrop=bt=>creative()||heldTier()>=(PICK_NEED[bt]||0);
const nearTable=()=>{for(let x=-4;x<=4;x++)for(let y=-2;y<=3;y++)for(let z=-4;z<=4;z++)if(getB(Math.floor(PL.x)+x,Math.floor(PL.y)+y,Math.floor(PL.z)+z)===B.TABLE)return true;return false};
function chestLoot(){const ph=phaseOf(S.mined),pool=[['dirt',4],['plank',4],['stick',3],['coal',3],['sand',4],['iron',2+ph],['gold',1+ph],['glass',3],['leaves',4],['sugar_cane',3],['bone',3],['string',3],['leather',2],['feather',3],['egg',2],['flint',2],['lapis',3],['apple',2],['book',1],['torch',6],['sapling',2],['cocoa',2],['ink_sac',2],['gunpowder',3],['slimeball',2],['redstone',4],['emerald',1],['gold_nugget',6],['iron_nugget',6],['carrot',3],['potato',3],['beet_seeds',3],['pumpkin_seeds',2],['melon_seeds',2],['clay_ball',4],['saddle',1],['name_tag',1],['jukebox_disc',1],['spruce_sapling',2],['birch_sapling',2],['jungle_sapling',2],['acacia_sapling',2],['dark_oak_sapling',2],['dandelion',2],['poppy',2],['red_mushroom',2],['brown_mushroom',2],['cactus',2],['bucket',1],['glass_bottle',3]];if(ph>=7)pool.push(['nether_wart',3],['blaze_rod',2],['glowstone_dust',4],['quartz',4],['magma_cream',2],['ghast_tear',1]);if(ph>=8)pool.push(['ender_pearl',2],['chorus_fruit',4],['obsidian',2]);if(ph>=2)pool.push(['crystal',1]);
 const got=[];for(let i=0;i<3;i++){const [k,n]=pool[Math.floor(Math.random()*pool.length)];const c=1+Math.floor(Math.random()*n);addInv(k,c);got.push(`${ITEM[k].n} ${c}`)}return got.join(', ')}
// 럭키 블록에서 나오는 것 (임시 — 나중에 새로 정할 거예요)
const LUCKY_LOOT=[['crystal',3,'다이아몬드 3개'],['golden_carrot',4,'황금 당근 4개'],['golden_carrot',4,'황금 당근 4개'],['gold',6,'금 6개'],['rainbow',8,'무지개 블록 8개'],['lamp',4,'등불 4개'],['boots',1,'점프 신발 (신발 칸에 신으면 더 높이 뛰어요)'],['wings',1,'깃털 날개 (천천히 떨어져요)'],['pick3',1,'철 곡괭이'],['wind_cape',1,'바람 망토 (갑옷 칸에 입으면 20% 빨라져요)'],['cloud_boots',1,'구름 신발 (신으면 공중에서도 계속 점프해요)'],['magnet_stone',1,'자석 돌 (가방에 있으면 주변 아이템을 끌어와요)']];
function luckyLoot(){const [k,n,txt]=LUCKY_LOOT[Math.floor(Math.random()*LUCKY_LOOT.length)];addInv(k,n);return txt}
function edit(x,y,z,b,fromHost){setB(x,y,z,b);if(MP.on&&MP.host){MP.log.push([++MP.seq,x,y,z,b,DIMS.indexOf(S.dim)]);if(MP.log.length>120)MP.log.shift()}else if(!MP.on)MP.seq++;if(S&&S.grow)worldHooks(x,y,z,b);
 if(x===CX&&y===CY&&z===CZ&&b===0&&S.dim==='o'&&(!MP.on||MP.host))S.regen=S.set.regen?.5:.05}
function canEdit(){return!MP.on||MP.host||S.set.perm==='build'}
function mineDone(x,y,z){const b=getB(x,y,z),d=BD[b];if(!d)return;snd('break',b);const hq0=S.slots[S.sel],silk=ench(hq0,'silk'),fortL=ench(hq0,'fort'),silkK=silk&&Object.keys(ITEM).find(k=>ITEM[k].b===b&&k!=='lucky');const center=x===CX&&y===CY&&z===CZ&&S.dim==='o';
 if(MP.on&&!MP.host)req(x,y,z,0);edit(x,y,z,0);burst(x+.5,y+.5,z+.5,b);wearTool();exhaust(.005);
 if(CROSS.has(getB(x,y+1,z))&&!FLUID.has(getB(x,y+1,z))){const up=getB(x,y+1,z);if(MP.on&&!MP.host)req(x,y+1,z,0);edit(x,y+1,z,0);if(!creative())for(const [k,n] of cropDrops(up))if(n>0)dropAt(k,n,x,y+1,z)}
 if(d.shape==='door'){const oy=d.st&1?y-1:y+1;if(BD[getB(x,oy,z)]&&BD[getB(x,oy,z)].shape==='door')ed(x,oy,z,0)}
 if(BD[b]&&BD[b].shape==='phead'){const f=BD[b].st%6,[a1,b1,c1]=FD[f],bx=x-a1,by=y-b1,bz=z-c1,bb=getB(bx,by,bz);if(BD[bb]&&BD[bb].shape==='piston')ed(bx,by,bz,BD[bb].base+(BD[bb].st&~1))}
 if(BD[b]&&BD[b].shape==='piston'&&(BD[b].st&1)){const [a1,b1,c1]=FD[BD[b].st>>1];if(BD[getB(x+a1,y+b1,z+c1)]&&BD[getB(x+a1,y+b1,z+c1)].shape==='phead')ed(x+a1,y+b1,z+c1,0)}
 if(b===B.SHULKER_BOX){shulkerDrop(x,y,z)}else if(b===B.STORE||invSize(b)){const ck=x+','+y+','+z,a=S.chests[ck];if(a){for(const q of a)if(q)spawnDrop(q.k,q.n,x+.5,y+.5,z+.5,(Math.random()-.5)*2,2.5,(Math.random()-.5)*2,q.d,.3,q.e);delete S.chests[ck]}}
 if(b===B.FURNACE&&S.furn){const fk=x+','+y+','+z,F=S.furn[fk];if(F){for(const q of [F.i,F.f,F.o])if(q)dropAt(q.k,q.n,x,y,z);delete S.furn[fk]}}
 if(b===B.CHEST){const t=chestLoot();floatT(x+.5,y+1,z+.5,'상자: '+t,'#ffe08a');toast('상자에서 '+t+' 얻었어요')}

 else if(b===B.LUCKY){const t=luckyLoot();floatT(x+.5,y+1,z+.5,'럭키! '+t,'#ffd23f');showDialog('럭키 블록!',`${t}이(가) 나왔어요!\n(바람 망토 · 구름 신발 · 자석 돌 같은 신비한 물건도 나와요)`,[{label:'좋아요',main:true}])}
 else if(d.d&&!canDrop(b)){const need=PICK_NEED[b];floatT(x+.5,y+1,z+.5,need>1?`${['','나무','돌','철','다이아몬드'][need]} 곡괭이 이상이 필요해요`:'곡괭이를 들고 캐야 나와요','#ff9a9a')}
 else if(silkK&&!CROSS.has(b)&&!creative()&&![B.STORE,B.FURNACE,B.TABLE,B.BED].includes(b)){dropAt(silkK,1,x,y,z)}
 else if(b===B.SHELF){dropAt('book',3,x,y,z)}
 else if(b===B.LAPIS){dropAt('lapis',4+Math.floor(Math.random()*(5+fortL*2)),x,y,z);addXp(2,x+.5,y+1.2,z+.5)}
 else if(b===B.GRAVEL){if(Math.random()<.1+fortL*.15)dropAt('flint',1,x,y,z);else dropAt('gravel',1,x,y,z)}
 else if(b===B.LEAVES&&held()!=='shears'&&!creative()){const r=Math.random();if(r<.12)dropAt('sapling',1,x,y,z);else if(r<.17)dropAt('apple',1,x,y,z);else if(r<.3)dropAt('stick',1,x,y,z)}
 else if(d.leaf&&b!==B.LEAVES&&held()!=='shears'&&!creative()){const w=LEAF_TYPE(b),r=Math.random();if(r<.08)dropAt(w+'_sapling',1,x,y,z);else if(r<.1&&w==='dark_oak')dropAt('apple',1,x,y,z);else if(r<.13&&w==='jungle')dropAt('cocoa',1,x,y,z);else if(r<.22)dropAt('stick',1,x,y,z)}
 else if(CROSS.has(b)){if(!creative()){const L=d.crop||POP[b]?cropDrops(b):(b===B.TALL_GRASS||b===B.FERN)?(Math.random()<.125?[['seeds',1]]:[]):d.d&&ITEM[d.d]?[[d.d,1]]:[];for(const [k,n] of L)if(n>0)dropAt(k,n,x,y,z)}}
 else if(b===B.MELON){dropAt('melon_slice',3+Math.floor(Math.random()*4),x,y,z)}
 else if(b===B.GRASS){dropAt('dirt',1,x,y,z);if(Math.random()<.2)dropAt('seeds',1,x,y,z)}
 else if(b===B.FARM){dropAt('dirt',1,x,y,z)}
 else if(b===B.BED){dropAt('bed',1,x,y,z);if(S.spawn&&S.spawn+''===[x,y,z]+'')S.spawn=null}
 else if(d.d&&ITEM[d.d]){const ore=[8,9,10,11,B.EMERALD_ORE,B.REDSTONE_ORE,B.NETHER_QUARTZ_ORE].includes(b),fo=ore?Math.floor(Math.random()*(fortL+1)):0,base=(d.dn||1)+(b===B.REDSTONE_ORE||b===B.GLOWSTONE?Math.floor(Math.random()*2):0);if(!creative()||!ITEM[d.d].b)dropAt(d.d,base+fo,x,y,z);const xp={8:1,11:4,16:1,[B.EMERALD_ORE]:5,[B.REDSTONE_ORE]:3,[B.NETHER_QUARTZ_ORE]:3}[b];if(xp)addXp(xp,x+.5,y+1.2,z+.5)}
 if(center){S.mined++;const ph=phaseOf(S.mined);if(ph!==S.ph){S.ph=ph;banner(`새 단계: ${PHASES[ph].n}`,'원블록에서 새로운 블록이 나와요!')}}}
function placeAt(tg){{const k0=held(),i0=k0&&ITEM[k0],tb0=tg&&tg.block?getB(tg.block.x,tg.block.y,tg.block.z):0;
 if(PLANT[k0]&&tg&&tg.block){const C=CROPS[PLANT[k0]],b=tg.block,soil=C.soil||B.FARM;if(tb0===soil&&!getB(b.x,b.y+1,b.z)){if(canEdit()&&takeInv(k0,1,S.sel))ed(b.x,b.y+1,b.z,C.ids[0]);return}if(!i0.food){toast(PLANT[k0]==='wart'?'지옥 사마귀는 영혼 모래 위에 심어요':'씨앗은 괭이로 만든 밭 위에 심어요');return}}
 if(tb0&&!(i0&&i0.kind==='hoe')&&useShape(tg.block.x,tg.block.y,tg.block.z))return;if(i0&&![B.TABLE,B.FURNACE,B.STORE,B.BED,B.ENCHANT,B.ANVIL].includes(tb0)){if(i0.food){eat(k0);return}if(i0.kind==='milk'){S.slots[S.sel]={k:'bucket',n:1};S.invV++;S.fx={};floatT(PL.x,PL.y+1.4,PL.z,'꿀꺽! 시원한 우유','#ffffff');return}if(k0==='bone_meal'){useBoneMeal(tg);return}if(i0.kind==='armor'){const old=S.armor[i0.part];S.armor[i0.part]=S.slots[S.sel];S.slots[S.sel]=old;S.invV++;toast(`${i0.n}을(를) 입었어요`);return}}}
 if(!tg||!tg.block)return;{const tb=getB(tg.block.x,tg.block.y,tg.block.z);if(tb===B.TABLE){openInv('table');return}if(tb===B.FURNACE){openInv('furnace',tg.block.x+','+tg.block.y+','+tg.block.z);return}
  if(tb===B.STORE||tb===B.SHULKER_BOX){openInv('chest',tg.block.x+','+tg.block.y+','+tg.block.z);return}
  if(tb===B.BED){useBed(tg.block.x,tg.block.y,tg.block.z);return}
  if(tb===B.ENCHANT){openInv('enchant',tg.block.x+','+tg.block.y+','+tg.block.z);return}
  if(tb===B.ANVIL){openInv('anvil');return}
  {const key=tg.block.x+','+tg.block.y+','+tg.block.z,sd=BD[tb];if(sd&&sd.shape==='brew'){openInv('brew',key);return}if(tb===B.JUKEBOX){useJukebox(tg.block.x,tg.block.y,tg.block.z);return}if(tb===B.NOTE_BLOCK){playNote(tg.block.x,tg.block.y,tg.block.z);return}
   if(tb===B.ENDER_CHEST){openInv('ender');return}if(sd&&sd.shape==='disp'){openInv('disp',key);return}if(sd&&sd.shape==='hopper'){openInv('hop',key);return}if(sd&&sd.shape==='sign'){editSign(key);return}if(sd&&sd.shape==='panel'&&sd.small){useFrame(tg.block.x,tg.block.y,tg.block.z);return}if(sd&&sd.shape==='stand'){useStand(tg.block.x,tg.block.y,tg.block.z);return}}}
 const k=held(),it=k&&ITEM[k];
 if(it&&it.kind==='hoe'){const b=tg.block,tb=getB(b.x,b.y,b.z);if((tb===B.GRASS||tb===B.DIRT)&&!getB(b.x,b.y+1,b.z)){if(!canEdit())return;if(MP.on&&!MP.host)req(b.x,b.y,b.z,B.FARM);edit(b.x,b.y,b.z,B.FARM);wearTool();burst(b.x+.5,b.y+1,b.z+.5,tb)}else toast('괭이는 흙이나 풀 블록 위를 눌러서 밭을 만들어요');return}
 if(false){const b=tg.block;if(!canEdit()||!takeInv('seeds',1,S.sel))return;if(MP.on&&!MP.host)req(b.x,b.y+1,b.z,B.WHEAT0);edit(b.x,b.y+1,b.z,B.WHEAT0);return}
 if(!it||!it.b){if(it&&!it.kind)toast(`${it.n}은(는) 놓을 수 없어요`);return}
 {const b=tg.block,tb2=getB(b.x,b.y,b.z),td=BD[tb2];if(td&&td.shape==='slab'&&td.base===it.b&&b.n[1]===1){if(canEdit()&&takeInv(k,1,S.sel))ed(b.x,b.y,b.z,td.full);return}}
 const b=tg.block,x=b.x+b.n[0],y=b.y+b.n[1],z=b.z+b.n[2],cur=getB(x,y,z);if(!inW(x,y,z)||(cur&&!soft(cur)&&!FLUID.has(cur)))return;
 if(BD[it.b]&&['dust','rtorch','repeater','rail'].includes(BD[it.b].shape)&&!solidB(getB(x,y-1,z))){toast('블록 위에 놓아요');return}
 const pid=rsPlaceId(it,tg)??shapePlaceId(it,tg,x,y,z);if(pid<0){toast('사다리·덩굴은 블록 옆면에 붙여요');return}const isDoor=BD[pid]&&BD[pid].shape==='door';if(isDoor&&(y+1>=WY||getB(x,y+1,z))){toast('문은 위로 두 칸이 비어 있어야 해요');return}
 if(S.eb&&S.eb.m&&!isDoor&&!CROSS.has(it.b)&&!(BD[pid]&&['dust','rtorch','repeater','rail','sign','bed'].includes(BD[pid].shape))&&!['shulker_box','lucky'].includes(k)){ebStart(k,pid,x,y,z);return}
 if(TAG.sapling.includes(k)&&![B.GRASS,B.DIRT,B.FARM,B.PODZOL].includes(getB(x,y-1,z))){toast('묘목은 흙이나 풀 위에 심어요');return}
 if((TAG.flower||[]).includes(k)||k==='tall_grass'||k==='fern'){if(![B.GRASS,B.DIRT,B.PODZOL,B.FARM].includes(getB(x,y-1,z))){toast('꽃과 풀은 흙이나 풀 위에 심어요');return}}
 if((k==='red_mushroom'||k==='brown_mushroom'||k==='dead_bush')&&!solidB(getB(x,y-1,z)))return;
 if(k==='cactus'&&![B.SAND,B.RED_SAND,B.CACTUS].includes(getB(x,y-1,z))){toast('선인장은 모래 위에 심어요');return}
 if(it.b===B.TORCH&&!solidB(getB(x,y-1,z))){toast('횃불은 블록 위에 놓아요');return}
 if(it.b===B.CANE&&![B.GRASS,B.DIRT,B.SAND,B.CANE].includes(getB(x,y-1,z))){toast('사탕수수는 모래·흙·풀 위에 심어요');return}
 if(!CROSS.has(it.b)&&!BD[it.b].pass&&mobList().some(m=>x+1>m.x-HW&&x<m.x+HW&&z+1>m.z-HW&&z<m.z+HW&&y+1>m.y&&y<m.y+PH))return;
 if(!CROSS.has(it.b)&&!BD[it.b].pass&&x+1>PL.x-HW&&x<PL.x+HW&&z+1>PL.z-HW&&z<PL.z+HW&&y+1>PL.y&&y<PL.y+PH)return;
 if(!canEdit()){toast('이 서버는 구경만 할 수 있어요');return}
 const qP=S.slots[S.sel]&&{...S.slots[S.sel]};if(!takeInv(k,1,S.sel))return;
 if(CROSS.has(cur)){const L=cropDrops(cur);for(const [dk,dn] of L)if(dn>0)dropAt(dk,dn,x,y,z)}ed(x,y,z,pid);snd('place',pid);if(isDoor)ed(x,y+1,z,pid+1);if(k==='shulker_box'&&qP&&qP.c)S.chests[x+','+y+','+z]=[...Array(27).keys()].map(i=>unpackQ(qP.c[i]));if(pid===B.WITHER_SKULL)checkWither(x,y,z);if(FLUID.has(cur))flowQ(x,y,z);if(BD[pid]&&BD[pid].shape==='sign')editSign(x+','+y+','+z)}
function moveSlot(a,b){const sl=S.slots,A=sl[a],Bt=sl[b];if(!A)return;if(Bt&&Bt.k===A.k&&stackable(A.k)){const m=Math.min(A.n,STACK-Bt.n);Bt.n+=m;A.n-=m;if(A.n<=0)sl[a]=null}else{sl[a]=Bt;sl[b]=A}S.invV++}
function craft(){return false}
function banner(a,b){S.banner={a,b,t:2.8}}
function floatT(x,y,z,text,col){S.fl.push({x,y,z,text,col,t:0})}
function burst(x,y,z,b){const d=BD[b],t=d?d.s:3,c=atlasCv.getContext('2d').getImageData((t%AT)*16+7,Math.floor(t/AT)*16+7,1,1).data;for(let i=0;i<8;i++)S.parts.push({x,y,z,vx:(Math.random()-.5)*4,vy:2+Math.random()*3,vz:(Math.random()-.5)*4,t:0,c:`rgb(${c[0]},${c[1]},${c[2]})`})}

// ---------------- 입력 · 움직이기 ----------------
let FOV=1.15,SWING=0,HB={walk:0,bob:0,lit:1};let input={mine:false,tap:false,jump:false,aim:null},fp=false,VW=0,VH=0,dpr=1;
function camVec(){const cp=Math.cos(PL.pitch);return[cp*Math.sin(PL.yaw),Math.sin(PL.pitch),cp*Math.cos(PL.yaw)]}
function camera(){const f=camVec(),tgt=[PL.x,PL.y+.78,PL.z];if(fp){const b=HB.bob;return{eye:[tgt[0]+Math.cos(PL.yaw)*Math.sin(HB.walk*5)*.03*b,tgt[1]+Math.abs(Math.cos(HB.walk*5))*.05*b,tgt[2]-Math.sin(PL.yaw)*Math.sin(HB.walk*5)*.03*b],f,dist:0}}let dist=4.2;for(let d=.3;d<=4.2;d+=.1){if(solidB(getB(Math.floor(tgt[0]-f[0]*d),Math.floor(tgt[1]-f[1]*d),Math.floor(tgt[2]-f[2]*d)))){dist=Math.max(.35,d-.25);break}}
 return{eye:[tgt[0]-f[0]*dist,tgt[1]-f[1]*dist,tgt[2]-f[2]*dist],f,dist}}
function aimDir(cam){if(!input.aim)return cam.f;const f=cam.f,a=VW/VH,t=Math.tan(1.15/2),nx=(input.aim.x/VW)*2-1,ny=1-(input.aim.y/VH)*2;let r=[-f[2],0,f[0]];const rl=Math.hypot(r[0],r[2])||1;r=[r[0]/rl,0,r[2]/rl];
 const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];const d=[f[0]+r[0]*nx*t*a+u[0]*ny*t,f[1]+r[1]*nx*t*a+u[1]*ny*t,f[2]+r[2]*nx*t*a+u[2]*ny*t];const l=Math.hypot(...d);return d.map(v=>v/l)}
function target(cam){const d=aimDir(cam),r=ray(cam.eye,d,9);if(!r)return null;if(Math.hypot(r.x+.5-PL.x,r.y+.5-PL.y-.7,r.z+.5-PL.z)>5.4)return null;return{block:r}}
function wearing(i,k){const a=S.armor&&S.armor[i];return!!(a&&a.k===k)}
function cloudPuff(){for(let i=0;i<8;i++){const a=i/8*Math.PI*2;S.parts.push({x:PL.x+Math.cos(a)*.35,y:PL.y+.05,z:PL.z+Math.sin(a)*.35,vx:Math.cos(a)*1.6,vy:-.4,vz:Math.sin(a)*1.6,t:0,c:'#ffffff'})}snd('puff')}
const hasMagnet=()=>S.slots.some(q=>q&&q.k==='magnet_stone');
// ===== 쉬운 건축 (Effortless Building): 시작 칸 → 끝 칸 두 번 눌러 바닥·벽·선을 한 번에 채워요 =====
const EBN=['끔','바닥','벽','선'],EB_MAX=512;
function ebCycle(){if(!S)return;S.eb=S.eb||{m:0,a:null};if(S.eb.a){S.eb.a=null;toast('시작점을 취소했어요');ebHud();return}S.eb.m=(S.eb.m+1)%EBN.length;ebHud();
 toast(S.eb.m?`쉬운 건축: ${EBN[S.eb.m]} — 블록을 들고 시작 칸에 한 번, 끝 칸에 한 번 눌러요`:'쉬운 건축 꺼짐 (한 칸씩 놓아요)')}
function ebHud(){const b=$('obEB');if(!b||!S)return;const E=S.eb||{m:0};b.classList.toggle('on',!!E.m);b.classList.toggle('arm',!!E.a);const t=$('obEBm');if(t)t.textContent=E.a?'끝 칸!':EBN[E.m]}
function ebStart(k,pid,x,y,z){const E=S.eb;E.a=[x,y,z];E.k=k;E.pid=pid;floatT(x+.5,y+1.3,z+.5,'시작점','#ffe08a');toast(`이제 끝 칸을 겨누고 눌러요 (${EBN[E.m]}) · 건축 버튼을 누르면 취소`);ebHud()}
function ebRegion(A,P,m){let [x0,y0,z0]=A,[x1,y1,z1]=P;
 if(m===1)y1=y0;
 else if(m===2){if(Math.abs(x1-x0)>=Math.abs(z1-z0))z1=z0;else x1=x0}
 else if(m===3){const d=[Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)],ax=d.indexOf(Math.max(...d));if(ax!==0)x1=x0;if(ax!==1)y1=y0;if(ax!==2)z1=z0}
 return[Math.min(x0,x1),Math.min(y0,y1),Math.min(z0,z1),Math.max(x0,x1),Math.max(y0,y1),Math.max(z0,z1)]}
// 겨눈 곳: 바닥은 시작 칸 높이의 평면, 벽·선은 바라보는 쪽에 수직인 평면과 만나는 칸 (허공이어도 돼요)
function ebPoint(cam){const E=S.eb,A=E.a,e=cam.eye,d=aimDir(cam);
 const hitPlane=ax=>{if(Math.abs(d[ax])<1e-4)return null;const t=(A[ax]+.5-e[ax])/d[ax];if(t<=0||t>40)return null;return[0,1,2].map(i=>i===ax?A[ax]:Math.floor(e[i]+d[i]*t))};
 const side=Math.abs(d[0])>Math.abs(d[2])?0:2;
 if(E.m===1)return hitPlane(1);
 if(E.m===2)return hitPlane(side);
 if(E.m===3)return d[1]<-.35?hitPlane(1)||hitPlane(side):hitPlane(side)||hitPlane(1);
 return null}
function ebFinish(){const E=S.eb,P=S.ebP;if(!P){toast('끝 칸이 너무 멀거나 하늘을 보고 있어요');return}
 const [x0,y0,z0,x1,y1,z1]=ebRegion(E.a,P,E.m),k=E.k,pid=E.pid;E.a=null;ebHud();
 if(!canEdit()){toast('이 서버는 구경만 할 수 있어요');return}
 const cells=(x1-x0+1)*(y1-y0+1)*(z1-z0+1);if(cells>EB_MAX){toast(`한 번에 ${EB_MAX}칸까지만 채울 수 있어요 (지금 ${cells}칸)`);return}
 const pass=!!(BD[pid]&&BD[pid].pass),mobs=mobList(),placed=[];let n=0,lack=0;
 for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){if(!inW(x,y,z))continue;const cur=getB(x,y,z);if(cur&&!soft(cur)&&!FLUID.has(cur))continue;
  if(!pass&&(x+1>PL.x-HW&&x<PL.x+HW&&z+1>PL.z-HW&&z<PL.z+HW&&y+1>PL.y&&y<PL.y+PH))continue;
  if(!pass&&mobs.some(m=>x+1>m.x-HW&&x<m.x+HW&&z+1>m.z-HW&&z<m.z+HW&&y+1>m.y&&y<m.y+PH))continue;
  if(!takeInv(k,1)){lack++;continue}if(MP.on){setB(x,y,z,pid);worldHooks(x,y,z,pid);placed.push(x,y,z)}else ed(x,y,z,pid);if(FLUID.has(cur))flowQ(x,y,z);n++}
 if(MP.on&&n)fillSend(x0,y0,z0,x1,y1,z1,pid,lack?placed:null);
 if(n){burst(P[0]+.5,P[1]+.5,P[2]+.5,pid);snd('place',pid)}
 toast(n?`${ITEM[k].n} ${n}칸을 놓았어요${lack?` (블록이 모자라 ${lack}칸은 비웠어요)`:''}`:lack?`${ITEM[k].n}이(가) 없어요`:'채울 빈칸이 없어요')}
function playerStep(dt,cam){if(G.paused||S.dead){PL.walkT=0;return}const f=[Math.sin(PL.yaw),0,Math.cos(PL.yaw)],R=[-Math.cos(PL.yaw),0,Math.sin(PL.yaw)];
 let mx=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,mz=(keys['w']||keys['arrowup']?1:0)-(keys['s']||keys['arrowdown']?1:0)-joy.y;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
if(S.run&&(S.food<=6&&!creative()))S.run=false;const sneak=!!(input.sneak||keys['shift'])&&!S.ride;S.sneakNow=sneak;const running2=(S.run||keys['control'])&&!sneak&&ml>.1&&(S.food>6||creative());S.sprinting=running2;
 if(S.ride){if(S.ride.t==='horse')rideHorse(dt,mx,mz);else rideStep(dt,mx,mz);S.touch={}}else if(glideStep(dt,cam)){S.touch={}}else{
 const TC=touchStep(dt);S.touch=TC;let spk=1;if(TC.web)spk=.2;else if(TC.water||TC.lava)spk=TC.lava?.45:.6;else if(TC.slow)spk=.5;
 spk*=(1+.2*fxLv('speed'))*(1-.15*fxLv('slow'));if(wearing(1,'wind_cape'))spk*=1.2;if(gearSetCount('rb')>=4)spk*=1.15;let sp=(PL.fly&&creative()?(running2?16:10):running2?5.6:sneak?1.3:4.3)*spk*(S.bowC?.45:1),wx=(R[0]*mx+f[0]*mz)*sp,wz=(R[2]*mx+f[2]*mz)*sp;[wx,wz]=iceMove(dt,wx,wz);if(ml>.1){PL.face=Math.atan2(wx,wz);PL.walkT+=dt}else PL.walkT=0;{const mv=ml>.1&&PL.ground;const w0=HB.walk;HB.walk+=mv?dt*(running2?1.4:1):0;if(mv&&!sneak&&Math.floor(w0*5/Math.PI)!==Math.floor(HB.walk*5/Math.PI))snd('step',getB(Math.floor(PL.x),Math.floor(PL.y-.2),Math.floor(PL.z)));HB.bob+=((mv?1:0)-HB.bob)*Math.min(1,dt*8);FOV+=((running2&&ml>.1?1.3:1.15)-FOV)*Math.min(1,dt*6)}
 {const jp=input.jump||(!!keys[' ']&&!PL.sp2);PL.sp2=!!keys[' '];PL.flyTap=(PL.flyTap||0)-dt;if(jp&&creative()&&!S.ride){if(PL.flyTap>0){PL.fly=!PL.fly;PL.flyTap=0;PL.flyOn=0;if(PL.fly){PL.vy=0;toast('날기 켜짐 · 점프=위로 · 웅크리기=아래로 · 점프 두 번 누르면 꺼져요')}else toast('날기 꺼짐')}else PL.flyTap=.45}if(PL.fly&&(!creative()||S.ride))PL.fly=false}
 if(input.jump){input.jumpT=.25;input.jump=false}input.jumpT=(input.jumpT||0)-dt;const spEdge=!!keys[' ']&&!PL.spPrev;PL.spPrev=!!keys[' '];PL.airJT=(PL.airJT||0)-dt;if((keys[' ']||input.jumpT>0)&&PL.ground){PL.vy=(wearing(3,'boots')?10:7.6)+1.6*fxLv('jump');PL.ground=false;input.jumpT=0;exhaust(running2?.2:.05)}
 else if(!PL.ground&&(spEdge||input.jumpT>0)&&PL.airJT<=0&&wearing(3,'cloud_boots')&&!S.ride){PL.vy=Math.max(PL.vy,7.6+1.6*fxLv('jump'));PL.peak=PL.y;input.jumpT=0;PL.airJT=.15;cloudPuff()}
 // 가장자리에서 떨어지지 않게 (웅크리기처럼): 가만히 아래 블록이 없으면 멈춰요
 const ox=PL.x,oz=PL.z;const hit=moveBody(PL,(wx+(PL.kx||0))*dt,0,(wz+(PL.kz||0))*dt);PL.kx=(PL.kx||0)*Math.exp(-6*dt);PL.kz=(PL.kz||0)*Math.exp(-6*dt);if(running2)exhaust(Math.hypot(PL.x-ox,PL.z-oz)*.1);
 if(!PL.fly&&PL.ground&&!keys[' ']&&((!creative()&&safeEdge)||sneak)&&!boxHit(PL.x,PL.y-.05,PL.z)&&!solidUnder(PL.x,PL.y,PL.z)){PL.x=ox;PL.z=oz}
 if(hit&&PL.ground&&ml>.1&&!boxHit(PL.x+wx*.12,PL.y+1.05,PL.z+wz*.12)){PL.vy=7.6;PL.ground=false}
 const wasG=PL.ground,swim=TC.water||TC.lava,climb=TC.ladder;
 if(PL.fly&&creative()){const up=!!(keys[' ']||input.jh);PL.vy=up&&!sneak?9:sneak&&!up?-9:0;PL.peak=PL.y;PL.flyOn=(PL.flyOn||0)+dt}
 else if(swim){PL.vy=Math.max(-2.2,PL.vy-6*dt);if(keys[' ']||input.jumpT>0||(climb&&ml>.1))PL.vy=Math.min(3.2,PL.vy+18*dt);PL.peak=PL.y}
 else if(climb){PL.vy=(keys[' ']||input.jumpT>0||mz>.2)?2.6:Math.max(PL.vy-22*dt,-1.6);PL.peak=PL.y}
 else if(TC.web){PL.vy=Math.max(-1,PL.vy-6*dt);PL.peak=PL.y}
 else if(fxLv('levitate')){PL.vy=2;PL.peak=PL.y}else{const g=S.wings&&PL.vy<0?9:22;PL.vy=Math.max(S.wings?-4:-26,PL.vy-g*dt)}const vyB=PL.vy;moveBody(PL,0,PL.vy*dt,0);if(PL.fly&&PL.ground&&(PL.flyOn||0)>.4&&!(keys[' ']||input.jh)){PL.fly=false;toast('땅에 닿아서 날기가 꺼졌어요')}
 if(PL.ground&&!wasG&&TC.slime&&vyB<-4&&!sneak){PL.vy=-vyB*.8;PL.ground=false;PL.peak=PL.y}
 if(!creative()&&!S.dead){S.envT=(S.envT||0)-dt;if(S.envT<=0){S.envT=.5;if(TC.lava){S.hurtT=0;hurt(4,'lava')}else if(TC.cactus){S.hurtT=0;hurt(1,'cactus')}else if(TC.magma&&!sneak){S.hurtT=0;hurt(1,'magma')}}
  if(TC.headWater&&!fxLv('water_breath')){S.air=Math.max(-1,S.air-dt);if(S.air<=0){S.air=1;S.hurtT=0;hurt(2,'drown')}}else S.air=Math.min(10,S.air+dt*5)}
 if(PL.ground){if(!wasG&&PL.peak!=null){const fd=PL.peak-PL.y-3-fxLv('jump');if(fd>=.5&&!S.wings&&!wearing(3,'cloud_boots')&&!TC.slime&&getB(Math.floor(PL.x),Math.floor(PL.y-.05),Math.floor(PL.z))!==B.HAY){S.hurtT=Math.min(S.hurtT,0);hurt(Math.round(fd),'fall')}}PL.peak=PL.y}else PL.peak=Math.max(PL.peak??PL.y,PL.y);
 if(PL.y<-8){if(creative()){respawnQuiet();toast('원블록 위로 돌아왔어요')}else{S.hurtT=0;S.hp=0;die('void');PL.y=-7;PL.vy=0}}}
 meleeCheck();if(S.dead)return
 const tg=target(cam);S.tg=tg;S.ebP=S.eb&&S.eb.m&&S.eb.a?ebPoint(cam):null;
 S.lastCam=cam;if(input.tap){input.tap=false;SWING=1;const hk=held(),hi=hk&&ITEM[hk],eh=entHit(cam);
  if(S.eb&&S.eb.a)ebFinish();else if(hk==='ender_eye'&&tg&&getB(tg.block.x,tg.block.y,tg.block.z)===B.END_FRAME){useEyeOnFrame(tg.block.x,tg.block.y,tg.block.z)}else if(S.ride)dismount();else if(eh&&eh.t==='crystal'){crystalHit(eh)}else if(eh){S.ride=eh;toast(eh.t==='cart'?'광산 수레에 탔어요 (톡 누르면 내려요)':'보트에 탔어요 (톡 누르면 내려요)')}else if(hi&&hi.ent)placeEnt(hk,tg,cam);else if(hk==='tip_book')openTips();else if(hk==='star_core')useCore();else if(hk==='isl_a')useShard(0);else if(hk==='isl_b')useShard(1);else if(hk==='return_ticket')useTicket();else if(hk==='bow'||hk==='ice_bow')useBow();else if(hi&&hi.kind==='potion'&&!(tg&&BD[getB(tg.block.x,tg.block.y,tg.block.z)]&&BD[getB(tg.block.x,tg.block.y,tg.block.z)].shape==='brew'))drink(hk);else if(hk==='glass_bottle'&&(()=>{const h=rayF(cam.eye,aimDir(cam),6);if(h&&isW(h.b)){takeInv('glass_bottle',1,S.sel);addInv('potion_water',1);floatT(PL.x,PL.y+1.3,PL.z,'물을 담았어요','#7ec8ff');return true}return false})()){}else if(hi&&hi.thr){throwIt(hk,cam)}else if(hi&&hi.kind==='rod')useRod(cam);else if(hk==='bucket'&&!tryAttack(cam,true)){if(!useBucket(cam))placeAt(tg)}else if(hi&&(hi.kind==='wbucket'||hi.kind==='lbucket'))useBucket(cam);else if(hi&&hi.kind==='fire')useFlint(cam);else if(hi&&hi.kind==='firework')useFirework();else if(hi&&hi.kind==='crystal'){if(tg&&[B.OBSIDIAN,B.BEDROCK].includes(getB(tg.block.x,tg.block.y,tg.block.z))&&tg.block.n[1]===1){S.ents.push({id:++S.entId,t:'crystal',x:tg.block.x+.5,y:tg.block.y+1,z:tg.block.z+.5});if(!creative())takeInv(hk,1,S.sel)}else toast('끝 수정은 흑요석 위에 놓아요')}else if(!tryAttack(cam,true))placeAt(tg)}
 if(bowHold(dt)){}else if((input.mine||keys['f'])&&!S.ride&&(()=>{const eh=entHit(cam);if(!eh)return false;if(eh.t==='crystal'){crystalHit(eh);return true}eh.hits=(eh.hits||0)+dt;if(eh.hits>.6){if(MP.on&&!MP.host)eqReq('del',eh.id);eh.gone=true;spawnDrop(eh.t==='cart'?'minecart':'boat',1,eh.x,eh.y+.5,eh.z,0,2,0)}return true})()){PL.mineT=0;PL.mineKey=null}
 else if((input.mine||keys['f'])&&tryAttack(cam)){PL.mineT=0;PL.mineKey=null}
 else if(input.mine||keys['f']){if(tg){const b=tg.block,bt=getB(b.x,b.y,b.z),d=BD[bt],key=b.x+','+b.y+','+b.z;if(d){if(!canEdit()){if(!S.noT||S.noT<=0){toast('이 서버는 구경만 할 수 있어요');S.noT=2}}else{if(PL.mineKey!==key){PL.mineKey=key;PL.mineT=0}if(Math.floor(PL.mineT*4.5)!==Math.floor((PL.mineT+dt)*4.5))snd('dig',bt);PL.mineT+=dt;PL.mineNeed=mineTime(bt);if(SWING<.15)SWING=1;if(PL.mineT>=PL.mineNeed){mineDone(b.x,b.y,b.z);PL.mineT=0;PL.mineKey=null}}}}}
 else{PL.mineT=0;PL.mineKey=null}S.noT=(S.noT||0)-dt}
let safeEdge=true;
function solidUnder(x,y,z){for(const dy of [.05,1.05])for(const dx of [-HW,HW])for(const dz of [-HW,HW])if(getB(Math.floor(x+dx),Math.floor(y-dy),Math.floor(z+dz)))return true;return false}
function respawn(){let y=CY+1;while(getB(CX,y,CZ)&&y<WY-2)y++;Object.assign(PL,{x:CX+.5,y,z:CZ+.5,vy:0});
 if(S.set.mode==='survival'&&!S.set.keep){S.slots=new Array(NSLOT).fill(null);S.invV++;toast('떨어져서 가진 물건을 모두 잃었어요');}else toast('떨어졌어요! 원블록 위로 돌아왔어요')}
function step(dt){if(!MP.on||MP.host){S.t+=dt}else S.t+=dt;
 const d=dayNo();if(d!==S.day){if(S.day&&d>S.day){banner(`${d}일째`,'하루가 지났어요!');if(S.set.mode==='survival'&&G.rec)G.rec('oneblock',d,S.set.name);if(S.owner)save(true)}S.day=d}
 if(S.regen>0&&S.dim==='o'){S.regen-=dt;if(S.regen<=0&&!getB(CX,CY,CZ)){const insideP=Math.abs(PL.x-(CX+.5))<.8&&PL.y>CY-.9&&PL.y<CY+1&&Math.abs(PL.z-(CZ+.5))<.8;if(insideP)PL.y=CY+1.01;edit(CX,CY,CZ,nextBlock())}}
 lifeStep(dt);dropStep(dt);orbStep(dt);wxStep(dt);mobStep(dt);arrowStep(dt);elfStep(dt);fireTick(dt);isle2Tick(dt);isle3Tick(dt);fragTick(dt);isle5Tick(dt);tipTick();i6Tick(dt);vilTick(dt);bfxStep(dt);drawIceHud();sandStep(dt);growStep(dt);flowStep(dt);tntStep(dt);fishStep(dt);rsStep(dt);entStep(dt);portalStep(dt);if((S.bcTT=(S.bcTT||0)-dt)<=0){S.bcTT=1;beaconStep()}fxStep(dt);brewStep(dt);if(panelKind==='obinv'&&S.ui&&S.ui.kind==='brew'&&!DR&&(furnRT-=dt)<=0){furnRT=.25;renderInv()}if((S.plT=(S.plT||0)-dt)<=0){S.plT=.2;plateStep()}for(const T of S.timers)if((T.t-=dt)<=0){T.done=1;T.fn()}S.timers=S.timers.filter(T=>!T.done);if(S.sleep)S.sleep=Math.max(0,S.sleep-dt);if(S.shake)S.shake=Math.max(0,S.shake-dt);
 furnStep(dt);if(panelKind==='obinv'&&S.ui&&S.ui.kind==='furnace'&&!DR&&(furnRT-=dt)<=0){furnRT=.25;renderInv()}if(panelKind!=='obinv'&&(S.hold||S.grid.some(Boolean)||S.encQ||S.anv[0]||S.anv[1]))returnGrid();
 for(const p of S.parts){p.t+=dt;p.vy-=14*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}S.parts=S.parts.filter(p=>p.t<.8);if(S.parts.length>240)S.parts.splice(0,S.parts.length-240);
 for(const f of S.fl)f.t+=dt;S.fl=S.fl.filter(f=>f.t<1.4);if(S.banner){S.banner.t-=dt;if(S.banner.t<=0)S.banner=null}
 if(S.owner&&Date.now()-(S.lastSave||0)>(MP.on?15000:45000))save(true)}

// ================= 살아남기 (마크처럼): 체력 · 배고픔 · 경험치 · 떨어진 물건 · 동물과 몬스터 · 농사 · 나무 · 모래 =================
const creative=()=>S.set.mode==='creative'&&S.gm!=='s';
// 크리에이티브에서는 블록과 쌓을 수 있는 모든 아이템이 무한이에요 (제작 재료도)
const inf=k=>creative()&&ITEM[k]&&(ITEM[k].b||stackable(k));
const DIFF_I=()=>({peace:0,easy:1,normal:2})[S.set.diff]??1;
const xpNeed=l=>l<16?2*l+7:l<31?5*l-38:9*l-158;
function xpLevel(){let p=S.xp|0,l=0;while(p>=xpNeed(l)){p-=xpNeed(l);l++}return{l,f:p/xpNeed(l)}}
function addXp(n,x,y,z){if(n<=0||creative())return;if(x!=null&&!S.dead&&S.orbs){spawnOrbs(n,x,y-.7,z);return}const a=xpLevel().l;S.xp=(S.xp|0)+n;const b=xpLevel().l;if(b>a){banner(`레벨 ${b}!`,'경험치가 모여서 레벨이 올랐어요');snd('level')}}
function armorDef(){let d=0;for(const a of S.armor||[])if(a)d+=ITEM[a.k].def;return d}
function exhaust(n){if(creative()||S.set.diff==='peace'||S.dead)return;S.exh+=n;while(S.exh>=4){S.exh-=4;if(S.sat>0)S.sat=Math.max(0,S.sat-1);else S.food=Math.max(0,S.food-1)}}
function hurt(n,why,kx,kz){if(creative()||S.dead||n<=0||S.hurtT>0)return;if(fxLv('fire_res')&&['lava','magma','fire','blaze','ghast'].includes(why))return;S.hurtT=.5;snd('hurt');
 if(why!=='fall'&&why!=='void'&&why!=='starve'){const D=armorDef();n=n*(1-Math.min(20,D)/25);let pr=0;for(const a of S.armor)pr+=ench(a,'prot');n*=1-Math.min(.8,pr*.04);for(let i=0;i<4;i++){const a=S.armor[i];if(a&&a.d!=null&&Math.random()<=1/(1+ench(a,'unb'))){a.d--;if(a.d<=0){S.armor[i]=null;toast(`${ITEM[a.k].n}이(가) 부서졌어요!`)}}}S.invV++}
 if(why==='fall')n=Math.round(n*(1-.12*ench(S.armor[3],'feath')));
 if(held()==='shield'&&!['fall','void','starve'].includes(why)){n*=.33;wearTool();floatT(PL.x,PL.y+1.5,PL.z,'방패로 막았어요!','#cfe3ff')}if(n<=0){S.hurtT=0;return}
 S.hp=Math.max(0,S.hp-n);S.flash=.4;exhaust(.1);
 if(kx!=null){PL.kx=kx*6;PL.kz=kz*6;PL.vy=Math.max(PL.vy,4.5);PL.ground=false}
 if(S.hp<=0)die(why)}
const DEATH={lava:'용암에 빠졌어요',cactus:'선인장에 찔렸어요',magma:'마그마 블록 위에서 데었어요',drown:'물에 빠졌어요',archer:'뼈 궁수의 화살에 맞았어요',spider:'털거미에게 당했어요',fall:'높은 곳에서 떨어졌어요',void:'섬 밖으로 떨어졌어요',starve:'너무 배가 고팠어요',slime:'밤 슬라임에게 당했어요',boom:'펑 모찌가 터졌어요',pvp:'친구에게 당했어요'};
function die(why){if(S.dead)return;S.dead=true;input.mine=false;PL.kx=PL.kz=0;const keep=S.set.keep;let lost=0;
 if(!keep){for(const q of [...S.slots,...S.armor]){if(!q)continue;lost++;if(why!=='void')spawnDrop(q.k,q.n,PL.x,PL.y+.6,PL.z,(Math.random()-.5)*5,3,(Math.random()-.5)*5,q.d,1.5,q.e)}
  S.slots=new Array(NSLOT).fill(null);S.armor=[null,null,null,null];S.xp=Math.floor((S.xp|0)*.3);S.invV++}
 $('obDeadWhy').textContent=why==='pvp'&&S.lastHitBy?`${S.lastHitBy}님에게 당했어요`:DEATH[why]||'쓰러졌어요';$('obDeadInfo').textContent=keep?'가진 물건은 그대로 있어요 (월드 설정: 물건 그대로)':lost?(why==='void'?'가진 물건을 모두 잃었어요':'가진 물건이 쓰러진 자리에 떨어졌어요. 빨리 가서 주워요!'):'';
 $('obDead').style.display='flex'}
function reborn(){if(S.dim!=='o')respawnQuiet();$('obDead').style.display='none';S.dead=false;S.hp=20;S.food=20;S.sat=5;S.exh=0;S.hurtT=1;
 const sp=S.spawn;if(sp&&getB(sp[0],sp[1],sp[2])===B.BED){Object.assign(PL,{x:sp[0]+.5,y:sp[1]+1,z:sp[2]+.5,vy:0});if(boxHit(PL.x,PL.y,PL.z))respawnQuiet()}
 else{if(sp){S.spawn=null;toast('침대가 없어져서 원블록에서 다시 태어났어요')}respawnQuiet()}PL.peak=PL.y}
function lifeStep(dt){S.hurtT-=dt;S.bowT=(S.bowT||0)-dt;S.flash=Math.max(0,(S.flash||0)-dt);S.atkT=(S.atkT||0)-dt;S.mobAtk=(S.mobAtk||0)-dt;if(S.dead||creative())return;
 S.regT=(S.regT||0)+dt;
 if(S.set.diff==='peace'){if(S.regT>=1){S.regT=0;if(S.hp<20)S.hp=Math.min(20,S.hp+1);if(S.food<20)S.food++}return}
 if(S.food>=18&&S.hp<20){if(S.regT>=(S.food>=20&&S.sat>0?.5:4)){S.regT=0;S.hp=Math.min(20,S.hp+1);exhaust(6)}}
 else if(S.food<=0){if(S.regT>=4){S.regT=0;if(S.hp>(S.set.diff==='normal'?1:10)){S.hurtT=0;hurt(1,'starve')}}}
 else S.regT=0}
function eat(k){const it=ITEM[k];if(creative()){toast('크리에이티브에서는 배가 고프지 않아요');return}if(S.food>=20&&!it.heal){toast('배가 불러서 더 못 먹어요');return}
 if(!takeInv(k,1,S.sel))return;snd('eat');S.food=Math.min(20,S.food+it.food);S.sat=Math.min(S.food,S.sat+it.food*1.2);if(it.poison&&Math.random()<(k==='pufferfish'?1:.6))S.fx.poison={t:k==='pufferfish'?20:5,lv:k==='pufferfish'?2:1};if(it.hunger&&Math.random()<.8)S.fx.hunger={t:30,lv:1};if(k==='golden_apple')S.fx.regen={t:5,lv:2};eatSpecial(k);if(it.tele){for(let i=0;i<16;i++){const X=Math.floor(PL.x+(Math.random()-.5)*16),Z=Math.floor(PL.z+(Math.random()-.5)*16);let Y=Math.floor(PL.y)+8;while(Y>0&&!solidB(getB(X,Y,Z)))Y--;if(Y>0&&!boxHit(X+.5,Y+1,Z+.5)){Object.assign(PL,{x:X+.5,y:Y+1,z:Z+.5,vy:0});PL.peak=PL.y;break}}}if(it.bowl)addInv('bowl',1);
 if(it.heal){S.hp=Math.min(20,S.hp+it.heal);floatT(PL.x,PL.y+1.7,PL.z,`체력 +${it.heal}`,'#ff8a9a')}
 for(let i=0;i<8;i++)S.parts.push({x:PL.x,y:PL.y+.7,z:PL.z,vx:(Math.random()-.5)*2,vy:1+Math.random()*2,vz:(Math.random()-.5)*2,t:0,c:it.c});floatT(PL.x,PL.y+1.4,PL.z,`냠냠! 배부름 +${it.food}`,'#ffd08a')}
// ---------- 떨어진 물건 ----------
const iconImgs={};function iconImg(k){let i=iconImgs[k];if(!i){i=new Image();i.src=icon(k);iconImgs[k]=i}return i}
function spawnDrop(k,n,x,y,z,vx,vy,vz,d,wait,e){if(!ITEM[k]||n<=0)return;S.drops.push({k,n,d,e,x,y,z,vx:vx||0,vy:vy==null?2:vy,vz:vz||0,t:0,wait:wait==null?.3:wait});if(S.drops.length>150)S.drops.shift()}
function dropAt(k,n,x,y,z){spawnDrop(k,n,x+.5,y+.4,z+.5,(Math.random()-.5)*2,2.5,(Math.random()-.5)*2)}
function throwOut(q,n){if(!q)return;const f=camVec(),c=Math.hypot(f[0],f[2])||1;spawnDrop(q.k,n||q.n,PL.x+f[0]/c*.4,PL.y+.9,PL.z+f[2]/c*.4,f[0]/c*4.5,2.8,f[2]/c*4.5,q.d,2,q.e);if(q.c)S.drops[S.drops.length-1].c=q.c;if(MP.on)twShare(S.drops[S.drops.length-1])}
// 친구 서버: 던진 물건은 모두에게 보이고, 먼저 주운 사람이 가져가요
function twShare(D){if(!D)return;D.sid=MP.me+':'+(++MP.tws);D.sh=1;twEv(['a',D.sid,D.k,D.n,D.d??null,D.e||null,+D.x.toFixed(2),+D.y.toFixed(2),+D.z.toFixed(2),+D.vx.toFixed(2),+D.vy.toFixed(2),+D.vz.toFixed(2),DIMS.indexOf(S.dim),D.c||null])}
function twEv(e){e.push(Date.now());MP.tw.push(e);MP.twSeen.add(e[0]+e[1]+(e[0]==='u'?':'+e[2]:''));while(MP.tw.length>30)MP.tw.shift();MP.sendT=0}
function twRecv(L){const now=Date.now();for(const e of L){if(!Array.isArray(e)||typeof e[1]!=='string')continue;const key=e[0]+e[1]+(e[0]==='u'?':'+e[2]:'');if(MP.twSeen.has(key))continue;MP.twSeen.add(key);if(MP.twSeen.size>600)MP.twSeen=new Set([...MP.twSeen].slice(-300));
  if(e[0]==='a'){if(MP.twGone.has(e[1])||!ITEM[e[2]]||(DIMS[e[12]|0]||'o')!==S.dim)continue;const n=Math.max(1,Math.min(64,e[3]|0));spawnDrop(e[2],n,+e[6],+e[7],+e[8],+e[9]||0,+e[10]||0,+e[11]||0,e[4]==null?undefined:+e[4],.6,e[5]&&typeof e[5]==='object'?e[5]:undefined);const D=S.drops[S.drops.length-1];if(D){D.sid=e[1];D.sh=1;if(e[13])D.c=e[13];D.t=Math.min(1.5,(now-(+e[14]||now))/1000)}}
  else if(e[0]==='r'){MP.twGone.add(e[1]);for(const D of S.drops)if(D.sid===e[1])D.gone=true}
  else if(e[0]==='u'){for(const D of S.drops)if(D.sid===e[1])D.n=Math.max(1,e[2]|0)}}
 if(MP.twGone.size>300)MP.twGone=new Set([...MP.twGone].slice(-150))}
function roomFor(k){if(!stackable(k))return S.slots.some(s=>!s||(s.k===k&&freshT(s)&&s.n<TSTACK));return S.slots.some(s=>!s||(s.k===k&&s.n<STACK))}

// ===== 경험치 구슬: 초록 구슬이 튀어나와서 가까이 가면 빨려 들어와요 =====

// ===== 소리: 블록 재질마다 다른 캐기·놓기·발소리 (직접 만든 소리예요) =====
let SAC=null,SNB=null,SMG=null,NAMEOF=null;const sndLast={};
function sac(){if(SAC)return SAC.state==='suspended'?(SAC.resume().catch(()=>{}),SAC):SAC;try{SAC=new(window.AudioContext||window.webkitAudioContext)();SMG=SAC.createGain();SMG.gain.value=.42;SMG.connect(SAC.destination);const n=SAC.sampleRate,bf=SAC.createBuffer(1,n,n),d=bf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;SNB=bf}catch(e){SAC=null}return SAC}
function matOf(b){const d=BD[b];if(!d||!b)return null;if(d.fluid)return null;if(!NAMEOF){NAMEOF={};for(const k in ITEM){const it=ITEM[k];if(it.b!=null&&NAMEOF[it.b]==null)NAMEOF[it.b]=k}}const k=NAMEOF[b]||'';
 if(d.leaf||CROSS.has(b))return'grass';if(/glass|ice|pane|lantern|beacon/.test(k))return'glass';if(/wool|carpet|bed|banner/.test(k))return'cloth';if(/gravel/.test(k))return'gravel';if(/^sand$|red_sand|soul_sand|concrete_powder/.test(k))return'sand';if(/snow/.test(k))return'snow';
 if(/iron_block|gold_block|dia_block|emerald_block|anvil|netherite|copper|rail|hopper|cauldron/.test(k))return'metal';const t=KIND[b];return t==='axe'?'wood':t==='shovel'?'dirt':'stone'}
const SMAT={stone:{f:1700,q:1.4,d:.07,lp:0,v:.8,th:0},wood:{f:520,q:1.6,d:.09,lp:0,v:.9,th:170},dirt:{f:700,q:.7,d:.11,lp:1,v:.8,th:0},grass:{f:1100,q:.6,d:.1,lp:1,v:.7,th:0},sand:{f:3000,q:.5,d:.13,lp:0,v:.55,th:0},gravel:{f:1300,q:.8,d:.12,lp:0,v:.8,th:0},snow:{f:900,q:.5,d:.12,lp:1,v:.5,th:0},cloth:{f:500,q:.5,d:.1,lp:1,v:.45,th:0},glass:{f:3200,q:3,d:.05,lp:0,v:.6,th:0,ring:2400},metal:{f:2400,q:5,d:.09,lp:0,v:.6,th:0,ring:1300}};
function noiseHit(a,t,m,vol,dur,rate){const n=a.createBufferSource();n.buffer=SNB;n.playbackRate.value=rate||1;const f=a.createBiquadFilter();f.type=m.lp?'lowpass':'bandpass';f.frequency.value=m.f*(rate||1);f.Q.value=m.q;const g=a.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);n.connect(f);f.connect(g);g.connect(SMG);n.start(t,Math.random()*.5);n.stop(t+dur+.02)}
function tone(a,t,f0,f1,dur,vol,type){const o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(SMG);o.start(t);o.stop(t+dur+.02)}
function snd(kind,b,x,y,z){const now=performance.now();if(sndLast[kind]&&now-sndLast[kind]<(kind==='step'?120:kind==='orb'?50:30))return;sndLast[kind]=now;
 let vol=1;if(x!=null&&kind!=='thunder'){const d=Math.hypot(x-PL.x,y-PL.y,z-PL.z);if(d>16)return;vol=Math.max(.15,1-d/16)}
 const a=sac();if(!a||!SNB)return;const t=a.currentTime+.005,mt=b!=null?matOf(b):null,M=SMAT[mt]||SMAT.stone,r=.9+Math.random()*.2;
 if(kind==='dig'||kind==='break'||kind==='place'||kind==='step'){if(b!=null&&!mt)return;const big=kind==='break'?1.6:kind==='place'?1.2:kind==='step'?.45:.8,dur=M.d*(kind==='break'?1.8:kind==='step'?.8:1);
  noiseHit(a,t,M,M.v*big*.5*vol,dur,r);if(kind==='break'||kind==='place')noiseHit(a,t+.035,M,M.v*big*.3*vol,dur*.8,r*.85);if(M.th)tone(a,t,M.th*r,M.th*.6,.08,.25*big*vol,'triangle');if(M.ring&&kind!=='step')tone(a,t,M.ring*r,M.ring*.97,kind==='break'?.25:.08,.08*big*vol,'triangle');
  if(kind==='break'&&mt==='glass')for(let i=0;i<4;i++)tone(a,t+i*.03,2600+Math.random()*1800,2000,.12,.05*vol,'triangle');return}
 if(kind==='pop'){tone(a,t,600*r,1300*r,.07,.22*vol);return}
 if(kind==='orb'){const f=1500+Math.random()*900;tone(a,t,f,f*1.02,.12,.12*vol);tone(a,t+.02,f*1.5,f*1.5,.1,.06*vol);return}
 if(kind==='level'){[523,659,784,1047].forEach((f,i)=>tone(a,t+i*.09,f,f,.2,.14,'triangle'));return}
 if(kind==='hurt'){tone(a,t,260,150,.16,.3,'square');noiseHit(a,t,{f:500,q:.7,lp:1},.25,.1);return}
 if(kind==='hit'){noiseHit(a,t,{f:400,q:.8,lp:1},.5*vol,.09);tone(a,t,180,90,.08,.25*vol,'triangle');return}
 if(kind==='eat'){for(let i=0;i<3;i++)noiseHit(a,t+i*.09,{f:1800,q:1.2},.3,.05,1+Math.random()*.3);return}
 if(kind==='boom'){noiseHit(a,t,{f:300,q:.5,lp:1},1.2*vol,.9,.6);tone(a,t,90,30,.6,.5*vol);return}
 if(kind==='puff'){noiseHit(a,t,{f:1400,q:.5,lp:1},.25,.18);return}
 if(kind==='thunder'){noiseHit(a,t,{f:180,q:.4,lp:1},1.3*vol+.3,2.2,.35);noiseHit(a,t+.15,{f:120,q:.4,lp:1},.9,2.6,.25);return}
 if(kind==='splash'){noiseHit(a,t,{f:1600,q:.4,lp:1},.4*vol,.3,.8);return}}

// ===== 날씨: 비·천둥·눈 (게임 시간으로 정해져서 같이 하는 친구도 같은 날씨를 봐요) =====
function wxHash(n){let h=(n*374761393+((S.set.name||'').length*668265263))|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296}
function wxNow(){if(S.dim!=='o')return 0;if(S.wxForce!=null)return S.wxForce;const seg=Math.floor(S.t/(S.set.day*.6)),h=wxHash(seg+11);return h<.09?2:h<.3?1:0}
let rainSrc=null,rainGain=null,rainCols={};
function wxStep(dt){const w=wxNow(),tgt=w?1:0,prev=S.wxLast;S.rainK=(S.rainK||0)+(tgt-(S.rainK||0))*Math.min(1,dt*.35);if(S.rainK<.005)S.rainK=0;S.thunder=w===2;
 if(prev!=null&&w!==prev&&S.dim==='o'){if(w===2)toast('천둥 번개가 쳐요! (낮에도 몬스터가 나올 수 있어요)');else if(w===1&&!prev)toast(snowy()?'눈이 내려요':'비가 내려요');else if(!w)toast('날이 개었어요')}S.wxLast=w;
 // 번개
 S.flashW=Math.max(0,(S.flashW||0)-dt*2.5);if(S.bolt){S.bolt.t-=dt;if(S.bolt.t<=0)S.bolt=null}
 if(S.thunder&&S.rainK>.6&&Math.random()<dt/9){const a=Math.random()*Math.PI*2,r=6+Math.random()*22,X=PL.x+Math.sin(a)*r,Z=PL.z+Math.cos(a)*r;let Y=WY-1;while(Y>0&&!solidB(getB(Math.floor(X),Y,Math.floor(Z))))Y--;
  const pts=[];let x=X,z=Z;for(let yy=WY+30;yy>Y+1;yy-=4){pts.push([x,yy,z]);x+=(Math.random()-.5)*2.2;z+=(Math.random()-.5)*2.2}pts.push([X,Y+1,Z]);S.bolt={pts,t:.35};S.flashW=1;setTimeout(()=>snd('thunder',null,X,Y,Z),Math.min(2500,r*45))}
 // 빗소리
 const exp=S.dim==='o'?Math.min(1,LSk(Math.floor(PL.x),Math.floor(PL.y+1),Math.floor(PL.z))/15):0,want=S.rainK*(.25+.75*exp)*(snowy()?.25:1);
 if(want>.01&&!rainSrc){const a=sac();if(a&&SNB){rainSrc=a.createBufferSource();rainSrc.buffer=SNB;rainSrc.loop=true;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=1400;rainGain=a.createGain();rainGain.gain.value=0;rainSrc.connect(f);f.connect(rainGain);rainGain.connect(SMG);rainSrc.start()}}
 if(rainGain)rainGain.gain.value=want*.22;if(rainSrc&&want<=.01&&S.rainK===0){try{rainSrc.stop()}catch(e){}rainSrc=null;rainGain=null}}
function snowy(){const X=Math.floor(PL.x),Z=Math.floor(PL.z);for(let y=Math.min(WY-1,Math.floor(PL.y)+1);y>Math.max(0,Math.floor(PL.y)-4);y--){const b=getB(X,y,Z);if(b){const k=matOf(b);return k==='snow'||b===B.ICE}}return false}
function colTop(x,z){const k=x*1000+z;let c=rainCols[k];if(c&&performance.now()-c[1]<1500)return c[0];let y=WY-1;while(y>=0&&!getB(x,y,z))y--;rainCols[k]=[y,performance.now()];return y}
function drawRain(x,m,cam){if(!S.rainK||S.dim!=='o')return;const now=performance.now()/1000,e=cam.eye,sn=snowy(),N=Math.round((sn?260:520)*S.rainK),K=VH/(2*Math.tan(FOV/2)),fx=Math.floor(e[0]),fz=Math.floor(e[2]);
 x.lineWidth=1.6;x.strokeStyle=`rgba(160,185,235,${.6*S.rainK})`;x.fillStyle=`rgba(255,255,255,${.95*S.rainK})`;x.beginPath();
 for(let i=0;i<N;i++){const ox=((i*.7548776662)%1)*22-11,oz=((i*.5698402910)%1)*22-11,px=fx+ox,pz=fz+oz;if(Math.abs(ox)<.6&&Math.abs(oz)<.6)continue;const top=colTop(Math.floor(px),Math.floor(pz));
  const sp=sn?2:15,ph=(i*.6180339)%1,fall=(now*sp+ph*20)%20,yy=e[1]+10-fall;if(yy<=top+1)continue;
  if(sn){const s2=project(m,[px+Math.sin(now*.8+i)*.4,yy,pz+Math.cos(now*.7+i)*.4]);if(!s2||s2[2]>16)continue;const r=Math.max(2,.09*K/s2[2]);x.fillRect(s2[0]-r/2,s2[1]-r/2,r,r);continue}
  const a2=project(m,[px,yy,pz]),b2=project(m,[px+.06,yy-1.1,pz]);if(!a2||!b2||a2[2]>16)continue;x.moveTo(a2[0],a2[1]);x.lineTo(b2[0],b2[1])}
 if(!sn)x.stroke();
 if(S.bolt){x.strokeStyle='rgba(235,240,255,.95)';x.lineWidth=3;x.beginPath();let f=true;for(const p of S.bolt.pts){const s2=project(m,p);if(!s2){f=true;continue}if(f){x.moveTo(s2[0],s2[1]);f=false}else x.lineTo(s2[0],s2[1])}x.stroke()}
 if(S.flashW>0){x.fillStyle=`rgba(230,235,255,${S.flashW*.35})`;x.fillRect(0,0,VW,VH)}}
function spawnOrbs(n,x,y,z){const c=Math.min(n,6);let left=n;for(let i=0;i<c;i++){const v=i===c-1?left:Math.max(1,Math.floor(n/c));left-=v;S.orbs.push({x,y:y+.3,z,vx:(Math.random()-.5)*2.4,vy:2.5+Math.random()*2,vz:(Math.random()-.5)*2.4,v,t:0,ph:Math.random()*7})}if(S.orbs.length>80)S.orbs.splice(0,S.orbs.length-80)}
function orbStep(dt){if(!S.orbs)return;const sol=(x,y,z)=>solidB(getB(Math.floor(x),Math.floor(y),Math.floor(z)));
 for(let i=S.orbs.length-1;i>=0;i--){const o=S.orbs[i];o.t+=dt;const dx=PL.x-o.x,dy=PL.y+.5-o.y,dz=PL.z-o.z,d=Math.hypot(dx,dy,dz);
  if(!S.dead&&o.t>.4&&d<7){const a=Math.min(24,(7-d)*5);o.vx+=dx/d*a*dt;o.vy+=dy/d*a*dt;o.vz+=dz/d*a*dt;o.vx*=Math.exp(-2*dt);o.vz*=Math.exp(-2*dt)}
  o.vy-=(d<7&&o.t>.4?3:12)*dt;
  if(!sol(o.x+o.vx*dt,o.y,o.z))o.x+=o.vx*dt;else o.vx*=-.4;if(!sol(o.x,o.y,o.z+o.vz*dt))o.z+=o.vz*dt;else o.vz*=-.4;
  const ny=o.y+o.vy*dt;if(o.vy<0&&sol(o.x,ny,o.z)){o.y=Math.floor(ny)+1;o.vy=0;o.vx*=Math.exp(-6*dt);o.vz*=Math.exp(-6*dt)}else o.y=ny;
  if(!S.dead&&o.t>.4&&d<.8){S.orbs.splice(i,1);addXp(o.v);snd('orb');continue}
  if(o.t>300||o.y<-10)S.orbs.splice(i,1)}}
// 어두운 곳의 아이템 그림: 밝기 8단계로 미리 만들어 두어요
const darkC={};function darkIcon(k,img,L){const lv=Math.max(0,Math.min(8,Math.round(L*8)));if(lv>=8)return img;const key=k+'|'+lv;let c=darkC[key];if(!c){c=document.createElement('canvas');c.width=img.naturalWidth||32;c.height=img.naturalHeight||32;const g=c.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(0,0,0,${1-lv/8})`;g.fillRect(0,0,c.width,c.height);darkC[key]=c}return c}
function drawOrbs(x,m){if(!S.orbs||!S.orbs.length)return;const K=VH/(2*Math.tan(FOV/2)),now=performance.now()/1000;
 for(const o of S.orbs){const s2=project(m,[o.x,o.y+.12,o.z]);if(!s2||s2[2]>30)continue;const sz=Math.min(18,Math.max(3,(.11+Math.min(o.v,7)*.01)*K/s2[2])),pu=.5+.5*Math.sin(now*6+o.ph);
  x.fillStyle=`rgb(${Math.round(150+80*pu)},255,${Math.round(40+30*pu)})`;x.fillRect(s2[0]-sz/2,s2[1]-sz/2,sz,sz);x.fillStyle='rgba(60,120,0,.9)';x.fillRect(s2[0]-sz/2,s2[1]+sz/2-sz/4,sz,sz/4);x.fillStyle='#fff';x.fillRect(s2[0]-sz/4,s2[1]-sz/4,sz/4,sz/4)}}
// ===== 떨어진 블록은 작은 3D 블록으로 빙글빙글 돌아요 =====
let dropBuf=null;const isCube=k=>{const it=ITEM[k];if(!it||it.b==null)return false;const d=BD[it.b];return!!d&&!d.shape&&!d.fluid&&!CROSS.has(it.b)};
function drawDrops3D(m,cam,sk){const v=[],now=performance.now()/1000;
 for(const q of S.drops){if(!isCube(q.k))continue;const d=BD[ITEM[q.k].b],X=Math.floor(q.x),Y=Math.floor(q.y+.2),Z=Math.floor(q.z),ls=LSk(X,Y,Z)/15,lb=Math.max(LBk(X,Y,Z),HB.hl?HB.hl-Math.hypot(q.x-PL.x,q.y-PL.y-1,q.z-PL.z):0)/15;
  const cnt=q.n>32?3:q.n>1?2:1;for(let c=0;c<cnt;c++){const a=now*1.6+q.x*3.1+q.z*1.7,ca=Math.cos(a),sa=Math.sin(a),hs=.13,ox=c*.07,oy=c*.06,cx=q.x+ox,cy=q.y+.2+hs+Math.sin(now*2.6+q.x*7)*.06+oy,cz=q.z-ox*.5;
   for(let f=0;f<6;f++){const [n,quad,s0]=FACES[f],t=f===2?d.t:f===3?d.b:d.s,u0=(t%AT)/AT+.0006,v0=Math.floor(t/AT)/AT+.0006,us=1/AT-.0012,uv=[[u0,v0+us],[u0,v0],[u0+us,v0],[u0+us,v0+us]];
    for(const k of [0,1,2,0,2,3]){const o=quad[k],px=(o[0]-.5)*2*hs,py=(o[1]-.5)*2*hs,pz=(o[2]-.5)*2*hs;v.push(cx+px*ca+pz*sa,cy+py,cz-px*sa+pz*ca,uv[k][0],uv[k][1],s0,ls,lb)}}}}
 if(!v.length)return;if(!dropBuf)dropBuf=gl.createBuffer();gl.useProgram(progW);const ap=gl.getAttribLocation(progW,'p'),au=gl.getAttribLocation(progW,'uv'),al=gl.getAttribLocation(progW,'l'),alt=gl.getAttribLocation(progW,'lt');
 gl.bindBuffer(gl.ARRAY_BUFFER,dropBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.DYNAMIC_DRAW);for(const a of [ap,au,al,alt])gl.enableVertexAttribArray(a);
 gl.vertexAttribPointer(ap,3,gl.FLOAT,false,32,0);gl.vertexAttribPointer(au,2,gl.FLOAT,false,32,12);gl.vertexAttribPointer(al,1,gl.FLOAT,false,32,20);gl.vertexAttribPointer(alt,2,gl.FLOAT,false,32,24);
 gl.disable(gl.CULL_FACE);gl.drawArrays(gl.TRIANGLES,0,v.length/8);gl.enable(gl.CULL_FACE);for(const a of [ap,au,al,alt])gl.disableVertexAttribArray(a);gl.vertexAttrib2f(alt,1,1)}
function dropStep(dt){const mag=hasMagnet();const sol=(x,y,z)=>solidB(getB(Math.floor(x),Math.floor(y),Math.floor(z)));
 for(const q of S.drops){q.t+=dt;q.vy=Math.max(-20,q.vy-18*dt);
  if(!sol(q.x+q.vx*dt,q.y+.1,q.z))q.x+=q.vx*dt;else q.vx*=-.3;if(!sol(q.x,q.y+.1,q.z+q.vz*dt))q.z+=q.vz*dt;else q.vz*=-.3;
  const ny=q.y+q.vy*dt;if(q.vy<=0&&sol(q.x,ny,q.z)){q.y=Math.floor(ny)+1;q.vy=0;q.vx*=Math.exp(-8*dt);q.vz*=Math.exp(-8*dt)}else q.y=ny;
  if(sol(q.x,q.y+.05,q.z))q.y=Math.floor(q.y)+1;
  if(S.dead||q.t<q.wait||!roomFor(q.k))continue;const dx=PL.x-q.x,dy=PL.y+.4-q.y,dz=PL.z-q.z,d=Math.hypot(dx,dy,dz);
  if(mag&&d>=.9&&d<10){const sp=Math.min(14,4+d*1.5);q.x+=dx/d*dt*sp;q.y+=dy/d*dt*sp;q.z+=dz/d*dt*sp;q.vx=q.vz=0;q.vy=Math.max(q.vy,0);continue}
  if(d<.9){q.gone=true;if(!stackable(q.k)&&freshT({k:q.k,n:q.n,...(q.d!=null?{d:q.d}:{}),...(q.e?{e:q.e}:{}),...(q.c?{c:q.c}:{})})){const left=addInv(q.k,q.n||1,true);if(left>0){q.n=left;q.gone=false;if(q.sid&&MP.on)twEv(['u',q.sid,left]);continue}}else if(!stackable(q.k)){const i=S.slots.findIndex(s=>!s);S.slots[i]={k:q.k,n:q.n||1,...(q.d!=null?{d:q.d}:{}),...(q.e?{e:q.e}:{}),...(q.c?{c:q.c}:{})};S.invV++}else{const left=addInv(q.k,q.n,true);if(left>0){q.n=left;q.gone=false;if(q.sid&&MP.on)twEv(['u',q.sid,left]);continue}}
   if(q.sid&&MP.on){MP.twGone.add(q.sid);twEv(['r',q.sid])}floatT(PL.x,PL.y+1.3,PL.z,`+${q.n} ${ITEM[q.k].n}`,'#ffffff');snd('pop')}
  else if(d<2.3){q.x+=dx/d*dt*7;q.y+=dy/d*dt*7;q.z+=dz/d*dt*7;q.vy=Math.max(q.vy,0)}}
 S.drops=S.drops.filter(q=>!q.gone&&q.y>-10&&q.t<300)}
// ---------- 동물 · 몬스터 ----------
const MOBT=['pig','sheep','slime','boom','cow','chicken','archer','spider'];
const MOB={cow:{n:'얼룩소',hp:10,sp:1.2,pass:1},chicken:{n:'꼬꼬닭',hp:4,sp:1.4,pass:1},archer:{n:'뼈 궁수',hp:20,sp:1.8,xp:5},spider:{n:'털거미',hp:16,sp:3,dmg:[0,2,2],xp:5},pig:{n:'떡돼지',hp:10,sp:1.3,pass:1},sheep:{n:'솜뭉치',hp:8,sp:1.2,pass:1},slime:{n:'밤 슬라임',hp:16,sp:2.6,dmg:[0,2,3],xp:5},boom:{n:'펑 모찌',hp:20,sp:2,xp:5}};
const MESH={cow:v=>{const bx=G.Vox.box;bx(v,-.36,.4,-.55,.36,.95,.45,'#f4f4f0');bx(v,-.37,.55,-.3,.37,.85,0,'#2a2a30');bx(v,-.2,.6,.2,.37,.9,.42,'#2a2a30');bx(v,-.26,.55,.45,.26,1,.78,'#f4f4f0');bx(v,-.27,.75,.5,.0,.98,.7,'#2a2a30');
  bx(v,-.18,.55,.78,.18,.72,.84,'#ffb0b8');bx(v,-.2,.85,.78,-.1,.93,.79,'#16161c');bx(v,.1,.85,.78,.2,.93,.79,'#16161c');bx(v,-.34,.98,.55,-.24,1.08,.62,'#e8e0c8');bx(v,.24,.98,.55,.34,1.08,.62,'#e8e0c8');
  for(const [a,b] of [[-.32,-.5],[.14,-.5],[-.32,.24],[.14,.24]])bx(v,a,0,b,a+.18,.4,b+.18,'#3a3a40')},
 chicken:v=>{const bx=G.Vox.box;bx(v,-.18,.2,-.24,.18,.5,.2,'#ffffff');bx(v,-.13,.45,.1,.13,.75,.3,'#ffffff');bx(v,-.06,.55,.3,.06,.62,.4,'#ffb830');bx(v,-.04,.45,.3,.04,.55,.34,'#e83a3a');bx(v,-.04,.75,.12,.04,.82,.26,'#e83a3a');
  bx(v,-.12,.64,.3,-.07,.69,.31,'#16161c');bx(v,.07,.64,.3,.12,.69,.31,'#16161c');bx(v,-.22,.28,-.16,-.18,.45,.12,'#f0f0f0');bx(v,.18,.28,-.16,.22,.45,.12,'#f0f0f0');bx(v,-.1,0,-.02,-.05,.2,.03,'#ffb830');bx(v,.05,0,-.02,.1,.2,.03,'#ffb830')},
 archer:v=>{const bx=G.Vox.box,c='#ecebd8',d='#c9c7b0';bx(v,-.22,.95,-.2,.22,1.38,.22,c);bx(v,-.15,1.1,.22,-.05,1.2,.23,'#2a2a30');bx(v,.05,1.1,.22,.15,1.2,.23,'#2a2a30');bx(v,-.1,1,.22,.1,1.03,.23,'#2a2a30');
  bx(v,-.16,.55,-.08,.16,.95,.08,d);for(let i=0;i<3;i++)bx(v,-.18,.6+i*.11,-.09,.18,.64+i*.11,.09,c);bx(v,-.08,0,-.05,-.02,.55,.03,c);bx(v,.02,0,-.05,.08,.55,.03,c);
  bx(v,-.26,.55,-.03,-.2,.95,.03,c);bx(v,.2,.6,.0,.26,.95,.06,c);bx(v,-.25,1.3,-.24,.25,1.46,.24,'#5a3f7a');bx(v,-.25,.9,-.26,.25,1.3,-.2,'#5a3f7a');bx(v,-.25,.55,-.24,.25,.9,-.2,'#6a4f8a');bx(v,-.05,1.46,-.05,.05,1.56,.05,'#ffd23f');bx(v,.24,.55,.1,.28,1.15,.14,'#8a5a2b');bx(v,.25,.6,.12,.26,1.1,.13,'#ffffff')},
 spider:v=>{const bx=G.Vox.box;bx(v,-.4,.15,-.55,.4,.5,.05,'#6a5040');bx(v,-.3,.5,-.45,.3,.56,-.05,'#8a6a52');bx(v,-.28,.12,.05,.28,.45,.4,'#7a5c48');bx(v,-.2,.32,.4,-.08,.4,.41,'#ffe03a');bx(v,.08,.32,.4,.2,.4,.41,'#ffe03a');bx(v,-.12,.22,.4,-.04,.28,.41,'#ffe03a');bx(v,.04,.22,.4,.12,.28,.41,'#ffe03a');
  for(let i=0;i<4;i++){const z=-.3+i*.18;bx(v,-.85,.3,z,-.4,.36,z+.06,'#5a4434');bx(v,.4,.3,z,.85,.36,z+.06,'#5a4434');bx(v,-.88,0,z,-.82,.36,z+.06,'#5a4434');bx(v,.82,0,z,.88,.36,z+.06,'#5a4434')}},
 pig:v=>{const bx=G.Vox.box,c='#ffc8d6',d='#f2a5ba';bx(v,-.34,.22,-.48,.34,.7,.4,c);bx(v,-.3,.32,.38,.3,.82,.72,c);bx(v,-.14,.42,.72,.14,.6,.8,'#ff9ab0');bx(v,-.09,.48,.8,-.03,.55,.81,'#7a3a4a');bx(v,.03,.48,.8,.09,.55,.81,'#7a3a4a');
  bx(v,-.22,.66,.72,-.13,.75,.73,'#22243a');bx(v,.13,.66,.72,.22,.75,.73,'#22243a');bx(v,-.3,.8,.45,-.16,.9,.6,d);bx(v,.16,.8,.45,.3,.9,.6,d);
  for(const [a,b] of [[-.28,-.42],[.12,-.42],[-.28,.2],[.12,.2]])bx(v,a,0,b,a+.16,.24,b+.16,d)},
 sheep:(v,shorn)=>{const bx=G.Vox.box;bx(v,-.38,.3,-.48,.38,.86,.42,shorn?'#e8d0c0':'#f6f6fb');if(!shorn){bx(v,-.3,.86,-.3,.3,.94,.3,'#ffffff')}bx(v,-.2,.5,.42,.2,.86,.72,'#e8d0c0');
  bx(v,-.15,.68,.72,-.06,.76,.73,'#22243a');bx(v,.06,.68,.72,.15,.76,.73,'#22243a');bx(v,-.06,.56,.72,.06,.6,.73,'#ff9ab0');
  for(const [a,b] of [[-.3,-.4],[.14,-.4],[-.3,.2],[.14,.2]])bx(v,a,0,b,a+.16,.32,b+.16,'#6a5a5a')},
 slime:v=>{const bx=G.Vox.box;bx(v,-.42,0,-.42,.42,.8,.42,'#5fd36a');bx(v,-.3,.08,-.3,.3,.62,.3,'#3fae4a');bx(v,-.26,.46,.42,-.1,.62,.43,'#16301a');bx(v,.1,.46,.42,.26,.62,.43,'#16301a');
  bx(v,-.22,.56,.43,-.16,.61,.44,'#ffffff');bx(v,.14,.56,.43,.2,.61,.44,'#ffffff');bx(v,-.12,.24,.42,.12,.3,.43,'#16301a')},
 boom:v=>{const bx=G.Vox.box;bx(v,-.38,.06,-.38,.38,.86,.38,'#3d3858');bx(v,-.32,.86,-.32,.32,.96,.32,'#3d3858');bx(v,-.32,0,-.32,.32,.06,.32,'#2a2640');
  bx(v,-.05,.96,-.05,.05,1.16,.05,'#a0522d');bx(v,-.07,1.14,-.07,.07,1.24,.07,'#ff6a3a');
  bx(v,-.26,.52,.38,-.1,.6,.39,'#ffffff');bx(v,.1,.52,.38,.26,.6,.39,'#ffffff');bx(v,-.22,.6,.38,-.06,.66,.39,'#ff3d3d');bx(v,.06,.6,.38,.22,.66,.39,'#ff3d3d');
  bx(v,-.14,.3,.38,.14,.36,.39,'#ffffff');bx(v,-.3,.36,.38,-.18,.4,.39,'#ff9ab0');bx(v,.18,.36,.38,.3,.4,.39,'#ff9ab0')}};
function mobList(){return MP.on&&!MP.host?(MP.mdim===S.dim?[...MP.mobs.values()]:[]):S.mobs}
function nightNow(){return skyCol().night}
function trySpawn(){if(S.dim==='b')return;const night=nightNow()||S.thunder,pas=S.mobs.filter(m=>MOB[m.t].pass).length,hos=S.mobs.length-pas;
 const PH=S.dim==='n'?8:S.dim==='e'?9:S.ph;if(PH>=8&&Math.random()<.5&&S.dim==='o'&&S.ph<8)return;
 const dark=S.dim==='o'&&!night&&Math.random()<.35,want=(night||PH>=8||dark)&&S.set.diff!=='peace'&&hos<(S.set.diff==='normal'?6:4)?'hos':pas<5&&Math.random()<.3?'pas':null;if(!want)return;
 const pls=[[PL.x,PL.z],...[...MP.peers.values()].filter(r=>r.x!=null).map(r=>[r.x,r.z])];const base=pls[Math.floor(Math.random()*pls.length)];
 for(let k=0;k<14;k++){const a=Math.random()*Math.PI*2,r=want==='hos'?9+Math.random()*13:2+Math.random()*18;const x=Math.floor(base[0]+Math.sin(a)*r),z=Math.floor(base[1]+Math.cos(a)*r);
  if(!inW(x,1,z)||(x===CX&&z===CZ))continue;let y=WY-3;while(y>0&&!solidB(getB(x,y,z)))y--;if(y<=0)continue;
  // 낮에는 지붕 아래·동굴처럼 어두운 곳에서만 몬스터가 나와요
  if(want==='hos'&&dark){let ok=false;for(let yy=y;yy>0;yy--){if(solidB(getB(x,yy,z))&&!getB(x,yy+1,z)&&!getB(x,yy+2,z)&&LSk(x,yy+1,z)<=4&&LBk(x,yy+1,z)<1){y=yy;ok=true;break}}if(!ok)continue}
  if(getB(x,y+1,z)||getB(x,y+2,z))continue;
  // 횃불 등으로 밝은 곳(블록빛 8 이상)에는 몬스터가 안 나와요
  if(want==='hos'&&LBk(x,y+1,z)>=8)continue;
  const top=getB(x,y,z);if(FLUID.has(top)){if(want==='pas'&&isW(top)&&S.mobs.filter(q=>q.t==='squid').length<3){S.mobs.push(newMob('squid',x+.5,y+.2,z+.5));return}continue}if(want==='pas'&&top!==B.GRASS)continue;if(want==='hos'&&(top===B.GLASS||top===B.LEAVES))continue;
  if(want==='hos'&&pls.some(p=>Math.hypot(p[0]-x-.5,p[1]-z-.5)<8))continue;
  const R=Math.random(),t=want==='pas'?(S.dim!=='o'?null:['pig','sheep','cow','chicken','rabbit','wolf','horse',Math.random()<.4?'villager':'pig'][Math.floor(R*8)]):PH===8?(R<.25?'blaze':R<.5?'magma_cube':R<.6?'ghast':'wskel'):PH===9?(R<.8?'enderman':'shulker'):(R<.25?'slime':R<.4?'zombie':R<.55?'boom':R<.75?'archer':R<.93?'spider':'enderman');
  if(!t)return;S.mobs.push(newMob(t,x+.5,y+1,z+.5));return}}
function newMob(t,x,y,z){return{id:++S.mobId,t,x,y,z,vy:0,yaw:Math.random()*6.28,hp:MOB[t].hp,hurt:0,ai:{tt:0},kx:0,kz:0,fuse:0,hop:.5,ground:false,shorn:0}}
function groundAhead(x,y,z){for(let d=1;d<=3;d++)if(solidB(getB(Math.floor(x),Math.floor(y)-d,Math.floor(z))))return true;return false}
function mobStep(dt){if(MP.on&&!MP.host)return;S.spawnT=(S.spawnT||0)-dt;if(S.spawnT<=0){S.spawnT=3;trySpawn()}
 const night=nightNow(),tg=[];if(!S.dead&&!creative()&&!fxLv('invis'))tg.push([PL.x,PL.y,PL.z]);for(const r of MP.peers.values())if(r.x!=null&&!r.dead&&(r.dim||'o')===S.dim)tg.push([r.x,r.y,r.z]);
 for(const m of S.mobs){const M=MOB[m.t];m.hurt=Math.max(0,m.hurt-dt);if(m.shorn&&(m.shorn-=dt)<=0)m.shorn=0;
  if(!M.pass&&!M.ice&&!M.vil&&S.set.diff==='peace'){m.gone=true;continue}
  let mx=0,mz=0,sp=M.sp,near=null,nd=99;if(m.slowT>0){m.slowT-=dt;sp*=.5}
  if(!M.pass&&(!M.neutral||m.angry))for(const p of tg){const d=Math.hypot(p[0]-m.x,p[1]-m.y,p[2]-m.z);if(d<nd){nd=d;near=p}}
  if((M.boss||M.turret||M.ice||M.vil||M.fi||M.i2)&&bossStep(m,dt,tg,near,nd))continue;
  if(M.fire&&near&&nd<(M.big?24:16)){m.shoot=(m.shoot??2)-dt;if(m.shoot<=0){m.shoot=M.big?3.5:2.2+Math.random();mobFire(m,near)}}
  if(near&&nd<16){const dx=near[0]-m.x,dz=near[2]-m.z,l=Math.hypot(dx,dz)||1;m.yaw=Math.atan2(dx,dz);mx=dx/l;mz=dz/l;
   if(M.fire){if(nd<(M.big?9:6)){mx=-mx;mz=-mz}else if(nd<(M.big?16:10)){mx=mz=0}}
   if(m.t==='archer'){if(nd<6){mx=-mx;mz=-mz}else if(nd<11){mx=mz=0}m.shoot=(m.shoot??1.5)-dt;if(m.shoot<=0&&nd<15){m.shoot=2+Math.random();mobShoot(m,near)}}
   if(m.t==='boom'){if(nd<2.6||m.fuse>0){m.fuse+=dt;sp=.3;if(nd>5)m.fuse=0;if(m.fuse>1.5){explode(m);continue}}}}
  else{m.fuse=0;m.ai.tt-=dt;if(m.flee>0){m.flee-=dt;sp*=2.2;m.ai.go=true}else if(m.ai.tt<=0){m.ai.tt=2+Math.random()*4;m.ai.go=Math.random()<.55;m.yaw=Math.random()*Math.PI*2}
   if(m.ai.go){mx=Math.sin(m.yaw);mz=Math.cos(m.yaw)}}
  {const pv=petStep(m,dt,tg);if(pv==='ride')continue;if(pv){mx=pv[0];mz=pv[1];near=null}}
  if((mx||mz)&&m.ground&&!groundAhead(m.x+mx*.7,m.y+.1,m.z+mz*.7)){mx=mz=0;if(!near){m.yaw+=Math.PI*(.5+Math.random());m.ai.tt=1}}
  if(m.t==='slime'||m.t==='magma_cube'||m.t==='rabbit'){if(m.ground){m.hop-=dt;if(m.hop<=0&&(mx||mz)){m.hop=.5+Math.random()*.7;m.vy=6.5;m.ground=false;m.hx=mx;m.hz=mz}mx=mz=0}else if(m.hx!=null){mx=m.hx;mz=m.hz}}
  const hit=moveBody(m,(mx*sp+m.kx)*dt,0,(mz*sp+m.kz)*dt);m.kx*=Math.exp(-5*dt);m.kz*=Math.exp(-5*dt);
  if(hit&&m.ground&&(mx||mz)&&m.t!=='slime'&&m.t!=='magma_cube'){m.vy=7.4;m.ground=false}
  if(M.fly){let gy=m.y;for(let k=1;k<12;k++)if(solidB(getB(Math.floor(m.x),Math.floor(m.y)-k,Math.floor(m.z)))){gy=Math.floor(m.y)-k+1;break}const want=(near?near[1]+(M.big?3:2):gy+3);m.vy=clamp((want-m.y)*1.5,-2,2);moveBody(m,0,m.vy*dt,0)}
  else if(M.water){const iw=inFluid(m,.5)==='w';if(iw){m.vy=clamp(m.vy+(Math.random()-.5)*dt*6+(inFluid(m,1)==='w'?0:-1)*dt*4,-1,1);moveBody(m,0,m.vy*dt,0)}else{m.vy=Math.max(-26,m.vy-22*dt);moveBody(m,0,m.vy*dt,0);m.dry=(m.dry||0)+dt;if(m.dry>8)m.gone=true}}
  else{m.vy=Math.max(m.t==='chicken'?-3:-26,m.vy-22*dt);moveBody(m,0,m.vy*dt,0)}m.walk=mx||mz?1:0;
  if(m.t==='chicken'){m.egg=(m.egg??60+Math.random()*60)-dt;if(m.egg<=0){m.egg=60+Math.random()*60;spawnDrop('egg',1,m.x,m.y+.3,m.z,0,1,0)}}
  if(m.y<-8)m.gone=true;
  if(!M.pass&&!M.stay&&!m.keep&&!night&&S.ph<8&&S.dim==='o'&&Math.random()<dt*.12){m.gone=true;for(let i=0;i<10;i++)S.parts.push({x:m.x,y:m.y+.4,z:m.z,vx:(Math.random()-.5)*2,vy:1+Math.random()*2,vz:(Math.random()-.5)*2,t:0,c:'#e6e6ee'})}}
 S.mobs=S.mobs.filter(m=>!m.gone)}
// 몬스터가 나를 때리는지는 각자 자기 화면에서 확인해요
function meleeCheck(){if(S.dead||creative()||S.set.diff==='peace'||S.mobAtk>0)return;for(const m of mobList()){const M=MOB[m.t];if(!M||!M.dmg)continue;const dx=PL.x-m.x,dz=PL.z-m.z,l=Math.hypot(dx,dz);
  if(l<(m.t==='spider'?1.2:.95)&&Math.abs(m.y-PL.y)<1.1){S.mobAtk=1;S.hurtT=Math.min(S.hurtT,0);const hp0=S.hp;hurt(M.dmg[DIFF_I()],m.t,dx/(l||1),dz/(l||1));if(M.psn&&S.hp<hp0){const c=S.fx.poison;S.fx.poison={t:Math.max(M.psn,c?c.t:0),lv:1,a:c?c.a:0};floatT(PL.x,PL.y+1.6,PL.z,'☠ 독','#8aff4a')}
   let th=0;for(const a of S.armor)th+=ench(a,'thorns');if(th&&Math.random()<.15*th){const dm=1+Math.floor(Math.random()*4);floatT(m.x,m.y+1.2,m.z,'가시!','#ff9a9a');if(MP.on&&!MP.host)MP.hq.push([++MP.hseq,m.id,dm,0,0]);else hitMob(m,dm,0,0,'thorns')}return}}}
function boomEffect(x,y,z){snd('boom',null,x,y,z);for(let i=0;i<30;i++)S.parts.push({x,y:y+.5,z,vx:(Math.random()-.5)*9,vy:Math.random()*7,vz:(Math.random()-.5)*9,t:0,c:i%3?'#ffb03a':'#5a5560'});S.shake=.5;
 const d=Math.hypot(PL.x-x,PL.y+.5-y-.5,PL.z-z);if(d<5){const l=Math.hypot(PL.x-x,PL.z-z)||1;S.hurtT=Math.min(S.hurtT,0);hurt(Math.round((1-d/5)*[0,11,17][DIFF_I()]),'boom',(PL.x-x)/l,(PL.z-z)/l)}}
function explode(m){m.gone=true;const x=m.x,y=m.y,z=m.z;boomEffect(x,y,z);if(MP.on&&MP.host)MP.ev.push([++MP.evs,'b',Math.round(x*20),Math.round(y*20),Math.round(z*20)]);
 if(S.set.diff==='normal'){const cx=Math.floor(x),cy=Math.floor(y),cz=Math.floor(z);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++){if(a*a+b*b+c*c>4.5)continue;const X=cx+a,Y=cy+b,Z=cz+c;if(X===CX&&Y===CY&&Z===CZ)continue;const bt=getB(X,Y,Z);if(!bt||bt===B.OBSIDIAN||bt===B.STORE||bt===B.FURNACE||BD[bt].unb)continue;
   if(Math.random()<.3&&BD[bt].d&&ITEM[BD[bt].d])dropAt(BD[bt].d,1,X,Y,Z);edit(X,Y,Z,0)}}}
function hitMob(m,dmg,kx,kz,killer){if(m.hurt>.25||(MOB[m.t]&&MOB[m.t].npc))return;snd('hit',null,m.x,m.y,m.z);m.hp-=dmg;m.hurt=.5;m.vy=5;m.ground=false;m.kx=kx*6;m.kz=kz*6;m.fuse=0;
 if(MOB[m.t].pass){m.flee=4;m.yaw=Math.atan2(kx,kz)}if(MOB[m.t].neutral){m.angry=1;if(Math.random()<.5&&m.hp>dmg){for(let k=0;k<10;k++){const X=Math.floor(m.x+(Math.random()-.5)*16),Z=Math.floor(m.z+(Math.random()-.5)*16);let Y=WY-3;while(Y>0&&!solidB(getB(X,Y,Z)))Y--;if(Y>0&&!getB(X,Y+1,Z)&&!getB(X,Y+2,Z)){m.x=X+.5;m.y=Y+1;m.z=Z+.5;break}}}}
 if(m.hp<=0){m.gone=true;for(let i=0;i<10;i++)S.parts.push({x:m.x,y:m.y+.4,z:m.z,vx:(Math.random()-.5)*3,vy:1+Math.random()*3,vz:(Math.random()-.5)*3,t:0,c:'#ffffff'});
  if(MOB[m.t].boss)bossLoot(m);if(killer===MP.me||(MOB[m.t].boss&&!MP.on))mobLoot(m.t,m.x,m.y,m.z);else if(MP.on&&MP.host)MP.ev.push([++MP.evs,'k',MOBT.indexOf(m.t),Math.round(m.x*20),Math.round(m.y*20),Math.round(m.z*20),killer])}}
function mobLoot(t,x,y,z){if(MOB[t]&&MOB[t].fi){fireLoot(t,x,y,z);return}if(MOB[t]&&MOB[t].i2){isle2Loot(t,x,y,z);return}if(MOB[t]&&MOB[t].ice){if(t==='ice_elf')iceLoot(t,x,y,z);return}if(MOB[t]&&MOB[t].vil){vilLoot(t,x,y,z);return}const r=n=>Math.floor(Math.random()*(n+1)),lt=ench(S.slots[S.sel],'loot'),L={pig:[['raw_meat',1+r(2)]],sheep:[['wool',1],['raw_meat',1+r(1)]],slime:[['slimeball',r(2)]],boom:[['gunpowder',r(2)]],cow:[['leather',r(2)],['raw_beef',1+r(2)]],chicken:[['feather',r(2)],['raw_chicken',1]],archer:[['bone',r(2)],['arrow',r(2)]],spider:[['string',r(2)],['spider_eye',Math.random()<.33?1:0]],...Object.fromEntries(['zombie','rabbit','squid','blaze','magma_cube','enderman','ghast'].map(k=>[k,lootExtra(k)])),...Object.fromEntries(['wskel','shulker','horse','wolf','villager','wither','dragon'].map(k=>[k,lootBoss(k)]))}[t]||[];
 for(let [k,n] of L)if((n+=lt?r(lt):0)>0)spawnDrop(k,n,x,y+.4,z,(Math.random()-.5)*2,3,(Math.random()-.5)*2);addXp(MOB[t].xp||1+r(2),x,y+1.2,z)}
// 내 앞에 동물·몬스터가 있으면 때려요 (있으면 true)
// 때리는 힘 (몹과 친구 모두 같은 계산)
function atkCalc(T){const k=held(),it=k&&ITEM[k];let kx=T.x-PL.x,kz=T.z-PL.z;const l=Math.hypot(kx,kz)||1;kx/=l;kz/=l;
 let dmg=1;if(it){if(it.kind==='sword')dmg=it.dmg;else if(it.kind==='axe')dmg=it.tier+2;else if(it.kind==='pick')dmg=it.tier+1;else if(it.kind==='shovel')dmg=it.tier+.5}
 const hq=S.slots[S.sel];if(ench(hq,'sharp'))dmg+=.5+.5*ench(hq,'sharp');const kbm=1+.8*ench(hq,'kb');kx*=kbm;kz*=kbm;
 dmg=Math.max(0,dmg+3*fxLv('strength')-4*fxLv('weak'));if(!PL.ground&&PL.vy<0){dmg*=1.5;floatT(T.x,T.y+1.3,T.z,'치명타!','#ffd23f')}
 exhaust(.1);if(it&&it.kind){wearTool();if(it.kind!=='sword')wearTool()}return{dmg,kx,kz}}
// ===== 서로 공격 (PvP): 때린 기록을 보내면 맞은 친구 기기에서 체력이 줄어요 =====
G.menuExtra=G.menuExtra||{};G.menuExtra.oneblock=()=>S&&S.owner&&(!MP.on||MP.host)?[['pvp',S.set.pvp===0?'서로 공격 켜기 (지금 꺼짐)':'서로 공격 끄기 (지금 켜짐)',()=>{S.set.pvp=S.set.pvp===0?1:0;save(true);toast(S.set.pvp?'서로 공격을 켰어요. 친구를 때릴 수 있어요':'서로 공격을 껐어요. 친구는 안 맞아요')}]]:[];
function pvpOn(){return!!MP.on&&(MP.host?S.set.pvp!==0:MP.hpvp!==0)}
function pvpSend(r,dmg,kx,kz){MP.pv=MP.pv||[];MP.pvs=(MP.pvs|0)+1;MP.pv.push([MP.pvs,r.id,Math.round(dmg*10)/10,Math.round(kx*100)/100,Math.round(kz*100)/100]);if(MP.pv.length>12)MP.pv.shift();MP.sendT=0;r.hurtT=.35;r.hitByMe=performance.now();snd('hit',null,r.x,r.y,r.z);
 if(dmg>=1)floatT(r.x,r.y+1.4,r.z,'-'+(Math.round(dmg*10)/10),'#ff6b6b')}
function pvpRecv(peer,r,o){MP.pvSeen=MP.pvSeen||{};const has=Array.isArray(o.pv)&&o.pv.length,last=has?+o.pv[o.pv.length-1][0]||0:0;if(MP.pvSeen[peer]==null){MP.pvSeen[peer]=last;return}if(!has)return;
 for(const e of o.pv){if(!Array.isArray(e)||e[0]<=MP.pvSeen[peer])continue;MP.pvSeen[peer]=e[0];if(e[1]!==MP.me||!pvpOn()||S.dead)continue;if((r.dim||'o')!==S.dim||Math.hypot(r.x-PL.x,r.y-PL.y,r.z-PL.z)>8)continue;
  S.lastHitBy=r.nick;hurt(clamp(+e[2]||0,0,20),'pvp',clamp(+e[3]||0,-3,3),clamp(+e[4]||0,-3,3))}}
function tryAttack(cam,isTap){const d=aimDir(cam),e=cam.eye,blk=ray(e,d,9);let best=null,bt=99;
 for(const m of mobList()){const Mh=MOB[m.t]||{},c=[m.x-e[0],m.y+(Mh.hc||.45)-e[1],m.z-e[2]],t=c[0]*d[0]+c[1]*d[1]+c[2]*d[2];if(t<0)continue;const px=c[0]-t*d[0],py=c[1]-t*d[1],pz=c[2]-t*d[2];if(Math.hypot(px,py,pz)>(Mh.hr||.62))continue;
  if(Math.hypot(m.x-PL.x,m.y-PL.y,m.z-PL.z)>3.7+(Mh.hr?Mh.hr*1.5:0))continue;if(blk&&blk.t<t-.4)continue;if(t<bt){bt=t;best=m}}
 // 친구 모찌 (서로 공격)
 let bp=null;if(MP.on)for(const r of MP.peers.values()){if(r.x==null||r.dead||!r.id||(r.dim||'o')!==S.dim)continue;const c=[r.x-e[0],r.y+.45-e[1],r.z-e[2]],t=c[0]*d[0]+c[1]*d[1]+c[2]*d[2];if(t<0)continue;const px=c[0]-t*d[0],py=c[1]-t*d[1],pz=c[2]-t*d[2];if(Math.hypot(px,py,pz)>.62)continue;
  if(Math.hypot(r.x-PL.x,r.y-PL.y,r.z-PL.z)>3.7)continue;if(blk&&blk.t<t-.4)continue;if(t<bt){bt=t;bp=r}}
 if(bp){if(!pvpOn()){if(isTap&&!S.pvpWarn){S.pvpWarn=1;toast('이 서버는 서로 공격이 꺼져 있어요')}return true}if(S.atkT>0||S.dead)return true;S.atkT=.45*(1+.8*fxLv('fatigue'));const A=atkCalc(bp);pvpSend(bp,A.dmg,A.kx,A.kz);return true}
 if(!best)return false;if(isTap&&(!MP.on||MP.host||best.t==='villager'||best.t==='chief')&&tameUse(best,held()))return true;if(MOB[best.t]&&MOB[best.t].npc)return true;if(isTap&&MP.on&&!MP.host&&['wolf','horse'].includes(best.t)&&!held()){toast('친구 서버에서는 방장만 동물을 길들일 수 있어요');return true}if(S.atkT>0||S.dead)return true;S.atkT=.45*(1+.8*fxLv('fatigue'));const k=held(),it=k&&ITEM[k];let kx=best.x-PL.x,kz=best.z-PL.z;const l=Math.hypot(kx,kz)||1;kx/=l;kz/=l;
 if(k==='bucket'&&best.t==='cow'){takeInv('bucket',1,S.sel);addInv('milk',1);floatT(best.x,best.y+1.2,best.z,'우유를 받았어요!','#ffffff');return true}
 if(k==='shears'&&best.t==='sheep'){if(!best.shorn){best.shorn=60;spawnDrop('wool',1+Math.floor(Math.random()*3),best.x,best.y+.8,best.z,0,3,0);wearTool();if(MP.on&&!MP.host)MP.hq.push([++MP.hseq,best.id,-1,0,0])}return true}
 const A=atkCalc(best);let dmg=A.dmg;kx=A.kx;kz=A.kz;
 if(MP.on&&!MP.host){MP.hq.push([++MP.hseq,best.id,dmg,Math.round(kx*100)/100,Math.round(kz*100)/100]);if(MP.hq.length>20)MP.hq.shift();best.hurt=.4;MP.sendT=0}else hitMob(best,dmg,kx,kz,MP.me);if(it&&it.ice)best.slowT=3;if(it&&it.rb)for(let i=0;i<10;i++)S.parts.push({x:best.x,y:best.y+.8,z:best.z,vx:(Math.random()-.5)*4,vy:Math.random()*3,vz:(Math.random()-.5)*4,t:0,c:['#ff4a5a','#ffe03a','#5fd36a','#3ab0ff','#d45aff'][i%5]});return true}
// ---------- 모래 떨어지기 · 풀 블록 떨어지기 · 자라기 ----------
const POP={34:[['torch',1]],35:[['sugar_cane',1]],24:[['sapling',1]],26:[['seeds',1]],27:[['seeds',1]],28:[['seeds',1]],29:[['wheat',1],['seeds',2]]};
function worldHooks(x,y,z,b){if(MP.on&&!MP.host)return;rsMark(x,y,z,b);const k=x+','+y+','+z;if(SAP_TYPE(b)||(BD[b]&&BD[b].crop)||b===B.CANE||b===B.CACTUS)S.grow[k]=1;else delete S.grow[k];flowQ(x,y,z);
 if(!solidB(b)){S.sandQ.push([x,y+1,z,.07]);const up=getB(x,y+1,z);if(CROSS.has(up)){S.popQ.push([x,y+1,z])}}if(FALLB.has(b))S.sandQ.push([x,y,z,.07])}
function sandStep(dt){if(S.popQ.length){const q=S.popQ;S.popQ=[];for(const [x,y,z] of q){const bt=getB(x,y,z),bl=getB(x,y-1,z);if(!CROSS.has(bt)||solidB(bl)||(bt===B.CANE&&bl===B.CANE))continue;edit(x,y,z,0);for(const [k,n] of cropDrops(bt))if(n>0)dropAt(k,n,x,y,z)}}
 if(!S.sandQ.length)return;const q=S.sandQ;S.sandQ=[];for(const e of q){e[3]-=dt;if(e[3]>0){S.sandQ.push(e);continue}const [x,y,z]=e,fb=getB(x,y,z);if(!FALLB.has(fb)||(x===CX&&y===CY&&z===CZ))continue;
  const below=getB(x,y-1,z);if(solidB(below))continue;edit(x,y,z,0);if(y>0){if(CROSS.has(below))for(const [k,n] of cropDrops(below))if(n>0)dropAt(k,n,x,y-1,z);edit(x,y-1,z,fb)}
  if(boxHit(PL.x,PL.y,PL.z))PL.y=Math.floor(PL.y)+1}}
function growStep(dt){if(MP.on&&!MP.host)return;S.growT=(S.growT||0)+dt;if(S.growT<1)return;S.growT=0;
 for(const k of Object.keys(S.grow)){const [x,y,z]=k.split(',').map(Number),b=getB(x,y,z);if(SAP_TYPE(b)){if(Math.random()<1/45)growTreeT(x,y,z,SAP_TYPE(b))}
  else if(BD[b]&&BD[b].crop){if(Math.random()<1/22)cropGrow(x,y,z,b)}
  else if(b===B.CACTUS){let h=1;while(getB(x,y-h,z)===B.CACTUS)h++;if(h<3&&!getB(x,y+1,z)&&Math.random()<1/30)edit(x,y+1,z,B.CACTUS)}
  else if(b===B.CANE){let h=1;while(getB(x,y-h,z)===B.CANE)h++;if(h<3&&!getB(x,y+1,z)&&Math.random()<1/25)edit(x,y+1,z,B.CANE)}
  else delete S.grow[k]}}
function growTree(x,y,z){return growTreeT(x,y,z,'oak');const edit=ed;const h=4+Math.floor(Math.random()*2);for(let i=1;i<=h+1;i++){const b=getB(x,y+i,z);if(b&&b!==B.LEAVES)return}
 for(let i=0;i<h;i++)edit(x,y+i,z,B.LOG);
 for(let dy=h-2;dy<=h+1;dy++){const r=dy>=h?1:2;for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){if(Math.abs(a)===r&&Math.abs(c)===r&&(dy>=h||Math.random()<.5))continue;const X=x+a,Y=y+dy,Z=z+c;if(inW(X,Y,Z)&&!getB(X,Y,Z))edit(X,Y,Z,B.LEAVES)}}}
// ---------- 침대에서 자기 ----------
function useBed(bx,by,bz){S.spawn=[bx,by,bz];if(!nightNow()){toast('다시 태어날 곳을 이 침대로 정했어요 · 잠은 밤에만 잘 수 있어요');return}
 if(MP.on&&!MP.host){toast('다시 태어날 곳을 정했어요 · 친구 서버에서는 방장이 자면 아침이 와요');return}
 if(mobList().some(m=>!MOB[m.t].pass&&Math.hypot(m.x-bx,m.y-by,m.z-bz)<8)){toast('근처에 몬스터가 있어서 잘 수 없어요!');return}
 const D=S.set.day,base=Math.floor(S.t/D)*D,ph=(S.t/D)%1;S.t=ph<.9?base+.92*D:base+D+.92*D;S.sleep=1.6;banner('좋은 아침!','침대에서 푹 자고 일어났어요 · 다시 태어날 곳이 여기로 정해졌어요')}
// ---------- 위쪽 체력 · 배고픔 · 경험치 표시 ----------
const STI={};function stIcon(kind,f){const key=kind+f;if(STI[key])return STI[key];const P={heart:['.XX...XX.','XRRX.XRRX','XRWRXRRRX','XRRRRRRRX','XRRRRRRRX','.XRRRRRX.','..XRRRX..','...XRX...','....X....'],
 food:['.....XXX.','....XBBBX','...XBBBBX','..XBBBBBX','.XBBBBBX.','.XBBBBX..','XWXXXX...','WWX......','.W.......'],arm:['XX.....XX','XAX...XAX','XAAXXXAAX','XAAAAAAAX','.XAAAAAX.','.XAAAAAX.','.XAAAAAX.','.XAAAAAX.','.XXXXXXX.']}[kind];
 const C={heart:{R:'#ff3d4a',W:'#ffc0c8'},food:{B:'#c8743a',W:'#f4ecdc'},arm:{A:'#dfe6f2'}}[kind];const c=document.createElement('canvas');c.width=c.height=9;const x=c.getContext('2d');
 P.forEach((row,y)=>[...row].forEach((ch,i)=>{if(ch==='.')return;let col=ch==='X'?'#1a1626':C[ch];if(ch!=='X'&&(f===0||(f===1&&i>=5)))col='#4a3f55';x.fillStyle=col;x.fillRect(i,y,1,1)}));return STI[key]=c.toDataURL()}
let statSig='';
function statHud(){const el=$('obStat');if(creative()){if(el.style.display!=='none')el.style.display='none';return}if(el.style.display==='none')el.style.display='';
 const hp=Math.ceil(S.hp),fd=Math.ceil(S.food),D=armorDef(),X=xpLevel(),sig=hp+'|'+fd+'|'+D+'|'+X.l+'|'+Math.round(X.f*40)+'|'+(S.hp<=4?Math.floor(performance.now()/120)%2:0);if(sig===statSig)return;statSig=sig;
 const row=(kind,v,rev)=>{let s='';for(let i=0;i<10;i++){const f=v>=i*2+2?2:v>=i*2+1?1:0;s+=`<img src="${stIcon(kind,f)}" alt=""${S.hp<=4&&kind==='heart'&&i%2===sig.slice(-1)*1?' class="jit"':''}>`}return rev?`<span class="rev">${s}</span>`:`<span>${s}</span>`};
 el.innerHTML=`${D?`<div class="strow">${row('arm',D)}</div>`:''}<div class="strow">${row('heart',hp)}${row('food',fd,1)}</div><div class="xpb"><i style="width:${Math.round(X.f*100)}%"></i>${X.l?`<b>${X.l}</b>`:''}</div>`}

// ================= 마크 아이템 더: 활과 화살 · 방패 · 모루 · 뼛가루 · 우유 =================
function ed(x,y,z,b){if(MP.on&&!MP.host)req(x,y,z,b);edit(x,y,z,b)}
function shootArrow(o){S.arrows.push({id:++S.arId,t:0,stuck:0,...o});if(S.arrows.length>80)S.arrows.shift()}
// 활: 마크처럼 꾹 눌러 당기고(최대 1초) 손을 떼면 쏴요. 많이 당길수록 멀리 · 세게 날아가요. 톡 누르면 약하게 바로 쏴요
function bowHold(dt){const hk=held(),isB=hk==='bow'||hk==='ice_bow',hold=isB&&(input.mine||keys['f'])&&!S.ride&&!S.dead;let el=$('obBowC');
 if(hold){if(!S.bowC){if(S.bowT>0)return true;snd('click')}S.bowC=Math.min(1,(S.bowC||0)+dt);}
 else if(S.bowC>0){const c=S.bowC;S.bowC=0;if(isB&&c>.1){S.bowT=0;useBow(c)}}
 if(!el&&S.bowC){el=document.createElement('div');el.id='obBowC';el.innerHTML='<i></i><b></b>';$('ob').appendChild(el)}
 if(el){el.style.display=S.bowC?'block':'none';if(S.bowC){el.firstChild.style.width=Math.round(S.bowC*100)+'%';el.classList.toggle('full',S.bowC>=1);el.lastChild.textContent=S.bowC>=1?'최대! 손을 떼요':'당기는 중'}}
 return hold}
function useBow(pw){if(pw==null)pw=.35;const q=S.slots[S.sel];if(S.bowT>0||!q)return;const fst=q.k==='fire_staff',icy=q.k==='ice_bow'||fst,inf=ench(q,'inf')||creative()||icy;if(!inf&&!takeInv('arrow',1)){toast('화살이 없어요 (부싯돌 + 막대 + 깃털로 만들어요)');return}
 S.bowT=.6;const cam=S.lastCam;if(!cam)return;const d=aimDir(cam),h=ray(cam.eye,d,40),T=h?h.t:40,P=[cam.eye[0]+d[0]*T,cam.eye[1]+d[1]*T,cam.eye[2]+d[2]*T],e=[PL.x,PL.y+.8,PL.z];
 let v=[P[0]-e[0],P[1]-e[1],P[2]-e[2]];const l=Math.hypot(...v)||1;v=v.map(a=>a/l);let sp=30;v[1]+=Math.min(.15,l/sp*10/sp);sp*=.35+.75*pw;
 shootArrow({x:e[0]+v[0]*.4,y:e[1]+v[1]*.4,z:e[2]+v[2]*.4,vx:v[0]*sp,vy:v[1]*sp,vz:v[2]*sp,own:'p',dmg:(icy?7:6)*(1+.25*ench(q,'power'))*(.4+.8*pw)*(pw>=1?1.25:1),crit:pw>=1?1:0,kb:1+ench(q,'punch'),pick:!inf,ice:icy&&!fst?1:0,...(fst?{fb:1,fire:1,vx:v[0]*30,vy:v[1]*30,vz:v[2]*30}:{})});if(!icy)wearTool();exhaust(.1)}
function mobShoot(m,tg){const o=[m.x,m.y+1.1,m.z],dx=tg[0]-o[0],dy=tg[1]+.6-o[1],dz=tg[2]-o[2],h=Math.hypot(dx,dz)||1,d3=Math.hypot(dx,dy,dz);
 const blk=ray(o,[dx/d3,dy/d3,dz/d3],d3);if(blk&&blk.t<d3-.6)return;const sp=22,t=h/sp;
 shootArrow({x:o[0]+dx/h*.5,y:o[1],z:o[2]+dz/h*.5,vx:dx/h*sp,vy:dy/t+10*t,vz:dz/h*sp,own:'m',dmg:[0,3,4][DIFF_I()],kb:1})}
function arrowStep(dt){for(const a of S.arrows){a.t+=dt;if((a.ice||a.zap)&&!a.stuck&&a.t>4){a.gone=true;continue}
  if(a.stuck){if(a.own==='p'&&a.pick&&!S.dead&&a.t>.3&&Math.hypot(PL.x-a.x,PL.y+.5-a.y,PL.z-a.z)<1.3&&roomFor('arrow')){a.gone=true;addInv('arrow',1,true);floatT(PL.x,PL.y+1.3,PL.z,'+1 화살','#ffffff')}if(a.t>25)a.gone=true;continue}
  if(!a.fb&&!a.ng)a.vy-=20*dt;const nx=a.x+a.vx*dt,ny=a.y+a.vy*dt,nz=a.z+a.vz*dt;a.yaw=Math.atan2(a.vx,a.vz);
  const sp=Math.hypot(a.vx,a.vz)||1,kx=a.vx/sp*(a.kb||1),kz=a.vz/sp*(a.kb||1);
  if(a.own==='p'){const cr=(S.ents||[]).find(E=>E.t==='crystal'&&Math.hypot(E.x-nx,E.y+.5-ny,E.z-nz)<.8);if(cr){crystalHit(cr);a.gone=true;continue}if(pvpOn()&&!a.thr){let hp=null;for(const r of MP.peers.values()){if(r.x==null||r.dead||!r.id||(r.dim||'o')!==S.dim)continue;if(Math.hypot(r.x-nx,r.y+.45-ny,r.z-nz)<.65){hp=r;break}}if(hp){pvpSend(hp,Math.round(a.dmg*Math.min(1.5,Math.hypot(a.vx,a.vy,a.vz)/26)),kx,kz);a.gone=true;continue}}for(const m of mobList()){const Mh=MOB[m.t]||{};if(Math.hypot(m.x-nx,m.y+(Mh.hc||.45)-ny,m.z-nz)<(Mh.hr||.62)+.03){if(a.ice)m.slowT=4;if(a.fire)m.burnT=4;const dmg=Math.round(a.dmg*Math.min(1.5,Math.hypot(a.vx,a.vy,a.vz)/26));
     if(a.thr&&a.thr!=='snowball'){thrLand(a,m);break}if(MP.on&&!MP.host){MP.hq.push([++MP.hseq,m.id,dmg,Math.round(kx*100)/100,Math.round(kz*100)/100]);if(MP.hq.length>20)MP.hq.shift();m.hurt=.4}else hitMob(m,dmg,kx,kz,MP.me);if(a.thr)thrLand(a,m);a.gone=true;break}}}
  else if(!S.dead&&Math.hypot(PL.x-nx,PL.y+.6-ny,PL.z-nz)<(a.fb===2?.9:a.big?.85:.6)){a.gone=true;S.hurtT=Math.min(S.hurtT,0);if(a.fb){for(let i=0;i<10;i++)S.parts.push({x:nx,y:ny,z:nz,vx:(Math.random()-.5)*4,vy:Math.random()*3,vz:(Math.random()-.5)*4,t:0,c:'#ff8a1a'})}if(a.lev)S.fx.levitate={t:3,lv:1};if(a.ice)iceDebuff();if(a.zap)i2Zap(a);if(a.fire)setBurn(a.fb===2?4:3);if(!(a.fb&&fxLv('fire_res')))hurt(a.dmg,a.src||'archer',kx,kz);continue}
  if(a.gone)continue;if(solidB(getB(Math.floor(nx),Math.floor(ny),Math.floor(nz)))||(a.thr&&isW(getB(Math.floor(nx),Math.floor(ny),Math.floor(nz))))){if(a.thr){thrLand(a);continue}if(a.zap){a.gone=true;i2Burst(a);continue}if(a.fb){a.gone=true;if(a.wsk&&(!MP.on||MP.host)){boomEffect(a.x,a.y,a.z);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++){const X=Math.floor(a.x)+i,Y=Math.floor(a.y)+j,Z=Math.floor(a.z)+l,bt=getB(X,Y,Z);if(bt&&bt!==B.OBSIDIAN&&bt!==B.BEDROCK&&!BD[bt].unb&&!(X===CX&&Y===CY&&Z===CZ)&&!FLUID.has(bt)&&Math.random()<.5)ed(X,Y,Z,0)}}for(let i=0;i<10;i++)S.parts.push({x:a.x,y:a.y,z:a.z,vx:(Math.random()-.5)*4,vy:Math.random()*3,vz:(Math.random()-.5)*4,t:0,c:'#ff8a1a'});continue}a.stuck=1;a.t=0;if(a.own==='m'&&!a.pick)a.t=18}else{a.x=nx;a.y=ny;a.z=nz}if(a.y<-12)a.gone=true}
 S.arrows=S.arrows.filter(a=>!a.gone)}
const ARROW_MESH=v=>{const bx=G.Vox.box;bx(v,-.025,-.025,-.3,.025,.025,.28,'#8a5a2b');bx(v,-.045,-.045,.28,.045,.045,.4,'#c9ccd6');bx(v,-.07,-.01,-.34,.07,.01,-.18,'#ffffff');bx(v,-.01,-.07,-.34,.01,.07,-.18,'#ffffff')};
function useBoneMeal(tg){if(!tg||!tg.block)return;const b=tg.block,bt=getB(b.x,b.y,b.z);let ok=false;
 if(SAP_TYPE(bt)){if(Math.random()<.45)growTreeT(b.x,b.y,b.z,SAP_TYPE(bt));ok=true}else if(BD[bt]&&BD[bt].crop){cropGrow(b.x,b.y,b.z,bt,true);ok=true}
 else if(bt===B.CANE){let y=b.y;while(getB(b.x,y+1,b.z)===B.CANE)y++;if(!getB(b.x,y+1,b.z)){ed(b.x,y+1,b.z,B.CANE);ok=true}}
 else if(bt===B.GRASS&&!getB(b.x,b.y+1,b.z)){for(let i=0;i<8;i++){const X=b.x+Math.floor(Math.random()*5)-2,Z=b.z+Math.floor(Math.random()*5)-2;if(getB(X,b.y,Z)===B.GRASS&&!getB(X,b.y+1,Z)){const r=Math.random();ed(X,b.y+1,Z,r<.6?B.TALL_GRASS:r<.75?B.FERN:ITEM[FLOWERS[Math.floor(Math.random()*FLOWERS.length)][0]].b)}}ok=true}
 if(!ok){toast('뼛가루는 묘목·밀·사탕수수·잔디에 뿌려요');return}takeInv('bone_meal',1,S.sel);for(let i=0;i<10;i++)S.parts.push({x:b.x+Math.random(),y:b.y+.6+Math.random()*.6,z:b.z+Math.random(),vx:0,vy:1.5,vz:0,t:0,c:'#7dff5a'})}
// ----- 모루: 고치기 · 합치기 · 마법 책 붙이기 -----
const repairMat=k=>{const it=ITEM[k];if(it.mat)return it.mat;if(it.kind==='armor')return k.split('_')[1];if(it.tier)return TIERS[it.tier-1][4];if(k==='shield'||k==='bow')return'plank';return null};
function mergeE(k,a,b){const r={...(a||{})};let n=0;for(const [e,v] of Object.entries(b||{})){if(!enchOK(k,e))continue;const cur=r[e]|0,nv=cur===v?Math.min(ENCH[e].max,v+1):Math.max(cur,v);if(nv!==cur){r[e]=nv;n+=nv}}return{e:Object.keys(r).length?r:null,n}}
function anvilResult(){const R=anvilRes0();if(R&&S.anv[0]&&S.anv[0].k==='ebook'&&S.anv[1]&&S.anv[1].k!=='ebook')R.sw=1;return R}
function anvilRes0(){let A=S.anv[0],Bq=S.anv[1];if(!A||!Bq)return null;if(A.k==='ebook'&&Bq.k!=='ebook'){const t=A;A=Bq;Bq=t}const it=ITEM[A.k];
 if(A.k==='ebook'&&Bq.k==='ebook'){const m=mergeE('ebook',A.e,Bq.e);return m.n?{q:{k:'ebook',n:1,e:m.e},cost:1+m.n,use:1}:null}
 if(!it.dur)return null;
 if(Bq.k===A.k){const d=Math.min(it.dur,A.d+Bq.d+Math.floor(it.dur*.12)),m=mergeE(A.k,A.e,Bq.e);if(d===A.d&&!m.n)return null;const q={...A,d};if(m.e)q.e=m.e;return{q,cost:2+m.n,use:1}}
 if(Bq.k==='ebook'){const m=mergeE(A.k,A.e,Bq.e);if(!m.n)return null;return{q:{...A,e:m.e},cost:1+m.n,use:1}}
 if(Bq.k===repairMat(A.k)){const per=Math.ceil(it.dur/4),need=Math.ceil((it.dur-A.d)/per);if(need<=0)return null;const u=Math.min(need,Bq.n);return{q:{...A,d:Math.min(it.dur,A.d+u*per)},cost:u,use:u}}
 return null}
function spendLevels(c){const L=xpLevel().l,p=(S.xp|0)-xpTotal(L);S.xp=xpTotal(Math.max(0,L-c))+Math.min(p,xpNeed(Math.max(0,L-c))-1)}
function takeAnvil(){const R=anvilResult();if(!R)return;if(!creative()&&xpLevel().l<R.cost){toast(`레벨 ${R.cost}이(가) 필요해요 (지금 ${xpLevel().l})`);return}
 if(!creative())spendLevels(R.cost);const mi=R.sw?1:0,main=S.anv[mi];if(main&&main.n>1)main.n-=1;else S.anv[mi]=null;const Bq=S.anv[1-mi];if(Bq){Bq.n-=R.use;if(Bq.n<=0)S.anv[1-mi]=null}giveQ(R.q);S.invV++;floatTip(`모루 완성! ${qName(R.q)}`)}

/*@OBX_LOGIC@*/
// ---------------- 그리기 ----------------

// ===== 하늘 (해·달·별·노을·네모 구름) — 화면 전체 한 번에 그려요 =====
let progSky=null,skyBuf=null;
const SKY_FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 sp;uniform vec3 f,r,u,sun,fc,zen,eye;uniform float tx,ty,day,tm,dim,glow,rain;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h2(i),h2(i+vec2(1,0)),q.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),q.x),q.y);}
vec2 tan2(vec3 d,vec3 s){vec3 a=normalize(cross(s,vec3(0.,0.,1.)));vec3 b=cross(a,s);return vec2(dot(d,a),dot(d,b))/max(dot(d,s),.001);}
void main(){vec3 d=normalize(f+r*sp.x*tx+u*sp.y*ty);
 if(dim>.5){vec3 c=fc;if(dim>1.5){vec3 g=floor(d*60.);float n=h3(g);c=mix(c,vec3(.16,.12,.2),step(.6,n)*.5);}gl_FragColor=vec4(c,1.);return;}
 float el=d.y;vec3 c=mix(fc,zen,smoothstep(-.02,.55,el));
 // 노을: 해가 지평선 가까이 있을 때 해 쪽 하늘이 주황빛
 vec2 dh=normalize(d.xz+1e-4),sh=normalize(sun.xz+1e-4);float sw=pow(max(dot(dh,sh),0.),3.)*(1.-smoothstep(0.,.45,max(el,0.)));c=mix(c,vec3(1.,.5,.22),sw*glow*.85);
 // 별 (밤)
 if(day<.55&&el>0.){vec3 g=floor(d*110.);float n=h3(g);if(n>.9965){float tw=.6+.4*sin(tm*2.+n*90.);c+=vec3(.9,.92,1.)*(1.-day/.55)*tw*(1.-rain);}}
 // 해 (네모)
 if(dot(d,sun)>0.){vec2 t=tan2(d,sun);float m=max(abs(t.x),abs(t.y));if(m<.085){c=mix(c,m<.06?vec3(1.,1.,.86):vec3(1.,.86,.42),1.-rain*.8);}else if(m<.26){c+=vec3(1.,.8,.5)*.18*(1.-m/.26)*(1.-rain);}}
 vec3 mo=-sun;if(dot(d,mo)>0.){vec2 t=tan2(d,mo);float m=max(abs(t.x),abs(t.y));if(m<.07){vec2 q=floor((t+.07)/.14*6.);float cr=step(.72,h2(q));c=mix(c,mix(vec3(.88,.9,.96),vec3(.62,.64,.72),cr),1.-rain*.8);}}
 // 구름: 높이 100에 떠 있는 평평한 네모 구름이 천천히 흘러가요
 if(el>.015){float H=100.-eye.y,t=H/el;vec3 p=eye+d*t;vec2 cell=floor((p.xz+vec2(mod(tm*.9,4096.),0.))/12.);
  float n=vn(cell*.23)*.7+vn(cell*.61+7.)*.3;float th=mix(.6,.32,rain);if(n>th){float fade=1.-smoothstep(220.,520.,t);float lit=mix(.1,1.,day*day);vec3 cc=mix(vec3(1.),vec3(.55,.57,.62),rain)*lit;c=mix(c,cc,.85*fade);}}
 gl_FragColor=vec4(c,1.);}`;
function initSky(){const p=gl.createProgram();gl.attachShader(p,sh('attribute vec2 a;varying vec2 sp;void main(){sp=a;gl_Position=vec4(a,.9999,1.);}',gl.VERTEX_SHADER));gl.attachShader(p,sh(SKY_FS,gl.FRAGMENT_SHADER));gl.linkProgram(p);progSky=p;skyBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)}
function skyInfo(){const ph=S?(S.t/S.set.day)%1:.2,a=(ph-.2)*Math.PI*2,sun=[-Math.sin(a),Math.cos(a),.18],l=Math.hypot(...sun);return{ph,sun:sun.map(v=>v/l),glow:Math.max(0,1-Math.abs(Math.cos(a))/.42)}}
function drawSky(cam,sk){if(!progSky)initSky();const f=cam.f,rl=Math.hypot(f[2],f[0])||1,r=[-f[2]/rl,0,f[0]/rl],u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]],ty=Math.tan(FOV/2),SI=skyInfo();
 gl.useProgram(progSky);const U=n=>gl.getUniformLocation(progSky,n);gl.uniform3fv(U('f'),f);gl.uniform3fv(U('r'),r);gl.uniform3fv(U('u'),u);gl.uniform1f(U('tx'),ty*VW/VH);gl.uniform1f(U('ty'),ty);gl.uniform3fv(U('sun'),SI.sun);gl.uniform3fv(U('fc'),sk.fc);gl.uniform3fv(U('zen'),sk.zen||sk.fc);gl.uniform3fv(U('eye'),cam.eye);
 gl.uniform1f(U('day'),sk.day??1);gl.uniform1f(U('tm'),performance.now()/1000);gl.uniform1f(U('dim'),S.dim==='n'?1:S.dim==='e'?2:0);gl.uniform1f(U('glow'),SI.glow);gl.uniform1f(U('rain'),S.rainK||0);
 gl.disable(gl.DEPTH_TEST);gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf);const a=gl.getAttribLocation(progSky,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);gl.disableVertexAttribArray(a);gl.enable(gl.DEPTH_TEST)}
function resize(){VW=G.rot?innerHeight:innerWidth;VH=G.rot?innerWidth:innerHeight;dpr=G.dpr(1.5);cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr);cv.style.width=VW+'px';cv.style.height=VH+'px';ov.width=cv.width;ov.height=cv.height;ov.style.width=VW+'px';ov.style.height=VH+'px'}
function skyCol(){if(S&&S.dim==='n')return{fc:[.32,.08,.06],br:.75,night:true,amb:.32};if(S&&S.dim==='e')return{fc:[.08,.05,.12],br:.7,night:true,amb:.36};const ph=(S.t/S.set.day)%1,day=Math.max(0,Math.min(1,Math.cos((ph-.2)*Math.PI*2)*1.6+.6)),k=1-day;const SI=skyInfo(),g=SI.glow*.35;let fc=[.62*(1-k)+.05*k,.8*(1-k)+.06*k,.96*(1-k)+.16*k];fc=[fc[0]*(1-g)+1*g,fc[1]*(1-g)+.62*g,fc[2]*(1-g)+.42*g];const zen=[.33*(1-k)+.01*k,.55*(1-k)+.015*k,1*(1-k)+.06*k];
 const rk=S.rainK||0;if(rk){const gr=(fc[0]+fc[1]+fc[2])/3;fc=fc.map(v=>v*(1-rk*.6)+gr*.55*rk*.6);for(let i=0;i<3;i++)zen[i]=zen[i]*(1-rk*.6)+gr*.5*rk*.6}
 return{fc,zen,day,br:(.62+.38*(1-k))*(1-rk*.2),night:k>.6,amb:creative()?.34:.22}}
function draw(cam){const sk=skyCol();if(fxLv('night')){sk.br=Math.max(sk.br,1);sk.amb=.85}if(S.dim==='b')sk.amb=Math.max(sk.amb,.42);if(LT.w!==world||LT.dim!==S.dim)LT.dirty=true;if(LT.dirty&&performance.now()-LT.t>120){LT.t=performance.now();relight()}S.sk=sk;S.camEye=cam.eye;if(S.shake){cam={...cam,eye:cam.eye.map(v=>v+(Math.random()-.5)*S.shake*.3)}}cam=nauseaCam(cam);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...sk.fc,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.CULL_FACE);drawSky(cam,sk);gl.enable(gl.DEPTH_TEST);
 const FAR=S.dim==='o'?300:120,FG=S.dim==='o'?[120,285]:[40,95];S.fog=FG;const proj=persp(FOV,VW/VH,.08,FAR),view=lookAt(cam.eye,[cam.eye[0]+cam.f[0],cam.eye[1]+cam.f[1],cam.eye[2]+cam.f[2]],camUp(cam)),m=mul(proj,view);S.mvp=m;
 gl.useProgram(progW);const U=n=>gl.getUniformLocation(progW,n);gl.uniformMatrix4fv(U('m'),false,m);gl.uniform3fv(U('cam'),cam.eye);gl.uniform3fv(U('fc'),sk.fc);gl.uniform1f(U('fn'),FG[0]);gl.uniform1f(U('ff'),FG[1]);gl.uniform1f(U('br'),sk.br);gl.uniform1f(U('amb'),sk.amb);gl.uniform3fv(U('hp'),[PL.x,PL.y+1,PL.z]);gl.uniform1f(U('hl'),HB.hl=heldLight());
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,atlasTex);gl.uniform1i(U('t'),0);const ap=gl.getAttribLocation(progW,'p'),au=gl.getAttribLocation(progW,'uv'),al=gl.getAttribLocation(progW,'l'),alt=gl.getAttribLocation(progW,'lt');
 gl.enableVertexAttribArray(ap);gl.enableVertexAttribArray(au);gl.enableVertexAttribArray(al);gl.enableVertexAttribArray(alt);
 let bud=6;const far2=(FAR+24)**2,cfl=Math.hypot(cam.f[0],cam.f[2]);for(const c of chunks){if(S.dim==='o'){const ddx=c.cx*16+8-cam.eye[0],ddz=c.cz*16+8-cam.eye[2],d2=ddx*ddx+ddz*ddz;if(d2>far2)continue;if(d2>2304&&cfl>.5&&(ddx*cam.f[0]+ddz*cam.f[2])/cfl<-.09*Math.sqrt(d2)-14)continue;if(c.dirty&&d2>110*110&&c.n&&bud--<=0){}else if(c.dirty)buildChunk(c)}else if(c.dirty)buildChunk(c);if(!c.n)continue;gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);gl.vertexAttribPointer(ap,3,gl.FLOAT,false,32,0);gl.vertexAttribPointer(au,2,gl.FLOAT,false,32,12);gl.vertexAttribPointer(al,1,gl.FLOAT,false,32,20);gl.vertexAttribPointer(alt,2,gl.FLOAT,false,32,24);gl.drawArrays(gl.TRIANGLES,0,c.n)}
 gl.disableVertexAttribArray(ap);gl.disableVertexAttribArray(au);gl.disableVertexAttribArray(al);gl.disableVertexAttribArray(alt);gl.vertexAttrib2f(alt,1,1);gl.uniform1f(U('cr'),0);
 drawDrops3D(m,cam,sk);drawCrack(m,cam,sk);
 // 조준 테두리
 if(S.tg){const b=S.tg.block,e=.004,X=b.x-e,Y=b.y-e,Z=b.z-e,W=1+2*e;const P=[[0,0,0],[1,0,0],[1,0,0],[1,0,1],[1,0,1],[0,0,1],[0,0,1],[0,0,0],[0,1,0],[1,1,0],[1,1,0],[1,1,1],[1,1,1],[0,1,1],[0,1,1],[0,1,0],[0,0,0],[0,1,0],[1,0,0],[1,1,0],[1,0,1],[1,1,1],[0,0,1],[0,1,1]];
  const Pv=G.Vox.prog(gl);gl.useProgram(Pv.p);gl.uniformMatrix4fv(Pv.m,false,m);gl.uniformMatrix4fv(Pv.w,false,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);gl.uniform3fv(Pv.cam,cam.eye);gl.uniform3fv(Pv.fc,sk.fc);gl.uniform1f(Pv.fn,999);gl.uniform1f(Pv.ff,1000);gl.uniform1f(Pv.ta,0);gl.uniform3fv(Pv.tint,[0,0,0]);
  gl.bindBuffer(gl.ARRAY_BUFFER,S_lbuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(P.flatMap(p=>[X+p[0]*W,Y+p[1]*W,Z+p[2]*W,0,0,0])),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(Pv.ap);gl.enableVertexAttribArray(Pv.ac);
  gl.vertexAttribPointer(Pv.ap,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(Pv.ac,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.LINES,0,P.length);gl.disableVertexAttribArray(Pv.ap);gl.disableVertexAttribArray(Pv.ac)}
 // 쉬운 건축 미리보기 (노란 상자)
 if(S.eb&&S.eb.a){const E=S.eb,Rg=S.ebP?ebRegion(E.a,S.ebP,E.m):[...E.a,...E.a],e=.02,X0=Rg[0]-e,Y0=Rg[1]-e,Z0=Rg[2]-e,X1=Rg[3]+1+e,Y1=Rg[4]+1+e,Z1=Rg[5]+1+e,big=(Rg[3]-Rg[0]+1)*(Rg[4]-Rg[1]+1)*(Rg[5]-Rg[2]+1)>EB_MAX,col=big?[1,.3,.3]:[1,.86,.2];
  const C=[[X0,Y0,Z0],[X1,Y0,Z0],[X1,Y0,Z1],[X0,Y0,Z1],[X0,Y1,Z0],[X1,Y1,Z0],[X1,Y1,Z1],[X0,Y1,Z1]],Ed=[0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7];
  const Pv=G.Vox.prog(gl);gl.useProgram(Pv.p);gl.uniformMatrix4fv(Pv.m,false,m);gl.uniformMatrix4fv(Pv.w,false,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);gl.uniform3fv(Pv.cam,cam.eye);gl.uniform3fv(Pv.fc,sk.fc);gl.uniform1f(Pv.fn,999);gl.uniform1f(Pv.ff,1000);gl.uniform1f(Pv.ta,0);gl.uniform3fv(Pv.tint,[0,0,0]);
  gl.bindBuffer(gl.ARRAY_BUFFER,S_lbuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(Ed.flatMap(i=>[...C[i],...col])),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(Pv.ap);gl.enableVertexAttribArray(Pv.ac);
  gl.vertexAttribPointer(Pv.ap,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(Pv.ac,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.LINES,0,Ed.length);gl.disableVertexAttribArray(Pv.ap);gl.disableVertexAttribArray(Pv.ac)}
 // 모찌들 (3D)
 const mo=[];const bob=PL.walkT?Math.abs(Math.sin(PL.walkT*10))*.06:0;if(cam.dist>1.2)mo.push({x:PL.x,y:PL.y+bob,z:PL.z,yaw:PL.face,sq:S.sneakNow?.72:undefined,skin:P.skin||'',acc:P.acc||'',body:P.body||'#fff4e2'});
 for(const r of MP.peers.values()){if(r.x==null||(r.dim||'o')!==S.dim)continue;mo.push({x:r.x,y:r.y+(r.wk?Math.abs(Math.sin(performance.now()/100))*.06:0),z:r.z,yaw:r.face,body:r.body,skin:r.skin||'',acc:r.acc||'',tint:r.hurtT>0?[1,.2,.2,.5]:null})}
 // 부서지는 조각 (작은 블록)
 for(const o of mo)o.lit=lightAt(o.x,o.y+.2,o.z,sk);G.Vox.drawMochis(gl,m,cam.eye,[sk.fc,40,95],mo);
 const now=performance.now()/1000,ml=mobList().map(q=>{const sh=q.t==='sheep'&&q.shorn,fl=q.t==='boom'&&q.fuse>0&&Math.floor(now*(4+q.fuse*6))%2;const sh2=q.t==='wolf'?!!q.owner:q.t==='horse'?!!q.saddle:sh;return{key:'mob_'+q.t+(sh2?'s':''),make:v=>MESH[q.t](v,sh2),x:q.x,y:q.y+(q.walk&&q.t!=='slime'?Math.abs(Math.sin(now*9+q.id))*.05:0),z:q.z,yaw:q.yaw,s:(MOB[q.t]&&MOB[q.t].sc||1)*(q.t==='boom'&&q.fuse>0?1+q.fuse*.08:1),sq:q.t==='slime'?(q.ground?.82:1.18):undefined,tint:q.hurt>0?[1,.15,.15,.55]:fl?[1,1,1,.7]:null}});
 for(const a of S.arrows){if(a.thr||a.fb)continue;ml.push(a.ice||a.zap?{key:'iarrow',make:ICEARROW_MESH,x:a.x,y:a.y,z:a.z,yaw:a.yaw||0,s:a.big?2.2:1,lit:1,tint:a.zap===1?[1,.72,.3,1]:a.zap===3?[.5,1,.5,1]:a.zap===4?[.45,.8,1,1]:a.zap===5?[.8,.5,1,1]:null}:{key:'arrow',make:ARROW_MESH,x:a.x,y:a.y,z:a.z,yaw:a.yaw||0})}for(const [k2,pa] of Object.entries(S.stands||{})){if(!pa||!pa.some(Boolean))continue;const [X,Y,Z]=k2.split(',').map(Number);if(!BD[getB(X,Y,Z)]||BD[getB(X,Y,Z)].shape!=='stand')continue;ml.push({key:'stand'+pa.map(q=>q?q.k:'').join(),make:STAND_MESH(pa),x:X+.5,y:Y,z:Z+.5,yaw:0})}for(const bm of S.beams||[])ml.push({key:'beam',make:BEAM_MESH,x:bm[0]+.5,y:bm[1]+1,z:bm[2]+.5,tint:[.75,.95,1,.6]});for(const E of S.ents||[])ml.push({key:E.t,make:E.t==='crystal'?CRYSTAL_MESH:E.t==='cart'?CART_MESH:BOAT_MESH,x:E.x,y:E.y,z:E.z,yaw:E.yaw||0});for(const T of S.tnt)ml.push({key:'tnt',make:TNT_MESH,x:T.x,y:T.y,z:T.z,tint:Math.floor(T.t*4)%2?[1,1,1,.6]:null});iceMeshes(ml);isle2Meshes(ml);vilMeshes(ml);
 for(const o of ml)if(o.key!=='beam'&&o.key!=='crystal'&&!o.glow)o.lit=lightAt(o.x,o.y+.2,o.z,sk);G.Vox.drawMeshes(gl,m,cam.eye,[sk.fc,40,95],ml);
 overlay(m,sk)}

// ===== 1인칭 손 (든 물건이 오른쪽 아래에 보이고, 캐거나 놓을 때 휘둘러요) =====
const handCv=document.createElement('canvas');
function drawHand(x,dt){if(!fp||S.dead||S.sleep>0)return;SWING=Math.max(0,SWING-dt*3.6);const k=held(),L=HB.lit,sw=SWING>0?Math.sin((1-SWING)*Math.PI):0;
 const sz=Math.min(VW,VH)*(k&&ITEM[k]&&ITEM[k].b!=null?.28:.34),bx=VW*.72+Math.sin(HB.walk*5)*8*HB.bob-sw*VW*.06,by=VH-sz*.62+Math.abs(Math.cos(HB.walk*5))*7*HB.bob+sw*sz*.28,rot=-.12-sw*.55;
 const W=Math.ceil(sz*1.6);if(handCv.width!==W){handCv.width=W;handCv.height=W}const h=handCv.getContext('2d');h.setTransform(1,0,0,1,0,0);h.clearRect(0,0,W,W);h.imageSmoothingEnabled=false;h.translate(W/2,W/2);h.rotate(rot);
 // 모찌 손 (말랑한 동그라미)
 const body=P.body||'#fff4e2';h.fillStyle=body;h.beginPath();h.ellipse(sz*.12,sz*.42,sz*.26,sz*.21,-.4,0,7);h.fill();h.fillStyle='rgba(0,0,0,.12)';h.beginPath();h.ellipse(sz*.16,sz*.5,sz*.22,sz*.12,-.4,0,7);h.fill();
 if(k){const img=iconImg(k);if(img.complete&&img.naturalWidth){const blk=ITEM[k]&&ITEM[k].b!=null;if(blk)h.drawImage(img,-sz*.48,-sz*.38,sz*.8,sz*.8);else{h.save();h.rotate(.25);h.drawImage(img,-sz*.55,-sz*.62,sz*.95,sz*.95);h.restore()}}}
 // 어두운 곳에서는 손도 어둡게
 if(L<.98){h.setTransform(1,0,0,1,0,0);h.globalCompositeOperation='source-atop';h.fillStyle=`rgba(0,0,0,${(1-L).toFixed(3)})`;h.fillRect(0,0,W,W);h.globalCompositeOperation='source-over'}
 x.drawImage(handCv,bx-W/2,by-W/2)}
// 진화 스킨 효과: 3D 모찌 위에 광장과 같은 진화 효과를 겹쳐 그려요 (벽 뒤에 있으면 안 그려요)
function evoOv(x,m){const e=S.camEye,L=[];const cm=S.lastCam,meX=cm&&cm.dist>1.2;
 if(meX&&(P.ev|0)>=2&&P.skin&&SKIN[P.skin])L.push({x:PL.x,y:PL.y,z:PL.z,ev:P.ev|0,sk:P.skin,me:1});
 for(const r of MP.peers.values()){if(r.x==null||r.dead||(r.dim||'o')!==S.dim)continue;if((r.ev|0)>=2&&r.skin&&SKIN[r.skin])L.push({x:r.x,y:r.y,z:r.z,ev:r.ev,sk:r.skin})}
 if(!L.length)return;if(window.__evoT)window.__evoOb=(window.__evoOb||0)+L.length;
 for(const q of L){const b=project(m,[q.x,q.y,q.z]),t=project(m,[q.x,q.y+.85,q.z]);if(!b||!t||b[2]>30)continue;
  if(e&&!q.me){const dx=q.x-e[0],dy=q.y+.4-e[1],dz=q.z-e[2],dl=Math.hypot(dx,dy,dz),h=ray(e,[dx/dl,dy/dl,dz/dl],dl);if(h&&h.t<dl-.5)continue}
  const s=Math.max(.2,Math.min(6,(b[1]-t[1])/32)),tr=SK_TIER[q.sk]|0,col=TIER_C[tr],skc=SKIN[q.sk].c,keep=ctx;ctx=x;
  try{x.save();x.translate(b[0],b[1]);x.scale(s,s);x.globalAlpha=.35;evoFx(q.ev,0,0,col,false,tr,skc,q.sk);x.globalAlpha=1;evoFx(q.ev,0,0,col,true,tr,skc,q.sk);x.restore()}catch(er){try{x.restore()}catch(_){}}finally{ctx=keep}}}
let lastOv=0;function overlay(m,sk){const nowO=performance.now()/1000,dtO=Math.min(.1,lastOv?nowO-lastOv:0);lastOv=nowO;const x=o2;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,VW,VH);x.textAlign='center';
 {const K=VH/(2*Math.tan(FOV/2)),now=performance.now()/1000;x.imageSmoothingEnabled=false;const e=S.camEye;for(const q of S.drops){if(isCube(q.k))continue;const by=q.y+.22+Math.sin(now*3+q.x*7)*.06,s=project(m,[q.x,by,q.z]);if(!s||s[2]>24)continue;
  if(e){const dx=q.x-e[0],dy=by-e[1],dz=q.z-e[2],dl=Math.hypot(dx,dy,dz),h=ray(e,[dx/dl,dy/dl,dz/dl],dl);if(h&&h.t<dl-.35)continue}
  const sz=.42*K/s[2],img=iconImg(q.k);if(img.complete){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(s[0]-sz*.35,s[1]+sz*.55,sz*.7,sz*.12);const sp=Math.cos(now*1.6+q.x*3.1+q.z*1.7),wd=Math.max(.12,Math.abs(sp))*sz,Lq=lightAt(q.x,q.y+.2,q.z,S.sk||sk);const im2=darkIcon(q.k,img,Lq);x.drawImage(im2,s[0]-wd/2,s[1]-sz/2,wd,sz);if(q.n>1&&q.n<64){x.drawImage(im2,s[0]-wd/2+sz*.15,s[1]-sz/2-sz*.15,wd,sz)}}}}
 drawOrbs(x,m);evoOv(x,m);
 for(const p of S.parts){const s=project(m,[p.x,p.y,p.z]);if(!s||s[2]>25)continue;const r=Math.max(2,10/s[2]);x.fillStyle=p.c;x.fillRect(s[0]-r/2,s[1]-r/2,r,r)}
 x.font='700 11px Galmuri11,system-ui,sans-serif';for(const r of MP.peers.values()){if(r.x==null||(r.dim||'o')!==S.dim)continue;const s=project(m,[r.x,r.y+1.3,r.z]);if(!s||s[2]>40)continue;const w=x.measureText(r.nick).width+10;x.fillStyle='rgba(16,14,34,.8)';x.fillRect(s[0]-w/2,s[1]-13,w,15);x.fillStyle='#fff';x.fillText(r.nick,s[0],s[1]-2)}
 {const s=project(m,[CX+.5,CY+1.6,CZ+.5]);if(s&&s[2]<30&&getB(CX,CY,CZ)){x.font='700 10px Galmuri11,system-ui,sans-serif';const t='원블록';const w=x.measureText(t).width+10;x.fillStyle='rgba(16,14,34,.6)';x.fillRect(s[0]-w/2,s[1]-12,w,14);x.fillStyle='#ffe08a';x.fillText(t,s[0],s[1]-2)}}
 x.font='700 13px Galmuri11,system-ui,sans-serif';for(const f of S.fl){const s=project(m,[f.x,f.y+f.t*.8,f.z]);if(!s)continue;x.globalAlpha=Math.max(0,1-f.t/1.4);x.lineWidth=3;x.strokeStyle='#100e22';x.strokeText(f.text,s[0],s[1]);x.fillStyle=f.col;x.fillText(f.text,s[0],s[1])}x.globalAlpha=1;
 const cx=input.aim?input.aim.x:VW/2,cy=input.aim?input.aim.y:VH/2,tg=S.tg;x.fillStyle=tg?'#fff':'rgba(255,255,255,.55)';x.fillRect(cx-1,cy-8,2,16);x.fillRect(cx-8,cy-1,16,2);
 if(PL.mineKey&&tg){const d=BD[getB(tg.block.x,tg.block.y,tg.block.z)];if(d){x.strokeStyle='#ffe08a';x.lineWidth=3;x.beginPath();x.arc(cx,cy,14,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,PL.mineT/(PL.mineNeed||d.h)));x.stroke()}}
 if(S.banner){x.globalAlpha=Math.min(1,S.banner.t*2);x.font='700 26px Galmuri11,system-ui,sans-serif';x.lineWidth=5;x.strokeStyle='#100e22';x.strokeText(S.banner.a,VW/2,VH*.3);x.fillStyle='#ffe08a';x.fillText(S.banner.a,VW/2,VH*.3);
  x.font='700 13px Galmuri11,system-ui,sans-serif';x.lineWidth=4;x.strokeText(S.banner.b,VW/2,VH*.3+24);x.fillStyle='#fff';x.fillText(S.banner.b,VW/2,VH*.3+24);x.globalAlpha=1}
 for(const a of S.arrows){if(a.fb){const s2=project(m,[a.x,a.y,a.z]);if(s2){const r=Math.max(3,(a.fb===2?.5:.25)*VH/(2*Math.tan(FOV/2))/s2[2]);x.fillStyle='#ff8a1a';x.beginPath();x.arc(s2[0],s2[1],r,0,7);x.fill();x.fillStyle='#ffe03a';x.beginPath();x.arc(s2[0],s2[1],r*.55,0,7);x.fill()}continue}if(!a.thr)continue;const s2=project(m,[a.x,a.y,a.z]);if(!s2)continue;const sz=Math.max(4,.3*VH/(2*Math.tan(FOV/2))/s2[2]),img=iconImg(ITEM[a.thr]?a.thr:a.thr.replace('splash_','potion_'));if(img.complete)x.drawImage(img,s2[0]-sz/2,s2[1]-sz/2,sz,sz)}
 if(S.fish){const F=S.fish,s2=project(m,[F.x,F.y-(F.bite>0?.25:0),F.z]),s3=project(m,[PL.x,PL.y+.9,PL.z]);if(s2){if(s3){x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1;x.beginPath();x.moveTo(s3[0],s3[1]);x.lineTo(s2[0],s2[1]);x.stroke()}x.fillStyle='#ff3a3a';x.fillRect(s2[0]-4,s2[1]-4,8,5);x.fillStyle='#fff';x.fillRect(s2[0]-4,s2[1]+1,8,3);if(F.bite>0){x.font='700 18px Galmuri11,sans-serif';x.fillStyle='#ffe08a';x.fillText('!  지금 톡!',s2[0],s2[1]-14)}}}
 if(S.touch&&S.touch.headWater&&!creative()){for(let i=0;i<10;i++){x.fillStyle=i<Math.ceil(S.air)?'#7ec8ff':'rgba(126,200,255,.2)';x.beginPath();x.arc(VW/2+60+i*13,VH-(G.rot?120:150),5,0,7);x.fill()}}
 drawRain(x,m,{eye:S.camEye});HB.lit=lightAt(PL.x,PL.y+.6,PL.z,sk);drawHand(x,dtO);drawTools(x);drawFx(x);drawBoss(x);drawDeco(x,m);vilDraw(x,m);
 if(S.flash>0){x.fillStyle=`rgba(255,30,40,${S.flash*.6})`;x.fillRect(0,0,VW,VH)}
 if(!creative()&&S.hp<=6&&!S.dead){const g=x.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.35,VW/2,VH/2,Math.max(VW,VH)*.7);g.addColorStop(0,'rgba(255,0,0,0)');g.addColorStop(1,`rgba(200,0,20,${.25+.15*Math.sin(performance.now()/200)})`);x.fillStyle=g;x.fillRect(0,0,VW,VH)}
 if(S.sleep>0){x.fillStyle=`rgba(5,5,20,${Math.min(1,S.sleep)})`;x.fillRect(0,0,VW,VH)}
 x.font='700 11px Galmuri11,system-ui,sans-serif';for(const q of mobList()){const M=MOB[q.t];if(!M)continue;const s=project(m,[q.x,q.y+1.35,q.z]);if(!s||(s[2]>5.5&&!q.name))continue;if(q.name){x.fillStyle='#ffe08a';x.lineWidth=3;x.strokeStyle='#100e22';x.strokeText(q.name,s[0],s[1]-12);x.fillText(q.name,s[0],s[1]-12)}if(s[2]>5.5)continue;x.fillStyle=M.pass?'#fff':'#ff8a8a';x.lineWidth=3;x.strokeStyle='#100e22';x.strokeText(M.n,s[0],s[1]);x.fillText(M.n,s[0],s[1])}
 if(sk.night){x.font='700 11px Galmuri11,system-ui,sans-serif';x.fillStyle='rgba(200,210,255,.8)';x.fillText('밤이에요',VW/2,(window.__sat||0)+20)}}
let hotSig='';const icons={};
// ================= 아이템 그림 (마크처럼 16×16 픽셀, 테두리 + 명암) =================
const mixC=(a,b,t)=>{const p=parseInt(a.slice(1,7),16),q=parseInt(b.slice(1,7),16),f=s=>Math.round(((p>>s)&255)*(1-t)+((q>>s)&255)*t);return'#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1)};
const RAMP=c=>({o:mixC(shade(c,.35),'#120f1c',.35),d:shade(c,.66),m:c,l:mixC(c,'#ffffff',.28),h:mixC(c,'#ffffff',.55),w:'#ffffff'});
const STICKP={S:'#8a5a2b',T:'#5e3a1a',U:'#b07a45'};
// 16줄짜리 그림. 글자 = 색 (o 테두리, d 어둡게, m 기본, l 밝게, h 더 밝게, w 하양, 그 밖은 pal에서)
function spr(x,map,pal){let x0=99,x1=-1,y0=99,y1=-1;map.forEach((r,y)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.'&&r[i]!==' '){x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,y);y1=Math.max(y1,y)}});if(x1<0)return;const ox=Math.floor((16-(x1-x0+1))/2)-x0,oy=Math.floor((16-(y1-y0+1))/2)-y0;
 for(let y=0;y<map.length;y++){const r=map[y];for(let i=0;i<r.length;i++){const ch=r[i];if(ch==='.'||ch===' ')continue;const col=pal[ch];if(!col)continue;x.fillStyle=col;x.fillRect(i+ox,y+oy,1,1)}}}
const SP={
 ingot:['.........oooo...','.......oohhhlo..','.....oohhhllldo.','...oohhhllllmdo.','.oohhhllllldmmo.','.olllllllldmmo..','.ommmmmmmdmmo...','.odddddddmmo....','.odddddddmo.....','.oooooooooo.....'],
 gem:['','','....oooooooo....','...ohhwhllllo...','..ohwhhlllmmmo..','.ohhhhllllmmmdo.','.olllllllmmmmdo.','..ommllllmmmdo..','...ommmmmmmdo...','....ommmmmddo...','.....ommmddo....','......ommdo.....','.......odo......','........o.......'],
 emerald:['.......oo.......','......ohho......','.....ohwhlo.....','....ohhhlmdo....','....ohhllmdo....','...ohhlllmmdo...','...ohllllmmdo...','...ollllmmmdo...','...ollmmmmddo...','....olmmmmdo....','....ommmmddo....','.....ommddo.....','......omdo......','.......oo.......'],
 raw:['','','......ooo.......','.....ohhlo.oo...','....ohllmdoldo..','...ohllmmmdlmdo.','..ohllmlmmmmddo.','..olllmmmmmdddo.','..olmmmdmmddddo.','..ommmmddmdddo..','...oddmdddddo...','....oodddddo....','......ooooo.....'],
 nugget:['','','','','','.......ooo......','......ohhlo.....','.....ohllmdo....','....ohllmmmdo...','....olmmmmddo...','.....oddddddo...','......oooooo....'],
 lump:['','','......ooooo.....','....oommlllo....','...omddmmlmmo...','..omdddmmmmddo..','..omdmddddmmdo..','..oddmmdddmddo..','..odddddmddddo..','...oddmddddmo...','....oodddddo....','......ooooo.....'],
 flint:['','','......oo........','.....ohlo.......','....ohllmo......','....olllmdo.....','...ohllmmmdo....','...ollmmmmddo...','..ohlmmmmmmddo..','..ollmmmddmddo..','...odmmmddddo...','....odddddoo....','.....ooooo......'],
 lapis:['','','......oo.oo.....','.....ohlohldo...','....ohlmmolmo...','...ohhlmmmmdo...','..oolllmmmmddo..','..ohllmmlmmddo..','..olmmmmlmmdo...','...oommmmmddo...','.....oddmddo....','......oooddo....','.........oo.....'],
 quartz:['','','','......oooo......','....oohhhloo....','..oohhllllmmoo..','.ohhlllllllmmdo.','.ollllllllmmmdo.','..oollllmmmdoo..','....oommmddo....','......oooo......'],
 shard:['','','..........oo....','.........ohdo...','........ohlmo...','.......ohlmdo...','......ohlmmo....','.....ohlmdo.....','....ohlmmo......','...ohlmdo.......','..ohlmmo........','..olmdo.........','..oddo..........','...oo...........'],
 dust:['','','','','','.......l........','....l..hl..m....','.....lhlml.l....','...m.lhmllmd....','..l.mlhmmlmdm...','..mlmmlmdmmdd...','.mdmmdmmdmdmdm..','..ddmdddmdddd...','...dddd.dddd....'],
 ball:['','','.....oooooo.....','....ohhllmmo....','...ohwhllmmmo...','..ohhhllmmmmdo..','..ohllmmmmmmdo..','..ollmmmmmmddo..','..ommmmmmmmddo..','..ommmmmmmdddo..','...odmmmddddo...','....oddddddo....','.....oooooo.....'],
 tear:['','.......oo.......','......ohlo......','.....ohllmo.....','.....ohlmmo.....','....ohwllmmo....','....ohhllmmo....','...ohlllmmmdo...','...ollllmmmdo...','...olllmmmddo...','....olmmmddo....','.....oddddo.....','......oooo......'],
 star:['','.......oo.......','......ohho......','......ohlo......','..ooooohlmoooo..','..ohhhhwllmmmo..','...ohhlllllmo...','....ohlllmmo....','....ollmlmmo....','...ollmoomlmo...','...olmo..omdo...','..odmo....omdo..','..ooo......ooo..'],
 hide:['','','...oooooooooo...','..ohhllllllmmo..','..ohllllllmmmo..','...ollllllmmo...','...olllmmmmmdo..','..ollllmmmmmdo..','..olllmmmmmddo..','..ollmmmmmmddo..','..ommmmmmmddo...','...odddmmddo....','....oooooooo....'],
 meat:['','','.....ooooooo....','...oommmmllloo..','..odmmlllllllmo.','.odmmllwwlllllmo','.odmmllwwllllmdo','.odmmmllllllmddo','.oddmmmmmmmmmddo','..oddddmmmmdddo.','...ooodddddddo..','......oooooooo..'],
 drum:['','','.......oooo.....','.....oohllmo....','....ohllllmmo...','....ollllmmmdo..','....olllmmmmdo..','....olmmmmmddo..','.....ommmmddo...','......oddddo....','.....owwoooo....','....owwo........','...owwo.........','..owwwo.........','..owo...........','..oo............'],
 fish:['','','','','..........ooo...','.....oooooohho..','...oohllllllmo..','.ooohlwlllllmdo.','ohhohllollllmdo.','olmoolllllllmo..','oddoommmmmmddo..','.ooo.ooddddooo..','......ooooo.....'],
 carrot:['','............oo..','..........oogoo.','...........ogo..','..........oogo..','........ooooo...','.......ohllo....','......ohlmdo....','.....ohlmdo.....','....ohlmdo......','...ohlmdo.......','...olmdo........','..olmdo.........','..odo...........','..oo............'],
 potato:['','','','.....oooooo.....','...oohllllmoo...','..ohllllllmmmo..','.ohllmlllllmmdo.','.olllllllmmmddo.','.ollllmllmmmddo.','.ommmlllmmmdddo.','..oommmmmddddo..','....ooodddooo...','.......ooo......'],
 beet:['','.....o..o.......','....ogoogo......','.....ogogo......','......ogo.......','.....ooooo......','....ohllmmo.....','...ohllmmmdo....','...olllmmmdo....','...olmmmmddo....','....ommmddo.....','.....odddo......','......odo.......','.......o........'],
 seeds:['','','','','','','....l....m......','.....m.......l..','..........m.....','...l..m.l.......','........m...m...','..m.l........l..','.......l..m.....','....m.......m...'],
 bowl:['','','','','','','','.oooooooooooooo.','.occcccccccccco.','.oCCCcccccCCCco.','..ommmmmmmmmmo..','..ohllmmmmmmdo..','...olmmmmmmdo...','....oddddddo....','.....oooooo.....'],
 bottle:['','......oooo......','......occo......','.......oo.......','......ogwo......','......ogwo......','.....oghllo.....','....ogllllmo....','...ogllmmmmmo...','...owlmmmmmmo...','...ohlmmmmmdo...','...olmmmmmmdo...','....odmmmmdo....','.....oooooo.....'],
 splash:['','......oooo......','......occo......','......owgo......','.....owggo......','....owlllmo.....','...owlhlmmmo....','..oglhlmmmmmo...','..ohlhlmmmmmdo..','..ollmmmmmmmdo..','..olmmmmmmmddo..','...odmmmmmddo...','....oodddddo....','......ooooo.....'],
 disc:['','.....oooooo.....','...ooKKKKKKoo...','..oKKkkkkkkKKo..','..oKkkLLLLkkKo..','.oKkkLLhLLLkkKo.','.oKkLLLooLLLkKo.','.oKkLLooooLLkKo.','.oKkLLLooLLLkKo.','.oKkkLLLLLLkkKo.','..oKkkLLLLkkKo..','..oKKkkkkkkKKo..','...ooKKKKKKoo...','.....oooooo.....'],
 dye:['','','.......oo.......','......ohlo......','.....ohllmo.....','....ohlllmmo....','...ohllllmmmo...','...ohllmmmmdo...','..ohllmmmmmmdo..','..ollmmmmmmddo..','..ommmmmmmmddo..','...oddmmmmddo...','....oodddddo....','......oooo......'],
 helm:['','','','','...oooooooooo...','..ohhlllllllmo..','.ohhllllllllmdo.','.ohllooooooomdo.','.olmo......omdo.','.olmo......omdo.','.oddo......oddo.','..oo........oo..'],
 chest:['','..ooo......ooo..','.ohlmooooooomdo.','.ohlllllllllmdo.','.ohllllllllmmdo.','..oolllllllmoo..','....ollllllmo...','....ollllmmmo...','....olllmmmdo...','....ollmmmmdo...','....olmmmmddo...','....oddddddo....','.....oooooo.....'],
 legs:['','','...oooooooooo...','...ohhllllmmo...','...ohllllllmo...','...olllooolmo...','...ollo..olmo...','...ollo..olmo...','...olmo..olmo...','...olmo..ommo...','...olmo..ommo...','...oddo..oddo...','...oooo..oooo...'],
 feet:['..ooo.....ooo...','..ohlo....ohlo..','..ohlo....ohlo..','..olmo....olmo..','.ohllo...ohllo..','ohllmo..ohllmo..','oddddo..oddddo..','oooooo..oooooo..'],
 pick:['','.....oooooo.....','....ohhhhllo....','.....oooomllo...','.........omldo..','.........oSomdo.','........oSo.odo.','.......oSo...oo.','......oSo.......','.....oSo........','....oSo.........','...oSo..........','..oTo...........','..oo............'],
 axe:['........ooo.....','.......ohhlo....','......ohhllmo...','......ohllmSo...','.......olmSmo...','........oSodo...','.......oSo.o....','......oSo.......','.....oSo........','....oSo.........','...oSo..........','..oTo...........','..oo............'],
 shovel:['','..........ooo...','.........ohlmo..','........ohlmmdo.','........ollmddo.','.........omddo...','........oSoo....','.......oSo......','......oSo.......','.....oSo........','....oSo.........','...oSo..........','..oTo...........','..oo............'],
 hoe:['','......oooooo....','.....ohhlllmo...','......ooooSmdo..','.........oSoo...','........oSo.....','.......oSo......','......oSo.......','.....oSo........','....oSo.........','...oSo..........','..oTo...........','..oo............'],
 sword:['.............ooo','............ohho','...........ohlmo','..........ohlmo.','.........ohlmo..','........ohlmo...','.......ohlmo....','..oo..ohlmo.....','..oGoohlmo......','...oGolmo.......','....oGoo........','....oSoGo.......','...oSo.oGo......','..oSo...oo......','.oTo............','.oo.............'],
 bucket:['','','','..oooooooooooo..','.oddddddddddddo.','.odccccccccccdo.','.ohoooooooooomo.','..ohllllllmmdo..','..ohllllllmmdo..','..olllllllmmdo..','...ollllmmmdo...','...olllmmmmdo...','....oddddddo....','.....oooooo.....'],
 map:['','.oooooooooooooo.','.oppppppppppppo.','.opGGpppbbbpppo.','.opGGGppbbbbppo.','.oppGpppppbbppo.','.opppprrrpppppo.','.oppprrrrrppGpo.','.oppppprrppGGpo.','.obbppppppGGGpo.','.obbbpppppppppo.','.opppppppppppPo.','.oPPPPPPPPPPPPo.','.oooooooooooooo.'],
 compass:['','.....oooooo.....','...ooggggggoo...','..oggpppppppgo..','..ogpppprpppgo..','.ogpppprrrpppgo.','.ogppppprpppPgo.','.ogppppoooppPgo.','.ogpppppbpppPgo.','.ogpppppbbppPgo.','..ogppppbpppgo..','..oggPPPPPPggo..','...ooggggggoo...','.....oooooo.....'],
 clock:['','.....oooooo.....','...ooggggggoo...','..oggyyyyyyggo..','..ogyyyyyyyygo..','.ogyyyyyyyyyygo.','.ogyyyyyyyyyygo.','.ogbbbyyyyyybgo.','.ogbbbbbbbbbbgo.','.ogbbbbbbbbbbgo.','..ogbbbbbbbbgo..','..oggbbbbbbggo..','...ooggggggoo...','.....oooooo.....'],
 nametag:['','','','','..........oo....','.........oSSo...','....oooooooSo...','...ohllllllmo...','..ohlllllllmdo..','.ooolldddllmdo..','.o.ollllllmmdo..','.ooolllllllmdo..','...ommmmmmmdo...','....oooooooo....'],
 lead:['','','.......ooo......','......oSSSo.....','.....oSoooSo....','.....oSo.oSo....','......oSSSo.....','.......oSo......','........oSo.....','.........oSo....','..........oSo...','...........oSo..','............oo..'],
 saddle:['','','','....ooooooo.....','...ohlllllmo....','..ohllllllllo...','..olllmmmmmlmo..','.ommmmmmmmmmmdo.','.oddmmmmmmmmddo.','..ooodddddddoo..','....oo.....oo...','....ogo....ogo..','....ogo....ogo..','.....o......o...'],
 cart:['','','','','','.oooooooooooooo.','.oddddddddddddo.','.ohllllllllllmo.','.ollllllllllmmo.','..ommmmmmmmmmo..','..oddddddddddo..','...ooooooooooo..','...oKo....oKo...','....o......o....'],
 boat:['','','','','','','','.oo..........oo.','.oloooooooooolo.','.ohllllllllllmo.','.ollllllllllmmo.','..ommmmmmmmmdo..','...odddddddddo..','....ooooooooo...'],
 shell:['','','......oooo......','....oohhhloo....','...ohhllllmmo...','..ohlllmmlmmdo..','..ollommmlmddo..','.ollmmmmmmmmddo.','.oooooooooooooo.','.oddddddddddddo.','..oddddddddddo..','...oooooooooo...'],
 firework:['','','.....r.y........','...y..b..r......','.....rro........','....o.oSo.......','.......oSo......','......ohllo.....','......ohllmo....','......olllmo....','......ollmmo....','......olmmdo....','......oddddo....','.......oooo.....'],
 crystal:['','.......oo.......','......owwo......','.....owhhlo.....','....ohhhllmo....','....ohhllmmo....','.....ohlmmo.....','......omdo......','....oooddooo....','...oRRRRRRRRo...','...oRrrrrrrRo...','...oRRRRRRRRo...','....oooooooo....'],
 fstee:['','','..ooo...........','.ohlmo..........','.ollmo..........','..ooo...........','.....oo.........','....ohho........','.....ollo.......','......omlo......','.......omlo.....','........oddooo..','.........ooddo..','............oo..'],
 rod:['............o...','...........oSo..','..........oSos..','.........oSo.s..','........oSo..s..','.......oSo...s..','......oSo....s..','.....oSo.....s..','....oSo......s..','...oSo.......s..','..oSo.......ooo.','.oTo........oco.','.oo..........o..'],
 quill:['','','.oooooooooo.....','.ohhhhhhhhoo....','.oaaaaaaaaoo..o.','.oaaaaaaaaoo.owo','.oaaaggaaaoo.ow.','.oaaaaaaaaooow..','.oaaaaaaaaoowo..','.oaaaaaaaaoow...','.oaaaaaaaaooo...','.oooooooooo.....'],
 foot:['','','........ooo.....','.......ohhlo....','......ohlllmo...','......olllmmo...','.....ohllmmo....','.....olllmdo....','....ohllmmo.....','...ohllmmdo.....','..ohhlmmddo.....','..oddooodo......','...oo...oo......'],
 inksac:['','','.....oooooo.....','....ohhllmmo....','...ohllmmmmdo...','...olllmmmmdo...','...ollmmmmmdo...','...ommmmmmddo...','....ommmmddo....','.....ommddo.....','....o.odo.o.....','...o.o.o.o.o....','..o...o...o.....'],
 rodb:['','','............oo..','...........ohho.','..........ohlmo.','.........ohlmo..','........ohlmo...','.......ohlmo....','......ohlmo.....','.....ohlmo......','....ohlmo.......','...ohlmo........','..ohlmo.........','..oddo..........','...oo...........'],
 elytra:['','','..ooooo..ooooo..','.ohhllo..ohhllo.','.ohllmo..ohllmo.','.ollmmo..ollmmo.','.olmmmo..olmmmo.','.ommmdo..ommmdo.','..ommdo..ommdo..','..omddo..omddo..','...odo....odo...','...oo......oo...'],
 apple:['.......o........','......oSo.gg....','.......oSgg.....','...ooooSoooo....','..ohhllmllmmo...','.ohwhllllmmmdo..','.ohhllllmmmmdo..','.ollllllmmmmdo..','.olllllmmmmddo..','.ommmmmmmmmddo..','..ommmmmmmddo...','...oommmmddo....','.....oo.oo......'],
 cookie:['....oooooo....','..oohllllmoo..','.ohllDllllmmo.','.ollllllDlmmo.','ollDlllllllmdo','olllllllDllmdo','ollllDlllllmdo','.olllllllmmdo.','.oDmmmmmmmddo.','..oommmmmddo..','....oooooo....'],
 pie:['....oooooooo....','..ooppppppppoo..','.oppPPPPPPPPppo.','.opPPPPPPPPPPpo.','.oCCCCCCCCCCCCo.','.ocCCCCCCCCCCco.','..occcccccccco..','...oooooooooo...'],
 melon:['','','','','..oooooooooooo..','..oGGGGGGGGGGo..','..oggggggggggo..','...ohhkhhhkhho...','...olllllllllo...','....ollkllklo....','.....ommmmmo.....','......ommmo......','.......ooo.......'],
};
// 물약 색
const POTC=k=>{const it=ITEM[k];return it&&it.c||'#3478e0'};
function itemSprite(k,x,it){if(it.spr&&it.spr(x,it))return true;const c=it.c||'#cccccc',R=RAMP(c),P=(o)=>Object.assign({},R,STICKP,o||{});let m=null,pal=null;
 const TOOL={wood:'#a8783f',stone:'#8a8f9a',iron:'#e3e3e8',gold:'#ffd23f',crystal:'#4fe3ea'};
 const toolMat=k=>/1$/.test(k)?TOOL.wood:/2$/.test(k)?TOOL.stone:/3$/.test(k)?TOOL.iron:/4$/.test(k)?TOOL.crystal:/_g$/.test(k)?TOOL.gold:c;
 if(/^(pick|axe|shovel|hoe|sword)(\d|_g)$/.test(k)){const t=k.replace(/(\d|_g)$/,'');const mc=toolMat(k);m=SP[t==='pick'?'pick':t];pal=P({...RAMP(mc),G:shade(mc,.55)})}
 else if(k==='wind_cape'){m=['.....oooooo.....','....oYhhhhYo....','....ohllllmo....','...ohlllmmmdo...','...ollmmmmmdo...','..ohlmmwmmmddo..','..olmmwwmmmddo..','.ohlmmmwmmmmddo.','.olmmmmmmwmmddo.','ohlmmmmmwwmmmddo','olmmmmmmmwmmmddo','olmmmmmmmmmmmddo','odmmdmmdmmdmmddo','.oo.oo.oo.oo.oo.'];pal={...RAMP(c),Y:'#ffd23f',w:'#e8fffb'}}
 else if(k==='cloud_boots'){m=['...ooo.....ooo..','...ohlo....ohlo.','...ohlo....ohlo.','...olmo....olmo.','..ohllo...ohllo.','.ohllmo..ohllmo.','.oddddo..oddddo.','.oooooo..oooooo.','..owwo.owwwo.oo.','.owwwwowwwwwowwo','owwwwwwwwwwwwwwo','.ohhhhhhhhhhhho.','..oooooooooooo..'];pal={...RAMP(c),w:'#ffffff',h:'#dcefff'}}
 else if(k==='magnet_stone'){m=['....oooooooo....','..oommmmmmmmoo..','.omlllhhhhlllmo.','.omlloooooollmo.','omlo........olmo','omlo........olmo','omlo........olmo','omlo........olmo','oRro........obBo','oRro........obBo','oRro........obBo','oooo........oooo'];pal={...RAMP(c),R:'#e8413a',r:'#ff8a7a',B:'#3a6ae8',b:'#8ab0ff'}}
 else if(it.kind==='armor'){const mat=k.split('_')[1];const mc=mat==='leather'?'#a0643a':mat==='chain'?'#9aa0ad':mat==='iron'?'#e3e3e8':mat==='gold'?'#ffd23f':mat==='crystal'?'#4fe3ea':c;m=SP[['helm','chest','legs','feet'][it.part]];pal=RAMP(mc);if(mat==='chain'){spr(x,m,pal);x.fillStyle='rgba(20,18,30,.45)';for(let yy=0;yy<16;yy++)for(let xx=(yy%2);xx<16;xx+=2){const d=x.getImageData(xx,yy,1,1).data;if(d[3]>0&&!(d[0]<60&&d[1]<60))x.fillRect(xx,yy,1,1)}return true}}
 else if(['iron','gold','brick','nether_brick'].includes(k)){m=SP.ingot;pal=RAMP(k==='iron'?'#dcdce2':k==='gold'?'#f8c81e':k==='brick'?'#b4553a':'#4e2228')}
 else if(k==='crystal'){m=SP.gem;pal=RAMP('#4fe3ea')}else if(k==='emerald'){m=SP.emerald;pal=RAMP('#22c35a')}
 else if(k==='raw_iron'||k==='raw_gold'){m=SP.raw;pal=RAMP(k==='raw_iron'?'#d0a585':'#e8b428')}
 else if(k==='iron_nugget'||k==='gold_nugget'){m=SP.nugget;pal=RAMP(k==='iron_nugget'?'#d8d8de':'#f8c81e')}
 else if(k==='coal'){m=SP.lump;pal={o:'#0e0c14',d:'#1f1f26',m:'#34343e',l:'#4a4a56'}}
 else if(k==='flint'){m=SP.flint;pal=RAMP('#4a4a52')}else if(k==='lapis'){m=SP.lapis;pal=RAMP('#2850c8')}
 else if(k==='quartz'){m=SP.quartz;pal=RAMP('#e8ddd2')}else if(k==='prismarine_shard'){m=SP.shard;pal=RAMP('#5aa89a')}
 else if(k==='prismarine_crystals'){m=SP.dust;pal=RAMP('#b8e8d8')}else if(k==='nether_star'){m=SP.star;pal=RAMP('#e8e8f8')}
 else if(['sugar','glowstone_dust','gunpowder','bone_meal','blaze_powder'].includes(k)){m=SP.dust;pal=RAMP(k==='gunpowder'?'#5c5c62':k==='bone_meal'?'#e8e8f0':k==='sugar'?'#f4f4f8':c)}
 else if(['snowball','slimeball','jelly','magma_cream','ender_pearl','clay_ball','spider_eye','fermented_eye','chorus_fruit','popped_chorus','ender_eye'].includes(k)){m=SP.ball;pal=RAMP(k==='ender_pearl'?'#1f7a68':k==='ender_eye'?'#3aa86a':k==='slimeball'||k==='jelly'?'#6fd86a':c);spr(x,m,pal);
   if(k==='ender_eye'){x.fillStyle='#0e2a1a';x.fillRect(6,6,4,5);x.fillStyle='#bff0a8';x.fillRect(6,6,1,1)}
   else if(k==='spider_eye'||k==='fermented_eye'){x.fillStyle='#1a0a10';x.fillRect(7,7,3,3)}else if(k==='magma_cream'){x.fillStyle='#ffd86a';for(const [a,b] of [[5,6],[9,5],[10,9],[6,10]])x.fillRect(a,b,2,1)}
   else if(k==='chorus_fruit'||k==='popped_chorus'){x.fillStyle=shade(c,.55);for(const [a,b] of [[5,5],[9,7],[6,9],[10,10]])x.fillRect(a,b,1,1)}return true}
 else if(k==='ghast_tear'){m=SP.tear;pal=RAMP('#d8ecff')}
 else if(k==='leather'||k==='rabbit_hide'){m=SP.hide;pal=RAMP(c)}
 else if(['raw_beef','steak','raw_mutton','cooked_mutton','raw_meat','cooked_meat','rotten_flesh','raw_rabbit','cooked_rabbit'].includes(k)){m=SP.meat;pal=P({...RAMP(c),w:k==='rotten_flesh'?'#5a7a3a':mixC(c,'#ffffff',.65)})}
 else if(k==='raw_chicken'||k==='cooked_chicken'){m=SP.drum;pal=P({...RAMP(c),w:'#f4ecdc'})}
 else if(['raw_fish','cooked_fish','raw_salmon','cooked_salmon','clownfish','pufferfish'].includes(k)){if(k==='pufferfish'){m=SP.ball;pal=RAMP('#e8c83a');spr(x,m,pal);x.fillStyle='#5a4a1a';for(const [a,b] of [[3,6],[12,6],[7,2],[7,13],[4,11],[11,11]])x.fillRect(a,b,1,1);x.fillStyle='#111';x.fillRect(5,6,1,1);return true}m=SP.fish;pal=RAMP(c);spr(x,m,pal);if(k==='clownfish'){x.fillStyle='#fff';x.fillRect(6,5,1,7);x.fillRect(10,5,1,7)}x.fillStyle='#111';x.fillRect(12,7,1,1);return true}
 else if(k==='carrot'||k==='golden_carrot'){m=SP.carrot;pal=P({...RAMP(k==='carrot'?'#f0801a':'#f8c81e'),g:'#3f9a3a'})}
 else if(['potato','baked_potato','poison_potato'].includes(k)){m=SP.potato;pal=RAMP(c)}
 else if(k==='beetroot'){m=SP.beet;pal=P({...RAMP('#a8203a'),g:'#3f9a3a'})}
 else if(['seeds','beet_seeds','pumpkin_seeds','melon_seeds','cocoa','nether_wart'].includes(k)){m=SP.seeds;pal=RAMP(k==='seeds'?'#5fb83a':k==='melon_seeds'?'#2a2a20':c);if(k==='melon_seeds'){pal.l='#5a5a40';pal.m='#2a2a20'}if(k==='cocoa'||k==='nether_wart'){m=SP.nugget;spr(x,m,pal);x.fillStyle=pal.d;x.fillRect(4,9,3,2);x.fillRect(10,4,3,2);return true}}
 else if(['bowl','mushroom_stew','beet_soup','rabbit_stew'].includes(k)){const b=RAMP('#8a5a2b');m=SP.bowl;pal={...b,c:k==='bowl'?b.d:k==='mushroom_stew'?'#c8a07a':k==='beet_soup'?'#a81a3a':'#a8703a',C:k==='bowl'?b.o:k==='mushroom_stew'?'#9a6a4a':k==='beet_soup'?'#7a1428':'#7a4a20'}}
 else if(/^(potion|splash)_/.test(k)||k==='glass_bottle'||k==='xp_bottle'){const sp=k.startsWith('splash_');m=sp?SP.splash:SP.bottle;const lc=k==='glass_bottle'?null:k==='xp_bottle'?'#7dff3a':POTC(k);const L=lc?RAMP(lc):null;pal={o:'#2a2a3a',c:'#8a5a2b',g:'#c8e4f4',w:'#ffffff',h:L?L.h:'#e8f6ff',l:L?L.l:'#d8eef8',m:L?L.m:'#c8e4f4',d:L?L.d:'#a8c8dc'};if(!lc){pal.h=pal.l=pal.m=pal.d='rgba(200,228,244,.35)'}}
 else if(k==='jukebox_disc'||k.startsWith('disc_')){m=SP.disc;pal={o:'#0a0a10',K:'#1c1c24',k:'#2c2c36',L:k==='jukebox_disc'?'#5a5a66':c,h:'#ffffff'}}
 else if(k.startsWith('dye_')){m=SP.dye;pal=RAMP(c)}
 else if(['bucket','milk','water_bucket','lava_bucket'].includes(k)){m=SP.bucket;pal={...RAMP('#c9ccd6'),c:k==='bucket'?'#4a4d56':k==='milk'?'#f8f8f8':k==='water_bucket'?'#3478e0':'#ff7a1a'}}
 else if(k==='map'){m=SP.map;pal={o:'#3a2a1a',p:'#e8dcb8',P:'#c8b890',G:'#5aa84a',b:'#5a8ae0',r:'#c84a3a'}}
 else if(k==='compass'){m=SP.compass;pal={o:'#1a1a24',g:'#8a8a96',p:'#d8d8e0',P:'#b8b8c4',r:'#e03a3a',b:'#3a3a48'}}
 else if(k==='clock'){m=SP.clock;pal={o:'#3a2a00',g:'#c89a10',y:'#5ab8f0',b:'#3a3a48'}}
 else if(k==='name_tag'){m=SP.nametag;pal=P(RAMP('#e8dcb8'))}else if(k==='lead'){m=SP.lead;pal=P({S:'#c8a87a'})}
 else if(k==='saddle'){m=SP.saddle;pal=P({...RAMP('#8a4a2a'),g:'#9aa0ad'})}else if(k==='minecart'){m=SP.cart;pal={...RAMP('#9a9aa4'),K:'#3a3a44'}}
 else if(k==='boat'){m=SP.boat;pal=RAMP('#a0703c')}else if(k==='shulker_shell'){m=SP.shell;pal=RAMP(c)}
 else if(k==='firework'){m=SP.firework;pal=P({...RAMP('#d84a3a'),r:'#ff5a5a',y:'#ffd23f',b:'#5aa8ff'})}
 else if(k==='end_crystal'){m=SP.crystal;pal={...RAMP('#e8c8ff'),R:'#3a2a4a',r:'#6a4a8a'}}
 else if(k==='flint_steel'){m=SP.fstee;pal=RAMP('#9a9aa4')}else if(k==='fishing_rod'){m=SP.rod;pal=P({s:'#e6e6ee',c:'#9aa0ad'})}
 else if(k==='book_quill'){m=SP.quill;pal={o:'#2a1a10',h:'#c88a5a',a:'#8a4a2a',g:'#3a2a1a',w:'#ffffff'}}
 else if(k==='rabbit_foot'){m=SP.foot;pal=RAMP('#e0c8a0')}else if(k==='ink_sac'){m=SP.inksac;pal=RAMP('#2a2a3a')}
 else if(k==='blaze_rod'){m=SP.rodb;pal=RAMP('#ffb020')}else if(k==='elytra'){m=SP.elytra;pal=RAMP('#8a8ab8')}
 else if(k==='apple'||k==='golden_apple'){m=SP.apple;pal=P({...RAMP(k==='apple'?'#d42a2a':'#f8c81e'),g:'#4aa845',S:'#6b4423'})}
 else if(k==='cookie'){m=SP.cookie;pal={...RAMP('#c8864a'),D:'#4a2a14'}}else if(k==='pumpkin_pie'){m=SP.pie;pal={o:'#4a2a10',p:'#f0a040',P:'#d8802a',C:'#e8c078',c:'#c8984a'}}
 else if(k==='glistering_melon'){m=SP.melon;pal={o:'#3a2a00',G:'#3f9a3a',g:'#8ad86a',h:'#ffe060',l:'#ffd23f',m:'#e8b020',k:'#fff8c0'}}
 if(!m)return false;spr(x,m,pal);return true}
// ---- 모양 블록(반 블록·계단·버튼·감압판·울타리…)은 진짜 모양대로 입체로 ----
const ICON_BOXES={button:[[.1875,.25,.3125,.8125,.75,.6875]],plate:[[0,0,0,1,.125,1]],carpet:[[0,0,0,1,.0625,1]],trapdoor:[[0,0,0,1,.1875,1]],stairs:[[0,0,0,1,.5,1],[0,.5,0,1,1,.5]],slab:[[0,0,0,1,.5,1]],
 fence:[[.0625,0,.375,.3125,1,.625],[.6875,0,.375,.9375,1,.625],[.3125,.375,.4375,.6875,.5625,.5625],[.3125,.75,.4375,.6875,.9375,.5625]],
 wall:[[0,0,.3125,1,.8125,.6875],[.25,0,.25,.75,1,.75]],gate:[[0,0,.4375,.125,1,.5625],[.875,0,.4375,1,1,.5625],[.125,.375,.4375,.875,.5625,.5625],[.125,.75,.4375,.875,.9375,.5625]],
 bed:[[0,0,0,1,.5625,1]],farm:[[0,0,0,1,.9375,1]],cactus:[[.0625,0,.0625,.9375,1,.9375]],pot:[[.25,0,.25,.75,.5,.75]],eframe:[[0,0,0,1,.8125,1]],lamp:null};
const FLAT_SHAPES=new Set(['door','pane','ladder','panel','banner','lever','portal']);
function isoBoxes(x,boxes,d){const ex=[15/16,7.5/16],ez=[-15/16,7.5/16],P=(X,Y,Z)=>[16+(X-Z)*15,16+(X+Z)*7.5-Y*15];
 const tile=t=>[(t%AT)*16,Math.floor(t/AT)*16];x.imageSmoothingEnabled=false;
 const face=(t,M,sx,sy,sw,sh,dk)=>{x.save();x.setTransform(...M);const [tx,ty]=tile(t);x.drawImage(atlasCv,tx+sx,ty+sy,sw,sh,sx-.03,sy-.03,sw+.06,sh+.06);if(dk){x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(0,0,0,${dk})`;x.fillRect(sx,sy,sw,sh)}x.restore()};
 const bs=[...boxes].sort((a,b)=>(a[0]+a[3]+a[2]+a[5])-(b[0]+b[3]+b[2]+b[5])||a[1]-b[1]);
 for(const [x0,y0,z0,x1,y1,z1] of bs){const T=d.t,Sd=d.s;
  {const o=P(0,y1,0);face(T,[ex[0],ex[1],ez[0],ez[1],o[0],o[1]],x0*16,z0*16,(x1-x0)*16,(z1-z0)*16,0)}
  {const o=P(0,1,z1);face(Sd,[ex[0],ex[1],0,15/16,o[0],o[1]],x0*16,(1-y1)*16,(x1-x0)*16,(y1-y0)*16,.18)}
  {const o=P(x1,1,1);face(Sd,[-ez[0],-ez[1],0,15/16,o[0],o[1]],(1-z1)*16,(1-y1)*16,(z1-z0)*16,(y1-y0)*16,.36)}}}

function icon(k){if(icons[k])return icons[k];const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');const it=ITEM[k];
 if(it.b&&BD[it.b]&&!BD[it.b].shape&&!BD[it.b].fluid&&!BD[it.b].crop&&!CROSS.has(it.b)){const d=BD[it.b];c.width=c.height=32;x.imageSmoothingEnabled=false;const T=(t,a,b2,cc,dd,e,f,dk)=>{x.setTransform(a,b2,cc,dd,e,f);x.drawImage(atlasCv,(t%AT)*16,Math.floor(t/AT)*16,16,16,-.02,-.02,16.06,16.06);if(dk){x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(0,0,0,${dk})`;x.fillRect(0,0,16,16);x.globalCompositeOperation='source-over'}};
  T(d.s,15/16,7.5/16,0,15/16,1,8.5,.18);T(d.s,15/16,-7.5/16,0,15/16,16,16,.36);T(d.t,15/16,-7.5/16,15/16,7.5/16,1,8.5,0);x.setTransform(1,0,0,1,0,0)}
 else if(it.b&&BD[it.b]&&BD[it.b].shape&&!FLAT_SHAPES.has(BD[it.b].shape)&&!CROSS.has(it.b)&&(ICON_BOXES[BD[it.b].shape]||!BD[it.b].rs)){const d=BD[it.b];let bx=ICON_BOXES[d.shape];if(!bx){try{bx=shapeBoxes(it.b,-99999,0,-99999,false)}catch(e){bx=null}}if(!bx||!bx.length)bx=[[0,0,0,1,1,1]];c.width=c.height=32;isoBoxes(x,bx,d)}
 else if(it.b){const t=BD[it.b].s;x.drawImage(atlasCv,(t%AT)*16,Math.floor(t/AT)*16,16,16,0,0,16,16)}
 else if(itemSprite(k,x,it)){}
 else if(k.startsWith('axe')){x.fillStyle='#7a4a24';for(let i=0;i<10;i++)x.fillRect(4+i,13-i,2,2);x.fillStyle=it.c;x.fillRect(9,1,5,6);x.fillRect(8,2,2,5);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(9,6,5,1)}
 else if(k.startsWith('shovel')){x.fillStyle='#7a4a24';for(let i=0;i<9;i++)x.fillRect(3+i,13-i,2,2);x.fillStyle=it.c;x.fillRect(10,1,5,5);x.fillRect(11,5,3,2)}
 else if(k==='shears'){x.fillStyle=it.c;for(let i=0;i<9;i++){x.fillRect(3+i,3+i,2,2);x.fillRect(12-i,3+i,2,2)}x.fillStyle='#ff5a5a';x.fillRect(1,11,4,4);x.fillRect(11,11,4,4)}
 else if(k.startsWith('pick')){x.fillStyle='#7a4a24';for(let i=0;i<9;i++)x.fillRect(4+i,12-i,2,2);x.fillStyle=it.c;x.fillRect(3,2,10,3);x.fillRect(2,4,3,3);x.fillRect(11,4,3,3)}
 else if(k.startsWith('sword')){x.fillStyle=it.c;for(let i=0;i<9;i++)x.fillRect(5+i,1+(8-i),3,3);x.fillStyle='#fff';for(let i=0;i<8;i++)x.fillRect(7+i,1+(8-i),1,1);x.fillStyle='#7a4a24';x.fillRect(2,12,3,3);x.fillStyle='#5e3a1c';x.fillRect(3,8,5,2);x.fillRect(6,9,2,5)}
 else if(k.startsWith('hoe')){x.fillStyle='#7a4a24';for(let i=0;i<10;i++)x.fillRect(3+i,13-i,2,2);x.fillStyle=it.c;x.fillRect(8,2,7,3);x.fillRect(8,4,2,2)}
 else if(it.kind==='armor'){x.fillStyle=it.c;const sh=[['..XXXXXX..'.slice(0)],[]];
  const P=[['.XXXXXX.','XXXXXXXX','XX....XX','XX....XX'],['XX....XX','XXXXXXXX','XXXXXXXX','.XXXXXX.','.XXXXXX.','.XXXXXX.'],['XXXXXXXX','XXXXXXXX','XXX..XXX','XX....XX','XX....XX','XX....XX'],['XX....XX','XX....XX','XXX..XXX','XXXXXXXX']][it.part];
  const oy=Math.floor((16-P.length*1.6)/2);P.forEach((r,yy)=>[...r].forEach((ch,xx)=>{if(ch==='X'){x.fillStyle=it.c;x.fillRect(xx*1.6+1.6,oy+yy*1.6,1.7,1.7)}}));x.fillStyle='rgba(0,0,0,.25)';x.fillRect(2,oy+P.length*1.6-1,13,1)}
 else if(k==='bread'){x.fillStyle='#8a5a2b';x.fillRect(2,6,12,6);x.fillStyle='#c98a3a';x.fillRect(3,5,10,6);x.fillStyle='#e8b870';x.fillRect(5,6,1,3);x.fillRect(8,6,1,3);x.fillRect(11,6,1,3)}
 else if(k==='apple'){x.fillStyle='#6b4423';x.fillRect(7,1,2,3);x.fillStyle='#4aa845';x.fillRect(9,2,3,2);x.fillStyle='#d42a2a';x.fillRect(3,4,10,9);x.fillRect(4,13,8,1);x.fillStyle='#ff6a6a';x.fillRect(4,5,2,3)}
 else if(k==='raw_meat'||k==='cooked_meat'){x.fillStyle=k==='raw_meat'?'#ff8a9a':'#a0522d';x.fillRect(4,2,9,9);x.fillRect(3,4,2,6);x.fillStyle=k==='raw_meat'?'#ffd0d8':'#6b3a1a';x.fillRect(6,4,3,3);x.fillStyle='#f4ecdc';x.fillRect(2,11,4,2);x.fillRect(1,12,2,3)}
 else if(k==='melon_slice'){x.fillStyle='#3f9a3a';for(let i=0;i<12;i++)x.fillRect(2+i,13-Math.round(Math.sin(i/11*Math.PI)*0),1,2);x.fillStyle='#ff6a7a';x.beginPath();x.moveTo(2,13);x.lineTo(14,13);x.lineTo(8,3);x.fill();x.fillStyle='#2a1a1a';x.fillRect(7,8,1,1);x.fillRect(9,10,1,1);x.fillRect(6,11,1,1)}
 else if(k==='seeds'){x.fillStyle='#6fbf3a';for(const [a,b] of [[4,5],[9,4],[6,9],[11,9],[8,12],[3,11]])x.fillRect(a,b,2,2)}
 else if(k==='wheat'){x.fillStyle='#c9a23a';for(let i=0;i<4;i++)x.fillRect(4+i*2,3,1,11);x.fillStyle='#e8c35a';for(let i=0;i<4;i++)x.fillRect(3+i*2,2,3,5)}
 else if(k==='jelly'){x.fillStyle='#3fae4a';x.fillRect(4,5,8,8);x.fillStyle='#7dff8a';x.fillRect(5,6,6,6);x.fillStyle='#fff';x.fillRect(6,7,2,2)}
 else if(k==='bow'){x.fillStyle='#8a5a2b';for(let i=0;i<12;i++){const a=i/11*Math.PI;x.fillRect(Math.round(3+Math.sin(a)*6),Math.round(2+i),2,1)}x.fillStyle='#e6e6ee';x.fillRect(3,2,1,12)}
 else if(k==='arrow'){x.fillStyle='#8a5a2b';for(let i=0;i<9;i++)x.fillRect(3+i,12-i,1,1);x.fillStyle='#c9ccd6';x.fillRect(11,2,3,3);x.fillStyle='#fff';x.fillRect(2,12,2,2);x.fillRect(1,11,1,1);x.fillRect(4,14,1,1)}
 else if(k==='shield'){x.fillStyle='#a0703c';x.fillRect(3,2,10,8);x.fillRect(4,10,8,2);x.fillRect(6,12,4,2);x.fillStyle='#c9ccd6';x.fillRect(7,2,2,12);x.fillRect(3,5,10,2)}
 else if(k==='bucket'||k==='milk'){x.fillStyle='#8a8d96';x.fillRect(3,4,10,2);x.fillStyle='#c9ccd6';x.fillRect(4,6,8,7);x.fillStyle=k==='milk'?'#ffffff':'#4a4d56';x.fillRect(4,4,8,2)}
 else if(k==='book'||k==='ebook'){x.fillStyle=k==='ebook'?'#7a3ab8':'#8a4a2a';x.fillRect(3,2,10,12);x.fillStyle='#f4ecdc';x.fillRect(12,3,2,10);x.fillStyle=k==='ebook'?'#c77dff':'#ffd23f';x.fillRect(6,5,4,2)}
 else if(k==='paper'){x.fillStyle='#f4f4ee';x.fillRect(4,2,9,12);x.fillStyle='#c9c9c0';x.fillRect(6,5,5,1);x.fillRect(6,8,5,1);x.fillRect(6,11,3,1)}
 else if(k==='feather'){x.fillStyle='#f4f4f8';for(let i=0;i<10;i++)x.fillRect(4+i,12-i,3,2);x.fillStyle='#9a9aa8';for(let i=0;i<11;i++)x.fillRect(3+i,13-i,1,1)}
 else if(k==='string'){x.fillStyle='#e6e6ee';for(let i=0;i<12;i++)x.fillRect(2+i,8+Math.round(Math.sin(i)*3),1,1)}
 else if(k==='bone'){x.fillStyle='#ecebd8';for(let i=0;i<9;i++)x.fillRect(4+i,11-i,2,2);x.fillRect(2,11,3,3);x.fillRect(11,2,3,3)}
 else if(k==='egg'){x.fillStyle='#f2e2c4';x.fillRect(5,3,6,10);x.fillRect(4,5,8,7);x.fillStyle='#fff8ea';x.fillRect(6,5,2,3)}
 else if(k==='golden_apple'){x.fillStyle='#6b4423';x.fillRect(7,1,2,3);x.fillStyle='#ffd23f';x.fillRect(3,4,10,9);x.fillRect(4,13,8,1);x.fillStyle='#fff3a0';x.fillRect(4,5,2,3)}
 else if(k==='cake'){x.fillStyle='#c98a3a';x.fillRect(2,8,12,5);x.fillStyle='#fff4e2';x.fillRect(2,6,12,3);x.fillStyle='#e83a3a';x.fillRect(4,5,2,2);x.fillRect(10,5,2,2);x.fillRect(7,4,2,2)}
 else if(k==='raw_beef'||k==='steak'||k==='raw_chicken'||k==='cooked_chicken'){x.fillStyle=it.c;x.fillRect(3,3,10,9);x.fillRect(5,12,6,2);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(5,5,3,2)}
 else if(k==='stick'){x.fillStyle=it.c;for(let i=0;i<10;i++)x.fillRect(3+i,13-i,2,2)}
 else if(k==='boots'){x.fillStyle=it.c;x.fillRect(3,4,5,8);x.fillRect(3,10,10,4);x.fillStyle='#fff';x.fillRect(3,12,10,1)}
 else if(k==='wings'){x.fillStyle='#fff';x.fillRect(2,4,5,8);x.fillRect(9,4,5,8);x.fillStyle='#cfd6e6';x.fillRect(2,10,5,2);x.fillRect(9,10,5,2)}
 else{x.fillStyle='#1d1b2e';x.fillRect(4,4,8,8);x.fillStyle=it.c||'#fff';x.fillRect(5,5,6,6);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(5,5,2,2)}
 return icons[k]=c.toDataURL()}
function hud(){const sl=S.slots,cnt1=s=>!s?'':inf(s.k)?'∞':s.n>1?s.n:'';
 const sig=S.invV+'|'+S.sel+'|'+sl.slice(0,9).map(s=>s?s.k+s.n+(s.d||'')+(s.e?'e':''):'').join();if(sig!==hotSig){hotSig=sig;const el=$('obInv');
  el.innerHTML=sl.slice(0,9).map((s,i)=>`<button class="hs${i===S.sel?' on':''}${s&&s.e?' ench':''}" data-s="${i}">${s?`<img src="${icon(s.k)}" alt="">${i===S.sel?`<span class="hn">${qName(s)}</span>`:''}<b>${cnt1(s)}</b>${s.d!=null?`<i class="dur" style="width:${Math.round(s.d/ITEM[s.k].dur*80)}%;background:${s.d/ITEM[s.k].dur>.5?'#5fd36a':s.d/ITEM[s.k].dur>.2?'#ffd23f':'#ff5a5a'}"></i>`:''}`:''}</button>`).join('')}
 const ph=phaseOf(S.mined),nx=PHASES[ph+1];$('obDay').textContent=`${dayNo()}일째`;$('obPh').textContent=`${PHASES[ph].n} · 캔 횟수 ${S.mined}${nx?` (다음 ${nx.at})`:''}`;
statHud();$('obRun').classList.toggle('on',!!S.run);$('obSneak').classList.toggle('on',!!input.sneak);
 $('obWho').textContent=`${S.set.name}${S.set.mode==='creative'?(creative()?' · 크리에이티브':' · 서바이벌'):''}${MP.on?` · 함께 ${MP.peers.size+1}명`:''}`}

// ---------------- 가방 · 제작 ----------------
// ================= 인벤토리 (마크처럼: 끌어서 옮기기 · 2×2 / 3×3 제작 · 화로) =================
const openBag=()=>openInv('inv');
function gmBtn(){const b=$('obGm');if(!b||!S)return;const on=S.set.mode==='creative';b.style.display=on?'':'none';if(on)b.textContent=creative()?'크리에이티브':'서바이벌'}
function openInv(kind,fk){if(!S)return;if(kind==='chest'){dexChest(fk);i6Chest(fk)}returnGrid();S.ui={kind,fk,book:!!S.bookOn,lastTap:null};openPanel('obinv',kind==='table'?'제작대':kind==='furnace'?'화로':kind==='chest'?'보관 상자':kind==='enchant'?'마법 책상':kind==='anvil'?'모루':kind==='brew'?'양조기':kind==='disp'?'발사기 · 투입기':kind==='hop'?'호퍼':kind==='ender'?'차원 상자 (모든 월드에서 같이 써요)':'인벤토리','<div id="obiv"></div>',renderInv)}
const gw=()=>S.ui&&S.ui.kind==='table'?3:2;
function furnOf(){if(!S.ui||S.ui.kind!=='furnace')return null;return S.furn[S.ui.fk]||(S.furn[S.ui.fk]={i:null,f:null,o:null,burn:0,bmax:0,prog:0})}
const chestOf=()=>S.ui&&S.ui.kind==='ender'?enderInv():S.ui&&(S.ui.kind==='disp'||S.ui.kind==='hop')?(()=>{const [x,y,z]=S.ui.fk.split(',').map(Number);return invOf(x,y,z)||[]})():S.ui&&S.ui.kind==='chest'?(S.chests[S.ui.fk]||(S.chests[S.ui.fk]=new Array(27).fill(null))):null;
function getS(id){if(id==='en')return S.encQ||null;if(id[0]==='w'&&id.length===2){const Bw=brewOf();if(!Bw)return null;return id==='wi'?Bw.i:id==='wf'?Bw.f:Bw.b[+id[1]]}if(id==='nr'){const R=anvilResult();return R?R.q:null}if(id==='n0'||id==='n1')return S.anv[+id[1]];if(id[0]==='i')return S.slots[+id.slice(1)];if(id[0]==='a')return S.armor[+id.slice(1)];if(id[0]==='x'){const C=chestOf();return C?C[+id.slice(1)]:null}if(id[0]==='c')return S.grid[+id.slice(1)];if(id==='r')return result();const F=furnOf();if(!F)return null;return id==='fi'?F.i:id==='ff'?F.f:id==='fo'?F.o:null}
function setS(id,v){if(v&&v.n<=0)v=null;if(id==='en'){S.encQ=v;S.invV++;return}if(id[0]==='w'&&id.length===2){const Bw=brewOf();if(Bw){if(id==='wi')Bw.i=v;else if(id==='wf')Bw.f=v;else Bw.b[+id[1]]=v}S.invV++;return}if(id==='nr')return;if(id==='n0'||id==='n1'){S.anv[+id[1]]=v;S.invV++;return}if(id[0]==='a')S.armor[+id.slice(1)]=v;else if(id[0]==='x'){const C=chestOf();if(C){C[+id.slice(1)]=v;if(S.ui.kind==='ender')enderSave();else if(MP.on)MP.cdirty=true}}else if(id[0]==='i')S.slots[+id.slice(1)]=v;else if(id[0]==='c')S.grid[+id.slice(1)]=v;else{const F=furnOf();if(!F)return;if(id==='fi')F.i=v;else if(id==='ff')F.f=v;else if(id==='fo')F.o=v}S.invV++}
function result(){const g=gw(),cells=[];for(let y=0;y<g;y++){const row=[];for(let x=0;x<g;x++){const q=S.grid[y*3+x];row.push(q?q.k:null)}cells.push(row)}
 let x0=9,y0=9,x1=-1,y1=-1;for(let y=0;y<g;y++)for(let x=0;x<g;x++)if(cells[y][x]){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}if(x1<0)return null;
 const H=y1-y0+1,W=x1-x0+1;for(const r of RCP){if(r.size>g)continue;if(!r.shapeless&&(r.h!==H||r.w!==W))continue;for(const mir of [false,true]){let ok=true;
   if(r.shapeless){if(mir)continue;const items=cells.flat().filter(Boolean);if(items.length!==r.shapeless.length){ok=false}else{const rest=[...r.shapeless];for(const it of items){const i=rest.findIndex(w=>tagHas(w,it));if(i<0){ok=false;break}rest.splice(i,1)}}if(ok)return{k:r.o,n:r.n,...(ITEM[r.o].dur?{d:ITEM[r.o].dur}:{}),...(r.ret?{ret:r.ret}:{})};continue}
   for(let y=0;y<H&&ok;y++)for(let x=0;x<W&&ok;x++){const ch=(r.pat[y][mir?W-1-x:x])||'.',want=ch==='.'?null:r.key[ch],have=cells[y0+y][x0+x];if(want===null?have!==null:!(have&&tagHas(want,have)))ok=false}
   if(ok)return{k:r.o,n:r.n,...(ITEM[r.o].dur?{d:ITEM[r.o].dur}:{}),...(r.ret?{ret:r.ret}:{})}}}return null}
function useGrid(){if(creative()){S.invV++;return}for(let i=0;i<9;i++){const q=S.grid[i];if(q){q.n--;if(q.n<=0)S.grid[i]=null}}S.invV++}
function giveQ(q){if(!q)return;if(stackable(q.k)||freshT(q)){const l=addInv(q.k,q.n,true);if(l>0)spawnDrop(q.k,l,PL.x,PL.y+.8,PL.z,0,2,0)}else{const i=S.slots.findIndex(s=>!s);if(i>=0){S.slots[i]=q;S.invV++}else spawnDrop(q.k,q.n,PL.x,PL.y+.8,PL.z,0,2,0,q.d,1,q.e)}}
function returnGrid(){if(!S||!S.grid)return;if(S.hold){const q=S.hold;S.hold=null;giveQ(q)}if(S.ui)S.ui.ghost=null;if(S.encQ){const q=S.encQ;S.encQ=null;giveQ(q)}if(S.anv)for(let i=0;i<2;i++)if(S.anv[i]){const q=S.anv[i];S.anv[i]=null;giveQ(q)}for(let i=0;i<9;i++){const q=S.grid[i];if(q){S.grid[i]=null;addInv(q.k,q.n)}}}
const ENC_KINDS=['pick','axe','shovel','sword','armor','hoe','bow','shield'];
const canPut=(id,k)=>!(k&&/^w[012]$/.test(id)&&!/^(potion|splash)_/.test(k))&&!(k&&id==='wi'&&!BREW_ING.has(k))&&!(k&&id==='wf'&&k!=='blaze_powder')&&id!=='nr'&&!(id==='en'&&k&&!ENC_KINDS.includes(ITEM[k].kind)&&k!=='book')&&id!=='r'&&id!=='fo'&&!(id[0]==='a'&&k&&!(ITEM[k].kind==='armor'&&ITEM[k].part===+id.slice(1)))&&!(id==='fi'&&!SMELT[k])&&!(id==='ff'&&!FUEL[k]);
function moveTo(a,b){if(a===b)return;if(!canPut(b,(getS(a)||{}).k)){if(/^w[012]$/.test(b))toast('물병·물약만 넣어요 (유리병을 물에 대고 누르면 물병이 돼요)');else if(b==='wi')toast('물약 재료만 넣어요 (지옥 사마귀, 설탕, 거미 눈 …)');else if(b==='wf')toast('땔감은 불꽃 가루예요');else if(b==='en')toast('마법 책상에는 도구·칼·활·갑옷·책만 올려요');else if(b[0]==='a')toast('갑옷 칸에는 맞는 갑옷만 넣어요 (투구·갑옷·바지·신발)');else if(b==='fi')toast('화로에 구울 수 있는 것만 넣어요 (원석, 모래, 나무, 날고기)');else if(b==='ff')toast('땔감은 석탄, 나무, 판자, 막대예요');return}
 if(a==='nr'){takeAnvil();return}
 if(a==='r'){const R=result();if(!R)return;const B2=getS(b);if(!B2){setS(b,{k:R.k,n:R.n,...(R.d?{d:R.d}:{})})}else if(B2.k===R.k&&stackable(R.k)&&B2.n+R.n<=STACK)B2.n+=R.n;else return;useGrid();if(R.ret)addInv(...R.ret);return}
 const A=getS(a);if(!A)return;const B2=getS(b),amt=!stackable(A.k)&&!/^[ix]/.test(b)?1:S.ui.half?Math.ceil(A.n/2):A.n;
 if(!B2){setS(b,{...A,n:amt});A.n-=amt;if(A.n<=0)setS(a,null)}
 else if(B2.k===A.k&&stackable(A.k)){const m=Math.min(amt,STACK-B2.n);B2.n+=m;A.n-=m;if(A.n<=0)setS(a,null)}
 else if(toolSame(A,B2)&&/^[ix]/.test(b)){const m=Math.min(amt,TSTACK-B2.n);if(m<=0)return;B2.n+=m;A.n-=m;if(A.n<=0)setS(a,null)}
 else if(!S.ui.half&&canPut(a,B2.k)&&A.n<=capOf(b,A.k)&&B2.n<=capOf(a,B2.k)){setS(a,B2);setS(b,A)}S.invV++}
function takeResultToBag(id){if(id==='r'){const R=result();if(!R)return;if(!S.slots.some(x=>!x)&&!S.slots.some(x=>x&&x.k===R.k&&stackable(R.k)&&x.n+R.n<=STACK)){toast('가방이 가득 찼어요');return}addInv(R.k,R.n);useGrid();if(R.ret)addInv(...R.ret);floatTip(`${ITEM[R.k].n} ${R.n}개를 만들었어요`)}
 else if(id==='fo'){const F=furnOf();if(F&&F.o){addInv(F.o.k,F.o.n);F.o=null;S.invV++}}}
function floatTip(t){const e=$('obTip');if(e){e.textContent=t;e.style.opacity=1;clearTimeout(e._t);e._t=setTimeout(()=>{if($('obTip'))e.style.opacity=0},1400)}}
function furnStep(dt){for(const [k,F] of Object.entries(S.furn||{})){const out=F.i&&SMELT[F.i.k],room=out&&(!F.o||(F.o.k===out&&F.o.n<STACK));
  if(F.burn<=0&&room&&F.f){F.bmax=F.burn=FUEL[F.f.k]*SMELT_T;F.f.n--;if(F.f.n<=0)F.f=null;S.invV++}
  if(F.burn>0){F.burn-=dt;if(room){F.prog+=dt;if(F.prog>=SMELT_T){F.prog=0;F.i.n--;if(F.i.n<=0)F.i=null;if(F.o)F.o.n++;else F.o={k:out,n:1};S.invV++}}else F.prog=0}else F.prog=Math.max(0,F.prog-dt*2)}}
function slotHTML(id,cls){const q=getS(id),pk=false,gk=!q&&id[0]==='c'&&id.length===2?ghostAt(+id[1]):null;return`<div class="mcs${cls?' '+cls:''}${gk?' ghc':''}${q&&q.e?' ench':''}${pk?' pk':''}${id==='i'+S.sel?' sel':''}" data-sl="${id}">${!q&&id[0]==='a'?`<em>${['머리','몸','다리','발'][+id.slice(1)]}</em>`:''}${gk?`<img class="gh" src="${icon(gk)}" alt="">`:''}${q?`<img src="${icon(q.k)}" alt=""><b>${inf(q.k)&&(id[0]==='i'||(id[0]==='c'&&id.length===2))?'∞':q.n>1?q.n:''}</b>${q.d!=null?`<i class="dur" style="width:${Math.round(q.d/ITEM[q.k].dur*80)}%;background:${q.d/ITEM[q.k].dur>.5?'#5fd36a':q.d/ITEM[q.k].dur>.2?'#ffd23f':'#ff5a5a'}"></i>`:''}`:''}</div>`}
const xpTotal=l=>{let t=0;for(let i=0;i<l;i++)t+=xpNeed(i);return t};
function shelfCount(){const k=S.ui&&S.ui.fk;if(!k||k.indexOf(',')<0)return 0;const [x,y,z]=k.split(',').map(Number);let n=0;for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)for(let b=0;b<=1;b++){if(Math.abs(a)<2&&Math.abs(c)<2)continue;if(getB(x+a,y+b,z+c)===B.SHELF)n++}return Math.min(15,n)}
function enchOpts(q){if(!q||q.e||q.k==='ebook')return[];const sh=shelfCount(),r=rng((S.enchSeed|0)+sh*977+[...q.k].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)),list=Object.keys(ENCH).filter(e=>enchOK(q.k,e));if(!list.length)return[];
 const base=1+Math.floor(r()*8)+Math.floor(sh/2)+Math.floor(r()*(sh+1)),reqs=[Math.max(1,Math.floor(base/3)),Math.floor(base*2/3)+1,Math.max(base,sh*2)];
 return reqs.map((req,i)=>{const pw=Math.min(1,req/30),e=list[Math.floor(r()*list.length)],M=ENCH[e].max,o={[e]:Math.max(1,Math.min(M,Math.round(M*pw*(.7+.6*r())+.3)))};
  if(list.length>1&&r()<pw*.9){const e2=list.filter(x=>x!==e)[Math.floor(r()*(list.length-1))];o[e2]=Math.max(1,Math.min(ENCH[e2].max,Math.round(ENCH[e2].max*pw*r()+.3)))}return{req,cost:i+1,e:o}})}
function doEnchant(i){const q=S.encQ,op=enchOpts(q)[i];if(!op)return;const L=xpLevel().l,cr=creative();
 if(!cr&&L<op.req){toast(`레벨 ${op.req} 이상이어야 해요 (지금 ${L})`);return}if(!cr&&cnt('lapis')<op.cost){toast(`청금석이 ${op.cost}개 필요해요`);return}
 if(!cr){takeInv('lapis',op.cost);spendLevels(op.cost)}
 if(q.k==='book'){const rest=q.n-1;S.encQ={k:'ebook',n:1,e:cleanE(op.e)};if(rest>0)addInv('book',rest)}else q.e=cleanE(op.e);S.enchSeed=Math.floor(Math.random()*1e9);S.invV++;floatTip(`마법 부여! ${qName(S.encQ)}`);for(let k=0;k<16;k++)S.parts.push({x:PL.x,y:PL.y+1,z:PL.z,vx:(Math.random()-.5)*3,vy:1+Math.random()*3,vz:(Math.random()-.5)*3,t:0,c:k%2?'#c77dff':'#6ff3ff'});renderInv()}
function renderInv(){const el=$('obiv');if(!el||!S.ui)return;if(S.ui.ghost&&result())S.ui.ghost=null;const U=S.ui,g=gw(),lk=(G.wallet&&G.wallet.lucky)||0,F=furnOf();let top='';
 if(U.kind==='furnace'){const pr=F.prog/SMELT_T,br=F.bmax?F.burn/F.bmax:0;top=`<div class="mcfur"><div class="mccol">${slotHTML('fi')}<div class="mcfire"><i style="height:${Math.round(br*100)}%"></i></div>${slotHTML('ff')}</div><div class="mcarrow"><i style="width:${Math.round(pr*100)}%"></i></div>${slotHTML('fo','big')}</div>
  <p class="mchelp">위 칸에 구울 것(철·금 원석, 모래, 나무), 아래 칸에 땔감(석탄·나무·판자·막대)을 넣으면 구워져요.</p>`}
 else if(U.kind==='enchant'){const q=S.encQ,ops=enchOpts(q),L=xpLevel().l;top=`<div class="mcench"><div class="mccol">${slotHTML('en','big')}<small>청금석 ${creative()?'∞':cnt('lapis')}</small><small>책장 ${shelfCount()}개</small></div><div class="mcops">${q&&q.e?'<p class="mchelp">이미 마법이 걸려 있어요</p>':ops.length?ops.map((o,i)=>{const ok=creative()||(L>=o.req&&cnt('lapis')>=o.cost);return`<button class="mcop${ok?' ok':''}" data-en="${i}"><b>${o.req}</b><span>${Object.entries(o.e).map(([a,v],j)=>j?'…?':ENCH[a].n+' '+ROMAN[v]).join(' ')}<small>레벨 ${o.req} 필요 · 레벨 ${o.cost}과 청금석 ${o.cost}개를 써요</small></span></button>`}).join(''):'<p class="mchelp">왼쪽 칸에 도구·칼·활·갑옷·책을 올려요</p>'}</div></div>
  <p class="mchelp">지금 레벨 ${L}. 몬스터를 잡거나 광석을 캐서 경험치를 모아요. 책상 둘레(한 칸 띄우고)에 책장을 놓을수록 더 센 마법이 나와요 (최대 15개). 책에 마법을 걸면 마법이 걸린 책이 되고, 모루에서 다른 물건에 붙일 수 있어요.</p>`}
 else if(U.kind==='anvil'){const R=anvilResult();top=`<div class="mccraft">${slotHTML('n0')}<b class="mcplus">+</b>${slotHTML('n1')}<div class="mcarrow on"></div>${slotHTML('nr','big res')}</div>
  <p class="mchelp">${R?`레벨 ${R.cost}이(가) 필요해요 (지금 ${xpLevel().l}) · 오른쪽 칸을 눌러 받아요`:(S.anv[0]&&S.anv[1]?'이 둘은 합칠 수 없어요 (이미 같은 마법이 더 높거나, 이 장비에 못 붙는 마법이에요)':'왼쪽에 고칠 물건, 가운데에 같은 물건·재료(판자·돌·철·금·다이아몬드·가죽)·마법이 걸린 책을 올려요. 같은 물건 두 개를 합치면 내구도와 마법이 합쳐져요. 책을 왼쪽에 둬도 돼요.')}</p>`}
 else if(U.kind==='brew'){const Bw=brewOf();top=`<div class="mcbrew"><div class="mccol">${slotHTML('wf')}<small>땔감 ${Bw.fuel}</small></div><div class="mccol">${slotHTML('wi')}<div class="mcarrow down"><i style="height:${Math.round(Bw.prog/6*100)}%"></i></div><div class="mcrow">${slotHTML('w0')}${slotHTML('w1')}${slotHTML('w2')}</div></div></div>
  <p class="mchelp">유리병을 물에 대고 누르면 물병이 돼요. 물병 + 지옥 사마귀 = 이상한 물약 → 설탕(신속), 마그마 크림(화염 저항), 반짝이는 수박(치유), 거미 눈(독), 눈물 방울(재생), 불꽃 가루(힘), 황금 당근(야간 투시), 토끼 발(도약), 복어(수중 호흡). 붉은 가루는 길게, 발광석 가루는 더 세게, 화약은 던지는 물약, 발효된 거미 눈은 반대 효과로 바꿔요. 땔감은 불꽃 가루예요.</p>`}
 else if(U.kind==='disp'||U.kind==='hop'){const C=chestOf();top=`<div class="mcinv" style="grid-template-columns:repeat(${U.kind==='hop'?5:3},44px);justify-content:center">${C.map((q,i)=>slotHTML('x'+i)).join('')}</div><p class="mchelp">${U.kind==='hop'?'호퍼는 위의 상자·떨어진 물건을 빨아들여서 가리키는 쪽 상자·화로로 옮겨요. 붉은 가루 신호를 받으면 멈춰요.':'붉은 가루 신호를 받으면 안의 물건 하나를 앞으로 내보내요. 발사기는 화살을 쏘고, 물·용암 양동이를 붓고, 뼛가루를 뿌리고, TNT에 불을 붙여요.'}</p>`}
 else if(U.kind==='ender')top=`<div class="mcinv chest">${[...Array(27).keys()].map(i=>slotHTML('x'+i)).join('')}</div><p class="mchelp">차원 상자에 넣은 물건은 내 모든 월드의 차원 상자에서 꺼낼 수 있어요.</p>`;
 else if(U.kind==='chest')top=`<div class="mcinv chest">${[...Array(27).keys()].map(i=>slotHTML('x'+i)).join('')}</div><p class="mchelp">보관 상자 27칸이에요. 끌어서 넣고 빼요. 상자를 부수면 안에 있던 물건이 튀어나와요.</p>`;
 else top=`<div class="mccraft"><button class="mcbkb${U.book?' on':''}" id="mcBook" title="제작법 책"><i></i><span>제작법</span></button>${U.kind==='inv'?`<div class="mcarm">${[0,1,2,3].map(i=>slotHTML('a'+i,'arm')).join('')}<small>방어 ${armorDef()}</small></div>`:''}<div class="mcgrid g${g}">${[...Array(g*g).keys()].map(i=>slotHTML('c'+(Math.floor(i/g)*3+i%g))).join('')}</div><div class="mcarrow on"></div>${slotHTML('r','big res')}</div>
  ${U.book?bookHTML():''}`;
 el.innerHTML=`<div id="obTip" class="mctip"></div><div class="mcwrap"><div class="mcL">${top}</div><div class="mcR">
 <div class="mcinv">${[...Array(27).keys()].map(i=>slotHTML('i'+(i+9))).join('')}</div><div class="mcinv hot">${[...Array(9).keys()].map(i=>slotHTML('i'+i)).join('')}</div>
 <div class="mcbar">${holdChip()}<div class="mctrash" data-trash="1">던지기 (끌어다 놓기 · 들고 있을 때 누르기)</div>${lk?`<button class="pb main" id="obLucky">럭키 블록 꺼내기 (${lk})</button>`:''}</div></div></div>
 <p class="mchelp">톡 누르면 손에 들고, 다른 칸을 누르면 내려놓아요. 꾹 누르면 1%부터 100%까지 차올라요 — 원하는 %에서 손을 떼면 그만큼만 들거나 내려놓고, 그대로 끌면 그만큼 옮겨요. 들고 있을 때 여러 칸을 쓸어 지나가면 똑같이 나눠 놓아요. 두 번 톡톡 누르면 가방↔상자·제작 칸으로 바로 옮겨요. 결과 칸을 두 번 누르면 최대로 만들어요. 맨 아래 9칸에 있는 것만 손에 들고 쓸 수 있어요.</p>
 ${creative()&&U.kind==='inv'?`<div class="sec">모든 아이템 (크리에이티브) · 누르면 64개</div><input id="mcFind" class="tin" placeholder="이름으로 찾기" value="${esc(U.find||'')}" style="width:100%"><div class="mcall">${Object.keys(ITEM).filter(k=>!ITEM[k].alias&&(!U.find||ITEM[k].n.includes(U.find))).map(k=>`<button class="mcs" data-give="${k}" title="${esc(ITEM[k].n)}"><img src="${icon(k)}" alt=""></button>`).join('')}</div>`:''}
 `;
 {const bb=$('mcBook');if(bb)bb.onclick=()=>{U.book=S.bookOn=!U.book;renderInv()}}{const f2=$('mcFind2');if(f2){f2.oninput=()=>{U.find2=f2.value;clearTimeout(f2._t);f2._t=setTimeout(()=>{renderInv();const g=$('mcFind2');if(g){g.focus();g.setSelectionRange(g.value.length,g.value.length)}},300)}}}
 const lb=$('obLucky');if(lb)lb.onclick=()=>{if(!S.slots.some(x=>!x)&&!S.slots.some(x=>x&&x.k==='lucky'&&x.n<STACK)){toast('가방에 빈 칸이 없어요');return}if(G.useLucky&&G.useLucky()){addInv('lucky',1);floatTip('럭키 블록을 꺼냈어요! 맨 아래 칸으로 옮겨서 놓아 보세요')}renderInv()};
 el.querySelectorAll('[data-rc]').forEach(b=>{let tm=0,lp=false;b.onpointerdown=()=>{lp=false;clearTimeout(tm);tm=setTimeout(()=>{lp=true;fillRecipe(RCP[+b.dataset.rc],true)},450)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearTimeout(tm);b.onclick=()=>{if(lp){lp=false;return}fillRecipe(RCP[+b.dataset.rc])}});el.querySelectorAll('[data-en]').forEach(b=>b.onclick=()=>doEnchant(+b.dataset.en));el.querySelectorAll('[data-give]').forEach(b=>b.onclick=()=>{const k=b.dataset.give;addInv(k,stackable(k)?64:1);floatTip(ITEM[k].n+' 받았어요');renderInv()});{const f=$('mcFind');if(f){f.oninput=()=>{U.find=f.value;clearTimeout(f._t);f._t=setTimeout(()=>{renderInv();const g=$('mcFind');if(g){g.focus();g.setSelectionRange(g.value.length,g.value.length)}},300)}}}el.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{U.cat=b.dataset.cat;renderInv()});el.querySelectorAll('[data-can]').forEach(b=>b.onclick=()=>{U.can=!U.can;renderInv()});
 wireDrag(el)}
const catOf=k=>{const it=ITEM[k];if(it.food)return'음식';if(['sword','bow','shield','armor'].includes(it.kind)||k==='arrow')return'전투';if(it.kind||k==='bucket'||k==='torch')return'도구';if(it.b)return'블록';return'재료'};
const rcNeed=r=>{const need={};for(const row of r.pat)for(const ch of row)if(ch!=='.')need[r.key[ch]]=(need[r.key[ch]]||0)+1;return need};
const cntT=w=>{let n=0;const ks=new Set([w,...(TAG[w]||[])]);for(const k of ks)if(ITEM[k])n+=cnt(k);for(const k of Object.keys(ITEM))if(ITEM[k].alias===w)n+=cnt(k);return n};
const TAGN={planks4:'판자',stonetool:'조약돌',wslab:'나무 반 블록'};const nameOf=k=>ITEM[k]?ITEM[k].n:TAGN[k]||k;
const rcHave=r=>Object.entries(rcNeed(r)).every(([k,n])=>cntT(k)+S.grid.reduce((a,q)=>a+(q&&tagHas(k,q.k)?q.n:0),0)>=n);
// ---- 마크처럼: 손(커서)에 들고 옮기기 · 꾹 눌러서 % 정하기 · 두 번 눌러 빠르게 옮기기 ----
function badPut(b){if(/^w[012]$/.test(b))toast('물병·물약만 넣어요 (유리병을 물에 대고 누르면 물병이 돼요)');else if(b==='wi')toast('물약 재료만 넣어요 (지옥 사마귀, 설탕, 거미 눈 …)');else if(b==='wf')toast('땔감은 불꽃 가루예요');else if(b==='en')toast('마법 책상에는 도구·칼·활·갑옷·책만 올려요');else if(b[0]==='a')toast('갑옷 칸에는 맞는 갑옷만 넣어요 (투구·갑옷·바지·신발)');else if(b==='fi')toast('화로에 구울 수 있는 것만 넣어요 (원석, 모래, 나무, 날고기)');else if(b==='ff')toast('땔감은 석탄, 나무, 판자, 막대예요')}
const sameQ=(a,b)=>a&&b&&a.k===b.k&&((stackable(a.k)&&!a.e&&!b.e)||toolSame(a,b));
const capOf=(id,k)=>stackable(k)?STACK:/^[ix]/.test(id)?TSTACK:1;
// q에서 amt개를 id 칸으로 옮겨요. 옮긴 개수(못 넣는 칸이면 -1)
function putAmt(id,q,amt){if(!q||amt<=0)return 0;if(['r','nr','fo'].includes(id)||!canPut(id,q.k))return -1;const T=getS(id),cap=capOf(id,q.k);
 if(!T){const m=Math.min(amt,cap,q.n);setS(id,{...q,n:m});q.n-=m;return m}
 if(sameQ(T,q)){const m=Math.min(amt,q.n,cap-T.n);if(m<=0)return 0;T.n+=m;q.n-=m;S.invV++;return m}return 0}
function clearHold(){if(S.hold&&S.hold.n<=0)S.hold=null}
function maxCrafts(){const R0=result();if(!R0)return 0;if(creative())return Math.max(1,Math.floor(64/R0.n));let m=99;for(let i=0;i<9;i++){const q=S.grid[i];if(q)m=Math.min(m,q.n)}return m}
function craftToHand(){const R=result();if(!R)return;if(S.hold){if(!(S.hold.k===R.k&&stackable(R.k)&&S.hold.n+R.n<=STACK)){toast('손에 든 것을 먼저 내려놓아요');return}S.hold.n+=R.n}else S.hold={k:R.k,n:R.n,...(R.d?{d:R.d}:{})};useGrid();if(R.ret)addInv(...R.ret);floatTip(`${ITEM[R.k].n} ${R.n}개를 만들었어요`)}
function craftN(n){let made=0,k=null,per=0;for(let i=0;i<n;i++){const R=result();if(!R)break;if(!roomFor(R.k)){toast('가방이 가득 찼어요');break}if(stackable(R.k))addInv(R.k,R.n,true);else giveQ({k:R.k,n:1,...(R.d?{d:R.d}:{})});useGrid();if(R.ret)addInv(...R.ret);made++;k=R.k;per=R.n}if(made)floatTip(`${ITEM[k].n} ${made*per}개를 만들었어요`);S.invV++;return made}
// 두 번 누르기 = 쉬프트 클릭 (빠르게 옮기기)
function moveRange(id,ids){const q=getS(id);if(!q)return false;const tmp={...q};for(const pass of [0,1])for(const t of ids){if(tmp.n<=0)break;if(t===id)continue;const T=getS(t);if(pass===0&&!sameQ(T,tmp))continue;if(pass===1&&T)continue;putAmt(t,tmp,tmp.n)}
 if(tmp.n===q.n)return false;if(tmp.n<=0)setS(id,null);else{q.n=tmp.n;S.invV++}return true}
const bagIds=(a,b)=>[...Array(b-a).keys()].map(i=>'i'+(a+i));
function quickMove(id){const U=S.ui;if(id==='r'){craftN(64);return}if(id==='nr'){takeAnvil();return}if(id==='fo'){takeResultToBag('fo');return}
 const q=getS(id);if(!q)return;const main=bagIds(9,36),hot=bagIds(0,9),bag=[...hot,...main];
 if(id[0]!=='i'){if(!moveRange(id,[...bagIds(9,36),...bagIds(0,9)]))toast('가방에 빈 칸이 없어요');return}
 const it=ITEM[q.k];let to=null;
 if(U.kind==='chest'||U.kind==='ender'||U.kind==='disp'||U.kind==='hop'){const C=chestOf();to=C.map((_,i)=>'x'+i)}
 else if(U.kind==='furnace')to=SMELT[q.k]?['fi']:FUEL[q.k]?['ff']:null;
 else if(U.kind==='brew')to=/^(potion|splash)_/.test(q.k)?['w0','w1','w2']:q.k==='blaze_powder'?['wf','wi']:BREW_ING.has(q.k)?['wi']:null;
 else if(U.kind==='enchant')to=['en'];
 else if(U.kind==='anvil')to=['n0','n1'];
 else if(U.kind==='inv'&&it.kind==='armor')to=['a'+it.part];
 if(to&&moveRange(id,to))return;
 const n=+id.slice(1);moveRange(id,n<9?main:hot)}
// 꾹 누르기 게이지
const appXY=(x,y)=>G.rot?[y,innerWidth-x]:[x,y];
function gaugeShow(x,y,pct,txt){let g=$('mcGauge');if(!g){g=document.createElement('div');g.id='mcGauge';g.innerHTML='<i></i><b></b>';$('app').appendChild(g)}g.style.display='block';[x,y]=appXY(x,y);g.style.left=x+'px';g.style.top=y+'px';g.firstChild.style.width=pct+'%';g.lastChild.textContent=txt}
function gaugeHide(){const g=$('mcGauge');if(g)g.style.display='none'}
const pctN=(N,p)=>Math.max(1,Math.min(N,Math.round(N*p/100)));
function holdChip(){const h=S.hold;return h?`<div class="mchold" id="mcHoldChip"><img src="${icon(h.k)}" alt=""><span><b>${esc(ITEM[h.k].n)} ${h.n}개</b><small>손에 들고 있어요 · 칸을 눌러 내려놓기 · 여기를 누르면 가방으로</small></span></div>`:''}
let DR=null;
function wireDrag(el){const LP=300,FULL=1500;
 el.querySelectorAll('[data-sl]').forEach(c=>c.addEventListener('pointerdown',e=>{if(DR)return;e.preventDefault();const id=c.dataset.sl;
  DR={id,x:e.clientX,y:e.clientY,on:false,pid:e.pointerId,t0:performance.now(),g:null,dist:null,q:getS(id)};
  const tick=()=>{if(!DR||DR.on)return;const t=performance.now()-DR.t0;if(t>=LP){const N=DR.id==='r'?maxCrafts():S.hold?S.hold.n:(getS(DR.id)||{n:0}).n;
    if(N>0&&DR.id!=='nr'&&!(DR.id==='fo'&&!S.hold)){DR.g=Math.min(100,1+99*(t-LP)/FULL);const n=pctN(N,DR.g);gaugeShow(DR.x,DR.y,DR.g,`${Math.round(DR.g)}% · ${n}${DR.id==='r'?'번 만들기':'개'}`);DR.gN=N}}
   DR.raf=requestAnimationFrame(tick)};DR.raf=requestAnimationFrame(tick);
  const mv=ev=>{if(!DR||ev.pointerId!==DR.pid)return;const far=Math.hypot(ev.clientX-DR.x,ev.clientY-DR.y)>8;
   if(!DR.on&&far){DR.on=true;cancelAnimationFrame(DR.raf);
    if(S.hold&&!DR.g){DR.dist=[];}
    else if(!S.hold&&DR.q&&DR.id!=='r'&&DR.id!=='nr'){const n=DR.g?pctN(DR.q.n,DR.g):DR.q.n;DR.amt=n;const g=document.createElement('div');g.id='mcGhost';g.innerHTML=`<img src="${icon(DR.q.k)}" alt="">${n>1?`<b>${n}</b>`:''}`;$('app').appendChild(g)}
    else if(DR.g){gaugeHide()}}
   if(DR.on){const g=$('mcGhost');if(g){const [ax,ay]=appXY(ev.clientX,ev.clientY);g.style.left=ax-20+'px';g.style.top=ay-20+'px'}
    if(DR.dist){const t=document.elementFromPoint(ev.clientX,ev.clientY),ts=t&&t.closest('[data-sl]');if(ts&&el.contains(ts)){const sid=ts.dataset.sl,T=getS(sid);if(!DR.dist.includes(sid)&&!['r','nr','fo'].includes(sid)&&canPut(sid,S.hold.k)&&(!T||sameQ(T,S.hold))&&DR.dist.length<S.hold.n){DR.dist.push(sid);ts.classList.add('dist')}}}
    if(DR.g&&DR.amt){gaugeShow(ev.clientX,ev.clientY,DR.g,`${DR.amt}개 옮기는 중`)}}};
  const upf=ev=>{if(!DR||ev.pointerId!==DR.pid)return;removeEventListener('pointermove',mv);removeEventListener('pointerup',upf);removeEventListener('pointercancel',upf);cancelAnimationFrame(DR.raf);gaugeHide();const gh=$('mcGhost');if(gh)gh.remove();
   const d=DR;DR=null;if(ev.type==='pointercancel'){renderInv();return}const t=document.elementFromPoint(ev.clientX,ev.clientY),ts=t&&t.closest('[data-sl]'),tr=t&&t.closest('[data-trash]');
   if(d.on){
    if(d.dist){if(d.dist.length===0&&ts)slotTap(ts.dataset.sl);else if(d.dist.length===1)putAmt(d.dist[0],S.hold,S.hold.n);else if(d.dist.length>1){const per=Math.max(1,Math.floor(S.hold.n/d.dist.length));for(const sid of d.dist){if(S.hold.n<=0)break;putAmt(sid,S.hold,per)}}clearHold()}
    else if(d.amt&&d.q){const src=getS(d.id);if(src){const tmp={...src,n:d.amt};src.n-=d.amt;
      if(tr){if(!inf(tmp.k))throwOut(tmp,tmp.n);floatTip('앞으로 던졌어요 (다시 주울 수 있어요)');tmp.n=0}
      let swapped=false;if(!tr&&ts&&ts.dataset.sl!==d.id){const sid=ts.dataset.sl,T=getS(sid);const m=putAmt(sid,tmp,tmp.n);if(m<0)badPut(sid);else if(m===0&&T&&!sameQ(T,tmp)&&src.n<=0&&canPut(d.id,T.k)&&tmp.n<=capOf(sid,tmp.k)&&T.n<=capOf(d.id,T.k)){setS(sid,{...tmp});tmp.n=0;setS(d.id,T);swapped=true}}
      if(!swapped){src.n+=tmp.n;if(src.n<=0)setS(d.id,null);else S.invV++}}}}
   else if(d.g&&d.gN){const n=pctN(d.gN,d.g);
    if(d.id==='r')craftN(n);
    else if(S.hold){const m=putAmt(d.id,S.hold,n);if(m<0)badPut(d.id);clearHold()}
    else if(d.id==='r')craftN(n);
    else{const src=getS(d.id);if(src&&!['nr','fo'].includes(d.id)){S.hold={...src,n};src.n-=n;if(src.n<=0)setS(d.id,null);else S.invV++;floatTip(`${n}개를 손에 들었어요 (${Math.round(d.g)}%)`)}}}
   else{const now=performance.now(),dbl=S.ui.lastTap&&S.ui.lastTap.id===d.id&&now-S.ui.lastTap.t<330;
    if(dbl){if(d.id==='r'&&S.hold){giveQ(S.hold);S.hold=null}if(S.ui.lastTap.picked&&S.hold){const sp=getS(d.id);if(!sp){setS(d.id,S.hold);S.hold=null}else if(sameQ(sp,S.hold)){sp.n+=S.hold.n;S.hold=null}}quickMove(d.id);S.ui.lastTap=null}
    else{const had=!S.hold;slotTap(d.id);S.ui.lastTap={id:d.id,t:now,picked:had&&!!S.hold}}}
   renderInv()};
  addEventListener('pointermove',mv);addEventListener('pointerup',upf);addEventListener('pointercancel',upf)}));
 const tz=el.querySelector('[data-trash]');if(tz)tz.onclick=()=>{if(S.hold){if(!inf(S.hold.k))throwOut(S.hold,S.hold.n);S.hold=null;floatTip('앞으로 던졌어요 (다시 주울 수 있어요)');renderInv()}};
 const hc=$('mcHoldChip');if(hc)hc.onclick=()=>{if(S.hold){const q=S.hold;S.hold=null;giveQ(q);renderInv()}}}
function slotTap(id){if(id==='nr'){if(!S.hold)takeAnvil();return}if(id==='r'){craftToHand();return}
 if(id==='fo'){const F=furnOf();if(F&&F.o){if(!S.hold){S.hold=F.o;F.o=null}else if(sameQ(S.hold,F.o)){const m=Math.min(F.o.n,STACK-S.hold.n);S.hold.n+=m;F.o.n-=m;if(F.o.n<=0)F.o=null}S.invV++}return}
 const T=getS(id);if(!S.hold){if(T){S.hold=T;setS(id,null)}return}
 if(!T||sameQ(T,S.hold)){if(putAmt(id,S.hold,S.hold.n)<0)badPut(id)}
 else if(canPut(id,S.hold.k)){const h=S.hold;if(h.n>capOf(id,h.k)){toast('여기에는 하나씩만 넣어요 · 먼저 칸을 비워요');return}S.hold=T;setS(id,h)}else badPut(id);clearHold()}
// ---- 제작법 책 (마크의 초록 책처럼) ----
const candOf=w=>[w,...(TAG[w]||[]),...Object.keys(ITEM).filter(z=>ITEM[z].alias===w)].filter(z=>ITEM[z]);
const cellsOf=r=>{const o=[];r.pat.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch!=='.')o.push([y*3+x,r.key[ch]])}));return o};
function planSets(r,k){const used={},plan=[];for(const [i,w] of cellsOf(r)){const key=candOf(w).find(z=>cnt(z)-(used[z]||0)>=k);if(!key)return null;used[key]=(used[key]||0)+k;plan.push([i,key])}return plan}
function fillRecipe(r,max){const g=gw();if(r.size>g){toast('이건 제작대(3×3)에서 만들어요');return}S.ui.rsel=RCP.indexOf(r);
 const cur=result(),prev=cur&&cur.k===r.o?maxCrafts():0;returnGrid();S.hold&&0;
 let k=max?64:prev+1,plan=null;while(k>0&&!(plan=planSets(r,k)))k--;
 if(!plan){S.ui.ghost=r;S.invV++;renderInv();floatTip('재료가 모자라요 · 빨간 칸에 넣을 재료가 보여요');return}
 for(const [i,key] of plan){takeInv(key,k);S.grid[i]={k:key,n:k}}S.ui.ghost=null;S.invV++;renderInv();floatTip(`${ITEM[r.o].n} 재료를 ${k}번 만들 만큼 올렸어요 · 오른쪽 칸을 눌러 받아요`)}
let BOOKL=null;function bookList(){if(BOOKL)return BOOKL;const seen=new Map();for(const r of RCP){if(!ITEM[r.o])continue;if(!seen.has(r.o))seen.set(r.o,[]);seen.get(r.o).push(r)}return BOOKL=[...seen.values()]}
function bookHTML(){const U=S.ui,g=gw(),f=(U.find2||'').trim();let L=bookList().map(rs=>{const r=rs.find(x=>x.size<=g&&rcHave(x))||rs.find(x=>x.size<=g)||rs[0];return{r,ok:r.size<=g&&rcHave(r),big:r.size>g}}).filter(o=>(!U.cat||U.cat==='전체'||catOf(o.r.o)===U.cat)&&(!U.can||o.ok)&&(!f||ITEM[o.r.o].n.includes(f)));
 L.sort((a,b)=>(b.ok-a.ok)||(a.big-b.big));const sel=U.rsel!=null?RCP[U.rsel]:null;
 return`<div class="mcbk"><div class="mcbkh"><input id="mcFind2" class="tin" placeholder="제작법 찾기" value="${esc(U.find2||'')}"><button class="pb${U.can?' main':''}" data-can="1">만들 수 있는 것만</button></div>
 <div class="mccats">${['전체','도구','전투','음식','블록','재료'].map(c=>`<button class="pb${(U.cat||'전체')===c?' main':''}" data-cat="${c}">${c}</button>`).join('')}</div>
 <div class="mcbkl">${L.map(o=>`<button class="mcrb${o.ok?' ok':' no'}${o.big?' big':''}${sel===o.r?' on':''}" data-rc="${RCP.indexOf(o.r)}" title="${esc(ITEM[o.r.o].n)}"><img src="${icon(o.r.o)}" alt="">${o.r.n>1?`<b>${o.r.n}</b>`:''}</button>`).join('')||'<p class="mchelp">찾는 제작법이 없어요</p>'}</div>
 ${sel?`<p class="mcsel"><b>${esc(ITEM[sel.o].n)}${sel.n>1?' '+sel.n+'개':''}</b> · ${sel.size>g?'제작대(3×3)에서 만들어요':Object.entries(rcNeed(sel)).map(([k,n])=>nameOf(k)+' '+n).join(' + ')}</p>`:''}
 <p class="mchelp">초록 칸은 지금 만들 수 있어요. 누르면 재료가 제작 칸에 자동으로 올라가고, 또 누르면 한 번 더 올라가요. 꾹 누르면 최대로 올려요. 빨간 칸은 재료가 모자라요 — 누르면 제작 칸에 필요한 모양이 보여요.</p></div>`}
function ghostAt(i){const r=S.ui&&S.ui.ghost;if(!r)return null;for(const [j,w] of cellsOf(r))if(j===i)return candOf(w)[0];return null}

let furnRT=0;

// ---------------- 친구와 같이 (서버) ----------------
const MP={on:false,host:false,room:null,hostPeer:'',seq:0,log:[],rq:[],rseq:0,peers:new Map(),unsub:null,sendT:0,ap:{},code:'',me:'me',mobs:new Map(),ev:[],evs:0,evSeen:null,hq:[],hseq:0,cw:null,cwseq:0,cdirty:false,fq:[],fseq:0,flog:[],fseen:0,vr:null,vrs:0,tw:[],tws:0,twSeen:new Set(),twGone:new Set()};
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
const BODIES=['#ffe0e6','#e3f0ff','#e8ffe0','#fff1cc','#efe3ff','#dff7f7'];
// 쉬운 건축 한꺼번에: [번호, x0,y0,z0,x1,y1,z1, 블록, 차원, (모자랄 때만) 놓은 칸들]
function fillSend(x0,y0,z0,x1,y1,z1,pid,cells){const F=[0,x0,y0,z0,x1,y1,z1,pid,DIMS.indexOf(S.dim),...(cells?[cells]:[])];if(MP.host){fillLog(F)}else{F[0]=++MP.fseq;MP.fq.push(F);if(MP.fq.length>6)MP.fq.shift()}MP.sendT=0}
function fillLog(F){const G2=F.slice();G2[0]=++MP.fseq;MP.flog.push(G2);if(MP.flog.length>10)MP.flog.shift();MP.sendT=0}
function fillApply(F){const [,x0,y0,z0,x1,y1,z1,pid,di,cells]=F;if(!BD[pid]||pid===B.CHEST)return;const dd=DIMS[di|0]||'o',here=dd===S.dim,W=here?world:getWorld(dd);if(!W)return;
 const one=(x,y,z)=>{if(!inW(x,y,z))return;const cur=here?getB(x,y,z):W[idx(x,y,z)];if(cur&&!soft(cur)&&!FLUID.has(cur))return;if(here){setB(x,y,z,pid);worldHooks(x,y,z,pid)}else W[idx(x,y,z)]=pid};
 if(Array.isArray(cells)){for(let i=0;i+2<cells.length&&i<1600;i+=3)one(+cells[i],+cells[i+1],+cells[i+2]);return}
 if((x1-x0+1)*(y1-y0+1)*(z1-z0+1)>EB_MAX)return;for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)one(x,y,z)}
function req(x,y,z,b){MP.rq.push([++MP.rseq,x,y,z,b,DIMS.indexOf(S.dim)]);if(MP.rq.length>30)MP.rq.shift();MP.sendT=0}
function mpPeer(p){const s=p.presence||{},o=s.ob;if(!o)return;let r=MP.peers.get(p.peer);if(!r){r={x:null,nick:'모찌',body:BODIES[MP.peers.size%BODIES.length]};MP.peers.set(p.peer,r);if(MP.host){toast(`${clean(s.n)||'모찌'}님이 들어왔어요`);save(true)}}
 r.nick=clean(s.n)||'모찌';r.skin=okSkin(s.sk)||'';r.acc=okAcc(s.ac)||'';r.ev=Math.max(0,Math.min(3,s.ev|0));const wasDead=r.dead;r.dead=!!o.dd;r.id=clean(o.id);if(r.dead&&!wasDead&&r.hitByMe&&performance.now()-r.hitByMe<4000&&o.dd===2)toast(`${r.nick}님을 쓰러뜨렸어요!`);if(Array.isArray(o.p)){r.dim=DIMS[o.p[4]|0]||'o';r.tx=o.p[0]/20;r.ty=o.p[1]/20;r.tz=o.p[2]/20;r.face=o.p[3]/100;r.wk=!!o.w;if(r.x==null){r.x=r.tx;r.y=r.ty;r.z=r.tz}}
 const ap=MP.ap[p.peer]||(MP.ap[p.peer]={r:0});if(Array.isArray(o.tw)&&S)twRecv(o.tw);
 if(MP.host&&Array.isArray(o.r)&&S.set.perm==='build')for(const e of o.r){if(!Array.isArray(e)||e[0]<=ap.r)continue;ap.r=e[0];const [,x,y,z,b,di]=e;if(!inW(x,y,z)||!(b===0||BD[b]))continue;if(b===B.CHEST)continue;const dd=DIMS[di|0]||'o';if(dd!==S.dim){const W=getWorld(dd);W[idx(x,y,z)]=b;MP.log.push([++MP.seq,x,y,z,b,di|0]);if(MP.log.length>120)MP.log.shift();continue}if(getB(x,y,z)===B.STORE&&b!==B.STORE)delete S.chests[x+','+y+','+z];edit(x,y,z,b)}
 if(MP.host&&Array.isArray(o.f)&&S.set.perm==='build')for(const F of o.f){if(!Array.isArray(F)||F[0]<=(ap.f||0))continue;ap.f=F[0];fillApply(F);fillLog(F)}
 if(MP.host&&Array.isArray(o.vr)&&o.vr[0]>(ap.vr||0)){ap.vr=o.vr[0];vilGuestReq(o.vr[1],clean(s.n)||'친구')}
 if(MP.host){ap.id=clean(o.id);ap.co=typeof o.co==='string'?o.co.slice(0,20):null;if(Array.isArray(o.cw)&&o.cw[0]>(ap.cw||0)&&typeof o.cw[1]==='string'&&Array.isArray(o.cw[2])){ap.cw=o.cw[0];const [x,y,z]=o.cw[1].split(',').map(Number);if(getB(x,y,z)===B.STORE){S.chests[o.cw[1]]=[...Array(27).keys()].map(i=>unpackQ(o.cw[2][i]));if(panelKind==='obinv'&&S.ui&&S.ui.kind==='chest'&&S.ui.fk===o.cw[1]&&!DR)renderInv()}}}
 pvpRecv(p.peer,r,o);if(!MP.host&&p.peer===MP.hostPeer)MP.hpvp=o.pvp===0?0:1;
 if(MP.host)syncInHost(o,ap);
 if(MP.host&&Array.isArray(o.h)){if(ap.h==null)ap.h=0;for(const e of o.h){if(!Array.isArray(e)||e[0]<=ap.h)continue;ap.h=e[0];const m=S.mobs.find(q=>q.id===e[1]);if(!m)continue;if(e[2]<0){if(m.t==='sheep')m.shorn=60}else hitMob(m,clamp(+e[2]||1,0,25),clamp(+e[3]||0,-3,3),clamp(+e[4]||0,-3,3),clean(o.id))}}
 if(!MP.host&&p.peer===MP.hostPeer){mobSync(o);syncInJoin(o);if(Array.isArray(o.fl))for(const F of o.fl){if(!Array.isArray(F)||F[0]<=MP.fseen)continue;MP.fseen=F[0];fillApply(F)}if(typeof o.t==='number'&&Math.abs(o.t-S.t)>3)S.t=o.t;if(Array.isArray(o.e)){const first=o.e.length?o.e[0][0]:0;if(first>MP.seq+1&&!S.reloading){S.reloading=true;reloadFromServer()}
  for(const e of o.e){if(!Array.isArray(e)||e[0]<=MP.seq)continue;MP.seq=e[0];const [,x,y,z,b,di]=e;if(!inW(x,y,z))continue;const dd=DIMS[di|0]||'o';if(dd===S.dim)setB(x,y,z,b);else getWorld(dd)[idx(x,y,z)]=b}}}}
function mobSync(o){MP.mdim=DIMS[o.md|0]||'o';if(Array.isArray(o.ar)){MP.arSeen=MP.arSeen||new Set();for(const a of o.ar){if(!Array.isArray(a)||MP.arSeen.has(a[0]))continue;MP.arSeen.add(a[0]);S.arrows.push({id:'r'+a[0],own:'m',t:0,stuck:0,x:a[1]/20,y:a[2]/20,z:a[3]/20,vx:a[4]/10,vy:a[5]/10,vz:a[6]/10,dmg:clamp(+a[7]||2,0,8),kb:1,fb:a[8]|0,ice:a[9]&1,ng:a[9]&2?1:0,big:a[9]&4?1:0,fire:a[9]&8?1:0,src:a[9]&8?'fire_goblin':undefined})}if(MP.arSeen.size>300)MP.arSeen=new Set([...MP.arSeen].slice(-100))}
 if(o.cx&&typeof o.cx==='object'){const ack=(o.ca&&o.ca[MP.me])|0,open=panelKind==='obinv'&&S.ui&&S.ui.kind==='chest'?S.ui.fk:null;
  for(const [k,a] of Object.entries(o.cx)){if(!Array.isArray(a))continue;if(k===open&&(ack<MP.cwseq||MP.cdirty||DR))continue;const nw=[...Array(27).keys()].map(i=>unpackQ(a[i])),old=S.chests[k];const ch=!old||JSON.stringify(old.map(packQ))!==JSON.stringify(nw.map(packQ));S.chests[k]=nw;if(ch&&k===open)renderInv()}}
 if(Array.isArray(o.m)){const seen=new Set();for(const a of o.m){if(!Array.isArray(a)||!MOBT[a[1]])continue;seen.add(a[0]);let q=MP.mobs.get(a[0]);const tx=a[2]/20,ty=a[3]/20,tz=a[4]/20;
  if(!q){q={id:a[0],t:MOBT[a[1]],x:tx,y:ty,z:tz,hurt:0};MP.mobs.set(a[0],q)}q.t=MOBT[a[1]];q.tx=tx;q.ty=ty;q.tz=tz;q.yaw=a[5]/100;if(a[6]&1)q.hurt=Math.max(q.hurt,.2);q.shorn=a[6]&4?1:0;q.ground=!!(a[6]&8);q.walk=a[6]&16?1:0;q.owner=a[6]&32?'x':null;q.saddle=a[6]&64?1:0;q.fuse=(a[7]||0)/10}
  for(const id of [...MP.mobs.keys()])if(!seen.has(id))MP.mobs.delete(id)}
 if(Array.isArray(o.v)){const last=o.v.length?o.v[o.v.length-1][0]:0;if(MP.evSeen==null){MP.evSeen=last;return}for(const e of o.v){if(!Array.isArray(e)||e[0]<=MP.evSeen)continue;MP.evSeen=e[0];
  if(e[1]==='b')boomEffect(e[2]/20,e[3]/20,e[4]/20);else if(e[1]==='k'&&e[6]===MP.me&&MOBT[e[2]])mobLoot(MOBT[e[2]],e[3]/20,e[4]/20,e[5]/20)}}}
async function reloadFromServer(){try{const r=await loadWorld(MP.code);S.worlds.o=unpackO(r.data);if(r.data.wn)S.worlds.n=unpackWorld(r.data.wn,W64);if(r.data.we)S.worlds.e=unpackWorld(r.data.we,W64);setDimSize(S.dim);world=getWorld(S.dim);for(const c of chunks)c.dirty=true;MP.seq=r.data.seq||0;S.snapSeq=MP.seq}catch(e){}S.reloading=false}
function mpTick(dt){if(!MP.on)return;if(!MP.host)for(const q of MP.mobs.values()){const k=Math.min(1,dt*10);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;q.z+=(q.tz-q.z)*k;q.hurt=Math.max(0,q.hurt-dt)}for(const r of MP.peers.values()){if(r.x==null)continue;r.hurtT=Math.max(0,(r.hurtT||0)-dt);const k=Math.min(1,dt*10);r.x+=(r.tx-r.x)*k;r.y+=(r.ty-r.y)*k;r.z+=(r.tz-r.z)*k}
 MP.sendT-=dt;if(MP.sendT>0)return;MP.sendT=.12;const o={p:[Math.round(PL.x*20),Math.round(PL.y*20),Math.round(PL.z*20),Math.round(PL.face*100),DIMS.indexOf(S.dim)],w:PL.walkT?1:0,id:MP.me,dd:S.dead?2:creative()?1:0};if(MP.pv&&MP.pv.length)o.pv=MP.pv;if(MP.host)o.pvp=S.set.pvp===0?0:1;
 if(MP.host){o.e=MP.log;o.t=Math.round(S.t);o.md=DIMS.indexOf(S.dim);o.m=S.mobs.slice(0,16).map(m=>[m.id,MOBT.indexOf(m.t),Math.round(m.x*20),Math.round(m.y*20),Math.round(m.z*20),Math.round(m.yaw*100),(m.hurt>0?1:0)|(m.shorn?4:0)|(m.ground?8:0)|(m.walk?16:0)|(m.owner||m.tame?32:0)|(m.saddle?64:0),Math.round(m.fuse*10)]);if(MP.ev.length>20)MP.ev=MP.ev.slice(-20);o.v=MP.ev;o.ar=S.arrows.filter(a=>a.own==='m'&&!a.stuck).slice(0,12).map(a=>[a.id,Math.round(a.x*20),Math.round(a.y*20),Math.round(a.z*20),Math.round(a.vx*10),Math.round(a.vy*10),Math.round(a.vz*10),a.dmg,a.fb|0,(a.ice?1:0)|(a.ng?2:0)|(a.big?4:0)|(a.fire?8:0)]);
  const cx={};let nC=0;for(const [k,a] of Object.entries(S.chests)){if(nC>=10)break;if(a.some(Boolean)||Object.values(MP.ap).some(q=>q.co===k)){cx[k]=a.map(packQ);nC++}}o.cx=cx;o.ca={};for(const q of Object.values(MP.ap))if(q.id)o.ca[q.id]=q.cw||0}
 syncOut(o);if(MP.host&&MP.flog.length)o.fl=MP.flog;if(MP.tw.length){const t0=Date.now()-15000;MP.tw=MP.tw.filter(e=>e[e.length-1]>t0);if(MP.tw.length)o.tw=MP.tw.map(e=>e)}if(!MP.host){o.r=MP.rq;o.h=MP.hq;if(MP.fq.length)o.f=MP.fq;if(MP.vr)o.vr=MP.vr;const open=panelKind==='obinv'&&S.ui&&S.ui.kind==='chest'?S.ui.fk:null;o.co=open;if(MP.cdirty&&open){MP.cw=[++MP.cwseq,open,chestOf().map(packQ)];MP.cdirty=false}if(MP.cw)o.cw=MP.cw}MP.room.presence({n:G.settings.nick||'모찌',sk:P.skin||'',ac:P.acc||'',ev:P.ev|0,ob:o}).catch(()=>{})}
function mpOpen(room,host,hostPeer,code){Object.assign(MP,{on:true,host,room,hostPeer,code,pv:[],pvs:0,pvSeen:{},hpvp:1,log:[],rq:[],rseq:0,peers:new Map(),ap:{},sendT:0,me:Math.random().toString(36).slice(2,10),mobs:new Map(),ev:[],evs:0,evSeen:null,hq:[],hseq:0,cw:null,cwseq:0,cdirty:false,tw:[],tws:0,twSeen:new Set(),twGone:new Set(),fq:[],fseq:0,flog:[],fseen:0,vr:null,vrs:0});
 MP.unsub=room.onPeers(ch=>{for(const p of ch.left){const r=MP.peers.get(p.peer);if(r){toast(`${r.nick}님이 나갔어요`);MP.peers.delete(p.peer)}if(!MP.host&&p.peer===MP.hostPeer&&running)showDialog('서버가 닫혔어요','방장이 나가서 서버가 닫혔어요.',[{label:'광장으로',main:true,fn:()=>stop()}])}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;mpPeer(p)}},()=>{})}
function mpClose(){if(MP.unsub)try{MP.unsub()}catch(e){}if(MP.room)MP.room.leave().catch(()=>{});Object.assign(MP,{on:false,host:false,room:null,peers:new Map(),me:'me',mobs:new Map()});if(NET.room)NET.room.presence({obi:null}).catch(()=>{})}
const canOnline=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&loggedIn());
async function openServer(){if(!S||!S.owner)return;if(MP.on){invite();return}if(!canOnline()){toast('서버를 열려면 Render 게임 링크에서 로그인해야 해요');return}if(S.code.startsWith('local')){toast('이 월드는 이 기기에만 저장된 월드라 서버를 열 수 없어요');return}
 await save(true);try{const room=await NET.room.join('ob-'+S.code);mpOpen(room,true,'',S.code);MP.seq=S.savedSeq||MP.seq;invite();$('obSrv').textContent='초대';toast('서버를 열었어요! 친구가 들어올 수 있어요')}catch(e){toast('서버를 열지 못했어요')}}
function invite(){if(!MP.on||!MP.host)return;if(NET.room)NET.room.presence({obi:{c:S.code,s:S.short||'',n:S.set.name,h:G.settings.nick||'모찌',t:Date.now()}}).catch(()=>{});
 showDialog('친구 초대',`광장에 있는 친구들에게 초대장을 보냈어요!\n친구가 원블록 포탈에 들어가서 "친구 서버"에서 고르거나, 아래 숫자 코드를 입력해도 들어와요.\n\n서버 코드: ${S.short||S.code}`,[{label:'확인',main:true}])}

// ---------------- 입장 화면 · 설정 탭 ----------------
let tab='main',newSet={...DEF_SET};
function openLobby(){openPanel('oblobby','모찌 원블록','<div id="oblb">불러오는 중…</div>',renderLobby)}
async function renderLobby(){const el=$('oblb');if(!el)return;const ws=await listWorlds();if(!$('oblb'))return;const on=canOnline();
 const open=on?NET.room.peers().filter(p=>p.presence&&p.presence.obi&&p.presence.obi.c&&Date.now()-(+p.presence.obi.t||0)<6*3600e3&&!(p.isMe&&p.sameTab)):[];
 el.innerHTML=`<p class="txt">하늘에 떠 있는 블록 하나에서 시작해요. 원블록을 캐면 계속 새 블록이 나오고, 캔 횟수가 늘면 새 단계가 열려요.<br>블록으로 섬을 넓히며 며칠을 버텼는지가 <b>순위</b>가 돼요.</p>
 <div class="sec">내 월드 (${ws.length}/3)</div>${ws.map(w=>`<div class="obw"><div><b>${esc(w.name)}</b><small>${w.day?w.day+'일째 · ':''}${w.local?'이 기기에 저장':'서버에 저장'+(w.s?' · 서버 코드 '+esc(w.s):'')}</small></div><div class="obwb"><button class="pb main" data-play="${esc(w.code)}">혼자 하기</button>${!w.local&&on?`<button class="pb" data-open="${esc(w.code)}">친구 초대하고 열기</button>`:''}<button class="pb" data-del="${esc(w.code)}">삭제</button></div></div>`).join('')||'<p class="txt" style="opacity:.75">아직 월드가 없어요.</p>'}
 ${ws.length<3?'<button class="pb main" id="obNew" style="width:100%;margin-top:6px">+ 새 월드 만들기</button>':''}
 <div class="sec">친구 서버</div>${open.length?open.map(p=>`<div class="obw"><div><b>${esc(clean(p.presence.obi.n)||'월드')}</b><small>${esc(clean(p.presence.obi.h)||'모찌')}님의 서버${p.presence.obi.s?' · 코드 '+esc(clean(p.presence.obi.s)):''}</small></div><button class="pb main" data-join="${esc(String(p.presence.obi.c))}" data-host="${esc(p.peer)}">참가하기</button></div>`).join(''):`<p class="txt" style="opacity:.75;font-size:12px">${on?'지금 열린 친구 서버가 없어요.':'친구 서버는 Render 게임 링크에서 로그인하면 볼 수 있어요.'}</p>`}
 ${on?'<div class="seg" style="margin-top:6px"><input id="obCode" class="tin" maxlength="12" placeholder="서버 코드 (숫자 4자리)" inputmode="numeric"><button class="pb" id="obCodeGo">들어가기</button></div>':''}
 ${loggedIn()?'':'<p class="txt" style="font-size:12px;opacity:.75">로그인하지 않으면 월드는 이 기기에만 저장돼요.</p>'}`;
 el.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>enter(b.dataset.play,false));
 el.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>enter(b.dataset.open,true));
 el.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>showDialog('월드 삭제','이 월드를 지울까요? 되돌릴 수 없어요.',[{label:'취소'},{label:'지우기',red:true,fn:async()=>{try{await deleteWorld(b.dataset.del);toast('지웠어요')}catch(e){toast('지우지 못했어요')}openLobby()}}]));
 el.querySelectorAll('[data-join]').forEach(b=>b.onclick=()=>joinServer(b.dataset.join,b.dataset.host));
 const nw=$('obNew');if(nw)nw.onclick=()=>{newSet={...DEF_SET,name:(G.settings.nick||'모찌')+'의 섬'};tab='main';openSettings()};
 const cg=$('obCodeGo');if(cg)cg.onclick=()=>{const c=$('obCode').value.trim();if(!c)return;const h=NET.room.peers().find(p=>p.presence&&p.presence.obi&&(p.presence.obi.c===c||String(p.presence.obi.s||'')===c));if(!h){toast('그 서버는 지금 열려 있지 않아요');return}joinServer(String(h.presence.obi.c),h.peer)}}
function openSettings(){openPanel('obset','새 월드 설정','<div id="obsb"></div>',renderSettings)}
function renderSettings(){const el=$('obsb');if(!el)return;const s=newSet,opt=(k,v,label)=>`<button class="pb${s[k]===v?' main':''}" data-k="${k}" data-v="${v}">${label}</button>`;
 el.innerHTML=`<div class="rktabs"><button class="pb${tab==='main'?' main':''}" data-tab="main">기본</button><button class="pb${tab==='rule'?' main':''}" data-tab="rule">규칙</button><button class="pb${tab==='friend'?' main':''}" data-tab="friend">친구</button></div>
 ${tab==='main'?`<div class="sec">월드 이름</div><input id="obName" class="tin" maxlength="12" value="${esc(s.name)}" style="width:100%">
  <div class="sec">게임 모드</div><div class="obopt">${opt('mode','survival','서바이벌<small>캐서 모으기 · 순위 기록</small>')}${opt('mode','creative','크리에이티브<small>블록 무한 · 순위 없음 · 서바이벌로도 바꿀 수 있어요</small>')}</div>
  <div class="sec">하루 길이</div><div class="obopt">${opt('day',300,'5분')}${opt('day',600,'10분')}${opt('day',1200,'20분')}</div>`:''}
 ${tab==='rule'?`<div class="sec">난이도</div><div class="obopt">${opt('diff','peace','평화로움<small>몬스터 없음 · 배 안 고픔</small>')}${opt('diff','easy','쉬움<small>밤에 몬스터</small>')}${opt('diff','normal','보통<small>더 아프고, 펑 모찌가 블록도 부숴요</small>')}</div>
  <div class="sec">쓰러지면</div><div class="obopt">${opt('keep',1,'물건 그대로')}${opt('keep',0,'물건 떨어뜨리기<small>마크처럼</small>')}</div>
  <div class="sec">원블록 다시 나오는 속도</div><div class="obopt">${opt('regen',0,'바로')}${opt('regen',1,'0.5초 뒤')}</div>
  <div class="sec">시작 선물</div><div class="obopt">${opt('gift',1,'나무 곡괭이 + 흙 10')}${opt('gift',0,'없음 (어렵게)')}</div>`:''}
 ${tab==='friend'?`<div class="sec">친구 권한</div><div class="obopt">${opt('perm','build','같이 짓기<small>캐고 놓을 수 있어요</small>')}${opt('perm','view','구경만<small>둘러보기만 해요</small>')}</div><div class="sec">서로 공격</div><div class="obopt">${opt('pvp',1,'켜기<small>친구를 때릴 수 있어요</small>')}${opt('pvp',0,'끄기<small>친구는 안 맞아요</small>')}</div>
  <p class="txt" style="font-size:12px;opacity:.8">월드를 만든 뒤 "친구 초대하고 열기"를 누르면 서버가 열리고, 광장의 친구들에게 초대장이 가요.</p>`:''}
 <div class="btns"><button class="pb" id="obsBack">◀ 뒤로</button><button class="pb main" id="obsGo">월드 만들기</button></div>`;
 el.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{keepName();tab=b.dataset.tab;renderSettings()});
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{keepName();const k=b.dataset.k,v=b.dataset.v;s[k]=isNaN(+v)?v:+v;renderSettings()});
 $('obsBack').onclick=()=>{closePanel();openLobby()};
 $('obsGo').onclick=async()=>{keepName();if(!s.name.trim())s.name='모찌의 섬';$('obsGo').disabled=true;const code=await createWorld({...s,name:clean(s.name)||'모찌의 섬'});if(code){closePanel();enter(code,false)}else{const g=$('obsGo');if(g)g.disabled=false}}}
function keepName(){const n=$('obName');if(n)newSet.name=n.value}

// ---------------- 시작 · 끝 ----------------
async function enter(code,openSrv){closePanel();toast('월드를 불러오는 중…');let r;try{r=await loadWorld(code)}catch(e){toast('월드를 불러오지 못했어요');return}
 begin(r.data,{code,owner:r.owner!==false});S.short=r.s||'';if(openSrv)setTimeout(openServer,400)}
async function joinServer(code,hostPeer){if(!canOnline()){toast('로그인해야 친구 서버에 들어갈 수 있어요');return}closePanel();toast('친구 서버에 들어가는 중…');
 try{const room=await NET.room.join('ob-'+code);const r=await loadWorld(code);const mine=(()=>{try{return JSON.parse(localStorage.getItem('mochi_ob_inv_'+code)||'null')}catch(e){return null}})();const d2={...r.data,slots:mine&&mine.slots?mine.slots:[['dirt',5]],inv:mine&&!mine.slots?mine.inv:null,order:mine&&mine.order,boots:mine?mine.boots:0,wings:mine?mine.wings:0,pos:null,hp:mine&&mine.hp,food:mine&&mine.food,sat:mine&&mine.sat,xp:mine?mine.xp:0,armor:mine&&mine.armor,spawn:null,mobs:null,grow:null};begin(d2,{code,owner:false});mpOpen(room,false,hostPeer,code);MP.seq=r.data.seq||0;S.snapSeq=MP.seq;
  toast(`${r.ownerNick||'친구'}님의 "${r.name||r.data.set.name}"에 들어왔어요`)}catch(e){toast('서버에 들어가지 못했어요');stop()}}
function begin(data,opt){data=migrateOrigin(data);input.sneak=false;S={set:{...DEF_SET,...(data.set||{})},slots:null,invV:0,pick:-1,mined:data.mined|0,t:+data.t||0,code:opt.code,owner:opt.owner,
  parts:[],fl:[],banner:null,eb:{m:0,a:null},orbs:[],sel:0,day:0,ph:0,regen:0,boots:data.boots|0,wings:data.wings|0,lastSave:Date.now()};S.slots=slotsFrom(data);Object.assign(S,{entId:1000,beams:[],rsSet:{},rsOff:{},rsRep:{},rsCon:{},rsObs:{},rsDust:{},rsT:null,ents:Array.isArray(data.ents)?data.ents.filter(e=>e&&(e.t==='cart'||e.t==='boat')):[],ride:null,fx:data.fx&&typeof data.fx==='object'?data.fx:{},brew:{},jukes:{},notes:data.notes||{},signs:data.signs||{},frames:{},stands:{},disc:null,flowQ:[],tnt:[],timers:[],fish:null,air:10,arrows:[],arId:0,bowT:0,anv:[null,null],exh:0,hurtT:1,flash:0,dead:false,drops:[],mobs:[],mobId:0,sandQ:[],popQ:[],grow:{},chests:{},run:false});lifeLoad(data);if(S.boots&&!S.slots.some(q=>q&&q.k==='boots')&&!S.armor.some(q=>q&&q.k==='boots')){const i=S.slots.findIndex(q=>!q);if(i>=0)S.slots[i]={k:'boots',n:1}}
 if(data.chests&&typeof data.chests==='object')for(const [k,a] of Object.entries(data.chests))if(Array.isArray(a))S.chests[k]=[...Array(27).keys()].map(i=>unpackQ(a[i]));
 if(Array.isArray(data.grow))for(const k of data.grow)S.grow[k]=1;if(Array.isArray(data.mobs))for(const m of data.mobs)if(MOB[m[0]]&&MOB[m[0]].pass)S.mobs.push(newMob(m[0],+m[1],+m[2],+m[3]));
 if(data.brew)for(const [k,v] of Object.entries(data.brew))S.brew[k]={b:(v.b||[]).map(unpackQ).concat([null,null,null]).slice(0,3),i:unpackQ(v.i),f:unpackQ(v.f),fuel:v.fuel|0,prog:0};
 if(data.frames)for(const [k,v] of Object.entries(data.frames))S.frames[k]=unpackQ(v);if(data.stands)for(const [k,v] of Object.entries(data.stands))S.stands[k]=(v||[]).map(unpackQ);if(data.jukes)for(const [k,v] of Object.entries(data.jukes))if(ITEM[v])S.jukes[k]=v;
 $('obDead').style.display='none';statSig='';S.furn=data.furn&&typeof data.furn==='object'?data.furn:{};S.grid=new Array(9).fill(null);S.ui=null;S.ph=phaseOf(S.mined);
 setDimSize('o');world=data.w?unpackO(data):(()=>{const w=new Uint16Array(WX*WY*WZ);w[idx(CX,CY,CZ)]=B.GRASS;return w})();S.worlds={o:world};if(data.wn)S.worlds.n=unpackWorld(data.wn,W64);if(data.we)S.worlds.e=unpackWorld(data.we,W64);S.dim='o';S.ice=data.ice|0;S.elf=data.elf&&typeof data.elf==='object'?{sp:data.elf.sp|0,left:Math.max(0,Math.min(5,data.elf.left??5)),bow:data.elf.bow|0}:null;S.elfLoaded=0;vilLoad(data.vil);S.oldIceCleared=0;S.oldVilCleared=0;S.vilSm=data.vsm|0;ensureIce();S.fire=data.fire|0;S.fgob=data.fgob&&typeof data.fgob==='object'?{sp:data.fgob.sp|0,left:Math.max(0,Math.min(6,data.fgob.left??6)),staff:data.fgob.staff|0}:null;S.fgobLoaded=0;S.bossK=null;ensureFire();S.i2=i2Load(data.i2);S.i2L={};S.i2fx=[];ensureIsle2();S.frag=data.frag&&typeof data.frag==='object'?data.frag:{};S.fragDone=data.fd|0;S.ptl=data.ptl||null;S.tipGiven=data.tg|0;S.dex=data.dex||null;S.chal=data.ch|0;S.fragSeen={};S.i3=i3Load(data.i3);S.i3L={};ensureIsle3();S.i6=i6Load(data.i6);ensureIsle6();$('ob').classList.remove('boss');S.dragonDead=data.dragonDead|0;S.dimStore={};MP.seq=data.seq|0;
 if(!getB(CX,CY,CZ))world[idx(CX,CY,CZ)]=nextBlock();for(let i=0,rt=rscTab();i<world.length;i++){const b=world[i];if(b&&rt[b]){const x=i%WX,z=Math.floor(i/WX)%WZ,y=Math.floor(i/(WX*WZ));S.rsSet[x+','+y+','+z]=1}}S.rsT=.2;if(data.dim&&data.dim!=='o'&&DIMS.includes(data.dim)&&opt.owner){const p2=data.pos||[CX+.5,CY+1,CZ+.5];setTimeout(()=>{if(S&&S.dim==='o')switchDim(data.dim,p2)},60)}let p=data.dim&&data.dim!=='o'?[CX+.5,CY+1,CZ+.5]:data.pos||[CX+.5,CY+1,CZ+.5];if((S.oldIceCleared&&Math.hypot(p[0]-320,p[2]-320)<76)||(S.oldVilCleared&&Math.hypot(p[0]-382,p[2]-382)<155)||!(p[0]>=0&&p[2]>=0&&p[0]<OWX&&p[2]<OWZ))p=[CX+.5,CY+1,CZ+.5];Object.assign(PL,{x:p[0],y:p[1],z:p[2],vy:0,yaw:data.pos?0:Math.PI/4,pitch:-.2,face:0,kx:0,kz:0,peak:p[1]});if(PL.y<0||boxHit(PL.x,PL.y,PL.z))respawnQuiet();
 ov=$('obOv');o2=ov.getContext('2d');$('app').classList.add('inob');$('ob').style.display='block';try{initGL()}catch(e){toast('이 기기에서는 3D 화면을 열 수 없어요');$('ob').style.display='none';$('app').classList.remove('inob');return}
 for(const c of chunks)c.dirty=true;resize();wire();ebHud();running=true;G.scene='oneblock';gmBtn();$('obSrv').textContent=S.owner?'서버 열기':'서버';last=performance.now();hotSig='';
 banner(S.set.name,`${dayNo()}일째 · ${PHASES[S.ph].n} 단계`);
 if(!data.seen&&S.mined===0)setTimeout(()=>{if(running)showDialog('모찌 원블록','• 발 밑 블록이 원블록이에요. 꾹 눌러서 캐면 사라졌다가 새 블록이 바로 나와요.\n• 캔 블록은 아래 칸에 모여요. 칸을 고르고 블록 옆을 톡 누르면 놓을 수 있어요.\n• 가방에서 판자, 곡괭이 같은 것을 만들 수 있어요. 곡괭이가 있으면 더 빨리 캐요.\n• 원블록을 많이 캘수록 숲 → 동굴 → 사막 → 깊은 땅속 → 하늘 끝 단계가 열려요. 가끔 상자도 나와요!\n• 섬 밖으로 떨어지면 원블록 위로 돌아와요.\n• 하루가 지날 때마다 일수가 늘고, 가장 많이 버틴 일수가 순위에 올라가요.\n• 광장 상점의 럭키 블록(20코인)을 사면 아래 칸에 생겨요. 놓고 캐면 신기한 물건이 나와요!\n• 하트는 체력, 고기는 배부름이에요. 배가 부르면 체력이 차고, 배고프면 빵·고기·사과를 들고 톡 눌러 먹어요.\n• 높은 데서 떨어지면 다쳐요. 밤에는 밤 슬라임과 펑 모찌가 나와요! 칼을 만들어서 톡 눌러 싸워요.\n• 떡돼지와 솜뭉치는 고기와 양털을 줘요. 침대에서 자면 아침이 오고, 쓰러지면 침대에서 다시 태어나요.\n• 나뭇잎에서 묘목, 풀에서 씨앗이 나와요. 묘목을 심으면 나무가 자라고, 괭이로 밭을 만들어 씨앗을 심으면 밀이 자라요.\n• 월드는 자동으로 저장돼요.\n\n(PC: WASD 이동 · Ctrl/R 달리기 · Shift 웅크리기 · 마우스 드래그로 보기 · 왼쪽 꾹=캐기 · 톡=놓기/때리기/먹기 · Q 던지기 · 1~9 칸 · V 시점 · E 가방)',[{label:'시작!',main:true}])},300);
 raf=requestAnimationFrame(loop)}
function drawCrack(m,cam,sk){if(!PL.mineKey||!S.tg)return;const b=S.tg.block,k=b.x+','+b.y+','+b.z;if(k!==PL.mineKey)return;const st=Math.min(7,Math.floor(PL.mineT/(PL.mineNeed||1)*8)),t=32+st,u0=(t%AT)/AT+.0006,v0=Math.floor(t/AT)/AT+.0006,us=1/AT-.0012,e=.004;
 const v=[];for(let f=0;f<6;f++){const q=FACES[f][1],uv=[[u0,v0+us],[u0,v0],[u0+us,v0],[u0+us,v0+us]];for(const i of [0,1,2,0,2,3]){const o=q[i];v.push(b.x-e+o[0]*(1+2*e),b.y-e+o[1]*(1+2*e),b.z-e+o[2]*(1+2*e),uv[i][0],uv[i][1],1)}}
 gl.useProgram(progW);const U=n=>gl.getUniformLocation(progW,n);gl.uniform1f(U('cr'),1);if(!crackBuf)crackBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,crackBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.DYNAMIC_DRAW);
 const ap=gl.getAttribLocation(progW,'p'),au=gl.getAttribLocation(progW,'uv'),al=gl.getAttribLocation(progW,'l');gl.enableVertexAttribArray(ap);gl.enableVertexAttribArray(au);gl.enableVertexAttribArray(al);gl.vertexAttribPointer(ap,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(au,2,gl.FLOAT,false,24,12);gl.vertexAttribPointer(al,1,gl.FLOAT,false,24,20);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.CULL_FACE);gl.drawArrays(gl.TRIANGLES,0,36);gl.disable(gl.BLEND);gl.enable(gl.CULL_FACE);gl.uniform1f(U('cr'),0);gl.disableVertexAttribArray(ap);gl.disableVertexAttribArray(au);gl.disableVertexAttribArray(al)}
function respawnQuiet(){if(S&&S.dim==='b'){$('ob').classList.remove('boss');revertSlick()}if(S&&S.dim&&S.dim!=='o'){setDimSize('o');S.dimStore=S.dimStore||{};S.dimStore[S.dim]={mobs:S.mobs,drops:S.drops,ents:S.ents};const st=S.dimStore.o||{mobs:[],drops:[],ents:[]};world=S.worlds.o;S.dim='o';S.mobs=st.mobs;S.drops=st.drops;S.ents=st.ents;S.rsSet={};for(let i=0;i<world.length;i++){const b=world[i];if(b&&BD[b]&&BD[b].rsc){S.rsSet[(i%WX)+','+Math.floor(i/(WX*WZ))+','+(Math.floor(i/WX)%WZ)]=1}}S.rsT=.2;for(const c of chunks)c.dirty=true}let y=CY+1;while(getB(CX,y,CZ)&&y<WY-2)y++;Object.assign(PL,{x:CX+.5,y,z:CZ+.5,vy:0})}
async function stop(){if(!running&&!S)return;running=false;cancelAnimationFrame(raf);clearNausea();input.mine=false;if(S&&S.owner){await save(true)}else if(S){try{localStorage.setItem('mochi_ob_inv_'+S.code,JSON.stringify({slots:packSlots(),boots:S.boots,wings:S.wings,...lifeSnap()}))}catch(e){}}mpClose();$('ob').style.display='none';$('app').classList.remove('inob');G.scene='plaza';
 const p=PLAZA.portals.find(q=>q.game==='oneblock');if(p)G.placeAt(p);else{P.x=PLAZA.spawn.x;P.y=PLAZA.spawn.y}G.fade=1;S=null;toast('광장으로 돌아왔어요')}
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{const cam=camera();step(dt);playerStep(dt,cam);mpTick(dt);draw(camera());hud()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
let wired=false;
function wire(){if(wired)return;wired=true;
 $('obJump').addEventListener('pointerdown',e=>{e.preventDefault();input.jump=true;input.jh=true});for(const ev of ['pointerup','pointercancel','pointerleave'])$('obJump').addEventListener(ev,()=>{input.jh=false});
 $('obSneak').addEventListener('pointerdown',e=>{e.preventDefault();if(!S)return;input.sneak=!input.sneak;if(input.sneak)S.run=false;toast(input.sneak?'웅크리기 켜짐 (천천히 걷고 가장자리에서 안 떨어져요)':'웅크리기 꺼짐')});
 $('obEB').addEventListener('pointerdown',e=>{e.preventDefault();ebCycle()});
 $('obDash').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(S)doDash()});
 $('obRun').addEventListener('pointerdown',e=>{e.preventDefault();if(!S)return;if(!S.run&&S.food<=6&&!creative()){toast('배가 너무 고파서 달릴 수 없어요');return}S.run=!S.run;toast(S.run?'달리기 켜짐 (배가 더 빨리 고파져요)':'달리기 꺼짐')});
 $('obReborn').onclick=()=>reborn();$('obDeadExit').onclick=()=>{reborn();stop()};
 $('obInv').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-s]');if(!b)return;e.preventDefault();S.sel=+b.dataset.s});
 $('obGm').onclick=()=>{if(!S||S.set.mode!=='creative'||S.dead)return;S.gm=creative()?'s':'c';if(!creative()){S.hp=20;S.food=20;S.sat=5;S.exh=0;toast('서바이벌 모드: 블록을 모아서 써요 · 다치고 배고파져요')}else toast('크리에이티브 모드: 블록이 무한이고 안 다쳐요');S.invV++;hotSig='';gmBtn()};
 $('obView').onclick=()=>{fp=!fp;$('obView').textContent=fp?'3인칭':'1인칭';toast(fp?'1인칭 시점':'3인칭 시점')};
 $('obBag').onclick=()=>openBag();$('obDex').onclick=()=>openDex();$('obSrv').onclick=()=>{if(S.owner)openServer();else toast(`${MP.on?'친구 서버에 있어요':'혼자 하는 중이에요'}`)};
 $('obExit').onclick=()=>showDialog('원블록 나가기','월드를 저장하고 광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'저장하고 나가기',main:true,fn:()=>stop()}]);
 const loc=e=>G.rot?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};let drag=null;
 cv.addEventListener('pointerdown',e=>{if(drag)return;const p=loc(e);if(e.button===2){input.aim=p;input.tap=true;setTimeout(()=>{if(!drag)input.aim=null},60);return}
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,p};try{cv.setPointerCapture(e.pointerId)}catch(_){}drag.timer=setTimeout(()=>{if(drag&&!drag.moved){drag.mining=true;input.aim=drag.p;input.mine=true}},230)});
 cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(G.rot){const t=dx;dx=dy;dy=-t}
  if(drag.mining){drag.p=loc(e);input.aim=drag.p;drag.x=e.clientX;drag.y=e.clientY;PL.yaw-=dx*.006*G.sens('oneblock');PL.pitch=clamp(PL.pitch-dy*.005*G.sens('oneblock'),-1.4,1.3);return}
  if(!drag.moved&&Math.abs(dx)+Math.abs(dy)<7)return;drag.moved=true;clearTimeout(drag.timer);drag.x=e.clientX;drag.y=e.clientY;PL.yaw-=dx*.006*G.sens('oneblock');PL.pitch=clamp(PL.pitch-dy*.005*G.sens('oneblock'),-1.4,1.3)});
 const up=e=>{if(!drag||e.pointerId!==drag.id)return;clearTimeout(drag.timer);if(drag.mining){input.mine=false;input.aim=null}else if(!drag.moved){input.aim=drag.p;input.tap=true;setTimeout(()=>{if(!drag&&!input.mine)input.aim=null},80)}drag=null};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
 addEventListener('keydown',e=>{if(!running||G.paused)return;const k=e.key.toLowerCase();if(k>='1'&&k<='9')S.sel=+k-1;if(k==='v')$('obView').click();if(k==='x')doDash();if(k==='e')openBag();if(k==='b')ebCycle();if(k==='q'&&!S.dead){const q=S.slots[S.sel];if(q){throwOut(q,1);q.n--;if(q.n<=0)S.slots[S.sel]=null;S.invV++}}if(k==='r')S.run=!S.run;if(k==='escape'){e.stopImmediatePropagation();$('obExit').click()}},true);
 addEventListener('resize',()=>{if(running)resize()})}
G.on('enterGame',id=>{if(id==='oneblock')openLobby()});
return{vil:{trimVil,get ltMs(){return LT.ms},ebFinish,get MP(){return MP},VX,VZ,VT,BTN,CHIEF_AT,talkChief,acceptQuest,startWave,vilState,vfxAdd,spawnPlague,get S(){return S},PORTAL_IN,VPLOTS,regrow,get PL(){return PL},packWorld,genVil,OWX,OWZ},tips:{openTips,tipHTML,anvilResult,takeAnvil},isle6:{useShard,ensureIsle6,i6Place,genBig,i6Clear,i6Loot,MID,get i6(){return S.i6},i6Chest},isle5:{openDex,openTravel,ptlGo,ptlList,dexS,dexBoss,dexChest,DEXI,isle5Tick,ensurePortal,get ptl(){return S.ptl}},isle3:{useCore,giveFrag,fragTick,ISL3,genJungle,genReef,genMoon,ensureIsle3,isle3Tick,spawn3,inArena3,get i3(){return S&&S.i3}},isle2:{ISL,genSand,genStorm,ensureIsle2,spawnMinions,isle2Tick,inIsl,inArena,get i2(){return S&&S.i2}},fire:{useBow,genFire,ensureFire,spawnGoblins,setBurn,FKING,FCX,FCZ,FTOP,VOLH,FIR,inFire,fireChestLoot,bossHome},ice:{luckyLoot,wearTool,hitMob,snapshot,enterBoss,leaveBoss,doDash,bfxAdd,genIce,ensureIce,iceDebuff,spawnElves,useTicket,KING,BR,ICX,ICZ,ITOP,inIsle,get WX(){return WX},get WZ(){return WZ},camUp,mineTime},get slots(){return S&&S.slots},get grid(){return S&&S.grid},moveTo,openInv,result:()=>S&&result(),fillRecipe:i=>fillRecipe(RCP[i]),RCP,takeResultToBag,moveSlot,cnt,mineTime,heldTier,nearTable,proj:p=>S&&S.mvp?project(S.mvp,p):null,openLobby,stop,enter,joinServer,get state(){return S},PL,input,get MP(){return MP},B,getB,ITEM,save,openServer,get running(){return running},mineDone,renderInv:()=>renderInv(),dbg:{unpackO,get BD(){return BD},pvpOn,atkCalc,tryAttack,camera,newMob,wxNow,snowy,LT,relight,lightAt,matOf,snd,spawnOrbs,icon,CROSS,wearing,luckyLoot,LUCKY_LOOT,ebCycle,ebStart,ebFinish,ebRegion,ebPoint,hasMagnet,tameUse,openTrade,switchDim,tryLightPortal,useEyeOnFrame,checkWither,glideStep,cmpLevel,beaconLevel,dispFire,invOf,rsCompute,useJukebox,playNote,applyFx,splashAt,B,BD,WOOD,TAG,ITEM,ed,growTreeT,primeTNT,useShape,flowQ,shapeBoxes,unpackWorld,packWorld,cntT,get world(){return world},hurt:(n,w)=>{S.hurtT=0;hurt(n,w)},newMob,hitMob,edit,die,reborn,growTree,xpLevel,armorDef,snapshot,spawnDrop,useBed,trySpawn,get mobs(){return mobList()}}}})();
G.OneBlock=OneBlock;
