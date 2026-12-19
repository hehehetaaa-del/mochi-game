
// =====================================================================
//  🔴 빨간 포탈 · 슬라임 성벽 방어 (3D 블록 세계)
//  - 외부 라이브러리 없이 WebGL로 직접 그리는 블록 엔진 (인터넷 없이도 동작)
//  - 슬라임이 한 통로로만 몰려와요 → 성벽 블록을 쌓아 막고, 아래 동굴에서 광물을 캐서
//    상점에서 성벽 체력·자동 회복을 강화해요. 웨이브마다 준비 시간(건너뛰기 가능), 20웨이브.
// =====================================================================
const Castle=(()=>{
let WX=32,PARTY=1,CAVE_X=30,CAVE_Z=44;const WY=24,WZ=64,CS=16,SURF=10;
function setParty(n){PARTY=n;CAVE_X=30+9*(n-1);CAVE_Z=Math.min(58,44+4*(n-1));WX=Math.ceil((CAVE_X+2)/CS)*CS}
const B={AIR:0,GRASS:1,DIRT:2,STONE:3,BEDROCK:4,COPPER:5,IRON:6,GOLD:7,CRYSTAL:8,WALL:9,CLIFF:10,PLANK:11,GRAVEL:12,LAMP:13,TURRET:14,ICET:15,CANNON:16,SLOWPAD:17,SPIKEPAD:18};
const TURS=new Set([14,15,16]),PADS=new Set([17,18]),isTur=b=>TURS.has(b),isPad=b=>PADS.has(b),solidB=b=>b!==0&&!PADS.has(b);
// 텍스처 번호: 0풀위 1풀옆 2흙 3돌 4기반암 5구리 6철 7금 8수정 9성벽 10금간성벽 11많이금간성벽 12절벽 13나무 14자갈 15등불 16절벽위
const BD={[B.GRASS]:{t:0,s:1,b:2,hard:.45,drop:null},[B.DIRT]:{t:2,s:2,b:2,hard:.45,drop:null},[B.STONE]:{t:3,s:3,b:3,hard:1,drop:'stone'},
 [B.BEDROCK]:{t:4,s:4,b:4},[B.COPPER]:{t:5,s:5,b:5,hard:1.4,drop:'copper'},[B.IRON]:{t:6,s:6,b:6,hard:1.9,drop:'iron'},[B.GOLD]:{t:7,s:7,b:7,hard:2.4,drop:'gold'},
 [B.CRYSTAL]:{t:8,s:8,b:8,hard:3,drop:'crystal'},[B.WALL]:{t:9,s:9,b:9,hard:.5,drop:'stone'},[B.CLIFF]:{t:16,s:12,b:12},[B.PLANK]:{t:13,s:13,b:13},[B.GRAVEL]:{t:14,s:14,b:14},[B.LAMP]:{t:15,s:15,b:15},[B.TURRET]:{t:18,s:17,b:17,hard:.8,drop:'turret'},[B.ICET]:{t:20,s:19,b:19,hard:.8,drop:'iceT'},[B.CANNON]:{t:22,s:21,b:21,hard:.8,drop:'cannonT'},[B.SLOWPAD]:{t:23,s:23,b:23,hard:.3,drop:'slowPad'},[B.SPIKEPAD]:{t:24,s:24,b:24,hard:.3,drop:'spikePad'}};
const ITEM={stone:{n:'돌',c:'#a9b0bf'},copper:{n:'구리',c:'#e8894a'},iron:{n:'철',c:'#d9c7ad'},gold:{n:'금',c:'#ffd23f'},crystal:{n:'수정',c:'#6ff3ff'},turret:{n:'터렛',c:'#ffb347'},iceT:{n:'얼음 터렛',c:'#8fe8ff'},cannonT:{n:'대포 터렛',c:'#ff7a3c'},slowPad:{n:'끈끈이 장판',c:'#b07cff'},spikePad:{n:'가시 장판',c:'#ff5a6a'}};
const ORES=['stone','copper','iron','gold','crystal'];
const SL={green:{n:'슬라임',hp:24,spd:1.5,dps:6,core:6,r:.38,sz:.85,spr:2},blue:{n:'날쌘 슬라임',hp:16,spd:2.6,dps:4,core:5,r:.34,sz:.72,spr:3},
 red:{n:'무거운 슬라임',hp:70,spd:1.05,dps:14,core:12,r:.5,sz:1.15,spr:4},king:{n:'킹 슬라임',hp:650,spd:.75,dps:40,core:40,r:1.05,sz:2.4,spr:5}};
const WALL_COST=1,MAX_WAVE=20,CORE=[16.5,SURF+1,4.5],MERCHANT=[6.5,SURF+1,5.2],SPAWN_Z=61.5,GATE_Z=15;
const UP={wall:{n:'성벽 체력',d:'모든 성벽 블록의 최대 체력 +25',max:10,cost:l=>({copper:4+3*l,iron:l>=3?l*2-4:0,crystal:l>=7?1:0})},
 regen:{n:'성벽 자동 회복',d:'성벽 블록이 1초마다 체력 +0.5 회복',max:10,cost:l=>({iron:3+2*l,gold:l>=4?l-3:0,crystal:l>=7?1:0})},
 pick:{n:'곡괭이 강화',d:'광물을 캐는 속도 +30%',max:6,cost:l=>({copper:3+2*l,iron:l>=2?l:0})},
 sword:{n:'모찌 검 강화',d:'슬라임 공격력 +5',max:8,cost:l=>({iron:2+2*l,gold:l>=3?l-2:0})},
 turretBuy:{n:'터렛 구입',d:'가까운 슬라임을 자동으로 쏴요',max:99,buy:'turret',qty:1,cost:l=>({copper:6+2*l,iron:3+l})},
 iceBuy:{n:'얼음 터렛 구입',d:'약하게 쏘지만 맞은 슬라임이 2초 동안 절반 속도로 느려져요',max:99,buy:'iceT',qty:1,cost:l=>({copper:6+2*l,iron:5+l,crystal:l>=3?1:0})},
 cannonBuy:{n:'대포 터렛 구입',d:'느리게 쏘지만 맞은 곳 주변 슬라임 모두에게 큰 피해',max:99,buy:'cannonT',qty:1,cost:l=>({iron:8+2*l,gold:3+l})},
 slowBuy:{n:'끈끈이 장판 3개',d:'바닥에 깔면 지나가는 슬라임이 아주 느려져요',max:99,buy:'slowPad',qty:3,cost:l=>({copper:5+l,iron:1+Math.floor(l/2)})},
 spikeBuy:{n:'가시 장판 3개',d:'바닥에 깔면 위에 있는 슬라임이 계속 피해를 받아요',max:99,buy:'spikePad',qty:3,cost:l=>({copper:4+l,iron:3+l})},
 turret:{n:'터렛 강화',d:'모든 터렛의 공격력 +3 · 사거리 +0.5 · 연사 속도 증가',max:8,cost:l=>({iron:4+2*l,gold:1+l,crystal:l>=5?1:0})},
 repair:{n:'수정 수리',d:'지켜야 할 수정의 체력 +30',max:99,cost:()=>({gold:2})}};

let gl,cv3,ov3,o2,running=false,raf=0,last=0,atlasTex,spriteTex,progW,progS,progL,chunks=[],world,wallHp=new Map(),lampL;
let S=null,atlasCv=null;
const SLOTS=[{k:'hand',n:'빈손'},{k:'stone',n:'돌 블록',block:true,t:9,put:9},{k:'turret',n:'터렛',block:true,t:17,put:14},{k:'iceT',n:'얼음 터렛',block:true,t:19,put:15},{k:'cannonT',n:'대포 터렛',block:true,t:21,put:16},{k:'slowPad',n:'끈끈이 장판',block:true,pad:true,t:23,put:17},{k:'spikePad',n:'가시 장판',block:true,pad:true,t:24,put:18}];
const P3={x:16.5,y:SURF+1,z:9.5,vx:0,vy:0,vz:0,ground:false,yaw:0,pitch:-.35,face:0,walkT:0,swing:0,mineT:0,mineKey:null,atkCd:0};
const idx=(x,y,z)=>(y*WZ+z)*WX+x;
const inW=(x,y,z)=>x>=0&&y>=0&&z>=0&&x<WX&&y<WY&&z<WZ;
const getB=(x,y,z)=>inW(x,y,z)?world[idx(x,y,z)]:B.CLIFF;
function setB(x,y,z,b){if(!inW(x,y,z))return;const was=world[idx(x,y,z)];if(S&&isTur(was))S.turrets=S.turrets.filter(t=>!(t.x===x&&t.y===y&&t.z===z));if(S&&isTur(b))S.turrets.push({x,y,z,cd:.3,b});world[idx(x,y,z)]=b;if(b!==B.WALL)wallHp.delete(idx(x,y,z));markDirty(x,z)}
function markDirty(x,z){for(const dx of [-1,0,1])for(const dz of [-1,0,1]){const cx=Math.floor((x+dx)/CS),cz=Math.floor((z+dz)/CS);const c=chunks.find(c=>c.cx===cx&&c.cz===cz);if(c)c.dirty=true}}

// ---------------- 세계 만들기 ----------------
function gen(seed){world=new Uint8Array(WX*WY*WZ);const rng=mulberry32(seed||2025);
 const inBase=(x,z)=>x>=3&&x<=28&&z>=1&&z<=14,inCor=(x,z)=>x>=14&&x<=18&&z>=GATE_Z&&z<=62;
 for(let x=0;x<WX;x++)for(let z=0;z<WZ;z++){const open=inBase(x,z)||inCor(x,z);
  for(let y=0;y<WY;y++){let b=B.AIR;if(y===0)b=B.BEDROCK;else if(y<=SURF-3)b=B.STONE;else if(y<SURF)b=B.DIRT;else if(y===SURF)b=open?(inCor(x,z)?B.GRAVEL:B.GRASS):B.CLIFF;else if(!open&&y<=SURF+6)b=B.CLIFF;world[idx(x,y,z)]=b}}
 // 기지 길과 상점 계산대
 for(let z=5;z<=GATE_Z;z++)for(let x=15;x<=17;x++)world[idx(x,SURF,z)]=B.GRAVEL;
 for(let x=4;x<=9;x++)world[idx(x,SURF+1,7)]=B.PLANK;
 for(const [x,z] of [[3,1],[28,1],[3,14],[28,14],[13,14],[19,14]])for(let y=SURF+1;y<=SURF+2;y++)world[idx(x,y,z)]=y===SURF+2?B.LAMP:B.PLANK;
 // 동굴로 내려가는 계단 (기지 오른쪽 구석)
 for(let k=0;k<=6;k++){const z=3+k,y=SURF-k;for(let x=24;x<=26;x++){for(let h=1;h<=3;h++)if(y+h<=SURF+1)world[idx(x,y+h,z)]=B.AIR;world[idx(x,y,z)]=k===0?B.GRASS:B.STONE}}
 // 동굴: 넓은 방 + 통로들
 const carve=(x0,x1,y0,y1,z0,z1)=>{for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)if(inW(x,y,z)&&y>0&&y<SURF-1)world[idx(x,y,z)]=B.AIR};
 carve(6,26,3,5,9,14);carve(20,26,3,6,9,12);carve(8,12,2,4,14,30);carve(18,23,2,5,14,38);carve(8,23,2,3,28,32);carve(4,9,3,5,4,9);carve(13,17,1,2,20,26);
 // 인원이 많을수록 동굴을 동쪽·북쪽으로 더 넓게
 if(PARTY>1){carve(26,CAVE_X-1,3,5,10,12);carve(23,CAVE_X-1,2,4,34,36);for(let k=0;k<PARTY-1;k++){const cx=32+9*k;carve(cx,cx+5,2,5,14+((k*7)%10),20+((k*7)%10));carve(cx+1,cx+3,2,4,8,CAVE_Z-6);carve(cx-2,cx+6,2,3,CAVE_Z-10,CAVE_Z-6)}carve(8,CAVE_X-1,2,3,CAVE_Z-8,CAVE_Z-6)}
 const area=(CAVE_X-2)*(CAVE_Z-3)/(28*41);
 for(let i=0;i<90*area;i++){const x=2+Math.floor(rng()*(CAVE_X-2)),y=2+Math.floor(rng()*5),z=3+Math.floor(rng()*(CAVE_Z-4));const r=1+Math.floor(rng()*2);if(rng()<.5)carve(x-r,x+r,y,y+1,z-r,z+r)}
 carve(24,26,3,5,9,10);
 // 광물 뭉치 (깊을수록 귀한 광물)
 const vein=(b,n,ymax,size)=>{for(let i=0;i<n;i++){let x=2+Math.floor(rng()*(CAVE_X-2)),y=1+Math.floor(rng()*ymax),z=2+Math.floor(rng()*(CAVE_Z-2));for(let k=0;k<size;k++){if(inW(x,y,z)&&world[idx(x,y,z)]===B.STONE)world[idx(x,y,z)]=b;x+=Math.floor(rng()*3)-1;y+=Math.floor(rng()*3)-1;z+=Math.floor(rng()*3)-1}}};
 vein(B.COPPER,70*area,7,6);vein(B.IRON,55*area,6,5);vein(B.GOLD,32*area,4,4);vein(B.CRYSTAL,16*area,3,3);
 // 동굴 벽 등불
 let lamps=0;for(let i=0;i<500*area&&lamps<26*area;i++){const x=2+Math.floor(rng()*(CAVE_X-2)),y=3+Math.floor(rng()*3),z=3+Math.floor(rng()*(CAVE_Z-6));
  if(world[idx(x,y,z)]===B.STONE&&[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]].some(([a,b2,c])=>getB(x+a,y+b2,z+c)===B.AIR)){world[idx(x,y,z)]=B.LAMP;lamps++}}
 // 계단 다시 이어 붙이기 (동굴을 판 뒤에도 끊기지 않게, 아래 동굴 바닥까지)
 for(let k=0;k<=8;k++){const z=3+k,y=SURF-k;for(let x=24;x<=26;x++){for(let yy=1;yy<y;yy++)if(world[idx(x,yy,z)]===B.AIR&&yy>=y-2)world[idx(x,yy,z)]=B.STONE;
  world[idx(x,y,z)]=k===0?B.GRASS:B.PLANK;for(let h=1;h<=3;h++)if(y+h<=SURF+1)world[idx(x,y+h,z)]=B.AIR}}
 for(let z=12;z<=13;z++)for(let x=24;x<=26;x++){world[idx(x,2,z)]=B.PLANK;for(let y=3;y<=5;y++)world[idx(x,y,z)]=B.AIR}
 for(const k of [2,5])if(world[idx(27,SURF-k+2,3+k)]===B.STONE)world[idx(27,SURF-k+2,3+k)]=B.LAMP;
 computeLamps()}
function computeLamps(){lampL=new Float32Array(WX*WY*WZ);for(let x=0;x<WX;x++)for(let y=0;y<SURF;y++)for(let z=0;z<WZ;z++)if(world[idx(x,y,z)]===B.LAMP){
  for(let dx=-6;dx<=6;dx++)for(let dy=-4;dy<=4;dy++)for(let dz=-6;dz<=6;dz++){const X=x+dx,Y=y+dy,Z=z+dz;if(!inW(X,Y,Z))continue;const v=Math.max(0,1-Math.hypot(dx,dy*1.3,dz)/7)*.6;const i=idx(X,Y,Z);if(v>lampL[i])lampL[i]=v}}}

// ---------------- 텍스처 (픽셀 그림을 직접 생성) ----------------
function makeAtlas(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const rng=mulberry32(7);
 const tile=(i,f)=>{const ox=(i%16)*16,oy=Math.floor(i/16)*16;for(let py=0;py<16;py++)for(let px=0;px<16;px++){const col=f(px,py);x.fillStyle=col;x.fillRect(ox+px,oy+py,1,1)}};
 const pick=a=>a[Math.floor(rng()*a.length)];
 const stone=()=>pick(['#8d93a0','#7f8594','#979dab','#888e9c','#9aa0ad']);
 const dirt=()=>pick(['#8a5a34','#7d4f2c','#956540','#80542f']);
 tile(0,()=>pick(['#5fd16a','#52c45e','#6bdb73','#4fbd5a','#63d06b']));
 tile(1,(px,py)=>py<3+((px*7)%3===0?1:0)?pick(['#5fd16a','#52c45e','#4fbd5a']):dirt());
 tile(2,dirt);tile(3,stone);tile(4,()=>pick(['#2e2f38','#3a3b46','#25262e','#45464f']));
 const ore=(i,cols)=>{const spots=new Set();for(let k=0;k<5;k++){const cx=2+Math.floor(rng()*12),cy=2+Math.floor(rng()*12);for(const [a,b] of [[0,0],[1,0],[0,1],[1,1],[-1,0]])spots.add((cy+b)*16+cx+a)}tile(i,(px,py)=>spots.has(py*16+px)?pick(cols):stone())};
 ore(5,['#e8894a','#c9672a','#ffad73']);ore(6,['#e9d7bd','#c9b292','#fff0dc']);ore(7,['#ffd23f','#e0a800','#fff09a']);ore(8,['#6ff3ff','#2fd0f0','#d6ffff']);
 const brick=(i,crack)=>tile(i,(px,py)=>{const row=Math.floor(py/4),off=row%2?4:0;const mortar=py%4===3||(px+off)%8===7;let c=mortar?'#5e6270':pick(['#b8bcc8','#aeb2bf','#c3c7d2']);
  if(crack){const cr=crack===1?[[3,2],[4,3],[5,4],[5,5],[6,6],[11,9],[12,10]]:[[2,1],[3,2],[4,3],[5,4],[5,5],[6,6],[7,7],[8,8],[10,8],[11,9],[12,10],[13,11],[3,12],[4,11],[5,12],[9,13]];if(cr.some(([a,b])=>a===px&&b===py))c='#1d1f27'}return c});
 brick(9,0);brick(10,1);brick(11,2);
 tile(17,(px,py)=>{const e=px===0||px===15||py===0||py===15;if(e)return'#2b2d3a';if(py===3||py===12)return'#ff9a3c';if(py>=6&&py<=9&&px>=5&&px<=10){return(px===5||px===10||py===6||py===9)?'#1b1c26':'#ffdf5a'}return pick(['#5b6172','#646a7c','#555b6b'])});
 tile(18,(px,py)=>{const d=Math.hypot(px-7.5,py-7.5);if(px===0||px===15||py===0||py===15)return'#2b2d3a';return d<2?'#1b1c26':d<3.2?'#ff9a3c':d<5.5?pick(['#7a8194','#858c9f']):pick(['#5b6172','#646a7c'])});
 const turSide=(i,acc,win)=>tile(i,(px,py)=>{const e=px===0||px===15||py===0||py===15;if(e)return'#2b2d3a';if(py===3||py===12)return acc;if(py>=6&&py<=9&&px>=5&&px<=10){return(px===5||px===10||py===6||py===9)?'#1b1c26':win}return pick(['#5b6172','#646a7c','#555b6b'])});
 turSide(19,'#6fd8ff','#c8f6ff');
 tile(20,(px,py)=>{const d=Math.hypot(px-7.5,py-7.5);if(px===0||px===15||py===0||py===15)return'#2b2d3a';return d<2?'#e8fbff':d<3.4?'#6fd8ff':pick(['#7a8ca4','#8598b0'])});
 tile(21,(px,py)=>{const e=px===0||px===15||py===0||py===15;if(e)return'#3a2416';const d=Math.hypot(px-7.5,py-7.5);if(d<2.4)return'#111';if(d<3.6)return'#2a2a2a';if(py===2||py===13)return'#ffb347';return pick(['#7a4a2a','#86522e','#6e4226'])});
 tile(22,(px,py)=>{const d=Math.hypot(px-7.5,py-7.5);if(px===0||px===15||py===0||py===15)return'#3a2416';return d<2.6?'#111':d<4?'#3a3a3a':pick(['#7a4a2a','#86522e'])});
 tile(23,(px,py)=>{const n=Math.sin(px*1.3+py*.7)+Math.cos(py*1.1-px*.4);return n>1?'#e0c8ff':n>.2?'#b07cff':n>-.6?'#8a55e0':'#6b3fc0'});
 tile(24,(px,py)=>{const cx=px%5,cy=py%5;if(cx===2&&cy===2)return'#ffffff';if((cx===2&&(cy===1||cy===3))||(cy===2&&(cx===1||cx===3)))return'#d6dbe6';return pick(['#7a2f3a','#86343f','#6e2a34'])});
 tile(12,(px,py)=>pick(py%5===0?['#6b5a4a','#5d4e40']:['#8a7562','#7c6857','#957f6b']));
 tile(13,(px,py)=>py%4===0?'#6b4120':pick(['#b07a45','#a06c3a','#bc8650']));
 tile(14,()=>pick(['#c9b48c','#b9a47c','#d6c29a','#a8946e']));
 tile(15,(px,py)=>{const d=Math.hypot(px-7.5,py-7.5);return d<3?'#fff6c8':d<5?'#ffd23f':d<6.5?'#e0a03a':'#6b4120'});
 tile(16,()=>pick(['#4aa856','#3f9a4c','#55b260','#3a8f47']));
 return c}
// 캐릭터·슬라임 그림 (2D 픽셀 그림을 3D 세계에 세워서 보여 줌)
function makeSprites(){const c=document.createElement('canvas');c.width=512;c.height=128;const keep=ctx;ctx=c.getContext('2d');
 try{const cell=(i,f)=>{ctx.save();ctx.translate((i%8)*64,Math.floor(i/8)*64);f();ctx.restore()};
  cell(0,()=>drawMochi(32,60,{body:'#fff4e2',look:{hat:'sprout'},dx:0,dy:.6,t:0,scale:1.6}));
  cell(1,()=>{drawMochi(32,60,{body:'#fff4e2',look:{hat:'sprout'},dx:0,dy:0,t:0,scale:1.6});ctx.fillStyle='#fff4e2';ell(32,34,19,15);ctx.fill();ctx.fillStyle='rgba(0,0,0,.06)';ell(32,40,16,8);ctx.fill();
   ctx.fillStyle='#3ccf4a';ctx.save();ctx.translate(32,14);ctx.rotate(-.5);ell(-6,-2,8,4);ctx.fill();ctx.restore();ctx.save();ctx.translate(32,14);ctx.rotate(.5);ell(6,-2,8,4);ctx.fill();ctx.restore()});
  const slime=(i,col,eyes)=>cell(i,()=>{ctx.fillStyle='rgba(0,0,0,.25)';ell(32,60,24,4);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(8,58);ctx.quadraticCurveTo(6,18,32,16);ctx.quadraticCurveTo(58,18,56,58);ctx.closePath();ctx.fill();
   ctx.strokeStyle=shade(col,-70);ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.55)';ell(20,30,6,4);ctx.fill();ctx.fillStyle='#14281a';ell(24,40,3.2,4.4);ctx.fill();ell(40,40,3.2,4.4);ctx.fill();
   if(eyes){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(16,20);ctx.lineTo(20,6);ctx.lineTo(26,16);ctx.lineTo(32,4);ctx.lineTo(38,16);ctx.lineTo(44,6);ctx.lineTo(48,20);ctx.closePath();ctx.fill();ctx.strokeStyle='#a87a00';ctx.lineWidth=1.5;ctx.stroke()}});
  slime(2,'#3fe35a');slime(3,'#3d8bff');slime(4,'#ff5a4a');slime(5,'#a46bff',true);
  cell(6,()=>drawMochi(32,60,{body:'#ffd9e8',look:{hat:'beret',c1:'#ff3d8b'},dx:0,dy:.6,t:0,scale:1.6}));
  cell(7,()=>{const g=ctx.createLinearGradient(16,0,48,0);g.addColorStop(0,'#c8fbff');g.addColorStop(.5,'#5fe0ff');g.addColorStop(1,'#2a8fe0');ctx.fillStyle='rgba(95,224,255,.25)';ell(32,34,26,30);ctx.fill();
   ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(32,2);ctx.lineTo(50,26);ctx.lineTo(32,62);ctx.lineTo(14,26);ctx.closePath();ctx.fill();ctx.strokeStyle='#1b4f8a';ctx.lineWidth=2;ctx.stroke();
   ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.moveTo(32,6);ctx.lineTo(24,26);ctx.lineTo(32,24);ctx.closePath();ctx.fill()});
 }finally{ctx=keep}return c}

// ---------------- WebGL ----------------
function sh(src,type){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
function prog(vs,fs){const p=gl.createProgram();gl.attachShader(p,sh(vs,gl.VERTEX_SHADER));gl.attachShader(p,sh(fs,gl.FRAGMENT_SHADER));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p}
function texFrom(canvas){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
const FOG='uniform vec3 fc;uniform float fn,ff;varying float vd;vec3 fog(vec3 c){return mix(c,fc,clamp((vd-fn)/(ff-fn),0.,1.));}';
function initGL(){gl=cv3.getContext('webgl',{antialias:false,alpha:false});if(!gl)throw new Error('webgl');
 progW=prog('attribute vec3 p;attribute vec2 uv;attribute float l;uniform mat4 m;uniform vec3 cam;varying vec2 vu;varying float vl,vd;void main(){gl_Position=m*vec4(p,1.);vu=uv;vl=l;vd=distance(p,cam);}',
  'precision mediump float;uniform sampler2D t;varying vec2 vu;varying float vl;'+FOG+'void main(){vec4 c=texture2D(t,vu);gl_FragColor=vec4(fog(c.rgb*vl),1.);}');
 progS=prog('attribute vec3 c;attribute vec2 o;attribute vec2 uv;attribute vec4 tn;uniform mat4 m;uniform vec3 R,cam;varying vec2 vu;varying vec4 vt;varying float vd;void main(){vec3 p=c+R*o.x+vec3(0.,o.y,0.);gl_Position=m*vec4(p,1.);vu=uv;vt=tn;vd=distance(p,cam);}',
  'precision mediump float;uniform sampler2D t;varying vec2 vu;varying vec4 vt;'+FOG+'void main(){vec4 c=texture2D(t,vu);if(c.a<.5)discard;gl_FragColor=vec4(fog(mix(c.rgb,vt.rgb,vt.a)),1.);}');
 progL=prog('attribute vec3 p;uniform mat4 m;void main(){gl_Position=m*vec4(p,1.);}','precision mediump float;uniform vec4 col;void main(){gl_FragColor=col;}');
 atlasCv=makeAtlas();atlasTex=texFrom(atlasCv);spriteTex=texFrom(makeSprites());
 makeChunks();
 S.sbuf=gl.createBuffer();S.lbuf=gl.createBuffer();gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE)}
const FACES=[[[1,0,0],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],.8],[[-1,0,0],[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],.8],[[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],1],
 [[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],.5],[[0,0,1],[[1,0,1],[1,1,1],[0,1,1],[0,0,1]],.68],[[0,0,-1],[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],.68]];
function texOf(b,f,x,y,z){const d=BD[b];if(b===B.WALL){const hp=wallHp.get(idx(x,y,z)),mx=wallMax();const r=hp==null?1:hp/mx;return r>.66?9:r>.33?10:11}return f===2?d.t:f===3?d.b:d.s}
function makeChunks(){for(const c of chunks)gl.deleteBuffer(c.buf);chunks=[];for(let cx=0;cx<WX/CS;cx++)for(let cz=0;cz<WZ/CS;cz++)chunks.push({cx,cz,buf:gl.createBuffer(),n:0,dirty:true})}
function buildChunk(c){const v=[];const x0=c.cx*CS,z0=c.cz*CS;
 for(let x=x0;x<x0+CS;x++)for(let z=z0;z<z0+CS;z++)for(let y=0;y<WY;y++){const b=world[idx(x,y,z)];if(!b)continue;
  const pad=isPad(b);for(let f=0;f<6;f++){if(pad&&f!==2)continue;const [n,q,sh0]=FACES[f];const nx=x+n[0],ny=y+n[1],nz=z+n[2];if(!pad&&(!inW(nx,ny,nz)||solidB(world[idx(nx,ny,nz)])))continue;
   const t=texOf(b,f,x,y,z),u0=(t%16)/16+.0008,v0=Math.floor(t/16)/16+.0008,us=1/16-.0016;
   const base=ny>=SURF+1||b===B.LAMP?1:.58,lamp=lampL[idx(nx,ny,nz)]||0,l=Math.min(1.15,sh0*Math.max(base,base+lamp))*(b===B.LAMP?1.25:1);
   const uv=[[u0,v0+us],[u0,v0],[u0+us,v0],[u0+us,v0+us]];const P4=q.map(o=>[x+o[0],y+(pad?o[1]*.07:o[1]),z+o[2]]);
   for(const k of [0,1,2,0,2,3]){const p=P4[k];v.push(p[0],p[1],p[2],uv[k][0],uv[k][1],l)}}}
 gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);c.n=v.length/6;c.dirty=false}
// 행렬
function persp(f,a,n,fa){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]}
function lookAt(e,c,u){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];let l=Math.hypot(...z);z=z.map(v=>v/l);let x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(...x);x=x.map(v=>v/l);
 const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1]}
function mul(a,b){const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r}
function project(m,p){const x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(w<=.05)return null;return[(x/w*.5+.5)*VW3,(1-(y/w*.5+.5))*VH3,w]}

// ---------------- 광선 (조준한 블록 찾기) ----------------
function ray(o,d,max){let x=Math.floor(o[0]),y=Math.floor(o[1]),z=Math.floor(o[2]);const sx=Math.sign(d[0]),sy=Math.sign(d[1]),sz=Math.sign(d[2]);
 const tdx=Math.abs(1/d[0]),tdy=Math.abs(1/d[1]),tdz=Math.abs(1/d[2]);let tx=(sx>0?x+1-o[0]:o[0]-x)*tdx,ty=(sy>0?y+1-o[1]:o[1]-y)*tdy,tz=(sz>0?z+1-o[2]:o[2]-z)*tdz;let n=[0,0,0],t=0;
 for(let i=0;i<200&&t<=max;i++){if(inW(x,y,z)&&world[idx(x,y,z)]&&t>0)return{x,y,z,n,t};
  if(tx<ty&&tx<tz){x+=sx;t=tx;tx+=tdx;n=[-sx,0,0]}else if(ty<tz){y+=sy;t=ty;ty+=tdy;n=[0,-sy,0]}else{z+=sz;t=tz;tz+=tdz;n=[0,0,-sz]}}return null}

// ---------------- 충돌 ----------------
const solid=(x,y,z)=>solidB(getB(Math.floor(x),Math.floor(y),Math.floor(z)));
function boxHit(x,y,z,hw,h){for(let X=Math.floor(x-hw);X<=Math.floor(x+hw-1e-4);X++)for(let Y=Math.floor(y);Y<=Math.floor(y+h-1e-4);Y++)for(let Z=Math.floor(z-hw);Z<=Math.floor(z+hw-1e-4);Z++)if(solidB(getB(X,Y,Z)))return{X,Y,Z};return null}
function moveBody(e,dx,dy,dz,hw,h){let hitH=false;e.x+=dx;if(boxHit(e.x,e.y,e.z,hw,h)){e.x-=dx;hitH=true}e.z+=dz;if(boxHit(e.x,e.y,e.z,hw,h)){e.z-=dz;hitH=true}
 if(dy!==0){e.ground=false;e.y+=dy;if(boxHit(e.x,e.y,e.z,hw,h)){if(dy<0){e.y=Math.floor(e.y)+1;e.ground=true}else e.y-=dy;e.vy=0}}return hitH}

// ---------------- 게임 상태 ----------------
const wallMax=()=>40+25*S.up.wall,TURRET_HP=90,hpMax=i=>isTur(world[i])?TURRET_HP:wallMax();
const turDmg=()=>6+3*S.up.turret,turRange=()=>7+.5*S.up.turret,turRate=()=>Math.max(.45,.9-.06*S.up.turret);
const pickSpeed=()=>1+.3*S.up.pick,swordDmg=()=>8+5*S.up.sword,regenRate=()=>.5*S.up.regen;
function newState(){return{wave:0,phase:'prep',prep:120,sel:0,caveT:300,caveN:0,list:[],spawnT:0,slimes:[],core:{hp:100,max:100},inv:{stone:20,copper:0,iron:0,gold:0,crystal:0,turret:1,iceT:0,cannonT:0,slowPad:2,spikePad:0},up:{wall:0,regen:0,pick:0,sword:0,turretBuy:0,iceBuy:0,cannonBuy:0,slowBuy:0,spikeBuy:0,turret:0,repair:0},shots:[],turrets:[],lanes:[],
 kills:0,fl:[],parts:[],alarm:0,banner:null,sbuf:null,lbuf:null,nid:1}}
function waveList(n){const L=[],cnt=Math.round((4+n*2.2)*(1+.45*(PARTY-1)));for(let i=0;i<cnt;i++){const r=Math.random();L.push(n>=7&&r<.18?'red':n>=4&&r<.42?'blue':'green')}if(n%5===0&&n%10)L.push('red','red','red');if(n%10===0)L.push('king');return L}
function waveReward(w){const r={stone:6+2*w,copper:2+w};if(w>=3)r.iron=1+Math.floor(w*.6);if(w>=6)r.gold=Math.floor((w-3)/3);if(w>=9)r.crystal=Math.floor((w-6)/4);if(w%5===0){r.turret=1}if(w%10===0){r.cannonT=1;r.crystal=(r.crystal||0)+2}if(w%4===0)r.slowPad=2;return r}
function giveReward(w){const r=waveReward(w);for(const [k,v] of Object.entries(r))if(v>0)addInv(k,v);banner(`웨이브 ${w} 막아냄!`,'보상: '+Object.entries(r).filter(([k,v])=>v>0).map(([k,v])=>`${ITEM[k].n} ${v}`).join(' · '))}
function startWave(){S.wave++;S.phase='wave';S.list=waveList(S.wave);S.spawnT=.5;banner(`웨이브 ${S.wave} / ${MAX_WAVE}`,S.wave%10===0?'킹 슬라임이 나타나요!':'슬라임이 몰려와요!')}
function banner(a,b){S.banner={a,b,t:2.6}}
function floatT(x,y,z,text,col){S.fl.push({x,y,z,text,col,t:0})}
function addInv(k,n){S.inv[k]+=n}
function costOk(c){return Object.entries(c).every(([k,v])=>S.inv[k]>=v)}
function costTxt(c){return Object.entries(c).filter(([k,v])=>v).map(([k,v])=>`${ITEM[k].n} ${v}`).join(' · ')||'무료'}

// ---------------- 진행 ----------------
function step(dt){
 if(MP.on&&!MP.host){clientStep(dt);return}
 S.caveT-=dt;if(S.caveT<=30&&!S.caveWarn){S.caveWarn=true;toast('30초 뒤에 동굴이 새로 만들어져요! 동굴 안에 있으면 입구로 옮겨져요')}if(S.caveT<=0){S.caveWarn=false;resetCave()}
 // 준비 시간 / 웨이브
 if(S.phase==='prep'){S.prep-=dt;if(S.prep<=0)startWave()}
 else if(S.phase==='wave'){if(S.list.length){S.spawnT-=dt;if(S.spawnT<=0){S.spawnT=Math.max(.45,1.3-S.wave*.04);spawn(S.list.shift())}}
  else if(!S.slimes.length){if(S.wave>=MAX_WAVE){S.phase='win';endScreen(true);return}S.phase='prep';S.prep=120;giveReward(S.wave)}}
 // 성벽 자동 회복
 const rg=regenRate();if(rg>0){S.rgT=(S.rgT||0)+dt;if(S.rgT>=.5){const mx=wallMax();for(const [i,h] of wallHp){if(world[i]!==B.WALL)continue;if(h<mx){const nh=Math.min(mx,h+rg*S.rgT);const before=crackLv(h),after=crackLv(nh);wallHp.set(i,nh);if(before!==after){const x=i%WX,z=Math.floor(i/WX)%WZ;markDirty(x,z)}}}S.rgT=0}}
 // 슬라임
 S.alarm=Math.max(0,S.alarm-dt);
 for(const s of S.slimes){const d=SL[s.k];s.t+=dt;s.flash=Math.max(0,s.flash-dt);
  let tx,tz;if(s.z>GATE_Z+.5){tx=s.lane+Math.sin(s.seed+s.t*1.5)*.12;tz=s.z-3}else{tx=CORE[0];tz=CORE[2]}
  let ddx=tx-s.x,ddz=tz-s.z;const L=Math.hypot(ddx,ddz)||1;ddx/=L;ddz/=L;const cell=getB(Math.floor(s.x),Math.floor(s.y+.05),Math.floor(s.z));s.slowT=Math.max(0,(s.slowT||0)-dt);let mul=(s.sp||1)*(s.slowT>0?.5:1);if(cell===B.SLOWPAD)mul*=.35;if(cell===B.SPIKEPAD){s.hp-=(9+3*S.up.turret)*dt;if(Math.random()<dt*6)S.parts.push({x:s.x,y:s.y+.1,z:s.z,vx:0,vy:1.5,vz:0,t:0,life:.3,col:'#ff5a6a'})}const sp=d.spd*dt*mul;
  // 앞에 성벽이 있으면 부수기
  const fx=s.x+ddx*(d.r+.25),fz=s.z+ddz*(d.r+.25);let wallHit=null;
  for(let yy=Math.floor(s.y);yy<=Math.floor(s.y+Math.min(1.5,d.sz*.8));yy++){const X=Math.floor(fx),Z=Math.floor(fz);const gb=getB(X,yy,Z);if(gb===B.WALL||isTur(gb)){wallHit=[X,yy,Z];break}}
  if(wallHit){s.attack=true;damageWall(wallHit,d.dps*(s.dm||1)*dt);S.alarm=1.5}else{s.attack=false;if(moveBody(s,ddx*sp,0,ddz*sp,d.r,Math.min(1.6,d.sz*.8))){if(s.ground)s.vy=6.5;moveBody(s,-ddz*sp*(s.seed>4.5?1:-1),0,ddx*sp*(s.seed>4.5?1:-1),d.r,Math.min(1.6,d.sz*.8))}}
  s.vy-=20*dt;moveBody(s,0,s.vy*dt,0,d.r,Math.min(1.6,d.sz*.8));
  if(Math.hypot(s.x-CORE[0],s.z-CORE[2])<d.r+.9){S.core.hp=Math.max(0,S.core.hp-Math.round(d.core*(s.dm||1)));s.hp=0;s.boom=true;floatT(CORE[0],CORE[1]+2,CORE[2],'-'+d.core,'#ff6b7d');S.alarm=2}}
 for(const s of S.slimes)if(s.hp<=0){burst(s.x,s.y+.4,s.z,s.boom?'#ff6b7d':SL[s.k].spr===5?'#a46bff':'#7dff8a',s.k==='king'?30:12);if(!s.boom){S.kills++;if(Math.random()<.35)addInv('stone',1);if(s.k==='red'&&Math.random()<.5)addInv('copper',1);if(s.k==='king'){addInv('gold',4);addInv('crystal',2);banner('킹 슬라임 처치!','보상: 금 4 · 수정 2')}}}
 S.slimes=S.slimes.filter(s=>s.hp>0);
 if(S.core.hp<=0&&S.phase!=='lose'){S.phase='lose';endScreen(false)}
 // 터렛
 if(S.phase==='wave'||S.slimes.length)turretStep(dt);
 for(const q of S.shots)q.t+=dt;S.shots=S.shots.filter(q=>q.t<.12);
 // 글자·파편
 for(const f of S.fl)f.t+=dt;S.fl=S.fl.filter(f=>f.t<1.1);
 for(const p of S.parts){p.t+=dt;p.vy-=14*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}S.parts=S.parts.filter(p=>p.t<p.life);
 if(S.banner){S.banner.t-=dt;if(S.banner.t<=0)S.banner=null}}
const CAVE_RESET=300;
function resetCave(){const old=world,keep=SURF*WZ*WX;S.caveN++;gen(2025+S.caveN*7919);
 for(let i=keep;i<old.length;i++)world[i]=old[i];
 for(const i of [...wallHp.keys()])if(i<keep)wallHp.delete(i);S.turrets=S.turrets.filter(t=>t.y>=SURF);computeLamps();chunks.forEach(c=>c.dirty=true);
 if(P3.y<SURF-.5){Object.assign(P3,{x:25.5,y:3,z:12.5,vy:0});if(boxHit(P3.x,P3.y,P3.z,HW,PH)){P3.x=25.5;P3.y=SURF+1;P3.z=2.5}}
 banner('동굴이 새로 만들어졌어요!','광물이 다시 가득 찼어요. 5분 뒤에 또 바뀌어요');S.caveT=CAVE_RESET}
function losClear(a,b){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz),n=Math.ceil(L/.25);for(let i=1;i<n;i++){const t=i/n,g=getB(Math.floor(a[0]+dx*t),Math.floor(a[1]+dy*t),Math.floor(a[2]+dz*t));if(solidB(g)&&g!==B.WALL&&!isTur(g))return false}return true}
function turretStep(dt){const rg=turRange(),rate=turRate(),dm=turDmg();
 for(const t of S.turrets){t.cd-=dt;if(t.cd>0)continue;const o=[t.x+.5,t.y+1.05,t.z+.5];let best=null,bd=rg;
  for(const s of S.slimes){if(s.hp<=0)continue;const c=[s.x,s.y+SL[s.k].sz*.45,s.z],d=Math.hypot(c[0]-o[0],c[1]-o[1],c[2]-o[2]);if(d<bd&&losClear(o,c)){bd=d;best=[s,c]}}
  if(!best){t.cd=.15;continue}const [s,c]=best;
  if(t.b===B.ICET){t.cd=rate*.8;s.hp-=dm*.45;s.slowT=2;s.flash=.1;S.shots.push({a:o,b:c,t:0,c:1});S.parts.push({x:c[0],y:c[1],z:c[2],vx:0,vy:1,vz:0,t:0,life:.3,col:'#8fe8ff'})}
  else if(t.b===B.CANNON){t.cd=rate*2.6;const dmg=dm*2.4;for(const q of S.slimes)if(Math.hypot(q.x-c[0],q.z-c[2])<1.8){q.hp-=dmg;q.flash=.12}S.shots.push({a:o,b:c,t:0,c:2});burst(c[0],c[1],c[2],'#ff9a3c',10)}
  else{t.cd=rate;s.hp-=dm;s.flash=.1;S.shots.push({a:o,b:c,t:0,c:0});S.parts.push({x:c[0],y:c[1],z:c[2],vx:0,vy:1,vz:0,t:0,life:.25,col:'#ffdf5a'})}}}
const SHOT_COL=[[1,.87,.35,1],[.55,.92,1,1],[1,.5,.2,1]];
const crackLv=h=>{const r=h/wallMax();return r>.66?0:r>.33?1:2};
function damageWall([x,y,z],dmg){const i=idx(x,y,z);const tur=isTur(world[i]);const h=(wallHp.has(i)?wallHp.get(i):hpMax(i));const nh=h-dmg;if(nh<=0){edit(x,y,z,B.AIR);burst(x+.5,y+.5,z+.5,tur?'#ff9a3c':'#b8bcc8',10);if(tur)toast('터렛이 부서졌어요!');return}
 if(!tur&&crackLv(h)!==crackLv(nh))markDirty(x,z);wallHp.set(i,nh)}
function spawn(k){const d=SL[k],w=S.wave-1,sc=(1+.14*w+.008*w*w)*(1+.4*(PARTY-1));if(!S.lanes.length){S.lanes=[14.5,15.5,16.5,17.5,18.5].sort(()=>Math.random()-.5)}let lane=S.lanes.pop();lane=clamp(lane,14+d.r+.05,19-d.r-.05);S.slimes.push({id:S.nid++,k,lane,x:lane,y:SURF+1,z:SPAWN_Z,vy:0,hp:d.hp*sc,max:d.hp*sc,dm:(1+.1*w)*(1+.15*(PARTY-1)),sp:1+.015*w,t:Math.random()*5,seed:Math.random()*9,flash:0,ground:false})}
function burst(x,y,z,col,n){for(let i=0;i<n;i++)S.parts.push({x,y,z,vx:(Math.random()-.5)*4,vy:2+Math.random()*3,vz:(Math.random()-.5)*4,t:0,life:.6+Math.random()*.4,col})}

// ---------------- 플레이어 ----------------
const HW=.3,PH=.9;
let input={mine:false,place:false,tap:false,jump:false,aim:null,look:{dx:0,dy:0}};
function aimDir(cam){if(!input.aim)return cam.f;const f=cam.f,a=VW3/VH3,t=Math.tan(1.15/2),nx=(input.aim.x/VW3)*2-1,ny=1-(input.aim.y/VH3)*2;
 let r=[-f[2],0,f[0]];const rl=Math.hypot(r[0],r[2])||1;r=[r[0]/rl,0,r[2]/rl];
 const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];const d=[f[0]+r[0]*nx*t*a+u[0]*ny*t,f[1]+r[1]*nx*t*a+u[1]*ny*t,f[2]+r[2]*nx*t*a+u[2]*ny*t];const l=Math.hypot(...d);return d.map(v=>v/l)}
const selSlot=()=>SLOTS[S.sel||0];
let camDist=4.2;
function camVec(){const cy=Math.cos(P3.yaw),sy=Math.sin(P3.yaw),cp=Math.cos(P3.pitch),sp=Math.sin(P3.pitch);return[cp*sy,sp,cp*cy]}
let fpView=false;function toggleView(){fpView=!fpView;$('c3View').textContent=fpView?'3인칭':'1인칭';toast(fpView?'1인칭 시점':'3인칭 시점')}
function camera(){const f=camVec(),tgt=[P3.x,P3.y+.8,P3.z];if(fpView){camDist=0;return{eye:[P3.x,P3.y+.78,P3.z],f,tgt}}let dist=4.2;for(let d=.3;d<=4.2;d+=.1){if(solid(tgt[0]-f[0]*d,tgt[1]-f[1]*d,tgt[2]-f[2]*d)){dist=Math.max(.35,d-.25);break}}
 camDist=dist;return{eye:[tgt[0]-f[0]*dist,tgt[1]-f[1]*dist,tgt[2]-f[2]*dist],f,tgt}}
function target(cam,dir){dir=dir||cam.f;const r=ray(cam.eye,dir,9);let hitS=null,best=9;
 for(const s of S.slimes){const d=SL[s.k],c=[s.x,s.y+d.sz*.4,s.z],oc=[c[0]-cam.eye[0],c[1]-cam.eye[1],c[2]-cam.eye[2]];const tca=oc[0]*dir[0]+oc[1]*dir[1]+oc[2]*dir[2];if(tca<0)continue;
  const d2=oc[0]**2+oc[1]**2+oc[2]**2-tca*tca,rr=(d.sz*.5)**2;if(d2>rr)continue;const t=tca-Math.sqrt(rr-d2);if(t<best&&(!r||t<r.t)){best=t;hitS=s}}
 const head=[P3.x,P3.y+.7,P3.z];
 if(hitS&&Math.hypot(hitS.x-P3.x,hitS.z-P3.z)<3.6)return{slime:hitS};
 if(r){const dd=Math.hypot(r.x+.5-head[0],r.y+.5-head[1],r.z+.5-head[2]);if(dd<5.2)return{block:r}}return null}
function playerStep(dt,cam){if(G.paused)return;
 const f=[Math.sin(P3.yaw),0,Math.cos(P3.yaw)],R=[-Math.cos(P3.yaw),0,Math.sin(P3.yaw)];
 let mx=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,mz=(keys['w']||keys['arrowup']?1:0)-(keys['s']||keys['arrowdown']?1:0)-joy.y;
 const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}const sp=4.3;
 const wx=(R[0]*mx+f[0]*mz)*sp,wz=(R[2]*mx+f[2]*mz)*sp;if(ml>.1){P3.face=Math.atan2(wx,wz);P3.walkT+=dt}else P3.walkT=0;
 if(input.jump){input.jumpT=.25;input.jump=false}input.jumpT=(input.jumpT||0)-dt;if((keys[' ']||input.jumpT>0)&&P3.ground){P3.vy=7.6;P3.ground=false;input.jumpT=0}
 const blockedH=moveBody(P3,wx*dt,0,wz*dt,HW,PH);
 if(blockedH&&P3.ground&&P3.vy<=0&&ml>.1&&!boxHit(P3.x+wx*.12,P3.y+1.05,P3.z+wz*.12,HW,PH)){P3.vy=7.6;P3.ground=false} // 자동 점프
 P3.vy=Math.max(-20,P3.vy-22*dt);moveBody(P3,0,P3.vy*dt,0,HW,PH);
 if(P3.y<-5){P3.x=16.5;P3.y=SURF+1;P3.z=9.5}
 P3.atkCd-=dt;P3.swing=Math.max(0,P3.swing-dt);
 const tg=target(cam,aimDir(cam));S.tg=tg;const sl=selSlot();
 if(input.tap){input.tap=false;if(tg&&tg.slime)hitSlime(tg.slime);else if(sl.block)placeWall(tg);else if(sl.k!=='hand')toast(`${ITEM[sl.k].n}은(는) 상점에서 쓰는 재료예요`)}
 if((input.mine&&!sl.block)||keys['f']){if(tg&&tg.slime){hitSlime(tg.slime);P3.mineT=0}
  else if(tg&&tg.block){const b=tg.block,bt=getB(b.x,b.y,b.z),d=BD[bt];const key=b.x+','+b.y+','+b.z;
   if(!d||!d.hard){if(!S.noBreakT||S.noBreakT<=0){toast('이 블록은 캘 수 없어요');S.noBreakT=1.5}}
   else{if(P3.mineKey!==key){P3.mineKey=key;P3.mineT=0}P3.mineT+=dt*pickSpeed();P3.swing=.2;
    if(P3.mineT>=d.hard){edit(b.x,b.y,b.z,B.AIR);burst(b.x+.5,b.y+.5,b.z+.5,bt===B.WALL?'#b8bcc8':bt>=B.COPPER&&bt<=B.CRYSTAL?ITEM[d.drop].c:'#9a8a7a',8);P3.mineT=0;P3.mineKey=null;
     if(d.drop){const n=bt===B.COPPER?1+(Math.random()<.4?1:0):1;addInv(d.drop,n);floatT(b.x+.5,b.y+1,b.z+.5,`+${n} ${ITEM[d.drop].n}`,ITEM[d.drop].c)}}}}}
 else{P3.mineT=0;P3.mineKey=null}
 S.noBreakT=(S.noBreakT||0)-dt;
 if(input.place){input.place=false;placeWall(tg)}}
function hitSlime(s){if(P3.atkCd>0)return;P3.atkCd=.35;P3.swing=.2;if(MP.on&&!MP.host){MP.hits.push([++MP.hseq,s.id,swordDmg()]);if(MP.hits.length>12)MP.hits.shift()}else s.hp-=swordDmg();s.flash=.15;s.z+=.25;floatT(s.x,s.y+SL[s.k].sz,s.z,''+swordDmg(),'#ffffff')}
function placeWall(tg){if(!tg||!tg.block){toast('블록을 놓을 곳을 눌러 주세요');return}const b=tg.block,x=b.x+b.n[0],y=b.y+b.n[1],z=b.z+b.n[2];
 if(!inW(x,y,z)||getB(x,y,z)!==B.AIR||y<1)return;const sl=selSlot(),cost=sl.k==='stone'?WALL_COST:1;if(isPad(getB(b.x,b.y,b.z))){toast('장판 위에는 놓을 수 없어요');return}if(sl.pad&&(b.n[1]!==1||!solidB(getB(b.x,b.y,b.z)))){toast('장판은 바닥 위에만 깔 수 있어요');return}if(S.inv[sl.k]<cost){toast(sl.k==='stone'?'돌 블록이 없어요. 빈손으로 돌을 꾹 눌러 캐 오세요!':`${ITEM[sl.k].n}이(가) 없어요. 상점 모찌에게서 사 오세요!`);return}
 if(!sl.pad){const ov=(cx,cy,cz,hw,h)=>x+1>cx-hw&&x<cx+hw&&z+1>cz-hw&&z<cz+hw&&y+1>cy&&y<cy+h;
 if(ov(P3.x,P3.y,P3.z,HW,PH))return;if(S.slimes.some(s=>ov(s.x,s.y,s.z,SL[s.k].r,1)))return}
 if(Math.hypot(x+.5-CORE[0],z+.5-CORE[2])<1.6){toast('수정 바로 옆에는 세울 수 없어요');return}
 S.inv[sl.k]-=cost;edit(x,y,z,sl.put);if(!sl.pad)wallHp.set(idx(x,y,z),hpMax(idx(x,y,z)));burst(x+.5,y+(sl.pad?.1:.5),z+.5,ITEM[sl.k]?ITEM[sl.k].c:'#d7dbe5',6)}

// ---------------- 그리기 ----------------
let VW3=0,VH3=0,dpr3=1;
function resize3(){VW3=innerWidth;VH3=innerHeight;if(G.rot){VW3=innerHeight;VH3=innerWidth}dpr3=G.dpr(1.5);
 cv3.width=Math.round(VW3*dpr3);cv3.height=Math.round(VH3*dpr3);cv3.style.width=VW3+'px';cv3.style.height=VH3+'px';ov3.width=Math.round(VW3*dpr3);ov3.height=Math.round(VH3*dpr3);ov3.style.width=VW3+'px';ov3.style.height=VH3+'px'}
function draw(cam){const under=P3.y<SURF-.5;const fc=under?[.09,.07,.06]:[.56,.8,.96];gl.viewport(0,0,cv3.width,cv3.height);gl.clearColor(fc[0],fc[1],fc[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const proj=persp(1.15,VW3/VH3,.08,90),view=lookAt(cam.eye,[cam.eye[0]+cam.f[0],cam.eye[1]+cam.f[1],cam.eye[2]+cam.f[2]],[0,1,0]),m=mul(proj,view);S.mvp=m;
 const fn=under?4:22,ff=under?16:62;
 gl.useProgram(progW);gl.uniformMatrix4fv(gl.getUniformLocation(progW,'m'),false,m);gl.uniform3fv(gl.getUniformLocation(progW,'cam'),cam.eye);gl.uniform3fv(gl.getUniformLocation(progW,'fc'),fc);
 gl.uniform1f(gl.getUniformLocation(progW,'fn'),fn);gl.uniform1f(gl.getUniformLocation(progW,'ff'),ff);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,atlasTex);gl.uniform1i(gl.getUniformLocation(progW,'t'),0);
 const ap=gl.getAttribLocation(progW,'p'),au=gl.getAttribLocation(progW,'uv'),al=gl.getAttribLocation(progW,'l');gl.enableVertexAttribArray(ap);gl.enableVertexAttribArray(au);gl.enableVertexAttribArray(al);
 for(const c of chunks){if(c.dirty)buildChunk(c);if(!c.n)continue;gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);gl.vertexAttribPointer(ap,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(au,2,gl.FLOAT,false,24,12);gl.vertexAttribPointer(al,1,gl.FLOAT,false,24,20);gl.drawArrays(gl.TRIANGLES,0,c.n)}
 gl.disableVertexAttribArray(ap);gl.disableVertexAttribArray(au);gl.disableVertexAttribArray(al);
 // 조준한 블록 테두리
 if(S.tg&&S.tg.block){const b=S.tg.block,e=.003,X=b.x-e,Y=b.y-e,Z=b.z-e,W=1+2*e;const pts=[[0,0,0],[1,0,0],[1,0,0],[1,0,1],[1,0,1],[0,0,1],[0,0,1],[0,0,0],[0,1,0],[1,1,0],[1,1,0],[1,1,1],[1,1,1],[0,1,1],[0,1,1],[0,1,0],[0,0,0],[0,1,0],[1,0,0],[1,1,0],[1,0,1],[1,1,1],[0,0,1],[0,1,1]];
  gl.useProgram(progL);gl.uniformMatrix4fv(gl.getUniformLocation(progL,'m'),false,m);gl.uniform4fv(gl.getUniformLocation(progL,'col'),[0,0,0,1]);const lp=gl.getAttribLocation(progL,'p');gl.bindBuffer(gl.ARRAY_BUFFER,S.lbuf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pts.flatMap(p=>[X+p[0]*W,Y+p[1]*W,Z+p[2]*W])),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,3,gl.FLOAT,false,0,0);gl.drawArrays(gl.LINES,0,pts.length);gl.disableVertexAttribArray(lp)}
 if(S.shots.length){gl.useProgram(progL);gl.uniformMatrix4fv(gl.getUniformLocation(progL,'m'),false,m);const lp=gl.getAttribLocation(progL,'p');gl.bindBuffer(gl.ARRAY_BUFFER,S.lbuf);
  for(let ci=0;ci<3;ci++){const pts=[];for(const q of S.shots){if((q.c||0)!==ci)continue;const th=ci===2?[[0,0,0],[.05,.05,0],[0,.05,.05],[.05,0,.05],[-.04,.03,0]]:[[0,0,0],[.03,.03,0],[0,.03,.03]];for(const o of th)pts.push(q.a[0]+o[0],q.a[1]+o[1],q.a[2]+o[2],q.b[0]+o[0],q.b[1]+o[1],q.b[2]+o[2])}if(!pts.length)continue;
  gl.uniform4fv(gl.getUniformLocation(progL,'col'),SHOT_COL[ci]);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pts),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,3,gl.FLOAT,false,0,0);gl.drawArrays(gl.LINES,0,pts.length/3);gl.disableVertexAttribArray(lp)}}
 // 세워 보이는 그림 (모찌·슬라임·상인·수정)
 const R=[-Math.cos(P3.yaw),0,Math.sin(P3.yaw)],sp=[];
 const add=(x,y,z,w,h,cell,tint)=>{const u0=(cell%8)/8,v0=Math.floor(cell/8)/2,us=1/8,vs=1/2;const t=tint||[0,0,0,0];
  const cs=[[-w/2,0,u0,v0+vs],[w/2,0,u0+us,v0+vs],[w/2,h,u0+us,v0],[-w/2,0,u0,v0+vs],[w/2,h,u0+us,v0],[-w/2,h,u0,v0]];for(const c of cs)sp.push(x,y,z,c[0],c[1],c[2],c[3],...t)};
 const back=Math.cos(P3.face-P3.yaw)>.2,bob=P3.walkT?Math.abs(Math.sin(P3.walkT*10))*.06:0;
 const mo=[];if(camDist>1.3)mo.push({x:P3.x,y:P3.y+bob,z:P3.z,yaw:P3.face,skin:P.skin||'',acc:P.acc||'',body:P.body||'#fff4e2',sq:P3.walkT?1+Math.sin(P3.walkT*10)*.05:1});
 for(const r of MP.peers.values()){if(r.x==null)continue;mo.push({x:r.x,y:r.y+(r.wk?Math.abs(Math.sin(performance.now()/100))*.06:0),z:r.z,yaw:r.yaw,body:'#fff4e2',tint:r.tint})}mo.push({x:MERCHANT[0],y:MERCHANT[1],z:MERCHANT[2],yaw:0,body:'#ffd9e8',hat:'beret',c1:'#ff3d8b'});
 G.Vox.drawMochis(gl,m,cam.eye,[fc,fn,ff],mo);
 const ch=S.core.hp/S.core.max;add(CORE[0],CORE[1]+.1+Math.sin(performance.now()/500)*.08,CORE[2],1.5,1.9,7,ch<.35&&Math.floor(performance.now()/200)%2?[1,.3,.3,.45]:null);
 for(const s of S.slimes){const d=SL[s.k],sq=s.attack?1+Math.sin(s.t*14)*.12:1+Math.sin(s.t*8)*.06;add(s.x,s.y,s.z,d.sz*(2-sq),d.sz*sq,d.spr,s.flash>0?[1,1,1,.8]:null)}
 for(const p of S.parts){const c=hexToRgb(p.col);add(p.x,p.y,p.z,.12,.12,0,[c[0],c[1],c[2],1])}
 if(sp.length){gl.useProgram(progS);gl.uniformMatrix4fv(gl.getUniformLocation(progS,'m'),false,m);gl.uniform3fv(gl.getUniformLocation(progS,'R'),R);gl.uniform3fv(gl.getUniformLocation(progS,'cam'),cam.eye);
  gl.uniform3fv(gl.getUniformLocation(progS,'fc'),fc);gl.uniform1f(gl.getUniformLocation(progS,'fn'),fn);gl.uniform1f(gl.getUniformLocation(progS,'ff'),ff);
  gl.bindTexture(gl.TEXTURE_2D,spriteTex);gl.uniform1i(gl.getUniformLocation(progS,'t'),0);gl.disable(gl.CULL_FACE);
  gl.bindBuffer(gl.ARRAY_BUFFER,S.sbuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(sp),gl.DYNAMIC_DRAW);const st=11*4;
  const L=n=>gl.getAttribLocation(progS,n),ac=L('c'),ao=L('o'),auv=L('uv'),at=L('tn');for(const a of [ac,ao,auv,at])gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(ac,3,gl.FLOAT,false,st,0);gl.vertexAttribPointer(ao,2,gl.FLOAT,false,st,12);gl.vertexAttribPointer(auv,2,gl.FLOAT,false,st,20);gl.vertexAttribPointer(at,4,gl.FLOAT,false,st,28);
  gl.drawArrays(gl.TRIANGLES,0,sp.length/11);for(const a of [ac,ao,auv,at])gl.disableVertexAttribArray(a);gl.enable(gl.CULL_FACE)}
 overlay(m)}
function hexToRgb(h){const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]}
// 글자 층: 체력바·숫자·조준점·배너
function overlay(m){const x=o2;x.setTransform(dpr3,0,0,dpr3,0,0);x.clearRect(0,0,VW3,VH3);x.textAlign='center';
 const bar=(p,w,r,col)=>{const s=project(m,p);if(!s||s[2]>30)return;x.fillStyle='#100e22';x.fillRect(s[0]-w/2-1,s[1]-1,w+2,6);x.fillStyle=col;x.fillRect(s[0]-w/2,s[1],w*clamp(r,0,1),4)};
 for(const s of S.slimes)if(s.hp<s.max)bar([s.x,s.y+SL[s.k].sz+.15,s.z],s.k==='king'?70:34,s.hp/s.max,'#ff4d64');
 bar([CORE[0],CORE[1]+2.15,CORE[2]],60,S.core.hp/S.core.max,'#5fe0ff');
 {const s=project(m,[MERCHANT[0],MERCHANT[1]+1.3,MERCHANT[2]]);if(s&&s[2]<20){x.font='700 11px Galmuri11,system-ui,sans-serif';x.fillStyle='#100e22';const t='상점 모찌';const w=x.measureText(t).width+12;x.fillRect(s[0]-w/2,s[1]-14,w,16);x.fillStyle='#ffe08a';x.fillText(t,s[0],s[1]-2)}}
 x.font='700 11px Galmuri11,system-ui,sans-serif';for(const r of MP.peers.values()){if(r.x==null)continue;const s=project(m,[r.x,r.y+1.25,r.z]);if(!s||s[2]>40)continue;const w=x.measureText(r.nick).width+10;x.fillStyle='rgba(16,14,34,.8)';x.fillRect(s[0]-w/2,s[1]-13,w,15);x.fillStyle='#fff';x.fillText(r.nick,s[0],s[1]-2)}
 x.font='700 13px Galmuri11,system-ui,sans-serif';for(const f of S.fl){const s=project(m,[f.x,f.y+f.t*.8,f.z]);if(!s)continue;x.globalAlpha=1-f.t;x.lineWidth=3;x.strokeStyle='#100e22';x.strokeText(f.text,s[0],s[1]);x.fillStyle=f.col;x.fillText(f.text,s[0],s[1])}x.globalAlpha=1;
 // 조준점과 캐기 진행
 const cx=input.aim?input.aim.x:VW3/2,cy=input.aim?input.aim.y:VH3/2,tg=S.tg;x.fillStyle=tg?'#ffffff':'rgba(255,255,255,.55)';x.fillRect(cx-1,cy-8,2,16);x.fillRect(cx-8,cy-1,16,2);
 if(P3.mineKey&&tg&&tg.block){const d=BD[getB(tg.block.x,tg.block.y,tg.block.z)];if(d&&d.hard){x.strokeStyle='#ffe08a';x.lineWidth=3;x.beginPath();x.arc(cx,cy,14,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,P3.mineT/d.hard));x.stroke()}}
 if(tg&&tg.block){const b=getB(tg.block.x,tg.block.y,tg.block.z);const nm={[B.STONE]:'돌',[B.COPPER]:'구리 광석',[B.IRON]:'철 광석',[B.GOLD]:'금 광석',[B.CRYSTAL]:'수정 광석',[B.WALL]:'성벽',[B.DIRT]:'흙',[B.GRASS]:'풀'}[b];
  if(nm){let t=nm;if(b===B.WALL){const h=wallHp.get(idx(tg.block.x,tg.block.y,tg.block.z));t+=` ${Math.ceil(h==null?wallMax():h)}/${wallMax()}`}x.font='700 11px Galmuri11,system-ui,sans-serif';x.fillStyle='rgba(16,14,34,.75)';const w=x.measureText(t).width+12;x.fillRect(cx-w/2,cy+20,w,17);x.fillStyle='#fff';x.fillText(t,cx,cy+33)}}
 if(S.banner){const a=Math.min(1,S.banner.t*2);x.globalAlpha=a;x.font='700 26px Galmuri11,system-ui,sans-serif';x.lineWidth=5;x.strokeStyle='#100e22';x.strokeText(S.banner.a,cx,VH3*.3);x.fillStyle='#ffe08a';x.fillText(S.banner.a,cx,VH3*.3);
  x.font='700 13px Galmuri11,system-ui,sans-serif';x.lineWidth=4;x.strokeText(S.banner.b,cx,VH3*.3+24);x.fillStyle='#fff';x.fillText(S.banner.b,cx,VH3*.3+24);x.globalAlpha=1}
 if(S.alarm>0&&S.phase==='wave'&&P3.y<SURF-.5&&Math.floor(performance.now()/300)%2){x.font='700 14px Galmuri11,system-ui,sans-serif';x.lineWidth=4;x.strokeStyle='#100e22';const t='⚠ 성벽이 공격받고 있어요!';x.strokeText(t,cx,VH3*.18);x.fillStyle='#ff6b7d';x.fillText(t,cx,VH3*.18)}}

// ---------------- 화면 위 정보 ----------------
let hotKey='';const iconCache={};
function slotIcon(o){if(iconCache[o.k])return iconCache[o.k];const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');
 if(o.k==='hand'){const P=['................', '....xx.xx.xx....', '...xwwxwwxwwx...', '...xwwxwwxwwxx..', '...xwwxwwxwwxwx.', '...xwwxwwxwwxwx.', '.xxxwwwwwwwwxwx.', 'xwwxwwwwwwwwwwx.', 'xwwwxwwwwwwwwwx.', '.xwwwwwwwwwwwsx.', '.xwwwwwwwwwwssx.', '..xwwwwwwwwssx..', '...xwwwwwwssx...', '....xwwwsssx....', '....xxxxxxxx....', '................'];const C={x:'#3a2a3a',w:'#fff6e4',s:'#e2cfb4'};for(let y=0;y<16;y++)for(let X=0;X<16;X++){const ch=P[y][X];if(C[ch]){x.fillStyle=C[ch];x.fillRect(X,y,1,1)}}}
 else x.drawImage(atlasCv,(o.t%16)*16,Math.floor(o.t/16)*16,16,16,0,0,16,16);return iconCache[o.k]=c.toDataURL()}
function hud3(){const s=S;$('c3Wave').textContent=s.phase==='prep'?(s.wave?`웨이브 ${s.wave+1} 준비`:'첫 웨이브 준비'):s.phase==='wave'?`웨이브 ${s.wave} / ${MAX_WAVE}`:s.phase==='win'?'승리!':'패배';
 $('c3Timer').textContent=s.phase==='prep'?`${Math.ceil(s.prep)}초`:s.phase==='wave'?`남은 슬라임 ${s.list.length+s.slimes.length}`:'';
 $('c3Skip').style.display=s.phase==='prep'?'block':'none';
 $('c3Core').style.width=(100*s.core.hp/s.core.max)+'%';$('c3CoreT').textContent=`수정 ${Math.ceil(s.core.hp)}/${s.core.max}`;
 const hb=SLOTS.map((o,i)=>i+':'+(o.k==='hand'?'':s.inv[o.k])).join()+'|'+(s.sel||0);if(hb!==hotKey){hotKey=hb;$('c3Inv').innerHTML=SLOTS.map((o,i)=>`<button class="hs${i===(s.sel||0)?' on':''}" data-s="${i}"><img src="${slotIcon(o)}" alt="">${o.k==='hand'?'':`<b>${s.inv[o.k]}</b>`}</button>`).join('')+`<div class="hn">${SLOTS[s.sel||0].n||ITEM[SLOTS[s.sel||0].k].n}</div>`}
 const near=Math.hypot(P3.x-MERCHANT[0],P3.z-(MERCHANT[2]+1.2))<2.4;$('c3Shop').classList.toggle('hot',near);
 const ct=Math.max(0,Math.ceil(S.caveT));$('c3Info').textContent=`${ORES.map(k=>ITEM[k].n+' '+S.inv[k]).join(' · ')}\n성벽 체력 ${wallMax()} · 회복 ${regenRate().toFixed(1)}/초 · 동굴 초기화 ${Math.floor(ct/60)}:${String(ct%60).padStart(2,'0')}`}

// ---------------- 상점 ----------------
function openShop3(){const near=Math.hypot(P3.x-MERCHANT[0],P3.z-(MERCHANT[2]+1.2))<2.4;if(!near){toast('상점 모찌 앞(기지 왼쪽 나무 계산대)으로 가야 해요');return}
 openPanel('c3shop','상점 모찌 · 강화','<div id="c3sb"></div>',renderShop3)}
function renderShop3(){const el=$('c3sb');if(!el)return;
 el.innerHTML=`<div class="info">가진 것: ${ORES.map(k=>`${ITEM[k].n} ${S.inv[k]}`).join(' · ')}</div>`+Object.entries(UP).map(([k,u])=>{const lv=S.up[k],max=lv>=u.max,c=u.cost(lv),ok=!max&&costOk(c);
  return `<div class="q"><b>${u.n}</b>${k==='repair'?'':u.buy?` · 가진 개수 ${S.inv[u.buy]}`:` · Lv ${lv}/${u.max}`}<br><small>${u.d}</small><br><small>비용: ${max?'최고 단계':costTxt(c)}</small><button class="pb${ok?' main':''}" data-u="${k}" ${ok?'':'disabled'}>${k==='repair'?'수리하기':u.buy?'구입하기':'강화하기'}</button></div>`}).join('');
 el.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const k=b.dataset.u,u=UP[k],lv=S.up[k],c=u.cost(lv);if(lv>=u.max||!costOk(c))return;for(const [i,v] of Object.entries(c))S.inv[i]-=v;
  if(MP.on&&SHARED_UP.includes(k)){MP.ups.push([++MP.useq,k]);if(MP.ups.length>10)MP.ups.shift()}
  if(u.buy){S.up[k]++;S.inv[u.buy]+=u.qty||1;toast(`${ITEM[u.buy].n}을(를) 샀어요! 아래 칸에서 골라 놓으세요`)}else if(k==='repair'){if(!MP.on||MP.host)S.core.hp=Math.min(S.core.max,S.core.hp+30);toast('수정을 수리했어요')}else{const before=wallMax();S.up[k]++;if(k==='wall'){const add=wallMax()-before;for(const [i,h] of wallHp)wallHp.set(i,h+add);chunks.forEach(c=>c.dirty=true)}toast(`${u.n} Lv ${S.up[k]}!`)}renderShop3()})}

// ---------------- 시작 / 끝 ----------------
function endScreen(win){const cw=win?MAX_WAVE:Math.max(0,S.wave-1);if(G.rec)G.rec('castle',cw,S.kills+'마리');if(G.earn&&cw>0)G.earn('castle',0,0,cw);showDialog(win?'🎉 성벽 방어 성공!':'수정이 부서졌어요…',win?`20웨이브를 모두 막아냈어요!\n처치한 슬라임 ${S.kills}마리`:`웨이브 ${S.wave}까지 버텼어요.\n처치한 슬라임 ${S.kills}마리`,MP.on?[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}]:[{label:'다시 하기',main:true,fn:()=>{stop(true);start()}},{label:'광장으로 돌아가기',fn:()=>stop()}])}
function confirmExit(){showDialog('광장으로 나갈까요?',MP.on?(MP.host?'방장이 나가면 같이 하는 친구들의 게임도 끝나요.':'나가면 이번 판에 다시 들어올 수 없어요.'):'지금 나가면 이번 판의 진행은 사라져요.',[{label:'나가기',red:true,fn:()=>stop()},{label:'계속하기',main:true}])}
let wired=false;
function wire(){if(wired)return;wired=true;
 const hold=(id,on,off)=>{const e=$(id);e.addEventListener('pointerdown',ev=>{ev.preventDefault();on()});['pointerup','pointercancel','pointerleave'].forEach(t=>e.addEventListener(t,off))};
$('c3Jump').addEventListener('pointerdown',e=>{e.preventDefault();input.jump=true});
 $('c3Inv').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-s]');if(!b)return;e.preventDefault();S.sel=+b.dataset.s});
 $('c3View').onclick=toggleView;$('c3Skip').onclick=skipPrep;$('c3Shop').onclick=openShop3;$('c3Exit').onclick=confirmExit;
 // 화면: 드래그=시점 돌리기, 짧게 누르기=블록 놓기·공격, 빈손으로 꾹 누르기=캐기
 const loc=e=>G.rot?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};
 let drag=null;cv3.addEventListener('pointerdown',e=>{if(drag)return;const p=loc(e);
  if(e.button===2){input.aim=p;input.tap=true;setTimeout(()=>{if(!drag)input.aim=null},60);return}
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,p};try{cv3.setPointerCapture(e.pointerId)}catch(_){}
  drag.timer=setTimeout(()=>{if(drag&&!drag.moved){drag.mining=true;input.aim=drag.p;if(selSlot().block){toast('캐려면 아래 칸에서 빈손을 고르세요')}else input.mine=true}},230)});
 cv3.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(G.rot){const t=dx;dx=dy;dy=-t}
  if(drag.mining){drag.p=loc(e);input.aim=drag.p;drag.x=e.clientX;drag.y=e.clientY;P3.yaw-=dx*.006*G.sens('castle');P3.pitch=clamp(P3.pitch-dy*.005*G.sens('castle'),-1.35,1.1);return}
  if(!drag.moved&&Math.abs(dx)+Math.abs(dy)<7)return;drag.moved=true;clearTimeout(drag.timer);drag.x=e.clientX;drag.y=e.clientY;P3.yaw-=dx*.006*G.sens('castle');P3.pitch=clamp(P3.pitch-dy*.005*G.sens('castle'),-1.35,1.1)});
 const up=e=>{if(!drag||e.pointerId!==drag.id)return;clearTimeout(drag.timer);
  if(drag.mining){input.mine=false;input.aim=null}else if(!drag.moved){input.aim=drag.p;input.tap=true;setTimeout(()=>{if(!drag&&!input.mine)input.aim=null},80)}drag=null};
 cv3.addEventListener('pointerup',up);cv3.addEventListener('pointercancel',up);
 cv3.addEventListener('contextmenu',e=>e.preventDefault());
 addEventListener('keydown',e=>{if(!running||G.paused)return;const k=e.key.toLowerCase();if(k==='e')openShop3();if(k==='r'){input.aim=null;const o=S.sel;if(!selSlot().block)S.sel=1;input.tap=true;setTimeout(()=>S.sel=o,50)}if(k>='1'&&k<='7')S.sel=+k-1;if(k==='v')toggleView();if(k==='q'){P3.yaw+=.5}if(k==='enter')skipPrep();if(k==='escape'){e.stopImmediatePropagation();confirmExit()}},true);
 addEventListener('resize',()=>{if(running)resize3()})}
// ---------------- 친구와 같이 하기 (온라인) ----------------
// 방장(host)이 슬라임·웨이브·수정을 계산하고, 모두가 자기 위치·블록 변화·공격·강화를 presence로 알려요.
const SHARED_UP=['wall','regen','turret','repair'],KS=['green','blue','red','king'],TINTS=[[1,.55,.6,.28],[.5,.7,1,.28],[.6,1,.6,.28],[1,.9,.45,.28],[.8,.6,1,.28]];
const MP={on:false,host:false,room:null,hostPeer:'',me:'',seq:0,log:[],hseq:0,hits:[],useq:0,ups:[],skip:0,ap:{},peers:new Map(),sendT:0,unsub:null,ended:false};
function edit(x,y,z,b){setB(x,y,z,b);if(MP.on){MP.log.push([++MP.seq,x,y,z,b]);if(MP.log.length>24)MP.log.shift()}}
function skipPrep(){if(S.phase!=='prep')return;if(MP.on&&!MP.host){MP.skip++;toast('바로 시작을 요청했어요')}else S.prep=0}
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
function mpSetup(mp){mpReset();if(!mp)return;Object.assign(MP,{on:true,host:!!mp.host,room:mp.room,hostPeer:mp.hostPeer,me:mp.me});
 MP.unsub=MP.room.onPeers(ch=>{for(const p of ch.left){MP.peers.delete(p.peer);if(!MP.host&&p.peer===MP.hostPeer)hostGone()}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe||p.kind!=='viewer')continue;mpPeer(p)}},()=>{if(!MP.host)hostGone()})}
function mpReset(){if(MP.unsub)try{MP.unsub()}catch(e){}Object.assign(MP,{on:false,host:false,room:null,hostPeer:'',seq:0,log:[],hseq:0,hits:[],useq:0,ups:[],skip:0,ap:{},peers:new Map(),unsub:null,ended:false})}
function mpLeave(){if(MP.room)MP.room.leave().catch(()=>{});mpReset()}
function hostGone(){if(MP.ended||!running)return;MP.ended=true;showDialog('게임이 끝났어요','방장이 나가서 이번 판이 끝났어요.',[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}])}
function mpPeer(p){const s=p.presence||{};let r=MP.peers.get(p.peer);
 if(!r){r={peer:p.peer,x:null,y:0,z:0,yaw:0,nick:'모찌',tint:TINTS[MP.peers.size%TINTS.length]};MP.peers.set(p.peer,r)}
 r.nick=clean(s.n)||'모찌';
 if(Array.isArray(s.p)&&s.p.length===4){r.tx=s.p[0]/20;r.ty=s.p[1]/20;r.tz=s.p[2]/20;r.yaw=s.p[3]/100;r.wk=!!s.wk;if(r.x==null){r.x=r.tx;r.y=r.ty;r.z=r.tz}}
 const ap=MP.ap[p.peer]||(MP.ap[p.peer]={e:0,h:0,u:0,sk:null});
 if(Array.isArray(s.e))for(const e of s.e){if(!Array.isArray(e)||e[0]<=ap.e)continue;ap.e=e[0];const [,x,y,z,b]=e;if(!inW(x,y,z)||!(b in BD||b===0))continue;
  const before=getB(x,y,z);if(before===B.BEDROCK||before===B.CLIFF||before===B.PLANK)continue;setB(x,y,z,b);if(b===B.WALL||isTur(b))wallHp.set(idx(x,y,z),hpMax(idx(x,y,z)));
  if(b===0)burst(x+.5,y+.5,z+.5,'#b8bcc8',5)}
 if(Array.isArray(s.u))for(const u of s.u){if(!Array.isArray(u)||u[0]<=ap.u)continue;ap.u=u[0];const k=u[1];if(!SHARED_UP.includes(k))continue;
  if(k==='repair'){if(MP.host)S.core.hp=Math.min(S.core.max,S.core.hp+30)}else if(MP.host&&S.up[k]<UP[k].max){const before=wallMax();S.up[k]++;if(k==='wall'){const add=wallMax()-before;for(const [i,h] of wallHp)if(world[i]===B.WALL)wallHp.set(i,h+add)}}
  toast(`${r.nick}님이 ${UP[k].n}${k==='repair'?'를 했어요':' 강화!'}`)}
 if(MP.host){if(Array.isArray(s.h))for(const h of s.h){if(!Array.isArray(h)||h[0]<=ap.h)continue;ap.h=h[0];const sl=S.slimes.find(q=>q.id===h[1]);if(sl){sl.hp-=clamp(+h[2]||0,0,60);sl.flash=.15}}
  if(typeof s.sk==='number'){if(ap.sk!==null&&s.sk>ap.sk&&S.phase==='prep'){S.prep=0;toast(`${r.nick}님이 바로 시작했어요`)}ap.sk=s.sk}}
 else if(p.peer===MP.hostPeer&&s.H)applyHost(s.H)}
function applyHost(H){const prevPh=S.phase,prevW=S.wave;
 if(typeof H.cv==='number')while(S.caveN<H.cv&&S.caveN<99)resetCave();S.caveT=+H.ct||S.caveT;
 S.phase=H.ph;S.wave=+H.w||0;S.prep=+H.pr||0;S.core.hp=+H.c||0;S.core.max=+H.cm||100;S.kills=+H.k||0;
 if(Array.isArray(H.up)){const ow=S.up.wall;[S.up.wall,S.up.regen,S.up.turret]=H.up.map(v=>+v||0);if(ow!==S.up.wall)chunks.forEach(c=>c.dirty=true)}
 if(S.phase==='wave'&&S.wave!==prevW)banner(`웨이브 ${S.wave} / ${MAX_WAVE}`,S.wave%10===0?'킹 슬라임이 나타나요!':'슬라임이 몰려와요!');
 if(prevPh==='wave'&&S.phase==='prep')giveReward(prevW);
 if((S.phase==='win'||S.phase==='lose')&&prevPh!==S.phase)endScreen(S.phase==='win');
 if(Array.isArray(H.sl)){const keep=new Set();for(const a of H.sl){if(!Array.isArray(a))continue;const [id,ki,x,y,z,hp,mx,at]=a;const k=KS[ki]||'green';keep.add(id);let q=S.slimes.find(o=>o.id===id);
   if(!q){q={id,k,x:x/10,y:y/10,z:z/10,t:Math.random()*5,seed:Math.random()*9,flash:0};S.slimes.push(q)}q.tx=x/10;q.ty=y/10;q.tz=z/10;if(hp<q.hp)q.flash=.12;q.hp=hp;q.max=mx;q.attack=!!at}
  S.slimes=S.slimes.filter(q=>{if(keep.has(q.id))return true;burst(q.x,q.y+.4,q.z,'#7dff8a',10);return false})}
 if(Array.isArray(H.wh)){const got=new Map(H.wh.filter(Array.isArray).map(([i,h])=>[i,h]));for(const [i,h] of wallHp){if(world[i]!==B.WALL&&!isTur(world[i]))continue;const nh=got.has(i)?got.get(i):hpMax(i);if(nh!==h){if(world[i]===B.WALL&&crackLv(h)!==crackLv(nh)){const x=i%WX,z=Math.floor(i/WX)%WZ;markDirty(x,z)}wallHp.set(i,nh)}}}
 S.list=new Array(Math.max(0,Math.min(200,+H.rm||0))).fill('green');
 if(Array.isArray(H.sh))S.shots=H.sh.filter(a=>Array.isArray(a)&&a.length>=6).map(a=>({a:[a[0]/10,a[1]/10,a[2]/10],b:[a[3]/10,a[4]/10,a[5]/10],t:0,c:clamp(a[6]|0,0,2)}))}
function clientStep(dt){S.prep=Math.max(0,S.prep-dt);S.caveT-=dt;S.alarm=Math.max(0,S.alarm-dt);
 for(const q of S.slimes){q.t+=dt;q.flash=Math.max(0,(q.flash||0)-dt);if(q.tx!=null){const k=Math.min(1,dt*8);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;q.z+=(q.tz-q.z)*k}if(q.attack)S.alarm=1.5}
 for(const f of S.fl)f.t+=dt;S.fl=S.fl.filter(f=>f.t<1.1);
 for(const p of S.parts){p.t+=dt;p.vy-=14*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}S.parts=S.parts.filter(p=>p.t<p.life);
 for(const q of S.shots)q.t+=dt;S.shots=S.shots.filter(q=>q.t<.15);
 if(S.banner){S.banner.t-=dt;if(S.banner.t<=0)S.banner=null}}
function mpTick(dt){if(!MP.on)return;for(const r of MP.peers.values()){if(r.x==null)continue;const k=Math.min(1,dt*10);r.x+=(r.tx-r.x)*k;r.y+=(r.ty-r.y)*k;r.z+=(r.tz-r.z)*k}
 MP.sendT-=dt;if(MP.sendT>0)return;MP.sendT=.1;
 const o={n:G.settings.nick||NET.profileName||'모찌',p:[Math.round(P3.x*20),Math.round(P3.y*20),Math.round(P3.z*20),Math.round(P3.face*100)],wk:P3.walkT?1:0,e:MP.log,h:MP.hits,u:MP.ups,sk:MP.skip};
 if(MP.host){const H={rm:S.list.length,ph:S.phase,w:S.wave,pr:Math.ceil(S.prep),c:Math.round(S.core.hp),cm:S.core.max,cv:S.caveN,ct:Math.round(S.caveT),k:S.kills,up:[S.up.wall,S.up.regen,S.up.turret],
   sl:S.slimes.slice(0,45).map(q=>[q.id,KS.indexOf(q.k),Math.round(q.x*10),Math.round(q.y*10),Math.round(q.z*10),Math.round(q.hp),Math.round(q.max),q.attack?1:0]),
   wh:[...wallHp].filter(([i,h])=>h<hpMax(i)).slice(0,30).map(([i,h])=>[i,Math.round(h)]),sh:S.shots.slice(-6).map(q=>[...[...q.a,...q.b].map(v=>Math.round(v*10)),q.c||0])};
  o.H=H;while(JSON.stringify(o).length>3900&&H.sl.length>5)H.sl.length-=5;if(JSON.stringify(o).length>3900){H.wh.length=0;o.e=MP.log.slice(-10)}}
 MP.room.presence(o).catch(()=>{})}

// ---------------- 입장: 인원 고르기 · 친구 기다리기 ----------------
const LB={mode:null,n:0,code:'',hostPeer:'',timer:0,startedAt:0};
const lobbyOn=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
function lobbyMe(){const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''}
function lobbyPeers(){return NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab))}
function lobbySet(v){if(NET.room)NET.room.presence({cq:v}).catch(()=>{})}
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
function openLobby(){lobbyStop();const on=lobbyOn();
 openPanel('c3party','슬라임 성벽 방어',`<p class="txt">몇 명이서 할까요?<br>인원이 많을수록 동굴이 더 넓어져요.${on?'<br>2명 이상은 친구들도 빨간 포탈에서 입장을 눌러 참가해야 시작돼요.':''}</p><div class="c3pp">${[1,2,3,4,5].map(n=>`<button class="pb${n===1?' main':''}" data-n="${n}" ${n>1&&!on?'disabled':''}>${n}명</button>`).join('')}</div>${on?'<div id="c3rooms"></div>':'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요. 지금은 혼자 하기만 할 수 있어요.</p>'}`,
  p=>{p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();setTimeout(()=>start(1),50)}else hostWait(n)})});
 if(on){renderRooms();LB.timer=setInterval(()=>{if(panelKind!=='c3party'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},500)}}
function renderRooms(){const el=$('c3rooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.cq&&p.presence.cq.h&&!p.presence.cq.go);
 const sig=rooms.map(r=>r.peer+':'+r.presence.cq.n+':'+ps.filter(q=>q.presence&&q.presence.cq&&q.presence.cq.j===r.peer).length).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rooms.map(r=>{const c=r.presence.cq,cnt=1+ps.filter(q=>q.presence&&q.presence.cq&&q.presence.cq.j===r.peer).length;
  return `<div class="q"><b>${esc(clean(r.presence.n)||'모찌')}님의 방</b> · ${cnt}/${+c.n||2}명<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`}).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요. 방을 만들면 친구가 여기서 참가할 수 있어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title){openPanel('c3wait',title,'<p class="txt" id="c3wt"></p><div id="c3wl" class="c3wl"></div><div class="btns"><button class="pb" id="c3wc">취소</button></div>',p=>{p.querySelector('#c3wc').onclick=()=>{lobbyStop();closePanel()}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.n=n;LB.code=Math.random().toString(36).slice(2,8);LB.startedAt=Date.now();lobbySet({h:1,n,c:LB.code});waitPanel(`${n}명 방 · 친구 기다리는 중`);
 LB.timer=setInterval(()=>{if(panelKind!=='c3wait'){lobbyStop();return}const me=lobbyMe(),ps=lobbyPeers();
  const js=ps.filter(p=>p.presence&&p.presence.cq&&p.presence.cq.j===me).sort((a,b)=>(a.presence.cq.t||0)-(b.presence.cq.t||0));
  const names=['나 (방장)',...js.map(p=>clean(p.presence.n)||'모찌')];$('c3wt').textContent=`모인 사람 ${Math.min(names.length,n)} / ${n}명\n친구가 빨간 포탈에서 입장 → 참가하기를 누르면 들어와요.`;
  $('c3wl').textContent=names.slice(0,n).join(' · ');
  if(1+js.length>=n){clearInterval(LB.timer);LB.timer=0;const m=js.slice(0,n-1).map(p=>p.peer),name='castle-'+LB.code;lobbySet({h:1,n,c:LB.code,go:name,m});LB.mode='going';
   $('c3wt').textContent='모두 모였어요! 시작해요…';
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();start(n,{host:true,room,hostPeer:me,me})}).catch(()=>{toast('방을 열지 못했어요. 다시 해 주세요');lobbyStop();closePanel()})}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';LB.hostPeer=hostPeer;lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='c3wait'){lobbyStop();return}const me=lobbyMe(),ps=lobbyPeers(),h=ps.find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.cq;
  if(!c||!c.h){$('c3wt').textContent='방이 없어졌어요.';lobbyStop();return}
  const cnt=1+ps.filter(q=>q.presence&&q.presence.cq&&q.presence.cq.j===hostPeer).length+1;
  $('c3wt').textContent=`${clean(h.presence.n)||'모찌'}님의 방 · ${Math.min(cnt,+c.n||2)} / ${+c.n||2}명\n모두 모이면 자동으로 시작해요.`;$('c3wl').textContent='';
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('c3wt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   const n=+c.n||2;LB.mode='going';$('c3wt').textContent='모두 모였어요! 시작해요…';
   NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();start(n,{host:false,room,hostPeer,me})}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}

function start(n,mp){setParty(n||PARTY);mpSetup(mp);cv3=$('c3gl');ov3=$('c3ov');o2=ov3.getContext('2d');S=newState();wallHp=new Map();gen();
 Object.assign(P3,{x:16.5,y:SURF+1,z:9.5,vx:0,vy:0,vz:0,yaw:0,pitch:-.32,face:0,mineT:0,mineKey:null});
 $('app').classList.add('in3d');$('c3').style.display='block';resize3();
 try{if(!gl)initGL();else{makeChunks();S.sbuf=gl.createBuffer();S.lbuf=gl.createBuffer()}}catch(e){console.error(e);toast('이 기기에서는 3D 화면을 열 수 없어요');stop();return}
 wire();running=true;G.scene='castle';last=performance.now();banner(`슬라임 성벽 방어 · ${PARTY}명`,PARTY>1?`${PARTY}명용 넓은 동굴이 열렸어요! 통로를 막고 광물을 캐서 강화하세요`:'통로를 성벽 블록으로 막고, 동굴에서 광물을 캐서 강화하세요!');
 setTimeout(()=>{if(running&&S.wave===0)showDialog('슬라임 성벽 방어','• 슬라임은 앞쪽의 긴 통로 하나로만 몰려와요.\n• 아래 칸에서 돌 블록을 고른 뒤 화면을 톡 누르면 그 자리에 성벽 블록이 놓여요.\n• 빈손을 고르고 블록을 꾹 누르고 있으면 캘 수 있어요. 기지 오른쪽 구석 계단 아래 동굴에 광물이 있어요.\n• 슬라임은 톡 눌러서 공격해요.\n• 상점에서 터렛을 사서 놓으면 가까운 슬라임을 자동으로 쏴요. (처음에 1개 줘요)\n• 위쪽 "1인칭" 버튼으로 시점을 바꿀 수 있어요.\n• 기지 왼쪽 상점 모찌에게서 성벽 체력·자동 회복을 강화하세요.\n• 웨이브마다 준비 시간이 있고, "바로 시작"으로 건너뛸 수 있어요. 20웨이브를 막으면 승리!\n\n화면을 드래그하면 시점을 돌릴 수 있어요. (PC: 1~7 칸 선택, V 시점 전환, 왼쪽 꾹=캐기, 오른쪽 클릭=놓기)',[{label:'시작!',main:true}])},300);
 raf=requestAnimationFrame(loop3)}
function stop(restart){if(!restart)mpLeave();running=false;cancelAnimationFrame(raf);input.mine=false;if(G.paused)closePanel();if(restart)return;$('c3').style.display='none';$('app').classList.remove('in3d');G.scene='plaza';
 const p=PLAZA.portals[0];G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
function loop3(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;
 try{const cam=camera();step(dt);playerStep(dt,cam);mpTick(dt);draw(camera());hud3()}catch(e){console.error(e)}raf=requestAnimationFrame(loop3)}
return{start,stop,openLobby,get MP(){return MP},get state(){return S},P3,input,get running(){return running},B,getB,setB,MAX_WAVE,startWave}})();
G.Castle=Castle;
G.on('enterGame',id=>{if(id==='castle')Castle.openLobby()});
