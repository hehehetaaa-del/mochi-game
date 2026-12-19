// =====================================================================
//  주황 포탈 · 모찌 밀어내기 — 둥근 떡판 위에서 서로 밀어 물에 빠뜨려요!
//  1~6명 · 혼자면 컴퓨터 3명과 · 각자 자기 몸만 밀렸는지 계산해요
//  조작: 이동 + 「밀기」(짧게 돌진) · 시간이 지나면 떡판이 점점 작아져요
// =====================================================================
const Push=(()=>{
const R0=190,RMIN=95,SHRINK0=20,SHRINK1=50,TLIM=60,PR=14,ACC=620,VMAX=125,FRIC=2.6,DASHV=340,DASHT=.28,DASHCD=1.3,HITV=300;
const COLS=['#fff4e2','#ffb3c4','#a9d4ff','#b8f0a6','#fff1cc','#efe3ff'];
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
let cv,cx,VW=0,VH=0,dpr=1,running=false,raf=0,last=0,S=null,resShown=false,keys={};
const MP={on:false,host:false,room:null,me:'me',hostPeer:'',unsub:null,sendT:0,peers:new Map(),hits:[],hn:0};
const isComp=()=>!!(G.comp&&G.comp.is('push'));
const bf=()=>isComp()?(G.comp.bf||{}):{};

// ---------------- 떡판 크기 ----------------
const gt=()=>S.st?(Date.now()-S.st)/1000:S.t;
function radius(t){if(t<SHRINK0)return R0;if(t>=SHRINK1)return RMIN;const k=(t-SHRINK0)/(SHRINK1-SHRINK0);return R0-(R0-RMIN)*k}
const SPAWN=n=>{const L=[];for(let i=0;i<n;i++){const a=-Math.PI/2+i/n*Math.PI*2;L.push([Math.cos(a)*R0*.6,Math.sin(a)*R0*.6])}return L};
function mk(o){return{x:0,y:0,vx:0,vy:0,dx:0,dy:1,walk:false,dash:0,cd:0,alive:true,fall:-1,outT:null,k:0,by:null,byT:0,hitT:0,...o}}
const judgeable=q=>q.me||q.bot;

// ---------------- 움직임 ----------------
function moveQ(q,ix,iy,dt){const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}q.walk=l>.15;
 const spd=VMAX*(q.bot?(bf().spd||1):1);
 if(q.walk){const n=Math.hypot(ix,iy)||1;q.dx=ix/n;q.dy=iy/n;
  if(q.dash<=0){const tx=ix*spd,ty=iy*spd;q.vx+=(tx-q.vx)*Math.min(1,dt*ACC/spd);q.vy+=(ty-q.vy)*Math.min(1,dt*ACC/spd)}}
 const f=Math.exp(-FRIC*dt*(q.walk&&q.dash<=0?.4:1));q.vx*=f;q.vy*=f}
function dash(q){if(!q.alive||q.cd>0||q.dash>0||gt()<0||S.over)return false;q.dash=DASHT;q.cd=DASHCD;q.dHit=false;q.vx=q.dx*DASHV;q.vy=q.dy*DASHV;if(q.me)sfx(200,.12);
 S.fx.push({k:'dust',x:q.x-q.dx*10,y:q.y-q.dy*10,t:0});return true}
// 두 모찌가 부딪치면: 돌진 중인 쪽이 상대를 세게 날려요
function collide(a,b){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=PR*2||d===0)return;const nx=dx/d,ny=dy/d,ov=PR*2-d;
 const ja=judgeable(a),jb=judgeable(b);
 // 겹친 만큼 밀어내기
 if(ja&&jb){a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2}else if(ja){a.x-=nx*ov;a.y-=ny*ov}else if(jb){b.x+=nx*ov;b.y+=ny*ov}
 const rel=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(rel<=0&&!(a.dash>0||b.dash>0))return;const D0=a.dash>0,D1=b.dash>0;
 const da=a.remote?0:a.dash,db=b.remote?0:b.dash;
 const ma=1*(a.bot?(bf().mass||1):1)*(da>0?2.2:1),mb=1*(b.bot?(bf().mass||1):1)*(db>0?2.2:1);
 const j=Math.max(0,rel)*1.35;let ia=j*mb/(ma+mb),ib=j*ma/(ma+mb);
 if(da>0)ib+=HITV*ma/mb*.55;if(db>0)ia+=HITV*mb/ma*.55;
 const now=gt();
 if(ja){a.vx-=nx*ia;a.vy-=ny*ia;if(ia>60){a.by=b.id;a.byT=now;a.hitT=.25}}
 if(jb){b.vx+=nx*ib;b.vy+=ny*ib;if(ib>60){b.by=a.id;b.byT=now;b.hitT=.25}}
 // 내가 돌진해서 친구(다른 기기)를 맞히면 친구에게 '맞았어' 신호를 보내요
 if(MP.on){if(a.me&&b.remote&&da>0&&!a.dHit){a.dHit=true;sendHit(b,nx,ny,ib)}if(b.me&&a.remote&&db>0&&!b.dHit){b.dHit=true;sendHit(a,-nx,-ny,ia)}}
 if(D0)a.dash=Math.min(a.dash,.05);if(D1)b.dash=Math.min(b.dash,.05);
 if(ia+ib>120){S.fx.push({k:'bonk',x:(a.x+b.x)/2,y:(a.y+b.y)/2,t:0});if(ja&&a.me||jb&&b.me){S.shake=.25;G.vib&&G.vib(30)}sfx(140,.18)}}
function sendHit(q,nx,ny,pw){const n=++MP.hn;MP.hits.push([n,q.id,Math.round(nx*100),Math.round(ny*100),Math.round(Math.min(600,pw))]);MP.hits=MP.hits.slice(-6);q.myHitT=gt();MP.sendT=0;S.fx.push({k:'bonk',x:q.x,y:q.y,t:0});sfx(140,.18)}
function fallCheck(q,t){if(!q.alive||!judgeable(q))return;if(Math.hypot(q.x,q.y)>radius(Math.max(0,t))+PR*.4){q.alive=false;q.fall=0;q.outT=t;
 if(q.by&&t-q.byT<3){const o=S.list.find(r=>r.id===q.by);if(o&&(o.me||o.bot))o.k++;if(o&&o.me)S.fx.push({k:'txt',x:o.x,y:o.y-44,s:'밀어냈다!',t:0})}
 S.fx.push({k:'txt',x:q.x,y:q.y-40,s:'풍덩!',t:0});if(q.me)S.shake=.4;sfx(90,.3)}}

// ---------------- 컴퓨터 ----------------
function botAI(q,dt,t){if(!q.alive)return;q.ai=q.ai||{t:0,sx:1,want:0};const a=q.ai,R=radius(t),b=bf();a.t-=dt;
 const foes=S.list.filter(o=>o!==q&&o.alive);let ix=0,iy=0;const r=Math.hypot(q.x,q.y);
 if(a.t<=0){a.t=.6+Math.random()*1.0;a.sx=Math.random()<.5?-1:1}
 if(foes.length){let f=foes[0],bd=1e9;for(const o of foes){const d=Math.hypot(o.x-q.x,o.y-q.y)-Math.hypot(o.x,o.y)*.3;if(d<bd){bd=d;f=o}}
  // 상대 바깥쪽에서 안쪽으로 미는 대신, 상대를 바깥으로 밀 수 있는 자리(상대보다 가운데 쪽)로 가요
  const fr=Math.hypot(f.x,f.y)||1,ox=f.x-f.x/fr*26,oy=f.y-f.y/fr*26;const gx=ox-q.x,gy=oy-q.y,gd=Math.hypot(gx,gy)||1;
  ix=gx/gd+(-gy/gd)*a.sx*.25;iy=gy/gd+(gx/gd)*a.sx*.25;
  const dx=f.x-q.x,dy=f.y-q.y,dd=Math.hypot(dx,dy)||1;const T=isComp()?G.comp.T:1;
  const aimErr=(isComp()?(.5-T*.04)*(b.aim||1):.55),rate=isComp()?(1.4+T*.25)*(b.rate||1):1.3;
  if(dd<95&&q.cd<=0&&Math.random()<dt*rate*3){const an=Math.atan2(dy,dx)+(Math.random()-.5)*aimErr;q.dx=Math.cos(an);q.dy=Math.sin(an);
   // 떨어질 것 같은 방향으로는 잘 안 돌진해요
   const ex=q.x+q.dx*90,ey=q.y+q.dy*90;if(Math.hypot(ex,ey)<R+20||Math.random()<.15)dash(q)}}
 // 가장자리 조심
 const edge=R-r;if(edge<45){const k=(45-edge)/45*2.2;ix-=q.x/(r||1)*k;iy-=q.y/(r||1)*k}
 moveQ(q,ix,iy,dt)}

// ---------------- 진행 ----------------
function step(dt){const g=S;if(!g.st)g.t+=dt;const t=gt();g.shake=Math.max(0,(g.shake||0)-dt);
 for(const q of g.list){q.cd=Math.max(0,q.cd-dt);q.dash=Math.max(0,q.dash-dt);q.hitT=Math.max(0,q.hitT-dt);
  if(!q.alive){if(q.fall>=0)q.fall+=dt;continue}
  if(q.me){if(t>=0&&!g.over){const ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x,iy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y;moveQ(q,ix,iy,dt);if(keys[' ']||keys.j||keys.shift)dash(q)}else{q.walk=false;q.vx=q.vy=0}}
  else if(q.bot){if(t>=0&&!g.over)botAI(q,dt,t);else{q.walk=false;q.vx=q.vy=0}}
  if(judgeable(q)){q.x+=q.vx*dt;q.y+=q.vy*dt}
  else if(q.tx!=null){q.x+=(q.tx-q.x)*Math.min(1,dt*12);q.y+=(q.ty-q.y)*Math.min(1,dt*12)}}
 if(t>=0){const al=g.list.filter(q=>q.alive);for(let i=0;i<al.length;i++)for(let j=i+1;j<al.length;j++)collide(al[i],al[j]);for(const q of g.list)fallCheck(q,t)}
 for(const f of g.fx)f.t+=dt;g.fx=g.fx.filter(f=>f.t<(f.k==='txt'?1.1:.5));
 if(!g.over&&t>=0){const alive=g.list.filter(q=>q.alive);if(alive.length<=1&&g.list.length>1||t>=TLIM){g.over=true;g.endT=t;setTimeout(results,1500)}}
 mpTick(dt)}

// ---------------- 소리 ----------------
let ac=null;function sfx(f,len){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),gn=ac.createGain();o.type='square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.5,t+len);gn.gain.setValueAtTime(.07,t);gn.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(gn);gn.connect(ac.destination);o.start(t);o.stop(t+len+.02)}catch(e){}}

// ---------------- 그리기 ----------------
function resize(){VW=G.rot?innerHeight:innerWidth;VH=G.rot?innerWidth:innerHeight;dpr=G.dpr(2);cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr);cv.style.width=VW+'px';cv.style.height=VH+'px'}
function px(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function txt(s,x,y,size,c,al){cx.textAlign=al||'center';cx.font=`700 ${size}px Galmuri11,system-ui,sans-serif`;cx.lineWidth=Math.max(3,size/5);cx.strokeStyle='#14162c';cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
function disc(x,y,r,c,sy){cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,r,r*(sy||1),0,0,6.2832);cx.fill()}
function draw(){const g=S,t=gt(),R=radius(Math.max(0,t)),T=performance.now()/1000;
 const sc=Math.min(VW/(R0*2+70),(VH-90)/(R0*2+70));const sh=g.shake?(Math.random()-.5)*8*g.shake/.3:0;
 cx.setTransform(dpr,0,0,dpr,0,0);cx.imageSmoothingEnabled=false;
 // 물
 const grd=cx.createLinearGradient(0,0,0,VH);grd.addColorStop(0,'#2a6fb8');grd.addColorStop(1,'#163e78');cx.fillStyle=grd;cx.fillRect(0,0,VW,VH);
 cx.setTransform(dpr*sc,0,0,dpr*sc,dpr*(VW/2+sh),dpr*(VH/2+20));
 for(let i=0;i<46;i++){const wx=((i*97)%(VW/sc+200))-VW/sc/2-100+Math.sin(T*.8+i)*14,wy=((i*61)%(VH/sc+200))-VH/sc/2-100;px('rgba(190,230,255,.28)',wx,wy,14,3);px('rgba(190,230,255,.18)',wx+18,wy+2,8,3)}
 // 떡판: 원래 크기 자국 + 지금 크기
 disc(0,8,R0+6,'rgba(0,0,0,.18)');disc(0,0,R0+4,'rgba(255,255,255,.08)');
 const warn=t>=SHRINK0-3&&t<SHRINK1;disc(0,10,R+8,'#6a3d1c');disc(0,0,R+8,'#8b5a2b');disc(0,0,R+2,'#f6e7cf');
 cx.save();cx.beginPath();cx.arc(0,0,R+2,0,6.2832);cx.clip();
 for(let y=-R0;y<R0;y+=24)for(let x=-R0;x<R0;x+=24)if(((x+y)/24|0)%2)px('#efdcbc',x,y,24,24);
 px('rgba(200,120,90,.25)',-R,-2,R*2,4);px('rgba(200,120,90,.25)',-2,-R,4,R*2);cx.restore();
 cx.strokeStyle='#d9534f';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,R*.45,0,6.2832);cx.stroke();
 if(warn){cx.globalAlpha=.5+.5*Math.sin(T*10);cx.strokeStyle='#ff4a4a';cx.lineWidth=5;cx.setLineDash([10,8]);cx.beginPath();cx.arc(0,0,R+4,0,6.2832);cx.stroke();cx.setLineDash([]);cx.globalAlpha=1}
 // 모찌
 const keep=ctx;ctx=cx;try{for(const q of [...g.list].sort((a,b)=>a.y-b.y)){
   let s=.9,yo=0,al=1;if(!q.alive){if(q.fall<0)continue;const f=Math.min(1,q.fall/.7);s=.9*(1-f*.7);yo=f*30;al=1-f;if(f>=1)continue}
   cx.globalAlpha=al;if(q.alive)px('rgba(0,0,0,.2)',q.x-11,q.y-2,22,6);
   if(q.dash>0){cx.globalAlpha=al*.35;for(let i=1;i<4;i++)drawMochi(q.x-q.vx*.012*i*3,q.y-q.vy*.012*i*3,{skin:q.me?P.skin:(q.sk||G.plSk(q.id)),ph:null,body:q.body,look:{},dx:q.dx,dy:q.dy*.5,t,scale:s});cx.globalAlpha=al}
   drawMochi(q.x,q.y+yo,{skin:q.me?P.skin:(q.sk||G.plSk(q.id)),ph:q.me?(P.look&&P.look.ph):G.plPh(q.id),acc:q.me?P.acc:null,body:q.body,look:q.me?(P.look||{}):{},dx:q.dx*.8,dy:q.dy*.5,t,walk:q.walk,scale:s});
   cx.globalAlpha=1;if(q.alive){txt(q.name,q.x,q.y+16,8,q.me?'#ffe08a':'#ffffff');
    if(q.me&&t>=0){px('rgba(255,255,255,.75)',q.x+q.dx*28-2,q.y-10+q.dy*28-2,4,4);px('rgba(255,255,255,.45)',q.x+q.dx*38-1.5,q.y-10+q.dy*38-1.5,3,3)}
    if(q.hitT>0)txt('!',q.x+12,q.y-38,12,'#ff6a6a')}}}finally{ctx=keep}
 for(const f of g.fx){if(f.k==='bonk'){cx.globalAlpha=Math.max(0,1-f.t/.5);const r=6+f.t*60;for(let i=0;i<8;i++){const an=i/8*6.28;px('#fff3a0',f.x+Math.cos(an)*r-2,f.y-10+Math.sin(an)*r-2,4,4)}cx.globalAlpha=1}
  else if(f.k==='dust'){cx.globalAlpha=Math.max(0,1-f.t/.5);disc(f.x,f.y,4+f.t*20,'rgba(255,255,255,.6)',.5);cx.globalAlpha=1}
  else if(f.k==='txt'){cx.globalAlpha=Math.max(0,1-f.t);txt(f.s,f.x,f.y-f.t*20,10,'#ffffff');cx.globalAlpha=1}}
 cx.setTransform(dpr,0,0,dpr,0,0);hud(t)}
function hud(t){const g=S,me=g.me,sat=window.__sat||0;px('rgba(14,20,40,.8)',8,8+sat,200,42);
 const alive=g.list.filter(q=>q.alive).length;txt(`남은 모찌 ${alive}/${g.list.length}`,108,26+sat,11,'#ffffff');txt(`${Math.max(0,Math.ceil(TLIM-Math.max(0,t)))}초 · 밀어낸 수 ${me.k}`,108,43+sat,11,'#ffe08a');
 const cdk=me.cd>0?1-me.cd/DASHCD:1;const btn=$('puDash');if(btn){btn.style.setProperty('--cd',Math.round(cdk*100)+'%');btn.classList.toggle('cool',cdk<1)}
 if(t<0){const n=Math.ceil(-t);G.VS&&G.VS.tick(S,-t,n,S.list);txt(n<=3?String(n):'준비',VW/2,VH*.42,60,'#ffe08a');txt('밀기 버튼으로 돌진해서 친구를 떡판 밖으로!',VW/2,VH*.42+34,13,'#ffffff')}
 else if(t<1)txt('시작!',VW/2,VH*.42,50,'#7dff8a');
 else if(t>=SHRINK0-3&&t<SHRINK0)txt('곧 떡판이 작아져요!',VW/2,VH*.2,16,'#ff8a8a');
 if(!me.alive&&!g.over)txt('풍덩! 끝까지 구경해요',VW/2,VH*.25,15,'#ffffff');
 if(g.over)txt('경기 끝!',VW/2,VH*.42,40,'#ffe08a');
 if(MP.on&&!MP.host&&!g.st)txt('방장 기다리는 중…',VW/2,VH/2,16,'#ffffff')}

// ---------------- 결과 ----------------
function rank(){return[...S.list].sort((a,b)=>(b.alive-a.alive)||(b.alive&&a.alive?((b.k-a.k)||(Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y))):((b.outT||0)-(a.outT||0))))}
function results(){if(resShown||!running)return;resShown=true;const r=rank(),me=S.me,i=r.indexOf(me);
 if(isComp()){G.comp.report('push',{place:i+1,n:r.length,k:me.k,et:Math.round((S.endT||TLIM)*10)/10});return}
 if(i===0&&r.length>1&&G.recAdd)G.recAdd('push');if(G.earn)G.earn('push',i+1,r.length);
 const rows=r.map((q,k)=>`<div class="q"><b>${k+1}등</b> ${esc(q.name)}${q.me?' (나)':''}<span style="float:right">${q.alive?'살아남음':'풍덩'}${q.k?` · ${q.k}명 밀어냄`:''}</span></div>`).join('');
 openPanel('pures','모찌 밀어내기 결과',`<p class="txt" style="font-size:24px;text-align:center;color:#ffe08a;margin:4px 0">${i===0?'우승! 떡판의 주인':`${i+1}등`}</p><div class="rcres">${rows}</div>
 <div class="btns">${MP.on?'':'<button class="pb main" id="puAgain">다시 하기</button>'}<button class="pb${MP.on?' main':''}" id="puBack">광장으로</button></div>`,
 p=>{const a=p.querySelector('#puAgain');if(a)a.onclick=()=>{closePanel();stop(true);start(null)};p.querySelector('#puBack').onclick=()=>{closePanel();stop()}})}

// ---------------- 온라인 ----------------
function mpSetup(mp){Object.assign(MP,{on:false,host:false,room:null,me:'me',hostPeer:'',unsub:null,sendT:0,peers:new Map(),hits:[],hn:0});if(!mp)return;
 Object.assign(MP,{on:true,host:mp.host,room:mp.room,me:mp.me,hostPeer:mp.hostPeer});
 MP.unsub=MP.room.onPeers(ch=>{G.peerLooks(ch);for(const p of ch.left){const q=MP.peers.get(p.peer);if(q){MP.peers.delete(p.peer);S.list=S.list.filter(r=>r!==q)}
   if(!MP.host&&p.peer===MP.hostPeer&&!S.st)showDialog('밀어내기가 끝났어요','방장이 나가서 시작하지 못했어요.',[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}])}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;peer(p)}},()=>{})}
function peer(p){const s=p.presence||{},a=s.pu;if(!a)return;let q=MP.peers.get(p.peer);
 if(!q){const i=Array.isArray(MP.mem)?Math.max(0,MP.mem.indexOf(p.peer)):MP.peers.size+1;q=mk({id:p.peer,name:clean(s.n)||'모찌',body:COLS[i%COLS.length],remote:true,seen:new Set(),hInit:false});MP.peers.set(p.peer,q);S.list.push(q)}
 q.name=clean(s.n)||'모찌';if(Array.isArray(a.p)){q.tx=+a.p[0];q.ty=+a.p[1];if(!q.x&&!q.y){q.x=q.tx;q.y=q.ty}q.vx=+a.p[2]||0;q.vy=+a.p[3]||0;q.dx=(+a.p[4]||0)/100;q.dy=(+a.p[5]||100)/100;q.walk=!!a.w}
 q.dash=a.d?.1:0;q.k=a.k|0;
 // 친구가 나를 맞혔다는 신호 → 내 몸을 날려요 (처음 받은 옛날 신호는 건너뛰어요)
 if(Array.isArray(a.h))for(const h of a.h){if(!Array.isArray(h)||q.seen.has(h[0]))continue;q.seen.add(h[0]);if(!q.hInit||h[1]!==MP.me)continue;const me=S.me;if(!me.alive||gt()<0)continue;
  const pw=Math.max(0,Math.min(600,+h[4]||0)),nx=(+h[2]||0)/100,ny=(+h[3]||0)/100;me.vx+=nx*pw;me.vy+=ny*pw;me.by=q.id;me.byT=gt();me.hitT=.25;S.shake=.3;G.vib&&G.vib(30);S.fx.push({k:'bonk',x:me.x,y:me.y,t:0});sfx(140,.18)}
 q.hInit=true;if(q.alive&&a.a===0){q.alive=false;q.fall=0;q.outT=gt();if(q.myHitT!=null&&gt()-q.myHitT<3&&S.me.alive){S.me.k++;S.fx.push({k:'txt',x:S.me.x,y:S.me.y-44,s:'밀어냈다!',t:0})}}
 if(!MP.host&&p.peer===MP.hostPeer&&a.st&&!S.st){S.st=+a.st}}
function mpTick(dt){if(!MP.on)return;MP.sendT-=dt;if(MP.sendT>0)return;MP.sendT=.08;const q=S.me;
 const pu={p:[Math.round(q.x),Math.round(q.y),Math.round(q.vx),Math.round(q.vy),Math.round(q.dx*100),Math.round(q.dy*100)],w:q.walk?1:0,d:q.dash>0?1:0,a:q.alive?1:0,k:q.k,h:MP.hits};if(MP.host)pu.st=S.st;
 MP.room.presence({n:G.settings.nick||'모찌',...G.myLook(),pu}).catch(()=>{})}

// ---------------- 대기실 ----------------
const LB={mode:null,timer:0,code:''};
const lobbyOn=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
const lobbyMe=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
const lobbyPeers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
const lobbySet=v=>{if(NET.room)NET.room.presence({pq:v}).catch(()=>{})};
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
function openLobby(){lobbyStop();const on=lobbyOn();
 openPanel('puparty','모찌 밀어내기',`<p class="txt">둥근 떡판 위에서 서로 밀어 <b>물에 빠뜨려요!</b> 마지막까지 떡판 위에 남은 모찌가 이겨요.<br><b>밀기</b> 버튼을 누르면 보는 쪽으로 휙 돌진해요. 돌진하다 부딪치면 상대가 멀리 날아가요. (다시 쓰려면 잠깐 기다려야 해요)<br>${SHRINK0}초가 지나면 떡판이 점점 작아져요. 1분이 끝나면 남은 모찌끼리 밀어낸 수로 등수를 정해요.</p>
 <div class="c3pp"><button class="pb main" data-n="1">혼자 (컴퓨터 3명)</button>${[2,3,4,5,6].map(n=>`<button class="pb" data-n="${n}" ${on?'':'disabled'}>${n}명 방</button>`).join('')}</div>
 ${on?'<div id="purooms"></div>':'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요.</p>'}`,
 p=>{p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();setTimeout(()=>start(null),50)}else hostWait(n)})});
 if(on){renderRooms();LB.timer=setInterval(()=>{if(panelKind!=='puparty'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},500)}}
function renderRooms(){const el=$('purooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.pq&&p.presence.pq.h&&!p.presence.pq.go);
 const cnt=r=>1+ps.filter(q=>q.presence&&q.presence.pq&&q.presence.pq.j===r.peer).length;const sig=rooms.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rooms.map(r=>`<div class="q"><b>${esc(clean(r.presence.n)||'모찌')}님의 방</b> · ${cnt(r)}/${+r.presence.pq.n||2}명<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title){openPanel('puwait',title,'<p class="txt" id="puwt" style="white-space:pre-line"></p><div class="btns"><button class="pb" id="puwc">취소</button></div>',p=>{p.querySelector('#puwc').onclick=()=>{lobbyStop();closePanel()}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.code=Math.random().toString(36).slice(2,8);lobbySet({h:1,n,c:LB.code});waitPanel(`${n}명 밀어내기 · 친구 기다리는 중`);
 LB.timer=setInterval(()=>{if(panelKind!=='puwait'){lobbyStop();return}const me=lobbyMe(),js=lobbyPeers().filter(p=>p.presence&&p.presence.pq&&p.presence.pq.j===me).sort((a,b)=>(a.presence.pq.t||0)-(b.presence.pq.t||0));
  $('puwt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명\n친구가 주황 포탈에서 입장 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>clean(p.presence.n)||'모찌')].slice(0,n).join(' · ')}`;
  if(1+js.length>=n){clearInterval(LB.timer);LB.timer=0;const m=js.slice(0,n-1).map(p=>p.peer),name='push-'+LB.code;lobbySet({h:1,n,c:LB.code,go:name,m});LB.mode='going';$('puwt').textContent='모두 모였어요! 시작해요…';
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();start({host:true,room,hostPeer:me,me,mem:[me,...m]})}).catch(()=>{toast('방을 열지 못했어요');lobbyStop();closePanel()})}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='puwait'){lobbyStop();return}const me=lobbyMe(),h=lobbyPeers().find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.pq;
  if(!c||!c.h){$('puwt').textContent='방이 없어졌어요.';lobbyStop();return}$('puwt').textContent=`${clean(h.presence.n)||'모찌'}님의 방\n모두 모이면 자동으로 시작해요.`;
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('puwt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   LB.mode='going';NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();start({host:false,room,hostPeer,me,mem:[hostPeer,...c.m]})}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}

// ---------------- 시작 · 끝 ----------------
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{const n=window.__puSpeed||1;for(let i=0;i<n;i++)step(dt);draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function start(mp){cv=$('puCv');cx=cv.getContext('2d');resShown=false;const n=mp&&Array.isArray(mp.mem)?mp.mem.length:4,sp=SPAWN(n);
 const li=mp&&Array.isArray(mp.mem)?Math.max(0,mp.mem.indexOf(mp.me)):0;
 const me=mk({id:mp?mp.me:'me',name:G.settings.nick||'모찌',body:P.body||COLS[0],me:true,x:sp[li][0],y:sp[li][1]});{const d=Math.hypot(me.x,me.y)||1;me.dx=-me.x/d;me.dy=-me.y/d}
 S={list:[me],me,fx:[],t:-3.5,st:0,over:false};
 if(!mp)for(let i=1;i<4;i++){const s=sp[i],b=mk({id:'bot'+i,name:['말랑이','쫀득이','몽글이'][i-1],body:COLS[i],bot:true,x:s[0],y:s[1]});const d=Math.hypot(b.x,b.y)||1;b.dx=-b.x/d;b.dy=-b.y/d;S.list.push(b)}
 mpSetup(mp);if(mp){MP.mem=mp.mem;if(mp.host)S.st=Date.now()+4000}
 keys={};$('app').classList.add('inpush');$('push').style.display='block';resize();G.scene='push';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){if(MP.on){try{MP.unsub&&MP.unsub()}catch(e){}MP.room&&MP.room.leave().catch(()=>{});MP.on=false}running=false;cancelAnimationFrame(raf);if(restart)return;
 $('push').style.display='none';$('app').classList.remove('inpush');G.scene='plaza';const p=PLAZA.portals.find(q=>q.game==='push')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
addEventListener('resize',()=>{if(running)setTimeout(resize,60)});
$('puExit').onclick=()=>showDialog('밀어내기 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
$('puDash').addEventListener('pointerdown',e=>{e.preventDefault();if(running&&S)dash(S.me)});
addEventListener('keydown',e=>{if(!running)return;const k=e.key.toLowerCase();keys[k]=true;if(k===' '||k.startsWith('arrow'))e.preventDefault()});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
return{start,stop,openLobby,step,dash,radius,get state(){return S},get running(){return running},get MP(){return MP},R0,RMIN,TLIM}})();
G.Push=Push;
G.on('enterGame',id=>{if(id==='push')Push.openLobby()});
