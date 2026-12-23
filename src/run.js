// =====================================================================
//  하늘색 포탈 · 모찌 런 3D — 달리고 뛰어서 코인을 모으고 골인 문까지 가요!
//  혼자 하기 · 3D 코스 · 코인 · 톡톡이 밟기 · 가시 · 스프링 · 체크포인트 · 최고 기록
// =====================================================================
const Run=(()=>{
const TIME=240,GOAL=196;
let cv,cx,VW=0,VH=0,dpr=1,running=false,raf=0,last=0,S=null,resShown=false;
const K={l:0,r:0,j:0,run:0,jp:0};
// ---------------- 코스 ----------------
function buildLevel(){
 const L={solids:[],coins:[],enemies:[],springs:[],spikes:[],cps:[],deco:[]};
 const g=(x0,x1,top=0)=>L.solids.push({x0,x1,y0:-9,y1:top,t:'ground'});
 const b=(x,y,w=1,h=1,t='jelly')=>L.solids.push({x0:x,x1:x+w,y0:y,y1:y+h,t});
 const c=(x,y,n=1,dx=1,dy=0)=>{for(let i=0;i<n;i++)L.coins.push({x:x+i*dx,y:y+i*dy,got:0})};
 const e=(x,y,t,r)=>L.enemies.push({x,y,t,x0:x-r,x1:x+r,dir:-1,vy:0,dead:0,sq:0});
 const sp=(x,y)=>L.springs.push({x,y,t:0});
 const sk=(x0,x1,y)=>L.spikes.push({x0,x1,y});
 const cp=(x,y)=>L.cps.push({x,y,on:0});
 // 1 · 풀밭 시작
 g(-6,28);c(7,1.2,5);b(14,1,5,1);c(14.5,3.2,4);e(22,0,'blob',3);c(20,1.2,3);
 // 2 · 첫 구덩이
 g(31,56);c(28.2,2,3,.9,.25);e(38,0,'blob',3);e(44,0,'blob',3);b(47,0,1,1,'stone');b(48,0,1,2,'stone');b(49,0,1,3,'stone');c(47.5,3.2,3,1,.3);sk(41,42.6,0);
 // 3 · 점프 발판 구덩이
 g(60,92);b(56,1,2,1,'wood');c(56.5,2.4,2);c(61,1.2,3);b(66,1,8,1);c(66.5,3.2,7);e(64,0,'blob',3);e(80,0,'spike',3);e(89,0,'blob',2.5);cp(72,0);
 // 4 · 계단 구덩이
 g(99,150);b(93,1,1.6,1,'wood');b(96,2,1.6,1,'wood');c(93.2,2.4,1);c(96.2,3.4,1);c(100,1.2,3);
 e(104,0,'blob',3);sp(110,0);b(113,6,9,1);c(113.5,7.2,8);e(126,0,'spike',4);e(132,0,'blob',3);sk(141,143.2,0);c(140.5,2.2,4,.9,0);cp(147,0);
 // 5 · 마지막 구간
 b(150,0,1,1,'wood');b(152.5,1,1.6,1,'wood');b(155.5,2,1.6,1,'wood');c(152.7,2.4,1);c(155.7,3.4,1);
 g(158,GOAL+8);c(160,1.2,4);e(166,0,'blob',3);e(172,0,'spike',3);for(let i=0;i<6;i++){b(176+i,0,1,i+1,'stone')}c(176.5,7.2,5);
 sk(189,190.6,0);e(193,0,'blob',2);
 L.cps.forEach(q=>q.y=0);
 // 먼 배경 상자들
 const r=(function(s){return()=>(s=(s*16807)%2147483647)/2147483647})(77);
 for(let x=-10;x<GOAL+30;x+=3+r()*4)L.deco.push({x,w:1.5+r()*2.5,h:1.5+r()*6,z:11+r()*14,hue:Math.floor(150+r()*140)});
 return L}
const solidsNear=(x0,x1)=>S.L.solids.filter(s=>s.x1>x0&&s.x0<x1);
// ---------------- 움직임 ----------------
const PW=.34,PH=.9;
function respawn(){const q=S.cp;S.p.x=q.x;S.p.y=q.y+.05;S.p.vx=S.p.vy=0;S.inv=2}
function hurt(from){if(S.inv>0||S.over)return;S.hearts--;S.inv=1.6;S.shake=.4;burst(S.p.x,S.p.y+.5,'#ff5e6e',8);beep(180,.15,'sawtooth');
 if(S.hearts<=0){end(false);return}S.p.vy=9;S.p.vx=from?(S.p.x<from?-6:6):0}
function burst(x,y,col,n){for(let i=0;i<n;i++)S.parts.push({x,y,vx:(Math.random()-.5)*6,vy:Math.random()*5+1,life:.7,c:col})}
function beep(f,d,t){try{G.Music.beep(f,d,t)}catch(e){}}
function step(dt){if(!S||S.over)return;S.t+=dt;if(S.t<0)return;const p=S.p;S.time-=dt;if(S.time<=0){end(false);return}
 if(S.inv>0)S.inv-=dt;S.shake=Math.max(0,S.shake-dt*2);
 const run=K.run?1:0,mx=run?9:6,dir=(K.r?1:0)-(K.l?1:0);
 const acc=p.ground?(run?42:34):20;
 if(dir){p.vx+=dir*acc*dt;if(Math.abs(p.vx)>mx)p.vx-=Math.sign(p.vx)*Math.min(Math.abs(p.vx)-mx,acc*dt*1.5);p.face=dir}
 else p.vx-=Math.sign(p.vx)*Math.min(Math.abs(p.vx),(p.ground?30:6)*dt);
 p.coy=p.ground?.1:p.coy-dt;if(K.jp){S.jbuf=.12;K.jp=0}S.jbuf=Math.max(0,S.jbuf-dt);
 if(S.jbuf>0&&p.coy>0){p.vy=13.5;p.ground=false;p.coy=0;S.jbuf=0;S.jumping=true;p.sq=-.3;beep(520,.07,'square')}
 if(!K.j&&S.jumping&&p.vy>5)p.vy=5;if(p.vy<=0)S.jumping=false;
 p.vy-=32*dt;if(p.vy<-24)p.vy=-24;
 // 가로 이동
 let nx=p.x+p.vx*dt;const near=solidsNear(Math.min(p.x,nx)-1,Math.max(p.x,nx)+1);
 for(const s of near){if(p.y+PH>s.y0+.05&&p.y<s.y1-.05&&nx+PW>s.x0&&nx-PW<s.x1){if(p.vx>0)nx=s.x0-PW;else if(p.vx<0)nx=s.x1+PW;p.vx=0}}
 p.x=Math.max(-5.5,nx);
 // 세로 이동
 let ny=p.y+p.vy*dt;p.ground=false;
 for(const s of near){if(p.x+PW>s.x0+.02&&p.x-PW<s.x1-.02){if(p.vy<=0&&p.y>=s.y1-.15&&ny<=s.y1){ny=s.y1;p.vy=0;p.ground=true}else if(p.vy>0&&p.y+PH<=s.y0+.15&&ny+PH>=s.y0){ny=s.y0-PH;p.vy=0;S.jumping=false}}}
 p.y=ny;
 p.sq*=Math.max(0,1-dt*10);if(p.ground&&p.vyPrev<-8)p.sq=.3;p.vyPrev=p.vy;
 if(p.y<-9){S.hearts--;beep(150,.3,'sawtooth');if(S.hearts<=0){end(false);return}respawn()}
 // 코인
 for(const k of S.L.coins)if(!k.got&&Math.abs(k.x-p.x)<.7&&Math.abs(k.y+.4-(p.y+.45))<.8){k.got=1;S.coins++;burst(k.x,k.y+.4,'#ffd23f',5);beep(900+S.coins%8*60,.05,'triangle')}
 // 스프링
 for(const s of S.L.springs){s.t=Math.max(0,s.t-dt*3);if(p.vy<=0&&Math.abs(s.x-p.x)<.7&&p.y<=s.y+.6&&p.y>=s.y-.1){p.vy=23;s.t=1;p.ground=false;S.jumping=false;beep(300,.2,'square');burst(s.x,s.y+.4,'#ffffff',6)}}
 // 가시
 for(const k of S.L.spikes)if(p.x+PW>k.x0&&p.x-PW<k.x1&&p.y<k.y+.5&&p.y+PH>k.y)hurt(null);
 // 적
 for(const m of S.L.enemies){if(m.dead){m.dead+=dt;continue}
  m.x+=m.dir*(m.t==='spike'?1.3:1.1)*dt;if(m.x<m.x0)m.dir=1;if(m.x>m.x1)m.dir=-1;m.sq*=Math.max(0,1-dt*8);
  if(Math.abs(m.x-p.x)<.7&&p.y<m.y+.95&&p.y+PH>m.y){
   if(m.t==='blob'&&p.vy<0&&p.y>m.y+.4){m.dead=.001;S.stomps++;p.vy=11;S.jumping=false;burst(m.x,m.y+.4,'#7be08a',8);beep(660,.08,'square');S.pop.push({x:m.x,y:m.y+1,s:'+50',t:0})}
   else hurt(m.x)}}
 // 체크포인트 · 골인
 for(const q of S.L.cps)if(!q.on&&p.x>q.x){q.on=1;S.cp={x:q.x,y:q.y};S.pop.push({x:q.x,y:3,s:'체크포인트!',t:0});beep(740,.12,'triangle')}
 if(p.x>=GOAL){end(true);return}
 for(const q of S.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy-=14*dt;q.life-=dt}S.parts=S.parts.filter(q=>q.life>0);for(const q of S.pop)q.t+=dt;S.pop=S.pop.filter(q=>q.t<1);
 S.cam.x+=((p.x+2.5)-S.cam.x)*Math.min(1,dt*5);S.cam.x=Math.max(8,S.cam.x);S.cam.y+=((Math.max(0,p.y*.6)+3)-S.cam.y)*Math.min(1,dt*3)}
// ---------------- 끝 ----------------
const score=win=>S.coins*10+S.stomps*50+(win?500+Math.floor(S.time)*2:0);
function end(win){if(S.over)return;S.over=true;S.win=win;S.endT=0;beep(win?880:200,.3,win?'triangle':'sawtooth');setTimeout(results,900)}
function results(){if(resShown||!running)return;resShown=true;const sc=score(S.win),nb=sc>(S.best||0);
 if(sc>0&&G.rec)G.rec('run',sc);if(nb)try{localStorage.setItem('mochi_run_best',String(sc))}catch(e){}if((S.win||S.coins>=10)&&G.earn)G.earn('run',1,1,sc);
 openPanel('rnres','모찌 런 3D',`<p class="txt" style="font-size:24px;text-align:center;color:#ffe08a;margin:4px 0">${S.win?'골인! ':''}${sc}점${nb&&sc>0?' · 최고 기록!':''}</p><p class="txt" style="text-align:center">코인 ${S.coins}개 · 톡톡이 ${S.stomps}마리 밟음${S.win?' · 남은 시간 '+Math.floor(S.time)+'초':''}<br>최고 기록 ${Math.max(S.best||0,sc)}점${!S.win&&S.coins<10?'<br><small>코인 10개 이상이거나 골인하면 코인을 받아요</small>':''}</p>
 <div class="btns"><button class="pb main" id="rnAgain">다시 하기</button><button class="pb" id="rnBack">광장으로</button></div>`,p=>{p.querySelector('#rnAgain').onclick=()=>{closePanel();stop(true);start()};p.querySelector('#rnBack').onclick=()=>{closePanel();stop()}})}
// ---------------- 3D 그리기 ----------------
let F=1,PIT=.2,CS=Math.cos(PIT),SN=Math.sin(PIT);
function pj(x,y,z){const dx=x-S.cam.x,dy=y-S.cam.y,dz=z+14,ry=dy*CS+dz*SN,rz=dz*CS-dy*SN;const k=F/Math.max(.5,rz);return[VW/2+dx*k,VH*.56-ry*k,k]}
const shade=(h,m)=>{const n=parseInt(h.slice(1),16),r=Math.min(255,Math.round((n>>16)*m)),g=Math.min(255,Math.round((n>>8&255)*m)),b=Math.min(255,Math.round((n&255)*m));return`rgb(${r},${g},${b})`};
function poly(pts,fill,stroke){cx.beginPath();cx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)cx.lineTo(pts[i][0],pts[i][1]);cx.closePath();cx.fillStyle=fill;cx.fill();if(stroke){cx.strokeStyle=stroke;cx.lineWidth=1;cx.stroke()}}
const COLS={ground:['#b9854a','#5fcf5a'],jelly:['#ff9ec7','#ffc4de'],stone:['#8da2c8','#b6c6e6'],wood:['#d9a35a','#f2c785']};
function box(x0,x1,y0,y1,z0,z1,t,fog){const[c,tc]=COLS[t]||COLS.jelly,m=fog||1;
 const a=pj(x0,y0,z0),b2=pj(x1,y0,z0),d=pj(x1,y1,z0),e=pj(x0,y1,z0),f=pj(x0,y1,z1),h=pj(x1,y1,z1);
 if(S.cam.x<x0){const s0=pj(x0,y0,z1);poly([a,e,f,s0],shade(c,.72*m))}else if(S.cam.x>x1){const s1=pj(x1,y0,z1);poly([b2,d,h,s1],shade(c,.72*m))}
 poly([a,b2,d,e],shade(c,m));poly([e,d,h,f],shade(tc,m*(t==='ground'?1:.95)));
 if(t==='ground'){const bn=pj(x0,y1-.35,z0),bn2=pj(x1,y1-.35,z0);poly([e,d,bn2,bn],shade(tc,.85*m))}
 else{cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=2;cx.strokeRect(e[0]+2,e[1]+2,Math.max(0,d[0]-e[0]-4),Math.max(0,a[1]-e[1]-4))}}
function ball(x,y,z,r,c1,c2,sx,sy){const q=pj(x,y,z),R=r*q[2];const gr=cx.createRadialGradient(q[0]-R*.3,q[1]-R*.35,R*.1,q[0],q[1],R*1.05);gr.addColorStop(0,c1);gr.addColorStop(1,c2);cx.save();cx.translate(q[0],q[1]);cx.scale(sx||1,sy||1);cx.beginPath();cx.arc(0,0,R,0,7);cx.fillStyle=gr;cx.fill();cx.restore();return q}
function shadow(x,y,z,r){const q=pj(x,y,z);cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(q[0],q[1],r*q[2],r*q[2]*.3,0,0,7);cx.fill()}
function floorY(x,y){let t=-9;for(const s of S.L.solids)if(x+.2>s.x0&&x-.2<s.x1&&s.y1<=y+.2&&s.y1>t)t=s.y1;return t}
function draw(){const T=S.t,sh=S.shake?(Math.random()-.5)*10*S.shake:0;cx.setTransform(dpr,0,0,dpr,dpr*sh,dpr*Math.abs(sh)*.4);F=VW*.78;
 // 하늘 · 산
 const sky=cx.createLinearGradient(0,0,0,VH);sky.addColorStop(0,'#3a8ff0');sky.addColorStop(.6,'#8ccbff');sky.addColorStop(1,'#d8f2ff');cx.fillStyle=sky;cx.fillRect(0,0,VW,VH);
 for(let i=0;i<7;i++){const x=((i*260-S.cam.x*14)%1800+1800)%1800-200,y=60+i%3*45;cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.ellipse(x,y,70,22,0,0,7);cx.ellipse(x+40,y-10,45,20,0,0,7);cx.ellipse(x-40,y-4,40,16,0,0,7);cx.fill()}
 for(let l=0;l<2;l++){cx.fillStyle=l?'#6fc6a4':'#9fdcc8';cx.beginPath();cx.moveTo(0,VH);for(let x=0;x<=VW;x+=20){const wx=x+S.cam.x*(l?30:15);cx.lineTo(x,VH*(l?.66:.58)-Math.sin(wx*.006+l*2)*VH*.07-Math.sin(wx*.017)*VH*.025)}cx.lineTo(VW,VH);cx.fill()}
 // 먼 상자 (진짜 3D, 안개)
 for(const d of S.L.deco){if(d.x+d.w<S.cam.x-24||d.x>S.cam.x+24)continue;const fog=.78+Math.min(.2,(d.z-11)/70);cx.globalAlpha=.9;const col=`hsl(${d.hue} 55% 68%)`;
  const hex=hsl2hex(d.hue);boxC(d.x,d.x+d.w,-9,d.h-2,d.z,d.z+d.w,hex,fog);cx.globalAlpha=1}
 // 땅 · 블록 (멀리서부터)
 const vis=S.L.solids.filter(s=>s.x1>S.cam.x-15&&s.x0<S.cam.x+15).sort((a,b)=>Math.abs((b.x0+b.x1)/2-S.cam.x)-Math.abs((a.x0+a.x1)/2-S.cam.x));
 for(const s of vis)if(s.t==='ground')box(Math.max(s.x0,S.cam.x-16),Math.min(s.x1,S.cam.x+16),s.y0,s.y1,-1.6,6,s.t);
 for(const s of S.L.spikes)for(let x=s.x0;x<s.x1;x+=.5){const a=pj(x,s.y,-.4),b=pj(x+.5,s.y,-.4),c=pj(x+.25,s.y+.5,-.4);poly([a,b,c],'#d9dde8','#8a90a0')}
 for(const q of S.L.cps){const a=pj(q.x,q.y,0),b=pj(q.x,q.y+2.6,0),w=Math.max(2,.08*a[2]);cx.strokeStyle='#e8e2d0';cx.lineWidth=w;cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke();const f=pj(q.x+.9,q.y+2.2,0);cx.fillStyle=q.on?'#ff6fa8':'#9aa4bd';cx.beginPath();cx.moveTo(b[0],b[1]);cx.lineTo(f[0],f[1]+4);cx.lineTo(b[0],b[1]+(f[1]-b[1])*1.8);cx.fill()}
 // 골인 문
 {const gx=GOAL;box(gx-.2,gx+.3,0,5,-.4,.4,'stone');box(gx+2.4,gx+2.9,0,5,-.4,.4,'stone');box(gx-.2,gx+2.9,4.2,5.2,-.4,.4,'jelly');const q=pj(gx+1.35,4.7,-.45);cx.fillStyle='#fff';cx.font=`${Math.max(10,.4*q[2])}px Galmuri11,system-ui,sans-serif`;cx.textAlign='center';cx.fillText('GOAL',q[0],q[1]+4)}
 for(const s of vis)if(s.t!=='ground')box(s.x0,s.x1,s.y0,s.y1,-.5,.5,s.t);
 for(const s of S.L.springs){shadow(s.x,s.y,0,.5);const h=.45-s.t*.2,a=pj(s.x-.45,s.y,0),b=pj(s.x+.45,s.y,0),c=pj(s.x+.45,s.y+h,0),d=pj(s.x-.45,s.y+h,0);poly([a,b,c,d],'#ff7a4a','#a03a1a');const t2=pj(s.x,s.y+h+.1,0);cx.fillStyle='#ffd23f';cx.fillRect(t2[0]-.5*t2[2],t2[1]-3,t2[2],6)}
 // 코인
 for(const k of S.L.coins){if(k.got||Math.abs(k.x-S.cam.x)>14)continue;const q=pj(k.x,k.y+.4,0),R=.32*q[2],w=Math.abs(Math.cos(T*4+k.x*.7))*R+1.5;cx.fillStyle='#b8860b';cx.beginPath();cx.ellipse(q[0],q[1],w+1.5,R+1.5,0,0,7);cx.fill();cx.fillStyle='#ffd23f';cx.beginPath();cx.ellipse(q[0],q[1],w,R,0,0,7);cx.fill();cx.fillStyle='#fff3a0';cx.beginPath();cx.ellipse(q[0]-w*.25,q[1]-R*.3,w*.3,R*.35,0,0,7);cx.fill()}
 // 적
 for(const m of S.L.enemies){if(Math.abs(m.x-S.cam.x)>14)continue;if(m.dead){if(m.dead>.4)continue;const q=ball(m.x,m.y+.2,0,.5,'#a8f0b4','#3fa85a',1.3,.35);continue}
  shadow(m.x,m.y,0,.45);const bob=Math.abs(Math.sin(T*6+m.x))*.12;
  if(m.t==='blob'){const q=ball(m.x,m.y+.45+bob,0,.5,'#b6f5bf','#35a653',1,.9+bob);eyes(q,.5,m.dir)}
  else{const q=ball(m.x,m.y+.5+bob,0,.5,'#ff9a8a','#c23a3a');cx.fillStyle='#fff';for(let i=0;i<8;i++){const a=i/8*6.283+T*2,px=q[0]+Math.cos(a)*q[2]*.55,py=q[1]+Math.sin(a)*q[2]*.55;cx.beginPath();cx.moveTo(px+Math.cos(a)*q[2]*.3,py+Math.sin(a)*q[2]*.3);cx.lineTo(px+Math.cos(a+1.6)*q[2]*.12,py+Math.sin(a+1.6)*q[2]*.12);cx.lineTo(px+Math.cos(a-1.6)*q[2]*.12,py+Math.sin(a-1.6)*q[2]*.12);cx.fill()}eyes(q,.5,m.dir)}}
 // 모찌
 {const p=S.p;if(!(S.inv>0&&Math.floor(S.t*14)%2)){shadow(p.x,floorY(p.x,p.y),0,.45);const sq=p.sq+(p.ground?0:Math.max(-.2,Math.min(.2,p.vy*.012)));const q=ball(p.x,p.y+.45,0,.5,'#ffffff','#d9cdf2',1-sq*.6,1+sq);
  const R=q[2]*.5,fx=(p.face||1)*R*.28;cx.fillStyle='#3a2a4a';cx.beginPath();cx.arc(q[0]+fx-R*.28,q[1]-R*.08,R*.11,0,7);cx.arc(q[0]+fx+R*.3,q[1]-R*.08,R*.11,0,7);cx.fill();cx.fillStyle='rgba(255,130,170,.55)';cx.beginPath();cx.ellipse(q[0]+fx-R*.55,q[1]+R*.25,R*.16,R*.1,0,0,7);cx.ellipse(q[0]+fx+R*.58,q[1]+R*.25,R*.16,R*.1,0,0,7);cx.fill()}}
 for(const q of S.parts){const a=pj(q.x,q.y,0);cx.globalAlpha=Math.max(0,q.life*1.4);cx.fillStyle=q.c;cx.fillRect(a[0]-3,a[1]-3,6,6);cx.globalAlpha=1}
 cx.textAlign='center';for(const q of S.pop){const a=pj(q.x,q.y+q.t*1.2,0);cx.globalAlpha=1-q.t;cx.fillStyle='#fff';cx.strokeStyle='#14162c';cx.lineWidth=4;cx.font='bold 18px Galmuri11,system-ui,sans-serif';cx.strokeText(q.s,a[0],a[1]);cx.fillText(q.s,a[0],a[1]);cx.globalAlpha=1}
 hud()}
function eyes(q,r,dir){const R=q[2]*r;cx.fillStyle='#fff';cx.beginPath();cx.arc(q[0]-R*.3,q[1]-R*.1,R*.2,0,7);cx.arc(q[0]+R*.3,q[1]-R*.1,R*.2,0,7);cx.fill();cx.fillStyle='#14162c';cx.beginPath();cx.arc(q[0]-R*.3+dir*R*.07,q[1]-R*.08,R*.1,0,7);cx.arc(q[0]+R*.3+dir*R*.07,q[1]-R*.08,R*.1,0,7);cx.fill()}
function hsl2hex(h){const a=.4*Math.min(.68,1-.68),f=n=>{const k=(n+h/30)%12,c=.68-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(255*c).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)}
function boxC(x0,x1,y0,y1,z0,z1,hex,fog){const m=fog;const a=pj(x0,y0,z0),b2=pj(x1,y0,z0),d=pj(x1,y1,z0),e=pj(x0,y1,z0),f=pj(x0,y1,z1),h=pj(x1,y1,z1);
 if(S.cam.x<x0){const s0=pj(x0,y0,z1);poly([a,e,f,s0],shade(hex,.7*m))}else if(S.cam.x>x1){const s1=pj(x1,y0,z1);poly([b2,d,h,s1],shade(hex,.7*m))}poly([a,b2,d,e],shade(hex,m));poly([e,d,h,f],shade(hex,m*1.08))}
function hud(){cx.setTransform(dpr,0,0,dpr,0,0);cx.textAlign='left';cx.font='bold 17px Galmuri11,system-ui,sans-serif';cx.lineWidth=4;cx.strokeStyle='#14162c';cx.fillStyle='#fff';
 const top=16+(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--st'))||0);
 for(let i=0;i<3;i++){cx.fillStyle=i<S.hearts?'#ff5e6e':'rgba(255,255,255,.35)';cx.font='22px sans-serif';cx.fillText('♥',14+i*24,top+14)}
 cx.font='bold 17px Galmuri11,system-ui,sans-serif';const tx=(s,x,y)=>{cx.strokeText(s,x,y);cx.fillStyle='#fff';cx.fillText(s,x,y)};
 tx('코인 '+S.coins,14,top+40);cx.textAlign='center';tx(score(false)+'점',VW/2,top+14);tx('⏱ '+Math.max(0,Math.ceil(S.time)),VW/2,top+38);
 cx.textAlign='right';const pg=Math.max(0,Math.min(1,S.p.x/GOAL));cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(VW-150,top+4,130,8);cx.fillStyle='#ffd23f';cx.fillRect(VW-150,top+4,130*pg,8);cx.fillStyle='#fff';cx.beginPath();cx.arc(VW-150+130*pg,top+8,7,0,7);cx.fill();
 if(S.t<0){cx.textAlign='center';cx.font='bold 40px Galmuri11,system-ui,sans-serif';cx.strokeText(S.t<-.8?'준비~':'출발!',VW/2,VH*.4);cx.fillStyle='#ffe08a';cx.fillText(S.t<-.8?'준비~':'출발!',VW/2,VH*.4)}
 if(S.over){cx.textAlign='center';cx.font='bold 44px Galmuri11,system-ui,sans-serif';const m=S.win?'골인!':'게임 끝';cx.strokeText(m,VW/2,VH*.4);cx.fillStyle=S.win?'#ffe08a':'#ff9a9a';cx.fillText(m,VW/2,VH*.4)}}
// ---------------- 시작 · 끝 ----------------
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{if(panelKind!=='dlg'){const n=window.__rnSpeed||1;for(let i=0;i<n;i++)step(dt)}draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function start(){cv=$('rnCv');cx=cv.getContext('2d');resShown=false;let best=0;try{best=+localStorage.getItem('mochi_run_best')||0}catch(e){}
 const L=buildLevel();S={t:-1.6,L,p:{x:1,y:0,vx:0,vy:0,ground:true,coy:0,face:1,sq:0,vyPrev:0},cp:{x:1,y:0},cam:{x:9,y:3},hearts:3,coins:0,stomps:0,time:TIME,inv:0,shake:0,over:false,win:false,jbuf:0,jumping:false,parts:[],pop:[],best};
 for(const k in K)K[k]=0;$('app').classList.add('ing2','inrn');$('rung').style.display='block';({VW,VH,d:dpr}=fitCanvas(cv));G.scene='run';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){running=false;cancelAnimationFrame(raf);if(restart)return;$('rung').style.display='none';$('app').classList.remove('ing2','inrn');
 G.scene='plaza';if(G.mapId!=='plaza'&&typeof goMap==='function')goMap('plaza');const p=PLAZA.portals.find(q=>q.game==='run')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
function open(){let best=0;try{best=+localStorage.getItem('mochi_run_best')||0}catch(e){}
 openPanel('rnlobby','모찌 런 3D',`<p class="txt">모찌가 되어 <b>골인 문</b>까지 달려요! 코인을 모으고, 톡톡이는 <b>위에서 밟고</b>, 빨간 가시공과 가시는 피해요.<br>
 ◀ ▶ 달리기 · 점프 (오래 누르면 더 높이) · 달리기 버튼을 누르면 빨라져요 · 스프링을 밟으면 높이 날아요<br>PC: ← → · 스페이스/↑ 점프 · Shift 달리기<br>체력 3칸 · 제한 시간 ${TIME}초 · 깃발은 체크포인트예요.</p>
 <p class="txt" style="text-align:center;color:#ffe08a">최고 기록 ${best}점</p><div class="btns"><button class="pb main" id="rnGo">시작!</button><button class="pb" data-close>닫기</button></div>`,p=>{p.querySelector('#rnGo').onclick=()=>{closePanel();start()}})}
// 버튼 · 키보드
function hold(id,key){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();K[key]=1;if(key==='j')K.jp=1;try{b.setPointerCapture(e.pointerId)}catch(_){}});for(const ev of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{K[key]=0})}
hold('rnL','l');hold('rnR','r');hold('rnJump','j');hold('rnRun','run');
addEventListener('resize',()=>{if(running)setTimeout(()=>{({VW,VH,d:dpr}=fitCanvas(cv))},60)});
const KM={arrowleft:'l',a:'l',arrowright:'r',d:'r',arrowup:'j',w:'j',' ':'j',shift:'run',z:'run'};
addEventListener('keydown',e=>{if(!running||panelKind)return;const k=KM[e.key.toLowerCase()];if(!k)return;e.preventDefault();if(k==='j'&&!K.j)K.jp=1;K[k]=1});
addEventListener('keyup',e=>{const k=KM[e.key.toLowerCase()];if(k)K[k]=0});
$('rnExit').onclick=()=>showDialog('모찌 런 3D 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
return{start,stop,open,step,draw,K,buildLevel,GOAL,get state(){return S},get running(){return running}}})();
G.Run=Run;
G.on('enterGame',id=>{if(id==='run')Run.open()});
