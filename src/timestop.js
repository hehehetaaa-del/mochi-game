
// =====================================================================
//  청록 포탈 · 타임 스톱 — 목표 시간에 딱 맞춰 스톱워치를 멈춰요!
//  1~6명 개인전 · 혼자면 컴퓨터 3명과 · 숫자는 1초 뒤에 사라져요
// =====================================================================
const TimeStop=(()=>{
const ROUNDS=5,SHOWT=1.0,PLAYLIM=15,INTRO=2.4,REVEAL=4.2,PTS=[10,7,5,3,2,1],PERFECT=.005;
const COLS=['#fff4e2','#ffb3c4','#a9d4ff','#b8f0a6','#fff1cc','#efe3ff'];
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let cv,cx,VW=0,VH=0,dpr=1,running=false,raf=0,last=0,S=null,resShown=false;
const MP={on:false,host:false,room:null,me:'me',hostPeer:'',unsub:null,sendT:0,peers:new Map(),mem:[]};
const now=()=>performance.now()/1000;
let ac=null;const beep=f=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.13)}catch(e){}};

// ---------------- 상태 ----------------
function mk(o){return{name:'모찌',body:COLS[0],skin:null,r:[],live:0,pts:0,left:false,...o}}
function targets(sd){const r=rng(sd),out=[];for(let i=0;i<ROUNDS;i++)out.push((150+Math.floor(r()*700))/100);return out}
const T=()=>S.tg[S.ri];
// 한 라운드: intro → play → reveal
function beginRound(i){S.ri=i;S.ph='intro';S.phT=now();S.my={st:'idle',t0:0,val:null};S.me.live=0;
 for(const q of S.list)if(q.bot){const r=Math.random,sig=q.sig;q.plan={go:.5+r()*1.6,stop:T()+(r()+r()+r()-1.5)*sig*1.2,st:'idle'}}
 setBtn()}
function startPlay(){S.ph='play';S.phT=now();setBtn();beep(700)}
function myPress(){if(!S||!running||S.spec)return;if(S.ph!=='play')return;const m=S.my;
 if(m.st==='idle'){m.st='run';m.t0=now();S.me.live=1;beep(880);setBtn()}
 else if(m.st==='run'){const v=Math.round((now()-m.t0)*100)/100;submit(v);beep(520);G.vib(Math.abs(v-T())<.05?[40,30,40]:30)}}
function submit(v){const m=S.my;m.st='done';m.val=v;S.me.r[S.ri]=v==null?-1:Math.round(v*100);S.me.live=2;setBtn();
 if(v!=null){const e=Math.abs(v-T());S.fx.push({k:'pop',s:e<PERFECT?'퍼펙트!!':e<.05?'아주 가까워요!':e<.2?'좋아요!':'아쉬워요',t:0,c:e<PERFECT?'#ffe08a':e<.05?'#7dff8a':'#ffffff'})}
 else S.fx.push({k:'pop',s:'시간 초과',t:0,c:'#ff8a8a'})}
const resOf=(q,i)=>{const v=q.r[i];return v==null?undefined:v<0?null:v/100};
function allIn(i){return S.list.length>0&&S.list.every(q=>q.left||resOf(q,i)!==undefined)}
function scoreRound(i){const tg=S.tg[i],rows=S.list.map(q=>{const v=resOf(q,i);return{q,v:v===undefined?null:v,e:v==null||v===undefined?99:Math.abs(v-tg)}}).sort((a,b)=>a.e-b.e);
 let place=0;rows.forEach((r,k)=>{if(k===0||r.e>rows[k-1].e+1e-9)place=k;r.place=place;r.add=r.e>=99?0:(PTS[place]||1)+(r.e<PERFECT?5:0);r.q.pts+=r.add;r.q.errSum=(r.q.errSum||0)+Math.min(r.e,10)});S.rows=rows}
function step(dt){const g=S;if(!g)return;const t=now();
 if(g.ph==='wait'){if(g.st&&Date.now()>=g.st){beginRound(0)}}
 else if(g.ph==='intro'){if(t-g.phT>=(g.spec&&allIn(g.ri)?.6:INTRO))startPlay()}
 else if(g.ph==='play'){const el=t-g.phT;
  if(!g.spec&&g.my.st!=='done'&&el>=PLAYLIM)submit(null);
  for(const q of g.list)if(q.bot&&q.r[g.ri]===undefined){const p=q.plan;if(p.st==='idle'&&el>=p.go){p.st='run';p.t0=t;q.live=1}else if(p.st==='run'&&t-p.t0>=Math.max(.3,p.stop)){q.r[g.ri]=Math.round(Math.max(.3,p.stop)*100);q.live=2}}
  if(allIn(g.ri)||el>=PLAYLIM+4){for(const q of g.list)if(resOf(q,g.ri)===undefined)q.r[g.ri]=-1;scoreRound(g.ri);g.ph='reveal';g.phT=t;setBtn();beep(600)}}
 else if(g.ph==='reveal'){if(t-g.phT>=(g.spec&&g.ri+1<ROUNDS&&allIn(g.ri+1)?1.6:REVEAL)){if(g.ri+1<ROUNDS)beginRound(g.ri+1);else{g.ph='end';setBtn();setTimeout(results,600)}}}
 for(const f of g.fx)f.t+=dt;g.fx=g.fx.filter(f=>f.t<1.4);mpTick(dt)}

// ---------------- 그리기 ----------------
function resize(){VW=G.rot?innerHeight:innerWidth;VH=G.rot?innerWidth:innerHeight;dpr=G.dpr(2);cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr);cv.style.width=VW+'px';cv.style.height=VH+'px'}
function txt(s,x,y,sz,col,al,bold){cx.font=`${bold===false?400:700} ${sz}px Galmuri11,system-ui,sans-serif`;cx.textAlign=al||'center';cx.textBaseline='middle';cx.lineJoin='round';cx.lineWidth=Math.max(2,sz/6);cx.strokeStyle='rgba(8,30,40,.85)';cx.strokeText(s,x,y);cx.fillStyle=col||'#fff';cx.fillText(s,x,y)}
function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
const fmt=v=>v==null?'--.--':v.toFixed(2);
function elapsedMine(){const m=S.my;if(!m)return 0;if(m.st==='run')return now()-m.t0;if(m.st==='done'&&m.val!=null)return m.val;return 0}
function draw(){const g=S,t=now();cx.setTransform(dpr,0,0,dpr,0,0);
 const bg=cx.createRadialGradient(VW/2,VH*.45,10,VW/2,VH*.45,Math.max(VW,VH)*.75);bg.addColorStop(0,'#1f8f8c');bg.addColorStop(.55,'#126062');bg.addColorStop(1,'#0a2c3a');cx.fillStyle=bg;cx.fillRect(0,0,VW,VH);
 // 배경 톱니
 cx.save();cx.globalAlpha=.08;cx.strokeStyle='#bffaf2';cx.lineWidth=6;for(const [gx,gy,gr,sp] of [[VW*.12,VH*.8,70,.2],[VW*.9,VH*.25,90,-.15],[VW*.82,VH*.9,50,.3]]){cx.save();cx.translate(gx,gy);cx.rotate(t*sp);cx.beginPath();cx.arc(0,0,gr,0,7);cx.stroke();for(let i=0;i<10;i++){cx.rotate(Math.PI/5);cx.fillStyle='#bffaf2';cx.fillRect(-7,-gr-12,14,14)}cx.restore()}cx.restore();
 const sat=window.__sat||0,port=VH>VW;
 // 위: 라운드 · 목표
 const top=12+sat;txt(g.ri>=0?`라운드 ${Math.min(ROUNDS,g.ri+1)} / ${ROUNDS}`:'타임 스톱',14,top+14,14,'#bff7ee','left');
 // 참가자 카드
 const n=g.list.length,cw=port?Math.min(150,(VW-16)/Math.min(n,3)):Math.min(130,(VW-150)/n),chh=port?78:74,rows=port&&n>3?2:1,perRow=Math.ceil(n/rows),cy0=top+(port?92:34);
 const keep=ctx;ctx=cx;try{g.list.forEach((q,i)=>{const row=Math.floor(i/perRow),col=i%perRow,rowN=Math.min(perRow,n-row*perRow),x=VW/2+(col-(rowN-1)/2)*cw,y=cy0+row*(chh+6);
  rr(x-cw/2+4,y,cw-8,chh,12);cx.fillStyle=q.me?'rgba(255,224,138,.22)':'rgba(255,255,255,.12)';cx.fill();if(q.me){cx.strokeStyle='rgba(255,224,138,.8)';cx.lineWidth=2;cx.stroke()}
  drawMochi(x-cw/2+30,y+chh-14,{skin:q.skin,acc:q.me?P.acc:q.acc||null,body:q.body,look:q.skin?{}:{hat:'sprout'},dx:0,dy:.3,t:t+i,walk:q.live===1,scale:.95});
  const lx=x-cw/2+52;cx.save();cx.beginPath();cx.rect(lx-2,y,cw-58,chh);cx.clip();txt(q.name+(q.me?' (나)':''),lx,y+16,11,q.me?'#ffe08a':'#fff','left');
  const st=q.left?'나감':g.ph==='reveal'||g.ph==='end'?`${fmt(resOf(q,g.ri)??null)}초`:q.live===1?'측정 중…':q.live===2?'완료 ✓':'준비';
  txt(st,lx,y+36,11,q.live===2&&g.ph==='play'?'#7dff8a':'#d9fff8','left',false);txt(`${q.pts}점`,lx,y+56,13,'#ffe08a','left');cx.restore()})}finally{ctx=keep}
 // 스톱워치
 const area0=cy0+rows*(chh+6)+8,wide=!port&&VW>VH*1.25,areaH=VH-area0-(port?160:12),R=wide?Math.max(40,Math.min(areaH*.4,VW*.17,150)):Math.max(40,Math.min((areaH-150)*.5,VW*.3,150)),dx0=wide?VW*.34:VW/2,dy0=wide?area0+areaH/2+6:area0+48+R+12,
  px0=wide?VW*.64:VW/2,tY=wide?dy0-R*.55:area0+13,dY=wide?dy0+8:dy0+R+44;
 if(g.ri>=0&&g.ph!=='wait'){const tg=T();
  // 목표
  rr(px0-110,tY-17,220,34,17);cx.fillStyle='rgba(8,30,40,.55)';cx.fill();txt(`목표  ${tg.toFixed(2)}초`,px0,tY,18,'#ffe08a');
  const el=elapsedMine(),m=g.my,hide=m.st==='run'&&el>SHOWT,showHand=!hide;
  // 시계 몸
  cx.save();cx.translate(dx0,dy0);
  cx.fillStyle='#2b3b4a';rr(-10,-R-22,20,16,4);cx.fill();cx.fillStyle='#ff5a6a';rr(-14,-R-28,28,9,4);cx.fill();
  const rg=cx.createLinearGradient(-R,-R,R,R);rg.addColorStop(0,'#f4fbff');rg.addColorStop(.5,'#9fb7c8');rg.addColorStop(1,'#5a7184');cx.fillStyle=rg;cx.beginPath();cx.arc(0,0,R+10,0,7);cx.fill();
  const fg=cx.createRadialGradient(-R*.3,-R*.35,4,0,0,R);fg.addColorStop(0,'#ffffff');fg.addColorStop(1,'#d8eef0');cx.fillStyle=fg;cx.beginPath();cx.arc(0,0,R,0,7);cx.fill();
  for(let i=0;i<50;i++){const a=i/50*Math.PI*2-Math.PI/2,L=i%5===0?R*.14:R*.06;cx.strokeStyle=i%5===0?'#2b3b4a':'#8aa0ae';cx.lineWidth=i%5===0?2.4:1.2;cx.beginPath();cx.moveTo(Math.cos(a)*(R-4),Math.sin(a)*(R-4));cx.lineTo(Math.cos(a)*(R-4-L),Math.sin(a)*(R-4-L));cx.stroke()}
  // 목표 표시 (빨간 점)
  {const a=(tg%5)/5*Math.PI*2-Math.PI/2;cx.fillStyle='#ff5a6a';cx.beginPath();cx.arc(Math.cos(a)*(R-14),Math.sin(a)*(R-14),4,0,7);cx.fill()}
  if(hide){cx.save();cx.rotate(t*3);for(let i=0;i<3;i++){cx.rotate(Math.PI*2/3);cx.strokeStyle=`rgba(31,143,140,${.25+i*.15})`;cx.lineWidth=R*.08;cx.beginPath();cx.arc(0,0,R*.55,0,1.4);cx.stroke()}cx.restore();cx.font=`700 ${R*.6|0}px Galmuri11,system-ui,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#1f8f8c';cx.fillText('?',0,2)}
  if(showHand){const a=(el%5)/5*Math.PI*2-Math.PI/2;cx.strokeStyle='#e0364a';cx.lineWidth=3;cx.lineCap='round';cx.beginPath();cx.moveTo(-Math.cos(a)*R*.15,-Math.sin(a)*R*.15);cx.lineTo(Math.cos(a)*R*.82,Math.sin(a)*R*.82);cx.stroke();cx.lineCap='butt'}
  cx.fillStyle='#2b3b4a';cx.beginPath();cx.arc(0,0,5,0,7);cx.fill();
  cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.ellipse(-R*.35,-R*.5,R*.28,R*.12,-.6,0,7);cx.fill();cx.restore();
  // 숫자
  const dy=dY;rr(px0-92,dy-22,184,44,12);cx.fillStyle='#0b1c24';cx.fill();cx.strokeStyle='#3ee0d0';cx.lineWidth=2;cx.stroke();
  const ds=hide?'?.??':el.toFixed(2);txt(ds,px0,dy+1,30,m.st==='done'?'#ffe08a':hide?'#3ee0d0':'#7dfff0');
  if(m.st==='done'&&m.val!=null){const e=m.val-tg;txt(`${e>=0?'+':''}${e.toFixed(2)}초`,px0,dy+38,15,Math.abs(e)<.05?'#7dff8a':'#ffffff')}
  // 안내
  const hint=g.spec?'관전 중이에요':g.ph==='intro'?'':m.st==='idle'?'시작 버튼을 눌러 스톱워치를 켜요':m.st==='run'?(hide?'마음속으로 세어 보세요… 멈춰!':'숫자는 1초 뒤에 사라져요'):g.ph==='play'?'다른 모찌들을 기다리는 중…':'';
  if(hint&&g.ph==='play')txt(hint,px0,dy+64,13,'#d9fff8',undefined,false);
  if(g.ph==='play'&&m.st!=='done'){const left=Math.max(0,PLAYLIM-(t-g.phT));if(left<6)txt(`${Math.ceil(left)}초 남음`,px0,dy+(wide?88:60),13,'#ff9a9a')}}
 // 라운드 소개
 if(g.ph==='intro'){const k=Math.min(1,(t-g.phT)/.35);cx.fillStyle=`rgba(5,20,28,${.55*k})`;cx.fillRect(0,0,VW,VH);cx.save();cx.translate(VW/2,VH/2);cx.scale(.6+.4*k,.6+.4*k);
  txt(`라운드 ${g.ri+1}`,0,-46,26,'#bff7ee');txt(`${T().toFixed(2)}초`,0,6,58,'#ffe08a');txt('에 맞춰서 멈춰요!',0,52,17,'#ffffff');cx.restore()}
 // 결과 보기
 if(g.ph==='reveal'&&g.rows){const k=Math.min(1,(t-g.phT)/.3),w=Math.min(380,VW-30),h=48+g.rows.length*34,x=VW/2-w/2,y=Math.max(area0,VH/2-h/2);cx.fillStyle=`rgba(5,20,28,${.6*k})`;cx.fillRect(0,0,VW,VH);
  cx.globalAlpha=k;rr(x,y,w,h,16);cx.fillStyle='#103e48';cx.fill();cx.strokeStyle='#3ee0d0';cx.lineWidth=2;cx.stroke();txt(`라운드 ${g.ri+1} 결과 · 목표 ${T().toFixed(2)}초`,VW/2,y+24,15,'#ffe08a');
  g.rows.forEach((r,i)=>{const yy=y+56+i*34;if(r.q.me){rr(x+8,yy-15,w-16,30,8);cx.fillStyle='rgba(255,224,138,.18)';cx.fill()}txt(`${r.place+1}`,x+24,yy,15,'#ffe08a');txt(r.q.name,x+44,yy,13,r.q.me?'#ffe08a':'#fff','left');
   txt(r.v==null?'실패':`${r.v.toFixed(2)}초`,x+w*.62,yy,13,'#d9fff8');txt(r.v==null?'':(r.e<PERFECT?'딱!':`±${r.e.toFixed(2)}`),x+w*.8,yy,12,r.e<PERFECT?'#ffe08a':'#bfe');txt(`+${r.add}`,x+w-18,yy,14,'#7dff8a','right')});cx.globalAlpha=1}
 if(g.ph==='wait'){const left=g.st?Math.max(0,(g.st-Date.now())/1000):null;txt(left==null?'방장 기다리는 중…':left>0?String(Math.ceil(left)):'시작!',VW/2,VH*.55,left==null?18:60,'#ffe08a');if(left!=null)txt('목표 시간에 딱 맞춰 멈추는 모찌가 이겨요',VW/2,VH*.55+48,14,'#fff',undefined,false)}
 if(g.ph==='end')txt('경기 끝!',VW/2,VH*.5,40,'#ffe08a');
 for(const f of g.fx)if(f.k==='pop'){const a=Math.max(0,1-f.t/1.4);cx.globalAlpha=a;txt(f.s,dx0,dy0-R*.2-f.t*30,24,f.c);cx.globalAlpha=1}}
function setBtn(){const b=$('tsBtn');if(!b||!S)return;b.style.display=S.spec?'none':'';const m=S.my,ph=S.ph;let s='시작',cls='';
 if(ph!=='play'||!m){s=ph==='reveal'?'결과':ph==='intro'?'준비':'…';cls='off'}else if(m.st==='idle'){s='시작';cls='go'}else if(m.st==='run'){s='멈춰!';cls='stop'}else{s='완료';cls='off'}
 b.className=cls;b.firstElementChild.textContent=s}

// ---------------- 결과 ----------------
function rank(){return[...S.list].sort((a,b)=>b.pts-a.pts||(a.errSum||0)-(b.errSum||0))}
function results(){if(resShown||!running)return;resShown=true;const r=rank(),me=S.me,i=r.indexOf(me);
 if(S.spec){openPanel('tsres','타임 스톱 결과 (관전)',`<div class="rcres">${r.map((q,k)=>`<div class="q"><b>${k+1}등</b> ${esc(q.name)}<span style="float:right">${q.pts}점</span></div>`).join('')}</div><div class="btns"><button class="pb main" id="tsBack">광장으로</button></div>`,p=>{p.querySelector('#tsBack').onclick=()=>{closePanel();stop()}});return}if(G.earn)G.earn('timestop',i+1,r.length);
 const mine=me.r.map(v=>v==null||v<0?null:v/100),errs=mine.map((v,k)=>v==null?null:Math.abs(v-S.tg[k]));if(errs.every(e=>e!=null)&&G.rec)G.rec('timestop',errs.reduce((a,b)=>a+b,0)/errs.length);
 const best=errs.filter(e=>e!=null).sort((a,b)=>a-b)[0];
 const rows=r.map((q,k)=>`<div class="q"><b>${k+1}등</b> ${esc(q.name)}${q.me?' (나)':''}<span style="float:right">${q.pts}점</span></div>`).join('');
 openPanel('tsres','타임 스톱 결과',`<p class="txt" style="font-size:24px;text-align:center;color:#ffe08a;margin:4px 0">${i===0?'우승! 시간의 지배자':`${i+1}등`}</p>${best!=null?`<p class="txt" style="text-align:center">내 가장 가까운 기록: ±${best.toFixed(2)}초</p>`:''}<div class="rcres">${rows}</div>
 <div class="btns">${MP.on?'':'<button class="pb main" id="tsAgain">다시 하기</button>'}<button class="pb${MP.on?' main':''}" id="tsBack">광장으로</button></div>`,
 p=>{const a=p.querySelector('#tsAgain');if(a)a.onclick=()=>{closePanel();stop(true);start(null)};p.querySelector('#tsBack').onclick=()=>{closePanel();stop()}})}

// ---------------- 온라인 ----------------
function mpSetup(mp){Object.assign(MP,{on:false,host:false,room:null,me:'me',hostPeer:'',unsub:null,sendT:0,peers:new Map(),mem:[]});if(!mp)return;
 Object.assign(MP,{on:true,host:mp.host,room:mp.room,me:mp.me,hostPeer:mp.hostPeer,mem:mp.mem});
 // 같이 하는 사람을 미리 자리에 넣어 둬요
 mp.mem.forEach((id,i)=>{if(id===mp.me)return;const q=mk({id,name:'모찌',body:COLS[i%COLS.length],remote:true});MP.peers.set(id,q);S.list.push(q)});
 MP.unsub=MP.room.onPeers(ch=>{for(const p of ch.left){const q=MP.peers.get(p.peer);if(q)q.left=true;
   if(!MP.host&&p.peer===MP.hostPeer&&!S.st)showDialog('타임 스톱이 끝났어요','방장이 나가서 시작하지 못했어요.',[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}])}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;peer(p)}},()=>{})}
function peer(p){const s=p.presence||{},a=s.ts;if(!a)return;const q=MP.peers.get(p.peer);if(!q)return;
 q.name=clean(s.n)||'모찌';q.skin=typeof s.sk==='string'&&/^sk_[a-z]+$/.test(s.sk)?s.sk:null;q.left=false;
 if(Array.isArray(a.r))a.r.forEach((v,i)=>{if(i<ROUNDS&&q.r[i]===undefined&&v!=null&&isFinite(+v))q.r[i]=Math.max(-1,Math.min(99999,+v|0))});
 q.live=Math.max(0,Math.min(2,a.l|0));
 if(!MP.host&&p.peer===MP.hostPeer&&a.d!=null&&!S.st){S.st=Date.now()+Math.max(0,Math.min(8000,+a.d||0))}
 if(S.spec&&!S.st&&p.peer===MP.hostPeer)S.st=Date.now()+300;}
function mpTick(dt){if(!MP.on||S.spec)return;MP.sendT-=dt;if(MP.sendT>0)return;MP.sendT=.15;const me=S.me;
 const ts={r:Array.from({length:ROUNDS},(_,i)=>me.r[i]===undefined?null:me.r[i]),l:S.ph==='play'?me.live:0};if(MP.host&&S.st)ts.d=Math.max(0,S.st-Date.now());
 MP.room.presence({n:G.settings.nick||'모찌',sk:P.skin||'',ts}).catch(()=>{})}

// ---------------- 대기실 ----------------
const LB={mode:null,timer:0,code:''};
const lobbyOn=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
const lobbyMe=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
const lobbyPeers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
const lobbySet=v=>{if(NET.room)NET.room.presence({tq:v}).catch(()=>{})};
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
function openLobby(){lobbyStop();const on=lobbyOn();
 openPanel('tsparty','타임 스톱',`<p class="txt">화면에 <b>목표 시간</b>(예: 3.47초)이 나와요. <b>시작</b>을 눌러 스톱워치를 켜고, 목표 시간이 됐다 싶을 때 <b>멈춰!</b>를 눌러요.<br>숫자는 <b>1초 뒤에 사라지니까</b> 마음속으로 세어야 해요! 목표에 가장 가까운 모찌가 점수를 많이 받아요.<br>${ROUNDS}라운드 · 모두 개인전 · 딱 맞히면 퍼펙트 보너스 +5점 (스페이스 키로도 눌러요)</p>
 <div class="c3pp"><button class="pb main" data-n="1">혼자 (컴퓨터 3명)</button>${[2,3,4,5,6].map(n=>`<button class="pb" data-n="${n}" ${on?'':'disabled'}>${n}명 방</button>`).join('')}</div>
 ${on?'<div id="tsrooms"></div>':'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요.</p>'}`,
 p=>{p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();setTimeout(()=>start(null),50)}else hostWait(n)})});
 if(on){renderRooms();LB.timer=setInterval(()=>{if(panelKind!=='tsparty'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},500)}}
function renderRooms(){const el=$('tsrooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.tq&&p.presence.tq.h&&!p.presence.tq.go);
 const cnt=r=>1+ps.filter(q=>q.presence&&q.presence.tq&&q.presence.tq.j===r.peer).length;const sig=rooms.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rooms.map(r=>`<div class="q"><b>${esc(clean(r.presence.n)||'모찌')}님의 방</b> · ${cnt(r)}/${+r.presence.tq.n||2}명<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title){openPanel('tswait',title,'<p class="txt" id="tswt" style="white-space:pre-line"></p><div class="btns"><button class="pb" id="tswc">취소</button></div>',p=>{p.querySelector('#tswc').onclick=()=>{lobbyStop();closePanel()}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.code=Math.random().toString(36).slice(2,8);lobbySet({h:1,n,c:LB.code});waitPanel(`${n}명 타임 스톱 · 친구 기다리는 중`);
 LB.timer=setInterval(()=>{if(panelKind!=='tswait'){lobbyStop();return}const me=lobbyMe(),js=lobbyPeers().filter(p=>p.presence&&p.presence.tq&&p.presence.tq.j===me).sort((a,b)=>(a.presence.tq.t||0)-(b.presence.tq.t||0));
  $('tswt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명\n친구가 청록 포탈에서 입장 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>clean(p.presence.n)||'모찌')].slice(0,n).join(' · ')}`;
  if(1+js.length>=n){clearInterval(LB.timer);LB.timer=0;const m=js.slice(0,n-1).map(p=>p.peer),name='timestop-'+LB.code,sd=(Math.random()*1e9)|0;lobbySet({h:1,n,c:LB.code,go:name,m,sd});LB.mode='going';$('tswt').textContent='모두 모였어요! 시작해요…';
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();start({host:true,room,hostPeer:me,me,mem:[me,...m],sd,name})}).catch(()=>{toast('방을 열지 못했어요');lobbyStop();closePanel()})}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='tswait'){lobbyStop();return}const me=lobbyMe(),h=lobbyPeers().find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.tq;
  if(!c||!c.h){$('tswt').textContent='방이 없어졌어요.';lobbyStop();return}$('tswt').textContent=`${clean(h.presence.n)||'모찌'}님의 방\n모두 모이면 자동으로 시작해요.`;
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('tswt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   LB.mode='going';NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();start({host:false,room,hostPeer,me,mem:[hostPeer,...c.m],sd:c.sd|0,name:String(c.go)})}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}

// ---------------- 시작 · 끝 ----------------
function loop(){if(!running)return;const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;try{step(dt);draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function start(mp){cv=$('tsCv');cx=cv.getContext('2d');resShown=false;const sd=mp?mp.sd||1:(Math.random()*1e9)|0;
 const me=mk({id:mp?mp.me:'me',name:G.settings.nick||'모찌',body:P.body||COLS[0],skin:P.skin||null,me:true});
 const spec=!!(mp&&mp.spec);S={list:spec?[]:[me],me,tg:targets(sd),ri:-1,ph:'wait',phT:now(),st:0,my:null,fx:[],rows:null,spec};if(spec)me.me=false;G.playing=mp&&!spec&&mp.name?{g:'timestop',r:String(mp.name).slice(0,40),m:mp.mem.slice(0,8),h:mp.hostPeer,sd}:null;
 if(!mp){const sk=SKINS.map(k=>k.id).sort(()=>Math.random()-.5);['말랑이','쫀득이','몽글이'].forEach((n,i)=>S.list.push(mk({id:'bot'+i,name:n,body:COLS[i+1],skin:Math.random()<.7?sk[i]:null,bot:true,sig:[.22,.32,.45][i]})));S.st=Date.now()+3000}
 mpSetup(mp);if(mp&&mp.host)S.st=Date.now()+4000;
 $('app').classList.add('ints');$('timestop').style.display='block';resize();setBtn();G.scene='timestop';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){G.playing=null;if(MP.on){try{MP.unsub&&MP.unsub()}catch(e){}MP.room&&MP.room.leave().catch(()=>{});MP.on=false}running=false;cancelAnimationFrame(raf);if(restart)return;
 $('timestop').style.display='none';$('app').classList.remove('ints');G.scene='plaza';const p=PLAZA.portals[8];G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
addEventListener('resize',()=>{if(running)setTimeout(resize,60)});
G.specStart=G.specStart||{};G.specStart.timestop=(gp,room,me)=>start({spec:true,host:false,room,hostPeer:gp.h,me,mem:gp.m,sd:gp.sd|0});
$('tsExit').onclick=()=>showDialog('타임 스톱 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
$('tsBtn').addEventListener('pointerdown',e=>{e.preventDefault();myPress()});
addEventListener('keydown',e=>{if(!running||e.repeat)return;if(document.activeElement&&/input|textarea/i.test(document.activeElement.tagName))return;if(e.key===' '){e.preventDefault();myPress()}});
return{start,stop,openLobby,press:myPress,get state(){return S},get running(){return running},get MP(){return MP}}})();
G.TimeStop=TimeStop;
G.on('enterGame',id=>{if(id==='timestop')TimeStop.openLobby()});
