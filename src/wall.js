// =====================================================================
//  동굴 포탈 · 모찌 벽 통과 — 다가오는 벽의 구멍 모양으로 모찌를 찌그러뜨려 통과해요!
//  모양 4개(동글 · 납작 · 길쭉 · 꼬마) + 줄 3개 · 하트가 다 떨어지면 끝 · 점점 빨라져요
//  혼자(끝없이 · 최고 기록) · 2~6명 방(같은 벽 · 오래 버틴 사람이 우승) · 경쟁전(1분 버티기)
// =====================================================================
const Wall=(()=>{
const SH={round:{sx:1,sy:1,n:'동글'},flat:{sx:1.75,sy:.5,n:'납작'},tall:{sx:.58,sy:1.6,n:'길쭉'},tiny:{sx:.5,sy:.5,n:'꼬마'}},SK=Object.keys(SH);
const CTLIM=60,COLS=['#fff4e2','#ffb3c4','#a9d4ff','#b8f0a6','#fff1cc','#efe3ff'];
let cv,cx,VW=0,VH=0,dpr=1,running=false,raf=0,last=0,S=null,R=null,resShown=false,fromComp=false,sw=null,entry='cave';
const isComp=()=>!!(G.comp&&G.comp.is('wall'));
// ---------------- 벽 만들기 (씨앗이 같으면 모두 같은 벽) ----------------
function gen(sd,spd){spd=(spd||1)*1.3; // 벽 속도 +30%
 const r=seedRng(sd||1),L=[];let ta=2.6,prev='round',pl=1;
 for(let i=0;i<500;i++){let sh=SK[Math.floor(r()*4)];if(sh===prev&&r()<.75)sh=SK[(SK.indexOf(sh)+1+Math.floor(r()*3))%4];
  if(i===0)sh='flat';if(i===1)sh='tall';
  // 쉬운 버전: 구멍이 움직이는 벽 없음 · 처음 6개는 가운데 · 줄은 한 칸씩만 옮겨도 되게 · 천천히 빨라져요
  // 처음 2개만 가운데 · 3번째부터 좌우로 · 줄은 한 칸씩
  if(i<2&&sh==='tiny')sh='round';
  let lane=1;if(i===2)lane=r()<.5?0:2;else if(i>2){lane=Math.max(0,Math.min(2,pl+Math.floor(r()*3)-1));if(lane===pl&&r()<.4)lane=pl===1?(r()<.5?0:2):1}const from=lane;
  let it=null;if(i>=4&&r()<.17){const k=r();it=k<.4?'shield':k<.75?'slow':'heart'}
  const app=Math.max(1.5,2.9-i*.018)/spd;L.push({ta,app,lane,from,sh,i,it});prev=sh;pl=lane;
  let gap=Math.max(1.15,2.7-i*.025)/spd;if(i>=30&&r()<.12)gap=Math.max(.85,gap*.7);ta+=gap}
 return L}
const gt=()=>S.st?(Date.now()-S.st)/1000:S.t,tt=()=>gt()-(S.slowOff||0);
const IT={shield:{e:'🛡️',n:'방패'},slow:{e:'🐢',n:'느리게'},heart:{e:'❤️',n:'하트'}};
const BGS=[['#120c2e','#241a52','#3a2a6e'],['#0b1c33','#163a5c','#1f5a7a'],['#2a0c26','#4e1a46','#73295e'],['#0a2a1c','#164c34','#22704a'],['#2e1e08','#55381a','#7a5524'],['#1a0a0a','#4a1414','#7a2222']];
const multOf=c=>Math.min(4,1+Math.floor(c/5));
function burst(c,n){const g=geo(),x=g.CX+(S.lx-1)*g.LW,y=g.GY-g.MR;for(let k=0;k<n;k++){const a=Math.random()*6.283,v=80+Math.random()*180;S.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,t:0,c:Array.isArray(c)?c[k%c.length]:c})}}
function getItem(k){const f=IT[k];if(k==='shield')S.shield=1;else if(k==='slow')S.slowT=3;else if(k==='heart'){if(S.hearts<S.maxH)S.hearts++;else S.pts+=30}
 S.items++;S.fx.push({k:'txt',s:`${f.e} ${f.n}!`,c:'#9fe0ff',t:-.35});sfx(1200,.12);setTimeout(()=>sfx(1500,.1),90);burst(['#9fe0ff','#ffffff'],10)}
// ---------------- 조작 ----------------
function setLane(d){if(!S||S.over||!S.alive)return;const n=Math.max(0,Math.min(2,S.lane+d));if(n!==S.lane){S.lane=n;S.chT=tt();sfx(300,.04)}}
function setShape(k){if(!S||S.over||!S.alive||!SH[k])return;if(k!==S.shape){S.shape=k;S.chT=tt();S.wob=1;sfx(k==='tiny'?700:k==='tall'?520:k==='flat'?260:400,.06)}
 document.querySelectorAll('#wlBtns [data-sh]').forEach(b=>b.classList.toggle('on',b.dataset.sh===k))}
// ---------------- 진행 ----------------
function step(dt){if(!S.st)S.t+=dt;if(S.slowT>0&&gt()>=0){S.slowT-=dt;S.slowOff+=dt*.5}const t=tt();
 for(const q of S.parts){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=420*dt}S.parts=S.parts.filter(q=>q.t<.9);if(S.banner){S.banner.t+=dt;if(S.banner.t>1.6)S.banner=null}S.shake=Math.max(0,(S.shake||0)-dt);S.wob=Math.max(0,(S.wob||0)-dt*2.5);S.hitA=Math.max(0,(S.hitA||0)-dt*2);
 const tg=SH[S.shape];S.csx+=(tg.sx-S.csx)*Math.min(1,dt*16);S.csy+=(tg.sy-S.csy)*Math.min(1,dt*16);S.lx+=(S.lane-S.lx)*Math.min(1,dt*18);
 while(S.alive&&!S.over&&S.wi<S.walls.length&&t>=S.walls[S.wi].ta){const w=S.walls[S.wi++];
  if(S.lane===w.lane&&S.shape===w.sh){S.score++;S.combo++;S.maxCombo=Math.max(S.maxCombo,S.combo);const close=t-S.chT<.3&&S.chT>w.ta-w.app,m=multOf(S.combo);let add=10*m;if(close){S.close++;add+=15*m}S.pts+=add;
   const up=S.combo%5===0&&S.combo<=15;S.fx.push({k:'txt',s:close?`아슬아슬! +${add}`:up?`${S.combo}연속! ×${m}`:`통과! +${add}`,c:close?'#ffd23f':up?'#ff9af0':'#7dff8a',t:0});
   sfx(close?990:660+Math.min(8,S.combo)*30,.08);if(up)setTimeout(()=>sfx(1320,.1),80);burst(close?['#ffd23f','#ffffff','#ff9a3c']:['#7dff8a','#ffffff',COLS[S.combo%COLS.length]],close?22:12);if(close&&G.vib)G.vib(25);S.flash=close?.5:.25;
   if(w.it)getItem(w.it);
   const st=1+Math.floor(S.score/10);if(st>S.stage){S.stage=st;S.banner={s:`${st}단계!`,t:0};setTimeout(()=>sfx(880,.12),150);setTimeout(()=>sfx(1175,.15),300)}}
  else if(S.shield){S.shield=0;S.shake=.2;S.fx.push({k:'txt',s:'🛡️ 막았다!',c:'#9fe0ff',t:0});sfx(500,.2);burst(['#9fe0ff','#ffffff'],16);G.vib&&G.vib(40)}
  else{S.hearts--;const lost=S.combo;S.combo=0;S.hits++;S.shake=.4;S.hitA=1;S.fx.push({k:'txt',s:lost>=5?`쿵! (${lost}연속 끝)`:'쿵!',c:'#ff6a6a',t:0});G.vib&&G.vib([60,30,60]);sfx(120,.35);burst(['#ff6a6a','#3a2a6e'],14);
   if(S.hearts<=0){S.alive=false;S.outT=t;S.fx.push({k:'txt',s:'납작…',c:'#ffffff',t:0})}}}
 S.flash=Math.max(0,(S.flash||0)-dt*2);
 for(const f of S.fx)f.t+=dt;S.fx=S.fx.filter(f=>f.t<1);
 if(!S.over&&t>=0){const lim=fromComp&&t>=CTLIM,all=R.on?S.list.every(q=>!q.alive):!S.alive;if(lim||all){S.over=true;if(lim&&S.alive)S.outT=CTLIM;setTimeout(results,1300)}}
 mpTick(dt)}
let ac=null;function sfx(f,len){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),gn=ac.createGain();o.type='square';o.frequency.setValueAtTime(f,t);gn.gain.setValueAtTime(.05,t);gn.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(gn);gn.connect(ac.destination);o.start(t);o.stop(t+len+.02)}catch(e){}}
// ---------------- 그리기 (원근) ----------------
function px(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function txt(s,x,y,size,c,al){cx.textAlign=al||'center';cx.font=`700 ${size}px Galmuri11,system-ui,sans-serif`;cx.lineWidth=Math.max(3,size/5);cx.strokeStyle='#14162c';cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
function geo(){const H0=VH*.3,GY=VH*.86,LW=Math.min(VW*.26,(GY-H0)*.75,210),MR=LW*.3;return{H0,GY,LW,MR,CX:VW/2}}
const sc=z=>1/(1+3.2*z);
function holeOf(g,lane,sh){const s=SH[sh];return{x:(lane-1)*g.LW,rx:g.MR*s.sx*1.22,ry:g.MR*.92*s.sy*1.22}}
function drawWall(g,w,z,T){const s=sc(z),y0=g.H0+(g.GY-g.H0)*s,W=g.LW*3.5*s,H=(g.GY-g.H0)*1.15*s,lx=z>.4?(w.from+(w.lane-w.from)*Math.min(1,(1-z)/.6)):w.lane;
 const h=holeOf(g,lx+0,w.sh),hx=g.CX+h.x*s,hy=y0-h.ry*s,al=z<.1?.35+z*6:1;cx.globalAlpha=Math.min(1,al);
 cx.beginPath();cx.rect(g.CX-W/2,y0-H,W,H);cx.ellipse(hx,hy,h.rx*s,h.ry*s,0,0,6.2832);
 const gr=cx.createLinearGradient(0,y0-H,0,y0);gr.addColorStop(0,'#7a62b8');gr.addColorStop(1,'#4b3a80');cx.fillStyle=gr;cx.fill('evenodd');
 cx.strokeStyle='rgba(30,18,60,.5)';cx.lineWidth=Math.max(1,2*s);for(let r=1;r<6;r++){const yy=y0-H*r/6;cx.beginPath();cx.moveTo(g.CX-W/2,yy);cx.lineTo(g.CX+W/2,yy);cx.stroke()}
 cx.strokeStyle='#9fe0ff';cx.lineWidth=Math.max(1.5,4*s);cx.globalAlpha*=.6+.4*Math.sin(T*6+w.i);cx.beginPath();cx.ellipse(hx,hy,h.rx*s,h.ry*s,0,0,6.2832);cx.stroke();
 cx.globalAlpha=Math.min(1,al);cx.strokeStyle='#2a1c50';cx.lineWidth=Math.max(1,3*s);cx.strokeRect(g.CX-W/2,y0-H,W,H);
 if(z<.75&&s>.3){cx.globalAlpha=Math.min(1,al)*.9;txt(SH[w.sh].n,hx,y0-H+16*s+10,Math.max(9,18*s),'#ffffff')}
 if(w.it&&z>.02){cx.globalAlpha=Math.min(1,al);const sz=Math.max(10,38*s),bob=Math.sin(T*5+w.i)*4*s;cx.font=`${sz}px system-ui,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(IT[w.it].e,hx,hy+bob);cx.textBaseline='alphabetic'}cx.globalAlpha=1}
function draw(){const t=tt(),T=performance.now()/1000,g=geo();const sh=S.shake?(Math.random()-.5)*10*S.shake/.4:0;
 cx.setTransform(dpr,0,0,dpr,dpr*sh,0);cx.imageSmoothingEnabled=true;
 const B=BGS[(S.stage-1)%BGS.length],bg=cx.createLinearGradient(0,0,0,VH);bg.addColorStop(0,B[0]);bg.addColorStop(.3,B[1]);bg.addColorStop(1,B[2]);cx.fillStyle=bg;cx.fillRect(0,0,VW,VH);
 // 동굴 터널 · 바닥 줄
 cx.strokeStyle='rgba(159,224,255,.25)';cx.lineWidth=2;for(const X of [-1.5,-.5,.5,1.5]){cx.beginPath();cx.moveTo(g.CX+X*g.LW*sc(1),g.H0+(g.GY-g.H0)*sc(1));cx.lineTo(g.CX+X*g.LW,g.GY);cx.stroke()}
 for(let i=0;i<8;i++){const z=((i/8)-(T*.5%(1/8)))%1;const zz=z<0?z+1:z,s=sc(zz),y=g.H0+(g.GY-g.H0)*s;cx.globalAlpha=.25*(1-zz);px('#9fe0ff',g.CX-g.LW*1.5*s,y,g.LW*3*s,1);cx.globalAlpha=1}
 for(let i=0;i<14;i++){const side=i%2?1:-1,z=((i*.137+T*.12)%1),s=sc(1-z),x=g.CX+side*(g.LW*1.9)*s,y=g.H0+(g.GY-g.H0)*s;cx.fillStyle=i%3?'#7fd8ff':'#c78bff';cx.globalAlpha=.7;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+side*-4*s*3,y-26*s*3);cx.lineTo(x+side*8*s*3,y);cx.fill();cx.globalAlpha=1}
 // 벽 (먼 것부터)
 const vis=[];for(let i=Math.max(0,S.wi-1);i<Math.min(S.walls.length,S.wi+8);i++){const w=S.walls[i],z=(w.ta-t)/w.app;if(z>0&&z<=1.1)vis.push([w,z])}
 vis.sort((a,b)=>b[1]-a[1]);for(const [w,z] of vis)drawWall(g,w,z,T);
 // 내 모찌 (모양대로 찌그러짐)
 const x=g.CX+(S.lx-1)*g.LW,y=g.GY,wb=S.wob*Math.sin(T*40)*.12;
 cx.globalAlpha=S.alive?1:.4;px('rgba(0,0,0,.3)',x-g.MR*S.csx,y-3,g.MR*2*S.csx,6);
 cx.save();cx.translate(x,y);cx.scale(S.csx*(1+wb),S.csy*(1-wb));const keep=ctx;ctx=cx;
 try{drawMochi(0,0,{skin:P.skin,ph:P.look&&P.look.ph,acc:P.acc,body:P.body,look:P.look||{},dx:0,dy:.6,t:T,scale:g.MR/15})}finally{ctx=keep}cx.restore();cx.globalAlpha=1;
 if(S.shield){cx.strokeStyle='#9fe0ff';cx.lineWidth=3;cx.globalAlpha=.55+.3*Math.sin(T*6);cx.beginPath();cx.ellipse(x,y-g.MR*S.csy,g.MR*S.csx*1.5+6,g.MR*S.csy*1.4+6,0,0,6.2832);cx.stroke();cx.globalAlpha=1}
 for(const q of S.parts){cx.globalAlpha=Math.max(0,1-q.t/.9);px(q.c,q.x-3,q.y-3,6,6)}cx.globalAlpha=1;
 if(S.slowT>0){cx.globalAlpha=.16;px('#4fb8ff',0,0,VW,VH);cx.globalAlpha=1}
 if(S.flash){cx.globalAlpha=S.flash*.25;px('#ffffff',0,0,VW,VH);cx.globalAlpha=1}
 if(S.hitA){cx.globalAlpha=S.hitA*.35;px('#ff3a3a',0,0,VW,VH);cx.globalAlpha=1}
 for(const f of S.fx){if(f.t<0)continue;cx.globalAlpha=Math.max(0,1-f.t);txt(f.s,x,y-g.MR*2.6-f.t*30-(f.c==='#9fe0ff'?24:0),18,f.c);cx.globalAlpha=1}
 if(S.banner){const b=S.banner,a=b.t<.2?b.t/.2:b.t>1.2?Math.max(0,(1.6-b.t)/.4):1,k=1+Math.max(0,.2-b.t)*2;cx.globalAlpha=a;txt(b.s,VW/2,VH*.26,Math.round(40*k),'#ffe08a');txt('더 빨라져요!',VW/2,VH*.26+28,13,'#ffffff');cx.globalAlpha=1}
 hud(t)}
function hud(t){const sat=window.__sat||0,m=multOf(S.combo);px('rgba(14,20,40,.8)',8,8+sat,190,52);
 txt('♥'.repeat(Math.max(0,S.hearts))+'♡'.repeat(Math.max(0,S.maxH-S.hearts))+(S.shield?' 🛡️':'')+(S.slowT>0?' 🐢':''),103,28+sat,16,'#ff7a9a');txt(`${S.pts}점 · 통과 ${S.score}`,103,49+sat,12,'#ffe08a');
 if(S.combo>=2){const k=m>=4?'#ff6af0':m>=3?'#ff9a3c':m>=2?'#ffd23f':'#ffffff';txt(`${S.combo}연속${m>1?` ×${m}`:''}`,206,49+sat,m>1?15:12,k,'left')}
 // 다음 벽 미리보기
 const nw=S.walls[S.wi+1];if(nw&&t>-1){const bx=8,by=66+sat,bw=96,bh=46;px('rgba(14,20,40,.75)',bx,by,bw,bh);txt('다음',bx+16,by+14,10,'#c9b8ff');
  for(let l=0;l<3;l++){const lx=bx+12+l*28,ly=by+18;px(l===nw.lane?'rgba(159,224,255,.25)':'rgba(255,255,255,.06)',lx,ly,24,24)}
  const s0=SH[nw.sh],ex=bx+24+nw.lane*28,ey=by+30;cx.fillStyle='#9fe0ff';cx.beginPath();cx.ellipse(ex,ey,8*s0.sx,8*s0.sy,0,0,6.2832);cx.fill();
  if(nw.it){cx.font='12px system-ui';cx.textAlign='center';cx.fillText(IT[nw.it].e,bx+bw-12,by+14)}}
 if(fromComp)txt(`${Math.max(0,Math.ceil(CTLIM-Math.max(0,t)))}초 버티기`,VW/2,30+sat,14,'#ffffff');
 else if(!R.on&&S.best)txt(`최고 ${S.best}점`,VW/2,30+sat,12,'#c9b8ff');
 if(R.on){const L=[...S.list].sort((a,b)=>b.score-a.score);L.forEach((q,i)=>txt(`${q.alive?'':'💤 '}${q.name} ${q.score}`,VW-14,80+sat+i*16,11,q.me?'#ffe08a':q.alive?'#ffffff':'#8888aa','right'))}
 if(t<0){const n=Math.ceil(-t);G.VS&&G.VS.tick(S,-t,n,S.list);txt(n<=3?String(n):'준비',VW/2,VH*.45,60,'#ffe08a');txt('벽 구멍과 같은 모양 · 같은 줄로!',VW/2,VH*.45+34,13,'#ffffff')}
 if(!S.alive&&!S.over)txt('납작해졌어요… 친구들을 구경해요',VW/2,VH*.2,14,'#ffffff');if(S.over)txt('끝!',VW/2,VH*.45,44,'#ffe08a');
 if(R&&R.on&&!R.host&&!S.st)txt('방장 기다리는 중…',VW/2,VH/2,16,'#ffffff')}
// ---------------- 결과 ----------------
function results(){if(resShown||!running)return;resShown=true;
 if(isComp()){if(G.rec)G.rec('wall',S.pts);G.comp.report('wall',{ok:S.hearts>0?1:0,hp:Math.max(0,S.hearts),hits:S.hits,cl:S.close,sc:S.score});return}
 if(!R.on){const nb=S.pts>(S.best||0);if(G.rec)G.rec('wall',S.pts);if(nb)try{localStorage.setItem('mochi_wall_best2',String(S.pts))}catch(e){}if(G.earn)G.earn('wall',1,1,S.score,{wp:S.pts});
  openPanel('wlres','모찌 벽 통과',`<p class="txt" style="font-size:24px;text-align:center;color:#ffe08a;margin:4px 0">${S.pts}점!${nb&&S.pts>0?' · 최고 기록!':''}</p><p class="txt" style="text-align:center">${S.score}개 통과 · 최고 ${S.maxCombo}연속 · 아슬아슬 ${S.close}번 · 아이템 ${S.items}개<br>최고 기록 ${Math.max(S.best||0,S.pts)}점${S.pts>=1000?`<br>✨ 별가루 +${Math.floor(S.pts/1000)} (1000점마다 1개)`:'<br><small>1000점마다 별가루 1개</small>'}</p>
  <div class="btns"><button class="pb main" id="wlAgain">다시 하기</button><button class="pb" id="wlBack">${entry==='cave'?'동굴로':'광장으로'}</button></div>`,p=>{p.querySelector('#wlAgain').onclick=()=>{closePanel();stop(true);start(null)};p.querySelector('#wlBack').onclick=()=>{closePanel();stop()}});return}
 const r=[...S.list].sort((a,b)=>(b.score-a.score)||((b.outT||999)-(a.outT||999))),i=r.indexOf(S.me);if(i===0&&G.recAdd)0;if(G.earn)G.earn('wall',i+1,r.length,S.score,{wp:S.pts});
 openPanel('wlres','모찌 벽 통과',`<p class="txt" style="font-size:24px;text-align:center;color:#ffe08a;margin:4px 0">${i===0?'1등!':`${i+1}등`} · ${S.pts}점</p><div class="rcres">${r.map((q,k)=>`<div class="q"><b>${k+1}등</b> ${esc(q.name)}${q.me?' (나)':''}<span style="float:right">${q.score}점</span></div>`).join('')}</div>
 <div class="btns"><button class="pb main" id="wlBack">${entry==='cave'?'동굴로':'광장으로'}</button></div>`,p=>{p.querySelector('#wlBack').onclick=()=>{closePanel();stop()}})}
// ---------------- 온라인 ----------------
function peer(p){const s=p.presence||{},a=s.wl;if(!a)return;let q=S.list.find(o=>o.id===p.peer);
 if(!q){q={id:p.peer,name:'',score:0,alive:true,remote:true};S.list.push(q)}q.name=cleanNick(s.n)||'모찌';q.score=Math.max(0,a.s|0);if(a.a===0&&q.alive){q.alive=false;q.outT=gt()}
 if(!R.host&&p.peer===R.hostPeer&&a.st&&!S.st)S.st=+a.st}
function mpTick(dt){S.me.score=S.pts;S.me.alive=S.alive;S.me.outT=S.outT;if(!R||!R.on)return;S.sendT=(S.sendT||0)-dt;if(S.sendT>0)return;S.sendT=.25;R.send({wl:{s:S.pts,a:S.alive?1:0,st:R.host?S.st:0}})}
// ---------------- 시작 · 끝 ----------------
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{const n=window.__wlSpeed||1;for(let i=0;i<n;i++)step(dt);draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function start(mp){cv=$('wlCv');cx=cv.getContext('2d');resShown=false;fromComp=isComp();
 const T=fromComp?G.comp.T:0,spd=fromComp?1+(G.Comp&&G.Comp.wallSpd?G.Comp.wallSpd(T,G.comp.promo):T*.045+(G.comp.promo?.04:0)):1,maxH=3;let best=0;try{best=+localStorage.getItem('mochi_wall_best2')||0}catch(e){}
 const me={id:mp?mp.me:'me',name:G.settings.nick||'모찌',me:true,score:0,alive:true};
 S={t:-3.5,st:0,walls:gen(mp?mp.sd:(Math.random()*1e9)|0,spd),wi:0,lane:1,lx:1,shape:'round',csx:1,csy:1,chT:-9,wob:0,hearts:maxH,maxH,score:0,pts:0,combo:0,maxCombo:0,close:0,hits:0,items:0,shield:0,slowT:0,slowOff:0,stage:1,banner:null,parts:[],flash:0,alive:true,over:false,fx:[],best,list:[me],me};
 R=mpRoom(mp,peer,id=>{S.list=S.list.filter(q=>q.id!==id||q.me)});if(mp&&mp.host)S.st=Date.now()+4000;setShape('round');
 $('app').classList.add('ing2','inwl');$('wallg').style.display='block';({VW,VH,d:dpr}=fitCanvas(cv));G.scene='wall';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){R&&R.leave();running=false;cancelAnimationFrame(raf);try{G.VS.hide()}catch(e){}if(restart)return;$('wallg').style.display='none';$('app').classList.remove('ing2','inwl');
 if(fromComp||entry!=='cave'){G.scene='plaza';if(G.mapId==='cave')goMap('plaza');const p=PLAZA.portals.find(q=>q.game===(fromComp?'comp':'wall'))||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}else backToCave(4)}
const LB=makeLobby({key:'wq',title:'모찌 벽 통과',solo:'혼자 하기 (최고 기록)',desc:`<p class="txt">벽이 다가와요! 벽에 뚫린 <b>구멍과 같은 모양</b>으로 모찌를 찌그러뜨리고, <b>같은 줄</b>로 옮겨서 통과해요.<br>모양: <b>동글 · 납작 · 길쭉 · 꼬마</b> 버튼 (PC: R · ↓ · ↑ · 스페이스) · 줄 옮기기: ◀ ▶ 버튼 (PC: ← →)<br>벽에 부딪치면 하트가 줄어요. 10개마다 단계가 올라가며 빨라져요.<br>연속으로 통과하면 <b>점수 ×2 ×3 ×4</b> · 닿기 직전에 바꾸면 <b>아슬아슬! 보너스</b><br>구멍 속 아이템: 🛡️ 방패(한 번 막기) · 🐢 느리게(3초) · ❤️ 하트 · 왼쪽 위에 <b>다음 벽</b>이 보여요</p>`,start});
addEventListener('resize',()=>{if(running)setTimeout(()=>{({VW,VH,d:dpr}=fitCanvas(cv))},60)});
const KEYS={arrowleft:()=>setLane(-1),a:()=>setLane(-1),arrowright:()=>setLane(1),d:()=>setLane(1),arrowup:()=>setShape('tall'),w:()=>setShape('tall'),arrowdown:()=>setShape('flat'),s:()=>setShape('flat'),' ':()=>setShape('tiny'),r:()=>setShape('round'),e:()=>setShape('round'),q:()=>setShape('round'),'1':()=>setShape('round'),'2':()=>setShape('flat'),'3':()=>setShape('tall'),'4':()=>setShape('tiny')};
addEventListener('keydown',e=>{if(!running||e.repeat)return;const f=KEYS[e.key.toLowerCase()];if(f){e.preventDefault();f()}});
document.querySelectorAll('#wlBtns [data-sh]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();setShape(b.dataset.sh)}));
$('wlL').addEventListener('pointerdown',e=>{e.preventDefault();setLane(-1)});$('wlR').addEventListener('pointerdown',e=>{e.preventDefault();setLane(1)});
// 화면 밀기: 좌우는 줄, 위는 길쭉, 아래는 납작
$('wlCv').addEventListener('pointerdown',e=>{sw={x:e.clientX,y:e.clientY}});$('wlCv').addEventListener('pointerup',e=>{if(!sw)return;let dx=e.clientX-sw.x,dy=e.clientY-sw.y;sw=null;if(G.rot){const k=dx;dx=dy;dy=-k}
 if(Math.max(Math.abs(dx),Math.abs(dy))<30)return;if(Math.abs(dx)>Math.abs(dy))setLane(dx>0?1:-1);else setShape(dy<0?'tall':'flat')});
$('wlExit').onclick=()=>showDialog('모찌 벽 통과 나가기',fromComp||entry!=='cave'?'광장으로 돌아갈까요?':'동굴로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
return{set entry(v){entry=v},start,stop,open:LB.open,step,setShape,setLane,gen,get state(){return S},get running(){return running}}})();
G.Wall=Wall;
G.on('enterGame',id=>{if(id==='wall'){Wall.entry=G.mapId==='cave'?'cave':'plaza';Wall.open()}});
