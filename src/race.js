
// =====================================================================
//  노란 포탈 · 모찌 레이스 — 반복되는 도로를 달려 먼저 결승선에 닿으면 1등!
//  장애물: 미끄러운 얼음, 진흙, 움직이는 벽, 움직이는 문, 굴러오는 통나무, 고깔 줄, 가속 발판
// =====================================================================
const Race=(()=>{
const IMG=new Image();IMG.src='race.webp';
const TW=1024,TH=1536,RX0=300,RX1=731,LEN=TH*8,R=14,MAXV=235;
const COLORS=['#fff4e2','#ffe0e6','#e3f0ff','#e8ffe0','#fff1cc','#efe3ff','#dff7f7','#ffd9c2'];
const RACER_COL=['#fff4e2','#ffb3c4','#a9d4ff','#b8f0a6'];
let cv,cx,VWr=0,VHr=0,dpr=1,running=false,raf=0,last=0,S=null;
const MPR={on:false,host:false,room:null,hostPeer:'',me:'',peers:new Map(),unsub:null,sendT:0};
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);

// ---------------- 코스 만들기 (같은 seed → 모두 같은 코스) ----------------
function makeCourse(seed){const r=rng(seed),ob=[];const W=RX1-RX0;let y=LEN-620,i=0;
 const pick=a=>a[Math.floor(r()*a.length)];
 while(y>520){const hard=1-y/LEN;const kinds=i<2?['ice','mud','cones','boost']:['ice','mud','wall','gate','log','cones','boost','wall','gate','log','ice'];const k=pick(kinds);
  if(k==='ice'){const w=W*(.45+r()*.55);ob.push({t:'ice',x:RX0+r()*(W-w),y:y-90,w,h:150+r()*120})}
  else if(k==='mud'){const n=1+(r()<.5);for(let j=0;j<n;j++){const w=110+r()*90;ob.push({t:'mud',x:RX0+r()*(W-w),y:y-40-j*70,w,h:70})}}
  else if(k==='wall'){const w=130+r()*50;ob.push({t:'wall',w,h:26,y,per:2.2+r()*2.2-hard,ph:r()*6.3,solid:1})}
  else if(k==='gate'){ob.push({t:'gate',gap:96+(1-hard)*30,h:26,y,per:2.6+r()*2,ph:r()*6.3,solid:1})}
  else if(k==='log'){ob.push({t:'log',w:110,h:24,y,per:1.8+r()*1.6-hard*.5,ph:r()*6.3,dir:r()<.5?-1:1})}
  else if(k==='cones'){const gap=1+Math.floor(r()*4);for(let l=0;l<5;l++){if(l===gap)continue;const lx=RX0+W*(l+.5)/5;ob.push({t:'cone',x:lx-18,y:y-10,w:36,h:22,solid:1})}}
  else if(k==='boost'){const l=Math.floor(r()*5);ob.push({t:'boost',x:RX0+W*l/5+12,y:y-30,w:W/5-24,h:64})}
  if(k!=='boost'&&r()<.35){const l=Math.floor(r()*5);ob.push({t:'boost',x:RX0+W*l/5+12,y:y-230,w:W/5-24,h:64})}
  y-=360+r()*170-hard*60;i++}
 return ob}
function obRect(o,t){if(o.t==='wall'){const a=(RX1-RX0-o.w)/2,c=(RX0+RX1)/2+a*Math.sin(t*Math.PI*2/o.per+o.ph);return[[c-o.w/2,o.y,o.w,o.h]]}
 if(o.t==='gate'){const a=(RX1-RX0-o.gap)/2-30,c=(RX0+RX1)/2+a*Math.sin(t*Math.PI*2/o.per+o.ph);return[[RX0-10,o.y,c-o.gap/2-RX0+10,o.h],[c+o.gap/2,o.y,RX1+10-c-o.gap/2,o.h]]}
 if(o.t==='log'){const W=RX1-RX0+o.w,p=((t/o.per+o.ph)%1+1)%1,x=o.dir>0?RX0-o.w+p*W:RX1-p*W;return[[x,o.y,o.w,o.h]]}
 return[[o.x,o.y,o.w,o.h]]}
const inRect=(x,y,[rx,ry,rw,rh],m=0)=>x>rx-m&&x<rx+rw+m&&y>ry-m&&y<ry+rh+m;

// ---------------- 달리는 모찌 ----------------
function racer(o){return{x:o.x,y:LEN-120,vx:0,vy:0,dx:0,dy:-1,walk:false,stun:0,inv:0,boost:0,dashT:0,dashCd:0,fin:null,ice:false,...o}}
function newState(seed,list){const ob=makeCourse(seed);return{seed,ob,racers:list,t:-3.5,st:0,ended:false,res:false,me:list.find(q=>q.me),banner:null,finCount:0,fx:[]}}
function raceT(){return S.st?(Date.now()-S.st)/1000:S.t}
function stepRacer(q,ix,iy,dt,t){if(q.fin!=null){q.vy=Math.max(q.vy,-90);q.vx*=.9;q.y+=q.vy*dt;q.walk=true;return}
 q.stun=Math.max(0,q.stun-dt);q.inv=Math.max(0,q.inv-dt);q.boost=Math.max(0,q.boost-dt);q.dashT=Math.max(0,q.dashT-dt);q.dashCd=Math.max(0,q.dashCd-dt);
 let mul=q.skill||1,ice=false,mud=false;
 for(const o of S.ob){if(Math.abs(o.y-q.y)>320)continue;
  if(o.t==='ice'&&inRect(q.x,q.y,[o.x,o.y,o.w,o.h]))ice=true;
  else if(o.t==='mud'&&inRect(q.x,q.y,[o.x,o.y,o.w,o.h],-6))mud=true;
  else if(o.t==='boost'&&inRect(q.x,q.y,[o.x,o.y,o.w,o.h])){if(q.boost<.9&&q.me)S.fx.push({k:'txt',x:q.x,y:q.y-40,s:'가속!',t:0});q.boost=1.3}}
 if(mud)mul*=.45;if(q.boost>0)mul*=1.7;if(q.dashT>0)mul*=1.6;q.ice=ice;
 let l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l;l=1}if(q.stun>0){ix=iy=0}
 const tx=ix*MAXV*mul,ty=iy*MAXV*mul,k=ice?Math.min(1,dt*1.1):Math.min(1,dt*11);q.vx+=(tx-q.vx)*k;q.vy+=(ty-q.vy)*k;
 if(l>.15){q.dx=ix;q.dy=iy}q.walk=Math.hypot(q.vx,q.vy)>25;
 q.x+=q.vx*dt;q.y+=q.vy*dt;
 // 단단한 장애물 밀어내기 · 통나무 맞으면 기절
 for(const o of S.ob){if(Math.abs(o.y-q.y)>60)continue;
  for(const rc of obRect(o,t)){if(!inRect(q.x,q.y,rc,R))continue;
   if(o.t==='log'){if(q.inv<=0){q.stun=.8;q.inv=1.6;q.vy=220;q.vx=o.dir*120;if(q.me){S.fx.push({k:'txt',x:q.x,y:q.y-40,s:'꽈당!',t:0});shake=.3}}continue}
   const [rx,ry,rw,rh]=rc,L=q.x-(rx-R),Rr=rx+rw+R-q.x,U=q.y-(ry-R),D=ry+rh+R-q.y,m=Math.min(L,Rr,U,D);
   if(m===U){q.y=ry-R;q.vy=Math.min(q.vy,0)}else if(m===D){q.y=ry+rh+R;q.vy=Math.max(q.vy,0)}else if(m===L){q.x=rx-R;q.vx=Math.min(q.vx,0)}else{q.x=rx+rw+R;q.vx=Math.max(q.vx,0)}}}
 q.x=clamp(q.x,RX0+R,RX1-R);q.y=Math.min(q.y,LEN-40);
 if(q.y<=0&&q.fin==null){q.fin=t;S.finCount++;q.place=S.finCount;if(q.me){banner(`골인! ${q.place}등`,`기록 ${fmt(t)}`);fanfare()}}}
let shake=0;
function fmt(t){t=Math.max(0,t);return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}.${Math.floor(t*10%10)}`}
function banner(a,b){S.banner={a,b,t:2.8}}
function fanfare(){for(let i=0;i<40;i++)S.fx.push({k:'conf',x:S.me.x+(Math.random()-.5)*300,y:S.me.y-200-Math.random()*200,vx:(Math.random()-.5)*80,vy:40+Math.random()*80,c:COLORS[i%8],t:0})}

// 컴퓨터 모찌: 앞을 보고 덜 위험한 칸으로
function botInput(q,t,dt){q.think=(q.think||0)-dt;if(q.think<=0){q.think=.22+Math.random()*.15;let best=q.x,bc=1e9;
  for(let i=0;i<=10;i++){const x=RX0+R+(RX1-RX0-2*R)*i/10;let c=Math.abs(x-q.x)*.4+Math.random()*25;
   for(const o of S.ob){const dy=q.y-o.y;if(dy<-30||dy>280)continue;const tt=t+dy/MAXV;
    for(const rc of obRect(o,tt)){const hit=x>rc[0]-R-10&&x<rc[0]+rc[2]+R+10;if(!hit)continue;
     c+=o.t==='boost'?-60:o.t==='ice'?25:o.t==='mud'?90:o.t==='log'?(q.err?120:260):400}}
   if(c<bc){bc=c;best=x}}q.tx=best}
 return[clamp((q.tx-q.x)/45,-1,1),-1]}

// ---------------- 입력 ----------------
function myInput(){let x=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,y=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;return[x,y]}
function dashMe(){const q=S&&S.me;if(!q||q.dashCd>0||q.stun>0||q.fin!=null||raceT()<0)return;q.dashT=.35;q.dashCd=2.4}

// ---------------- 그리기 ----------------
function resize(){VWr=G.rot?innerHeight:innerWidth;VHr=G.rot?innerWidth:innerHeight;dpr=G.dpr(2);cv.width=Math.round(VWr*dpr);cv.height=Math.round(VHr*dpr);cv.style.width=VWr+'px';cv.style.height=VHr+'px'}
function px(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function drawOb(o,t){const rs=obRect(o,t);
 if(o.t==='ice'){const [x,y,w,h]=rs[0];px('#9fe3ff',x+8,y,w-16,h);px('#9fe3ff',x,y+8,w,h-16);px('#c8f1ff',x+8,y+8,w-16,h-16);cx.fillStyle='#ffffff';for(let i=0;i<w;i+=46){px('#ffffff',x+i+14,y+14+(i%92?20:0),18,4);px('#e8faff',x+i+20,y+h-30-(i%92?10:0),10,4)}px('#6cc6ee',x+8,y+h-4,w-16,4)}
 else if(o.t==='mud'){const [x,y,w,h]=rs[0];px('#6b4423',x+10,y,w-20,h);px('#6b4423',x,y+10,w,h-20);px('#7d5530',x+16,y+10,w-32,h-24);for(let i=12;i<w-12;i+=26)px('#4a2e16',x+i,y+h/2+((i/26|0)%2?6:-8),8,6)}
 else if(o.t==='boost'){const [x,y,w,h]=rs[0];px('#2c2a3c',x,y,w,h);const on=Math.floor(t*6)%3;for(let i=0;i<3;i++){const c=i===on?'#fff36b':'#e2b52c',cy=y+h-14-i*18,mx=x+w/2;for(let s=0;s<5;s++){px(c,mx-4-s*4-4,cy-s*3,6,6);px(c,mx+s*4+2,cy-s*3,6,6)}}}
 else if(o.t==='cone'){const [x,y,w,h]=rs[0];px('rgba(0,0,0,.25)',x+2,y+h-4,w,8);px('#ff7a1a',x+12,y-14,w-24,h+6);px('#ff7a1a',x+6,y+2,w-12,h-6);px('#ffffff',x+8,y+2,w-16,5);px('#d4520c',x,y+h-6,w,6)}
 else if(o.t==='log'){for(const [x,y,w,h] of rs){px('rgba(0,0,0,.25)',x+4,y+h-2,w,8);px('#8a5a2b',x,y,w,h);px('#a8733d',x,y+4,w,6);const off=(t*120*o.dir)%16;for(let i=0;i<w;i+=16)px('#6e4520',x+((i+off+16)%w),y+8,3,h-12);px('#d7a86a',x-2,y+2,8,h-4);px('#d7a86a',x+w-6,y+2,8,h-4);px('#8a5a2b',x,y+9,3,6);px('#8a5a2b',x+w-3,y+9,3,6)}}
 else if(o.t==='wall'||o.t==='gate'){for(const [x,y,w,h] of rs){px('rgba(0,0,0,.28)',x+4,y+h,w,8);px('#b5523b',x,y,w,h);px('#d06a4f',x,y,w,5);for(let r=0;r<2;r++){px('#7a2f22',x,y+8+r*9,w,2);for(let i=(r?10:0);i<w;i+=22)px('#7a2f22',x+i,y+10+r*9-9+9,2,7)}px('#5e2219',x,y+h-2,w,2);px('#5e2219',x,y,2,h);px('#5e2219',x+w-2,y,2,h)}}}
function drawLine(y,check){if(check){const n=Math.ceil((RX1-RX0+12)/16);for(let i=0;i<n;i++)for(let j=0;j<2;j++)px((i+j)%2?'#111':'#fafafa',RX0-6+i*16,y-16+j*16,16,16)}else{px('#fafafa',RX0-6,y-4,RX1-RX0+12,8)}}
const CHEER=[];
function cheerAt(k){if(CHEER[k])return CHEER[k];const r=rng(k*977+13),a=[];for(const side of [0,1])for(let y=24;y<TH;y+=52+Math.floor(r()*14)){
  a.push({x:side?794+r()*22:214+r()*22,y:y+r()*10,side,body:COLORS[Math.floor(r()*COLORS.length)],ph:r()*6,hat:r()<.4,flag:r()<.35?['#ff5a6a','#ffd23f','#4f8dff','#45e07a'][Math.floor(r()*4)]:null})}
 return CHEER[k]=a}
function drawCheer(m,ky,t){const keep=ctx;ctx=cx;try{for(const c of m){const y=ky+c.y,hop=Math.max(0,Math.sin(t*7+c.ph))*6,dir=c.side?-1:1;
  if(c.flag){px('#6d4c41',c.x+dir*14,y-46-hop,2,26);px(c.flag,c.x+dir*14+(dir>0?2:-14),y-46-hop+Math.sin(t*9+c.ph)*1.5,12,8)}
  drawMochi(c.x,y-hop,{body:c.body,look:c.hat?{hat:'sprout'}:{},dx:dir*.8,dy:.3,t:t+c.ph,walk:false,scale:1.05});
  px(c.body,c.x+dir*12,y-30-hop-Math.abs(Math.sin(t*9+c.ph))*5,5,5);px(shade(c.body,-70),c.x+dir*12,y-26-hop,5,1)}}finally{ctx=keep}}
function draw(){const t=raceT(),me=S.me;const sc=Math.min(2,VWr/700,VHr/470);const vw=VWr/sc,vh=VHr/sc;
 const camX=vw<=(RX1-RX0)+120?clamp(me.x,RX0-60+vw/2,RX1+60-vw/2):(RX0+RX1)/2;
 const camY=me.y-vh*.66+(shake>0?(Math.random()-.5)*8:0),sx=(Math.random()-.5)*(shake>0?8:0);
 cx.setTransform(dpr*sc,0,0,dpr*sc,dpr*(VWr/2-(camX-sx)*sc),dpr*(-camY*sc));cx.imageSmoothingEnabled=false;
 cx.fillStyle='#5a9a2c';cx.fillRect(camX-vw/2-4,camY-4,vw+8,vh+8);
 const k0=Math.floor(camY/TH),k1=Math.floor((camY+vh)/TH);
 for(let k=k0;k<=k1;k++){const y=k*TH;if(IMG.complete&&IMG.naturalWidth){if(k&1){cx.save();cx.translate(0,y+TH);cx.scale(1,-1);cx.drawImage(IMG,0,0);cx.restore()}else cx.drawImage(IMG,0,y)}}
 drawLine(0,true);drawLine(LEN-80,false);
 cx.font='700 22px Galmuri11,system-ui,sans-serif';cx.textAlign='center';cx.fillStyle='#fff';cx.fillText('결승선',(RX0+RX1)/2,-28);cx.fillText('출발',(RX0+RX1)/2,LEN-96);
 for(const o of S.ob){if(o.y<camY-200||o.y>camY+vh+200)continue;if(!o.solid&&o.t!=='log')drawOb(o,t)}
 const ents=[];for(const o of S.ob){if(o.y<camY-200||o.y>camY+vh+200)continue;if(o.solid||o.t==='log')ents.push({y:o.y+o.h,d:()=>drawOb(o,t)})}
 for(let k=k0;k<=k1;k++){const m=cheerAt(((k%1000)+1000)%1000);ents.push({y:k*TH,d:()=>drawCheer(m.filter(c=>k*TH+c.y>camY-40&&k*TH+c.y<camY+vh+60),k*TH,t)})}
 for(const q of S.racers)ents.push({y:q.y,d:()=>drawRacer(q,t)});
 ents.sort((a,b)=>a.y-b.y).forEach(e=>e.d());
 for(const f of S.fx){if(f.k==='txt'){cx.fillStyle=`rgba(255,240,120,${1-f.t})`;cx.font='700 18px Galmuri11,system-ui,sans-serif';cx.fillText(f.s,f.x,f.y-f.t*40)}else px(f.c,f.x,f.y,6,6)}
 cx.setTransform(dpr,0,0,dpr,0,0);hud(t)}
function drawRacer(q,t){const keep=ctx;ctx=cx;try{if(q.ice){px('rgba(255,255,255,.35)',q.x-16,q.y-2,32,4)}
 if(q.dashT>0||q.boost>0){for(let i=1;i<4;i++)px(hexA(q.body,.25),q.x-10,q.y+i*10,20,6)}
 const blink=q.inv>0&&Math.floor(t*12)%2;if(!blink)drawMochi(q.x,q.y,{skin:q.me?P.skin:(q.sk||G.plSk(q.id)),ph:q.me?(P.look&&P.look.ph):G.plPh(q.id),acc:q.me?P.acc:null,body:q.body,look:q.look||{hat:'sprout'},dx:q.dx,dy:q.dy,t:t,walk:q.walk,scale:1.4});
 if(q.stun>0){for(let i=0;i<3;i++){const a=t*6+i*2.1;px('#fff36b',q.x+Math.cos(a)*16-2,q.y-56+Math.sin(a)*5,5,5)}}
 cx.font='700 13px Galmuri11,system-ui,sans-serif';cx.textAlign='center';const nm=q.name+(q.fin!=null?` · ${q.place}등`:'');const w=cx.measureText(nm).width+10;
 px(q.me?'rgba(255,210,63,.9)':'rgba(20,22,44,.7)',q.x-w/2,q.y-74,w,18);cx.fillStyle=q.me?'#2a1c04':'#fff';cx.fillText(nm,q.x,q.y-60)}finally{ctx=keep}}
function rankList(){return[...S.racers].sort((a,b)=>(a.fin!=null)!==(b.fin!=null)?(a.fin!=null?-1:1):a.fin!=null?a.fin-b.fin:a.y-b.y)}
function hud(t){const W=VWr,me=S.me;cx.textAlign='left';
 // 진행 막대
 const bw=Math.min(W-120,420),bx=(W-bw)/2,by=14+(window.__sat||0);px('rgba(20,22,44,.75)',bx-6,by-6,bw+12,26);px('#3a3f5c',bx,by+4,bw,6);px('#fafafa',bx+bw-4,by-2,4,18);
 for(const q of S.racers){const p=clamp(1-q.y/LEN,0,1),x=bx+p*bw;px(shade(q.body,-60),x-6,by-1,12,12);px(q.body,x-5,by,10,10);if(q.me)px('#ffd23f',x-6,by+12,12,3)}
 const rk=rankList().indexOf(me)+1;cx.font='700 20px Galmuri11,system-ui,sans-serif';cx.fillStyle='#fff';cx.strokeStyle='#14162c';cx.lineWidth=4;
 const txt=me.fin!=null?`${me.place}등 골인!`:`${rk} / ${S.racers.length}등`;cx.strokeText(txt,12,by+52);cx.fillText(txt,12,by+52);
 cx.font='700 14px Galmuri11,system-ui,sans-serif';const tt=fmt(me.fin!=null?me.fin:t);cx.strokeText(tt,12,by+74);cx.fillText(tt,12,by+74);
 if(t<0){const n=Math.ceil(-t);G.VS.tick(S,-t,n,S.racers);cx.textAlign='center';cx.font='700 72px Galmuri11,system-ui,sans-serif';cx.lineWidth=8;const s=n>3?'준비':String(n);cx.strokeText(s,W/2,VHr*.42);cx.fillStyle='#ffe08a';cx.fillText(s,W/2,VHr*.42)}
 else if(t<1){cx.textAlign='center';cx.font='700 64px Galmuri11,system-ui,sans-serif';cx.lineWidth=8;cx.strokeText('출발!',W/2,VHr*.42);cx.fillStyle='#7dff8a';cx.fillText('출발!',W/2,VHr*.42)}
 if(S.banner){cx.textAlign='center';cx.font='700 40px Galmuri11,system-ui,sans-serif';cx.lineWidth=7;cx.strokeText(S.banner.a,W/2,VHr*.36);cx.fillStyle='#ffe08a';cx.fillText(S.banner.a,W/2,VHr*.36);
  cx.font='700 17px Galmuri11,system-ui,sans-serif';cx.lineWidth=4;cx.strokeText(S.banner.b,W/2,VHr*.36+30);cx.fillStyle='#fff';cx.fillText(S.banner.b,W/2,VHr*.36+30)}
 const d=$('rcDash');if(d){const cd=me.dashCd;d.classList.toggle('cool',cd>0);d.querySelector('span').textContent=cd>0?cd.toFixed(1):'대시'}}

// ---------------- 진행 ----------------
function step(dt){const t=raceT();if(!S.st)S.t+=dt;shake=Math.max(0,shake-dt);
 if(S.banner){S.banner.t-=dt;if(S.banner.t<=0)S.banner=null}
 for(const f of S.fx){f.t+=dt;if(f.k==='conf'){f.x+=f.vx*dt;f.y+=f.vy*dt}}S.fx=S.fx.filter(f=>f.t<(f.k==='conf'?2.5:1));
 if(t<0){return}
 for(const q of S.racers){if(q.remote){if(q.tx!=null){const k=Math.min(1,dt*10);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k}continue}
  const [ix,iy]=q.me?myInput():botInput(q,t,dt);
  if(q.bot&&q.dashCd<=0&&Math.random()<dt*.25)q.dashT=.35,q.dashCd=3;stepRacer(q,ix,iy,dt,t)}
 // 끝: 모두 골인했거나, 내가 골인하고 25초 지남
 if(!S.res){const all=S.racers.every(q=>q.fin!=null);if(all||(S.me.fin!=null&&t-S.me.fin>25)||t>600){S.res=true;setTimeout(results,all?1200:0)}}}
function results(){if(!running)return;const list=rankList();{const me=list.find(q=>q.me);if(me&&me.fin!=null&&G.rec)G.rec('race',me.fin)}
 const rows=list.map((q,i)=>`<div class="q"><b>${i+1}등</b> · ${esc(q.name)}${q.me?' (나)':''} <span style="float:right">${q.fin!=null?fmt(q.fin):'달리는 중'}</span></div>`).join('');
 openPanel('rcres','모찌 레이스 결과',`<div class="rcres">${rows}</div><div class="btns">${MPR.on?'':'<button class="pb main" id="rcAgain">다시 달리기</button>'}<button class="pb${MPR.on?' main':''}" id="rcBack">광장으로</button></div>`,
  p=>{const a=p.querySelector('#rcAgain');if(a)a.onclick=()=>{closePanel();stop(true);start(1)};p.querySelector('#rcBack').onclick=()=>{closePanel();stop()}})}
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{if(!G.paused||MPR.on)step(dt);mpTick(dt);draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}

// ---------------- 온라인 (각자 자기 위치를 보내요, 방장이 출발 시간·코스를 정해요) ----------------
function mpSetup(mp){Object.assign(MPR,{on:false,host:false,room:null,hostPeer:'',me:'',peers:new Map(),unsub:null,sendT:0});if(!mp)return;
 Object.assign(MPR,{on:true,host:mp.host,room:mp.room,hostPeer:mp.hostPeer,me:mp.me});
 MPR.unsub=MPR.room.onPeers(ch=>{G.peerLooks(ch);for(const p of ch.left){const q=MPR.peers.get(p.peer);if(q){q.gone=true;MPR.peers.delete(p.peer);S.racers=S.racers.filter(r=>r!==q)}if(!MPR.host&&p.peer===MPR.hostPeer&&!S.st)hostGone()}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;mpPeer(p)}},()=>{})}
function hostGone(){showDialog('레이스가 끝났어요','방장이 나가서 출발하지 못했어요.',[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}])}
function mpPeer(p){const s=p.presence||{};if(!s.rc)return;let q=MPR.peers.get(p.peer);
 if(!q){q=racer({x:(RX0+RX1)/2,name:clean(s.n)||'모찌',body:RACER_COL[MPR.peers.size%4+1]||COLORS[MPR.peers.size%8],remote:true});MPR.peers.set(p.peer,q);S.racers.push(q)}
 q.name=clean(s.n)||'모찌';const a=s.rc;if(Array.isArray(a.p)){q.tx=a.p[0];q.ty=a.p[1];if(q.x==null||Math.abs(q.ty-q.y)>400){q.x=q.tx;q.y=q.ty}q.dx=(a.p[2]||0)/10;q.dy=(a.p[3]||0)/10;q.walk=!!a.w;q.stun=a.s?1:0}
 if(a.f!=null&&q.fin==null){q.fin=+a.f;S.finCount++;q.place=S.finCount}
 if(!MPR.host&&p.peer===MPR.hostPeer&&a.st&&!S.st){S.st=+a.st;if(a.sd&&a.sd!==S.seed){S.seed=a.sd;S.ob=makeCourse(a.sd)}}}
function mpTick(dt){if(!MPR.on)return;MPR.sendT-=dt;if(MPR.sendT>0)return;MPR.sendT=.1;const q=S.me;
 const rc={p:[Math.round(q.x),Math.round(q.y),Math.round(q.dx*10),Math.round(q.dy*10)],w:q.walk?1:0,s:q.stun>0?1:0};if(q.fin!=null)rc.f=Math.round(q.fin*100)/100;
 if(MPR.host){rc.st=S.st;rc.sd=S.seed}
 MPR.room.presence({n:G.settings.nick||'모찌',...G.myLook(),rc}).catch(()=>{})}

// ---------------- 입장 · 방 ----------------
const LB={mode:null,n:0,code:'',hostPeer:'',timer:0};
const lobbyOn=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
const lobbyMe=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
const lobbyPeers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
const lobbySet=v=>{if(NET.room)NET.room.presence({rq:v}).catch(()=>{})};
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
function openLobby(){lobbyStop();const on=lobbyOn();
 openPanel('rcparty','모찌 레이스',`<p class="txt">장애물 코스를 달려서 먼저 결승선에 닿으면 이겨요!<br>미끄러운 얼음, 진흙, 움직이는 벽, 굴러오는 통나무를 조심하세요.</p>
 <div class="c3pp"><button class="pb main" data-n="1">혼자 (컴퓨터와)</button>${[2,3,4].map(n=>`<button class="pb" data-n="${n}" ${on?'':'disabled'}>${n}명 방</button>`).join('')}</div>
 ${on?'<div id="rcrooms"></div>':'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요.</p>'}`,
 p=>{p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();setTimeout(()=>start(1),50)}else hostWait(n)})});
 if(on){renderRooms();LB.timer=setInterval(()=>{if(panelKind!=='rcparty'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},500)}}
function renderRooms(){const el=$('rcrooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.rq&&p.presence.rq.h&&!p.presence.rq.go);
 const cnt=r=>1+ps.filter(q=>q.presence&&q.presence.rq&&q.presence.rq.j===r.peer).length;
 const sig=rooms.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rooms.map(r=>`<div class="q"><b>${esc(clean(r.presence.n)||'모찌')}님의 방</b> · ${cnt(r)}/${+r.presence.rq.n||2}명<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title){openPanel('rcwait',title,'<p class="txt" id="rcwt"></p><div class="btns"><button class="pb" id="rcwc">취소</button></div>',p=>{p.querySelector('#rcwc').onclick=()=>{lobbyStop();closePanel()}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.n=n;LB.code=Math.random().toString(36).slice(2,8);lobbySet({h:1,n,c:LB.code});waitPanel(`${n}명 레이스 · 친구 기다리는 중`);
 LB.timer=setInterval(()=>{if(panelKind!=='rcwait'){lobbyStop();return}const me=lobbyMe(),js=lobbyPeers().filter(p=>p.presence&&p.presence.rq&&p.presence.rq.j===me).sort((a,b)=>(a.presence.rq.t||0)-(b.presence.rq.t||0));
  $('rcwt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명\n친구가 노란 포탈에서 입장 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>clean(p.presence.n)||'모찌')].slice(0,n).join(' · ')}`;
  if(1+js.length>=n){clearInterval(LB.timer);LB.timer=0;const m=js.slice(0,n-1).map(p=>p.peer),name='race-'+LB.code;lobbySet({h:1,n,c:LB.code,go:name,m});LB.mode='going';$('rcwt').textContent='모두 모였어요! 출발선으로…';
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();start(n,{host:true,room,hostPeer:me,me,mem:[me,...m]})}).catch(()=>{toast('방을 열지 못했어요');lobbyStop();closePanel()})}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';LB.hostPeer=hostPeer;lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='rcwait'){lobbyStop();return}const me=lobbyMe(),h=lobbyPeers().find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.rq;
  if(!c||!c.h){$('rcwt').textContent='방이 없어졌어요.';lobbyStop();return}$('rcwt').textContent=`${clean(h.presence.n)||'모찌'}님의 방\n모두 모이면 자동으로 출발해요.`;
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('rcwt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   LB.mode='going';NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();start(+c.n||2,{host:false,room,hostPeer,me,mem:[hostPeer,...c.m]})}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}

// ---------------- 시작 · 끝 ----------------
function start(n,mp){cv=$('rcCv');cx=cv.getContext('2d');const nick=G.settings.nick||'모찌';const seed=mp?(mp.host?(Math.random()*1e9|0):0):(Math.random()*1e9|0);
 const lanes=[RX0+60,RX0+170,RX0+262,RX0+370];const li=mp&&Array.isArray(mp.mem)?Math.max(0,mp.mem.indexOf(mp.me))%4:0;const list=[racer({x:lanes[li],name:nick,body:P.body||RACER_COL[0],me:true})];
 if(!mp){const names=['찹쌀','인절미','꿀떡'];for(let i=1;i<4;i++)list.push(racer({x:lanes[i],name:names[i-1],body:RACER_COL[i],bot:true,skill:.8+Math.random()*.13,err:Math.random()<.4}))}
 S=newState(seed,list);mpSetup(mp);
 if(mp&&mp.host)S.st=Date.now()+5000;if(mp&&!mp.host){S.st=0;S.t=-99}
 $('app').classList.add('inrace');$('race').style.display='block';resize();G.scene='race';running=true;last=performance.now();raf=requestAnimationFrame(loop);
 if(!mp)setTimeout(()=>{if(running&&raceT()<-2)toast('조이스틱(WASD)으로 위쪽 결승선까지 달려요 · 대시로 빠르게!')},200)}
function stop(restart){if(MPR.on){try{MPR.unsub&&MPR.unsub()}catch(e){}MPR.room&&MPR.room.leave().catch(()=>{});MPR.on=false}running=false;cancelAnimationFrame(raf);if(restart)return;
 $('race').style.display='none';$('app').classList.remove('inrace');G.scene='plaza';const p=PLAZA.portals.find(q=>q.game==='race')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
addEventListener('resize',()=>{if(running)setTimeout(resize,60)});
$('rcExit').onclick=()=>showDialog('레이스 나가기','광장으로 돌아갈까요?',[{label:'계속 달리기'},{label:'나가기',main:true,fn:()=>stop()}]);
$('rcDash').addEventListener('pointerdown',e=>{e.preventDefault();dashMe()});
addEventListener('keydown',e=>{if(!running)return;const k=e.key.toLowerCase();if(k===' '||k==='shift'){e.preventDefault();dashMe()}});
return{start,stop,openLobby,get state(){return S},get running(){return running},get MP(){return MPR},makeCourse,LEN}})();
G.Race=Race;
G.on('enterGame',id=>{if(id==='race')Race.openLobby()});
