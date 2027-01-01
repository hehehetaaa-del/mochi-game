
// =====================================================================
//  수정 동굴 · 모찌 결투 (PvP) — 칼 · 총 · 활 중 하나를 골라 싸워요
//  칼: 가까이 · 데미지 가장 셈 · 상대 공격에 타이밍 맞춰 "막기"
//  총: 멀리 · 데미지 셈 · 공격이 느림
//  활: 멀리 · 데미지 보통 · 맞은 상대는 0.5초 느려짐
//  2분 동안 많이 쓰러뜨린 모찌가 우승 (쓰러지면 3초 뒤 다시 나와요)
// =====================================================================
const Duel=(()=>{
const AW=1500,AH=1000,DUR=120,HP=100,SPEED=205,RESP=3,INV=1.5;
const WP={sword:{n:'칼',dmg:34,cd:.55,range:84,arc:1.7,wind:.12,col:'#dfe8ff',desc:'가까이 · 데미지 34 (가장 셈) · 막기 가능'},
 gun:{n:'총',dmg:30,cd:1.3,speed:980,range:780,col:'#ffd23f',desc:'멀리 · 데미지 30 · 공격 속도 느림 (1.3초)'},
 bow:{n:'활',dmg:18,cd:.6,speed:640,range:640,slow:.5,col:'#7dff8a',desc:'멀리 · 데미지 18 · 맞으면 0.5초 느려짐'}};
const PARRY=.3,PARRY_CD=1.1,STUN=.7;
const PILLARS=[[380,300,46],[1120,300,46],[380,700,46],[1120,700,46],[750,500,60],[750,190,34],[750,810,34],[200,500,34],[1300,500,34]];
const SPAWNS=[[120,120],[1380,880],[1380,120],[120,880],[750,70],[750,930]];
let cv,cx,VW=0,VH=0,dpr=1,running=false,raf=0,S=null,R=null,resShown=false,floorC=null,last=0;
let myW=(()=>{try{return localStorage.getItem('mochi_duel_w')||'sword'}catch(e){return'sword'}})();
const now=()=>performance.now()/1000;
let ac=null;const snd=(f,d,type)=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(40,f*.5),t+(d||.1));g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+(d||.1));o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+(d||.1)+.02)}catch(e){}};
const gt=()=>S.st?(Date.now()-S.st)/1000:-99;
const clampA=a=>{while(a>Math.PI)a-=6.283;while(a<-Math.PI)a+=6.283;return a};
function mkP(o){return{x:0,y:0,ang:0,face:1,hp:HP,cd:0,parry:0,parryCd:0,slow:0,stun:0,dead:false,respT:0,inv:INV,kills:0,deaths:0,swing:null,evSeen:undefined,mv:{x:0,y:0},...o}}
function spawn(q,i){const s=SPAWNS[(i==null?Math.floor(Math.random()*SPAWNS.length):i)%SPAWNS.length];q.x=s[0];q.y=s[1];q.hp=HP;q.dead=false;q.inv=INV;q.slow=0;q.stun=0;q.ang=Math.atan2(AH/2-q.y,AW/2-q.x)}
function collide(q){q.x=Math.max(22,Math.min(AW-22,q.x));q.y=Math.max(30,Math.min(AH-16,q.y));for(const [px,py,pr] of PILLARS){const dx=q.x-px,dy=q.y-py,d=Math.hypot(dx,dy),m=pr+18;if(d<m&&d>0){q.x=px+dx/d*m;q.y=py+dy/d*m}}}
function enemies(q){return S.list.filter(o=>o!==q&&!o.dead&&!o.left)}
function nearest(q,maxD){let b=null,bd=maxD||1e9;for(const o of enemies(q)){const d=Math.hypot(o.x-q.x,o.y-q.y);if(d<bd){bd=d;b=o}}return b}
// ---------------- 공격 · 데미지 ----------------
function ev(e){if(!R.on)return;S.evSeq++;S.ev.push([S.evSeq,...e]);if(S.ev.length>14)S.ev.shift()}
function attack(q,aimAng){const W=WP[q.w];if(!W||S.spec||q.dead||q.stun>0||q.cd>0||gt()<0||S.ph!=='play')return;q.cd=W.cd;q.ang=aimAng;
 if(q.w==='sword'){q.swing={t0:now(),ang:aimAng,done:false};snd(320,.12,'sawtooth');if(q.me)ev(['w',Math.round(aimAng*100)])}
 else{const sp=W.speed,b={own:q,kind:q.w,x:q.x+Math.cos(aimAng)*24,y:q.y-16+Math.sin(aimAng)*24,vx:Math.cos(aimAng)*sp,vy:Math.sin(aimAng)*sp,dist:0,max:W.range,local:!q.remote};S.shots.push(b);snd(q.w==='gun'?180:520,q.w==='gun'?.16:.08,q.w==='gun'?'square':'triangle');
  if(q.w==='gun')S.fx.push({k:'flash',x:b.x,y:b.y,t:0});if(q.me)ev(['s',q.w==='gun'?1:2,Math.round(b.x),Math.round(b.y),Math.round(aimAng*100)])}}
function doParry(q){if(S.spec||q.w!=='sword'||q.dead||q.stun>0||q.parryCd>0||S.ph!=='play')return;q.parry=PARRY;q.parryCd=PARRY_CD;snd(900,.06,'triangle')}
function hitBy(att,tgt,dmg,kind){if(tgt.remote){if(R.on)ev(['h',tgt.id,dmg,kind==='sword'?0:kind==='gun'?1:2]);S.fx.push({k:'spark',x:tgt.x,y:tgt.y-18,t:0});return}damage(tgt,att,dmg,kind)}
function damage(tgt,att,dmg,kind){if(tgt.dead||tgt.inv>0)return;
 if(tgt.parry>0){S.fx.push({k:'parry',x:tgt.x,y:tgt.y-20,t:0});S.fx.push({k:'txt',x:tgt.x,y:tgt.y-62,s:'막기!',t:0,c:'#7ad7ff'});snd(1400,.15,'triangle');if(tgt.me)G.vib(40);
  if(att&&kind==='sword'){if(att.remote)ev(['p',att.id]);else{att.stun=STUN;S.fx.push({k:'txt',x:att.x,y:att.y-62,s:'튕겨났다!',t:0,c:'#ffe08a'})}}return}
 tgt.hp-=dmg*(tgt.bot&&G.comp&&G.comp.is('duel')?(G.comp.bf.def||1):1);if(kind==='bow')tgt.slow=WP.bow.slow;S.fx.push({k:'dmg',x:tgt.x+(Math.random()-.5)*16,y:tgt.y-50,s:'-'+dmg,t:0});S.fx.push({k:'spark',x:tgt.x,y:tgt.y-18,t:0});
 if(tgt.me){G.vib(kind==='gun'?90:50);S.shake=.25}snd(220,.08,'sawtooth');
 if(tgt.hp<=0)die(tgt,att)}
function die(tgt,att){tgt.dead=true;tgt.hp=0;tgt.deaths++;tgt.respT=RESP;S.fx.push({k:'ko',x:tgt.x,y:tgt.y-20,t:0});snd(120,.4,'sawtooth');
 if(att&&att!==tgt){if(att.remote)ev(['k',att.id]);else att.kills++;S.feed.push({t:now(),s:`${att.name} ➜ ${tgt.name}`})}else S.feed.push({t:now(),s:`${tgt.name} 쓰러짐`});
 if(tgt.me){G.vib([100,50,100])}}
function swingHits(q){const W=WP.sword;for(const o of enemies(q)){const dx=o.x-q.x,dy=o.y-q.y,d=Math.hypot(dx,dy);if(d>W.range+18)continue;if(Math.abs(clampA(Math.atan2(dy,dx)-q.swing.ang))>W.arc/2&&d>26)continue;hitBy(q,o,W.dmg,'sword')}}
// ---------------- 입력 ----------------
const keys={};let joy=null,mouseAim=null,mouseT=0;
function myMove(){let x=0,y=0;if(keys.a||keys.arrowleft)x--;if(keys.d||keys.arrowright)x++;if(keys.w||keys.arrowup)y--;if(keys.s||keys.arrowdown)y++;if(joy&&joy.on){const dx=joy.x-joy.sx,dy=joy.y-joy.sy,d=Math.hypot(dx,dy);if(d>8){x=dx/Math.max(d,50);y=dy/Math.max(d,50)}}const m=Math.hypot(x,y);return m>1?{x:x/m,y:y/m}:{x,y}}
function aimOf(q){if(q.me&&mouseAim&&now()-mouseT<1.5)return Math.atan2(mouseAim.y-(q.y-16),mouseAim.x-q.x);const W=WP[q.w],t=nearest(q,(W.range||100)*1.25+40);if(t)return Math.atan2(t.y-q.y,t.x-q.x);return q.mv.x||q.mv.y?Math.atan2(q.mv.y,q.mv.x):q.ang}
// ---------------- 컴퓨터 ----------------
function botStep(q,dt){const t=nearest(q);q.think=(q.think||0)-dt;if(!t){q.mv={x:0,y:0};return}const dx=t.x-q.x,dy=t.y-q.y,d=Math.hypot(dx,dy)||1,want=q.w==='sword'?46:q.w==='gun'?360:300;
 if(q.think<=0){q.think=.4+Math.random()*.5;q.str=Math.random()<.5?1:-1}let mx=dx/d*(d>want+40?1:d<want-60?-1:0)+(-dy/d)*q.str*.7,my=dy/d*(d>want+40?1:d<want-60?-1:0)+(dx/d)*q.str*.7;const m=Math.hypot(mx,my)||1;q.mv={x:mx/m,y:my/m};
 const W=WP[q.w];const cb=(G.comp&&G.comp.is('duel'));if(q.cd<=0&&d<(W.range||90)+10&&Math.random()<dt*(cb?(2.2+G.comp.T*.3)*(G.comp.bf.rate||1):3.5))attack(q,Math.atan2(dy,dx)+(Math.random()-.5)*(cb?(.34-G.comp.T*.025)*(G.comp.bf.aim||1):.22));
 if(q.w==='sword'&&q.parryCd<=0){const danger=S.list.some(o=>o!==q&&!o.dead&&o.swing&&now()-o.swing.t0<.1&&Math.hypot(o.x-q.x,o.y-q.y)<120)||S.shots.some(b=>b.own!==q&&Math.hypot(b.x-q.x,b.y-16-q.y)<110);if(danger&&Math.random()<.35)doParry(q)}}
// ---------------- 한 프레임 ----------------
function step(dt){const t=gt(),me=S.me;
 if(S.ph==='wait'){if(S.st&&t>=0){S.ph='play';snd(700,.2)}}
 else if(S.ph==='play'&&t>=DUR){S.ph='end';snd(300,.5);setTimeout(results,1400)}
 for(const q of S.list){if(q.remote){q.x+=(q.tx-q.x)*Math.min(1,dt*12);q.y+=(q.ty-q.y)*Math.min(1,dt*12);continue}
  q.cd=Math.max(0,q.cd-dt);q.parry=Math.max(0,q.parry-dt);q.parryCd=Math.max(0,q.parryCd-dt);q.slow=Math.max(0,q.slow-dt);q.stun=Math.max(0,q.stun-dt);q.inv=Math.max(0,q.inv-dt);
  if(q.dead){q.respT-=dt;if(q.respT<=0&&S.ph==='play')spawn(q);continue}
  if(S.ph!=='play'){q.mv={x:0,y:0}}else if(q.me)q.mv=myMove();else if(q.bot)botStep(q,dt);
  const sp=SPEED*(q.bot&&G.comp&&G.comp.is('duel')?(G.comp.bf.spd||1):1)*(q.slow>0?.5:1)*(q.stun>0?0:1)*(q.swing&&now()-q.swing.t0<.2?.55:1);q.x+=q.mv.x*sp*dt;q.y+=q.mv.y*sp*dt;if(q.mv.x)q.face=q.mv.x>0?1:-1;collide(q);
  if(q.swing&&!q.swing.done&&now()-q.swing.t0>=WP.sword.wind){q.swing.done=true;swingHits(q)}
  if(q.me&&S.ph==='play'){if(S.atkHeld&&q.cd<=0)attack(q,aimOf(q))}}
 // 총알 · 화살
 for(const b of S.shots){const st=Math.hypot(b.vx,b.vy)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.dist+=st;if(b.dist>b.max||b.x<0||b.y<0||b.x>AW||b.y>AH){b.gone=true;continue}
  for(const [px,py,pr] of PILLARS)if(Math.hypot(b.x-px,b.y+16-py)<pr){b.gone=true;S.fx.push({k:'spark',x:b.x,y:b.y,t:0});break}if(b.gone)continue;
  if(b.local)for(const o of S.list){if(o===b.own||o.dead||o.left)continue;if(Math.hypot(o.x-b.x,o.y-16-b.y)<20){b.gone=true;hitBy(b.own,o,WP[b.kind].dmg,b.kind);break}}
  else if(!me.dead&&Math.hypot(me.x-b.x,me.y-16-b.y)<14&&me.parry>0){b.gone=true;S.fx.push({k:'parry',x:me.x,y:me.y-20,t:0})}}
 S.shots=S.shots.filter(b=>!b.gone);for(const f of S.fx)f.t+=dt;S.fx=S.fx.filter(f=>f.t<(f.k==='ko'?.9:.7));S.feed=S.feed.filter(f=>now()-f.t<4);S.shake=Math.max(0,(S.shake||0)-dt);
 // 보내기
 R.sendT=(R.sendT||0)-dt;if(R.on&&!S.spec&&R.sendT<=0){R.sendT=.07;const o={du:{p:[Math.round(me.x),Math.round(me.y)],a:Math.round(me.ang*100),f:me.face,hp:Math.max(0,Math.round(me.hp)),w:me.w,dd:me.dead?1:0,k:me.kills,de:me.deaths,iv:me.inv>0?1:0,pr:me.parry>0?1:0,sl:me.slow>0?1:0,sn:me.stun>0?1:0,ev:S.ev}};if(R.host&&S.st)o.du.st=S.st-Date.now();R.send(o)}
 // 버튼 상태
 const a=$('duAtk');if(a){const W=WP[me.w];a.style.setProperty('--cd',me.cd>0?(me.cd/W.cd*100)+'%':'0%');a.classList.toggle('off',me.cd>0||me.dead)}const pb=$('duPar');if(pb){pb.style.display=me.w==='sword'?'':'none';pb.classList.toggle('off',me.parryCd>0||me.dead);pb.classList.toggle('on',me.parry>0)}}
function peer(p){const s=p.presence||{},a=s.du;if(!a)return;let q=S.list.find(x=>x.id===p.peer);if(!q){if(!R.mem.includes(p.peer))return;q=mkP({id:p.peer,remote:true,name:'모찌',w:'sword'});q.x=q.tx=AW/2;q.y=q.ty=AH/2;S.list.push(q);if(S.spec)G.specFollow(S,S.list)}
 q.name=cleanNick(s.n)||'모찌';q.skin=okSkin(s.sk);q.acc=okAcc(s.ac);q.left=false;if(Array.isArray(a.p)){q.tx=Math.max(0,Math.min(AW,+a.p[0]||0));q.ty=Math.max(0,Math.min(AH,+a.p[1]||0));if(q.fresh!==false){q.x=q.tx;q.y=q.ty;q.fresh=false}}
 q.ang=(+a.a||0)/100;q.face=a.f<0?-1:1;q.hp=Math.max(0,Math.min(HP,a.hp|0));q.w=WP[a.w]?a.w:'sword';const wasDead=q.dead;q.dead=!!a.dd;if(!wasDead&&q.dead)S.fx.push({k:'ko',x:q.x,y:q.y-20,t:0});if(wasDead&&!q.dead){q.x=q.tx;q.y=q.ty}
 q.kills=Math.max(0,a.k|0);q.deaths=Math.max(0,a.de|0);q.inv=a.iv?1:0;q.parry=a.pr?1:0;q.slow=a.sl?1:0;q.stun=a.sn?1:0;
 if(!R.host&&p.peer===R.hostPeer&&a.st!=null&&!S.st)S.st=Date.now()+Math.max(-(DUR+10)*1000,Math.min(8000,+a.st||0));
 if(Array.isArray(a.ev)){const mx=a.ev.reduce((m,e)=>Math.max(m,Array.isArray(e)?e[0]|0:0),0);if(q.evSeen===undefined){q.evSeen=mx;return}
  for(const e of a.ev){if(!Array.isArray(e)||(e[0]|0)<=q.evSeen)continue;q.evSeen=e[0]|0;const k=e[1],me=S.me;if(S.spec&&k!=='w'&&k!=='s')continue;
   if(k==='w')q.swing={t0:now(),ang:(+e[2]||0)/100,done:true};
   else if(k==='s'){const kind=e[2]===1?'gun':'bow',ang=(+e[5]||0)/100,W=WP[kind];S.shots.push({own:q,kind,x:+e[3]||0,y:+e[4]||0,vx:Math.cos(ang)*W.speed,vy:Math.sin(ang)*W.speed,dist:0,max:W.range,local:false});snd(kind==='gun'?180:520,.08)}
   else if(k==='h'&&e[2]===me.id)damage(me,q,Math.max(0,Math.min(40,e[3]|0)),['sword','gun','bow'][e[4]|0]||'sword');
   else if(k==='p'&&e[2]===me.id){me.stun=STUN;S.fx.push({k:'txt',x:me.x,y:me.y-62,s:'튕겨났다!',t:0,c:'#ffe08a'})}
   else if(k==='k'&&e[2]===me.id)me.kills++}}}
// ---------------- 그리기 ----------------
function buildFloor(){const c=document.createElement('canvas');c.width=AW;c.height=AH;const g=c.getContext('2d');const bg=g.createRadialGradient(AW/2,AH/2,60,AW/2,AH/2,AW*.7);bg.addColorStop(0,'#3a2a6e');bg.addColorStop(1,'#160f33');g.fillStyle=bg;g.fillRect(0,0,AW,AH);
 g.strokeStyle='rgba(160,140,255,.08)';g.lineWidth=2;for(let x=0;x<AW;x+=60){g.beginPath();g.moveTo(x,0);g.lineTo(x,AH);g.stroke()}for(let y=0;y<AH;y+=60){g.beginPath();g.moveTo(0,y);g.lineTo(AW,y);g.stroke()}
 const r=seedRng(7);for(let i=0;i<160;i++){g.fillStyle=`rgba(${120+r()*80|0},${180+r()*60|0},255,${.08+r()*.18})`;const x=r()*AW,y=r()*AH,s=2+r()*5;g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s*.6,y);g.lineTo(x,y+s);g.lineTo(x-s*.6,y);g.fill()}
 g.strokeStyle='#8a6aff';g.lineWidth=8;g.strokeRect(4,4,AW-8,AH-8);return c}
function crystal(g,x,y,r,t){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+r*.35,r*1.05,r*.4,0,0,7);g.fill();
 const h=r*2.3;for(const [ox,s,cA,cB] of [[-r*.45,.7,'#5a8aff','#a8d8ff'],[r*.5,.62,'#7a6aff','#c8b8ff'],[0,1,'#4ac0ff','#d8f6ff']]){const w=r*.55*s+6,hh=h*s;const gr=g.createLinearGradient(x+ox-w,0,x+ox+w,0);gr.addColorStop(0,cA);gr.addColorStop(1,cB);g.fillStyle=gr;g.beginPath();g.moveTo(x+ox,y-hh);g.lineTo(x+ox+w,y-hh*.72);g.lineTo(x+ox+w*.9,y+r*.25);g.lineTo(x+ox-w*.9,y+r*.25);g.lineTo(x+ox-w,y-hh*.72);g.closePath();g.fill()}
 g.fillStyle=`rgba(255,255,255,${.35+.25*Math.sin(t*2+x)})`;g.fillRect(x-3,y-h*.8,3,h*.4)}
function drawWeaponOf(g,q,t){const W=q.w,a=q.ang,x=q.x,y=q.y-20;g.save();g.translate(x,y);g.rotate(a);
 if(W==='sword'){const sw=q.swing&&now()-q.swing.t0<.28?Math.sin((now()-q.swing.t0)/.28*Math.PI):0,rot=-1+sw*2;g.rotate(q.swing&&now()-q.swing.t0<.28?rot*.9:-.5);g.fillStyle='#8a5a34';g.fillRect(12,-2.5,9,5);g.fillStyle='#ffd23f';g.fillRect(20,-6,3,12);const gr=g.createLinearGradient(23,0,60,0);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#a8c4e8');g.fillStyle=gr;g.beginPath();g.moveTo(23,-3.5);g.lineTo(54,-2.5);g.lineTo(60,0);g.lineTo(54,2.5);g.lineTo(23,3.5);g.fill()}
 else if(W==='gun'){const k=q.cd>WP.gun.cd-.12?-5:0;g.fillStyle='#3a3a48';g.fillRect(14+k,-5,26,10);g.fillStyle='#5a5a6a';g.fillRect(14+k,-5,26,3);g.fillStyle='#2a2a34';g.fillRect(16+k,4,7,9);g.fillStyle='#ffd23f';g.fillRect(36+k,-2,4,4)}
 else{g.strokeStyle='#a8744a';g.lineWidth=4;g.beginPath();g.arc(14,0,20,-1.25,1.25);g.stroke();g.strokeStyle='#fff';g.lineWidth=1;const pull=q.cd>WP.bow.cd-.15?0:6;g.beginPath();g.moveTo(14+Math.cos(-1.25)*20,Math.sin(-1.25)*20);g.lineTo(14-pull,0);g.lineTo(14+Math.cos(1.25)*20,Math.sin(1.25)*20);g.stroke();if(q.cd<=0){g.fillStyle='#ddd';g.fillRect(14-pull,-1,30,2);g.fillStyle='#7dff8a';g.fillRect(42-pull,-3,4,6)}}
 g.restore()}
function draw(dt){const me=S.me,zoom=Math.max(.72,Math.min(1.35,Math.min(VW,VH)/560)),sh=S.shake>0?(Math.random()-.5)*10*S.shake:0;
 let cxw=me.x,cyw=me.y-20;cxw=Math.max(VW/2/zoom-60,Math.min(AW-VW/2/zoom+60,cxw));cyw=Math.max(VH/2/zoom-60,Math.min(AH-VH/2/zoom+60,cyw));
 cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle='#0c0820';cx.fillRect(0,0,VW,VH);cx.save();cx.translate(VW/2+sh,VH/2+sh);cx.scale(zoom,zoom);cx.translate(-cxw,-cyw);
 if(!floorC)floorC=buildFloor();cx.drawImage(floorC,0,0);const t=now();
 // 그리기 순서 (아래쪽이 앞)
 const ents=[];for(const [px,py,pr] of PILLARS)ents.push({y:py,d:()=>crystal(cx,px,py,pr,t)});
 for(const q of S.list){if(q.left)continue;ents.push({y:q.y,d:()=>{if(q.dead){cx.globalAlpha=.35;cx.fillStyle='#fff';gtxt(cx,'💤',q.x,q.y-20,16,'#fff');cx.globalAlpha=1;return}
  const blink=q.inv>0&&Math.floor(t*12)%2;if(blink)cx.globalAlpha=.45;
  if(q.swing&&t-q.swing.t0<.25){const k=(t-q.swing.t0)/.25;cx.fillStyle=`rgba(220,235,255,${.35*(1-k)})`;cx.beginPath();cx.moveTo(q.x,q.y-16);cx.arc(q.x,q.y-16,WP.sword.range,q.swing.ang-WP.sword.arc/2,q.swing.ang+WP.sword.arc/2);cx.closePath();cx.fill()}
  const keep=ctx;ctx=cx;try{const aimL=Math.cos(q.ang)<0;if(Math.sin(q.ang)<-.3)drawWeaponOf(cx,q,t);drawMochi(q.x,q.y,{ev:q.me?P.ev|0:G.plEv(q.id),body:q.me?P.body:q.body||'#fff4e2',look:q.me?P.look:{hat:'sprout'},skin:q.me?P.skin:q.skin,ph:q.me?(P.look&&P.look.ph):G.plPh(q.id),acc:q.me?P.acc:q.acc,dx:aimL?-1:1,dy:Math.sin(q.ang)*.6,t:t+(q.bot?q.id.length:0),walk:Math.hypot(q.mv.x,q.mv.y)>.1||(q.remote&&Math.hypot(q.tx-q.x,q.ty-q.y)>2),flash:false,scale:1.15});if(Math.sin(q.ang)>=-.3)drawWeaponOf(cx,q,t)}finally{ctx=keep}
  if(q.parry>0){cx.strokeStyle='rgba(122,215,255,.9)';cx.lineWidth=3;cx.beginPath();cx.arc(q.x,q.y-16,30,0,7);cx.stroke();cx.fillStyle='rgba(122,215,255,.18)';cx.fill()}
  if(q.slow>0){for(let i=0;i<4;i++){const a=t*4+i*1.57;cx.fillStyle='#bfe8ff';cx.fillRect(q.x+Math.cos(a)*20-1.5,q.y-14+Math.sin(a)*8,3,3)}}
  if(q.stun>0)for(let i=0;i<3;i++){const a=t*6+i*2.1;gtxt(cx,'★',q.x+Math.cos(a)*14,q.y-46+Math.sin(a)*4,10,'#ffe08a')}
  cx.globalAlpha=1;const bw=40;cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(q.x-bw/2,q.y-58,bw,6);cx.fillStyle=q.me?'#7dff8a':q.hp>50?'#ffd23f':'#ff6b6b';cx.fillRect(q.x-bw/2,q.y-58,bw*Math.max(0,q.hp)/HP,6);
  gtxt(cx,q.name,q.x,q.y+12,10,q.me?'#ffe08a':'#fff')}})}
 ents.sort((a,b)=>a.y-b.y);for(const e of ents)e.d();
 for(const b of S.shots){const a=Math.atan2(b.vy,b.vx);cx.save();cx.translate(b.x,b.y);cx.rotate(a);if(b.kind==='gun'){cx.fillStyle='rgba(255,210,63,.35)';cx.fillRect(-18,-2,18,4);cx.fillStyle='#ffe066';cx.fillRect(-4,-2.5,9,5)}else{cx.fillStyle='#d9c08a';cx.fillRect(-20,-1,24,2);cx.fillStyle='#e8e8f0';cx.beginPath();cx.moveTo(8,0);cx.lineTo(2,-4);cx.lineTo(2,4);cx.fill();cx.fillStyle='#7dff8a';cx.fillRect(-22,-3,5,6)}cx.restore()}
 for(const f of S.fx){const k=f.t/.7;if(f.k==='spark'){for(let i=0;i<6;i++){const a=i*1.05;cx.fillStyle=`rgba(255,230,140,${1-k})`;cx.fillRect(f.x+Math.cos(a)*k*26,f.y+Math.sin(a)*k*26,3,3)}}
  else if(f.k==='parry'){cx.strokeStyle=`rgba(122,215,255,${1-k})`;cx.lineWidth=4;cx.beginPath();cx.arc(f.x,f.y,20+k*30,0,7);cx.stroke()}
  else if(f.k==='flash'){cx.fillStyle=`rgba(255,240,160,${1-k*3})`;cx.beginPath();cx.arc(f.x,f.y,10,0,7);cx.fill()}
  else if(f.k==='dmg'){cx.globalAlpha=Math.max(0,1-k);gtxt(cx,f.s,f.x,f.y-k*26,15,'#ff8a8a');cx.globalAlpha=1}
  else if(f.k==='txt'){cx.globalAlpha=Math.max(0,1-k);gtxt(cx,f.s,f.x,f.y-k*20,14,f.c||'#fff');cx.globalAlpha=1}
  else if(f.k==='ko'){const kk=f.t/.9;cx.globalAlpha=Math.max(0,1-kk);gtxt(cx,'KO!',f.x,f.y-kk*40,26,'#ff6b6b');cx.globalAlpha=1}}
 cx.restore();
 // 조이스틱
 if(joy&&joy.on){cx.fillStyle='rgba(255,255,255,.12)';cx.beginPath();cx.arc(joy.sx,joy.sy,52,0,7);cx.fill();const dx=joy.x-joy.sx,dy=joy.y-joy.sy,d=Math.hypot(dx,dy),m=Math.min(d,52)/(d||1);cx.fillStyle='rgba(255,255,255,.4)';cx.beginPath();cx.arc(joy.sx+dx*m,joy.sy+dy*m,22,0,7);cx.fill()}
 // 화면 정보
 const sat=window.__sat||0,tl=S.ph==='play'?Math.max(0,Math.ceil(DUR-gt())):DUR;gtxt(cx,`${Math.floor(tl/60)}:${String(tl%60).padStart(2,'0')}`,VW/2,sat+22,20,tl<=15&&S.ph==='play'?'#ff9a9a':'#ffe08a');
 rrect(cx,12,sat+10,190,42,10);cx.fillStyle='rgba(0,0,0,.45)';cx.fill();gtxt(cx,`${WP[me.w].n} · 쓰러뜨림 ${me.kills} · 쓰러짐 ${me.deaths}`,22,sat+22,12,'#fff','left');cx.fillStyle='rgba(255,255,255,.15)';cx.fillRect(22,sat+34,170,9);cx.fillStyle=me.hp>50?'#7dff8a':'#ff8a8a';cx.fillRect(22,sat+34,170*Math.max(0,me.hp)/HP,9);
 const board=[...S.list].filter(q=>!q.left).sort((a,b)=>b.kills-a.kills||a.deaths-b.deaths);board.slice(0,6).forEach((q,i)=>{const y=sat+62+i*20;gtxt(cx,`${i+1}. ${q.name} ${q.kills}`,14,y,11,q.me?'#ffe08a':'#d9e6ff','left')});
 S.feed.forEach((f,i)=>gtxt(cx,f.s,VW/2,sat+50+i*18,12,'#ffb3c4'));
 if(me.dead&&S.ph==='play')gtxt(cx,`쓰러졌어요… ${Math.ceil(me.respT)}초 뒤 다시 나와요`,VW/2,VH/2,18,'#ffb3c4');
 if(S.ph==='wait'){const left=S.st?Math.max(0,-gt()):null;if(left!=null&&left>0)G.VS.tick(S,left,Math.ceil(left),S.list);cx.fillStyle='rgba(8,6,24,.6)';cx.fillRect(0,0,VW,VH);gtxt(cx,left==null?'방장 기다리는 중…':left>0?String(Math.ceil(left)):'싸워라!',VW/2,VH/2-14,left==null?20:60,'#ffe08a');gtxt(cx,`내 무기: ${WP[me.w].n} · ${WP[me.w].desc}`,VW/2,VH/2+40,13,'#fff')}
 if(S.ph==='end')gtxt(cx,'경기 끝!',VW/2,VH/2,46,'#ffe08a')}
function loop(){if(!running)return;const n=performance.now(),dt=Math.min(.05,(n-last)/1000);last=n;try{step(dt);draw(dt)}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function results(){if(resShown||!running)return;resShown=true;const list=[...S.list].filter(q=>!q.left||q.me).sort((a,b)=>b.kills-a.kills||a.deaths-b.deaths),mi=list.indexOf(S.me);if(S.spec){resultsPanel('dures','모찌 결투 결과 (관전)',list.map(q=>({name:q.name+' ('+WP[q.w].n+')',v:`쓰러뜨림 ${q.kills} · 쓰러짐 ${q.deaths}`})),-1,null,()=>stop());return}if((G.comp&&G.comp.is('duel'))){G.comp.report('duel',{place:mi+1,n:list.length,v:S.me.kills});return}if(G.rec)G.rec('duel',S.me.kills);
 resultsPanel('dures','모찌 결투 결과',list.map(q=>({name:q.name+' ('+WP[q.w].n+')',me:q.me,v:`쓰러뜨림 ${q.kills} · 쓰러짐 ${q.deaths}`})),mi,R.on?null:()=>{stop(true);start(null)},()=>stop(),'duel')}
function start(mp){cv=$('duCv');cx=cv.getContext('2d');resShown=false;const cmp=!mp&&(G.comp&&G.comp.is('duel')),W0=cmp?['sword','gun','bow'][Math.floor(Math.random()*3)]:myW;const spec=!!(mp&&mp.spec),me=spec?mkP({id:'spec',name:'',remote:true,w:'sword',spec:true}):mkP({id:mp?mp.me:'me',name:G.settings.nick||'모찌',me:true,w:W0});
 S={spec,list:spec?[]:[me],me,shots:[],fx:[],feed:[],ev:[],evSeq:0,ph:'wait',st:0,atkHeld:false,shake:0};const idx=mp?Math.max(0,mp.mem.indexOf(mp.me)):0;spawn(me,idx);
 if(!mp){const ws=['sword','gun','bow'];for(let i=0;i<3;i++){const b=mkP({id:'b'+i,name:BOTNAMES[i],bot:true,w:ws[(i+ws.indexOf(W0)+1)%3],body:['#ffb3c4','#a9d4ff','#b8f0a6'][i]});spawn(b,i+1);S.list.push(b)}S.st=Date.now()+3000}
 G.playing=mp&&!spec&&mp.name?{g:'duel',r:String(mp.name).slice(0,40),m:mp.mem.slice(0,8),h:mp.hostPeer}:null;R=mpRoom(mp,peer,id=>{const q=S.list.find(x=>x.id===id);if(q){q.left=true;q.dead=true;if(S.spec&&S.me===q)G.specFollow(S,S.list)}});if(mp&&mp.host)S.st=Date.now()+4000;
 $('app').classList.add('ing2');$('duel').style.display='block';({VW,VH,d:dpr}=fitCanvas(cv));G.scene='duel';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){G.playing=null;const wasSpec=S&&S.spec;if(wasSpec)G.specUI.off();R&&R.leave();running=false;cancelAnimationFrame(raf);for(const k in keys)keys[k]=false;joy=null;if(restart)return;$('duel').style.display='none';$('app').classList.remove('ing2');if(wasSpec){G.scene='plaza';G.fade=1;toast('광장으로 돌아왔어요')}else backToCave(0)}
G.specStart=G.specStart||{};G.specStart.duel=(gp,room,me)=>{start({spec:true,host:false,room,hostPeer:gp.h,me,mem:gp.m});G.specUI.on({name:()=>S&&S.me&&!S.me.spec?S.me.name+' · '+WP[S.me.w].n:'',next:()=>G.specNext(S,S.list),out:()=>stop()})};
// ---- 무기 고르기 (대기실) ----
function wIcon(w){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');drawWeaponOf(g,{w,ang:-.6,x:14,y:56,cd:0,swing:null},0);return c.toDataURL()}
const LB=makeLobby({key:'dq',title:'모찌 결투',desc:`<p class="txt">무기를 하나 고르고 싸워요! <b>2분</b> 동안 가장 많이 쓰러뜨린 모찌가 우승. 쓰러지면 3초 뒤 다시 나와요.<br>조작: 왼쪽을 눌러 끌면 이동 (PC: WASD) · <b>공격</b> 버튼 (PC: J·스페이스·클릭) · 칼은 <b>막기</b> 버튼 (PC: K·Shift)<br>공격은 가장 가까운 상대를 자동으로 노려요.</p>`,
 extra:()=>`<div class="sec">무기 고르기</div><div class="duw">${Object.entries(WP).map(([k,w])=>`<button class="duwb${myW===k?' on':''}" data-dw="${k}"><img src="${wIcon(k)}" alt=""><b>${w.n}</b><small>${w.desc}</small></button>`).join('')}</div>`,
 bind:p=>p.querySelectorAll('[data-dw]').forEach(b=>b.onclick=()=>{myW=b.dataset.dw;try{localStorage.setItem('mochi_duel_w',myW)}catch(e){}p.querySelectorAll('[data-dw]').forEach(x=>x.classList.toggle('on',x===b))}),start});
// ---- 입력 연결 ----
addEventListener('resize',()=>{if(running)setTimeout(()=>{({VW,VH,d:dpr}=fitCanvas(cv))},60)});
addEventListener('keydown',e=>{if(!running)return;if(document.activeElement&&/input|textarea/i.test(document.activeElement.tagName))return;const k=e.key.toLowerCase();keys[k]=true;if((k==='j'||k===' ')&&!e.repeat){e.preventDefault();S.atkHeld=true;attack(S.me,aimOf(S.me))}if((k==='k'||k==='shift')&&!e.repeat)doParry(S.me)});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys[k]=false;if(k==='j'||k===' ')S&&(S.atkHeld=false)});
const cvEl=$('duCv');cvEl.addEventListener('pointerdown',e=>{if(!running)return;e.preventDefault();const p=ptIn(cvEl,e);
 if(e.pointerType==='mouse'){const zoom=Math.max(.72,Math.min(1.35,Math.min(VW,VH)/560)),me=S.me;let cxw=Math.max(VW/2/zoom-60,Math.min(AW-VW/2/zoom+60,me.x)),cyw=Math.max(VH/2/zoom-60,Math.min(AH-VH/2/zoom+60,me.y-20));mouseAim={x:(p.x-VW/2)/zoom+cxw,y:(p.y-VH/2)/zoom+cyw};mouseT=now();if(e.button===2)doParry(me);else attack(me,aimOf(me));return}
 if(p.x<VW*.55){joy={on:true,id:e.pointerId,sx:p.x,sy:p.y,x:p.x,y:p.y};try{cvEl.setPointerCapture(e.pointerId)}catch(x){}}});
cvEl.addEventListener('pointermove',e=>{if(!running)return;const p=ptIn(cvEl,e);if(joy&&joy.on&&e.pointerId===joy.id){joy.x=p.x;joy.y=p.y}if(e.pointerType==='mouse'){const zoom=Math.max(.72,Math.min(1.35,Math.min(VW,VH)/560)),me=S.me;let cxw=Math.max(VW/2/zoom-60,Math.min(AW-VW/2/zoom+60,me.x)),cyw=Math.max(VH/2/zoom-60,Math.min(AH-VH/2/zoom+60,me.y-20));mouseAim={x:(p.x-VW/2)/zoom+cxw,y:(p.y-VH/2)/zoom+cyw};mouseT=now()}});
const endJoy=e=>{if(joy&&e.pointerId===joy.id)joy=null};cvEl.addEventListener('pointerup',endJoy);cvEl.addEventListener('pointercancel',endJoy);cvEl.addEventListener('contextmenu',e=>e.preventDefault());
$('duAtk').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!running)return;S.atkHeld=true;attack(S.me,aimOf(S.me))});
for(const ev of ['pointerup','pointercancel','pointerleave'])$('duAtk').addEventListener(ev,()=>{if(S)S.atkHeld=false});
$('duPar').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(running)doParry(S.me)});
$('duExit').onclick=()=>showDialog('모찌 결투 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
return{start,stop,open:LB.open,get state(){return S},get running(){return running},WP}})();
G.Duel=Duel;
