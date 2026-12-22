
// =====================================================================
//  노란 포탈 · 모찌 카트 — 여러 코스를 몇 바퀴 돌아 먼저 들어오면 1등!
//  드리프트로 게이지를 모으면 부스터가 생겨요. 코인으로 카트와 펫을 사요.
// =====================================================================
const Kart=(()=>{
// ---------------- 카트 · 펫 (가격은 서버와 같아야 해요) ----------------
const KARTS=[
 {id:'basic',n:'모찌 카트',p:0,c:'#ffd23f',c2:'#d99a12',st:{sp:1,ac:1,hd:1,ch:1},d:'기본 카트 · 무난한 균형형'},
 {id:'tteok',n:'떡볶이 카트',p:300,c:'#ff5a4a',c2:'#b8321f',st:{sp:.99,ac:1.15,hd:1.05,ch:1},d:'출발이 빠르고 잘 꺾여요'},
 {id:'cotton',n:'솜사탕 카트',p:500,c:'#ff9ad5',c2:'#c95ea6',st:{sp:1,ac:1,hd:1.04,ch:1.25},d:'드리프트 게이지가 잘 차요'},
 {id:'thunder',n:'번개 카트',p:800,c:'#5ad1ff',c2:'#2283b8',st:{sp:1.05,ac:1.05,hd:.97,ch:1},d:'최고 속도가 빨라요'},
 {id:'crystal',n:'수정 카트',p:1200,c:'#a98bff',c2:'#6a4fd0',st:{sp:1.05,ac:1.1,hd:1.07,ch:1.1},d:'모든 능력이 좋아요'},
 {id:'gold',n:'황금 모찌 카트',p:2000,c:'#ffe066',c2:'#c79a10',st:{sp:1.08,ac:1.12,hd:1.1,ch:1.15},d:'가장 좋은 카트'}];
// 카트 꾸미기: 페인트 · 바퀴 · 깃발
const KDECO=[{id:'kc_red',n:'빨강 페인트',p:150,s:'kc',c:'#ff4d4d',c2:'#b82424',d:'카트를 새빨갛게'},{id:'kc_blue',n:'파랑 페인트',p:150,s:'kc',c:'#4d8bff',c2:'#2350b8',d:'시원한 파란색'},{id:'kc_green',n:'초록 페인트',p:150,s:'kc',c:'#4dd06a',c2:'#238a3a',d:'싱그러운 초록색'},
 {id:'kc_pink',n:'분홍 페인트',p:200,s:'kc',c:'#ff8ad0',c2:'#c24d98',d:'달콤한 분홍색'},{id:'kc_black',n:'검정 페인트',p:250,s:'kc',c:'#3a3a48',c2:'#1a1a24',d:'멋쟁이 검정색'},{id:'kc_rainbow',n:'무지개 페인트',p:600,s:'kc',c:'#ff4d4d',c2:'#7a3ab8',d:'일곱 빛깔 무지개 줄무늬'},
 {id:'kw_gold',n:'황금 바퀴',p:300,s:'kw',c:'#ffd23f',d:'번쩍이는 황금 바퀴'},{id:'kw_star',n:'별 바퀴',p:350,s:'kw',c:'#7ad7ff',d:'하늘색 별 무늬 바퀴'},{id:'kw_flame',n:'불꽃 바퀴',p:400,s:'kw',c:'#ff7a1a',d:'활활 타오르는 불꽃 바퀴'},
 {id:'kf_heart',n:'하트 깃발',p:150,s:'kf',bg:'#ffffff',fg:'#ff4d6d',d:'뒤에 하트 깃발'},{id:'kf_star',n:'별 깃발',p:150,s:'kf',bg:'#3d6bff',fg:'#ffd23f',d:'뒤에 별 깃발'},{id:'kf_mochi',n:'모찌 깃발',p:200,s:'kf',bg:'#7ad7ff',fg:'#fff4e2',d:'뒤에 모찌 얼굴 깃발'},{id:'kf_pirate',n:'해적 깃발',p:250,s:'kf',bg:'#1a1a24',fg:'#ffffff',d:'뒤에 해골 해적 깃발'}];
const KD=Object.fromEntries(KDECO.map(x=>[x.id,x]));
const RAINBOW=['#ff4d4d','#ff9a2a','#ffd23f','#4dd06a','#4d8bff','#5a4dff','#b05aff'];
function kartCols(id,dc){const k=kartOf(id),pc=dc&&KD[dc.kc];return{c:pc?pc.c:k.c,c2:pc?pc.c2:k.c2,w:dc&&KD[dc.kw]?KD[dc.kw].c:'#1d1f2e',rb:!!(pc&&pc.id==='kc_rainbow'),wk:dc&&dc.kw,f:dc&&KD[dc.kf]}}
const decoKey=dc=>dc?[dc.kc||'',dc.kw||'',dc.kf||''].join(','):'';
const myDeco=()=>{const e=(G.wallet&&G.wallet.eq)||{};return{kc:e.kc||'',kw:e.kw||'',kf:e.kf||''}};
const PETS=[
 {id:'chick',n:'삐약이',p:200,d:'드리프트 게이지 +10%'},
 {id:'cat',n:'냥냥이',p:400,d:'부스터 시간 +15%'},
 {id:'penguin',n:'펭펭이',p:600,d:'잔디·모래·얼음에서 덜 느려져요'},
 {id:'dragon',n:'꼬마용',p:1000,d:'출발할 때 자동 부스터 + 게이지 +5%'},
 {id:'fairy',n:'별요정',p:1500,d:'부스터를 3개까지 모아요'}];
const PET_ART={
 chick:['....yy....','...yyyy...','..yykyyy..','..yyyyoo..','..yyyyy...','.yyyyyyy..','.yyyyyyy..','..yyyyy...','...o..o...'],
 cat:['.g......g.','.gg....gg.','.gggggggg.','.gkggggkg.','.gggpgggg.','..gggggg..','.gggggggg.','.gg.gg.gg.'],
 penguin:['...kkkk...','..kkkkkk..','..kwkkwk..','..kwwwwk..','.kkwoowkk.','.kwwwwwwk.','.kwwwwwwk.','..kwwwwk..','..oo..oo..'],
 dragon:['.r......r.','.rrr..rrr.','..rrrrrr..','.rrkrrkrr.','.rrrrrrrr.','rrryyyyrrr','.rryyyyrr.','..rrrrrr..','..r....r..'],
 fairy:['....y.....','...yyy....','.yyyyyyy..','..yyyyy...','..yy.yy...','.y.....y..','..bbbbb...','.bbwwwbb..','..bbbbb...']};
const PET_COL={y:'#ffd84a',k:'#22243a',o:'#ff9a2e',g:'#d9d9e8',p:'#ff8ab0',w:'#ffffff',r:'#5fd36a',b:'#9fd8ff'};
function drawPet(c,id,x,y,s,t){const a=PET_ART[id];if(!a)return;const bob=Math.round(Math.sin((t||0)*8)*1.2),w=a[0].length*s,h=a.length*s;
 c.fillStyle='rgba(0,0,0,.22)';c.fillRect(Math.round(x-w*.35),Math.round(y+h*.45),Math.round(w*.7),Math.max(1,Math.round(s*1.2)));
 for(let j=0;j<a.length;j++)for(let i=0;i<a[j].length;i++){const ch=a[j][i];if(ch==='.')continue;c.fillStyle=PET_COL[ch];c.fillRect(Math.round(x-w/2+i*s),Math.round(y-h/2+j*s+bob),Math.ceil(s),Math.ceil(s))}}
const kartOf=id=>KARTS.find(k=>k.id===id)||KARTS[0];
function statOf(kid,pid){const k=kartOf(kid).st;return{sp:k.sp,ac:k.ac,hd:k.hd,ch:k.ch*(pid==='chick'?1.1:pid==='dragon'?1.05:1),bt:pid==='cat'?1.15:1,off:pid==='penguin'?.18:0,slots:pid==='fairy'?3:2,start:pid==='dragon'}}

// ---------------- 코스 ----------------
const TRACKS=[
 {id:'kart1',nm:'모찌 마을 서킷',lv:'쉬움',laps:3,W:510,th:'grass',P:[[400,800],[480,420],[900,260],[1400,320],[1900,250],[2220,520],[2150,920],[1800,1060],[1500,1320],[1000,1360],[600,1250]]},
 {id:'kart2',nm:'사막 협곡 S자길',lv:'보통',laps:3,W:450,sc:2.2,th:'sand',P:[[300,1300],[300,700],[480,360],[820,300],[960,560],[1160,760],[1400,620],[1500,320],[1900,260],[2220,460],[2150,820],[1800,900],[1720,1150],[2020,1350],[1820,1580],[1200,1520],[900,1260],[640,1520]]},
 {id:'kart3',nm:'얼음 수정 고개',lv:'어려움',laps:2,W:420,sc:3,th:'ice',P:[[320,300],[1020,260],[1120,480],[560,620],[480,860],[1200,920],[1680,720],[1640,360],[2100,260],[2320,700],[2020,1120],[1520,1260],[1320,1520],[620,1560],[260,1200]]},
 {id:'kart4',nm:'용암 성 탈출',lv:'어려움',laps:2,W:420,th:'lava',P:[[420,320],[1200,300],[1320,600],[920,720],[900,1020],[1500,1120],[1720,700],[2220,520],[2320,1000],[2020,1500],[1300,1520],[700,1420],[300,1100]]},
 {id:'kart5',nm:'벚꽃 강변 길',lv:'쉬움',laps:3,W:520,th:'blossom',P:[[400,700],[600,350],[1100,250],[1600,380],[2000,300],[2350,600],[2250,1050],[1800,1250],[1300,1150],[900,1350],[500,1200]]},
 {id:'kart6',nm:'사탕 나라 하트 코스',lv:'보통',laps:3,W:460,th:'candy',P:[[1200,1450],[600,1200],[300,800],[420,400],[800,250],[1200,550],[1600,250],[2000,400],[2120,800],[1820,1200]]},
 {id:'kart7',nm:'한밤 네온 시티',lv:'보통',laps:2,W:440,sc:2.2,th:'neon',P:[[300,300],[1300,300],[1350,650],[1850,650],[1850,300],[2450,300],[2450,1350],[1550,1350],[1500,1050],[800,1050],[800,1450],[300,1450]]},
 {id:'kart8',nm:'야자수 해안 도로',lv:'쉬움',laps:3,W:520,th:'beach',P:[[300,900],[500,400],[1000,300],[1500,450],[2000,300],[2500,450],[2600,900],[2300,1300],[1800,1150],[1300,1350],[800,1250]]},
 {id:'kart9',nm:'단풍 숲 S자 고개',lv:'보통',laps:2,W:450,th:'autumn',P:[[300,400],[900,250],[1300,450],[1100,800],[1500,1000],[2000,800],[2300,350],[2700,550],[2600,1100],[2100,1450],[1300,1500],[600,1350],[350,950]]},
 {id:'kart10',nm:'별빛 우주 정거장',lv:'어려움',laps:2,W:400,sc:2.2,th:'space',P:[[300,300],[1000,250],[1150,550],[650,720],[650,1050],[1300,1080],[1500,700],[1800,350],[2400,300],[2650,800],[2250,1150],[2550,1600],[1700,1720],[900,1620],[300,1300]]},
 {id:'kart11',nm:'정글 유적 순환로',lv:'보통',laps:3,W:460,th:'jungle',P:[[2617,800],[2619,1159],[2043,1327],[1496,1285],[1089,1323],[516,1355],[87,1130],[162,800],[389,552],[571,283],[1006,71],[1560,156],[1868,397],[2176,561]]},
 {id:'kart12',nm:'산호 바다 순환 도로',lv:'어려움',laps:2,W:420,sc:2.2,th:'reef',P:[[2617,800],[2540,1090],[1990,1190],[1654,1283],[1300,1433],[905,1339],[502,1251],[-40,1114],[-17,800],[296,565],[472,332],[906,262],[1300,323],[1736,205],[2236,271],[2404,542]]},
 {id:'kart13',nm:'달빛 오로라 고원',lv:'쉬움',laps:3,W:500,th:'aurora',P:[[2611,800],[2410,1162],[1760,1250],[1300,1415],[610,1476],[310,1123],[311,800],[298,473],[679,193],[1300,115],[1829,282],[2181,512]]}];
const THEME={
 grass:{bg:'#4f9a3a',bg2:'#5cab45',off:'#7cc25a',off2:'#6db34c',wall:'#8a5a2b',road:'#5b5e6e',road2:'#646879',grip:1,offSlow:.55,deco:'tree'},
 sand:{bg:'#d8ae62',bg2:'#e3bd74',off:'#ecd39a',off2:'#e2c588',wall:'#9b6a3a',road:'#6b5f58',road2:'#756961',grip:.92,offSlow:.5,deco:'cactus'},
 ice:{bg:'#cfe4f5',bg2:'#e2f0fb',off:'#f4faff',off2:'#e6f2fb',wall:'#6f8fb5',road:'#8fb4d8',road2:'#9dc0e2',grip:.42,offSlow:.6,deco:'pine'},
 lava:{bg:'#2a1a26',bg2:'#3a2030',off:'#e2521c',off2:'#ff8a2a',wall:'#4a3040',road:'#4b4352',road2:'#564d5e',grip:.95,offSlow:.35,deco:'rock'},
 blossom:{bg:'#7cc06a',bg2:'#ffd0e2',off:'#f6d6e4',off2:'#f0c4d8',wall:'#b07a50',road:'#6a6470',road2:'#756f7c',grip:1,offSlow:.55,deco:'sakura'},
 candy:{bg:'#ffc8e6',bg2:'#ffffff',off:'#fff0a8',off2:'#ffe080',wall:'#ff7ab8',road:'#7a4a3a',road2:'#865444',grip:.98,offSlow:.5,deco:'lolli'},
 neon:{bg:'#14142a',bg2:'#1c1c3a',off:'#2a2a50',off2:'#ff3ad0',wall:'#3ad8ff',road:'#2a2c3a',road2:'#343748',grip:1,offSlow:.45,deco:'tower'},
 beach:{bg:'#3aa8d8',bg2:'#5ac0ec',off:'#f2dca0',off2:'#e8cc88',wall:'#c9a06a',road:'#7a7268',road2:'#857d72',grip:.95,offSlow:.5,deco:'palm'},
 autumn:{bg:'#a8742a',bg2:'#e8562a',off:'#d89a3a',off2:'#c8862a',wall:'#7a4a22',road:'#5e5a5c',road2:'#686466',grip:.97,offSlow:.55,deco:'maple'},
 jungle:{bg:'#1f6a3a',bg2:'#2a7a44',off:'#3f8a50',off2:'#357a46',wall:'#6a4a2a',road:'#5a5648',road2:'#66625a',grip:1,offSlow:.5,deco:'tree'},
 reef:{bg:'#1a7ab8',bg2:'#2a90cc',off:'#f4d6c4',off2:'#ffb0a0',wall:'#e86a8a',road:'#6a7a90',road2:'#76869c',grip:.9,offSlow:.5,deco:'palm'},
 aurora:{bg:'#1a1a3e',bg2:'#26265a',off:'#3a4a7a',off2:'#5a6aa0',wall:'#b070ff',road:'#34365a',road2:'#40426a',grip:.95,offSlow:.45,deco:'planet'},
 space:{bg:'#0a0a1e',bg2:'#14143a',off:'#3a3a5a',off2:'#5a5a8a',wall:'#8a7aff',road:'#3a3c52',road2:'#46485e',grip:.9,offSlow:.4,deco:'planet'}};
const STEP=10,OFFW=70;
function build(tr){if(tr.X)return tr;const P=tr.P.map(([x,y])=>[x*(tr.sc||2),y*(tr.sc||2)]),L=P.length,raw=[];
 for(let i=0;i<L;i++){const p0=P[(i-1+L)%L],p1=P[i],p2=P[(i+1)%L],p3=P[(i+2)%L];
  for(let k=0;k<24;k++){const t=k/24,t2=t*t,t3=t2*t,f=j=>.5*(2*p1[j]+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3);raw.push([f(0),f(1)])}}
 raw.push(raw[0]);const X=[],Y=[];let acc=0,want=0;X.push(raw[0][0]);Y.push(raw[0][1]);want=STEP;
 for(let i=1;i<raw.length;i++){const [ax,ay]=raw[i-1],[bx,by]=raw[i],d=Math.hypot(bx-ax,by-ay);while(acc+d>=want){const u=(want-acc)/d;X.push(ax+(bx-ax)*u);Y.push(ay+(by-ay)*u);want+=STEP}acc+=d}
 if(Math.hypot(X[X.length-1]-X[0],Y[Y.length-1]-Y[0])<STEP*.5){X.pop();Y.pop()}
 const n=X.length,TX=new Float32Array(n),TY=new Float32Array(n),K=new Float32Array(n);
 for(let i=0;i<n;i++){const a=(i+1)%n,b=(i-1+n)%n,dx=X[a]-X[b],dy=Y[a]-Y[b],l=Math.hypot(dx,dy)||1;TX[i]=dx/l;TY[i]=dy/l}
 for(let i=0;i<n;i++){const a=(i+6)%n,b=(i-6+n)%n;let d=Math.atan2(TY[a],TX[a])-Math.atan2(TY[b],TX[b]);while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;K[i]=d}
 Object.assign(tr,{X,Y,TX,TY,K,n,len:n*STEP});
 // 부스터 발판: 곧은 길에 몇 개
 tr.pads=[];const r=rngK(tr.id.length*131+7);for(let i=30;i<n-20;i+=Math.floor(n/7)){let j=i,best=1e9;for(let k=i;k<Math.min(n-10,i+Math.floor(n/7)-10);k++)if(Math.abs(K[k])<best){best=Math.abs(K[k]);j=k}
  if(best<.25)tr.pads.push({i:j,lat:[-1,0,1][Math.floor(r()*3)]*tr.W*.24})}
 tr.ibox=[];for(const f of [.2,.47,.74]){const i=Math.floor(n*f);for(const l of [-1,0,1])tr.ibox.push({i,lat:l*tr.W*.27,x:X[i]-TY[i]*l*tr.W*.27,y:Y[i]+TX[i]*l*tr.W*.27,t:-99})}
 let mx=1e9,my=1e9,Mx=-1e9,My=-1e9;for(let i=0;i<n;i++){mx=Math.min(mx,X[i]);my=Math.min(my,Y[i]);Mx=Math.max(Mx,X[i]);My=Math.max(My,Y[i])}tr.box=[mx,my,Mx,My];
 return tr}
function rngK(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function locate(tr,q,wide){let best=q.i||0,bd=1e18;const R=wide?tr.n:40;for(let k=-R;k<=R;k++){const i=((q.i||0)+k+tr.n*2)%tr.n,dx=q.x-tr.X[i],dy=q.y-tr.Y[i],d=dx*dx+dy*dy;if(d<bd){bd=d;best=i}}
 q.i=best;q.lat=(q.x-tr.X[best])*-tr.TY[best]+(q.y-tr.Y[best])*tr.TX[best];q.s=best*STEP+((q.x-tr.X[best])*tr.TX[best]+(q.y-tr.Y[best])*tr.TY[best])}

// 코스 그림 (반 크기로 미리 그려서 픽셀 느낌으로 키워요)
const HS=.5;
function render(tr){if(tr.img)return tr.img;const T=THEME[tr.th],[mx,my,Mx,My]=tr.box,M=320,ox=mx-M,oy=my-M,W=Math.ceil((Mx-mx+2*M)*HS),H=Math.ceil((My-my+2*M)*HS);
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),r=rngK(tr.id.length*977+3);g.imageSmoothingEnabled=false;
 g.fillStyle=T.bg;g.fillRect(0,0,W,H);g.fillStyle=T.bg2;for(let i=0;i<W*H/220;i++)g.fillRect(Math.floor(r()*W),Math.floor(r()*H),2,2);
 if(tr.th==='lava'){g.fillStyle='#5a2030';for(let i=0;i<W*H/900;i++)g.fillRect(Math.floor(r()*W),Math.floor(r()*H),3,2)}
 if(tr.th==='neon'){g.fillStyle='#2a2a5e';for(let x=0;x<W;x+=40)g.fillRect(x,0,1,H);for(let y=0;y<H;y+=40)g.fillRect(0,y,W,1)}
 if(tr.th==='space'){for(let i=0;i<W*H/1400;i++){g.fillStyle=r()<.8?'#ffffff':'#ffe08a';g.fillRect(Math.floor(r()*W),Math.floor(r()*H),r()<.9?1:2,r()<.9?1:2)}}
 if(tr.th==='beach'){g.fillStyle='#8fdcf8';for(let i=0;i<W*H/1600;i++){const x=Math.floor(r()*W),y=Math.floor(r()*H);g.fillRect(x,y,8,1);g.fillRect(x+3,y-1,3,1)}}
 if(tr.th==='jungle'){for(let i=0;i<W*H/1500;i++){g.fillStyle=i%3?'#17572e':'#4aa05a';g.fillRect(Math.floor(r()*W),Math.floor(r()*H),4,2)}}
 if(tr.th==='reef'){for(let i=0;i<W*H/2400;i++){const x=Math.floor(r()*W),y=Math.floor(r()*H);g.fillStyle=i%2?'#bfe9ff':'#ff8aa8';g.fillRect(x,y,3,3);g.fillRect(x+1,y-1,1,1)}}
 if(tr.th==='aurora'){for(let i=0;i<W*H/2200;i++){g.fillStyle=['#5af0b0','#b070ff','#7ad7ff'][i%3];g.fillRect(Math.floor(r()*W),Math.floor(r()*H),10,1)}}
 if(tr.th==='candy'){for(let i=0;i<W*H/1800;i++){g.fillStyle=['#ff7ab8','#7ad7ff','#ffe08a','#9af07a'][i%4];g.fillRect(Math.floor(r()*W),Math.floor(r()*H),3,1)}}
 const path=()=>{g.beginPath();for(let i=0;i<=tr.n;i++){const k=i%tr.n,x=(tr.X[k]-ox)*HS,y=(tr.Y[k]-oy)*HS;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()};
 g.lineJoin='round';g.lineCap='round';
 path();g.lineWidth=(tr.W+2*OFFW+14)*HS;g.strokeStyle=T.wall;g.stroke();
 path();g.lineWidth=(tr.W+2*OFFW)*HS;g.strokeStyle=T.off;g.stroke();
 g.setLineDash([6,10]);path();g.lineWidth=(tr.W+2*OFFW-20)*HS;g.strokeStyle=T.off2;g.stroke();g.setLineDash([]);
 path();g.lineWidth=(tr.W+16)*HS;g.strokeStyle='#e8433a';g.stroke();g.setLineDash([12*HS*2,12*HS*2]);path();g.strokeStyle='#ffffff';g.stroke();g.setLineDash([]);
 path();g.lineWidth=tr.W*HS;g.strokeStyle=T.road;g.stroke();
 g.setLineDash([20*HS,26*HS]);path();g.lineWidth=3*HS;g.strokeStyle='rgba(255,255,255,.45)';g.stroke();g.setLineDash([]);
 // 길 무늬
 for(let i=0;i<tr.n;i+=2){const lat=(r()-.5)*tr.W*.9,x=(tr.X[i]-tr.TY[i]*-lat-ox)*HS,y=(tr.Y[i]+tr.TX[i]*lat-oy)*HS;g.fillStyle=T.road2;g.fillRect(Math.floor(x),Math.floor(y),2,2)}
 // 출발선 (체크무늬)
 {const i=0,tx=tr.TX[i],ty=tr.TY[i],nx=-ty,ny=tx;for(let a=0;a<2;a++)for(let k=-tr.W/2;k<tr.W/2;k+=14){const x=tr.X[i]+nx*(k+7)+tx*(a*14-7),y=tr.Y[i]+ny*(k+7)+ty*(a*14-7);
   g.save();g.translate((x-ox)*HS,(y-oy)*HS);g.rotate(Math.atan2(ty,tx));g.fillStyle=((k/14|0)+a)%2?'#111':'#fafafa';g.fillRect(-7*HS,-7*HS,14*HS,14*HS);g.restore()}}
 // 부스터 발판
 for(const p of tr.pads){const i=p.i,x=tr.X[i]+(-tr.TY[i])*p.lat,y=tr.Y[i]+tr.TX[i]*p.lat;g.save();g.translate((x-ox)*HS,(y-oy)*HS);g.rotate(Math.atan2(tr.TY[i],tr.TX[i]));
  g.fillStyle='#2a2440';g.fillRect(-26*HS,-24*HS,52*HS,48*HS);for(let s=0;s<3;s++){g.fillStyle=s===1?'#fff36b':'#ffb02e';for(let k=0;k<5;k++){g.fillRect((-18+s*14+k*2)*HS,(-4-k*4)*HS,4*HS,4*HS);g.fillRect((-18+s*14+k*2)*HS,(k*4)*HS,4*HS,4*HS)}}g.restore()}
 // 바깥 장식
 const far=(x,y)=>{let d=1e9;for(let i=0;i<tr.n;i+=3){const dx=x-tr.X[i],dy=y-tr.Y[i];d=Math.min(d,dx*dx+dy*dy)}return Math.sqrt(d)};
 const deco=(x,y)=>{const X=(x-ox)*HS,Y=(y-oy)*HS,R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(X+a),Math.round(Y+b),w,h)};
  if(T.deco==='tree'){R('rgba(0,0,0,.25)',-8,6,18,5);R('#6b4423',-2,0,4,8);R('#2f7a2a',-9,-14,18,14);R('#3f9a36',-7,-18,14,6);R('#56b84a',-5,-16,5,4)}
  else if(T.deco==='cactus'){R('rgba(0,0,0,.2)',-6,8,14,4);R('#3f8f3a',-3,-14,6,22);R('#3f8f3a',-9,-8,4,8);R('#3f8f3a',5,-10,4,8);R('#3f8f3a',-9,-4,6,3);R('#3f8f3a',3,-6,6,3);R('#5fb056',-2,-12,2,18)}
  else if(T.deco==='pine'){R('rgba(0,0,0,.18)',-8,8,18,4);R('#5b3a22',-2,2,4,6);R('#2c6a5a',-9,-4,18,6);R('#2c6a5a',-7,-10,14,6);R('#2c6a5a',-4,-16,8,6);R('#ffffff',-4,-16,8,2);R('#ffffff',-7,-10,5,2);R('#9fe3ff',4,-2,3,3)}
  else if(T.deco==='sakura'){R('rgba(0,0,0,.25)',-8,6,18,5);R('#6b4423',-2,0,4,8);R('#ffb8d2',-9,-14,18,14);R('#ffd0e2',-7,-18,14,6);R('#ff8ab8',-5,-12,4,3)}
  else if(T.deco==='lolli'){R('rgba(0,0,0,.2)',-6,7,14,4);R('#ffffff',-1,-4,2,12);R('#ff5aa8',-7,-16,14,12);R('#ffe08a',-4,-13,8,6);R('#7ad7ff',-2,-11,4,2)}
  else if(T.deco==='tower'){R('rgba(0,0,0,.35)',-8,7,18,4);R('#2a2a4a',-6,-20,12,28);R('#3ad8ff',-6,-22,12,2);R('#ff3ad0',-4,-16,3,2);R('#3ad8ff',1,-12,3,2);R('#fff36b',-4,-6,3,2);R('#ff3ad0',1,-2,3,2)}
  else if(T.deco==='palm'){R('rgba(0,0,0,.2)',-8,7,18,4);R('#8a5a2b',-1,-12,3,20);R('#2f9a3a',-10,-16,20,4);R('#3fb84a',-6,-20,12,4);R('#6b4423',-2,-13,4,3)}
  else if(T.deco==='maple'){R('rgba(0,0,0,.25)',-8,6,18,5);R('#5b3a22',-2,0,4,8);R('#e8562a',-9,-14,18,14);R('#ff8a2a',-7,-18,14,6);R('#ffc02a',-4,-12,4,3)}
  else if(T.deco==='planet'){R('#8a7aff',-8,-8,16,16);R('#ffd23f',-12,-1,24,2);R('#b0a4ff',-5,-6,5,4)}
  else{R('rgba(0,0,0,.3)',-9,6,20,4);R('#4a3a48',-9,-6,18,12);R('#5e4a5c',-6,-10,12,6);R('#ff6a2a',-2,-4,4,3);R('#ffb02e',-1,-3,2,1)}};
 tr.decos=[];for(let k=0;k<1300&&tr.decos.length<520;k++){const x=mx-M+r()*(Mx-mx+2*M),y=my-M+r()*(My-my+2*M),d=far(x,y);if(d>tr.W/2+OFFW+40&&d<900)tr.decos.push([x,y,r()])}
 tr.img={c,ox,oy};
 // 미니맵 점
 return tr.img}

// ---------------- 상태 ----------------
const VMAX=540,ACC=430;
let cv,cx,VW=0,VH=0,dpr=1,running=false,raf=0,last=0,S=null,camA=0,camX=0,camY=0,shake=0;
const MP={on:false,host:false,room:null,hostPeer:'',me:'',peers:new Map(),unsub:null,sendT:0};
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
const BOTN=['찹쌀','인절미','꿀떡','송편','경단','가래떡','바람떡'],BOTK=['tteok','cotton','thunder','basic','crystal','tteok','cotton'];
function newKart(o){return{x:0,y:0,ang:0,vx:0,vy:0,i:0,s:0,lat:0,lap:0,half:true,gauge:0,boosts:0,boostT:0,drift:false,fin:null,place:0,prog:0,bump:0,px:0,py:0,smoke:0,startB:false,lane:0,err:0,...o}}
function grid(tr,k){const i=(tr.n-7-Math.floor(k/2)*10+tr.n)%tr.n,lat=(k%2?1:-1)*tr.W*.22;return{x:tr.X[i]+(-tr.TY[i])*lat,y:tr.Y[i]+tr.TX[i]*lat,ang:Math.atan2(tr.TY[i],tr.TX[i]),i}}
function setup(tk,list){const tr=build(TRACKS[tk]);render(tr);list.forEach((q,k)=>{const g=grid(tr,k);Object.assign(q,{x:g.x,y:g.y,ang:g.ang,i:g.i,px:g.x,py:g.y});locate(tr,q,true);q.lap=0;q.half=true;q.prog=q.s-tr.len});
 return{tk,tr,list,me:list.find(q=>q.me),t:-4,st:0,fx:[],banner:null,finN:0,retire:0,res:false}}
const raceT=()=>S.st?(Date.now()-S.st)/1000:S.t;

// ---------------- 달리기 ----------------
function stepKart(q,inp,dt,t){const tr=S.tr,T=THEME[tr.th],st=q.stat;
 if(q.fin!=null){inp={steer:0,drift:false,boost:false,brake:false};}
 if(q.spin>0){q.spin-=dt;inp={steer:0,drift:false,boost:false,brake:true};q.drift=false}
 q.boostT=Math.max(0,q.boostT-dt);q.bump=Math.max(0,q.bump-dt);
 const fx=Math.cos(q.ang),fy=Math.sin(q.ang);let fwd=q.vx*fx+q.vy*fy,side=-q.vx*fy+q.vy*fx;
 locate(tr,q);const off=Math.abs(q.lat)>tr.W/2;
 // 부스터 발판
 for(const p of tr.pads){let ds=Math.abs(q.i-p.i);ds=Math.min(ds,tr.n-ds);if(ds<=3&&Math.abs(q.lat-p.lat)<38){if(q.boostT<.6){q.boostT=Math.max(q.boostT,1.1);if(q.me)fxText('발판 부스터!')}}}
 // 부스터 쓰기
 if(inp.boost&&q.boosts>0&&q.boostT<.25&&t>=0&&q.fin==null){q.boosts--;q.boostT=1.5*st.bt;fwd=Math.max(fwd,VMAX*.85);if(q.me){fxText('부스터!');shake=.15;sfx('boost')}}
 const bo=q.boostT>0;let vmax=VMAX*st.sp*(q.skill||1)*(bo?1.42:1)*(off?Math.min(1,T.offSlow+st.off):1);if(q.fin!=null)vmax*=.55;
 if(inp.brake&&!bo){fwd-=900*dt;if(fwd<-140)fwd=-140}
 else if(fwd<vmax)fwd=Math.min(vmax,fwd+ACC*st.ac*(bo?2.4:1)*(fwd<VMAX*.4?1.4:1)*dt);
 else fwd+=(vmax-fwd)*Math.min(1,dt*(off?3:1.4));
 if(q.spin>0)fwd*=Math.pow(.12,dt);
 // 핸들 · 드리프트
 const sp=Math.abs(fwd),turnK=Math.min(1,sp/150);
 if(inp.drift&&!q.drift&&sp>25){q.drift=true;q.driftT=0;q.dDir=Math.abs(inp.steer)>.08?Math.sign(inp.steer):(Math.sign(tr.K[(q.i+14)%tr.n])||1);q.ang+=q.dDir*.1;if(q.me)sfx('drift')}
 if(q.drift){q.driftT+=dt;if(Math.abs(inp.steer)>.3)q.dDir=Math.sign(inp.steer);if((!inp.drift&&q.driftT>.35)||sp<20)q.drift=false}
 let stv=inp.steer;if(q.drift&&Math.abs(stv)<.15)stv=q.dDir*.55;
 q.lastSteer=q.drift?q.dDir:stv;const rate=(q.drift?3.7:2.35)*st.hd*(off?.9:1);q.ang+=stv*rate*turnK*dt*(fwd<0?-1:1);
 const nfx=Math.cos(q.ang),nfy=Math.sin(q.ang);
 // 방향이 바뀐 만큼 속도를 다시 나눠요
 const vx=fwd*fx-side*fy,vy=fwd*fy+side*fx;fwd=vx*nfx+vy*nfy;side=-vx*nfy+vy*nfx;
 const grip=(q.drift?1.15:12*T.grip+(T.grip<1?1.2:0));side*=Math.exp(-grip*dt);if(q.drift)fwd*=1-.07*dt;
 if(q.drift&&q.fin==null){q.gauge+=dt*62*Math.min(1.3,Math.abs(side)/100+.35)*st.ch;q.smoke+=dt;if(q.gauge>=100){q.gauge-=100;if(q.boosts<st.slots){q.boosts++;if(q.me){fxText('부스터 획득!');sfx('get')}}}}
 q.vx=fwd*nfx-side*nfy;q.vy=fwd*nfy+side*nfx;q.x+=q.vx*dt;q.y+=q.vy*dt;
 // 벽
 locate(tr,q);const lim=tr.W/2+OFFW-12;if(Math.abs(q.lat)>lim){const i=q.i,nx=-tr.TY[i],ny=tr.TX[i],sg=Math.sign(q.lat),over=Math.abs(q.lat)-lim;q.x-=nx*sg*over;q.y-=ny*sg*over;
  const vn=q.vx*nx+q.vy*ny;if(vn*sg>0){q.vx-=nx*vn*1.35;q.vy-=ny*vn*1.35;q.vx*=.8;q.vy*=.8;if(q.bump<=0&&q.me){shake=.18;sfx('bump')}q.bump=.3}q.drift=false;locate(tr,q)}
 // 바퀴 수
 const s=q.i*STEP;if(s>tr.len*.4&&s<tr.len*.6)q.half=true;
 if(q.lastS!=null){const d=s-q.lastS;if(d<-tr.len/2){if(q.half){q.lap++;q.half=false;if(q.me&&q.lap>1&&q.lap<=S.laps)banner(q.lap===S.laps?'마지막 바퀴!':`${q.lap}바퀴째`,'');}}else if(d>tr.len/2){q.lap--;q.half=true}}
 q.lastS=s;q.prog=(q.lap-1)*tr.len+s;
 if(q.fin==null&&q.lap>S.laps){q.fin=t;S.finN++;q.place=S.finN;if(S.finN===1&&!S.retire)S.retire=t+15;if(q.me){banner(`골인! ${q.place}등`,`기록 ${fmt(t)}`);sfx('fin');G.vib([50,50,120]);ghostSave(t)}}
 // 펫 따라오기
 const bx=q.x-Math.cos(q.ang)*26-Math.sin(q.ang)*17,by=q.y-Math.sin(q.ang)*26+Math.cos(q.ang)*17;q.px+=(bx-q.px)*Math.min(1,dt*6);q.py+=(by-q.py)*Math.min(1,dt*6)}
function collide(){const L=S.list;for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++){const p=L[a],q=L[b],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d>0&&d<24){const nx=dx/d,ny=dy/d,o=(24-d)/2;
  if(!p.remote){p.x-=nx*o;p.y-=ny*o}if(!q.remote){q.x+=nx*o;q.y+=ny*o}const rv=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(rv<0){if(!p.remote){p.vx+=nx*rv*.5;p.vy+=ny*rv*.5}if(!q.remote){q.vx-=nx*rv*.5;q.vy-=ny*rv*.5}}}}}
function botInput(q,t){const tr=S.tr,sp=Math.hypot(q.vx,q.vy),ahead=Math.round(8+sp/38),j=(q.i+ahead)%tr.n,lat=q.lane*tr.W*.22;
 const tx=tr.X[j]+(-tr.TY[j])*lat,ty=tr.Y[j]+tr.TX[j]*lat;let d=Math.atan2(ty-q.y,tx-q.x)-q.ang;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;
 const k=Math.abs(tr.K[(q.i+ahead+6)%tr.n]);q.wob=(q.wob||0)+.02;
 return{steer:clamp(d*2.6+Math.sin(q.wob*3)*q.err,-1,1),drift:k>.32&&sp>260,boost:q.boosts>0&&k<.2&&Math.random()<.03,brake:k>.8&&sp>VMAX*.8&&Math.random()<.3}}

// ---------------- 입력 ----------------
const K={l:false,r:false,d:false,b:false,br:false};let boostTap=false;
function myInput(){let s=(keys['arrowright']||keys['d']||K.r?1:0)-(keys['arrowleft']||keys['a']||K.l?1:0)+(Math.abs(joy.x)>.12?joy.x*1.15:0);s=clamp(s,-1,1);const b=boostTap;boostTap=false;
 return{steer:s,drift:!!(keys['shift']||K.d),boost:b,brake:!!(keys['arrowdown']||keys['s']||K.br||joy.y>.75)}}
function useBoost(){if(!S||!S.me)return;const t=raceT();if(t<0&&t>-.35){S.me.startB=true;return}if(t>=0&&t<.35&&!S.me.startUsed){S.me.startUsed=true;S.me.boostT=Math.max(S.me.boostT,1);fxText('출발 부스터!');sfx('boost')}boostTap=true}

// ---------------- 소리 ----------------
let AC=null;function sfx(k){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.connect(g);g.connect(AC.destination);
 const f={boost:[220,660,.25,'sawtooth'],get:[660,990,.12,'square'],bump:[120,60,.12,'square'],fin:[523,1046,.4,'triangle'],go:[440,880,.2,'square'],drift:[180,120,.18,'sawtooth'],beep:[440,440,.12,'square']}[k]||[440,440,.1,'square'];
 o.type=f[3];o.frequency.setValueAtTime(f[0],n);o.frequency.exponentialRampToValueAtTime(f[1],n+f[2]);g.gain.setValueAtTime(.06,n);g.gain.exponentialRampToValueAtTime(.001,n+f[2]);o.start(n);o.stop(n+f[2]+.02)}catch(e){}}

// ---------------- 그리기 ----------------
function resize(){VW=G.rot?innerHeight:innerWidth;VH=G.rot?innerWidth:innerHeight;dpr=G.dpr(2);cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr);cv.style.width=VW+'px';cv.style.height=VH+'px'}
function px(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function fmt(t){t=Math.max(0,t);return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}.${String(Math.floor(t*100%100)).padStart(2,'0')}`}
function banner(a,b){S.banner={a,b,t:2.4}}
function fxText(s){S.fx.push({k:'txt',s,t:0})}
function drawKart(c,q,t){const k=kartCols(q.kart,q.deco),bo=q.boostT>0;c.save();c.translate(q.x,q.y);c.rotate(q.ang);
 const R=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};c.scale(1.3,1.3);
 R('rgba(0,0,0,.28)',-15,-9,32,20);
 if(bo){const f=Math.floor(t*20)%2;R('#ffe066',-26-f*4,-5,10+f*4,4);R('#ff7a1a',-22-f*3,-6,8,6);R('#ffe066',-26-f*4,1,10+f*4,4)}
 R(k.w,-13,-12,8,5);R(k.w,6,-12,8,5);R(k.w,-13,7,8,5);R(k.w,6,7,8,5);
 R(k.c2,-15,-8,30,16);R(k.c,-13,-7,27,14);if(k.rb)RAINBOW.forEach((cc,i)=>R(cc,-13+i*3.8,-7,3.8,14));if(k.f){R(k.f.bg,-20,-12,6,8);R(k.f.fg,-19,-10,3,4)}R(k.c2,9,-6,6,12);R('#ffffff',12,-5,3,3);R('#ffffff',12,2,3,3);R(shade(k.c,40),-11,-6,8,3);
 if(q.kart==='gold'||q.kart==='crystal'){R('#ffffff',-4,-7,2,14)}
 // 모찌 운전사 (위에서 본 모습)
 R('#20243a',-6,-6,12,12);R(q.body||'#fff4e2',-5,-5,10,10);R(shade(q.body||'#fff4e2',-30),-5,3,10,2);R('#4cc96a',-2,-8,4,3);R('#6fe08a',0,-9,3,2);
 c.restore();
 if(q.pet)drawPet(c,q.pet,q.px,q.py,1.6,t+q.x*.01)}
// ---------------- 3D (WebGL, 블록 픽셀 느낌) ----------------
let gl=null,glc=null,PR=null,U={},MESH={},glTrack=null,glW=0,glH=0;
const VS='attribute vec3 p;attribute vec4 c;attribute vec2 t;uniform mat4 m;uniform mat4 w;varying vec4 vc;varying vec2 vt;varying float fz;void main(){vec4 q=m*w*vec4(p,1.);gl_Position=q;vc=c;vt=t;fz=q.w;}';
const FS='precision mediump float;varying vec4 vc;varying vec2 vt;varying float fz;uniform sampler2D tx;uniform float ut;uniform vec3 fog;uniform float fn;uniform float ff;uniform float ua;void main(){vec4 col=vc;if(ut>.5)col*=texture2D(tx,vt);float f=clamp((fz-fn)/(ff-fn),0.,1.);gl_FragColor=vec4(mix(col.rgb,fog,f),col.a*ua);}';
const SKY={grass:'#9fd8ff',sand:'#ffd9a0',ice:'#d6ecff',lava:'#3a1622',blossom:'#ffe4f0',candy:'#ffd6f0',neon:'#1a1040',beach:'#a8e4ff',autumn:'#ffd8a8',space:'#06061a',jungle:'#a8e8c0',reef:'#8fe4ff',aurora:'#1a1a44'};
function hexRGB(h){const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]}
function glInit(){if(gl)return true;glc=$('ktGl');gl=glc.getContext('webgl',{antialias:false,alpha:false});if(!gl)return false;
 const sh=(src,ty)=>{const o=gl.createShader(ty);gl.shaderSource(o,src);gl.compileShader(o);return o};PR=gl.createProgram();gl.attachShader(PR,sh(VS,gl.VERTEX_SHADER));gl.attachShader(PR,sh(FS,gl.FRAGMENT_SHADER));gl.linkProgram(PR);gl.useProgram(PR);
 for(const k of ['p','c','t'])U['a'+k]=gl.getAttribLocation(PR,k);for(const k of ['m','w','tx','ut','fog','fn','ff','ua'])U[k]=gl.getUniformLocation(PR,k);gl.uniform1f(U.ua,1);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.frontFace(gl.CCW);gl.disable(gl.CULL_FACE);return true}
// 메시: [x,y,z,r,g,b,a,u,v]
function Mb(){return{v:[]}}
function tri(m,a,b,c,col,uv){for(const [p,k] of [[a,0],[b,1],[c,2]])m.v.push(p[0],p[1],p[2],col[0],col[1],col[2],col[3]==null?1:col[3],uv?uv[k][0]:0,uv?uv[k][1]:0)}
function quad(m,a,b,c,d,col,uv){tri(m,a,b,c,col,uv&&[uv[0],uv[1],uv[2]]);tri(m,a,c,d,col,uv&&[uv[0],uv[2],uv[3]])}
function box(m,x0,y0,z0,x1,y1,z1,hex){const [r,g,b]=typeof hex==='string'?hexRGB(hex):hex,S=k=>[r*k,g*k,b*k,1];
 quad(m,[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],S(1));quad(m,[x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0],S(.45));
 quad(m,[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],S(.82));quad(m,[x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],S(.7));
 quad(m,[x0,y0,z1],[x0,y1,z1],[x1,y1,z1],[x1,y0,z1],S(.9));quad(m,[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z0],S(.6))}
function upload(m){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.v),gl.STATIC_DRAW);return{b,n:m.v.length/9}}
function drawMesh(o,w,tex){if(!o)return;gl.bindBuffer(gl.ARRAY_BUFFER,o.b);gl.enableVertexAttribArray(U.ap);gl.enableVertexAttribArray(U.ac);gl.enableVertexAttribArray(U.at);
 gl.vertexAttribPointer(U.ap,3,gl.FLOAT,false,36,0);gl.vertexAttribPointer(U.ac,4,gl.FLOAT,false,36,12);gl.vertexAttribPointer(U.at,2,gl.FLOAT,false,36,28);
 gl.uniformMatrix4fv(U.w,false,w||ID4);gl.uniform1f(U.ut,tex?1:0);if(tex){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(U.tx,0)}gl.drawArrays(gl.TRIANGLES,0,o.n)}
const ID4=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
function persp(f,as,n,fa){const t=1/Math.tan(f/2);return new Float32Array([t/as,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0])}
function look(e,c,u){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];let l=Math.hypot(...z);z=z.map(v=>v/l);let x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(...x);x=x.map(v=>v/l);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
 return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1])}
function model(x,y,z,ang,s){const c=Math.cos(-ang)*s,n=Math.sin(-ang)*s;return new Float32Array([c,0,-n,0,0,s,0,0,n,0,c,0,x,y,z,1])}
function trackGL(tr){if(glTrack&&glTrack.id===tr.id)return glTrack;const T=THEME[tr.th],img=tr.img,tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 const pot=v=>Math.min(4096,2**Math.round(Math.log2(v))),pc=document.createElement('canvas');pc.width=pot(img.c.width*1.4);pc.height=pot(img.c.height*1.4);const pg=pc.getContext('2d');pg.imageSmoothingEnabled=false;pg.drawImage(img.c,0,0,pc.width,pc.height);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,pc);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const x0=img.ox,z0=img.oy,x1=x0+img.c.width/HS,z1=z0+img.c.height/HS,g=Mb();quad(g,[x0,0,z0],[x0,0,z1],[x1,0,z1],[x1,0,z0],[1,1,1,1],[[0,0],[0,1],[1,1],[1,0]]);
 const bg=Mb(),[r,gg,b]=hexRGB(T.bg),E=30000;quad(bg,[-E,-.6,-E],[-E,-.6,E],[E,-.6,E],[E,-.6,-E],[r,gg,b,1]);
 // 벽 · 장식
 const st=Mb(),wc=hexRGB(T.wall),wt=hexRGB(shade(T.wall,40));for(const sg of [-1,1]){const d=tr.W/2+OFFW+6;for(let i=0;i<tr.n;i+=2){const j=(i+2)%tr.n,ax=tr.X[i]+(-tr.TY[i])*d*sg,az=tr.Y[i]+tr.TX[i]*d*sg,bx=tr.X[j]+(-tr.TY[j])*d*sg,bz=tr.Y[j]+tr.TX[j]*d*sg,h=(i/2|0)%2?10:12;
  quad(st,[ax,0,az],[bx,0,bz],[bx,h,bz],[ax,h,az],[...wc.map(v=>v*((i/2|0)%2?.85:1)),1]);const ox=(-tr.TY[i])*sg*5,oz=tr.TX[i]*sg*5;quad(st,[ax,h,az],[bx,h,bz],[bx+ox,h,bz+oz],[ax+ox,h,az+oz],[...wt,1])}}
 for(const [x,z,rr] of tr.decos){const k=1.5+rr*1.2,B=(a,b,c,d,e,f,h)=>box(st,x+a*k,b*k,z+c*k,x+d*k,e*k,z+f*k,h);
  if(T.deco==='tree'){B(-2,0,-2,2,9,2,'#6b4423');B(-9,9,-9,9,20,9,'#2f8a2a');B(-6,20,-6,6,27,6,'#4fb046')}
  else if(T.deco==='cactus'){B(-3,0,-3,3,26,3,'#3f8f3a');B(-10,8,-2,-3,12,2,'#3f8f3a');B(-10,12,-2,-7,20,2,'#3f8f3a');B(3,12,-2,9,16,2,'#3f8f3a');B(6,16,-2,9,22,2,'#3f8f3a')}
  else if(T.deco==='pine'){B(-2,0,-2,2,6,2,'#5b3a22');B(-10,6,-10,10,13,10,'#2c6a5a');B(-7,13,-7,7,20,7,'#2c6a5a');B(-4,20,-4,4,27,4,'#2c6a5a');B(-4,27,-4,4,29,4,'#ffffff');if(rr<.3)B(10,0,-3,15,8,2,'#9fe3ff')}
  else if(T.deco==='sakura'){B(-2,0,-2,2,9,2,'#6b4423');B(-9,9,-9,9,20,9,'#ffb8d2');B(-6,20,-6,6,27,6,'#ffd0e2')}
  else if(T.deco==='lolli'){B(-1,0,-1,1,22,1,'#ffffff');B(-8,20,-2,8,36,2,'#ff5aa8');B(-5,23,-2.4,5,33,2.4,'#ffe08a')}
  else if(T.deco==='tower'){const h=20+rr*16;B(-8,0,-8,8,h,8,'#2a2a4a');B(-8.5,h*.3,-8.5,8.5,h*.3+3,8.5,'#ff3ad0');B(-8.5,h*.6,-8.5,8.5,h*.6+3,8.5,'#3ad8ff');B(-8.5,h-2,-8.5,8.5,h+1,8.5,'#fff36b')}
  else if(T.deco==='palm'){B(-1.5,0,-1.5,1.5,26,1.5,'#8a5a2b');B(-12,25,-2,12,28,2,'#2f9a3a');B(-2,25,-12,2,28,12,'#3fb84a');B(-2,22,-2,2,25,2,'#6b4423')}
  else if(T.deco==='maple'){B(-2,0,-2,2,9,2,'#5b3a22');B(-9,9,-9,9,20,9,'#e8562a');B(-6,20,-6,6,27,6,'#ff8a2a')}
  else if(T.deco==='planet'){const y=10+rr*20;B(-8,y,-8,8,y+16,8,'#8a7aff');B(-14,y+7,-14,14,y+9,14,'#ffd23f')}
  else{B(-9,0,-8,9,10,8,'#4a3a48');B(-6,10,-5,6,15,5,'#5e4a5c');B(-2,15,-2,2,17,2,'#ff6a2a')}}
 // 길 가장자리 연석 (빨강·하양)
 for(const sg of [-1,1]){const d=tr.W/2+4;for(let i=0;i<tr.n;i+=2){const j=(i+2)%tr.n,ax=tr.X[i]+(-tr.TY[i])*d*sg,az=tr.Y[i]+tr.TX[i]*d*sg,bx=tr.X[j]+(-tr.TY[j])*d*sg,bz=tr.Y[j]+tr.TX[j]*d*sg,ox=(-tr.TY[i])*sg*9,oz=tr.TX[i]*sg*9,c=(i/2|0)%2?[1,1,1,1]:[.92,.2,.2,1];
  quad(st,[ax,2.2,az],[bx,2.2,bz],[bx+ox,2.2,bz+oz],[ax+ox,2.2,az+oz],c);quad(st,[ax,0,az],[bx,0,bz],[bx,2.2,bz],[ax,2.2,az],c.map((v,k)=>k<3?v*.75:v))}}
 // 부스터 발판 (도로 위로 살짝 올라온 빛나는 화살표)
 for(const pd of tr.pads){const i=pd.i,tx=tr.TX[i],tz=tr.TY[i],nx=-tz,nz=tx,cx0=tr.X[i]+nx*pd.lat,cz0=tr.Y[i]+nz*pd.lat,P=(a,b,h)=>[cx0+tx*a+nx*b,h,cz0+tz*a+nz*b];
  quad(st,P(-34,-34,.6),P(34,-34,.6),P(34,34,.6),P(-34,34,.6),[.16,.12,.3,1]);
  for(let c=0;c<3;c++){const a0=-24+c*18,col=c===2?[1,1,.55,1]:[1,.62,.12,1];for(const sgn of [-1,1]){quad(st,P(a0,0,1.2),P(a0+10,0,1.2),P(a0,26*sgn,1.2),P(a0-10,26*sgn,1.2),col)}}}
 // 출발 아치
 {const i=0,nx=-tr.TY[i],nz=tr.TX[i],w=tr.W/2+20,ax=tr.X[i]+nx*w,az=tr.Y[i]+nz*w,bx=tr.X[i]-nx*w,bz=tr.Y[i]-nz*w;box(st,ax-4,0,az-4,ax+4,46,az+4,'#e8e8f0');box(st,bx-4,0,bz-4,bx+4,46,bz+4,'#e8e8f0');
  for(let k=0;k<=20;k++){const u=k/20,x=ax+(bx-ax)*u,z=az+(bz-az)*u;box(st,x-4,40,z-4,x+4,48,z+4,k%2?'#14162c':'#fafafa')}}
 glTrack={id:tr.id,tex,g:upload(g),bg:upload(bg),st:upload(st),sky:hexRGB(SKY[tr.th])};return glTrack}
function kartMesh(id,dc){const key='k'+id+'|'+decoKey(dc);if(MESH[key])return MESH[key];const k=kartCols(id,dc),m=Mb();
 for(const [x0,z0] of [[-13,-12],[6,-12],[-13,7],[6,7]]){box(m,x0,1,z0,x0+7,7,z0+5,k.w);if(k.wk==='kw_star'){box(m,x0+2,3,z0<0?z0-.3:z0+5,x0+5,5,z0<0?z0:z0+5.3,'#ffffff')}else if(k.wk==='kw_flame'){box(m,x0+1,6,z0<0?z0-.3:z0+5,x0+6,8,z0<0?z0:z0+5.3,'#ffe066')}else if(k.wk==='kw_gold'){box(m,x0+2,3,z0<0?z0-.3:z0+5,x0+5,5,z0<0?z0:z0+5.3,'#fff6b0')}}
 box(m,-15,3,-8,15,8,8,k.c2);box(m,-13,8,-7,12,10,7,k.c);box(m,9,3,-7,17,7,7,k.c);box(m,15,4,-5,18,6,-2,'#ffffff');box(m,15,4,2,18,6,5,'#ffffff');
 if(k.rb)RAINBOW.forEach((c,i)=>box(m,-13+i*3.6,10,-7.2,-13+(i+1)*3.6,10.4,7.2,c));
 box(m,-17,8,-8,-13,13,8,k.c2);if(id==='gold'||id==='crystal')box(m,-17,13,-9,-13,14,9,'#ffffff');
 if(k.f){box(m,-16.5,10,-1,-15.5,34,1,'#e8e8f0');box(m,-16.8,23,1,-15.2,33,13,k.f.bg);box(m,-17,25.5,4.5,-15,30.5,9.5,k.f.fg)}
 return MESH[key]=upload(m)}
function headMesh(col){const key='h'+col;if(MESH[key])return MESH[key];const m=Mb();box(m,-7,10,-6,5,21,6,col);box(m,4,15,-4,5.2,17,-2,'#22243a');box(m,4,15,2,5.2,17,4,'#22243a');box(m,4,13,-5,5.1,14,-3,'#ff9ab0');box(m,4,13,3,5.1,14,5,'#ff9ab0');
 box(m,-2,21,-1,1,24,1,'#4cc96a');box(m,-1,23,-4,2,25,4,'#6fe08a');return MESH[key]=upload(m)}
function petMesh(id){if(MESH['p'+id])return MESH['p'+id];const a=PET_ART[id],m=Mb(),s=1.6,h=a.length,w=a[0].length;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=a[j][i];if(ch==='.')continue;const x=(i-w/2)*s,y=(h-j)*s;box(m,x,y,-2.4,x+s,y+s,2.4,PET_COL[ch])}return MESH['p'+id]=upload(m)}
function iboxMesh(){if(MESH.ib)return MESH.ib;const m=Mb();box(m,-7,0,-7,7,14,7,'#ff9a2a');box(m,-7.4,4.5,-7.4,7.4,9.5,7.4,'#ffe066');box(m,-2,14,-2,2,15,2,'#ffffff');return MESH.ib=upload(m)}
function nanaMesh(){if(MESH.nn)return MESH.nn;const m=Mb();box(m,-6,0,-2,6,3,2,'#ffd23f');box(m,4,1.5,-1.6,8,5,1.6,'#ffd23f');box(m,-8,1.5,-1.6,-4,5,1.6,'#ffd23f');box(m,7,4,-1,9,6,1,'#6b4423');return MESH.nn=upload(m)}
function bombMesh(){if(MESH.bm)return MESH.bm;const m=Mb();box(m,-5,-5,-5,5,5,5,'#4d9bff');box(m,-3,-3,-5.6,3,3,5.6,'#9ad7ff');box(m,-1,5,-1,1,8,1,'#3a3a48');return MESH.bm=upload(m)}
function dropMesh(c){const k='dr'+c;if(MESH[k])return MESH[k];const m=Mb();box(m,-2,-2,-2,2,2,2,c);return MESH[k]=upload(m)}
function markMesh(){if(MESH.mk)return MESH.mk;const m=Mb();box(m,-3,.15,-11,3,.35,-7,'#2a2a34');box(m,-3,.15,7,3,.35,11,'#2a2a34');return MESH.mk=upload(m)}
function cubeMesh(){if(MESH.cube)return MESH.cube;const m=Mb();box(m,-.5,0,-.5,.5,1,.5,'#ffffff');return MESH.cube=upload(m)}
function flameMesh(){if(MESH.fl)return MESH.fl;const m=Mb();box(m,-28,4,-4,-17,8,-1,'#ffe066');box(m,-28,4,1,-17,8,4,'#ffe066');box(m,-24,5,-2,-17,7,2,'#ff7a1a');return MESH.fl=upload(m)}
let camD=70;
function draw(){const t=raceT(),me=S.me,tr=S.tr;const sp=Math.hypot(me.vx,me.vy);
 let da=me.ang-camA;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;camA+=da*Math.min(1,.09);camX=me.x;camY=me.y;
 const q=Math.min(1,dpr)*.6,W=Math.round(VW*q),H=Math.round(VH*q);if(glW!==W||glH!==H){glc.width=W;glc.height=H;glW=W;glH=H}
 const G3=trackGL(tr);gl.viewport(0,0,W,H);gl.clearColor(G3.sky[0],G3.sky[1],G3.sky[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const land=VW>VH,want=(land?84:96)+Math.min(1,sp/VMAX)*18+(me.boostT>0?10:0);camD+=(want-camD)*.08;const sh=shake>0?(Math.random()-.5)*3:0;
 const ca=camA,ex=me.x-Math.cos(ca)*camD,ez=me.y-Math.sin(ca)*camD,eye=[ex+sh,land?50:60,ez],ctr=[me.x+Math.cos(ca)*130,0,me.y+Math.sin(ca)*130];
 const PV=mul(persp((land?64:78)*Math.PI/180,W/H,4,5200),look(eye,ctr,[0,1,0]));gl.useProgram(PR);gl.uniformMatrix4fv(U.m,false,PV);gl.uniform3f(U.fog,G3.sky[0],G3.sky[1],G3.sky[2]);gl.uniform1f(U.fn,1500);gl.uniform1f(U.ff,3600);
 drawMesh(G3.bg,null,null);drawMesh(G3.g,null,G3.tex);drawMesh(G3.st,null,null);
 for(const k of S.list){if(k!==me&&Math.hypot(k.x-eye[0],k.y-eye[2])<40)continue;const m=model(k.x,0,k.y,k.ang+(k.drift?.38*Math.sign(k.lastSteer||0):0)+(k.spin>0?k.spin*14:0),1.25);drawMesh(kartMesh(k.kart,k.deco),m);drawMesh(headMesh(k.body||'#fff4e2'),m);
  if(k.boostT>0&&Math.floor(t*20)%2===0)drawMesh(flameMesh(),m);
  if(k.pet){drawMesh(petMesh(k.pet),model(k.px,2+Math.abs(Math.sin(t*6+k.x*.01))*2,k.py,ca+Math.PI/2,.95))}}
 // 아이템 상자 · 바나나 · 물폭탄 · 고스트
 for(const b of tr.ibox){if(t-b.t<3)continue;drawMesh(iboxMesh(),model(b.x,5+Math.sin(t*3+b.i)*2,b.y,t*1.6+b.lat*.01,1))}
 for(const b of S.nanas)if(!b.gone)drawMesh(nanaMesh(),model(b.x,0,b.y,b.x*.01,1.3));
 for(const f of S.fx){if(f.k==='bomb'&&f.tq){const u=Math.min(1,f.t/.45),x=f.x+(f.tq.x-f.x)*u,y=f.y+(f.tq.y-f.y)*u;drawMesh(bombMesh(),model(x,10+Math.sin(u*Math.PI)*44,y,t*7,1))}
  else if(f.k==='splash'&&f.t<.8){for(let i=0;i<8;i++){const a=i*.785,r=6+f.t*46;drawMesh(dropMesh(f.c==='bomb'?'#5ab8ff':'#ffd23f'),model(f.x+Math.cos(a)*r,4+Math.sin(f.t*4)*14,f.y+Math.sin(a)*r,a,1))}}}
 {const gp=S.ghost&&ghostPos(t);if(gp&&!S.spec){gl.enable(gl.BLEND);gl.depthMask(false);gl.uniform1f(U.ua,.4);const m=model(gp.x,0,gp.y,gp.ang,1.25);drawMesh(kartMesh(S.ghost.k||'basic',S.ghost.d),m);drawMesh(headMesh('#cfe8ff'),m);gl.uniform1f(U.ua,1);gl.depthMask(true);gl.disable(gl.BLEND)}}
 for(const f of S.fx){if(f.k==='smoke'){const s=3+f.t*10;drawMesh(cubeMesh(),model(f.x,1+f.t*6,f.y,0,s))}else if(f.k==='mark')drawMesh(markMesh(),model(f.x,0,f.y,f.a,1))}
 // 2D 화면 (이름표 · 정보)
 cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.setTransform(dpr,0,0,dpr,0,0);cx.font='700 11px Galmuri11,system-ui,sans-serif';cx.textAlign='center';
 for(const k of S.list){if(k===me)continue;const P4=[k.x,34,k.y,1],o=[0,0,0,0];for(let i=0;i<4;i++)o[i]=PV[i]*P4[0]+PV[4+i]*P4[1]+PV[8+i]*P4[2]+PV[12+i];if(o[3]<=1)continue;
  const x=(o[0]/o[3]*.5+.5)*VW,y=(1-(o[1]/o[3]*.5+.5))*VH;if(x<-40||x>VW+40||y<-20||y>VH)continue;const nm=k.name+(k.fin!=null?` · ${k.place}등`:''),w=cx.measureText(nm).width+8;
  px('rgba(20,22,44,.72)',x-w/2,y-12,w,15);cx.fillStyle='#fff';cx.fillText(nm,x,y-1)}
 hud(t);extraHud(t)}
function extraHud(t){const sat=window.__sat||0;
 if(S.spec){const n=S.me&&S.me.remote?S.me.name:'기다리는 중…';$('ktSpecN').textContent='관전 중 · '+n}
 if(S.ghost&&!S.spec){const gp=ghostPos(t);txt(`${S.fName?S.fName+'님 ':''}고스트 ${fmt(S.ghost.t)}`,14,VH-(VW>VH?150:220),12,'#bfe3ff')}}
function txt(s,x,y,size,col,al){cx.font=`700 ${size}px Galmuri11,system-ui,sans-serif`;cx.textAlign=al||'left';cx.lineWidth=Math.max(3,size/5);cx.strokeStyle='#14162c';cx.strokeText(s,x,y);cx.fillStyle=col||'#fff';cx.fillText(s,x,y)}
function rankList(){return[...S.list].sort((a,b)=>(a.fin!=null)!==(b.fin!=null)?(a.fin!=null?-1:1):a.fin!=null?a.fin-b.fin:b.prog-a.prog)}
function hud(t){const me=S.me,tr=S.tr,sat=window.__sat||0,top=10+sat,land=VW>VH;
 const rk=rankList().indexOf(me)+1;
 txt(me.fin!=null?`${me.place}등 골인`:`${rk}`,14,top+34,34,'#ffe08a');if(me.fin==null)txt(`/ ${S.list.length}`,14+cx.measureText(String(rk)).width+6,top+34,16,'#fff');
 txt(`바퀴 ${Math.min(S.laps,Math.max(1,me.lap))} / ${S.laps}`,14,top+56,14,'#fff');txt(fmt(me.fin!=null?me.fin:Math.max(0,t)),14,top+76,14,'#d9e8ff');
 // 미니맵
 const mm=land?118:96,mx0=14,my0=top+88,[bx0,by0,bx1,by1]=tr.box,ms=Math.min(mm/(bx1-bx0),mm/(by1-by0));
 px('rgba(14,16,34,.55)',mx0-4,my0-4,(bx1-bx0)*ms+8,(by1-by0)*ms+8);cx.fillStyle='rgba(255,255,255,.75)';
 for(let i=0;i<tr.n;i+=3)cx.fillRect(Math.round(mx0+(tr.X[i]-bx0)*ms),Math.round(my0+(tr.Y[i]-by0)*ms),2,2);
 px('#ffffff',mx0+(tr.X[0]-bx0)*ms-2,my0+(tr.Y[0]-by0)*ms-2,5,5);
 for(const q of S.list){const x=mx0+(q.x-bx0)*ms,y=my0+(q.y-by0)*ms;px('#14162c',x-3,y-3,7,7);px(q.me?'#ffd23f':kartOf(q.kart).c,x-2,y-2,5,5)}
 // 속도 · 게이지 · 부스터
 const sp=Math.round(Math.max(0,me.vx*Math.cos(me.ang)+me.vy*Math.sin(me.ang))*.42);
 const gw=Math.min(240,VW*.42),gx=(VW-gw)/2,gy=VH-(land?34:212)-(window.__sb||0);
 px('rgba(14,16,34,.7)',gx-6,gy-8,gw+12,26);px('#2e3350',gx,gy,gw,10);px(me.boostT>0?'#ffe066':'#4fd0ff',gx,gy,gw*Math.min(1,me.gauge/100),10);px('rgba(255,255,255,.35)',gx,gy,gw*Math.min(1,me.gauge/100),3);
 txt('드리프트 게이지',gx+gw/2,gy-12,11,'#cfe6ff','center');
 for(let k=0;k<me.stat.slots;k++){const x=gx+gw+14+k*30,y=gy-10;px('rgba(14,16,34,.75)',x,y,26,26);if(k<me.boosts){px('#ff7a1a',x+4,y+4,18,18);px('#ffe066',x+8,y+7,10,12);px('#ffffff',x+11,y+9,4,4)}else px('#3a3f5c',x+4,y+4,18,18)}
 txt(`${sp}`,gx-14,gy+10,22,me.boostT>0?'#ffe066':'#fff','right');txt('km/h',gx-14,gy+22,9,'#cfe6ff','right');
 // 출발 신호
 if(t<0){const n=Math.ceil(-t);if(!S.gOnly)G.VS.tick(S,-t,n,S.list);const s=n>3?'준비':String(n);txt(s,VW/2,VH*.38,72,n>3?'#fff':'#ffe08a','center');if(S.lastBeep!==n&&n<=3){S.lastBeep=n;sfx('beep')}
  if(n<=1)txt('출발 순간 부스터 버튼을 누르면 출발 부스터!',VW/2,VH*.38+34,13,'#fff','center')}
 else if(t<1){txt('출발!',VW/2,VH*.38,64,'#7dff8a','center');if(!S.goBeep){S.goBeep=1;sfx('go')}}
 if(S.retire&&me.fin==null&&t<S.retire){txt(`${Math.ceil(S.retire-t)}초 안에 들어와요!`,VW/2,VH*.24,20,'#ff8a8a','center')}
 if(S.banner)txt(S.banner.a,VW/2,VH*.3,36,'#ffe08a','center');
 let fy=VH*.46;for(const f of S.fx)if(f.k==='txt'){cx.globalAlpha=Math.max(0,1-f.t);txt(f.s,VW/2,fy-f.t*30,22,'#fff36b','center');cx.globalAlpha=1;fy+=26}
 const bb=$('ktBoost');if(bb){bb.classList.toggle('cool',me.boosts<=0);bb.querySelector('b').textContent=me.boosts}
 $('ktDrift').classList.toggle('on',me.drift)}

// ---------------- 진행 ----------------
// ---------------- 아이템 상자 · 바나나 · 물폭탄 · 순간 부스터 ----------------
const ITEMN={banana:'바나나',bomb:'물폭탄',boost:'순간 부스터'};
function itemBtn(){const b=$('ktItem');if(!b||!S)return;const it=S.me&&S.me.item;b.classList.toggle('empty',!it);b.querySelector('span').textContent=it?ITEMN[it]:'아이템';b.style.display=S.spec?'none':''}
function giveItem(q){const L=rankList(),pl=L.indexOf(q)+1,n=L.length,r=Math.random();
 q.item=pl>n*.6?(r<.45?'boost':r<.75?'bomb':'banana'):pl===1?(r<.6?'banana':r<.8?'bomb':'boost'):(r<.34?'banana':r<.67?'bomb':'boost');q.itemT=1+Math.random()*3;if(q.me){fxText(ITEMN[q.item]+' 획득!');sfx('get');itemBtn()}}
function boxStep(t){for(const b of S.tr.ibox){if(t-b.t<3)continue;for(const q of S.list){if(q.fin!=null)continue;if(Math.hypot(q.x-b.x,q.y-b.y)<24){b.t=t;if(!q.remote&&!q.item)giveItem(q);break}}}}
function bombTarget(q){const L=rankList().filter(o=>o.fin==null);const i=L.indexOf(q);return i>0?L[i-1]:null}
function hitKart(q,why){if(!q||q.fin!=null||q.spin>0)return;q.spin=why==='bomb'?1.1:.9;q.drift=false;S.fx.push({k:'splash',x:q.x,y:q.y,t:0,c:why});if(q.me){G.vib(why==='bomb'?[80,40,80]:120);fxText(why==='bomb'?'물폭탄에 맞았어요!':'바나나에 미끄러졌어요!');shake=.3;sfx('drift')}}
function useItem(q){if(!q||!q.item||q.fin!=null||raceT()<0)return;const it=q.item;q.item=null;if(q.me)itemBtn();const t=raceT();
 if(it==='boost'){q.boostT=Math.max(q.boostT,1.3);if(q.me){fxText('순간 부스터!');sfx('boost');shake=.12}}
 else if(it==='banana'){const b={id:(q.me?(MP.me||'me'):(q.pid||q.name))+':'+(++S.nSeq),x:q.x-Math.cos(q.ang)*30,y:q.y-Math.sin(q.ang)*30,t};S.nanas.push(b);if(q.me||(MP.host&&q.bot))S.myNanas=[...S.myNanas,b].slice(-6);if(q.me)fxText('바나나 설치!')}
 else if(it==='bomb'){const tg=bombTarget(q);if(!tg){if(q.me)fxText('앞에 아무도 없어요');return}S.fx.push({k:'bomb',x:q.x,y:q.y,tq:tg,t:0});if(q.me)fxText(`${tg.name}에게 물폭탄!`);
  if(!tg.remote)setTimeout(()=>{if(running)hitKart(tg,'bomb')},450);else if(MP.on&&tg.pid){S.hbSeq++;S.hb=[S.hbSeq,tg.pid]}}}
function nanaStep(t){S.nanas=S.nanas.filter(b=>t-b.t<45&&!b.gone);for(const b of S.nanas){if(t-b.t<.4)continue;for(const q of S.list){if(q.remote||q.fin!=null)continue;if(Math.hypot(q.x-b.x,q.y-b.y)<18){b.gone=true;S.nanaHit=[...S.nanaHit,b.id].slice(-8);hitKart(q,'banana');break}}}}
// ---------------- 고스트 레이스 (혼자 달릴 때 내 최고 기록과 같이 달려요) ----------------
let ghostOn=true;
const ghostKey=(id,laps)=>'mochi_ghost_'+id+'_'+laps;
function ghostLoad(id,laps){try{const g=JSON.parse(localStorage.getItem(ghostKey(id,laps))||'null');return g&&Array.isArray(g.p)&&g.p.length>5?g:null}catch(e){return null}}
function ghostSave(t){if(!S||S.mp||S.spec||!S.gRec)return;const old=ghostLoad(S.tr.id,S.laps);if(old&&old.t<=t){fxText(`고스트 기록 ${fmt(old.t)}에 ${(t-old.t).toFixed(2)}초 졌어요`);return}
 try{localStorage.setItem(ghostKey(S.tr.id,S.laps),JSON.stringify({t,p:S.gRec,k:S.me.kart,d:S.me.deco}));ghostUp(S.tr.id,S.laps,{t,p:S.gRec,k:S.me.kart,d:S.me.deco});setTimeout(()=>fxText(old?`고스트 기록 갱신! ${(old.t-t).toFixed(2)}초 빨라졌어요`:'고스트 기록을 저장했어요!'),1200)}catch(e){}}
// 고스트를 계정(서버)에도 저장해서 다른 기기에서도 같이 써요
const ghRemote=()=>typeof canRec==='function'&&canRec();
function ghostUp(id,laps,g){if(!ghRemote())return;api0('/api/ghost/save',{id:G.account.id,key:G.account.key,k:(id+'_'+laps).toLowerCase().replace(/[^a-z0-9_]/g,''),t:g.t,p:g.p,kt:g.k,dc:g.d},20000).catch(()=>{})}
let ghSynced=0;async function ghostSync(cb){if(!ghRemote()||Date.now()-ghSynced<20000)return;ghSynced=Date.now();const acc={id:G.account.id,key:G.account.key};
 try{const times=await api0('/api/ghost/times',acc);for(const tr of TRACKS)for(let L=1;L<=10;L++){const k=(tr.id+'_'+L).toLowerCase().replace(/[^a-z0-9_]/g,''),st=times[k];if(st==null)continue;const loc=ghostLoad(tr.id,L);
   if(!loc||st<loc.t-.0005){const g=await api0('/api/ghost/get',{...acc,k});if(g&&Array.isArray(g.p)){try{localStorage.setItem(ghostKey(tr.id,L),JSON.stringify({t:g.t,p:g.p,k:g.k,d:g.d}))}catch(e){}}}
   else if(loc.t<st-.0005)ghostUp(tr.id,L,loc)}
  for(const tr of TRACKS)for(let L=1;L<=10;L++){const k=(tr.id+'_'+L).toLowerCase().replace(/[^a-z0-9_]/g,'');if(times[k]==null){const loc=ghostLoad(tr.id,L);if(loc)ghostUp(tr.id,L,loc)}}
  if(cb)cb()}catch(e){ghSynced=0;G.ghErr=String(e)}}
G.ghostSync=ghostSync;
function ghostRec(t){if(!S.gRec||S.me.fin!=null||t<0)return;const k=Math.floor(t*10);if(k<S.gRec.length)return;const q=S.me;while(S.gRec.length<=k)S.gRec.push([Math.round(q.x),Math.round(q.y),Math.round(q.ang*100)])}
function ghostPos(t){const g=S.ghost;if(!g||t<0)return null;const f=t*10,i=Math.floor(f),p=g.p;if(i>=p.length-1)return{x:p[p.length-1][0],y:p[p.length-1][1],ang:p[p.length-1][2]/100,done:true};const a=p[i],b=p[i+1],u=f-i;let da=(b[2]-a[2])/100;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;return{x:a[0]+(b[0]-a[0])*u,y:a[1]+(b[1]-a[1])*u,ang:a[2]/100+da*u}}
function step(dt){const t=raceT();if(!S.st)S.t+=dt;shake=Math.max(0,shake-dt);if(S.banner){S.banner.t-=dt;if(S.banner.t<=0)S.banner=null}
 for(const f of S.fx)f.t+=dt;S.fx=S.fx.filter(f=>f.t<(f.k==='smoke'?.6:f.k==='mark'?3:1.1));if(S.fx.length>500)S.fx=S.fx.filter(f=>f.k!=='mark'||f.t<1.2);
 if(t<0){myInput();return}
 if(!S.started){S.started=true;for(const q of S.list){if(q.remote)continue;if(q.startB||q.stat.start){q.boostT=Math.max(q.boostT,1.1);if(q.me)fxText('출발 부스터!')}}}
 for(const q of S.list){if(q.remote){if(q.tx!=null){const k=Math.min(1,dt*10);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;let d=q.ta-q.ang;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;q.ang+=d*k;
    q.px+=(q.x-Math.cos(q.ang)*26-Math.sin(q.ang)*17-q.px)*Math.min(1,dt*6);q.py+=(q.y-Math.sin(q.ang)*26+Math.cos(q.ang)*17-q.py)*Math.min(1,dt*6)}continue}
  stepKart(q,q.me&&!window.__ktAuto?myInput():botInput(q,t),dt,t);
  if(q.drift){S.fx.push({k:'mark',x:q.x-Math.cos(q.ang)*16,y:q.y-Math.sin(q.ang)*16,a:q.ang,t:0})}
  if(q.drift&&Math.random()<dt*30)S.fx.push({k:'smoke',x:q.x-Math.cos(q.ang)*14+(Math.random()-.5)*10,y:q.y-Math.sin(q.ang)*14+(Math.random()-.5)*10,t:0})}
 boxStep(t);nanaStep(t);for(const q of S.list)if(q.bot&&!q.remote&&q.item){q.itemT-=dt;if(q.itemT<=0)useItem(q)}if(S.gRec)ghostRec(t);
 collide();
 if(!S.res){const all=S.list.every(q=>q.fin!=null||q.gone);if(all||(S.retire&&t>S.retire)||t>900){S.res=true;setTimeout(results,all?1500:300)}}}
function results(){if(!running)return;const list=rankList(),me=S.me,n=list.length,pl=list.indexOf(me)+1,tr=S.tr;if((G.comp&&G.comp.is('kart'))&&!S.spec){if(me.fin!=null&&G.rec&&S.laps===tr.laps)G.rec(tr.id,me.fin);const sec=list[1];G.comp.report('kart',{place:me.fin!=null?pl:n,n,gap:pl===1&&me.fin!=null?+(((sec&&sec.fin!=null?sec.fin:me.fin+15)-me.fin)).toFixed(2):0,t:me.fin||0});return}
 if(S.spec){const rows=list.map((q,i)=>`<div class="q"><b>${i+1}등</b> · ${esc(q.name)} <span style="float:right">${q.fin!=null?fmt(q.fin):'리타이어'}</span></div>`).join('');openPanel('ktres',`${TRACKS[S.tk].nm} 결과 (관전)`,`<div class="rcres">${rows}</div><div class="btns"><button class="pb main" id="ktBack">광장으로</button></div>`,p=>{p.querySelector('#ktBack').onclick=()=>{closePanel();stop()}});return}
 if(me.fin!=null&&G.rec&&S.laps===tr.laps)G.rec(tr.id,me.fin);if(G.earn)G.earn('kart',pl,n);
 const gt=S.gOnly&&S.ghost?S.ghost.t:null,gWin=gt!=null&&me.fin!=null&&me.fin<gt;
 const rows=S.gOnly?(gt!=null?[[me.name+' (나)',me.fin],[S.fName?`고스트 (${S.fName}님 최고 기록)`:'고스트 (내 최고 기록)',gt]].sort((a,b)=>(a[1]==null?1e9:a[1])-(b[1]==null?1e9:b[1])):[[me.name+' (나)',me.fin]]).map((r,i)=>`<div class="q"><b>${i+1}등</b> · ${esc(r[0])} <span style="float:right">${r[1]!=null?fmt(r[1]):'리타이어'}</span></div>`).join('')
  :list.map((q,i)=>`<div class="q"><b>${i+1}등</b> · ${esc(q.name)}${q.me?' (나)':''} <span style="float:right">${q.fin!=null?fmt(q.fin):'리타이어'}</span></div>`).join('');
 const head=S.gOnly?(me.fin==null?'리타이어':gt==null?'첫 고스트 기록!':gWin?`${S.fName?S.fName+'님 ':''}고스트를 이겼어요! (${(gt-me.fin).toFixed(2)}초 빨라요)`:`${S.fName?S.fName+'님 ':''}고스트에게 졌어요 (${(me.fin-gt).toFixed(2)}초 느려요)`):me.fin==null?'리타이어':pl===1?'우승!':pl+'등';
 openPanel('ktres',`${TRACKS[S.tk].nm} 결과${S.gOnly?(S.fName?' · 친구 고스트 대결':' · 고스트 대결'):''}`,`<p class="txt" style="font-size:${S.gOnly?18:22}px;text-align:center;color:#ffe08a;margin:4px 0">${head}</p><div class="rcres">${rows}</div>
 <div class="btns">${MP.on?'':'<button class="pb main" id="ktAgain">다시 달리기</button><button class="pb" id="ktOther">다른 코스</button>'}<button class="pb${MP.on?' main':''}" id="ktBack">광장으로</button></div>`,
  p=>{const a=p.querySelector('#ktAgain');if(a)a.onclick=()=>{closePanel();const lp=S.laps;const go=S.gOnly,op=S.opt;stop(true);start(S.tk,null,lp,op&&op.fGhost?op:go?{ghostOnly:true}:null)};const o=p.querySelector('#ktOther');if(o)o.onclick=()=>{closePanel();backToLobby()};p.querySelector('#ktBack').onclick=()=>{closePanel();stop()}})}
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{if(!G.paused||MP.on){const n=window.__ktSpeed||1;for(let i=0;i<n;i++)step(dt)}mpTick(dt);draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}

// ---------------- 온라인 ----------------
function mpSetup(mp){Object.assign(MP,{on:false,host:false,room:null,hostPeer:'',me:'',peers:new Map(),unsub:null,sendT:0});if(!mp)return;
 Object.assign(MP,{on:true,host:mp.host,room:mp.room,hostPeer:mp.hostPeer,me:mp.me});
 MP.unsub=MP.room.onPeers(ch=>{G.peerLooks(ch);for(const p of ch.left){const q=MP.peers.get(p.peer);if(q){q.gone=true;MP.peers.delete(p.peer);S.list=S.list.filter(r=>r!==q)}if(!MP.host&&p.peer===MP.hostPeer&&!S.st)showDialog('레이스가 끝났어요','방장이 나가서 출발하지 못했어요.',[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}])}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;mpPeer(p)}},()=>{})}
function mpPeer(p){const s=p.presence||{},a=s.kt;if(!a)return;let q=MP.peers.get(p.peer);
 if(!q){const g=grid(S.tr,(Array.isArray(MP.mem)?MP.mem.indexOf(p.peer):S.list.length)%8);q=newKart({...g,name:clean(s.n)||'모찌',remote:true,kart:'basic',body:'#e3f0ff',stat:statOf('basic','')});q.px=q.x;q.py=q.y;MP.peers.set(p.peer,q);S.list.push(q)}
 q.name=clean(s.n)||'모찌';q.pid=p.peer;q.kart=KARTS.some(k=>k.id===a.k)?a.k:'basic';q.pet=PET_ART[a.pt]?a.pt:'';q.deco=Array.isArray(a.dc)?{kc:KD[a.dc[0]]?a.dc[0]:'',kw:KD[a.dc[1]]?a.dc[1]:'',kf:KD[a.dc[2]]?a.dc[2]:''}:null;q.spin=a.sp?.3:0;
 if(S.spec&&(!S.me||!S.me.remote))S.me=q;
 if(Array.isArray(a.nb)){q.seenN=q.seenN||new Set();for(const b of a.nb){if(!Array.isArray(b)||q.seenN.has(b[0]))continue;q.seenN.add(b[0]);if(!S.nanas.some(x=>x.id===b[0]))S.nanas.push({id:String(b[0]),x:+b[1]||0,y:+b[2]||0,t:raceT()-.5})}}
 if(Array.isArray(a.nh))for(const id of a.nh){const b=S.nanas.find(x=>x.id===id);if(b)b.gone=true}
 if(Array.isArray(a.hb)&&a.hb[0]!==q.hbSeen){const first=q.hbSeen===undefined;q.hbSeen=a.hb[0];if(!first){const tid=String(a.hb[1]||'');let tg=null;if(tid===MP.me&&!S.spec)tg=S.me;else if(MP.host&&/^b\d$/.test(tid))tg=S.bots[+tid.slice(1)];if(tg)hitKart(tg,'bomb');else{const o=S.list.find(x=>x.pid===tid);if(o)S.fx.push({k:'splash',x:o.x,y:o.y,t:0,c:'bomb'})}}}
 if(Array.isArray(a.p)){q.tx=+a.p[0];q.ty=+a.p[1];q.ta=(+a.p[2]||0)/100;if(Math.hypot(q.tx-q.x,q.ty-q.y)>300){q.x=q.tx;q.y=q.ty;q.ang=q.ta}}
 q.prog=+a.g||0;q.boostT=a.b?.2:0;q.drift=!!a.d;q.lap=+a.l||0;
 if(a.f!=null&&q.fin==null){q.fin=+a.f;S.finN++;q.place=S.finN;if(S.finN===1&&!S.retire)S.retire=q.fin+15}
 if(!MP.host&&p.peer===MP.hostPeer&&a.st&&!S.st){S.st=+a.st}
 if(!MP.host&&p.peer===MP.hostPeer&&Array.isArray(a.bt))a.bt.forEach((v,i)=>{const b=S.bots[i];if(!b||!Array.isArray(v))return;b.tx=+v[0];b.ty=+v[1];b.ta=(+v[2]||0)/100;b.prog=+v[3]||0;b.boostT=v[5]?.2:0;b.drift=!!v[6];if(+v[4]>=0&&b.fin==null){b.fin=v[4]/100;S.finN++;b.place=S.finN;if(S.finN===1&&!S.retire)S.retire=b.fin+15}})}
function mpTick(dt){if(!MP.on)return;MP.sendT-=dt;if(MP.sendT>0)return;MP.sendT=.08;const q=S.me;
 if(S.spec)return;const kt={p:[Math.round(q.x),Math.round(q.y),Math.round(q.ang*100)],g:Math.round(q.prog),l:q.lap,b:q.boostT>0?1:0,d:q.drift?1:0,k:q.kart,pt:q.pet||'',dc:[q.deco&&q.deco.kc||'',q.deco&&q.deco.kw||'',q.deco&&q.deco.kf||''],sp:q.spin>0?1:0};if(S.myNanas.length)kt.nb=S.myNanas.filter(b=>!b.gone).map(b=>[b.id,Math.round(b.x),Math.round(b.y)]);if(S.nanaHit.length)kt.nh=S.nanaHit;if(S.hb)kt.hb=S.hb;if(q.fin!=null)kt.f=Math.round(q.fin*100)/100;
 if(MP.host){kt.st=S.st;kt.tk=S.tk;if(S.bots.length)kt.bt=S.bots.map(b=>[Math.round(b.x),Math.round(b.y),Math.round(b.ang*100),Math.round(b.prog),b.fin!=null?Math.round(b.fin*100):-1,b.boostT>0?1:0,b.drift?1:0])}MP.room.presence({n:G.settings.nick||'모찌',...G.myLook(),kt}).catch(()=>{})}

// ---------------- 입장 · 코스 고르기 · 방 ----------------
const LB={mode:null,n:0,code:'',hostPeer:'',timer:0};let pickTk=0,fillBots=true,pickLaps=0;const lapsOf=tk=>pickLaps||TRACKS[tk].laps;
const lobbyOn=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
const lobbyMe=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
const lobbyPeers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
const lobbySet=v=>{if(NET.room)NET.room.presence({kq:v}).catch(()=>{})};
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
// ---- 친구 고스트: 다른 사람의 최고 기록 고스트와 달려요 ----
const ghK=(id,laps)=>(id+'_'+laps).toLowerCase().replace(/[^a-z0-9_]/g,'');
async function openFriendGhost(){if(!ghRemote()){if(G.needRender&&NET.mode!=='ws')G.needRender('친구 고스트');else toast('친구 고스트는 로그인하면 쓸 수 있어요');return}
 const tr=TRACKS[pickTk],L=lapsOf(pickTk),k=ghK(tr.id,L),acc={id:G.account.id,key:G.account.key};
 const run=async nick=>{try{const g=await api('/api/ghost/of',{...acc,k,nick});if(!g||!Array.isArray(g.p)){toast('고스트를 불러오지 못했어요');return}closePanel();setTimeout(()=>{start(pickTk,null,L,{ghostOnly:true,fGhost:{nick:g.nick,g:{t:g.t,p:g.p,k:g.k,d:g.d}}});toast(`${g.nick}님 고스트(${fmt(g.t)})와 달려요!`)},50)}catch(e){toast({nouser:'그 닉네임을 찾지 못했어요',noghost:'그 친구는 이 코스·바퀴 수 고스트가 없어요'}[e.code]||'고스트를 불러오지 못했어요')}};
 openPanel('ktfg',`친구 고스트 · ${tr.nm} ${L}바퀴`,`<p class="txt">친구의 최고 기록이 반투명 카트로 같이 달려요. 같은 코스·같은 바퀴 수의 고스트만 나와요.</p>
 <div class="seg" style="display:flex;gap:6px"><input id="fgNick" class="tin" maxlength="10" placeholder="친구 닉네임" style="flex:1;min-width:0"><button class="pb main" id="fgGo">찾아서 달리기</button></div>
 <div class="sec">이 코스 고스트 순위</div><div id="fgList"><p class="txt" style="opacity:.7">불러오는 중…</p></div><button class="pb" id="fgBack" style="width:100%;margin-top:10px">◀ 카트 대기실로</button>`,async p=>{
  p.querySelector('#fgBack').onclick=()=>openLobby();const go=()=>{const n=p.querySelector('#fgNick').value.trim();if(n.length<2){toast('친구 닉네임을 써 주세요');return}run(n)};p.querySelector('#fgGo').onclick=go;p.querySelector('#fgNick').onkeydown=e=>{if(e.key==='Enter')go()};
  try{const list=await api0('/api/ghost/top',{...acc,k},20000),el=p.querySelector('#fgList');if(!el)return;
   el.innerHTML=list.length?list.map((x,i)=>`<div class="q" style="display:flex;align-items:center;gap:8px"><span style="flex:1;min-width:0"><b>${i+1}등</b> · ${esc(x.nick)}${x.me?' (나)':''} · ${fmt(x.t)}</span>${x.me?'':`<button class="pb main" data-fg="${esc(x.nick)}" style="flex:0 0 auto;min-height:32px;padding:2px 14px">달리기</button>`}</div>`).join(''):'<p class="txt" style="opacity:.7">아직 이 코스·바퀴 수 고스트를 올린 사람이 없어요. 「고스트랑 둘이서」로 먼저 기록을 남겨 보세요!</p>';
   el.querySelectorAll('[data-fg]').forEach(b=>b.onclick=()=>run(b.dataset.fg))}catch(e){const el=p.querySelector('#fgList');if(el)el.innerHTML='<p class="txt">순위를 불러오지 못했어요</p>'}})}
function myGear(){const w=G.wallet||{eq:{}},k=kartOf(w.eq&&w.eq.k),p=PETS.find(x=>x.id===(w.eq&&w.eq.p));return`${k.n}${p?' · 펫 '+p.n:''}`}
function openLobby(){lobbyStop();const on=lobbyOn();
 openPanel('ktparty','모찌 카트',`<p class="txt">코스를 정해진 바퀴만큼 돌아서 먼저 들어오면 1등!<br><b>드리프트</b>를 누른 채 커브를 돌면 게이지가 차고, 가득 차면 <b>부스터</b>가 생겨요.</p>
 <div class="sec">코스 고르기</div><div class="kttracks">${TRACKS.map((tr,i)=>`<button class="pb${i===pickTk?' main':''}" data-tk="${i}"><b>${tr.nm}</b><small>${tr.lv} · ${tr.laps}바퀴</small></button>`).join('')}</div>
 <div class="sec">몇 바퀴 돌까요? <small style="opacity:.75">(기본 바퀴일 때만 기록이 남아요)</small></div><div class="rktabs" id="ktLaps">${[0,1,2,3,4,5,7,10].map(n=>`<button class="pb${n===pickLaps?' main':''}" data-lp="${n}">${n?n+'바퀴':'코스 기본'}</button>`).join('')}</div>
 <div class="sec">고스트 레이스 <small style="opacity:.75">(혼자 달릴 때 내 최고 기록이 반투명 카트로 같이 달려요)</small></div><div class="rktabs"><button class="pb${ghostOn?' main':''}" data-gh="1">고스트 켜기</button><button class="pb${ghostOn?'':' main'}" data-gh="0">끄기</button><span class="txt" id="ktGhInfo" style="align-self:center;font-size:12px"></span></div>
 <div class="sec">내 카트</div><div class="info" style="display:flex;align-items:center;gap:8px"><span id="ktGear" style="flex:1">${esc(myGear())}</span><button class="pb" id="ktShop">상점 · 차고</button></div>
 <div class="sec">친구 방에서</div><div class="rktabs"><button class="pb${fillBots?' main':''}" data-fill="1">컴퓨터 채워서 8명</button><button class="pb${fillBots?'':' main'}" data-fill="0">친구끼리만</button></div>
 <div class="c3pp" style="margin-top:8px"><button class="pb main" data-n="1">혼자 (컴퓨터 7대와)</button><button class="pb main" id="ktGhOnly">고스트랑 둘이서</button><button class="pb main" id="ktGhF">친구 고스트와</button>${[2,3,4,6,8].map(n=>`<button class="pb" data-n="${n}" ${on?'':'disabled'}>${n}명 방</button>`).join('')}</div>
 ${on?'<div id="ktrooms"></div>':'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요.</p>'}`,
 p=>{p.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{pickTk=+b.dataset.tk;p.querySelectorAll('[data-tk]').forEach(x=>x.classList.toggle('main',+x.dataset.tk===pickTk))});
  const ghInfo=()=>{const g=ghostLoad(TRACKS[pickTk].id,lapsOf(pickTk)),el=p.querySelector('#ktGhInfo');if(el)el.textContent=g?`이 코스 ${lapsOf(pickTk)}바퀴 고스트: ${fmt(g.t)}`:'이 코스·바퀴 수의 고스트 기록이 아직 없어요'};ghInfo();ghostSync(()=>{if(p.isConnected)ghInfo()});
  p.querySelectorAll('[data-lp]').forEach(b=>b.onclick=()=>{pickLaps=+b.dataset.lp;p.querySelectorAll('[data-lp]').forEach(x=>x.classList.toggle('main',+x.dataset.lp===pickLaps));ghInfo()});
  p.querySelectorAll('[data-gh]').forEach(b=>b.onclick=()=>{ghostOn=b.dataset.gh==='1';p.querySelectorAll('[data-gh]').forEach(x=>x.classList.toggle('main',(x.dataset.gh==='1')===ghostOn))});
  p.querySelectorAll('[data-tk]').forEach(b=>b.addEventListener('click',()=>setTimeout(ghInfo,0)));
  p.querySelector('#ktShop').onclick=()=>openShop(()=>openLobby());
  p.querySelectorAll('[data-fill]').forEach(b=>b.onclick=()=>{fillBots=b.dataset.fill==='1';p.querySelectorAll('[data-fill]').forEach(x=>x.classList.toggle('main',(x.dataset.fill==='1')===fillBots))});
  p.querySelector('#ktGhF').onclick=()=>openFriendGhost();
  p.querySelector('#ktGhOnly').onclick=()=>{const g=ghostLoad(TRACKS[pickTk].id,lapsOf(pickTk));closePanel();setTimeout(()=>{start(pickTk,null,lapsOf(pickTk),{ghostOnly:true});toast(g?`고스트(${fmt(g.t)})랑 둘이서 달려요!`:'아직 고스트 기록이 없어서 혼자 달려요. 이번 기록이 고스트가 돼요!')},50)};
  p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();setTimeout(()=>start(pickTk,null,lapsOf(pickTk)),50)}else hostWait(n)})});
 if(on){renderRooms();LB.timer=setInterval(()=>{if(panelKind!=='ktparty'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},500)}}
function renderRooms(){const el=$('ktrooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.kq&&p.presence.kq.h&&!p.presence.kq.go);
 const cnt=r=>1+ps.filter(q=>q.presence&&q.presence.kq&&q.presence.kq.j===r.peer).length;
 const sig=rooms.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rooms.map(r=>`<div class="q"><b>${esc(clean(r.presence.n)||'모찌')}님의 방</b> · ${(TRACKS[+r.presence.kq.tk]||TRACKS[0]).nm} · ${clamp(+r.presence.kq.lp||(TRACKS[+r.presence.kq.tk]||TRACKS[0]).laps,1,10)}바퀴 · ${cnt(r)}/${+r.presence.kq.n||2}명${r.presence.kq.fb?' + 컴퓨터':''}<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title,host){openPanel('ktwait',title,`<p class="txt" id="ktwt" style="white-space:pre-line"></p><div class="btns">${host?'<button class="pb main" id="ktgo">지금 모인 사람끼리 출발</button>':''}<button class="pb" id="ktwc">취소</button></div>`,p=>{p.querySelector('#ktwc').onclick=()=>{lobbyStop();closePanel()};const g=p.querySelector('#ktgo');if(g)g.onclick=()=>{LB.force=true}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.n=n;LB.force=false;LB.code=Math.random().toString(36).slice(2,8);const tk=pickTk,fb=fillBots?1:0,lp=lapsOf(tk);lobbySet({h:1,n,c:LB.code,tk,fb,lp});waitPanel(`${n}명 카트 · ${TRACKS[tk].nm} · ${lp}바퀴${fb?' · 컴퓨터 채움':''}`,true);
 LB.timer=setInterval(()=>{if(panelKind!=='ktwait'){lobbyStop();return}const me=lobbyMe(),js=lobbyPeers().filter(p=>p.presence&&p.presence.kq&&p.presence.kq.j===me).sort((a,b)=>(a.presence.kq.t||0)-(b.presence.kq.t||0));
  $('ktwt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명\n친구가 노란 포탈 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>clean(p.presence.n)||'모찌')].slice(0,n).join(' · ')}`;
  if(1+js.length>=n||(LB.force&&js.length)){clearInterval(LB.timer);LB.timer=0;const m=js.slice(0,n-1).map(p=>p.peer),name='kart-'+LB.code;lobbySet({h:1,n,c:LB.code,tk,fb,lp,go:name,m});LB.mode='going';$('ktwt').textContent='모두 모였어요! 출발선으로…';
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();start(tk,{host:true,room,hostPeer:me,me,mem:[me,...m],fill:fb,name},lp)}).catch(()=>{toast('방을 열지 못했어요');lobbyStop();closePanel()})}
  else if(LB.force&&!js.length){LB.force=false;toast('아직 들어온 친구가 없어요')}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';LB.hostPeer=hostPeer;lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='ktwait'){lobbyStop();return}const me=lobbyMe(),h=lobbyPeers().find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.kq;
  if(!c||!c.h){$('ktwt').textContent='방이 없어졌어요.';lobbyStop();return}$('ktwt').textContent=`${clean(h.presence.n)||'모찌'}님의 방 · ${(TRACKS[+c.tk]||TRACKS[0]).nm} · ${clamp(+c.lp||(TRACKS[+c.tk]||TRACKS[0]).laps,1,10)}바퀴${c.fb?' · 컴퓨터 채움':''}\n모두 모이면 자동으로 출발해요.`;
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('ktwt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   LB.mode='going';NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();start(clamp(+c.tk||0,0,TRACKS.length-1),{host:false,room,hostPeer,me,mem:[hostPeer,...c.m],fill:c.fb?1:0,name:String(c.go)},clamp(+c.lp||0,0,10)||undefined)}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}

// ---------------- 상점 · 차고 ----------------
function itemPrev(id,isPet){const c=document.createElement('canvas');c.width=64;c.height=44;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 if(isPet)drawPet(g,id,32,22,3.6,0);else{const q={x:32,y:22,ang:-Math.PI/2,kart:id,body:'#fff4e2',boostT:0};g.save();g.translate(32,22);g.scale(1.5,1.5);g.translate(-32,-22);drawKart(g,q,0);g.restore()}return c.toDataURL()}
let shopTab='kart';
function luckyPrev(){const c=document.createElement('canvas');c.width=64;c.height=44;const g=c.getContext('2d');const R=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};R('#8a5a00',16,6,32,32);R('#ffc81e',18,8,28,28);R('#ffe46b',18,8,28,4);
 const Q=['.xxxx.','xx..xx','....xx','...xx.','..xx..','..xx..','......','..xx..'];Q.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='x')R('#ffffff',23+i*3,10+j*3,3,3)}));return c.toDataURL()}
function openShop(back){openPanel('shop','모찌 상점 · 차고','<div id="shb"></div>',()=>renderShop(back))}
// 상점 분류: [이름, 목록, 장착 칸, 미리보기]
const CSHOP_C=[['sd',1500,'별가루 1개','시즌 패스 · 스킨 진화에 쓰는 별가루로 바꿔요',['별가루 +1!'][0],5,'✦'],
 ['evo',1000,'스킨 진화 +150','장착한 스킨의 진화 경험치가 150 올라요','진화 경험치 +150!',5,'🧬'],
 ['pxp',800,'시즌 패스 1단계','시즌 패스 경험치 +80 (1단계)','시즌 패스 +1단계!',3,'🎫'],
 ['gt1',5000,'황금 손 모찌','칭호','칭호 「황금 손 모찌」를 얻었어요!',0,'💰'],
 ['gt2',30000,'모찌 재벌','칭호','칭호 「모찌 재벌」을 얻었어요!',0,'🏦'],
 ['gt3',100000,'백만 코인 클럽','칭호 · 정말 부자만','칭호 「백만 코인 클럽」을 얻었어요!',0,'👑']];
function cshopHtml(w){const cs=w.cs||{},pt=w.ptt||[];return `<p class="txt" style="font-size:12px;opacity:.9">남는 코인을 여기서 써요. 별가루 · 스킨 진화 · 시즌 패스는 하루에 바꿀 수 있는 횟수가 정해져 있어요 (매일 0시에 다시 채워져요).</p><div class="shlist">${CSHOP_C.map(([k,c,n,d,,day,ic])=>{const left=day?day-(cs[k]|0):0,has=!day&&pt.includes(k),can=(w.coins||0)>=c&&(day?left>0:!has);
 return `<div class="shit${has?' eq':''}"><div style="width:64px;height:44px;display:flex;align-items:center;justify-content:center;font-size:30px">${ic}</div><div class="shtx"><b>${esc(n)}</b><small>${esc(d)}${day?` · 오늘 ${left}/${day}번 남음`:''}</small></div>${has?'<span class="sheq">가지고 있어요</span>':`<button class="pb${can?' main':''}" data-cs="${k}"${day&&left<=0?' disabled':''}>${c.toLocaleString()} 코인</button>`}</div>`}).join('')}</div>`}
function shopCats(w){const own=w.own||[];return{
 kart:['카트',KARTS,'k',it=>itemPrev(it.id,false)],
 kdeco:['카트 꾸미기',KDECO,null,it=>decoPrev(it.id)],
 skin:['스킨',[{id:'',n:'기본 모찌',p:0,d:'말랑말랑 하얀 기본 모찌'},...SKINS.filter(k=>!k.only||own.includes(k.id)).sort((a,b)=>(a.photo?-1:b.photo?1:0)||(own.includes(b.id)-own.includes(a.id))||((SK_TIER[b.id]|0)-(SK_TIER[a.id]|0)))],'s',it=>skinPrev(it.id,it.id==='sk_photo'?w.ph:'',it.id&&own.includes(it.id)&&SK_TIER[it.id]!=null?skStage((w.skx||{})[it.id]||0):0)],
 trail:['발자국',[{id:'',n:'발자국 없음',p:0,d:'걸어도 아무것도 안 남아요'},...TRAILS],'t',it=>trailPrev(it.id)],
 acc:['액세서리',[{id:'',n:'액세서리 없음',p:0,d:'아무것도 안 해요'},...ACCS],'a',it=>accPrev(it.id)],
 emo:['이모티콘·춤',[...EMOS,...DANCES],null,it=>emoPrev(it.id)],
 pet:['펫',PETS,'p',it=>itemPrev(it.id,true)],
 lucky:['원블록',[],null,null],
 cshop:['💰 코인 교환소',[],null,null]}}
function trailPrev(id){const c=document.createElement('canvas');c.width=64;c.height=44;const keep=ctx;ctx=c.getContext('2d');try{if(id){const save=TRP.splice(0);for(let i=0;i<7;i++)TRP.push({id,x:8+i*6,y:34-((i*7)%5),t:i*.1,h:i*50,vx:0,vy:0});trailDraw(0);TRP.length=0;TRP.push(...save)}drawMochi(52,36,{body:'#fff4e2',look:{hat:'sprout'},dx:1,dy:.2,t:1,walk:true})}finally{ctx=keep}return c.toDataURL()}
const SK_HOW={sk_tangerine:'시즌 패스 Lv.2',sk_peach:'시즌 패스 Lv.4 (프리미엄)',sk_strawberry:'시즌 패스 Lv.5',sk_lemon:'시즌 패스 Lv.7',sk_pineapple:'시즌 패스 Lv.9 (프리미엄)',sk_blueberry:'시즌 패스 Lv.10',sk_melon:'시즌 패스 Lv.12 (프리미엄)',sk_grape:'시즌 패스 Lv.14',sk_watermelon:'시즌 패스 Lv.17 (프리미엄)',sk_cloud:'시즌 패스 Lv.20',sk_choco:'시즌 패스 Lv.22 (프리미엄)',sk_mint:'시즌 패스 Lv.25',sk_snow:'눈꽃 시즌 패스 Lv.30 · 시즌 한정',sk_aurora:'눈꽃 시즌 패스 Lv.30 (프리미엄) · 시즌 한정',
 sk_fire:'도전: 점프 타워 콤보 40',sk_rainbow:'도전: 경쟁전 다이아몬드',sk_galaxy:'도전: 1등 30번',sk_panda:'도전: 게임 150판',sk_sakura:'도전: 일일 퀘스트 30개'};
const TR_HOW={tr_snow:'시즌 패스 Lv.2 (프리미엄)',tr_heart:'시즌 패스 Lv.10 (프리미엄)',tr_star:'시즌 패스 Lv.15 (프리미엄)',tr_rainbow:'시즌 패스 Lv.27 (프리미엄)'};
try{G.SK_HOW=SK_HOW}catch(e){}
function decoPrev(id){const c=document.createElement('canvas');c.width=64;c.height=44;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const d=KD[id],dc={kc:d.s==='kc'?id:'',kw:d.s==='kw'?id:'',kf:d.s==='kf'?id:''};const q={x:32,y:22,ang:-Math.PI/2,kart:'basic',deco:dc,body:'#fff4e2',boostT:0};g.save();g.translate(32,22);g.scale(1.5,1.5);g.translate(-32,-22);drawKart(g,q,0);g.restore();return c.toDataURL()}
const _emp={};function emoPrev(id){if(_emp[id])return _emp[id];const c=document.createElement('canvas');c.width=128;c.height=128;const keep=ctx;ctx=c.getContext('2d');try{ctx.scale(2,2);const dn=/^dn_/.test(id);
 if(dn){[0,.25,.5].forEach((tt,i)=>{const t=tt+.15;ctx.globalAlpha=i===2?1:.35;G.soc.withDance(ctx,id,t,32,58,ddx=>drawMochi(32,58,{body:'#fff4e2',look:{hat:'sprout'},dx:ddx!=null?ddx:0,dy:.4,t:1,scale:1.2}))});ctx.globalAlpha=1}
 else{drawMochi(32,60,{body:'#fff4e2',look:{hat:'sprout'},dx:0,dy:.4,t:1,scale:1.1});G.soc.emoDraw(ctx,id,32,16,.5)}}finally{ctx=keep}return _emp[id]=c.toDataURL()}
// 내 사진 모찌: 갤러리에서 사진을 골라 가운데를 네모로 잘라 작게 줄여서 보내요 (1000코인)
function photoPick(done){if(!canRec()){toast('내 사진 모찌는 로그인해야 만들 수 있어요');return}const free=!G.wallet.ph;if(!free&&!(G.soc&&G.soc.me&&G.soc.me.admin)&&(G.wallet.coins||0)<1000){toast(`코인이 ${1000-(G.wallet.coins||0)}개 모자라요`);return}
 const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;toast('사진을 여는 중…');photoLoad(f).then(im=>photoEdit(im,free,done),e=>toast((e&&e.message)||'사진을 열지 못했어요'))};inp.click()}
// 사진 편집: 끌어서 위치 옮기기 · 확대(슬라이더 · 두 손가락 · 마우스 휠) · 옆에 실제 모찌 미리보기
function photoEdit(im,free,done){try{$('toast').classList.remove('on')}catch(e){}const W=im.width,H=im.height,m=Math.min(W,H),ST={z:1,cx:W/2,cy:H/2},V=220,TK='eeeeeeeeee';
 const side=()=>m/ST.z,clamp=()=>{const h=side()/2;ST.cx=Math.max(h,Math.min(W-h,ST.cx));ST.cy=Math.max(h,Math.min(H-h,ST.cy))};
 const out=document.createElement('canvas');out.width=out.height=112;const og=out.getContext('2d');
 openPanel('photo','내 사진 모찌',`<p class="txt">사진을 <b>끌어서 위치</b>를 옮기고, <b>확대</b>해서 모찌에 들어갈 부분을 골라요.</p>
  <div class="phed"><canvas id="phCv" width="${V*2}" height="${V*2}" style="width:${V}px;height:${V}px"></canvas><div class="phpv"><canvas id="phPv" width="192" height="192" style="width:96px;height:96px"></canvas><small>미리보기</small></div></div>
  <div class="phz"><span>작게</span><input type="range" id="phZ" min="100" max="400" step="5" value="100"><span>크게</span></div>
  <p class="txt">${free?'<b style="color:#7dff8a">처음 한 번은 무료</b>예요!':'<b style="color:#ffe08a">1000 코인</b>이 들어요.'}<br><small style="opacity:.8">${free?'다음에 사진을 바꿀 때는 1000 코인이 들어요. ':''}다른 친구들도 볼 수 있어요.</small></p>
  <div class="btns"><button class="pb main" id="phOk">${free?'만들기 · 무료':'바꾸기 · 1000 코인'}</button><button class="pb" id="phAg">다른 사진</button><button class="pb" id="phNo">취소</button></div>`,p=>{
  const cv=p.querySelector('#phCv'),g=cv.getContext('2d'),pv=p.querySelector('#phPv'),zi=p.querySelector('#phZ');
  const draw=()=>{clamp();const sd=side(),x0=ST.cx-sd/2,y0=ST.cy-sd/2;g.clearRect(0,0,V*2,V*2);g.drawImage(im,x0,y0,sd,sd,0,0,V*2,V*2);
   g.save();g.fillStyle='rgba(10,10,25,.55)';g.beginPath();g.rect(0,0,V*2,V*2);g.arc(V,V,V-6,0,Math.PI*2);g.fill('evenodd');g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(V,V,V-6,0,Math.PI*2);g.stroke();g.restore();
   og.clearRect(0,0,112,112);og.drawImage(im,x0,y0,sd,sd,0,0,112,112);PHOTO[TK]={img:out};
   const pg=pv.getContext('2d'),keep=ctx;pg.clearRect(0,0,192,192);ctx=pg;try{ctx.save();ctx.scale(2,2);drawMochi(48,84,{skin:'sk_photo',body:'#fff',look:{ph:TK},dx:0,dy:.4,t:1,walk:false,scale:2});ctx.restore()}finally{ctx=keep}};
  // 끌기 (돌린 화면이면 방향도 맞춰요) · 두 손가락 확대
  const pts=new Map();let pinch=0,pz=1;const loc=e=>G.rot?{x:e.clientY,y:-e.clientX}:{x:e.clientX,y:e.clientY};
  cv.style.touchAction='none';cv.style.cursor='grab';
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,loc(e));if(pts.size===2){const [a,b]=[...pts.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y);pz=ST.z}};
  cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;const o=pts.get(e.pointerId),n=loc(e);pts.set(e.pointerId,n);
   if(pts.size===2&&pinch>0){const [a,b]=[...pts.values()];ST.z=Math.max(1,Math.min(4,pz*Math.hypot(a.x-b.x,a.y-b.y)/pinch));zi.value=Math.round(ST.z*100)}
   else{const k=side()/V;ST.cx-=(n.x-o.x)*k;ST.cy-=(n.y-o.y)*k}draw()};
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=0};cv.onpointerup=up;cv.onpointercancel=up;
  cv.onwheel=e=>{e.preventDefault();ST.z=Math.max(1,Math.min(4,ST.z*(e.deltaY<0?1.1:1/1.1)));zi.value=Math.round(ST.z*100);draw()};
  zi.oninput=()=>{ST.z=+zi.value/100;draw()};
  G._phEdit={ST,draw,out};draw();
  p.querySelector('#phNo').onclick=()=>{closePanel();if(done)openShop()};
  p.querySelector('#phAg').onclick=()=>photoPick(done);
  p.querySelector('#phOk').onclick=async e=>{e.target.disabled=true;draw();let url=out.toDataURL('image/jpeg',.88);if(url.length>58000)url=out.toDataURL('image/jpeg',.6);
   try{const r=await api('/api/photo/set',{id:G.account.id,key:G.account.key,img:url},20000);if(r.wallet&&r.wallet.ph)photoPut(r.wallet.ph,url);walSet(r.wallet);if(r.ev&&r.ev.length)G.emit('earned',{ev:r.ev});try{netSend(true)}catch(_){}toast('내 사진 모찌를 만들었어요!');closePanel();if(done)openShop()}catch(err){toast(err.code==='coins'?'코인이 모자라요':'사진을 올리지 못했어요');e.target.disabled=false}}})}
G.photoPick=photoPick;
// 사진 열기: 먼저 작게 줄이면서 열고(아주 큰 사진도 돼요), 안 되면 그림으로 열어요
async function photoLoad(f){const heic=/hei[cf]/i.test(f.type||'')||/\.hei[cf]$/i.test(f.name||'');
 if(window.createImageBitmap)for(const o of [{resizeWidth:480,resizeQuality:'high',imageOrientation:'from-image'},{resizeWidth:480},null]){try{const b=await(o?createImageBitmap(f,o):createImageBitmap(f));if(b&&b.width)return b}catch(e){}}
 const url=URL.createObjectURL(f);try{return await new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=url})}catch(e){}finally{setTimeout(()=>URL.revokeObjectURL(url),5000)}
 throw new Error(heic?'HEIC 사진은 열 수 없어요. 다른 사진이나 스크린샷을 골라 주세요':'이 사진은 열 수 없어요. 다른 사진을 골라 주세요')}
function renderShop(back){const el=$('shb');if(!el)return;const w=G.wallet||{coins:0,own:['basic'],eq:{k:'basic',p:'',s:''}},C=shopCats(w);if(!C[shopTab])shopTab='kart';const [,list0,slot,prev]=C[shopTab];
 const login=G.walletServer?'':'<p class="txt" style="font-size:12px;opacity:.8">로그인하지 않으면 코인은 이 기기에만 저장돼요.</p>';
 const eqOf=it=>shopTab==='kart'?w.eq.k===it.id||(!w.eq.k&&it.id==='basic'):shopTab==='kdeco'?(w.eq[KD[it.id].s]||'')===it.id:slot?(w.eq[slot]||'')===it.id:false;
 el.innerHTML=`<div class="info" style="font-size:16px">코인 <b style="color:#ffe08a">${G.coinTxt(w.coins)}</b> · 별가루 <b style="color:#bfe6ff">✦ ${sdTxt(w.sd)}</b> <small style="opacity:.8">· 게임에서 1등 50, 2등 30, 3등 20, 참가 10</small></div>${login}
 ${shopTab==='skin'||shopTab==='trail'?`<p class="txt" style="font-size:12px;opacity:.9">스킨과 발자국은 이제 팔지 않아요. <b>시즌 패스</b>와 <b>도전</b>으로만 얻을 수 있어요. 스킨은 장착하고 게임할수록 진화해요!</p><div class="btns" style="margin:0 0 6px"><button class="pb main" id="shPass">시즌 패스 · 도전 스킨</button><button class="pb" id="shBook">스킨 도감</button></div>`:''}
 <div class="rktabs">${Object.entries(C).map(([k,v])=>`<button class="pb${shopTab===k?' main':''}" data-st="${k}">${v[0]}</button>`).join('')}</div>
 ${shopTab==='lucky'?`<div class="shlist"><div class="shit"><img src="${luckyPrev()}" alt=""><div class="shtx"><b>럭키 블록</b><small>원블록 섬에 놓고 캐면 보통은 얻을 수 없는 신기한 물건이 나와요 · 가진 개수 ${w.lucky||0}</small></div><button class="pb${w.coins>=20?' main':''}" data-lk="1">20 코인</button></div>
  <div class="shit"><img src="${luckyPrev()}" alt=""><div class="shtx"><b>럭키 블록 5개</b><small>한 번에 5개 사기</small></div><button class="pb${w.coins>=100?' main':''}" data-lk="5">100 코인</button></div></div>`:''}
 ${shopTab==='cshop'?cshopHtml(w):''}
 ${shopTab==='emo'?'<p class="txt" style="font-size:12px;opacity:.85">광장의 이모티콘 버튼에서 써요. 춤은 움직이면 멈춰요.</p>':''}
 <div class="shlist"${shopTab==='lucky'||shopTab==='cshop'?' style="display:none"':''}>${list0.map(it=>{const furn=shopTab==='furn',cnt=furn?((w.furn||{})[it.id]||0):0,own=!furn&&(it.p===0||w.own.includes(it.id)),eq=eqOf(it);
  if(shopTab==='trail'&&it.id){const has=w.own.includes(it.id);return`<div class="shit${eq?' eq':''}${has?'':' lock'}"><img src="${prev(it)}" alt=""><div class="shtx"><b>${esc(it.n)}</b><small>${esc(it.d||'')}</small></div>${has?(eq?'<span class="sheq">장착 중</span>':`<button class="pb main" data-eq="${it.id}">장착</button>`):`<span class="shhow">${TR_HOW[it.id]||'시즌 패스'}</span>`}</div>`}
  if(shopTab==='skin'&&it.id&&!it.photo){const has=w.own.includes(it.id)||it.id==='sk_king',tr=SK_TIER[it.id]|0,xp=(w.skx||{})[it.id]||0,stg=skStage(xp),nx=[400,1200][stg-1],pv=[0,400][stg-1]||0;
   const evo=has?`<div class="skev">진화 <b>${stg}단계</b>${stg<3?` · 다음 단계까지 ${nx-xp}`:' · 최고 단계!'}<div class="skbar"><i style="width:${stg<3?Math.round((xp-pv)/(nx-pv)*100):100}%"></i></div></div>`:'';
   const b2=has?(eq?'<span class="sheq">장착 중</span>'+(stg<3?`<button class="pb" data-boost="1" style="margin-top:4px">✦10 → 진화 +150</button>`:''):`<button class="pb main" data-eq="${it.id}">장착</button>`):`<span class="shhow">${SK_HOW[it.id]||'얻을 수 없어요'}</span>`;
   return`<div class="shit${eq?' eq':''}${has?'':' lock'}"><img src="${prev(it)}" alt=""><div class="shtx"><b>${esc(it.n)} <span class="tier t${tr}">${TIER_N[tr]}</span></b><small>${esc(it.d||'')}</small>${evo}</div><div style="display:flex;flex-direction:column">${b2}</div></div>`}
  if(it.photo){const has=w.own.includes(it.id)&&w.ph;const b2=has?(eq?'<span class="sheq">장착 중</span>':`<button class="pb main" data-eq="${it.id}">장착</button>`)+`<button class="pb" data-photo="1" style="margin-top:4px">사진 바꾸기 · 1000</button>`:`<button class="pb main" data-photo="1">사진 고르기 · 처음은 무료</button>`;
   return`<div class="shit${eq?' eq':''}"><img src="${prev(it)}" alt=""><div class="shtx"><b>${esc(it.n)}</b><small>${esc(it.d||'')}</small></div><div style="display:flex;flex-direction:column">${b2}</div></div>`}
  const btn=furn?`<button class="pb${w.coins>=it.p?' main':''}" data-buy="${it.id}">${it.p} 코인</button>`:eq?(shopTab==='pet'||shopTab==='kdeco'?`<button class="pb" data-un="${it.id}">빼기</button>`:'<span class="sheq">장착 중</span>'):own?(shopTab==='emo'?'<span class="sheq">가지고 있어요</span>':`<button class="pb main" data-eq="${it.id||'-'}">장착</button>`):`<button class="pb${w.coins>=it.p?' main':''}" data-buy="${it.id}">${it.p} 코인</button>`;
  return`<div class="shit${eq?' eq':''}"><img src="${prev(it)}" alt=""><div class="shtx"><b>${esc(it.n)}</b><small>${esc(it.d||'')}${furn?` · 가진 개수 ${cnt}`:''}</small></div>${btn}</div>`}).join('')}</div>
 <div class="btns">${back?'<button class="pb" id="shBack">◀ 카트 대기실로</button>':''}<button class="pb" id="shClose">닫기</button></div>`;
 const equipOf=id=>shopTab==='kart'?{k:id}:shopTab==='kdeco'?{[KD[id].s]:id}:shopTab==='skin'?{s:id}:shopTab==='trail'?{t:id}:shopTab==='acc'?{a:id}:shopTab==='pet'?{p:id}:null;
 el.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{shopTab=b.dataset.st;renderShop(back)});
 el.querySelectorAll('[data-buy]').forEach(b=>b.onclick=async()=>{const it=list0.find(x=>x.id===b.dataset.buy);if(!it)return;if((G.wallet.coins||0)<it.p){toast(`코인이 ${it.p-G.wallet.coins}개 모자라요`);return}
  b.disabled=true;const ok=await G.buy(it.id,it.p);if(ok){toast(`${it.n}을(를) 샀어요!`);const e=equipOf(it.id);if(e)await G.equip(e)}renderShop(back)});
 el.querySelectorAll('[data-cs]').forEach(b=>b.onclick=async()=>{const k=b.dataset.cs,o=CSHOP_C.find(q=>q[0]===k);if(!canRec()){toast('로그인해야 쓸 수 있어요');return}if((G.wallet.coins||0)<o[1]&&!(G.soc&&G.soc.me&&G.soc.me.admin)){toast(`코인이 ${o[1]-(G.wallet.coins||0)}개 모자라요`);return}
  if(/^gt/.test(k)&&!confirm(`${o[1].toLocaleString()} 코인으로 칭호 「${o[2]}」을(를) 살까요?`))return;b.disabled=true;
  try{const r=await api('/api/coinshop',{id:G.account.id,key:G.account.key,k},15000);walSet(r.wallet);if(r.me&&G.soc)G.soc.me=r.me;toast(o[4]);G.Music&&G.Music.beep(988,.12)}catch(e){toast((e.data&&e.data.msg)||'못 바꿨어요')}renderShop(back)});
 el.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>photoPick(()=>renderShop(back)));
 {const ps=$('shPass');if(ps)ps.onclick=()=>{closePanel();G.Pass.open('chal')};const bk2=$('shBook');if(bk2)bk2.onclick=()=>{closePanel();G.Pass.open('book')}}
 el.querySelectorAll('[data-boost]').forEach(b=>b.onclick=async()=>{if(!canRec()){toast('로그인해야 해요');return}b.disabled=true;try{const r=await api('/api/skin/boost',{id:G.account.id,key:G.account.key},15000);walSet(r.wallet);toast('진화 경험치 +150!');G.Music&&G.Music.beep(880,.12)}catch(e){toast((e.data&&e.data.msg)||'못 했어요')}renderShop(back)});
 el.querySelectorAll('[data-lk]').forEach(b=>b.onclick=async()=>{b.disabled=true;if(await G.buyLucky(+b.dataset.lk))toast(`럭키 블록 ${b.dataset.lk}개를 샀어요! 원블록에서 쓸 수 있어요`);renderShop(back)});
 el.querySelectorAll('[data-eq]').forEach(b=>b.onclick=async()=>{const v=b.dataset.eq==='-'?'':b.dataset.eq;const e=shopTab==='kdeco'?equipOf(v):shopTab==='kart'?{k:v}:shopTab==='trail'?{t:v}:shopTab==='skin'?{s:v}:shopTab==='acc'?{a:v}:{p:v};await G.equip(e);if(shopTab==='skin')toast(v?SKIN[v].n+' 장착!':'기본 모찌로 돌아왔어요');if(shopTab==='acc')toast(v?ACC[v].n+' 장착!':'액세서리를 뺐어요');renderShop(back)});
 el.querySelectorAll('[data-un]').forEach(b=>b.onclick=async()=>{const id=b.dataset.un;await G.equip(shopTab==='kdeco'?{[KD[id].s]:''}:{p:''});renderShop(back)});
 const bk=$('shBack');if(bk)bk.onclick=()=>{closePanel();back()};$('shClose').onclick=()=>closePanel()}

// ---------------- 시작 · 끝 ----------------
function start(tk,mp,laps,opt){const gOnly=!mp&&!!(opt&&opt.ghostOnly);cv=$('ktCv');cx=cv.getContext('2d');if(!glInit()){toast('이 기기는 3D 화면을 지원하지 않아요');return}const nick=G.settings.nick||'모찌',w=G.wallet||{eq:{}},mk=(w.eq&&w.eq.k)||'basic',mpet=(w.eq&&w.eq.p)||'';
 const meK=newKart({name:nick,me:true,kart:mk,pet:mpet,deco:myDeco(),body:P.body||'#fff4e2',stat:statOf(mk,mpet)});let list=[meK];const spec=!!(mp&&mp.spec);
 if(gOnly){}else if(!mp){const BODY=['#ffe0e6','#e3f0ff','#e8ffe0','#fff1cc','#efe3ff','#dff7f7','#ffd9c2'];for(let i=0;i<7;i++){const k=BOTK[i];list.push(newKart({name:BOTN[i],bot:true,kart:k,body:BODY[i],stat:statOf('basic',''),skill:(G.comp&&G.comp.is('kart'))?(.84+G.comp.T*.022+Math.random()*.06-(i>4?.03:0))*(G.comp.bf.spd||1):.86+Math.random()*.1-(i>4?.03:0),lane:[-1,0,1][i%3],err:(G.comp&&G.comp.is('kart'))?(Math.max(.06,.32-G.comp.T*.03)+Math.random()*.15)*(G.comp.bf.err||1):.15+Math.random()*.25}))}
  list=[list[7],list[5],list[3],list[1],meK,list[2],list[4],list[6]].filter(Boolean)}
 else{MP.mem=mp.mem;const idx=Math.max(0,mp.mem.indexOf(mp.me));list=spec?[]:[meK];meK._k=spec?0:idx}
 const nb=mp&&mp.fill?Math.max(0,8-mp.mem.length):0;
 S=setup(tk,list);S.laps=clamp(+laps||TRACKS[tk].laps,1,10);Object.assign(S,{nanas:[],myNanas:[],nanaHit:[],nSeq:0,hbSeq:0,hb:null,mp:!!mp,spec,gRec:mp?null:[],gOnly,ghost:!mp&&opt&&opt.fGhost?opt.fGhost.g:!mp&&(ghostOn||gOnly)?ghostLoad(TRACKS[tk].id,S.laps):null,fName:!mp&&opt&&opt.fGhost?opt.fGhost.nick:null,opt:opt||null});if(spec)S.me=meK;for(const b of S.tr.ibox)b.t=-99;if(mp){const g=grid(S.tr,meK._k);Object.assign(meK,{x:g.x,y:g.y,ang:g.ang,i:g.i,px:g.x,py:g.y});locate(S.tr,meK,true);meK.prog=meK.s-S.tr.len}
 S.bots=[];if(nb){const BODY=['#ffe0e6','#e3f0ff','#e8ffe0','#fff1cc','#efe3ff','#dff7f7','#ffd9c2'];for(let i=0;i<nb;i++){const g=grid(S.tr,mp.mem.length+i);const b=newKart({...g,px:g.x,py:g.y,pid:'b'+i,name:BOTN[i],bot:!!mp.host,remote:!mp.host,kart:BOTK[i],body:BODY[i],stat:statOf('basic',''),skill:.86+Math.random()*.1,lane:[-1,0,1][i%3],err:.15+Math.random()*.25});locate(S.tr,b,true);b.prog=b.s-S.tr.len;S.bots.push(b);S.list.push(b)}}
 mpSetup(mp);if(mp){MP.mem=mp.mem;if(mp.host)S.st=Date.now()+5500;else{S.st=0;S.t=-99}}
 camA=S.me.ang;boostTap=false;itemBtn();G.playing=mp&&!spec&&mp.name?{g:'race',r:String(mp.name).slice(0,40),tk,lp:S.laps,f:mp.fill?1:0,m:mp.mem.slice(0,8),h:mp.hostPeer}:null;$('ktSpec').style.display=spec?'flex':'none';$('kart').classList.toggle('spec',spec);Object.keys(K).forEach(k=>K[k]=false);
 $('app').classList.add('inkart');$('kart').style.display='block';resize();G.scene='kart';running=true;last=performance.now();raf=requestAnimationFrame(loop);
 setTimeout(()=>{if(running&&raceT()<-1)toast('조이스틱으로 핸들 · 드리프트 누른 채 커브 · 게이지가 차면 부스터!')},200)}
function stop(restart){G.playing=null;if(MP.on){try{MP.unsub&&MP.unsub()}catch(e){}MP.room&&MP.room.leave().catch(()=>{});MP.on=false}running=false;cancelAnimationFrame(raf);if(restart)return;
 $('kart').style.display='none';$('app').classList.remove('inkart');G.scene='plaza';const p=PLAZA.portals.find(q=>q.game==='race')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
addEventListener('resize',()=>{if(running)setTimeout(resize,60)});
function backToLobby(){stop(true);$('kart').style.display='none';$('app').classList.remove('inkart');G.scene='plaza';G.fade=1;setTimeout(openLobby,60)}
$('ktSel').onclick=()=>showDialog('코스 선택으로','지금 경주를 그만두고 코스와 인원을 다시 고를까요?',[{label:'계속 달리기'},{label:'코스 다시 고르기',main:true,fn:backToLobby}]);
G.specStart=G.specStart||{};G.specStart.race=(gp,room,me)=>start(clamp(gp.tk|0,0,TRACKS.length-1),{spec:true,host:false,room,hostPeer:gp.h,me,mem:gp.m,fill:gp.f?1:0},clamp(gp.lp|0,1,10));
$('ktItem').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(S&&!S.spec)useItem(S.me)});
$('ktSpecNext').onclick=()=>{if(!S||!S.spec)return;const L=S.list.filter(q=>q.remote&&!q.bot&&q.pid&&!/^b\d$/.test(q.pid));if(!L.length)return;const i=L.indexOf(S.me);S.me=L[(i+1)%L.length];camA=S.me.ang};
$('ktSpecOut').onclick=()=>stop();
$('ktExit').onclick=()=>showDialog('카트 나가기','광장으로 돌아갈까요?',[{label:'계속 달리기'},{label:'나가기',main:true,fn:()=>stop()}]);
const hold=(id,key)=>{const b=$(id);const on=e=>{e.preventDefault();K[key]=true;try{b.setPointerCapture(e.pointerId)}catch(x){}},off=e=>{K[key]=false};
 b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('lostpointercapture',off)};
hold('ktL','l');hold('ktR','r');hold('ktDrift','d');hold('ktBrake','br');
$('ktBoost').addEventListener('pointerdown',e=>{e.preventDefault();useBoost()});
addEventListener('keydown',e=>{if(!running)return;const k=e.key.toLowerCase();if((k==='q'||k==='x')&&!e.repeat&&S&&!S.spec){useItem(S.me)}if(k===' '||k==='control'||k==='e'){e.preventDefault();if(!e.repeat)useBoost()}if(k==='shift'||k.startsWith('arrow'))e.preventDefault()});
G.drawPet=drawPet;G.openShop=openShop;G.KDECO=KDECO;G.shopTab=t=>{shopTab=t};G.KARTS=KARTS;G.PETS=PETS;
return{start,stop,openLobby,openShop,KARTS,PETS,TRACKS,get state(){return S},get running(){return running},get MP(){return MP},keys:K,useBoost}})();
G.Kart=Kart;
G.on('enterGame',id=>{if(id==='race')Kart.openLobby()});
