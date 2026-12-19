
// =====================================================================
//  분홍 포탈 · 물풍선 전쟁 — 물풍선을 던져 맞히고 끝까지 살아남아요!
//  1~6명 · 혼자면 컴퓨터 3명과 · 각자 자기 몸만 맞았는지 판정해요
// =====================================================================
const Balloon=(()=>{
const AW=640,AH=460,PR=11,SPD=150,BSPD=280,BRANGE=230,SPLASH=18,HEARTS=3,CD=.6,TLIM=120;
const COLS=['#fff4e2','#ffb3c4','#a9d4ff','#b8f0a6','#fff1cc','#efe3ff'];
// ---- 아이템: 30초마다 하늘에서 하나씩 떨어져요 (자리 · 종류는 씨앗으로 정해서 모두 같아요) ----
const ITEMS={heart:{e:'❤️',n:'하트',d:'하트 1개 채우기'},boots:{e:'👟',n:'헤르메스의 신발',d:'10초 동안 이동 속도 +50%'},big:{e:'🎈',n:'거대 물풍선',d:'30초 동안 날아가는 거리 · 터지는 범위 +30%'},shield:{e:'🫧',n:'물방울 방패',d:'다음 한 번은 안 맞아요 (20초)'},twin:{e:'🎯',n:'쌍둥이 물풍선',d:'15초 동안 한 번에 2개씩 던져요'}},IK=Object.keys(ITEMS),IT_GAP=30;
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let cv,cx,VW=0,VH=0,dpr=1,running=false,raf=0,last=0,S=null,resShown=false,keys={},thBtn=false;
const AIM={on:false,dx:0,dy:0,len:0,id:null,mouse:null};const CAM={sc:1,ox:0,oy:0};
const MP={on:false,host:false,room:null,me:'me',hostPeer:'',unsub:null,sendT:0,peers:new Map(),myB:[],bn:0};

// ---------------- 맵 ----------------
function makeMap(seed){const r=rng(seed),cr=[];const spots=[[160,120],[480,120],[160,340],[480,340],[320,230],[320,80],[320,380],[90,230],[550,230]];
 for(const [x,y] of spots){if(r()<.25&&cr.length>4)continue;const w=r()<.5?36:56,h=r()<.5?36:30;cr.push({x:x-w/2+(r()-.5)*30,y:y-h/2+(r()-.5)*20,w,h})}
 const flowers=[];for(let i=0;i<40;i++)flowers.push([r()*AW,r()*AH,r()*4|0]);return{cr,flowers}}
const SPAWN=[[70,70],[570,390],[570,70],[70,390],[320,40],[320,420]];
function mk(o){return{x:0,y:0,dx:0,dy:1,hp:HEARTS,cd:0,inv:0,walk:false,outT:null,spdT:0,bigT:0,twinT:0,shield:0,...o}}
function blocked(x,y,r){if(x<r||y<r||x>AW-r||y>AH-r)return true;for(const c of S.map.cr)if(x>c.x-r&&x<c.x+c.w+r&&y>c.y-r&&y<c.y+c.h+r)return true;return false}
function moveQ(q,ix,iy,dt){const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}q.walk=l>.15;if(!q.walk)return;q.dx=ix/(l>1?1:l||1);q.dy=iy/(l>1?1:l||1);const n=Math.hypot(q.dx,q.dy)||1;q.dx/=n;q.dy/=n;
 const bsp=SPD*(q.bot&&G.comp&&G.comp.is('balloon')?(G.comp.bf.spd||1):1)*(q.spdT>0?1.5:1),nx=q.x+ix*bsp*dt,ny=q.y+iy*bsp*dt;if(!blocked(nx,q.y,PR))q.x=nx;if(!blocked(q.x,ny,PR))q.y=ny}

// ---------------- 물풍선 ----------------
const maxR=q=>BRANGE*(q&&q.bigT>0?1.3:1);
function spawnB(id,o,x,y,dx,dy,rg,big){const n=Math.hypot(dx,dy)||1,mr=BRANGE*(big?1.3:1);S.bs.push({id,o,x,y,sx:x,sy:y,vx:dx/n*BSPD,vy:dy/n*BSPD,d:0,rg:Math.max(50,Math.min(mr,rg||mr)),sp:SPLASH*(big?1.3:1),big:!!big})}
function throwB(q,dir,rg){if(S.spec||q.cd>0||q.hp<=0||gt()<0||S.over)return;if(dir){const n=Math.hypot(dir[0],dir[1])||1;q.dx=dir[0]/n;q.dy=dir[1]/n}const big=q.bigT>0;rg=Math.round(Math.max(50,Math.min(maxR(q),rg||maxR(q))));q.cd=CD;const x=q.x+q.dx*14,y=q.y-8+q.dy*14;
 const dirs=q.twinT>0?[-.14,.14]:[0];for(const da of dirs){const c=Math.cos(da),s=Math.sin(da),ddx=q.dx*c-q.dy*s,ddy=q.dx*s+q.dy*c;
 if(q.me){const n=++MP.bn;MP.myB.push([n,Math.round(x),Math.round(y),Math.round(ddx*100),Math.round(ddy*100),rg,big?1:0]);MP.myB=MP.myB.slice(-6);spawnB(q.id+':'+n,q.id,x,y,ddx,ddy,rg,big)}
 else spawnB(q.id+':'+Math.random().toString(36).slice(2,7),q.id,x,y,ddx,ddy,rg,big)}plop(500)}
// 내가(또는 혼자 모드의 컴퓨터가) 맞았는지 판정 — 각자 자기 몸만
const judgeable=q=>q.me||q.bot;
function hitQ(q,b){if(q.hp<=0||q.inv>0)return;if(q.shield){q.shield=0;q.inv=.9;S.fx.push({k:'txt',x:q.x,y:q.y-40,s:'🫧 막았다!',t:0});plop(900);return}q.hp--;q.inv=.9;S.fx.push({k:'txt',x:q.x,y:q.y-40,s:q.hp>0?'철썩!':'탈락!',t:0});if(q.hp<=0)q.outT=gt();if(q.me)S.shake=.3}
function splash(b){S.fx.push({k:'splash',x:b.x,y:b.y,t:0});S.pud.push({x:b.x,y:b.y,t:0});plop(220);
 for(const q of S.list)if(judgeable(q)&&q.id!==b.o&&q.hp>0&&Math.hypot(q.x-b.x,q.y-8-b.y)<(b.sp||SPLASH)+PR)hitQ(q,b)}
function stepB(dt){for(const b of S.bs){if(b.dead)continue;const st=Math.max(1,Math.ceil(BSPD*dt/6));for(let i=0;i<st&&!b.dead;i++){const h=dt/st;b.x+=b.vx*h;b.y+=b.vy*h;b.d+=BSPD*h;
  if(b.x<0||b.y<0||b.x>AW||b.y>AH||blocked(b.x,b.y,0)){b.dead=1;splash(b);break}
  for(const q of S.list){if(q.id===b.o||q.hp<=0)continue;if(Math.hypot(q.x-b.x,q.y-10-b.y)<PR+5){b.dead=1;if(judgeable(q))hitQ(q,b);S.fx.push({k:'splash',x:b.x,y:b.y,t:0});plop(260);break}}
  if(!b.dead&&b.d>=b.rg){b.dead=1;splash(b)}}}S.bs=S.bs.filter(b=>!b.dead)}

// ---------------- 컴퓨터 ----------------
function botAI(q,dt){if(q.hp<=0)return;q.ai=q.ai||{t:0,sx:0,sy:0};const a=q.ai;a.t-=dt;
 const foes=S.list.filter(o=>o!==q&&o.hp>0);if(!foes.length){moveQ(q,0,0,dt);return}let f=foes[0],bd=1e9;for(const o of foes){const d=Math.hypot(o.x-q.x,o.y-q.y);if(d<bd){bd=d;f=o}}
 // 피하기
 let ix=0,iy=0;for(const b of S.bs){if(b.o===q.id)continue;const rx=q.x-b.x,ry=q.y-b.y,dd=Math.hypot(rx,ry);if(dd<90){const vn=Math.hypot(b.vx,b.vy),dot=(rx*b.vx+ry*b.vy)/vn;if(dot>0){ix+=-b.vy/vn*(a.sx||1)*1.4;iy+=b.vx/vn*(a.sx||1)*1.4}}}
 if(a.t<=0){a.t=.8+Math.random()*1.2;a.sx=Math.random()<.5?-1:1;a.want=110+Math.random()*90}
 const dx=f.x-q.x,dy=f.y-q.y,dn=Math.hypot(dx,dy)||1;const k=(dn-a.want)/60;ix+=dx/dn*Math.max(-1,Math.min(1,k))+(-dy/dn)*a.sx*.6;iy+=dy/dn*Math.max(-1,Math.min(1,k))+(dx/dn)*a.sx*.6;
 {const it=S.items.find(it=>it.on&&!it.got&&gt()>=it.t+1&&Math.hypot(it.x-q.x,it.y-q.y)<200);if(it){const ux=it.x-q.x,uy=it.y-q.y,ul=Math.hypot(ux,uy)||1;ix+=ux/ul*1.6;iy+=uy/ul*1.6}}
 moveQ(q,ix,iy,dt);
 const cb=(G.comp&&G.comp.is('balloon'));if(q.cd<=0&&gt()>1.5&&dn<BRANGE+20&&Math.random()<dt*(cb?(.55+G.comp.T*.07)*(G.comp.bf.rate||1):1.1)){const lead=dn/BSPD;let tx=f.x+(f.walk?f.dx*SPD*lead*.6:0)-q.x,ty=f.y+(f.walk?f.dy*SPD*lead*.6:0)-q.y;const an=Math.atan2(ty,tx)+(Math.random()-.5)*(cb?(.62-G.comp.T*.035)*(G.comp.bf.aim||1):.4);throwB(q,[Math.cos(an),Math.sin(an)],Math.hypot(tx,ty)+15)}}

// ---------------- 아이템 ----------------
function itemPlan(seed){const r=rng(seed^0x5eed),L=[];for(let k=1;k*IT_GAP<TLIM;k++){let x=320,y=230;for(let i=0;i<40;i++){x=40+r()*(AW-80);y=40+r()*(AH-80);if(!blocked0(x,y,PR+6))break}L.push({k,t:k*IT_GAP,type:IK[Math.floor(r()*IK.length)],x:Math.round(x),y:Math.round(y),on:false,got:null})}return L}
function blocked0(x,y,r){if(x<r||y<r||x>AW-r||y>AH-r)return true;for(const c of S.map.cr)if(x>c.x-r&&x<c.x+c.w+r&&y>c.y-r&&y<c.y+c.h+r)return true;return false}
function giveItem(q,it){const k=it.type;if(k==='heart')q.hp=Math.min(HEARTS,q.hp+1);else if(k==='boots')q.spdT=10;else if(k==='big')q.bigT=30;else if(k==='shield')q.shield=20;else if(k==='twin')q.twinT=15;
 S.fx.push({k:'txt',x:q.x,y:q.y-52,s:`${ITEMS[k].e} ${ITEMS[k].n}!`,t:-.0,big:1});plop(1200);if(q.me){S.itemMsg={s:`${ITEMS[k].e} ${ITEMS[k].n} · ${ITEMS[k].d}`,t:0};if(G.vib)G.vib(30)}}
function itemStep(t){if(S.over)return;for(const it of S.items){if(!it.on&&t>=it.t){it.on=true;S.itemMsg={s:'🎁 아이템이 떨어져요!',t:0};plop(700)}
  if(!it.on||it.got||t<it.t+1)continue;
  for(const q of S.list){if(q.hp<=0||!(q.me||q.bot))continue;if(Math.hypot(q.x-it.x,q.y-6-it.y)<PR+14){it.got=q.id;giveItem(q,it);if(q.me)MP.myI=[...(MP.myI||[]),it.k].slice(-6);break}}}
 if(S.itemMsg){S.itemMsg.t+=1/60;if(S.itemMsg.t>2.5)S.itemMsg=null}}
// ---------------- 진행 ----------------
const gt=()=>S.st?(Date.now()-S.st)/1000:S.t;
function step(dt){const g=S;if(!g.st)g.t+=dt;const t=gt();g.shake=Math.max(0,(g.shake||0)-dt);
 for(const q of g.list){q.cd=Math.max(0,q.cd-dt);q.inv=Math.max(0,q.inv-dt);
  if(q.me){if(t>=0&&!g.over&&q.hp>0){const ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x,iy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y;moveQ(q,ix,iy,dt);if(keys[' ']||keys.j)throwB(q)}else q.walk=false}
  else if(q.bot){if(t>=0&&!g.over)botAI(q,dt);else q.walk=false}
  else if(q.tx!=null){q.x+=(q.tx-q.x)*Math.min(1,dt*10);q.y+=(q.ty-q.y)*Math.min(1,dt*10)}}
 for(const q of g.list){q.spdT=Math.max(0,q.spdT-dt);q.bigT=Math.max(0,q.bigT-dt);q.twinT=Math.max(0,q.twinT-dt);if(q.shield)q.shield=Math.max(0,q.shield-dt)}itemStep(t);
 stepB(dt);for(const f of g.fx)f.t+=dt;g.fx=g.fx.filter(f=>f.t<(f.k==='splash'?.45:1.1));for(const p of g.pud)p.t+=dt;g.pud=g.pud.filter(p=>p.t<4);
 if(!g.over&&t>=0){const alive=g.list.filter(q=>q.hp>0);if(alive.length<=1&&g.list.length>1||t>=TLIM){g.over=true;g.endT=t;setTimeout(results,1400)}}
 mpTick(dt)}

// ---------------- 소리 ----------------
let ac=null;function plop(f){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.4,t+.12);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.16)}catch(e){}}

// ---------------- 그리기 ----------------
function resize(){VW=G.rot?innerHeight:innerWidth;VH=G.rot?innerWidth:innerHeight;dpr=G.dpr(2);cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr);cv.style.width=VW+'px';cv.style.height=VH+'px'}
function px(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function txt(s,x,y,size,c,al){cx.textAlign=al||'center';cx.font=`700 ${size}px Galmuri11,system-ui,sans-serif`;cx.lineWidth=Math.max(3,size/5);cx.strokeStyle='#14162c';cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
function heart(x,y,c){px(c,x+1,y,3,2);px(c,x+5,y,3,2);px(c,x,y+1,9,3);px(c,x+1,y+4,7,2);px(c,x+3,y+6,3,2)}
function draw(dt){const g=S,t=gt(),me=g.me;const fit=Math.min(VW/(AW+20),(VH-50)/(AH+20)),sc=Math.max(fit,Math.min(1.25,Math.min(VW,VH*1.6)/430));
 const vw=VW/sc,vh=VH/sc;let camX=AW/2,camY=AH/2;if(vw<AW+20){camX=Math.max(vw/2-10,Math.min(AW-vw/2+10,me.x))}if(vh<AH+60){camY=Math.max(vh/2-40,Math.min(AH-vh/2+10,me.y))}
 const sh=g.shake?(Math.random()-.5)*8*g.shake/.3:0;CAM.sc=sc;CAM.ox=VW/2-camX*sc;CAM.oy=VH/2-camY*sc+10;cx.setTransform(dpr*sc,0,0,dpr*sc,dpr*(VW/2-camX*sc+sh),dpr*(VH/2-camY*sc+10));cx.imageSmoothingEnabled=false;
 px('#2c5a26',-400,-400,AW+800,AH+800);
 for(let y=0;y<AH;y+=20)for(let x=0;x<AW;x+=20)px(((x+y)/20)%2?'#7cc95a':'#74c052',x,y,20,20);
 for(const [x,y,k] of g.map.flowers)px(['#fff36b','#ffffff','#ff9ad5','#9ad8ff'][k],x,y,3,3);
 px('#8b5a2b',-8,-8,AW+16,8);px('#8b5a2b',-8,AH,AW+16,8);px('#8b5a2b',-8,0,8,AH);px('#8b5a2b',AW,0,8,AH);
 for(const p of g.pud){cx.globalAlpha=Math.max(0,.5-p.t/8);px('#4aa8f0',p.x-16,p.y-6,32,12);px('#4aa8f0',p.x-10,p.y-9,20,18);cx.globalAlpha=1}
 for(const c of g.map.cr){px('rgba(0,0,0,.2)',c.x+3,c.y+5,c.w,c.h);px('#a5702f',c.x,c.y,c.w,c.h);px('#c98d45',c.x+2,c.y+2,c.w-4,c.h-4);px('#a5702f',c.x+2,c.y+c.h/2-1,c.w-4,3);px('#a5702f',c.x+c.w/2-1,c.y+2,3,c.h-4);px('#e0aa63',c.x+2,c.y+2,c.w-4,2)}
 const keep=ctx;ctx=cx;try{for(const q of [...g.list].sort((a,b)=>a.y-b.y)){if(q.hp<=0){cx.globalAlpha=.35}else if(q.inv>0&&Math.floor(t*12)%2)cx.globalAlpha=.5;
   px('rgba(0,0,0,.18)',q.x-10,q.y-2,20,5);drawMochi(q.x,q.y,{ev:q.me?P.ev|0:G.plEv(q.id),skin:q.me?P.skin:(q.sk||G.plSk(q.id)),ph:q.me?(P.look&&P.look.ph):G.plPh(q.id),acc:q.me?P.acc:null,body:q.body,look:q.me?(P.look||{}):{},dx:q.dx*.8,dy:q.dy*.5,t:t,walk:q.walk,scale:.85});cx.globalAlpha=1;
   if(q.hp>0&&q.shield>0){cx.strokeStyle='rgba(140,210,255,.85)';cx.lineWidth=2;cx.beginPath();cx.arc(q.x,q.y-12,17,0,6.283);cx.stroke()}if(q.hp>0&&q.spdT>0&&q.walk){px('rgba(255,255,255,.6)',q.x-q.dx*16-2,q.y-4-q.dy*16,4,2);px('rgba(255,255,255,.4)',q.x-q.dx*24-2,q.y-4-q.dy*24,4,2)}
   if(q.hp>0)for(let i=0;i<HEARTS;i++)heart(q.x-15+i*10,q.y-46,i<q.hp?'#ff5a7a':'#4a3a5a');txt(q.name,q.x,q.y+14,8,q.me?'#ffe08a':'#ffffff');
   if(q.me&&q.hp>0&&t>=0){const a=aimNow();if(a){const [dx,dy,rg]=a,sx=q.x+dx*14,sy=q.y-8+dy*14,tx=sx+dx*rg,ty=sy+dy*rg,SPx=SPLASH*(q.bigT>0?1.3:1);for(let d=10;d<rg;d+=12)px('rgba(255,255,255,.85)',sx+dx*d-2,sy+dy*d-2,4,4);
     cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=2;cx.setLineDash([4,3]);cx.beginPath();cx.ellipse(tx,ty,SPx,SPx*.6,0,0,6.283);cx.stroke();cx.setLineDash([]);px('#ff5a7a',tx-3,ty-3,6,6)}
    else{px('rgba(255,255,255,.7)',q.x+q.dx*26-2,q.y-10+q.dy*26-2,4,4);px('rgba(255,255,255,.4)',q.x+q.dx*36-1.5,q.y-10+q.dy*36-1.5,3,3)}}}}finally{ctx=keep}
 for(const it of g.items){if(!it.on||it.got)continue;const fall=Math.max(0,it.t+1-t),yy=it.y-fall*220,bob=fall>0?0:Math.sin(t*4+it.k)*2;cx.globalAlpha=.25+.35*(1-Math.min(1,fall));px('rgba(0,0,0,.6)',it.x-8,it.y+4,16,4);cx.globalAlpha=1;
  if(fall<=0){cx.globalAlpha=.35+.25*Math.sin(t*6);cx.fillStyle='#fff6a8';cx.beginPath();cx.arc(it.x,it.y-6,13,0,6.283);cx.fill();cx.globalAlpha=1}
  cx.font='16px system-ui,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(ITEMS[it.type].e,it.x,yy-6+bob);cx.textBaseline='alphabetic'}
 for(const b of g.bs){const k=b.d/b.rg,z=Math.sin(Math.min(1,k)*Math.PI)*18,bs=b.big?1.4:1;px('rgba(0,0,0,.2)',b.x-5*bs,b.y+4,10*bs,4);const y=b.y-z;px('#2f7fd8',b.x-6*bs,y-6*bs,12*bs,12*bs);px('#5aaaff',b.x-5*bs,y-5*bs,10*bs,10*bs);px('#bfe3ff',b.x-3*bs,y-3*bs,3*bs,3*bs);px('#2f7fd8',b.x-1,y-9*bs,2,3)}
 for(const f of g.fx){if(f.k==='splash'){const r=6+f.t*70;cx.globalAlpha=Math.max(0,1-f.t/.45);for(let i=0;i<10;i++){const an=i/10*6.28;px('#7cc4ff',f.x+Math.cos(an)*r-2,f.y+Math.sin(an)*r*.6-2,4,4)}cx.globalAlpha=1}
  else if(f.k==='txt'){cx.globalAlpha=Math.max(0,1-f.t);txt(f.s,f.x,f.y-f.t*20,f.big?11:10,f.big?'#ffe08a':'#ffffff');cx.globalAlpha=1}}
 cx.setTransform(dpr,0,0,dpr,0,0);hud(t)}
function aimNow(){const MR=maxR(S&&S.me);if(AIM.on&&AIM.len>=14)return[AIM.dx,AIM.dy,70+Math.min(1,(AIM.len-14)/70)*(MR-70)];
 if(AIM.mouse){const me=S.me,dx=AIM.mouse[0]-me.x,dy=AIM.mouse[1]-(me.y-8),d=Math.hypot(dx,dy);if(d>8)return[dx/d,dy/d,Math.min(MR,d)]}return null}
function hud(t){const g=S,me=g.me,sat=window.__sat||0;px('rgba(14,20,40,.8)',8,8+sat,210,40);
 for(let i=0;i<HEARTS;i++){cx.save();cx.translate(16+i*24,16+sat);cx.scale(2,2);heart(0,0,i<me.hp?'#ff5a7a':'#4a3a5a');cx.restore()}
 const alive=g.list.filter(q=>q.hp>0).length;txt(`남은 모찌 ${alive}/${g.list.length}`,150,26+sat,11,'#ffffff');txt(`${Math.max(0,Math.ceil(TLIM-Math.max(0,t)))}초`,150,42+sat,11,'#ffe08a');
 {const L=[];if(me.spdT>0)L.push(`👟${Math.ceil(me.spdT)}`);if(me.bigT>0)L.push(`🎈${Math.ceil(me.bigT)}`);if(me.shield>0)L.push(`🫧${Math.ceil(me.shield)}`);if(me.twinT>0)L.push(`🎯${Math.ceil(me.twinT)}`);if(L.length)txt(L.join('  '),14,62+sat,12,'#ffffff','left');
  const nx=g.items.find(it=>!it.on);if(nx&&t>=0)txt(`다음 아이템 ${Math.max(0,Math.ceil(nx.t-t))}초`,VW-14,VH-14,10,'#cfe8ff','right');if(g.itemMsg)txt(g.itemMsg.s,VW/2,70+sat,13,'#ffe08a')}
 if(t<0){const n=Math.ceil(-t);G.VS.tick(S,-t,n,S.list);txt(n<=3?String(n):'준비',VW/2,VH*.42,60,'#ffe08a');txt('던지기 버튼을 누른 채 끌어서 조준하고 떼면 발사!',VW/2,VH*.42+34,13,'#ffffff')}
 else if(t<1)txt('시작!',VW/2,VH*.42,50,'#7dff8a');
 if(me.hp<=0&&!g.over&&!g.spec)txt('탈락했어요 · 끝까지 구경해요',VW/2,VH*.3,15,'#ffffff');
 if(g.over)txt('경기 끝!',VW/2,VH*.42,40,'#ffe08a');
 if(MP.on&&!MP.host&&!g.st)txt('방장 기다리는 중…',VW/2,VH/2,16,'#ffffff')}

// ---------------- 결과 ----------------
function rank(){return[...S.list].sort((a,b)=>(b.hp>0)-(a.hp>0)||b.hp-a.hp||(b.outT||0)-(a.outT||0))}
function results(){if(resShown||!running)return;resShown=true;const r=rank(),me=S.me,i=r.indexOf(me);if(S.spec){openPanel('blres','물풍선 전쟁 결과 (관전)',`<div class="rcres">${r.map((q,k)=>`<div class="q"><b>${k+1}등</b> ${esc(q.name)}<span style="float:right">${q.hp>0?'❤'.repeat(q.hp):'탈락'}</span></div>`).join('')}</div><div class="btns"><button class="pb main" id="blBack">광장으로</button></div>`,p=>{p.querySelector('#blBack').onclick=()=>{closePanel();stop()}});return}if((G.comp&&G.comp.is('balloon'))){if(i===0&&r.length>1&&G.recAdd)G.recAdd('balloon');G.comp.report('balloon',{place:i+1,n:r.length,hp:me.hp});return}if(i===0&&r.length>1&&G.recAdd)G.recAdd('balloon');if(G.earn)G.earn('balloon',i+1,r.length);
 const rows=r.map((q,k)=>`<div class="q"><b>${k+1}등</b> ${esc(q.name)}${q.me?' (나)':''}<span style="float:right">${q.hp>0?'❤'.repeat(q.hp):'탈락'}</span></div>`).join('');
 openPanel('blres','물풍선 전쟁 결과',`<p class="txt" style="font-size:24px;text-align:center;color:#ffe08a;margin:4px 0">${i===0?'우승! 최후의 모찌':`${i+1}등`}</p><div class="rcres">${rows}</div>
 <div class="btns">${MP.on?'':'<button class="pb main" id="blAgain">다시 하기</button>'}<button class="pb${MP.on?' main':''}" id="blBack">광장으로</button></div>`,
 p=>{const a=p.querySelector('#blAgain');if(a)a.onclick=()=>{closePanel();stop(true);start(null)};p.querySelector('#blBack').onclick=()=>{closePanel();stop()}})}

// ---------------- 온라인 ----------------
function mpSetup(mp){Object.assign(MP,{on:false,host:false,room:null,me:'me',hostPeer:'',unsub:null,sendT:0,peers:new Map(),myB:[],bn:0});if(!mp)return;
 Object.assign(MP,{on:true,host:mp.host,room:mp.room,me:mp.me,hostPeer:mp.hostPeer});
 MP.unsub=MP.room.onPeers(ch=>{G.peerLooks(ch);for(const p of ch.left){const q=MP.peers.get(p.peer);if(q){MP.peers.delete(p.peer);S.list=S.list.filter(r=>r!==q);if(S.spec&&S.me===q){S.me=null;G.specFollow(S,S.list);if(!S.me)S.me=q}}
   if(!MP.host&&p.peer===MP.hostPeer&&!S.st)showDialog('물풍선 전쟁이 끝났어요','방장이 나가서 시작하지 못했어요.',[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}])}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;peer(p)}},()=>{})}
function peer(p){const s=p.presence||{},a=s.bl;if(!a)return;let q=MP.peers.get(p.peer);
 if(!q){const i=Array.isArray(MP.mem)?Math.max(0,MP.mem.indexOf(p.peer)):MP.peers.size+1;q=mk({id:p.peer,name:clean(s.n)||'모찌',body:COLS[i%COLS.length],remote:true,seen:new Set(),bInit:false});MP.peers.set(p.peer,q);S.list.push(q);if(S.spec)G.specFollow(S,S.list)}
 q.name=clean(s.n)||'모찌';if(Array.isArray(a.p)){q.tx=+a.p[0];q.ty=+a.p[1];if(!q.x&&!q.y){q.x=q.tx;q.y=q.ty}q.dx=(+a.p[2]||0)/100;q.dy=(+a.p[3]||100)/100;q.walk=!!a.w}
 const hp=Math.max(0,Math.min(HEARTS,a.h|0));if(hp<q.hp&&hp<=0&&q.outT==null)q.outT=gt();if(hp<q.hp)q.inv=.9;q.hp=hp;
 if(Array.isArray(a.b))for(const b of a.b){if(!Array.isArray(b)||q.seen.has(b[0]))continue;q.seen.add(b[0]);if(q.bInit)spawnB(q.id+':'+b[0],q.id,+b[1],+b[2],+b[3]/100,+b[4]/100,+b[5]||BRANGE,!!b[6])}
 q.bInit=true;q.shield=a.sh?1:0;q.spdT=a.sp?1:0;
 if(Array.isArray(a.it))for(const k of a.it){const it=S.items.find(i=>i.k===k);if(it&&!it.got){it.got=q.id;it.on=true;S.fx.push({k:'txt',x:it.x,y:it.y-20,s:`${q.name}: ${ITEMS[it.type].n}`,t:0})}}
 if(!MP.host&&p.peer===MP.hostPeer&&a.st&&!S.st){S.st=+a.st}}
function mpTick(dt){if(!MP.on||S.spec)return;MP.sendT-=dt;if(MP.sendT>0)return;MP.sendT=.1;const q=S.me;
 const bl={p:[Math.round(q.x),Math.round(q.y),Math.round(q.dx*100),Math.round(q.dy*100)],w:q.walk?1:0,h:q.hp,b:MP.myB,it:MP.myI||[],sh:q.shield>0?1:0,sp:q.spdT>0?1:0};if(MP.host)bl.st=S.st;
 MP.room.presence({n:G.settings.nick||'모찌',...G.myLook(),bl}).catch(()=>{})}

// ---------------- 대기실 ----------------
const LB={mode:null,timer:0,code:''};
const lobbyOn=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
const lobbyMe=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
const lobbyPeers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
const lobbySet=v=>{if(NET.room)NET.room.presence({bq:v}).catch(()=>{})};
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
function openLobby(){lobbyStop();const on=lobbyOn();
 openPanel('blparty','물풍선 전쟁',`<p class="txt">물풍선을 던져서 친구를 맞혀요! 하트 ${HEARTS}개를 다 잃으면 탈락, <b>마지막까지 남은 모찌</b>가 이겨요.<br>나무 상자 뒤에 숨으면 물풍선을 막을 수 있어요. 물풍선은 멀리 가면 터져서 주변까지 적셔요.<br><b>30초마다 아이템</b>이 떨어져요: ❤️ 하트 · 👟 헤르메스의 신발(빨라짐) · 🎈 거대 물풍선(멀리 · 크게) · 🫧 물방울 방패(한 번 막기) · 🎯 쌍둥이 물풍선(2개씩)<br><b>조준</b>: 던지기 버튼을 누른 채 끌면 방향과 거리를 정할 수 있어요. 떼면 날아가요! (그냥 톡 누르면 보는 방향으로 던져요 · 컴퓨터는 마우스로 가리키고 클릭)</p>
 <div class="c3pp"><button class="pb main" data-n="1">혼자 (컴퓨터 3명)</button>${[2,3,4,5,6].map(n=>`<button class="pb" data-n="${n}" ${on?'':'disabled'}>${n}명 방</button>`).join('')}</div>
 ${on?'<div id="blrooms"></div>':'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요.</p>'}`,
 p=>{p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();setTimeout(()=>start(null),50)}else hostWait(n)})});
 if(on){renderRooms();LB.timer=setInterval(()=>{if(panelKind!=='blparty'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},500)}}
function renderRooms(){const el=$('blrooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.bq&&p.presence.bq.h&&!p.presence.bq.go);
 const cnt=r=>1+ps.filter(q=>q.presence&&q.presence.bq&&q.presence.bq.j===r.peer).length;const sig=rooms.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rooms.map(r=>`<div class="q"><b>${esc(clean(r.presence.n)||'모찌')}님의 방</b> · ${cnt(r)}/${+r.presence.bq.n||2}명<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title){openPanel('blwait',title,'<p class="txt" id="blwt" style="white-space:pre-line"></p><div class="btns"><button class="pb" id="blwc">취소</button></div>',p=>{p.querySelector('#blwc').onclick=()=>{lobbyStop();closePanel()}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.code=Math.random().toString(36).slice(2,8);lobbySet({h:1,n,c:LB.code});waitPanel(`${n}명 물풍선 전쟁 · 친구 기다리는 중`);
 LB.timer=setInterval(()=>{if(panelKind!=='blwait'){lobbyStop();return}const me=lobbyMe(),js=lobbyPeers().filter(p=>p.presence&&p.presence.bq&&p.presence.bq.j===me).sort((a,b)=>(a.presence.bq.t||0)-(b.presence.bq.t||0));
  $('blwt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명\n친구가 분홍 포탈에서 입장 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>clean(p.presence.n)||'모찌')].slice(0,n).join(' · ')}`;
  if(1+js.length>=n){clearInterval(LB.timer);LB.timer=0;const m=js.slice(0,n-1).map(p=>p.peer),name='balloon-'+LB.code,sd=(Math.random()*1e9)|0;lobbySet({h:1,n,c:LB.code,go:name,m,sd});LB.mode='going';$('blwt').textContent='모두 모였어요! 시작해요…';
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();start({host:true,room,hostPeer:me,me,mem:[me,...m],sd,name})}).catch(()=>{toast('방을 열지 못했어요');lobbyStop();closePanel()})}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='blwait'){lobbyStop();return}const me=lobbyMe(),h=lobbyPeers().find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.bq;
  if(!c||!c.h){$('blwt').textContent='방이 없어졌어요.';lobbyStop();return}$('blwt').textContent=`${clean(h.presence.n)||'모찌'}님의 방\n모두 모이면 자동으로 시작해요.`;
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('blwt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   LB.mode='going';NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();start({host:false,room,hostPeer,me,mem:[hostPeer,...c.m],sd:c.sd|0,name:String(c.go)})}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}

// ---------------- 시작 · 끝 ----------------
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{const n=window.__blSpeed||1;for(let i=0;i<n;i++)step(dt);draw(dt)}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function start(mp){cv=$('blCv');cx=cv.getContext('2d');resShown=false;const sd=mp?mp.sd||1:(Math.random()*1e9)|0;
 const li=mp&&Array.isArray(mp.mem)?Math.max(0,mp.mem.indexOf(mp.me)):0,sp=SPAWN[li%SPAWN.length];
 const spec=!!(mp&&mp.spec),me=spec?mk({id:'spec',name:'',body:COLS[0],x:sp[0],y:sp[1],spec:true,remote:true}):mk({id:mp?mp.me:'me',name:G.settings.nick||'모찌',body:P.body||COLS[0],me:true,x:sp[0],y:sp[1]});
 S={spec,map:makeMap(sd),list:spec?[]:[me],me,bs:[],fx:[],pud:[],t:-3.5,st:0,over:false,items:[],itemMsg:null};S.items=itemPlan(sd);MP.myI=[];
 if(!mp)for(let i=1;i<4;i++){const s=SPAWN[i];S.list.push(mk({id:'bot'+i,name:['말랑이','쫀득이','몽글이'][i-1],body:COLS[i],bot:true,x:s[0],y:s[1]}))}
 G.playing=mp&&!spec&&mp.name?{g:'balloon',r:String(mp.name).slice(0,40),m:mp.mem.slice(0,8),h:mp.hostPeer,sd}:null;mpSetup(mp);if(mp){MP.mem=mp.mem;if(mp.host)S.st=Date.now()+4000}
 keys={};thBtn=false;$('app').classList.add('inballoon');$('balloon').style.display='block';resize();G.scene='balloon';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){G.playing=null;if(S&&S.spec)G.specUI.off();if(MP.on){try{MP.unsub&&MP.unsub()}catch(e){}MP.room&&MP.room.leave().catch(()=>{});MP.on=false}running=false;cancelAnimationFrame(raf);if(restart)return;
 $('balloon').style.display='none';$('app').classList.remove('inballoon');G.scene='plaza';const p=PLAZA.portals.find(q=>q.game==='balloon')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
addEventListener('resize',()=>{if(running)setTimeout(resize,60)});
G.specStart=G.specStart||{};G.specStart.balloon=(gp,room,me)=>{start({spec:true,host:false,room,hostPeer:gp.h,me,mem:gp.m,sd:gp.sd|0});G.specUI.on({name:()=>S&&S.me&&!S.me.spec?S.me.name+(S.me.hp>0?' '+'❤'.repeat(S.me.hp):' (탈락)'):'',next:()=>G.specNext(S,S.list),out:()=>stop()})};
$('blExit').onclick=()=>showDialog('물풍선 전쟁 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
const tb=$('blThrow');
const aimMove=e=>{const r=tb.getBoundingClientRect(),sx=e.clientX-(r.left+r.width/2),sy=e.clientY-(r.top+r.height/2),dx=G.rot?sy:sx,dy=G.rot?-sx:sy,l=Math.hypot(dx,dy);AIM.len=l;if(l>0){AIM.dx=dx/l;AIM.dy=dy/l}};
tb.addEventListener('pointerdown',e=>{e.preventDefault();if(AIM.id!=null)return;AIM.id=e.pointerId;AIM.on=true;AIM.len=0;try{tb.setPointerCapture(e.pointerId)}catch(_){}});
tb.addEventListener('pointermove',e=>{if(e.pointerId===AIM.id)aimMove(e)});
const aimEnd=(e,fire)=>{if(e.pointerId!==AIM.id)return;AIM.id=null;if(fire&&running&&S){const a=aimNow();if(a)throwB(S.me,[a[0],a[1]],a[2]);else throwB(S.me)}AIM.on=false;AIM.len=0};
tb.addEventListener('pointerup',e=>aimEnd(e,true));tb.addEventListener('pointercancel',e=>aimEnd(e,false));
// 컴퓨터(마우스): 화면을 가리키면 조준, 클릭하면 던지기
const toWorld=e=>{const r=cv.getBoundingClientRect();let lx,ly;if(G.rot){lx=e.clientY-r.top;ly=r.right-e.clientX}else{lx=e.clientX-r.left;ly=e.clientY-r.top}return[(lx-CAM.ox)/CAM.sc,(ly-CAM.oy)/CAM.sc]};
$('blCv').addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&running)AIM.mouse=toWorld(e)});
$('blCv').addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')AIM.mouse=null});
$('blCv').addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||!running||!S)return;AIM.mouse=toWorld(e);const a=aimNow();if(a)throwB(S.me,[a[0],a[1]],a[2])});
addEventListener('keydown',e=>{if(!running)return;const k=e.key.toLowerCase();keys[k]=true;if(k===' '||k.startsWith('arrow'))e.preventDefault()});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
return{start,stop,openLobby,step,throwB,get state(){return S},get running(){return running},get MP(){return MP},AW,AH}})();
G.Balloon=Balloon;
G.on('enterGame',id=>{if(id==='balloon')Balloon.openLobby()});
