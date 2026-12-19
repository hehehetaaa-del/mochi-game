// =====================================================================
//  하늘색 포탈 · 모찌 테트리스 — 떨어지는 블록으로 줄을 꽉 채워 지워요!
//  혼자 하기 · 최고 기록 · 보관(홀드) · 다음 블록 3개 · 그림자 · 콤보 · 연속 테트리스
// =====================================================================
const Tetris=(()=>{
const W=10,H=20;
const SHAPES={I:[[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],O:[[1,1],[1,1]],T:[[0,1,0],[1,1,1],[0,0,0]],S:[[0,1,1],[1,1,0],[0,0,0]],Z:[[1,1,0],[0,1,1],[0,0,0]],J:[[1,0,0],[1,1,1],[0,0,0]],L:[[0,0,1],[1,1,1],[0,0,0]]};
const COL={I:'#5fe0ff',O:'#ffd23f',T:'#b07cff',S:'#6ee07a',Z:'#ff5e6e',J:'#4f8bff',L:'#ff9a3c'};
const KICK=[[0,0],[-1,0],[1,0],[0,-1],[-2,0],[2,0],[-1,-1],[1,-1]];
const LN=['','한 줄','두 줄','세 줄','테트리스!'];
let cv,cx,VW=0,VH=0,dpr=1,running=false,raf=0,last=0,S=null,sw=null,rep=null,resShown=false;
// ---------------- 블록 ----------------
const rot=(m,d)=>{const n=m.length,r=m.map(a=>a.slice());for(let y=0;y<n;y++)for(let x=0;x<n;x++)r[y][x]=d>0?m[n-1-x][y]:m[x][n-1-y];return r};
function bag(){const a=Object.keys(SHAPES);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function nextK(){while(S.q.length<5)S.q.push(...bag());return S.q.shift()}
function fits(m,px,py){for(let y=0;y<m.length;y++)for(let x=0;x<m.length;x++)if(m[y][x]){const X=px+x,Y=py+y;if(X<0||X>=W||Y>=H)return false;if(Y>=0&&S.b[Y][X])return false}return true}
function spawn(k){const m=SHAPES[k].map(a=>a.slice());const p={k,m,x:Math.floor((W-m.length)/2),y:k==='I'?-1:0};
 if(!fits(p.m,p.x,p.y)){p.y--;if(!fits(p.m,p.x,p.y)){S.cur=p;over();return}}S.cur=p;S.lockT=0;S.lockN=0;S.fallT=0;S.canHold=true}
function ghostY(){const p=S.cur;let y=p.y;while(fits(p.m,p.x,y+1))y++;return y}
// ---------------- 조작 ----------------
const ok=()=>S&&running&&!S.over&&S.cur&&!S.clr&&S.t>=0;
function touchLock(){if(S.lockN<15){S.lockT=0;S.lockN++}}
function move(d){if(!ok())return false;const p=S.cur;if(fits(p.m,p.x+d,p.y)){p.x+=d;touchLock();sfx(220,.03);return true}return false}
function rotate(d){if(!ok())return;const p=S.cur;if(p.k==='O')return;const m=rot(p.m,d);
 for(const [kx,ky] of (p.k==='I'?[[0,0],[-1,0],[1,0],[-2,0],[2,0],[0,-1],[0,-2]]:KICK))if(fits(m,p.x+kx,p.y+ky)){p.m=m;p.x+=kx;p.y+=ky;touchLock();S.wob=.15;sfx(440,.04);return}}
function soft(){if(!ok())return;const p=S.cur;if(fits(p.m,p.x,p.y+1)){p.y++;S.score+=1;S.fallT=0}}
function hard(){if(!ok())return;const p=S.cur,g=ghostY(),n=g-p.y;S.score+=n*2;p.y=g;S.shake=.18;S.trail={x:p.x,y0:g-n,y1:g,m:p.m,c:COL[p.k],t:0};sfx(150,.08);lock()}
function hold(){if(!ok()||!S.canHold)return;const k=S.cur.k;if(S.hold){const h=S.hold;S.hold=k;spawn(h)}else{S.hold=k;spawn(nextK())}S.canHold=false;sfx(600,.05)}
// ---------------- 고정 · 줄 지우기 ----------------
function lock(){const p=S.cur;let top=false;
 for(let y=0;y<p.m.length;y++)for(let x=0;x<p.m.length;x++)if(p.m[y][x]){const Y=p.y+y;if(Y<0)top=true;else S.b[Y][p.x+x]=p.k}
 S.cur=null;if(top){over();return}
 const full=[];for(let y=0;y<H;y++)if(S.b[y].every(c=>c))full.push(y);
 if(full.length){const n=full.length,lv=S.level;let add=[0,100,300,500,800][n]*lv;const b2b=n===4&&S.lastTetris;if(b2b)add=Math.round(add*1.5);
  S.combo++;if(S.combo>1)add+=50*(S.combo-1)*lv;S.lastTetris=n===4;S.score+=add;S.lines+=n;S.tetrises+=n===4?1:0;S.maxCombo=Math.max(S.maxCombo,S.combo);
  S.clr={rows:full,t:0};S.pop={s:(b2b?'연속 ':'')+LN[n]+(S.combo>1?` ${S.combo}콤보`:''),a:`+${add}`,t:0,big:n===4};
  for(const y of full)for(let x=0;x<W;x++)for(let k=0;k<2;k++)S.parts.push({gx:x+.5,gy:y+.5,vx:(Math.random()-.5)*14,vy:-Math.random()*10-2,t:0,c:COL[S.b[y][x]]||'#fff'});
  S.shake=n===4?.35:.12;if(G.vib)G.vib(n===4?[40,30,60]:25);
  [523,659,784,1047].slice(0,n).forEach((f,i)=>setTimeout(()=>sfx(f,.1),i*70));
  const nl=1+Math.floor(S.lines/10);if(nl>S.level){S.level=nl;S.banner={s:`레벨 ${nl}!`,t:0};setTimeout(()=>sfx(1320,.15),300)}}
 else{S.combo=0;sfx(180,.05);spawn(nextK())}}
function finishClear(){const rows=new Set(S.clr.rows);S.b=S.b.filter((r,y)=>!rows.has(y));while(S.b.length<H)S.b.unshift(Array(W).fill(0));S.clr=null;
 if(S.b.every(r=>r.every(c=>!c))){S.score+=2000*S.level;S.pop={s:'싹 비웠다!',a:`+${2000*S.level}`,t:0,big:true}}spawn(nextK())}
function over(){if(S.over)return;S.over=true;S.overT=0;sfx(110,.5);if(G.vib)G.vib([80,40,80]);setTimeout(results,1400)}
// ---------------- 진행 ----------------
const speed=()=>Math.max(.05,.85*Math.pow(.83,S.level-1));
function step(dt){S.t+=dt;S.shake=Math.max(0,S.shake-dt);S.wob=Math.max(0,S.wob-dt);
 for(const q of S.parts){q.t+=dt;q.gx+=q.vx*dt;q.gy+=q.vy*dt;q.vy+=30*dt}S.parts=S.parts.filter(q=>q.t<1);
 if(S.pop){S.pop.t+=dt;if(S.pop.t>1.4)S.pop=null}if(S.banner){S.banner.t+=dt;if(S.banner.t>1.6)S.banner=null}if(S.trail){S.trail.t+=dt;if(S.trail.t>.25)S.trail=null}
 if(S.over){S.overT+=dt;return}if(S.t<0)return;
 if(S.clr){S.clr.t+=dt;if(S.clr.t>=.28)finishClear();return}
 if(!S.cur)return;const p=S.cur;
 if(fits(p.m,p.x,p.y+1)){S.lockT=0;S.fallT+=dt;const sp=speed();while(S.fallT>=sp&&fits(p.m,p.x,p.y+1)){S.fallT-=sp;p.y++}}
 else{S.lockT+=dt;if(S.lockT>=.5)lock()}}
let ac=null;function sfx(f,len){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),gn=ac.createGain();o.type='square';o.frequency.setValueAtTime(f,t);gn.gain.setValueAtTime(.04,t);gn.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(gn);gn.connect(ac.destination);o.start(t);o.stop(t+len+.02)}catch(e){}}
// ---------------- 그리기 ----------------
function txt(s,x,y,size,c,al){cx.textAlign=al||'center';cx.font=`700 ${size}px Galmuri11,system-ui,sans-serif`;cx.lineWidth=Math.max(3,size/5);cx.strokeStyle='#14162c';cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
function geo(){const sat=window.__sat||0,port=VH>VW*1.1,bottom=port?150:16,top=(port?108:54)+sat;
 const cs=Math.max(8,Math.floor(Math.min((VH-top-bottom)/H,port?(VW-24)/16:(VW-260)/W)));const bw=cs*W,bh=cs*H;return{cs,bw,bh,bx:Math.round((VW-bw)/2),by:top,port}}
function cell(x,y,cs,c,a){cx.globalAlpha=a==null?1:a;cx.fillStyle=c;cx.fillRect(x,y,cs,cs);cx.fillStyle='rgba(255,255,255,.35)';cx.fillRect(x,y,cs,Math.max(2,cs*.16));cx.fillRect(x,y,Math.max(2,cs*.16),cs);
 cx.fillStyle='rgba(0,0,0,.28)';cx.fillRect(x,y+cs-Math.max(2,cs*.16),cs,Math.max(2,cs*.16));cx.fillRect(x+cs-Math.max(2,cs*.16),y,Math.max(2,cs*.16),cs);
 if(cs>=14){cx.fillStyle='rgba(20,22,44,.55)';const e=Math.max(1.5,cs*.09);cx.fillRect(x+cs*.3,y+cs*.42,e,e*1.4);cx.fillRect(x+cs*.62,y+cs*.42,e,e*1.4)}cx.globalAlpha=1}
function mini(k,x,y,cs){if(!k)return;const m=SHAPES[k];let minx=9,maxx=-1,miny=9,maxy=-1;m.forEach((r,yy)=>r.forEach((v,xx)=>{if(v){minx=Math.min(minx,xx);maxx=Math.max(maxx,xx);miny=Math.min(miny,yy);maxy=Math.max(maxy,yy)}}));
 const w=(maxx-minx+1)*cs,h=(maxy-miny+1)*cs;m.forEach((r,yy)=>r.forEach((v,xx)=>{if(v)cell(x-w/2+(xx-minx)*cs,y-h/2+(yy-miny)*cs,cs,COL[k],S.canHold||y!==S._hy?1:.4)}))}
function draw(){const g=geo(),{cs,bx,by,bw,bh}=g,T=performance.now()/1000,sh=S.shake?(Math.random()-.5)*12*S.shake:0;
 cx.setTransform(dpr,0,0,dpr,dpr*sh,dpr*Math.abs(sh)*.5);
 const lv=(S.level-1)%6,BG=[['#141030','#2a1f5c'],['#0c1d33','#18406a'],['#2a0c28','#5a1d52'],['#0b2a1e','#175a3c'],['#2e1f0a','#5e421c'],['#1e0a0a','#5a1a1a']][lv];
 const gr=cx.createLinearGradient(0,0,0,VH);gr.addColorStop(0,BG[0]);gr.addColorStop(1,BG[1]);cx.fillStyle=gr;cx.fillRect(-20,-20,VW+40,VH+40);
 for(let i=0;i<30;i++){const x=(i*97.3)%VW,y=((i*53.1)+T*(8+i%5*4))%VH;cx.globalAlpha=.25;cx.fillStyle='#fff';cx.fillRect(x,y,2,2)}cx.globalAlpha=1;
 // 판
 cx.fillStyle='rgba(8,8,22,.82)';cx.fillRect(bx-4,by-4,bw+8,bh+8);cx.strokeStyle='#9fe0ff';cx.lineWidth=2;cx.strokeRect(bx-4,by-4,bw+8,bh+8);
 cx.strokeStyle='rgba(255,255,255,.05)';cx.lineWidth=1;for(let x=1;x<W;x++){cx.beginPath();cx.moveTo(bx+x*cs+.5,by);cx.lineTo(bx+x*cs+.5,by+bh);cx.stroke()}for(let y=1;y<H;y++){cx.beginPath();cx.moveTo(bx,by+y*cs+.5);cx.lineTo(bx+bw,by+y*cs+.5);cx.stroke()}
 const clr=S.clr&&new Set(S.clr.rows);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=S.b[y][x];if(!c)continue;if(clr&&clr.has(y)){const f=S.clr.t/.28;cell(bx+x*cs,by+y*cs,cs,Math.floor(S.clr.t*30)%2?'#ffffff':COL[c],1-f*.8)}else cell(bx+x*cs,by+y*cs,cs,S.over?'#55566a':COL[c])}
 if(S.trail){const tr=S.trail,a=.35*(1-tr.t/.25);for(let y=0;y<tr.m.length;y++)for(let x=0;x<tr.m.length;x++)if(tr.m[y][x]){cx.globalAlpha=a;cx.fillStyle=tr.c;cx.fillRect(bx+(tr.x+x)*cs+cs*.2,by+(tr.y0+y)*cs,cs*.6,(tr.y1-tr.y0)*cs);cx.globalAlpha=1}}
 if(S.cur&&!S.over){const p=S.cur,gy=ghostY();
  for(let y=0;y<p.m.length;y++)for(let x=0;x<p.m.length;x++)if(p.m[y][x]&&gy+y>=0){cx.strokeStyle=COL[p.k];cx.globalAlpha=.55;cx.lineWidth=2;cx.strokeRect(bx+(p.x+x)*cs+2,by+(gy+y)*cs+2,cs-4,cs-4);cx.globalAlpha=.12;cx.fillStyle=COL[p.k];cx.fillRect(bx+(p.x+x)*cs,by+(gy+y)*cs,cs,cs);cx.globalAlpha=1}
  const lk=S.lockT>0?.75+.25*Math.cos(S.lockT*20):1;for(let y=0;y<p.m.length;y++)for(let x=0;x<p.m.length;x++)if(p.m[y][x]&&p.y+y>=0)cell(bx+(p.x+x)*cs,by+(p.y+y)*cs,cs,COL[p.k],lk)}
 for(const q of S.parts){cx.globalAlpha=Math.max(0,1-q.t);cx.fillStyle=q.c;cx.fillRect(bx+q.gx*cs-3,by+q.gy*cs-3,6,6)}cx.globalAlpha=1;
 // 옆 칸: 보관 · 다음
 const side=g.port?cs*2.8:Math.max(56,cs*3.6),mc=Math.max(7,Math.round(cs*(g.port?.55:.7)));let hx,hy,nx,ny;
 if(g.port){hx=bx-side/2-6;hy=by+18;nx=bx+bw+side/2+6;ny=by+18}else{hx=bx-side/2-16;hy=by+30;nx=bx+bw+side/2+16;ny=by+30}
 const box=(x,y,h,lab)=>{cx.fillStyle='rgba(14,20,40,.8)';cx.fillRect(x-side/2,y-18,side,h);txt(lab,x,y-4,10,'#c9b8ff')};
 box(hx,hy,side*.8+20,'보관');S._hy=hy+side*.4+4;mini(S.hold,hx,S._hy,mc);
 box(nx,ny,side*1.9+26,'다음');S.q.slice(0,3).forEach((k,i)=>{const sc2=i===0?mc:Math.round(mc*.75);const yy=ny+side*.36+4+i*side*.58;cx.globalAlpha=i?0.8:1;mini(k,nx,yy,sc2);cx.globalAlpha=1});
 // 점수
 const sx=g.port?bx+bw/2:hx,sy=g.port?by+bh+22:hy+side*.8+46;
 if(g.port){txt(`${S.score}점`,sx,sy,18,'#ffe08a');txt(`레벨 ${S.level} · ${S.lines}줄${S.best?` · 최고 ${S.best}`:''}`,sx,sy+18,11,'#ffffff')}
 else{cx.fillStyle='rgba(14,20,40,.8)';cx.fillRect(hx-side/2,sy-16,side,96);txt('점수',hx,sy,10,'#c9b8ff');txt(String(S.score),hx,sy+18,14,'#ffe08a');txt(`레벨 ${S.level}`,hx,sy+40,11,'#ffffff');txt(`${S.lines}줄`,hx,sy+56,11,'#ffffff');if(S.best)txt(`최고 ${S.best}`,hx,sy+74,10,'#c9b8ff')}
 if(S.combo>1&&!S.over)txt(`${S.combo}콤보`,bx+bw/2,by+18,14,'#ff9af0');
 if(S.pop){const p=S.pop,a=p.t>1?Math.max(0,(1.4-p.t)/.4):1,k=1+Math.max(0,.15-p.t)*3;cx.globalAlpha=a;txt(p.s,bx+bw/2,by+bh*.38-p.t*14,Math.round((p.big?26:18)*k),p.big?'#5fe0ff':'#ffe08a');txt(p.a,bx+bw/2,by+bh*.38+22-p.t*14,14,'#ffffff');cx.globalAlpha=1}
 if(S.banner){const b=S.banner,a=b.t<.2?b.t/.2:b.t>1.2?Math.max(0,(1.6-b.t)/.4):1;cx.globalAlpha=a;txt(b.s,bx+bw/2,by+bh*.2,28,'#ffd23f');txt('더 빨라져요!',bx+bw/2,by+bh*.2+22,12,'#ffffff');cx.globalAlpha=1}
 if(S.t<0){const n=Math.ceil(-S.t);txt(String(n),bx+bw/2,by+bh*.45,56,'#ffe08a')}
 if(S.over)txt('끝!',bx+bw/2,by+bh*.45,44,'#ffe08a')}
// ---------------- 결과 ----------------
function results(){if(resShown||!running)return;resShown=true;const nb=S.score>(S.best||0);
 if(S.score>0&&G.rec)G.rec('tetris',S.score);if(nb)try{localStorage.setItem('mochi_tetris_best',String(S.score))}catch(e){}if(S.lines>=3&&G.earn)G.earn('tetris',1,1,S.lines);
 openPanel('ttres','모찌 테트리스',`<p class="txt" style="font-size:24px;text-align:center;color:#ffe08a;margin:4px 0">${S.score}점!${nb&&S.score>0?' · 최고 기록!':''}</p><p class="txt" style="text-align:center">레벨 ${S.level} · ${S.lines}줄 지움 · 테트리스 ${S.tetrises}번 · 최고 ${S.maxCombo}콤보<br>최고 기록 ${Math.max(S.best||0,S.score)}점${S.lines<3?'<br><small>3줄 이상 지우면 코인을 받아요</small>':''}</p>
 <div class="btns"><button class="pb main" id="ttAgain">다시 하기</button><button class="pb" id="ttBack">광장으로</button></div>`,p=>{p.querySelector('#ttAgain').onclick=()=>{closePanel();stop(true);start()};p.querySelector('#ttBack').onclick=()=>{closePanel();stop()}})}
// ---------------- 시작 · 끝 ----------------
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{if(panelKind!=='dlg'){const n=window.__ttSpeed||1;for(let i=0;i<n;i++)step(dt)}draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function start(){cv=$('ttCv');cx=cv.getContext('2d');resShown=false;let best=0;try{best=+localStorage.getItem('mochi_tetris_best')||0}catch(e){}
 S={t:-2.5,b:Array.from({length:H},()=>Array(W).fill(0)),q:[],cur:null,hold:null,canHold:true,score:0,lines:0,level:1,combo:0,maxCombo:0,tetrises:0,lastTetris:false,fallT:0,lockT:0,lockN:0,shake:0,wob:0,parts:[],pop:null,banner:null,clr:null,trail:null,over:false,best};
 spawn(nextK());$('app').classList.add('ing2','intt');$('tetrisg').style.display='block';({VW,VH,d:dpr}=fitCanvas(cv));G.scene='tetris';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){running=false;cancelAnimationFrame(raf);repStop();if(restart)return;$('tetrisg').style.display='none';$('app').classList.remove('ing2','intt');
 G.scene='plaza';if(G.mapId!=='plaza'&&typeof goMap==='function')goMap('plaza');const p=PLAZA.portals.find(q=>q.game==='tetris')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
function open(){let best=0;try{best=+localStorage.getItem('mochi_tetris_best')||0}catch(e){}
 openPanel('ttlobby','모찌 테트리스',`<p class="txt">떨어지는 블록을 돌리고 옮겨서 <b>가로 한 줄을 꽉 채우면</b> 사라져요! 4줄을 한 번에 지우면 <b>테트리스!</b><br>
 ◀ ▶ 옮기기 · ⟳ 돌리기 · ▼ 천천히 내리기 · ⤓ 바로 떨어뜨리기 · 보관 (블록 하나 맡겨 두기)<br>PC: ← → · ↑/X 돌리기 · Z 반대로 · ↓ · 스페이스 · C 보관<br>화면을 톡 누르면 돌리고, 아래로 휙 밀면 바로 떨어져요.</p>
 <p class="txt" style="text-align:center;color:#ffe08a">최고 기록 ${best}점</p><div class="btns"><button class="pb main" id="ttGo">시작!</button><button class="pb" data-close>닫기</button></div>`,p=>{p.querySelector('#ttGo').onclick=()=>{closePanel();start()}})}
// 버튼: 누르고 있으면 계속
function repStop(){if(rep){clearTimeout(rep.a);clearInterval(rep.b);rep=null}}
function repBtn(id,fn,fast){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();repStop();fn();if(!fast)return;rep={a:setTimeout(()=>{rep&&(rep.b=setInterval(fn,fast))},170)}});
 for(const ev of ['pointerup','pointercancel','pointerleave'])b.addEventListener(ev,repStop)}
repBtn('ttL',()=>move(-1),55);repBtn('ttR',()=>move(1),55);repBtn('ttD',soft,40);repBtn('ttRot',()=>rotate(1));repBtn('ttDrop',hard);repBtn('ttHold',hold);
addEventListener('resize',()=>{if(running)setTimeout(()=>{({VW,VH,d:dpr}=fitCanvas(cv))},60)});
const KEYS={arrowleft:()=>move(-1),arrowright:()=>move(1),arrowdown:soft,arrowup:()=>rotate(1),x:()=>rotate(1),z:()=>rotate(-1),' ':hard,c:hold,shift:hold,a:()=>move(-1),d:()=>move(1),s:soft,w:()=>rotate(1)};
addEventListener('keydown',e=>{if(!running||panelKind)return;const k=e.key.toLowerCase(),f=KEYS[k];if(!f)return;if(e.repeat&&!['arrowleft','arrowright','arrowdown','a','d','s'].includes(k))return;e.preventDefault();f()});
// 화면: 톡 = 돌리기 · 좌우로 끌기 = 옮기기 · 아래로 휙 = 바로 떨어뜨리기
$('ttCv').addEventListener('pointerdown',e=>{const p=ptIn(cv,e);sw={x:p.x,y:p.y,ox:p.x,t:performance.now(),moved:false}});
$('ttCv').addEventListener('pointermove',e=>{if(!sw||!S)return;const p=ptIn(cv,e),cs=geo().cs;while(p.x-sw.ox>cs*.9){sw.ox+=cs*.9;move(1);sw.moved=true}while(sw.ox-p.x>cs*.9){sw.ox-=cs*.9;move(-1);sw.moved=true}});
$('ttCv').addEventListener('pointerup',e=>{if(!sw)return;const p=ptIn(cv,e),dy=p.y-sw.y,dx=p.x-sw.x,dt=performance.now()-sw.t;const m=sw.moved;sw=null;if(m)return;
 if(dy>50&&dy>Math.abs(dx)*1.5&&dt<400)hard();else if(Math.abs(dx)<12&&Math.abs(dy)<12)rotate(1)});
$('ttExit').onclick=()=>showDialog('모찌 테트리스 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
return{start,stop,open,step,move,rotate,soft,hard,hold,get state(){return S},get running(){return running},_set(b){S.b=b}}})();
G.Tetris=Tetris;
G.on('enterGame',id=>{if(id==='tetris')Tetris.open()});
