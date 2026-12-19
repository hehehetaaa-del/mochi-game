// =====================================================================
//  분홍 포탈 · 무궁화 꽃이 피었습니다 — 술래가 뒤돌아 있을 때만 달려요!
//  술래가 돌아봤을 때 움직이면 「들켰다!」 → 출발선으로 · 먼저 술래에게 닿으면 이겨요
//  혼자면 컴퓨터 5명과 · 2~6명 방 · 술래 박자는 방 씨앗으로 모두 똑같아요
// =====================================================================
const Mugung=(()=>{
const TRACK=1000,VMAX=150,DECEL=950,GRACE=.2,TLIM=60,STUN=1.1,PH='무궁화꽃이피었습니다';
const COLS=['#fff4e2','#ffb3c4','#a9d4ff','#b8f0a6','#fff1cc','#efe3ff'],BOTN=['말랑이','쫀득이','몽글이','찰떡이','콩떡이'];
let cv,cx,VW=0,VH=0,dpr=1,running=false,raf=0,last=0,S=null,R=null,resShown=false,keys={},hold=false,fromComp=false;
const isComp=()=>!!(G.comp&&G.comp.is('mugung'));
// ---------------- 술래 박자표 (씨앗이 같으면 모두 같아요) ----------------
function schedule(sd,T){const r=seedRng(sd||1),L=[];let t=0,i=0;const hard=Math.min(1,(T||0)/6);
 while(t<TLIM+10){const c={t0:t,syl:[],tw:-1};let k=r(),d=[];
  if(i===0)k=.1; // 첫 판은 천천히
  if(k<.32-hard*.12)d=Array(10).fill(.27);                                   // 보통
  else if(k<.52-hard*.1)d=Array(10).fill(.12+r()*.04);                       // 빠르게
  else if(k<.74)d=[...Array(6).fill(.36),...Array(4).fill(.08)];            // 천천히 하다가 갑자기
  else if(k<.9){d=Array(10).fill(.2);d[8]=.9+r()*.7}                          // 「피었습니」에서 멈췄다가 「다」!
  else d=Array(10).fill(.2+r()*.16);
  let a=t;for(const x of d){c.syl.push(a);a+=x}
  if(r()<.35+hard*.25)c.tw=c.syl[2+Math.floor(r()*5)]+.05;                  // 움찔 (가짜로 돌아보는 척)
  c.turn=a;c.look=a+.15;c.lookEnd=c.look+1.3+r()*1.3;c.end=c.lookEnd+.35;L.push(c);t=c.end;i++}
 return L}
function phase(t){if(t<0)return{ph:'ready',k:-1};const L=S.sch;let c=L[L.length-1];for(const q of L)if(t<q.end){c=q;break}
 let k=-1;for(let i=0;i<10;i++)if(t>=c.syl[i])k=i;
 if(t<c.turn)return{ph:'chant',k,tw:c.tw>0&&t>=c.tw&&t<c.tw+.45,c};if(t<c.look)return{ph:'turn',k:9,c};if(t<c.lookEnd)return{ph:'look',k:9,c};return{ph:'back',k:9,c}}
// ---------------- 사람 ----------------
function mk(o){return{x:0,v:0,st:'run',stun:0,fin:0,c:0,walk:false,...o}}
const judge=q=>q.me||q.bot;
function move(q,want,dt,ph,t){if(q.st==='fin')return;if(q.st==='stun'){q.stun-=dt;q.v=0;if(q.stun<=0){q.st='run';q.x=0}return}
 const vm=VMAX*(q.bot?(bfx().spd||1):1);
 if(want&&t>=0)q.v+=(vm-q.v)*Math.min(1,dt*6.5);else q.v=Math.max(0,q.v-DECEL*dt);
 q.x+=q.v*dt;q.walk=q.v>8;
 if(q.x>=TRACK){q.x=TRACK;q.v=0;q.st='fin';q.fin=t;S.fx.push({k:'txt',x:q.x,lane:q.lane,s:'터치!',t:0});if(q.me)sfx(880,.25)}
 // 술래가 보는 중에 움직이면 들켜요
 if(ph.ph==='look'&&t-ph.c.look>GRACE-.15&&q.v>6&&q.st==='run'){q.st='stun';q.stun=STUN;q.c++;q.v=0;S.fx.push({k:'caught',x:q.x,lane:q.lane,t:0});if(q.me){S.shake=.35;G.vib&&G.vib([60,40,60]);sfx(160,.4)}}}
const bfx=()=>isComp()?(G.comp.bf||{}):{};
// ---------------- 컴퓨터: 술래 박자를 듣고 멈춰요 (가끔 늦게 멈춰요) ----------------
function botWant(q,t,ph){if(q.st!=='run')return false;const b=bfx();q.ai=q.ai||{cyc:-1,late:0,tw:0};const a=q.ai;
 if(ph.ph!=='chant')return false;
 if(ph.c!==a.cur){a.cur=ph.c;const err=(isComp()?Math.max(.04,.24-G.comp.T*.025):.26)*(b.err||1);a.late=Math.random()<err?.18+Math.random()*.25:0;a.brave=.5+Math.random()*.7;a.react=.25+Math.random()*.25}
 if(ph.tw){a.tw=.4+Math.random()*.3}if(a.tw>0){a.tw-=1/60;return false}
 const k=ph.k,c=ph.c;if(k<0)return t>c.syl[0]+a.react;
 // 지금 박자로 남은 시간 예상
 const per=k>0?(c.syl[k]-c.syl[k-1]):.25,left=(9-k)*per;const need=.2/a.brave-a.late;
 return left>need&&k<9}
// ---------------- 진행 ----------------
const gt=()=>S.st?(Date.now()-S.st)/1000:S.t;
function step(dt){if(!S.st)S.t+=dt;const t=gt(),ph=phase(t);S.ph=ph;S.shake=Math.max(0,(S.shake||0)-dt);
 for(const q of S.list){if(q.me)move(q,!S.over&&(hold||keys[' ']||keys.arrowright||keys.d||keys.w||keys.arrowup),dt,ph,t);
  else if(q.bot)move(q,!S.over&&botWant(q,t,ph),dt,ph,t);
  else if(q.tx!=null){q.x+=(q.tx-q.x)*Math.min(1,dt*10);q.walk=Math.abs(q.tx-q.x)>2}}
 if(ph.ph!==S.lastPh){if(ph.ph==='turn')sfx(330,.15);if(ph.ph==='chant'&&S.lastPh)sfx(520,.08);S.lastPh=ph.ph}
 if(ph.k!==S.lastK&&ph.ph==='chant'&&ph.k>=0){sfx(440+ph.k*40,.06);S.lastK=ph.k}
 for(const f of S.fx)f.t+=dt;S.fx=S.fx.filter(f=>f.t<1.2);
 if(!S.over&&t>=0&&(S.list.every(q=>q.st==='fin')||t>=TLIM||(S.me.st==='fin'&&!R.on&&S.list.filter(q=>q.st==='fin').length>=Math.min(3,S.list.length)))){S.over=true;S.endT=t;setTimeout(results,1400)}
 mpTick(dt)}
// ---------------- 소리 ----------------
let ac=null;function sfx(f,len){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),gn=ac.createGain();o.type='square';o.frequency.setValueAtTime(f,t);gn.gain.setValueAtTime(.06,t);gn.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(gn);gn.connect(ac.destination);o.start(t);o.stop(t+len+.02)}catch(e){}}
// ---------------- 그리기 ----------------
function px(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function txt(s,x,y,size,c,al){cx.textAlign=al||'center';cx.font=`700 ${size}px Galmuri11,system-ui,sans-serif`;cx.lineWidth=Math.max(3,size/5);cx.strokeStyle='#14162c';cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
function ell(x,y,rx,ry,c){cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,rx,ry,0,0,6.2832);cx.fill()}
function flower(x,y,s,T){for(let i=0;i<5;i++){const a=i/5*6.2832+T*.3;ell(x+Math.cos(a)*5*s,y+Math.sin(a)*5*s,4*s,4*s,'#ff8fc0')}ell(x,y,2.6*s,2.6*s,'#c2185b');ell(x,y,1.2*s,1.2*s,'#ffe08a')}
// 술래: 뒤돌면 등만 · 돌아보면 빨간 눈
function tagger(x,y,ph,T){const look=ph.ph==='look'||ph.ph==='turn',tw=ph.tw;const s=2.4;
 ell(x,y+2,22*s*.5,6,'rgba(0,0,0,.25)');
 const jig=tw?Math.sin(T*60)*2:0;cx.save();cx.translate(x+jig,y);
 const g=cx.createRadialGradient(-6*s,-22*s,2,0,-15*s,17*s);g.addColorStop(0,'#fff8f0');g.addColorStop(.6,'#ffe9d6');g.addColorStop(1,'#d9b89c');cx.fillStyle=g;cx.beginPath();cx.ellipse(0,-15*s,15*s,13.5*s,0,0,6.2832);cx.fill();
 ell(-6*s,-2.5*s,5*s,3*s,'#d9b89c');ell(6*s,-2.5*s,5*s,3*s,'#d9b89c');
 if(look){const ex=-3.5*s;for(const d of [-1,1]){ell(ex+d*5*s,-16*s,2.8*s,3.4*s,'#24242c');ell(ex+d*5*s,-16.5*s,1.4*s,1.6*s,ph.ph==='look'?'#ff3a3a':'#ffaaaa')}
  cx.strokeStyle='#3a2a30';cx.lineWidth=2;cx.beginPath();cx.moveTo(ex-4*s,-10*s);cx.lineTo(ex+3*s,-10*s);cx.stroke()}
 else{cx.strokeStyle='rgba(160,120,100,.6)';cx.lineWidth=2;cx.beginPath();cx.arc(0,-18*s,4*s,.3,2.8);cx.stroke()}
 flower(look?-8:6,-28*s,1.6,T);cx.restore()}
function layout(){const n=S.list.length,top=Math.max(VH*.3,110),bot=VH-Math.min(150,VH*.26),lh=Math.min(70,(bot-top)/n),x0=60,x1=VW-170;return{n,top,lh,x0,x1,sx:(x1-x0)/TRACK}}
function draw(){const t=gt(),ph=S.ph||phase(t),T=performance.now()/1000,Lo=layout();const sh=S.shake?(Math.random()-.5)*8*S.shake/.35:0;
 cx.setTransform(dpr,0,0,dpr,dpr*sh,0);cx.imageSmoothingEnabled=false;
 const look=ph.ph==='look'||ph.ph==='turn';
 const sky=cx.createLinearGradient(0,0,0,VH*.3);sky.addColorStop(0,look?'#ff9a8a':'#8fd3ff');sky.addColorStop(1,look?'#ffd0b8':'#d9f2ff');cx.fillStyle=sky;cx.fillRect(0,0,VW,VH*.3);
 px('#7ccf6a',0,VH*.3-6,VW,VH*.7+6);for(let i=0;i<60;i++)px('#6abf5a',(i*137)%VW,VH*.3+((i*71)%(VH*.7)),6,3);
 // 나무와 술래
 const tx=VW-100;px('#8b5a2b',tx+18,VH*.3-40,16,VH*.7);ell(tx+26,VH*.3-50,48,34,'#4caf50');ell(tx+6,VH*.3-36,30,22,'#5cc160');for(let i=0;i<7;i++)flower(tx-10+(i*23)%70,VH*.3-70+(i*17)%40,.9,T+i);
 // 줄
 for(let i=0;i<Lo.n;i++){const y=Lo.top+Lo.lh*(i+.5);px('rgba(160,110,60,.45)',Lo.x0-20,y-4,Lo.x1-Lo.x0+40,12)}
 px('#ffffff',Lo.x0-2,Lo.top,4,Lo.lh*Lo.n);px('#ff4a6a',Lo.x1-2,Lo.top,4,Lo.lh*Lo.n);txt('출발',Lo.x0,Lo.top-6,10,'#ffffff');txt('터치!',Lo.x1,Lo.top-6,10,'#ffe08a');
 tagger(VW-95,Lo.top+Lo.lh*Lo.n*.5+30,ph,T);
 if(ph.ph==='look'){cx.globalAlpha=.12+.06*Math.sin(T*12);cx.fillStyle='#ff2a2a';cx.beginPath();cx.moveTo(VW-90,Lo.top+Lo.lh*Lo.n*.5-30);cx.lineTo(Lo.x0-20,Lo.top-10);cx.lineTo(Lo.x0-20,Lo.top+Lo.lh*Lo.n+10);cx.fill();cx.globalAlpha=1}
 // 모찌
 const keep=ctx;ctx=cx;try{for(const q of S.list){const y=Lo.top+Lo.lh*(q.lane+.5)+14,x=Lo.x0+q.x*Lo.sx;
   if(q.st==='stun'){cx.globalAlpha=.55+.45*Math.sin(T*20)}
   drawMochi(x,y,{skin:q.me?P.skin:(q.sk||G.plSk(q.id)),ph:q.me?(P.look&&P.look.ph):G.plPh(q.id),acc:q.me?P.acc:null,body:q.body,look:q.me?(P.look||{}):{},dx:1,dy:0,t:T,walk:q.walk,scale:Math.max(.7,Math.min(1.15,Lo.lh/40))});
   cx.globalAlpha=1;txt(q.name+(q.st==='fin'?` · ${S.list.filter(o=>o.st==='fin'&&o.fin<=q.fin).length}등`:''),x,y+12,9,q.me?'#ffe08a':'#ffffff');
   if(q.st==='stun')txt('들켰다!',x,y-38,12,'#ff5a5a');if(q.me&&q.st==='run'&&ph.ph==='look'&&q.v>0)txt('!',x+14,y-36,14,'#ff5a5a')}}finally{ctx=keep}
 for(const f of S.fx){const y=Lo.top+Lo.lh*(f.lane+.5),x=Lo.x0+f.x*Lo.sx;cx.globalAlpha=Math.max(0,1-f.t/1.2);if(f.k==='txt')txt(f.s,x,y-40-f.t*20,12,'#7dff8a');cx.globalAlpha=1}
 hud(t,ph,T)}
function hud(t,ph,T){const sat=window.__sat||0;
 // 「무궁화 꽃이 피었습니다」 글자 하나씩
 const w=Math.min(VW-40,440),x0=VW/2-w/2,y=24+sat;px('rgba(14,20,40,.78)',x0,y-4,w,46);
 const ch=[...PH],gap=(w-40)/11.2;for(let i=0;i<10;i++){const on=ph.k>=i,last=i===9;txt(ch[i],x0+20+gap*(i+.5+(i>=3?.6:0)+(i>=5?.6:0)),y+28,on?(last?24:20):18,on?(last?'#ff5a5a':'#ffe08a'):'rgba(255,255,255,.25)')}
 const st=ph.ph==='ready'?['준비…','#ffffff']:ph.ph==='chant'?(ph.tw?['움찔?!','#ffd23f']:['달려!','#7dff8a']):['멈춰!','#ff5a5a'];
 txt(st[0],VW/2,y+80,30,st[1]);
 txt(`${Math.max(0,Math.ceil(TLIM-Math.max(0,t)))}초`,VW-34,58+sat,13,'#ffffff');
 const me=S.me;const btn=$('mgRun');if(btn){btn.classList.toggle('on',!!(hold||keys[' ']));btn.classList.toggle('stop',ph.ph==='look'||ph.ph==='turn')}
 if(t<0){const n=Math.ceil(-t);G.VS&&G.VS.tick(S,-t,n,S.list);txt(n<=3?String(n):'준비',VW/2,VH*.5,60,'#ffe08a');txt('달리기 버튼을 꾹! 술래가 돌아보면 손을 떼요',VW/2,VH*.5+34,13,'#ffffff')}
 if(me.st==='fin'&&!S.over)txt('터치 성공! 다른 친구를 기다려요',VW/2,VH*.24,14,'#7dff8a');
 if(S.over)txt('끝!',VW/2,VH*.5,44,'#ffe08a');if(R&&R.on&&!R.host&&!S.st)txt('방장 기다리는 중…',VW/2,VH/2,16,'#ffffff')}
// ---------------- 결과 ----------------
function rank(){return[...S.list].sort((a,b)=>((b.st==='fin')-(a.st==='fin'))||(a.st==='fin'?a.fin-b.fin:b.x-a.x))}
function results(){if(resShown||!running)return;resShown=true;const r=rank(),me=S.me,i=r.indexOf(me);
 if(isComp()){G.comp.report('mugung',{place:i+1,n:r.length,c:me.c,ft:me.st==='fin'?Math.round(me.fin*10)/10:0});return}
 if(i===0&&r.length>1&&G.recAdd)G.recAdd('mugung');if(G.earn)G.earn('mugung',i+1,r.length);
 const rows=r.map((q,k)=>`<div class="q"><b>${k+1}등</b> ${esc(q.name)}${q.me?' (나)':''}<span style="float:right">${q.st==='fin'?q.fin.toFixed(1)+'초 터치':Math.round(q.x/TRACK*100)+'% 갔어요'}${q.c?` · ${q.c}번 들킴`:''}</span></div>`).join('');
 openPanel('mgres','무궁화 꽃이 피었습니다',`<p class="txt" style="font-size:24px;text-align:center;color:#ffe08a;margin:4px 0">${i===0?'1등! 술래 터치!':`${i+1}등`}</p><div class="rcres">${rows}</div>
 <div class="btns">${R.on?'':'<button class="pb main" id="mgAgain">다시 하기</button>'}<button class="pb${R.on?' main':''}" id="mgBack">광장으로</button></div>`,
 p=>{const a=p.querySelector('#mgAgain');if(a)a.onclick=()=>{closePanel();stop(true);start(null)};p.querySelector('#mgBack').onclick=()=>{closePanel();stop()}})}
// ---------------- 온라인 ----------------
function peer(p){const s=p.presence||{},a=s.mg;if(!a)return;let q=S.list.find(o=>o.id===p.peer);
 if(!q){const i=Math.max(0,S.mem.indexOf(p.peer));q=mk({id:p.peer,name:cleanNick(s.n)||'모찌',body:COLS[i%COLS.length],lane:i,remote:true});S.list.push(q)}
 q.name=cleanNick(s.n)||'모찌';q.tx=Math.max(0,Math.min(TRACK,+a.x||0));q.c=a.c|0;if(a.s==='f'&&q.st!=='fin'){q.st='fin';q.fin=+a.f||gt()}else if(a.s==='s'&&q.st!=='stun'){q.st='stun';S.fx.push({k:'caught',x:q.x,lane:q.lane,t:0})}else if(a.s==='r'&&q.st==='stun')q.st='run';
 if(!R.host&&p.peer===R.hostPeer&&a.st&&!S.st)S.st=+a.st}
function mpTick(dt){if(!R||!R.on)return;S.sendT=(S.sendT||0)-dt;if(S.sendT>0)return;S.sendT=.1;const q=S.me;
 R.send({mg:{x:Math.round(q.x),s:q.st==='fin'?'f':q.st==='stun'?'s':'r',f:q.fin,c:q.c,st:R.host?S.st:0}})}
// ---------------- 시작 · 끝 ----------------
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{const n=window.__mgSpeed||1;for(let i=0;i<n;i++)step(dt);draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function start(mp){cv=$('mgCv');cx=cv.getContext('2d');resShown=false;fromComp=isComp();hold=false;keys={};
 const mem=mp?mp.mem:['me'],li=mp?Math.max(0,mem.indexOf(mp.me)):0;
 const me=mk({id:mp?mp.me:'me',name:G.settings.nick||'모찌',body:P.body||COLS[0],me:true,lane:li});
 S={list:[me],me,fx:[],t:-3.5,st:0,over:false,mem,sch:schedule(mp?mp.sd:(Math.random()*1e9)|0,fromComp?G.comp.T:0)};
 if(!mp)for(let i=0;i<5;i++)S.list.push(mk({id:'b'+i,name:BOTN[i],body:COLS[i+1],bot:true,lane:i+1}));
 R=mpRoom(mp,peer,id=>{S.list=S.list.filter(q=>q.id!==id||q.me)});if(mp&&mp.host)S.st=Date.now()+4000;
 $('app').classList.add('ing2','inmg');$('mugung').style.display='block';({VW,VH,d:dpr}=fitCanvas(cv));G.scene='mugung';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){R&&R.leave();running=false;cancelAnimationFrame(raf);hold=false;keys={};try{G.VS.hide()}catch(e){}if(restart)return;$('mugung').style.display='none';$('app').classList.remove('ing2','inmg');
 G.scene='plaza';if(G.mapId==='cave')goMap('plaza');const p=PLAZA.portals.find(q=>q.game===(fromComp?'comp':'mugung'))||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
const LB=makeLobby({key:'mq',title:'무궁화 꽃이 피었습니다',solo:'혼자 (컴퓨터 5명)',desc:`<p class="txt">술래가 <b>「무궁화 꽃이 피었습니다」</b>를 외치는 동안만 달려요!<br>술래가 돌아봤을 때 움직이면 <b>들켰다!</b> → 출발선으로 돌아가요. 술래에게 먼저 닿으면 이겨요.<br><b>달리기</b> 버튼을 꾹 누르면 달리고, 손을 떼면 멈춰요 (PC: 스페이스·→). 바로 멈추지 못하니 조금 일찍 떼요!<br>술래는 빨리 외치기도 하고, 멈칫하거나, 움찔 속이기도 해요. 1분 안에 터치하지 못하면 많이 간 순서예요.</p>`,start});
addEventListener('resize',()=>{if(running)setTimeout(()=>{({VW,VH,d:dpr}=fitCanvas(cv))},60)});
const rb=$('mgRun');rb.addEventListener('pointerdown',e=>{e.preventDefault();hold=true;try{rb.setPointerCapture(e.pointerId)}catch(_){}});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])rb.addEventListener(ev,()=>{hold=false});
$('mgCv').addEventListener('pointerdown',e=>{if(e.clientX<(G.rot?innerHeight:innerWidth)*.6){hold=true}});addEventListener('pointerup',()=>{if(running)hold=false});
addEventListener('keydown',e=>{if(!running)return;const k=e.key.toLowerCase();keys[k]=true;if(k===' '||k.startsWith('arrow'))e.preventDefault()});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
$('mgExit').onclick=()=>showDialog('무궁화 꽃이 피었습니다 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
return{start,stop,open:LB.open,step,phase,schedule,get state(){return S},get running(){return running},set hold(v){hold=v},TRACK,TLIM}})();
G.Mugung=Mugung;
G.on('enterGame',id=>{if(id==='mugung')Mugung.open()});
