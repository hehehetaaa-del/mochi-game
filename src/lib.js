const rnd=(a,b)=>a+Math.random()*(b-a);
const randInt=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const seedOf=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h};
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};
function distSeg(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=clamp(t,0,1);return Math.hypot(px-ax-t*dx,py-ay-t*dy)}
function shade(hex,amt){const n=parseInt(hex.slice(1),16);return `rgb(${clamp((n>>16)+amt,0,255)},${clamp((n>>8&255)+amt,0,255)},${clamp((n&255)+amt,0,255)})`}
function hexA(h,a){if(h[0]!=='#')return h;if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1,7),16);return `rgba(${n>>16},${n>>8&255},${n&255},${clamp(a,0,1)})`}
const hash=(x,y)=>((x*73856093)^(y*19349663))>>>0;
const T={GRASS:0,GRASS2:1,PATH:2,TREE:3,WATER:4,HOUSE:5,FLOWER:6,FENCE:7,SAND:8,ROCK:9,PLAZA:10,CROP:11,BUSH:12};
const SOLID=new Set([T.TREE,T.WATER,T.HOUSE,T.FENCE,T.ROCK,T.BUSH]);
const tset=(m,x,y,t)=>{if(x>=0&&y>=0&&x<m.w&&y<m.h)m.tiles[y*m.w+x]=t};
const tget=(m,x,y)=>(x<0||y<0||x>=m.w||y>=m.h)?T.TREE:m.tiles[y*m.w+x];
function fillRect(m,x0,y0,w,h,t){for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)tset(m,x,y,t)}
function fillEll(m,cx,cy,rx,ry,t,ring){for(let y=Math.floor(cy-ry*1.4);y<=cy+ry*1.4;y++)for(let x=Math.floor(cx-rx*1.4);x<=cx+rx*1.4;x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1)tset(m,x,y,t);else if(ring!=null&&d<=1.7&&tget(m,x,y)!==t&&x>1&&y>1&&x<m.w-2&&y<m.h-2)tset(m,x,y,ring)}}
function border(m,n){for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(x<n||y<n||x>=m.w-n||y>=m.h-n)tset(m,x,y,T.TREE)}
function patches(m,rng,n){for(let i=0;i<n;i++){const cx=rng()*m.w,cy=rng()*m.h,rx=2+rng()*6,ry=2+rng()*4;for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1&&tget(m,x,y)===T.GRASS)tset(m,x,y,T.GRASS2)}}
const isGround=t=>t===T.GRASS||t===T.GRASS2;

function addHouse(m,h){m.houses.push(h);fillRect(m,h.x,h.y,h.w,h.h,T.HOUSE);h.door={x:h.x+Math.floor(h.w/2),y:h.y+h.h};tset(m,h.door.x,h.door.y,T.PATH);return h}
function addNpc(m,n){n.x=(n.tx+.5)*TILE;n.y=(n.ty+.85)*TILE;n.hx=n.x;n.hy=n.y;m.npcs.push(n);return n}

function randI(rng,a,b){return Math.floor(a+rng()*(b-a+1))}

function solidAt(px,py){const m=G.map;if(m.walk){const x=Math.floor(px/m.walkC),y=Math.floor(py/m.walkC);return x<0||y<0||x>=m.walkW||y>=m.walkH||!m.walk[y*m.walkW+x]}return SOLID.has(tget(m,Math.floor(px/TILE),Math.floor(py/TILE)))}
const blocked=(x,y,r)=>solidAt(x-r,y-r)||solidAt(x+r,y-r)||solidAt(x-r,y+r)||solidAt(x+r,y+r);
function moveEnt(e,dx,dy,r){const ox=e.x,oy=e.y;if(!blocked(e.x+dx,e.y,r))e.x+=dx;if(!blocked(e.x,e.y+dy,r))e.y+=dy;
 const L=Math.hypot(dx,dy);if(!L||Math.hypot(e.x-ox,e.y-oy)>L*.3)return;
 // 모서리에 걸리면 살짝 옆으로 미끄러지기
 for(const a of [.6,-.6,1.1,-1.1]){const c=Math.cos(a),s=Math.sin(a),nx=(dx*c-dy*s)*.8,ny=(dx*s+dy*c)*.8;if(!blocked(e.x+nx,e.y+ny,r)){e.x+=nx;e.y+=ny;return}}}

// ---------------- 이펙트 ----------------
const projs=[],fx=[],floats=[];
const floatText=(x,y,text,col,big)=>floats.push({x,y,text,col,t:0,big});
let toastTimer=0;
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('on'),2400)}

// =====================================================================
//  전투
// =====================================================================
const panel=$('panel');let panelKind=null;
function openPanel(kind,title,html,bind){panelKind=kind;panel.dataset.k=kind;panel.innerHTML=`<div class="ph"><h3></h3><button class="x" data-close aria-label="닫기">✕</button></div>${html}`;panel.querySelector('h3').textContent=title;
 panel.style.display='block';panel.scrollTop=0;G.paused=true;atkHeld=false;panel.querySelector('[data-close]').onclick=closePanel;if(bind)bind(panel)}
function closePanel(){panel.style.display='none';G.paused=false;panelKind=null;save(true)}
function showDialog(title,text,btns){openPanel('dlg',title,`<p class="txt"></p><div class="btns"></div>`,p=>{p.querySelector('.txt').textContent=text;const box=p.querySelector('.btns');
 btns.forEach(b=>{const el=document.createElement('button');el.className='pb'+(b.main?' main':'')+(b.red?' red':'');el.textContent=b.label;if(b.sub){const s=document.createElement('small');s.textContent=b.sub;s.style.whiteSpace='pre-line';el.appendChild(s)}
  el.onclick=()=>{closePanel();if(b.fn)b.fn()};box.appendChild(el)})})}

function toggleFull(){const d=document,el=d.documentElement,fs=d.fullscreenElement||d.webkitFullscreenElement;
 try{if(fs){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}const req=el.requestFullscreen||el.webkitRequestFullscreen;if(!req)throw 0;
  const r=req.call(el);if(r&&r.then)r.then(()=>setOrient(G.settings.orient)).catch(fsFail)}catch(e){fsFail()}}
function fsFail(){toast('이 화면에선 전체 화면을 쓸 수 없어요. 파일을 브라우저로 직접 열거나, 아이폰은 공유 → 홈 화면에 추가로 열어 보세요')}
function setOrient(o){G.settings.orient=o;const so=screen.orientation;
 try{if(so&&so.lock&&o!=='auto'&&(document.fullscreenElement||document.webkitFullscreenElement))so.lock(o==='land'?'landscape':'portrait').catch(()=>{});else if(so&&so.unlock&&o==='auto')so.unlock()}catch(e){}
 layout();save(true)}
// 화면을 90도 돌린 가로 모드에서는 브라우저가 손가락 스크롤을 못 따라가요 → 손가락 움직임을 돌려서 직접 스크롤해요 (관성 포함)
(()=>{let T=null,fl=0,blockClick=0;
 const canS=(e,ax)=>{const cs=getComputedStyle(e),ov=ax==='y'?cs.overflowY:cs.overflowX;return(ov==='auto'||ov==='scroll')&&(ax==='y'?e.scrollHeight>e.clientHeight+1:e.scrollWidth>e.clientWidth+1)};
 const find=(el,ax)=>{for(let e=el;e&&e!==document.body;e=e.parentElement)if(e.nodeType===1&&canS(e,ax))return e;return null};
 const loc=(t)=>({x:t.clientY,y:-t.clientX});// 화면 → 돌린 화면 좌표 (시계 방향 90도)
 addEventListener('touchstart',e=>{if(!G.rot||e.touches.length!==1){T=null;return}const t=e.target;if(t&&t.closest&&t.closest('input[type=range],canvas'))return;cancelAnimationFrame(fl);
  const p=loc(e.touches[0]);T={el:t,x:p.x,y:p.y,sx:p.x,sy:p.y,tgt:null,ax:null,v:0,lt:performance.now(),moved:false}},{passive:true,capture:true});
 addEventListener('touchmove',e=>{if(!T||!G.rot)return;const p=loc(e.touches[0]),dx=p.x-T.x,dy=p.y-T.y;
  if(!T.ax){if(Math.hypot(p.x-T.sx,p.y-T.sy)<6)return;T.ax=Math.abs(p.y-T.sy)>=Math.abs(p.x-T.sx)?'y':'x';T.tgt=find(T.el,T.ax);T.moved=true}
  if(!T.tgt)return;e.preventDefault();const d=T.ax==='y'?dy:dx;if(T.ax==='y')T.tgt.scrollTop-=d;else T.tgt.scrollLeft-=d;
  const n=performance.now(),dt=Math.max(1,n-T.lt);T.v=T.v*.6+(-d/dt)*.4;T.lt=n;T.x=p.x;T.y=p.y},{passive:false,capture:true});
 addEventListener('touchend',()=>{if(!T)return;const t=T;T=null;if(t.moved){blockClick=performance.now()}if(!t.tgt||Math.abs(t.v)<.05)return;let v=t.v*16,last=performance.now();
  const step=()=>{const n=performance.now(),k=(n-last)/16;last=n;if(t.ax==='y')t.tgt.scrollTop+=v*k;else t.tgt.scrollLeft+=v*k;v*=Math.pow(.94,k);if(Math.abs(v)>.3)fl=requestAnimationFrame(step)};fl=requestAnimationFrame(step)},{capture:true});
 // 돌린 화면의 슬라이더(음악 크기·효과음·터치 감도): 손가락 위치를 돌려서 값을 직접 맞춰요
 let RG=null;const setR=t=>{const r=RG.getBoundingClientRect(),f=Math.max(0,Math.min(1,(t.clientY-r.top)/Math.max(1,r.height))),mn=+RG.min||0,mx=RG.max===''?100:+RG.max,st=+RG.step||1;
  const v=Math.max(mn,Math.min(mx,mn+Math.round(f*(mx-mn)/st)*st));if(String(v)!==RG.value){RG.value=v;RG.dispatchEvent(new Event('input',{bubbles:true}))}};
 addEventListener('touchstart',e=>{if(!G.rot||e.touches.length!==1)return;const r=e.target&&e.target.closest&&e.target.closest('input[type=range]');if(!r||r.disabled)return;e.preventDefault();RG=r;setR(e.touches[0])},{passive:false,capture:true});
 addEventListener('touchmove',e=>{if(!RG)return;e.preventDefault();setR(e.touches[0])},{passive:false,capture:true});
 const endR=()=>{if(!RG)return;const r=RG;RG=null;r.dispatchEvent(new Event('change',{bubbles:true}))};addEventListener('touchend',endR,{capture:true});addEventListener('touchcancel',endR,{capture:true});
 // 쓸어 넘긴 뒤 손을 뗄 때 버튼이 눌리지 않게
 addEventListener('click',e=>{if(G.rot&&performance.now()-blockClick<250){e.stopPropagation();e.preventDefault()}},true)})();
const cv=$('c');let ctx=cv.getContext('2d');const ov=$('ov'),octx=ov.getContext('2d');let VW=0,VH=0;const cam={x:0,y:0};
function layout(){const ww=innerWidth,wh=innerHeight,o=G.settings.orient,app=$('app');const rot=(o==='land'&&wh>ww)||(o==='port'&&ww>wh);G.rot=rot;
 VW=rot?wh:ww;VH=rot?ww:wh;app.classList.toggle('port',VH>VW);app.style.width=VW+'px';app.style.height=VH+'px';app.style.transform=rot?`translateX(${ww}px) rotate(90deg)`:'';
 const PX=1/G.dpr(2);G.cpx=PX;cv.width=Math.ceil(VW/PX);cv.height=Math.ceil(VH/PX);cv.style.width=VW+'px';cv.style.height=VH+'px';ctx.setTransform(1/PX,0,0,1/PX,0,0);ctx.imageSmoothingEnabled=true;
 const dpr=G.dpr(2);G.odpr=dpr;ov.width=Math.round(VW*dpr);ov.height=Math.round(VH*dpr);ov.style.width=VW+'px';ov.style.height=VH+'px'}
addEventListener('resize',layout);addEventListener('orientationchange',()=>setTimeout(layout,200));
const ell=(x,y,rx,ry)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2)};
function pill(x,y,w,h){const r=h/2;ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.arc(x+w-r,y+r,r,-Math.PI/2,Math.PI/2);ctx.lineTo(x+r,y+h);ctx.arc(x+r,y+r,r,Math.PI/2,Math.PI*1.5);ctx.closePath()}
function tag(...a){G.labels.push(['tag',...a])}
// 경쟁전 랭크 (이름 옆 작은 배지)
const RANK_N=['브론즈','실버','골드','다이아','신화','전설','마스터','프로'],RANK_C=[['#a0622a','#ffe2c4'],['#7d8794','#ffffff'],['#c99a00','#fff6c4'],['#1f9fc4','#e8fbff'],['#7a3ac8','#f3e6ff'],['#d0621a','#fff0e0'],['#c4204a','#ffe6ec'],['#20202a','#ffd23f']];
try{G.RANK_N=RANK_N;G.RANK_C=RANK_C}catch(e){}
// 랭크가 높을수록 화려해져요: 실버 광택 → 골드 빛 → 다이아 보석 → 신화 오라 → 전설 불꽃 → 마스터 왕관 → 프로 무지개
function rkStar(cx,cy,r,col){ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}ctx.closePath();ctx.fill()}
function rkGem(cx,cy,r,c1,c2){ctx.fillStyle=c1;ctx.beginPath();ctx.moveTo(cx,cy-r);ctx.lineTo(cx+r*.8,cy-r*.2);ctx.lineTo(cx,cy+r);ctx.lineTo(cx-r*.8,cy-r*.2);ctx.closePath();ctx.fill();ctx.fillStyle=c2;ctx.beginPath();ctx.moveTo(cx,cy-r);ctx.lineTo(cx+r*.3,cy-r*.2);ctx.lineTo(cx,cy+r*.5);ctx.lineTo(cx-r*.3,cy-r*.2);ctx.closePath();ctx.fill()}
function rkCrown(cx,cy,s,col){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(cx-s,cy+s*.6);ctx.lineTo(cx-s,cy-s*.4);ctx.lineTo(cx-s*.5,cy+s*.05);ctx.lineTo(cx,cy-s*.7);ctx.lineTo(cx+s*.5,cy+s*.05);ctx.lineTo(cx+s,cy-s*.4);ctx.lineTo(cx+s,cy+s*.6);ctx.closePath();ctx.fill();ctx.fillStyle='#ff3a5a';ctx.fillRect(cx-1,cy+s*.05,2,2)}
function rkNow(t,name,x,y,font){if(!(t>=0&&t<8))return;const T=performance.now()/1000;ctx.font=font||'600 10.5px Galmuri11,system-ui,sans-serif';const tw=ctx.measureText(name).width;
 ctx.font='800 9px Galmuri11,system-ui,sans-serif';const s=RANK_N[t],ic=t>=3?11:t===2?9:0,w=Math.round(ctx.measureText(s).width+8+ic),h=t>=5?16:14,bx=Math.round(x+tw/2+9),by=Math.round(y)+1-(h-14)/2,cy=by+h/2;
 ctx.save();
 // 바깥 빛 (다이아부터)
 if(t>=2){const pul=t>=4?(.65+.35*Math.sin(T*3)):1,col=['','','255,210,60','90,220,255','190,90,255','255,110,30','255,40,80',''][t];
  ctx.shadowBlur=(t>=4?10:6)*pul+(t-2)*1.5;ctx.shadowColor=t===7?`hsl(${(T*120)%360},100%,60%)`:`rgba(${col},${.9*pul})`}
 // 몸통 색
 let fill=RANK_C[t][0];
 if(t===1){const g=ctx.createLinearGradient(bx,by,bx,by+h);g.addColorStop(0,'#e9eef6');g.addColorStop(.5,'#a3adbb');g.addColorStop(1,'#7d8794');fill=g}
 if(t===2){const g=ctx.createLinearGradient(bx,by,bx,by+h);g.addColorStop(0,'#fff3a8');g.addColorStop(.5,'#e6b400');g.addColorStop(1,'#a87a00');fill=g}
 if(t===3){const g=ctx.createLinearGradient(bx,by,bx+w,by+h);g.addColorStop(0,'#bff6ff');g.addColorStop(.5,'#2fb8e6');g.addColorStop(1,'#1460b0');fill=g}
 if(t===4){const g=ctx.createLinearGradient(bx,by,bx+w,by+h);g.addColorStop(0,'#f0b8ff');g.addColorStop(.5,'#9a3ad8');g.addColorStop(1,'#4a1680');fill=g}
 if(t===5){const g=ctx.createLinearGradient(bx,by+h,bx,by),k=Math.sin(T*9)*.08;g.addColorStop(0,'#ffe066');g.addColorStop(.45+k,'#ff7a1a');g.addColorStop(1,'#c41e10');fill=g}
 if(t===6){const g=ctx.createLinearGradient(bx,by,bx,by+h);g.addColorStop(0,'#ff4d6d');g.addColorStop(.6,'#8a0a28');g.addColorStop(1,'#3a0412');fill=g}
 if(t===7){const g=ctx.createLinearGradient(bx,by,bx+w,by);for(let i=0;i<=6;i++)g.addColorStop(i/6,`hsl(${(T*90+i*60)%360},95%,58%)`);fill=g}
 if(t===0){ctx.fillStyle='rgba(8,8,20,.55)';ctx.fillRect(bx,by+2,w,h)}
 ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect?ctx.roundRect(bx,by,w,h,t>=3?4:2):ctx.rect(bx,by,w,h);ctx.fill();ctx.shadowBlur=0;
 // 지나가는 광택 (실버부터)
 if(t>=1){const sx=bx-10+((T*(t>=5?70:45))%(w+30));ctx.save();ctx.beginPath();ctx.rect(bx,by,w,h);ctx.clip();const g=ctx.createLinearGradient(sx,0,sx+10,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(sx,by,10,h);ctx.restore()}
 // 테두리
 if(t>=6){ctx.strokeStyle='#ffd23f';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect?ctx.roundRect(bx+.5,by+.5,w-1,h-1,4):ctx.rect(bx+.5,by+.5,w-1,h-1);ctx.stroke()}
 else if(t>=3){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect?ctx.roundRect(bx+.5,by+.5,w-1,h-1,4):ctx.rect(bx+.5,by+.5,w-1,h-1);ctx.stroke()}
 // 아이콘
 const ix=bx+4+ic/2-1;
 if(t===2)rkStar(ix,cy,3.6,'#fffbe0');
 if(t===3)rkGem(ix,cy,4.6,'#e8fbff','#7fe2ff');
 if(t===4)rkStar(ix,cy,4.6,'#ffe6ff');
 if(t===5){const f=Math.sin(T*14)*.8;ctx.fillStyle='#fff3a0';ctx.beginPath();ctx.moveTo(ix-3.5,cy+4);ctx.quadraticCurveTo(ix-4,cy-1,ix+f,cy-6);ctx.quadraticCurveTo(ix+4,cy-1,ix+3.5,cy+4);ctx.closePath();ctx.fill()}
 if(t>=6)rkCrown(ix,cy,4.4,'#ffd23f');
 // 글자
 ctx.textAlign='left';ctx.fillStyle=t===7?'#fff':RANK_C[t][1];if(t>=5){ctx.strokeStyle='rgba(40,0,0,.55)';ctx.lineWidth=2;ctx.strokeText(s,bx+4+ic,cy+3.5)}if(t===7){ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=2.4;ctx.strokeText(s,bx+4+ic,cy+3.5)}ctx.fillText(s,bx+4+ic,cy+3.5);
 // 주변 반짝이 · 오라 · 불꽃
 if(t>=3){const n=t===3?3:t===4?5:t===5?6:t===6?6:8;for(let i=0;i<n;i++){
   if(t===5){const ph=(T*1.6+i/n)%1,fx=bx+4+((i*37)%Math.max(1,w-8)),fy=by-ph*9;ctx.globalAlpha=1-ph;ctx.fillStyle=ph<.5?'#ffd23f':'#ff5a1a';ctx.fillRect(fx,fy,2,2);continue}
   const a=T*(t>=6?1.8:1.2)+i*Math.PI*2/n,rx=w/2+5,ry=h/2+5,px=bx+w/2+Math.cos(a)*rx,py=cy+Math.sin(a)*ry,tw2=.5+.5*Math.sin(T*6+i*2);
   ctx.globalAlpha=t===3?tw2:.85;const col=t===7?`hsl(${(T*120+i*45)%360},100%,65%)`:t===4?'#e6a8ff':t===6?'#ffd23f':'#bff6ff';
   if(t===3){rkStar(bx+((i*53+7)%w),by+((i*29)%h),2.2*tw2+.4,col)}else{ctx.fillStyle=col;ctx.fillRect(px-1,py-1,2,2)}}ctx.globalAlpha=1}
 ctx.restore();ctx.textAlign='center'}
// 경쟁전 랭크 엠블럼 (육각 방패 + 랭크별 문양). 지금 ctx에 그려요
const RK_EM=[['#ffcf9e','#b0662c','#5a2c0c'],['#ffffff','#a9b4c4','#4c5566'],['#fff6b0','#e6b400','#7a5600'],['#d8fbff','#2fb8e6','#0c3f7a'],['#f6d0ff','#9a3ad8','#34105e'],['#fff0a0','#ff7a1a','#7a1406'],['#ffb0c0','#c4204a','#3a0412'],['#ffffff','#30303c','#0a0a12']];
function rkEmblem(t,cx,cy,r,T){if(!(t>=0&&t<8))return;T=T==null?performance.now()/1000:T;const E=RK_EM[t];ctx.save();
 const hex=(rr,dy)=>{ctx.beginPath();for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;ctx.lineTo(cx+Math.cos(a)*rr,cy+(dy||0)+Math.sin(a)*rr*1.06)}ctx.closePath()};
 if(t>=2){const pul=t>=4?.7+.3*Math.sin(T*3):1;ctx.shadowBlur=r*(.5+t*.12)*pul;ctx.shadowColor=t===7?`hsl(${(T*120)%360},100%,60%)`:E[1]}
 // 날개 (신화부터)
 if(t>=4){ctx.fillStyle=t===7?`hsl(${(T*90)%360},90%,70%)`:E[0];for(const sd of[-1,1]){ctx.beginPath();ctx.moveTo(cx+sd*r*.7,cy-r*.3);ctx.lineTo(cx+sd*r*1.55,cy-r*.75);ctx.lineTo(cx+sd*r*1.3,cy-r*.1);ctx.lineTo(cx+sd*r*1.5,cy+r*.1);ctx.lineTo(cx+sd*r*.8,cy+r*.35);ctx.closePath();ctx.fill()}}
 hex(r);ctx.fillStyle=E[2];ctx.fill();ctx.shadowBlur=0;
 let g=ctx.createLinearGradient(cx,cy-r,cx,cy+r);
 if(t===7){g=ctx.createLinearGradient(cx-r,cy-r,cx+r,cy+r);for(let i=0;i<=6;i++)g.addColorStop(i/6,`hsl(${(T*90+i*60)%360},95%,58%)`)}else{g.addColorStop(0,E[0]);g.addColorStop(.55,E[1]);g.addColorStop(1,E[2])}
 hex(r*.84);ctx.fillStyle=g;ctx.fill();
 hex(r*.84);ctx.lineWidth=Math.max(1,r*.09);ctx.strokeStyle=t>=6?'#ffd23f':'rgba(255,255,255,.75)';ctx.stroke();
 // 광택
 ctx.save();hex(r*.84);ctx.clip();const sx=cx-r*2+((T*(t>=5?1.3:.8))%1)*r*4;const lg=ctx.createLinearGradient(sx,0,sx+r*.6,0);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,'rgba(255,255,255,.6)');lg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=lg;ctx.fillRect(sx,cy-r,r*.6,r*2);ctx.restore();
 // 문양
 const keep=ctx.fillStyle,s=r*.5,W2='#ffffff',D='rgba(0,0,0,.35)';
 const chev=(y,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(cx-s,y-s*.25);ctx.lineTo(cx,y+s*.35);ctx.lineTo(cx+s,y-s*.25);ctx.lineTo(cx+s,y+s*.15);ctx.lineTo(cx,y+s*.75);ctx.lineTo(cx-s,y+s*.15);ctx.closePath();ctx.fill()};
 if(t===0)chev(cy-s*.2,'#fff0dc');
 if(t===1){chev(cy-s*.6,W2);chev(cy+s*.15,W2)}
 if(t===2||t===4){ctx.fillStyle=D;ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?s*.45:s*1.05;ctx.lineTo(cx+Math.cos(a)*rr,cy+s*.08+Math.sin(a)*rr)}ctx.fill();ctx.fillStyle=t===2?'#fffbe0':'#ffe6ff';ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?s*.45:s*1.05;ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}ctx.fill()}
 if(t===3){ctx.fillStyle='#e8fbff';ctx.beginPath();ctx.moveTo(cx-s,cy-s*.3);ctx.lineTo(cx-s*.5,cy-s*.85);ctx.lineTo(cx+s*.5,cy-s*.85);ctx.lineTo(cx+s,cy-s*.3);ctx.lineTo(cx,cy+s*1.0);ctx.closePath();ctx.fill();ctx.fillStyle='#7fe2ff';ctx.beginPath();ctx.moveTo(cx-s,cy-s*.3);ctx.lineTo(cx+s,cy-s*.3);ctx.lineTo(cx,cy+s);ctx.closePath();ctx.fill()}
 if(t===5){const f=Math.sin(T*12)*s*.12;ctx.fillStyle='#ffe066';ctx.beginPath();ctx.moveTo(cx-s*.75,cy+s*.8);ctx.quadraticCurveTo(cx-s*1.0,cy-s*.1,cx+f,cy-s*1.1);ctx.quadraticCurveTo(cx+s*1.0,cy-s*.1,cx+s*.75,cy+s*.8);ctx.closePath();ctx.fill();ctx.fillStyle='#fff8d0';ctx.beginPath();ctx.moveTo(cx-s*.35,cy+s*.8);ctx.quadraticCurveTo(cx-s*.4,cy+s*.1,cx-f,cy-s*.35);ctx.quadraticCurveTo(cx+s*.4,cy+s*.1,cx+s*.35,cy+s*.8);ctx.closePath();ctx.fill()}
 if(t>=6){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(cx-s,cy+s*.6);ctx.lineTo(cx-s,cy-s*.4);ctx.lineTo(cx-s*.5,cy+s*.05);ctx.lineTo(cx,cy-s*.75);ctx.lineTo(cx+s*.5,cy+s*.05);ctx.lineTo(cx+s,cy-s*.4);ctx.lineTo(cx+s,cy+s*.6);ctx.closePath();ctx.fill();ctx.fillStyle='#ff3b55';ctx.fillRect(cx-s*.15,cy+s*.15,s*.3,s*.3)}
 // 도는 반짝이 (다이아부터)
 if(t>=3){const n=t===3?3:t>=6?6:4;for(let i=0;i<n;i++){const a=T*1.6+i*Math.PI*2/n,px2=cx+Math.cos(a)*r*1.25,py2=cy+Math.sin(a)*r*1.1,tw=.5+.5*Math.sin(T*6+i*2);ctx.globalAlpha=.4+.6*tw;ctx.fillStyle=t===7?`hsl(${(T*120+i*60)%360},100%,70%)`:t===5?'#ffb040':t===4?'#e6a8ff':t===6?'#ffd23f':'#bff6ff';const q=Math.max(1.5,r*.12)*(.6+tw*.6);ctx.fillRect(px2-q/2,py2-q/2,q,q)}ctx.globalAlpha=1}
 if(t>=5&&t<7){for(let i=0;i<4;i++){const ph=(T*1.4+i/4)%1;ctx.globalAlpha=1-ph;ctx.fillStyle=t===5?(ph<.5?'#ffd23f':'#ff5a1a'):'#ffd23f';ctx.fillRect(cx-r*.6+i*r*.4,cy-r-ph*r*.7,Math.max(1.5,r*.1),Math.max(1.5,r*.1))}ctx.globalAlpha=1}
 ctx.fillStyle=keep;ctx.restore()}
// 광장 이름표 첫 줄: [랭크 이름 배지][랭크 엠블럼]을 가운데에
function rkRow(t,x,y){if(!(t>=0&&t<8))return;ctx.font='800 9px Galmuri11,system-ui,sans-serif';const ic=t>=3?11:t===2?9:0,w=Math.round(ctx.measureText(RANK_N[t]).width+8+ic),tot=w+4+18,bx=Math.round(x-tot/2);
 rkNow(t,'',bx-9,y);rkEmblem(t,bx+w+4+9,Math.round(y)+8,8.5)}
try{G.rkEmblem=(c,t,x,y,r,T)=>{const k=ctx;ctx=c;try{rkEmblem(t,x,y,r,T)}finally{ctx=k}}}catch(e){}
// 픽셀 명판: 모서리를 1칸 깎은 판 + 위쪽 빛 한 줄 + 아래 그림자
function plate(x,y,w,h,fill,edge,hi){x=Math.round(x);y=Math.round(y);w=Math.round(w);ctx.fillStyle='rgba(6,6,16,.45)';ctx.fillRect(x+1,y+h,w-2,2);ctx.fillStyle=edge||'rgba(6,8,20,.85)';ctx.fillRect(x+1,y,w-2,h);ctx.fillRect(x,y+1,w,h-2);
 ctx.fillStyle=fill;ctx.fillRect(x+2,y+1,w-4,h-2);ctx.fillRect(x+1,y+2,w-2,h-4);if(hi!==0){ctx.fillStyle=hi||'rgba(255,255,255,.16)';ctx.fillRect(x+2,y+1,w-4,1)}}
function tagNow(text,x,y,bg,fg,font){ctx.font=font||'600 10.5px Galmuri11,system-ui,sans-serif';ctx.textAlign='center';const tw=ctx.measureText(text).width;plate(x-tw/2-6,y,tw+12,16,bg);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillText(text,Math.round(x),Math.round(y)+13);ctx.fillStyle=fg;ctx.fillText(text,Math.round(x),Math.round(y)+12)}
// 칭호 등급: 전설(금빛) · 에픽(보라) · 시즌(얼음) · 레어(파랑) · 기본(은빛)
const TTL_K={'모찌 도감 완성':'legend','전설의 수집가':'legend','오로라의 주인':'legend','프로 모찌':'legend','마스터 모찌':'legend','전설의 모찌':'legend',
 '에픽 컬렉터':'epic','신화 속 모찌':'epic','다이아 모찌':'epic','챔피언':'epic','베테랑 모찌':'epic','승부사':'epic','시간의 지배자':'epic',
 '눈꽃 여행자':'frost','레어 헌터':'rare','과일 수집가':'rare','골드 모찌':'rare','실버 모찌':'rare','퀘스트 마스터':'rare','부자 모찌':'rare','나눔 천사':'rare','패셔니스타':'rare'};
const TTL_S={legend:['#2a1e08','#ffd978','#c99a3c'],epic:['#24123a','#e6c2ff','#9a5ad8'],frost:['#102236','#c8ecff','#5fb4e6'],rare:['#121e3a','#b8d8ff','#4f8dd8'],base:['#1a1d33','#e8ebf6','#6a7194']};
const ttlKind=t=>TTL_K[t]||'base';
const ttlHtml=t=>t?`<span class="ttl ${ttlKind(t)}">${String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}</span>`:'';
function ttlNow(text,x,y){const k=ttlKind(text),S=TTL_S[k],T=performance.now()/1000;ctx.font='700 9px Galmuri11,system-ui,sans-serif';ctx.textAlign='center';const tw=ctx.measureText(text).width,w=tw+22,bx=Math.round(x-w/2);y=Math.round(y);
 plate(bx,y,w,15,S[0],S[2],'rgba(255,255,255,.12)');
 // 양쪽 마름모 장식
 for(const sd of[-1,1]){const cx2=Math.round(x+sd*(w/2-6));ctx.fillStyle=S[1];ctx.fillRect(cx2-1,y+6,3,3);ctx.fillRect(cx2,y+5,1,5);ctx.fillRect(cx2-2,y+7,5,1);if(k==='frost'){ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(cx2,y+7,1,1)}}
 ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillText(text,Math.round(x),y+12);ctx.fillStyle=S[1];ctx.fillText(text,Math.round(x),y+11);
 if(k==='legend'||k==='epic'){ctx.save();ctx.beginPath();ctx.rect(bx+2,y+1,w-4,13);ctx.clip();const sx=bx-20+((T*.55)%1.6)*(w+40);const g=ctx.createLinearGradient(sx,0,sx+16,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,k==='legend'?'rgba(255,250,220,.55)':'rgba(255,240,255,.4)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(sx,y,16,15);ctx.restore()}}
try{Object.assign(G,{ttlKind,ttlHtml,plate})}catch(e){}
function drawTile(m,tx,ty){const t=m.tiles[ty*m.w+tx],x=tx*TILE,y=ty*TILE,h=hash(tx,ty),pal=m.def.pal,N=(dx,dy)=>tget(m,tx+dx,ty+dy);
 let c=pal.g;if(t===T.GRASS2)c=pal.g2;else if(t===T.PATH)c=pal.path;else if(t===T.SAND)c=pal.sand;else if(t===T.WATER)c=pal.water;else if(t===T.PLAZA)c=pal.plaza;else if(t===T.CROP)c='#a8683a';
 const grassy=!(t===T.PATH||t===T.SAND||t===T.WATER||t===T.PLAZA||t===T.CROP);
 ctx.fillStyle=grassy?shade(c,(h%7)-3):c;ctx.fillRect(x,y,TILE,TILE);
 if(grassy){ctx.strokeStyle=shade(c,-24);ctx.lineWidth=1.3;ctx.beginPath();for(let i=0;i<3;i++){if((h>>i*4)%3)continue;const bx=x+4+((h>>(i*6))%23),by=y+9+((h>>(i*6+3))%19);ctx.moveTo(bx,by);ctx.lineTo(bx-2,by-5);ctx.moveTo(bx+2,by);ctx.lineTo(bx+3,by-6)}ctx.stroke();
  if(h%9===0){ctx.fillStyle=shade(c,18);ell(x+(h>>4)%26+3,y+(h>>9)%26+3,2.2,1.4);ctx.fill()}}
 const isP=v=>v===T.PATH||v===T.PLAZA;
 if(t===T.PATH){if(h%3===0){ctx.fillStyle=shade(c,-18);ell(x+(h%22)+5,y+(h>>4)%22+5,2.6,1.7);ctx.fill()}
  ctx.fillStyle=shade(c,-34);if(!isP(N(0,-1)))ctx.fillRect(x,y,TILE,2);if(!isP(N(0,1)))ctx.fillRect(x,y+TILE-2,TILE,2);if(!isP(N(-1,0)))ctx.fillRect(x,y,2,TILE);if(!isP(N(1,0)))ctx.fillRect(x+TILE-2,y,2,TILE);
  ctx.fillStyle='rgba(255,255,255,.12)';if(!isP(N(0,-1)))ctx.fillRect(x,y+2,TILE,1)}
 else if(t===T.PLAZA){ctx.fillStyle=shade(c,(h%5)*3-6);ctx.fillRect(x+1,y+1,15,15);ctx.fillStyle=shade(c,((h>>3)%5)*3-6);ctx.fillRect(x+17,y+1,14,15);ctx.fillStyle=shade(c,((h>>6)%5)*3-6);ctx.fillRect(x+1,y+17,10,14);ctx.fillRect(x+12,y+17,19,14);
  ctx.fillStyle='rgba(0,0,0,.1)';ctx.fillRect(x,y+16,TILE,1);ctx.fillRect(x+16,y,1,16);ctx.fillRect(x+11,y+16,1,16)}
 else if(t===T.WATER){const deep=N(0,-1)===T.WATER&&N(0,1)===T.WATER&&N(-1,0)===T.WATER&&N(1,0)===T.WATER;if(deep){ctx.fillStyle='rgba(0,30,90,.14)';ctx.fillRect(x,y,TILE,TILE)}
  ctx.fillStyle='rgba(255,255,255,.55)';if(N(0,-1)!==T.WATER)ctx.fillRect(x,y,TILE,3);if(N(-1,0)!==T.WATER)ctx.fillRect(x,y,2,TILE);if(N(1,0)!==T.WATER)ctx.fillRect(x+TILE-2,y,2,TILE);
  ctx.fillStyle='rgba(0,40,100,.25)';if(N(0,1)!==T.WATER)ctx.fillRect(x,y+TILE-3,TILE,3)}
 else if(t===T.SAND){ctx.fillStyle=shade(c,-22);for(let i=0;i<3;i++)ctx.fillRect(x+(h>>(i*5))%28+2,y+(h>>(i*5+2))%28+2,1.5,1.5)}
 else if(t===T.CROP){ctx.fillStyle='#8a4f22';ctx.fillRect(x,y+7,TILE,3);ctx.fillRect(x,y+23,TILE,3);for(let i=0;i<4;i++){ctx.fillStyle='#3cbf52';ell(x+4+i*8,y+6,2.6,3.6);ctx.fill();ell(x+4+i*8,y+22,2.6,3.6);ctx.fill();ctx.fillStyle='#7be37f';ell(x+3+i*8,y+5,1,1.4);ctx.fill()}}
 else if(t===T.FLOWER){for(let i=0;i<3;i++){const fx_=x+6+((h>>i*4)%20),fy=y+8+((h>>(i*4+2))%18);ctx.strokeStyle=shade(c,-30);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(fx_,fy+2);ctx.lineTo(fx_,fy+6);ctx.stroke();ctx.fillStyle=pal.flower[(h>>i*3)%4];for(let k=0;k<4;k++){ell(fx_+Math.cos(k*1.57)*2.2,fy+Math.sin(k*1.57)*2.2,1.8,1.8);ctx.fill()}ctx.fillStyle='#ffd23f';ell(fx_,fy,1.2,1.2);ctx.fill()}}
 else if(t===T.FENCE){const hz=N(-1,0)===T.FENCE||N(1,0)===T.FENCE;ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x,y+24,TILE,4);ctx.fillStyle='#9a6634';if(hz){ctx.fillRect(x,y+11,TILE,4);ctx.fillRect(x,y+19,TILE,4)}else{ctx.fillRect(x+11,y,4,TILE);ctx.fillRect(x+19,y,4,TILE)}
  ctx.fillStyle='#b97f45';ctx.fillRect(x+12,y+5,8,22);ctx.fillStyle='#d39a5e';ctx.fillRect(x+12,y+5,8,3)}
 else if(t===T.ROCK){ctx.fillStyle='rgba(0,0,0,.22)';ell(x+16,y+26,13,4);ctx.fill();ctx.fillStyle=pal.rock;ell(x+16,y+18,13,11);ctx.fill();ctx.strokeStyle=shade(pal.rock,-50);ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle=shade(pal.rock,40);ell(x+11,y+13,5,3.5);ctx.fill()}
 else if(t===T.TREE){ctx.fillStyle='rgba(0,0,0,.25)';ell(x+17,y+28,15,5);ctx.fill();ctx.fillStyle='#6b4120';ctx.fillRect(x+13,y+17,6,11);
  const tc=pal.tree;ctx.fillStyle=shade(tc,-28);ell(x+16,y+13,16,14);ctx.fill();ctx.fillStyle=tc;ell(x+15,y+11,14.5,12.5);ctx.fill();ell(x+9,y+14,7,6);ctx.fill();ell(x+23,y+14,7,6);ctx.fill();
  ctx.fillStyle=pal.treeHi;ell(x+11,y+6,6.5,4.5);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ell(x+10,y+5,2.4,1.5);ctx.fill()}}
// 한 번만 그려 두는 지형 이미지 (부드럽고 빠르게)
function renderGround(m){const c=document.createElement('canvas');c.width=m.w*TILE/CFG.PX;c.height=m.h*TILE/CFG.PX;const keep=ctx;ctx=c.getContext('2d');ctx.scale(1/CFG.PX,1/CFG.PX);
 try{for(let ty=0;ty<m.h;ty++)for(let tx=0;tx<m.w;tx++)drawTile(m,tx,ty);for(const h of m.houses)drawHouse(h)}finally{ctx=keep}return c}
function drawHouse(h){const x=h.x*TILE,y=h.y*TILE,w=h.w*TILE,hh=h.h*TILE;
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(x+6,y+hh-4,w,8);
 ctx.fillStyle='#fff3dc';ctx.fillRect(x+4,y+hh*.42,w-8,hh*.58);ctx.fillStyle='#e8d4ae';ctx.fillRect(x+4,y+hh-6,w-8,6);
 ctx.fillStyle=h.col;ctx.beginPath();ctx.moveTo(x-4,y+hh*.5);ctx.lineTo(x+w*.16,y+2);ctx.lineTo(x+w*.84,y+2);ctx.lineTo(x+w+4,y+hh*.5);ctx.closePath();ctx.fill();
 ctx.fillStyle=shade(h.col,40);ctx.fillRect(x+w*.18,y+4,w*.64,4);ctx.fillStyle=shade(h.col,-45);ctx.fillRect(x-4,y+hh*.5-4,w+8,5);
 const dx=(h.door.x+.5)*TILE;ctx.fillStyle='#7a4a24';ctx.fillRect(dx-9,y+hh-28,18,28);ctx.fillStyle='#ffd34d';ctx.fillRect(dx+4,y+hh-15,3,3);
 ctx.fillStyle='#7fd0ff';for(const wx of [x+12,x+w-28]){if(Math.abs(wx+8-dx)<22)continue;ctx.fillRect(wx,y+hh*.56,16,13);ctx.fillStyle='#fff';ctx.fillRect(wx+7,y+hh*.56,2,13);ctx.fillStyle='#7fd0ff'}
}
function drawHat(L,x,top,dir){const c1=L.c1,c2=L.c2;ctx.lineWidth=2;
 if(L.hat==='sprout'){ctx.fillStyle='#3ccf4a';for(const s of [-1,1]){ctx.save();ctx.translate(x,top+2);ctx.rotate(.5*s);ell(5*s,-4,6,3);ctx.fill();ctx.restore()}ctx.strokeStyle='#2a9a36';ctx.beginPath();ctx.moveTo(x,top+3);ctx.lineTo(x,top-3);ctx.stroke()}
 else if(L.hat==='elder'){ctx.fillStyle='#fff';ell(x,top+21,9,6);ctx.fill();ctx.fillStyle='#8a5a32';ctx.fillRect(x+15,top-2,3,36);ctx.fillStyle='#ffd34d';ell(x+16.5,top-3,4,4);ctx.fill()}
 else if(L.hat==='smith'){ctx.fillStyle='#ff6a00';ctx.fillRect(x-14,top+8,28,4);ctx.fillStyle='#6d4c41';ctx.fillRect(x+17,top+12,3,20);ctx.fillStyle='#9e9e9e';ctx.fillRect(x+13,top+8,11,7)}
 else if(L.hat==='beret'){ctx.fillStyle=c1;ell(x+dir*2,top+5,14,6);ctx.fill();ell(x+dir*2,top+1,4,3);ctx.fill()}
 else if(L.hat==='helm'){ctx.fillStyle=c1;ctx.beginPath();ctx.arc(x,top+9,13,Math.PI,0);ctx.fill();ctx.fillStyle=shade(c1,-35);ctx.fillRect(x-13,top+7,26,4);if(L.gold){ctx.fillStyle='#ffd34d';ctx.fillRect(x-13,top+6,26,2)}
  if(L.horns){ctx.fillStyle='#f6ead0';for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(x+11*s,top+2);ctx.lineTo(x+20*s,top-9);ctx.lineTo(x+7*s,top);ctx.fill()}}else{ctx.fillStyle=c2;ell(x-dir*3,top-6,4,8);ctx.fill()}}
 else if(L.hat==='wizard'){ctx.fillStyle=c1;ell(x,top+6,17,4);ctx.fill();ctx.beginPath();ctx.moveTo(x-11,top+5);ctx.lineTo(x-dir*6+2,top-22);ctx.lineTo(x+11,top+5);ctx.fill();
  ctx.fillStyle=c2;ctx.beginPath();const sx=x-dir*2,sy=top-6;for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5;ctx.lineTo(sx+Math.cos(a)*4,sy+Math.sin(a)*4);const b=a+Math.PI/5;ctx.lineTo(sx+Math.cos(b)*1.8,sy+Math.sin(b)*1.8)}ctx.fill();if(L.gold){ctx.fillStyle='#ffd34d';ctx.fillRect(x-11,top+3,22,2)}}
 else if(L.hat==='cap'){ctx.fillStyle=c1;ctx.beginPath();ctx.moveTo(x-13,top+8);ctx.quadraticCurveTo(x,top-10,x+13,top+8);ctx.fill();ctx.beginPath();ctx.moveTo(x+dir*10,top+4);ctx.lineTo(x+dir*20,top+7);ctx.lineTo(x+dir*10,top+8);ctx.fill();
  ctx.strokeStyle=c2;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-dir*6,top+2);ctx.quadraticCurveTo(x-dir*14,top-10,x-dir*20,top-12);ctx.stroke();if(L.gold){ctx.fillStyle='#ffd34d';ctx.fillRect(x-12,top+6,24,2)}}
 else if(L.hat==='bandana'){ctx.fillStyle=c1;ctx.beginPath();ctx.arc(x,top+9,13.5,Math.PI,0);ctx.fill();ctx.fillRect(x-14,top+6,28,5);
  const tx=x-dir*14;ctx.beginPath();ctx.moveTo(tx,top+7);ctx.lineTo(tx-dir*9,top+2+Math.sin(P.t*8)*2);ctx.lineTo(tx-dir*8,top+11+Math.sin(P.t*8+1)*2);ctx.fill();if(L.mask){ctx.fillStyle=c2;ctx.fillRect(x-14,top+21,28,7)}}}
// 오리지널 캐릭터 '모찌': 말랑말랑 동그란 떡 몸 + 모자 / 과일 스킨
const SKINS=[{id:'sk_strawberry',n:'딸기 모찌',p:300,c:'#ff6f8a',d:'씨가 콕콕 박힌 새콤달콤 딸기'},{id:'sk_pineapple',n:'파인애플 모찌',p:400,c:'#ffc93c',d:'뾰족뾰족 초록 왕관을 쓴 파인애플'},
 {id:'sk_tangerine',n:'귤 모찌',p:250,c:'#ff9a2a',d:'잎사귀 하나 달린 상큼한 귤'},{id:'sk_grape',n:'포도 모찌',p:350,c:'#9a5ad8',d:'머리에 포도송이를 얹은 보랏빛 모찌'},
 {id:'sk_watermelon',n:'수박 모찌',p:450,c:'#ff5a6a',d:'초록 껍질과 까만 씨, 여름 수박'},{id:'sk_peach',n:'복숭아 모찌',p:300,c:'#ffb59a',d:'볼이 발그레한 말랑 복숭아'},
 {id:'sk_blueberry',n:'블루베리 모찌',p:350,c:'#4a6ad8',d:'작은 별 꼭지가 달린 블루베리'},{id:'sk_melon',n:'멜론 모찌',p:500,c:'#bfe88a',d:'하얀 그물무늬 고급 멜론'},
 {id:'sk_choco',n:'초코 모찌',p:600,c:'#8a5a3a',d:'초코 시럽과 알록달록 스프링클'},{id:'sk_sakura',n:'벚꽃 모찌',p:800,c:'#ffd0de',d:'머리에 벚꽃이 핀 봄 모찌'},
 {id:'sk_lemon',n:'레몬 모찌',p:300,c:'#ffe14a',d:'잎사귀 달린 새콤한 노란 레몬'},{id:'sk_mint',n:'민트초코 모찌',p:550,c:'#8fe3c8',d:'시원한 민트에 초코칩이 콕콕'},
 {id:'sk_cloud',n:'구름 모찌',p:450,c:'#eef4ff',d:'몽실몽실 하늘 구름'},{id:'sk_panda',n:'판다 모찌',p:700,c:'#f7f7f2',d:'까만 귀와 눈 주변이 귀여운 판다'},
 {id:'sk_galaxy',n:'우주 모찌',p:900,c:'#2b2466',d:'별이 반짝이는 깊은 밤하늘'},{id:'sk_fire',n:'불꽃 모찌',p:1000,c:'#ff6a2a',d:'머리 위에서 불꽃이 활활'},
 {id:'sk_rainbow',n:'무지개 모찌',p:1200,c:'#ff9ad0',d:'일곱 빛깔 무지개 줄무늬'},
 {id:'sk_snow',n:'눈꽃 모찌',p:0,c:'#e8f6ff',d:'눈꽃 시즌 한정 · 머리에 눈송이가 내려앉은 겨울 모찌'},{id:'sk_aurora',n:'오로라 모찌',p:0,c:'#6ad8c8',d:'눈꽃 시즌 한정 · 밤하늘 오로라가 일렁이는 모찌'},
 {id:'sk_king',n:'황금 왕관 모찌',p:0,c:'#ffd23f',d:'관리자 전용 · 보석 왕관과 붉은 망토',only:1},
 {id:'sk_photo',n:'내 사진 모찌',p:1000,c:'#ffffff',d:'갤러리 사진으로 만드는 나만의 모찌 · 처음은 무료, 바꿀 때마다 1000코인',photo:1}];
const SKIN=Object.fromEntries(SKINS.map(k=>[k.id,k]));
// 등급 (서버의 SK_TIER와 같아야 해요) · 진화 단계 (0 → 400 → 1200)
const SK_TIER={sk_tangerine:0,sk_strawberry:0,sk_peach:0,sk_lemon:0,sk_blueberry:0,sk_grape:0,sk_pineapple:1,sk_watermelon:1,sk_melon:1,sk_mint:1,sk_cloud:1,sk_choco:2,sk_panda:2,sk_sakura:2,sk_galaxy:2,sk_snow:2,sk_fire:3,sk_rainbow:3,sk_aurora:3,sk_king:3};
const TIER_N=['커먼','레어','에픽','전설'],TIER_C=['#b8c4d4','#4fa8ff','#c46aff','#ffb020'];
const skStage=xp=>xp>=1200?3:xp>=400?2:1;
const TRAILS=[{id:'tr_snow',n:'눈송이 발자국',c:'#dff4ff',d:'걸으면 눈송이가 흩날려요'},{id:'tr_heart',n:'하트 발자국',c:'#ff6fa8',d:'걸으면 하트가 퐁퐁'},{id:'tr_star',n:'별빛 발자국',c:'#ffd23f',d:'반짝이는 별가루가 남아요'},{id:'tr_rainbow',n:'무지개 발자국',c:'#ff9ad0',d:'일곱 빛깔 길이 생겨요'}];
const TRAIL=Object.fromEntries(TRAILS.map(t=>[t.id,t]));
const sdTxt=n=>n>=9e4?'무한 ∞':String(n||0);
try{Object.assign(G,{sdTxt,SK_TIER,TIER_N,TIER_C,skStage,TRAILS,TRAIL})}catch(e){}
// 스킨 전용 효과 (모양만 · 능력치는 그대로): 대시 · 점프 · 1등 세리머니에 나와요
const SKFX={sk_fire:{c:['#fff36b','#ffb02e','#ff5a3a'],s:'ember',g:-90,n:'불티가 튀어요'},sk_cloud:{c:['#ffffff','#e6efff'],s:'puff',g:-10,n:'구름이 퐁'},sk_snow:{c:['#ffffff','#bfe6ff'],s:'flake',g:30,n:'눈송이가 흩날려요'},
 sk_aurora:{c:['#5fffc8','#4fb8ff','#c77dff'],s:'star',g:-40,n:'오로라 빛이 반짝'},sk_rainbow:{c:['#ff4d5e','#ff9a2a','#ffe14a','#5fd36a','#4f8dff','#9a5ad8'],s:'dot',g:120,n:'무지개 알갱이'},sk_galaxy:{c:['#ffffff','#bfa8ff','#ffd23f'],s:'star',g:0,n:'별이 반짝'},
 sk_sakura:{c:['#ffd0de','#ff9ab8'],s:'petal',g:40,n:'벚꽃잎이 날려요'},sk_choco:{c:['#ff5a7a','#5fd3ff','#ffe14a','#7fe07f'],s:'dot',g:200,n:'스프링클이 톡톡'},sk_mint:{c:['#8fe3c8','#3a2a1a'],s:'dot',g:160,n:'초코칩이 톡톡'},
 sk_panda:{c:['#5fbf4a','#3a8a2a'],s:'petal',g:50,n:'대나무 잎이 팔랑'},sk_king:{c:['#ffd23f','#ff3b55'],s:'star',g:-20,n:'금빛이 반짝'}};
const skfxOf=sk=>SKFX[sk]||(SKIN[sk]?{c:[SKIN[sk].c,shade(SKIN[sk].c,40),'#ffffff'],s:'drop',g:180,n:'과즙이 톡톡'}:null);
const SKP={plaza:[],jump:[]};
function skBurst(L,sk,x,y,n,sp){if(!sk||!SKIN[sk]||sk==='sk_photo')return;const F=skfxOf(sk),now=performance.now()/1000;sp=sp||40;
 for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=sp*(.4+Math.random()*.8);L.push({s:F.s,c:F.c[i%F.c.length],x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-sp*.5,g:F.g,t0:now,life:.6+Math.random()*.5,r:Math.random()*6,z:1})}if(L.length>400)L.splice(0,L.length-400)}
function skpDraw(c,L,z){const now=performance.now()/1000;z=z||1;for(let i=L.length-1;i>=0;i--){const p=L[i],a=now-p.t0;if(a>p.life){L.splice(i,1);continue}const k=a/p.life,x=Math.round(p.x+p.vx*a),y=Math.round(p.y+p.vy*a+p.g*a*a/2);c.globalAlpha=1-k*k;c.fillStyle=p.c;
  if(p.s==='ember'){const q=Math.max(1,Math.round((4-k*3)*z));c.fillRect(x-(q>>1),y-(q>>1),q,q)}
  else if(p.s==='puff'){c.beginPath();c.arc(x,y,(3+k*6)*z,0,7);c.fill()}
  else if(p.s==='flake'){c.fillRect(x-z,y-3*z,2*z,6*z);c.fillRect(x-3*z,y-z,6*z,2*z)}
  else if(p.s==='star'){const q=(k<.5?2:1)*z;c.fillRect(x-q,y,q*2+z,z);c.fillRect(x,y-q,z,q*2+z)}
  else if(p.s==='petal'){c.beginPath();c.ellipse(x,y,2.6*z,1.4*z,p.r+a*4,0,7);c.fill()}
  else c.fillRect(x-z,y-z,3*z,(p.s==='drop'?3:2)*z)}c.globalAlpha=1}
try{Object.assign(G,{SKFX,skfxOf,SKP,skBurst,skpDraw})}catch(e){}
// 등장 빛 기둥 (에픽 이상)
const BEAMS=[];
// 빛기둥은 캐릭터 크기(s)에 맞춰요: 폭 · 높이 · 바닥 고리 · 반짝이
function beamAt(x,y,tier,sk,s){s=Math.max(.5,Math.min(3,+s||1));BEAMS.log=(BEAMS.log||[]).concat([sk]).slice(-20);BEAMS.push({x,y,tier,t0:performance.now()/1000,sk,s});if(BEAMS.length>12)BEAMS.shift();skBurst(SKP.plaza,sk,x,y-14*s,Math.round((tier>=3?26:14)*Math.min(2,Math.sqrt(s))),(tier>=3?90:60)*s)}
function beamDraw(c){const now=performance.now()/1000;for(let i=BEAMS.length-1;i>=0;i--){const b=BEAMS[i],a=now-b.t0,L=b.tier>=3?2.2:1.5;if(a>L){BEAMS.splice(i,1);continue}const s=b.s||1,H=220*s,k=a/L,col=TIER_C[b.tier],al=k<.15?k/.15:1-(k-.15)/.85,w=(b.tier>=3?22:14)*s*(1-k*.3);
  const g=c.createLinearGradient(0,b.y-H,0,b.y);g.addColorStop(0,hexA(col,0));g.addColorStop(.6,hexA(col,.45*al));g.addColorStop(1,hexA('#ffffff',.8*al));c.fillStyle=g;c.fillRect(b.x-w,b.y-H,w*2,H+2);
  c.fillStyle=hexA('#ffffff',.6*al);c.fillRect(b.x-w*.3,b.y-H,w*.6,H+2);
  for(let r=0;r<(b.tier>=3?3:2);r++){const rk=(k*1.6+r*.33)%1;c.strokeStyle=hexA(col,(1-rk)*al);c.lineWidth=2*Math.max(1,Math.sqrt(s));c.beginPath();c.ellipse(b.x,b.y,(8+rk*40)*s,(3+rk*13)*s,0,0,7);c.stroke()}}}
try{G.beamAt=beamAt;G.BEAMS=BEAMS}catch(e){}
// 발자국 입자 (광장)
const TRP=[];
function trailEmit(id,x,y,dt,key){if(!id||!TRAIL[id])return;const k='_tr'+key;trailEmit[k]=(trailEmit[k]||0)+dt;if(trailEmit[k]<.07)return;trailEmit[k]=0;if(TRP.length>240)TRP.shift();
 TRP.push({id,x:x+(Math.random()-.5)*10,y:y-2+(Math.random()-.5)*4,t:0,h:Math.random()*360,vx:(Math.random()-.5)*14,vy:-8-Math.random()*14})}
function trailDraw(dt){const c=ctx;for(let i=TRP.length-1;i>=0;i--){const p=TRP[i];p.t+=dt;if(p.t>1.1){TRP.splice(i,1);continue}const a=1-p.t/1.1,x=Math.round(p.x+p.vx*p.t),y=Math.round(p.y+p.vy*p.t);c.globalAlpha=a;
  if(p.id==='tr_snow'){c.fillStyle='#ffffff';c.fillRect(x-1,y-3,2,6);c.fillRect(x-3,y-1,6,2);c.fillStyle='#bfe6ff';c.fillRect(x,y,1,1)}
  else if(p.id==='tr_heart'){c.fillStyle='#ff6fa8';c.fillRect(x-3,y-2,2,2);c.fillRect(x+1,y-2,2,2);c.fillRect(x-3,y,6,2);c.fillRect(x-2,y+2,4,1);c.fillRect(x-1,y+3,2,1)}
  else if(p.id==='tr_star'){const s=1+Math.round(a*2);c.fillStyle=p.t%.3<.15?'#fff6c0':'#ffd23f';c.fillRect(x-s,y,s*2+1,1);c.fillRect(x,y-s,1,s*2+1)}
  else{c.fillStyle=`hsl(${(p.h+performance.now()/6)%360},90%,62%)`;c.fillRect(x-2,y-1,4,3)}}c.globalAlpha=1}
// 진화 효과: 2단계 = 도는 반짝이 · 3단계 = 빛 + 반짝이 + 특별 모습 (등급마다 달라요)
//  3단계 모습: 커먼 = 왕관 · 레어 = 왕관 + 망토 · 에픽 = 왕관 + 망토 + 날개 · 전설 = 큰 왕관 + 금빛 날개 + 도는 고리
// 에픽 · 전설 3단계: 스킨마다 완전히 다른 특별 모습 (b = 몸 뒤, f = 몸 앞)
const EVO3N={sk_choco:'생크림 모자와 체리',sk_panda:'대나무 숲 잎사귀 관',sk_sakura:'벚꽃 요정 날개와 꽃관',sk_galaxy:'행성 고리와 작은 달',sk_snow:'얼음 왕관과 눈꽃 후광',
 sk_fire:'불사조 불꽃 날개와 불꽃 왕관',sk_rainbow:'무지개 후광과 구름 방석',sk_aurora:'오로라 베일과 별 티아라',sk_king:'황제의 망토와 태양 빛'};
const EVO3={
 sk_choco:{f(c,x,y,T){const hy=y-28;c.fillStyle='#e8d6c0';for(const [dx,dy,rx,ry] of[[0,1,10,3.6],[0,-2.5,7.5,3.2],[.5,-5.6,5,2.6]]){c.beginPath();c.ellipse(x+dx,hy+dy+.8,rx,ry,0,0,7);c.fill()}
   c.fillStyle='#fffaf2';for(const [dx,dy,rx,ry] of[[0,1,10,3.6],[0,-2.5,7.5,3.2],[.5,-5.6,5,2.6]]){c.beginPath();c.ellipse(x+dx,hy+dy,rx,ry,0,0,7);c.fill()}
   c.strokeStyle='#4a2a14';c.lineWidth=1;c.beginPath();c.moveTo(x+1,hy-9);c.quadraticCurveTo(x+3,hy-13,x+5,hy-13);c.stroke();
   c.fillStyle='#e01c3c';c.beginPath();c.arc(x+1,hy-9.5,2.8,0,7);c.fill();c.fillStyle='#ffb0bc';c.fillRect(x,hy-11,1,1);
   const sp=['#ff5a7a','#5fd3ff','#ffe14a','#7fe07f'];for(let i=0;i<7;i++){c.fillStyle=sp[i%4];c.fillRect(Math.round(x-8+i*2.6),Math.round(hy+(i%2?-1:1)-(i>2&&i<5?3:0)),2,1)}}},
 sk_panda:{b(c,x,y,T){for(const sd of[-1,1]){const bx=x+sd*18,sw=Math.sin(T*2+sd)*1.5;c.fillStyle='#4f9a30';c.fillRect(bx-1.5,y-44,3,44);c.fillStyle='#2f6a1a';for(let k=y-6;k>y-44;k-=9)c.fillRect(bx-2,k,4,1.5);
   c.fillStyle='#7fd05a';for(const [ly,a] of[[y-40,-.6],[y-30,.7],[y-20,-.5]]){c.save();c.translate(bx,ly);c.rotate(a*sd+sw*.1);c.beginPath();c.ellipse(sd*6,0,7,2.2,0,0,7);c.fill();c.restore()}}},
  f(c,x,y,T){const hy=y-28;for(const [a,l] of[[-.9,8],[-.35,10],[.35,10],[.9,8]]){c.save();c.translate(x,hy+1);c.rotate(a+Math.sin(T*3+a)*.06);c.fillStyle='#5fb83a';c.beginPath();c.ellipse(0,-l/2,2.6,l/2,0,0,7);c.fill();c.fillStyle='#9fe07a';c.fillRect(-.5,-l+1,1,l-2);c.restore()}}},
 sk_sakura:{b(c,x,y,T){const fl=Math.sin(T*7)*.22;for(const sd of[-1,1]){c.save();c.translate(x+sd*9,y-18);c.scale(sd,1);c.rotate(-.5+fl);
   c.fillStyle='rgba(255,192,214,.85)';c.beginPath();c.ellipse(10,-6,11,6,-.4,0,7);c.fill();c.fillStyle='rgba(255,160,190,.8)';c.beginPath();c.ellipse(8,4,7,4.5,.5,0,7);c.fill();
   c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=.8;c.beginPath();c.moveTo(1,0);c.lineTo(17,-9);c.stroke();c.restore()}},
  f(c,x,y,T){const hy=y-27;for(let i=0;i<5;i++){const a=Math.PI*(1.15+i*.175),fx=x+Math.cos(a)*11,fy=hy+3+Math.sin(a)*4;c.fillStyle='#ff9ab8';for(let k=0;k<5;k++){const b=k*Math.PI*2/5+T;c.beginPath();c.arc(fx+Math.cos(b)*1.6,fy+Math.sin(b)*1.6,1.4,0,7);c.fill()}c.fillStyle='#ffe14a';c.fillRect(Math.round(fx)-.5,Math.round(fy)-.5,1.5,1.5)}}},
 sk_galaxy:{b(c,x,y,T){const cy=y-14;c.lineWidth=2.4;c.strokeStyle='#a98aff';c.beginPath();c.ellipse(x,cy,26,7,-.25,Math.PI,Math.PI*2);c.stroke();c.lineWidth=1;c.strokeStyle='#ffd23f';c.beginPath();c.ellipse(x,cy,29,8.5,-.25,Math.PI,Math.PI*2);c.stroke();
   const a=T*1.3;if(Math.sin(a)<0){c.fillStyle='#c8c8e0';c.beginPath();c.arc(x+Math.cos(a)*30,cy+Math.sin(a)*8,2.6,0,7);c.fill()}},
  f(c,x,y,T){const cy=y-14;c.lineWidth=2.4;c.strokeStyle='#c8b0ff';c.beginPath();c.ellipse(x,cy,26,7,-.25,0,Math.PI);c.stroke();c.lineWidth=1;c.strokeStyle='#ffe680';c.beginPath();c.ellipse(x,cy,29,8.5,-.25,0,Math.PI);c.stroke();
   const a=T*1.3;if(Math.sin(a)>=0){const mx=x+Math.cos(a)*30,my=cy+Math.sin(a)*8;c.fillStyle='#e6e6f6';c.beginPath();c.arc(mx,my,2.8,0,7);c.fill();c.fillStyle='#a8a8c8';c.fillRect(Math.round(mx),Math.round(my)-1,1,1)}
   const hx=x+5,hy=y-34+Math.sin(T*2)*1.5;c.strokeStyle='rgba(191,168,255,.7)';c.lineWidth=1.5;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx-9,hy+4);c.stroke();c.fillStyle='#fff';c.beginPath();for(let i=0;i<10;i++){const b=-Math.PI/2+i*Math.PI/5,r=i%2?1.2:3;c.lineTo(hx+Math.cos(b)*r,hy+Math.sin(b)*r)}c.fill()}},
 sk_snow:{b(c,x,y,T){const cx2=x,cy=y-17,R=25;c.save();c.translate(cx2,cy);c.rotate(T*.4);c.strokeStyle='rgba(168,220,255,.6)';c.lineWidth=2;for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-R);c.moveTo(0,-R*.55);c.lineTo(-5,-R*.75);c.moveTo(0,-R*.55);c.lineTo(5,-R*.75);c.moveTo(0,-R*.8);c.lineTo(-3,-R*.95);c.moveTo(0,-R*.8);c.lineTo(3,-R*.95);c.stroke()}c.restore()},
  f(c,x,y,T){const hy=y-26;const sh=[[-8,6],[-4,9],[0,13],[4,9],[8,6]];sh.forEach(([dx,h],i)=>{const tw=Math.sin(T*3+i)*.6;c.fillStyle='#8fd0ff';c.beginPath();c.moveTo(x+dx-2.6,hy);c.lineTo(x+dx,hy-h-tw);c.lineTo(x+dx+2.6,hy);c.closePath();c.fill();c.fillStyle='#e8f8ff';c.beginPath();c.moveTo(x+dx-1.2,hy);c.lineTo(x+dx,hy-h+2-tw);c.lineTo(x+dx+.6,hy);c.closePath();c.fill()});
   c.fillStyle='#bfe6ff';c.fillRect(x-11,hy-1,22,2);c.fillStyle='#ffffff';c.fillRect(Math.round(x)-1,hy-15,2,2)}},
 sk_fire:{b(c,x,y,T){for(const sd of[-1,1]){c.save();c.translate(x+sd*10,y-18);c.scale(sd,1);[['#c8200c',1],['#ff6a1a',.8],['#ffc23a',.58],['#fff36b',.35]].forEach(([col,k],j)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,4*k);
   for(let i=0;i<4;i++){const a=-1.1+i*.45,fl=Math.sin(T*12+i*1.7+j)*2,r=(24-i*3)*k+fl;c.quadraticCurveTo(Math.cos(a-.25)*r*.6,Math.sin(a-.25)*r*.6-2,Math.cos(a)*r,Math.sin(a)*r)}c.quadraticCurveTo(8*k,10*k,0,4*k);c.fill()});c.restore()}},
  f(c,x,y,T){const hy=y-27;for(const [dx,h] of[[-6,7],[0,11],[6,7]]){const fl=Math.sin(T*14+dx)*1.4;c.fillStyle='#ff6a1a';c.beginPath();c.moveTo(x+dx-3.5,hy);c.quadraticCurveTo(x+dx-3,hy-h*.6,x+dx+fl*.5,hy-h-fl);c.quadraticCurveTo(x+dx+3,hy-h*.6,x+dx+3.5,hy);c.fill();
   c.fillStyle='#ffe14a';c.beginPath();c.moveTo(x+dx-1.6,hy);c.quadraticCurveTo(x+dx-1.2,hy-h*.4,x+dx+fl*.3,hy-h*.65);c.quadraticCurveTo(x+dx+1.2,hy-h*.4,x+dx+1.6,hy);c.fill()}}},
 sk_rainbow:{b(c,x,y,T){const cl=['#ff4d5e','#ff9a2a','#ffe14a','#5fd36a','#4f8dff','#9a5ad8'];cl.forEach((col,i)=>{c.strokeStyle=col;c.globalAlpha=.85;c.lineWidth=2.2;c.beginPath();c.arc(x,y-14,31-i*2.2,Math.PI*1.05,Math.PI*1.95);c.stroke()});c.globalAlpha=1},
  f(c,x,y,T){c.fillStyle='#ffffff';for(const [dx,r] of[[-13,4.5],[-6,5.5],[2,6],[10,5],[15,3.8]]){c.beginPath();c.arc(x+dx,y+1+Math.sin(T*2+dx)*.6,r,0,7);c.fill()}c.fillStyle='rgba(190,215,255,.7)';c.fillRect(x-16,y+4,32,2);
   const hy=y-36+Math.sin(T*2.5)*1.2;c.lineWidth=2;c.strokeStyle=`hsl(${(T*120)%360},95%,68%)`;c.beginPath();c.ellipse(x,hy,8,2.6,0,0,7);c.stroke();c.lineWidth=1;c.strokeStyle='rgba(255,255,255,.8)';c.beginPath();c.ellipse(x,hy,8,2.6,0,Math.PI*1.1,Math.PI*1.5);c.stroke()}},
 sk_aurora:{b(c,x,y,T){['#5fffc8','#4fb8ff','#c77dff'].forEach((col,i)=>{c.fillStyle=col;c.globalAlpha=.42;for(const sd of[-1,1]){c.beginPath();c.moveTo(x+sd*(3+i*2),y-28);for(let k=0;k<=8;k++){const t=k/8;c.lineTo(x+sd*(6+i*4+t*14+Math.sin(T*2+t*5+i)*3),y-28+t*32)}for(let k=8;k>=0;k--){const t=k/8;c.lineTo(x+sd*(2+i*4+t*10+Math.sin(T*2+t*5+i+.6)*3),y-28+t*32)}c.closePath();c.fill()}});c.globalAlpha=1},
  f(c,x,y,T){const hy=y-27;c.fillStyle='#e8fbff';c.fillRect(x-8,hy,16,1.5);for(const [dx,s] of[[-6,2],[0,3.2],[6,2]]){const sy=hy-1-s,tw=.8+.2*Math.sin(T*5+dx);c.fillStyle='#ffffff';c.beginPath();for(let i=0;i<8;i++){const b=-Math.PI/2+i*Math.PI/4,r=(i%2?.35:1)*s*1.3*tw;c.lineTo(x+dx+Math.cos(b)*r,sy+Math.sin(b)*r)}c.fill()}
   for(let i=0;i<3;i++){const a=T*1.5+i*Math.PI*2/3,ox=x+Math.cos(a)*20,oy=y-15+Math.sin(a)*6;if(Math.sin(a)<0)continue;const g=c.createRadialGradient(ox,oy,0,ox,oy,4);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,['rgba(95,255,200,0)','rgba(79,184,255,0)','rgba(199,125,255,0)'][i]);c.fillStyle=g;c.beginPath();c.arc(ox,oy,4,0,7);c.fill()}}},
 sk_king:{b(c,x,y,T){c.save();c.translate(x,y-15);c.rotate(T*.3);for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.fillStyle=i%2?'rgba(255,210,63,.32)':'rgba(255,240,170,.22)';c.beginPath();c.moveTo(-2.5,-14);c.lineTo(0,-36);c.lineTo(2.5,-14);c.fill()}c.restore();
   const wv=Math.sin(T*3)*1.5;c.fillStyle='#b0122c';c.beginPath();c.moveTo(x-12,y-22);c.lineTo(x+12,y-22);c.lineTo(x+18+wv,y+1);c.quadraticCurveTo(x,y+5,x-18+wv,y+1);c.closePath();c.fill();
   c.fillStyle='#fff6ee';c.fillRect(x-13,y-24,26,3.5);c.fillStyle='#1a1a1a';for(let k=-10;k<=10;k+=5)c.fillRect(x+k,y-23,1.2,1.5)},
  f(c,x,y,T){const bx=x+1,by=y-27+Math.sin(T*2.5)*.8,w=10,h=10;c.fillStyle='#ffd23f';c.beginPath();c.moveTo(bx-w,by);c.lineTo(bx-w,by-h*.55);c.lineTo(bx-w*.6,by-h*.25);c.lineTo(bx-w*.3,by-h*.8);c.lineTo(bx,by-h*.35);c.lineTo(bx+w*.3,by-h*.8);c.lineTo(bx+w*.6,by-h*.25);c.lineTo(bx+w,by-h*.55);c.lineTo(bx+w,by);c.closePath();c.fill();
   c.strokeStyle='#a06c00';c.lineWidth=.9;c.stroke();c.fillStyle='#fff3b0';c.fillRect(bx-w,by-2,w*2,2);for(const [dx,col] of[[-w*.6,'#3fb8ff'],[0,'#ff2a4a'],[w*.6,'#4fe07a']]){c.fillStyle=col;c.beginPath();c.arc(bx+dx,by-4.5,1.6,0,7);c.fill()}
   for(const dx of[-w*.3,w*.3]){c.fillStyle='#ffffff';c.fillRect(Math.round(bx+dx)-.5,Math.round(by-h*.8)-1.5,1.5,1.5)}}}};
try{Object.assign(G,{EVO3,EVO3N});G.drawMochiOn=(cc,x,y,o)=>{const k=ctx;ctx=cc;try{drawMochi(x,y,o)}finally{ctx=k}}}catch(e){}
function evoFx(ev,x,y,col,front,tier,skc,sk){if(!(ev>=2))return;if(window.__evoT)window.__evoT++;const c=ctx,T=performance.now()/1000,cy=y-15;tier=tier|0;skc=skc||col;const SP=ev>=3&&EVO3[sk];
 if(!front){if(ev>=3){const g=c.createRadialGradient(x,cy,4,x,cy,28+Math.sin(T*3)*2);g.addColorStop(0,hexA(col,.55));g.addColorStop(1,hexA(col,0));c.fillStyle=g;c.beginPath();c.arc(x,cy,30,0,7);c.fill();
   if(SP){if(SP.b)SP.b(c,x,y,T);return}
   if(tier>=2){const fl=Math.sin(T*6)*.25,wc=tier>=3?'#ffd23f':'#ffffff';for(const sd of[-1,1]){c.save();c.translate(x+sd*11,cy-3);c.scale(sd,1);c.rotate(-.35+fl);for(let f=0;f<3;f++){c.fillStyle=f===0?wc:hexA(wc,.85-f*.15);c.beginPath();c.ellipse(9+f*2,-2+f*4,10-f*2,3.2,-.5+f*.35,0,7);c.fill()}c.strokeStyle=tier>=3?'#c48a00':'#b8c8e0';c.lineWidth=.8;c.beginPath();c.ellipse(9,-2,10,3.2,-.5,0,7);c.stroke();c.restore()}}
   if(tier>=1){const wv=Math.sin(T*4)*1.5;c.fillStyle=shade(skc.startsWith('#')?skc:'#888888',-45);c.beginPath();c.moveTo(x-11,cy-8);c.lineTo(x+11,cy-8);c.lineTo(x+16+wv,y-1);c.quadraticCurveTo(x,y+3,x-16+wv,y-1);c.closePath();c.fill();c.fillStyle='#ffd23f';c.fillRect(x-11,cy-9,22,2)}
   if(tier>=3){c.strokeStyle='rgba(255,210,63,.55)';c.lineWidth=2;c.beginPath();c.ellipse(x,cy+2,22,6,0,Math.PI,Math.PI*2);c.stroke()}}return}
 const n=ev>=3?5:3;for(let i=0;i<n;i++){const a=T*(ev>=3?2.2:1.6)+i*Math.PI*2/n,px=x+Math.cos(a)*21,py=cy+Math.sin(a)*9-2,tw=.5+.5*Math.sin(T*7+i*2);c.globalAlpha=.5+.5*tw;c.fillStyle=i%2?'#ffffff':col;const q=1.5+tw*1.5;c.fillRect(Math.round(px-q/2),Math.round(py-q/2),Math.round(q),Math.round(q))}c.globalAlpha=1;
 if(SP){if(SP.f)SP.f(c,x,y,T);return}
 if(ev>=3){if(tier>=3){c.strokeStyle='#ffd23f';c.lineWidth=2;c.beginPath();c.ellipse(x,cy+2,22,6,0,0,Math.PI);c.stroke()}
  // 왕관
  const big=tier>=3,w=big?9:7,h=big?8:6,by=cy-17+Math.sin(T*2.5)*1.2,bx=x+2;c.fillStyle='#ffd23f';c.beginPath();c.moveTo(bx-w,by);c.lineTo(bx-w,by-h*.6);c.lineTo(bx-w*.5,by-h*.2);c.lineTo(bx,by-h);c.lineTo(bx+w*.5,by-h*.2);c.lineTo(bx+w,by-h*.6);c.lineTo(bx+w,by);c.closePath();c.fill();
  c.strokeStyle='#b07800';c.lineWidth=.9;c.stroke();c.fillStyle='#fff6c0';c.fillRect(bx-w,by-1.5,w*2,1.5);
  c.fillStyle=skc;c.beginPath();c.arc(bx,by-h*.45,big?2.2:1.7,0,7);c.fill();c.fillStyle='rgba(255,255,255,.9)';c.fillRect(bx-.5,by-h*.45-1,1,1);
  if(big){c.fillStyle='#ff3b55';c.beginPath();c.arc(bx-w*.62,by-h*.25,1.2,0,7);c.arc(bx+w*.62,by-h*.25,1.2,0,7);c.fill()}}}
// 액세서리: 스킨과 같이 쓸 수 있어요 (머리 · 얼굴 · 몸)
const ACCS=[{id:'ac_ribbon',n:'분홍 리본',p:200,k:'head',d:'머리에 커다란 분홍 리본'},{id:'ac_glasses',n:'동그란 안경',p:250,k:'face',d:'똑똑해 보이는 동그란 안경'},{id:'ac_flower',n:'꽃 머리핀',p:200,k:'head',d:'노란 꽃 머리핀'},
 {id:'ac_headset',n:'헤드폰',p:350,k:'head',d:'음악을 듣는 헤드폰'},{id:'ac_wizard',n:'마법사 모자',p:500,k:'head',d:'별이 박힌 보라 마법사 모자'},{id:'ac_cat',n:'고양이 귀',p:400,k:'head',d:'쫑긋한 고양이 귀'},
 {id:'ac_star',n:'별 선글라스',p:300,k:'face',d:'반짝반짝 별 모양 선글라스'},{id:'ac_bowtie',n:'나비넥타이',p:250,k:'body',d:'멋쟁이 빨간 나비넥타이'},{id:'ac_halo',n:'천사 고리',p:600,k:'head',d:'머리 위에 떠 있는 빛나는 고리'},{id:'ac_horn',n:'꼬마 뿔',p:450,k:'head',d:'귀여운 꼬마 악마 뿔'}];
const ACC=Object.fromEntries(ACCS.map(a=>[a.id,a]));try{G.ACCS=ACCS}catch(e){}
function drawAcc(id,x,cy,rx,ry,ex,ey,t){const c=ctx,top=cy-ry;
 if(id==='ac_ribbon'){c.fillStyle='#ff6fa8';c.beginPath();c.moveTo(x+6,top+2);c.lineTo(x-2,top-6);c.lineTo(x-1,top+6);c.closePath();c.fill();c.beginPath();c.moveTo(x+6,top+2);c.lineTo(x+14,top-6);c.lineTo(x+13,top+6);c.closePath();c.fill();c.fillStyle='#e0407e';c.beginPath();c.arc(x+6,top+2,2.4,0,7);c.fill()}
 else if(id==='ac_glasses'){c.strokeStyle='#3a2a30';c.lineWidth=1.3;for(const sd of [-1,1]){c.beginPath();c.arc(x+sd*5+ex,cy-1+ey,4,0,7);c.stroke()}c.beginPath();c.moveTo(x-1+ex,cy-1+ey);c.lineTo(x+1+ex,cy-1+ey);c.stroke();c.fillStyle='rgba(180,220,255,.25)';for(const sd of [-1,1]){c.beginPath();c.arc(x+sd*5+ex,cy-1+ey,3.4,0,7);c.fill()}}
 else if(id==='ac_flower'){const fx=x-9,fy=top+5;for(let i=0;i<5;i++){const a=i/5*6.28;c.fillStyle='#ffd23f';c.beginPath();c.arc(fx+Math.cos(a)*3,fy+Math.sin(a)*3,2.4,0,7);c.fill()}c.fillStyle='#ff9a2a';c.beginPath();c.arc(fx,fy,1.8,0,7);c.fill()}
 else if(id==='ac_headset'){c.strokeStyle='#3a3a48';c.lineWidth=2.4;c.beginPath();c.arc(x,cy-2,rx-1,Math.PI*1.08,Math.PI*1.92);c.stroke();for(const sd of [-1,1]){c.fillStyle='#ff4d5e';c.beginPath();c.ellipse(x+sd*(rx-1),cy-1,3.2,4.6,0,0,7);c.fill();c.fillStyle='#3a3a48';c.fillRect(x+sd*(rx-1)-1.5,cy-3,3,4)}}
 else if(id==='ac_wizard'){c.fillStyle='#6a3ac8';c.beginPath();c.moveTo(x-11,top+3);c.quadraticCurveTo(x+2,top-10,x+5,top-20);c.lineTo(x+11,top+3);c.closePath();c.fill();c.fillStyle='#4a2490';c.beginPath();c.ellipse(x,top+3,14,3,0,0,7);c.fill();c.fillStyle='#ffd23f';for(const [a,b] of [[-2,-6],[3,-12],[5,-1]]){c.beginPath();c.arc(x+a,top+b,1.2,0,7);c.fill()}}
 else if(id==='ac_cat'){for(const sd of [-1,1]){c.fillStyle='#4a3a3a';c.beginPath();c.moveTo(x+sd*4,top+3);c.lineTo(x+sd*12,top-8);c.lineTo(x+sd*13,top+6);c.closePath();c.fill();c.fillStyle='#ff9ab0';c.beginPath();c.moveTo(x+sd*6,top+3);c.lineTo(x+sd*11,top-4);c.lineTo(x+sd*11.5,top+4);c.closePath();c.fill()}}
 else if(id==='ac_star'){for(const sd of [-1,1]){const sx=x+sd*5+ex,sy=cy-1+ey;c.fillStyle='#ff4dc4';c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?2.2:4.8;c.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r)}c.closePath();c.fill()}c.strokeStyle='#ff4dc4';c.lineWidth=1.2;c.beginPath();c.moveTo(x-1+ex,cy-2+ey);c.lineTo(x+1+ex,cy-2+ey);c.stroke();c.fillStyle='rgba(255,255,255,.8)';c.fillRect(x-6+ex,cy-3+ey,1.5,1.5);c.fillRect(x+4+ex,cy-3+ey,1.5,1.5)}
 else if(id==='ac_bowtie'){const by=cy+ry-4;c.fillStyle='#e0364a';c.beginPath();c.moveTo(x,by);c.lineTo(x-6,by-3.5);c.lineTo(x-6,by+3.5);c.closePath();c.fill();c.beginPath();c.moveTo(x,by);c.lineTo(x+6,by-3.5);c.lineTo(x+6,by+3.5);c.closePath();c.fill();c.fillStyle='#a8202e';c.fillRect(x-1.6,by-1.8,3.2,3.6)}
 else if(id==='ac_halo'){const hy=top-7+Math.sin(t*3)*1.2;c.strokeStyle='rgba(255,230,120,.45)';c.lineWidth=4;c.beginPath();c.ellipse(x,hy,9,3,0,0,7);c.stroke();c.strokeStyle='#ffe27a';c.lineWidth=1.8;c.beginPath();c.ellipse(x,hy,9,3,0,0,7);c.stroke()}
 else if(id==='ac_horn'){for(const sd of [-1,1]){c.fillStyle='#d03a3a';c.beginPath();c.moveTo(x+sd*5,top+3);c.quadraticCurveTo(x+sd*9,top-3,x+sd*11,top-7);c.quadraticCurveTo(x+sd*10,top+1,x+sd*10,top+4);c.closePath();c.fill()}}}

const rgbA=(hex,a)=>{const n=parseInt(hex.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
function skinTop(sk,x,top,t){const c=ctx;
 if(sk==='sk_strawberry'){c.fillStyle='#3fb54a';for(let i=0;i<5;i++){c.save();c.translate(x,top+3);c.rotate(-1.2+i*.6);c.beginPath();c.ellipse(0,-5,2.6,6,0,0,7);c.fill();c.restore()}c.fillStyle='#2e7d2a';c.fillRect(x-1,top-6,2,5)}
 else if(sk==='sk_pineapple'){for(let i=0;i<7;i++){c.save();c.translate(x,top+3);c.rotate(-1+i/6*2);c.fillStyle=i%2?'#3f9a3a':'#5fbf4a';c.beginPath();c.moveTo(-2.6,0);c.quadraticCurveTo(0,-15-(i%2?2:5),2.6,0);c.fill();c.restore()}}
 else if(sk==='sk_tangerine'||sk==='sk_peach'){c.strokeStyle='#6b4423';c.lineWidth=1.6;c.beginPath();c.moveTo(x,top+3);c.lineTo(x,top-3);c.stroke();c.fillStyle=sk==='sk_peach'?'#5fbf4a':'#3fae4a';c.save();c.translate(x+5,top-2);c.rotate(-.5);c.beginPath();c.ellipse(0,0,6,2.8,0,0,7);c.fill();c.restore()}
 else if(sk==='sk_grape'){const g=[[0,-4],[-4,-1],[4,-1],[-2,3],[2,3],[0,-8]];for(const [a,b] of g){const gr=c.createRadialGradient(x+a-1,top+b-1,.5,x+a,top+b,3.6);gr.addColorStop(0,'#c9a0ff');gr.addColorStop(1,'#6a2ab0');c.fillStyle=gr;c.beginPath();c.arc(x+a,top+b-1,3.4,0,7);c.fill()}c.fillStyle='#3fae4a';c.beginPath();c.ellipse(x+4,top-11,4.5,2,-.4,0,7);c.fill()}
 else if(sk==='sk_blueberry'){c.fillStyle='#2a3a8a';for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5;c.beginPath();c.ellipse(x+Math.cos(a)*3,top+4+Math.sin(a)*1.4,2.4,1.2,a,0,7);c.fill()}}
 else if(sk==='sk_melon'){c.strokeStyle='#6a8a3a';c.lineWidth=2.4;c.beginPath();c.moveTo(x,top+3);c.quadraticCurveTo(x+1,top-3,x+4,top-5);c.stroke()}
 else if(sk==='sk_choco'){const cs=['#ff9ab0','#7ec8ff','#ffe08a','#9af07a'];for(let i=0;i<7;i++){c.save();c.translate(x-9+i*3,top+3+Math.sin(i*1.7)*1.5);c.rotate(i);c.fillStyle=cs[i%4];c.fillRect(-1.8,-.7,3.6,1.4);c.restore()}}
 else if(sk==='sk_king'){const g=c.createLinearGradient(0,top-12,0,top+3);g.addColorStop(0,'#fff3a0');g.addColorStop(1,'#e0a000');c.fillStyle=g;c.beginPath();c.moveTo(x-10,top+3);c.lineTo(x-11,top-7);c.lineTo(x-5,top-2);c.lineTo(x,top-11);c.lineTo(x+5,top-2);c.lineTo(x+11,top-7);c.lineTo(x+10,top+3);c.closePath();c.fill();c.strokeStyle='#a06a00';c.lineWidth=.8;c.stroke();
  for(const [a,b,col] of [[-11,-7,'#3d8bff'],[0,-11,'#ff4d5e'],[11,-7,'#3fd07a']]){c.fillStyle=col;c.beginPath();c.arc(x+a,top+b,1.8,0,7);c.fill()}c.fillStyle='#ff4d5e';c.beginPath();c.arc(x,top-1,1.6,0,7);c.fill();c.fillStyle='rgba(255,255,255,'+(.5+.5*Math.sin(t*4))+')';c.beginPath();c.arc(x-4,top-5,.9,0,7);c.fill()}
 else if(sk==='sk_lemon'){c.fillStyle='#3fae4a';c.save();c.translate(x+4,top-1);c.rotate(-.4);c.beginPath();c.ellipse(0,0,6,2.6,0,0,7);c.fill();c.restore();c.fillStyle='#e6c400';c.beginPath();c.ellipse(x,top+1,2.2,2.6,0,0,7);c.fill()}
 else if(sk==='sk_cloud'){c.fillStyle='#ffffff';for(const [a,b,r] of [[-5,-1,4],[0,-4,5],[5,-1,4]]){c.beginPath();c.arc(x+a,top+b,r,0,7);c.fill()}}
 else if(sk==='sk_snow'){c.fillStyle='#ffffff';c.beginPath();c.ellipse(x,top+2,11,3.5,0,0,7);c.fill();const fx=x+4,fy=top-3;c.strokeStyle='#8fd0ff';c.lineWidth=1.2;for(let i=0;i<3;i++){const a=i*Math.PI/3;c.beginPath();c.moveTo(fx-Math.cos(a)*4,fy-Math.sin(a)*4);c.lineTo(fx+Math.cos(a)*4,fy+Math.sin(a)*4);c.stroke()}}
 else if(sk==='sk_aurora'){const T=(t||0);['#5fffc8','#4fb8ff','#c77dff'].forEach((col,i)=>{c.strokeStyle=col;c.globalAlpha=.85;c.lineWidth=1.6;c.beginPath();for(let k=-9;k<=9;k+=3)c.lineTo(x+k,top-2-i*2.5+Math.sin(k*.5+T*3+i)*1.5);c.stroke()});c.globalAlpha=1}
 else if(sk==='sk_panda'){c.fillStyle='#222';for(const sd of [-1,1]){c.beginPath();c.arc(x+sd*10,top+3,5,0,7);c.fill()}}
 else if(sk==='sk_galaxy'){c.fillStyle='#ffe27a';c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5+t,r=i%2?2:5;c.lineTo(x+5+Math.cos(a)*r,top-3+Math.sin(a)*r)}c.closePath();c.fill()}
 else if(sk==='sk_fire'){const f=Math.sin(t*12)*1.5;for(const [col,s] of [['#ff3d1a',1],['#ffb02e',.65],['#fff3a0',.35]]){c.fillStyle=col;c.beginPath();c.moveTo(x-8*s,top+3);c.quadraticCurveTo(x-7*s,top-8*s,x+f*s,top-16*s);c.quadraticCurveTo(x+7*s,top-8*s,x+8*s,top+3);c.closePath();c.fill()}}
 else if(sk==='sk_rainbow'){const cs=['#ff4d5e','#ff9a2a','#ffe14a','#5fd36a','#4f8dff','#9a5ad8'];c.lineWidth=1.6;cs.forEach((col,i)=>{c.strokeStyle=col;c.beginPath();c.arc(x,top+3,10-i*1.5,Math.PI,0);c.stroke()})}
 else if(sk==='sk_sakura'){for(let i=0;i<5;i++){c.save();c.translate(x+4,top+1);c.rotate(i/5*Math.PI*2+t*.2);c.fillStyle=i%2?'#ff9ac0':'#ffb8d2';c.beginPath();c.ellipse(0,-3.4,2.4,3.4,0,0,7);c.fill();c.restore()}c.fillStyle='#ffe08a';c.beginPath();c.arc(x+4,top+1,1.6,0,7);c.fill()}}
function skinPattern(sk,x,cy,rx,ry){const c=ctx;
 if(sk==='sk_strawberry'){c.fillStyle='#ffe27a';for(const [a,b] of [[-8,-4],[-2,-7],[5,-5],[9,0],[-10,3],[-4,1],[3,2],[7,6],[-6,7],[0,8]]){c.beginPath();c.ellipse(x+a,cy+b,.9,1.4,.3,0,7);c.fill()}}
 else if(sk==='sk_pineapple'){c.strokeStyle='rgba(176,120,20,.55)';c.lineWidth=1;for(let k=-30;k<=30;k+=6){c.beginPath();c.moveTo(x+k-15,cy-15);c.lineTo(x+k+15,cy+15);c.stroke();c.beginPath();c.moveTo(x+k+15,cy-15);c.lineTo(x+k-15,cy+15);c.stroke()}}
 else if(sk==='sk_tangerine'){c.fillStyle='rgba(220,110,10,.45)';for(let i=0;i<22;i++){const a=i*2.39,r=(i*37%13)/13;c.beginPath();c.arc(x+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r,.8,0,7);c.fill()}}
 else if(sk==='sk_watermelon'){c.fillStyle='#3f9a3a';c.fillRect(x-rx,cy+ry-5,rx*2,6);c.fillStyle='#e8ffe0';c.fillRect(x-rx,cy+ry-7,rx*2,2);c.fillStyle='#2a1a1a';for(const [a,b] of [[-11,-7],[11,-7],[-13,2],[13,2],[0,-10],[-6,-11],[6,-11]]){c.beginPath();c.ellipse(x+a,cy+b,.9,1.5,0,0,7);c.fill()}}
 else if(sk==='sk_peach'){const g=c.createLinearGradient(0,cy-ry,0,cy+ry);g.addColorStop(0,'rgba(255,110,140,.55)');g.addColorStop(.6,'rgba(255,110,140,0)');c.fillStyle=g;c.fillRect(x-rx,cy-ry,rx*2,ry*2);c.strokeStyle='rgba(220,90,110,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(x-2,cy-ry);c.quadraticCurveTo(x-5,cy-2,x-2,cy+5);c.stroke()}
 else if(sk==='sk_blueberry'){c.fillStyle='rgba(200,220,255,.18)';for(let i=0;i<12;i++){const a=i*2.1;c.beginPath();c.arc(x+Math.cos(a)*rx*.7,cy+Math.sin(a)*ry*.7,1.4,0,7);c.fill()}}
 else if(sk==='sk_melon'){c.strokeStyle='rgba(250,255,240,.85)';c.lineWidth=.9;for(let k=0;k<6;k++){c.beginPath();for(let i=0;i<=10;i++){const yy=cy-ry+k*5+Math.sin(i*1.3+k)*1.8;c.lineTo(x-rx+i*rx/5,yy)}c.stroke();c.beginPath();const xx=x-rx+k*6;for(let i=0;i<=10;i++)c.lineTo(xx+Math.sin(i*1.1+k)*1.8,cy-ry+i*ry/5);c.stroke()}}
 else if(sk==='sk_choco'){c.fillStyle='#4a2a18';c.beginPath();c.moveTo(x-rx,cy-ry);c.lineTo(x+rx,cy-ry);c.lineTo(x+rx,cy-10);for(let i=0;i<=8;i++){const xx=x+rx-i*rx/4;c.lineTo(xx,cy-10+(i%2?4:0)+Math.sin(i))}c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(x-5,cy-11,4,1.2,0,0,7);c.fill()}
 else if(sk==='sk_king'){c.fillStyle='#c22a3a';c.beginPath();c.moveTo(x-rx,cy+4);c.quadraticCurveTo(x,cy+9,x+rx,cy+4);c.lineTo(x+rx,cy+8);c.quadraticCurveTo(x,cy+13,x-rx,cy+8);c.fill();c.fillStyle='#fff';for(let i=-2;i<=2;i++){c.beginPath();c.arc(x+i*5,cy+8.5+Math.abs(i)*-.6,1,0,7);c.fill()}c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<4;i++){const a=i*1.7;c.beginPath();c.arc(x+Math.cos(a)*rx*.6,cy-4+Math.sin(a)*4,.8,0,7);c.fill()}}
 else if(sk==='sk_lemon'){c.fillStyle='rgba(230,190,0,.4)';for(let i=0;i<18;i++){const a=i*2.39,r=(i*37%13)/13;c.beginPath();c.arc(x+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r,.7,0,7);c.fill()}}
 else if(sk==='sk_mint'){c.fillStyle='#4a2a18';for(const [a,b] of [[-8,-5],[-1,-8],[6,-4],[10,2],[-11,3],[-4,2],[3,4],[8,8],[-7,8],[1,10]]){c.save();c.translate(x+a,cy+b);c.rotate(a);c.fillRect(-1.3,-.9,2.6,1.8);c.restore()}}
 else if(sk==='sk_snow'){c.fillStyle='rgba(150,200,255,.35)';c.beginPath();c.ellipse(x,cy+ry*.6,rx,ry*.5,0,0,7);c.fill();c.fillStyle='#ffffff';for(const [a,b] of [[-8,-5],[5,-7],[9,1],[-3,3],[-9,4],[3,8]]){c.fillRect(x+a-1,cy+b-.5,2,1);c.fillRect(x+a-.5,cy+b-1,1,2)}}
 else if(sk==='sk_aurora'){const T=performance.now()/1000;c.fillStyle='rgba(20,30,70,.55)';c.fillRect(x-rx,cy-ry,rx*2,ry*2);['#5fffc8','#4fb8ff','#c77dff'].forEach((col,i)=>{c.fillStyle=col;c.globalAlpha=.55;c.beginPath();c.moveTo(x-rx,cy+ry);for(let k=-rx;k<=rx;k+=2)c.lineTo(x+k,cy-3+i*4+Math.sin(k*.35+T*2+i*1.3)*3);c.lineTo(x+rx,cy+ry);c.closePath();c.fill()});c.globalAlpha=1;c.fillStyle='#ffffff';for(const [a,b] of [[-7,-8],[6,-6],[1,-10]])c.fillRect(x+a,cy+b,1,1)}
 else if(sk==='sk_cloud'){c.fillStyle='rgba(170,200,255,.35)';c.beginPath();c.ellipse(x,cy+ry*.7,rx,ry*.45,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.7)';for(const [a,b,r] of [[-8,-5,5],[6,-7,4],[9,2,4]]){c.beginPath();c.arc(x+a,cy+b,r,0,7);c.fill()}}
 else if(sk==='sk_panda'){c.fillStyle='#2a2a2a';for(const sd of [-1,1]){c.save();c.translate(x+sd*5.5,cy-.5);c.rotate(sd*.5);c.beginPath();c.ellipse(0,0,3.8,4.8,0,0,7);c.fill();c.restore()}}
 else if(sk==='sk_galaxy'){const g=c.createRadialGradient(x+6,cy+4,1,x+6,cy+4,rx);g.addColorStop(0,'rgba(190,90,255,.55)');g.addColorStop(1,'rgba(40,20,120,0)');c.fillStyle=g;c.fillRect(x-rx,cy-ry,rx*2,ry*2);c.fillStyle='#fff';for(let i=0;i<14;i++){const a=i*2.39,r=(i*53%17)/17;c.fillRect(x+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r,i%4?1:1.6,i%4?1:1.6)}}
 else if(sk==='sk_fire'){const g=c.createLinearGradient(0,cy-ry,0,cy+ry);g.addColorStop(0,'rgba(255,40,20,.5)');g.addColorStop(1,'rgba(255,220,80,.6)');c.fillStyle=g;c.fillRect(x-rx,cy-ry,rx*2,ry*2)}
 else if(sk==='sk_rainbow'){const cs=['#ff4d5e','#ff9a2a','#ffe14a','#5fd36a','#4f8dff','#9a5ad8'],h=ry*2/cs.length;cs.forEach((col,i)=>{c.fillStyle=col;c.globalAlpha=.75;c.fillRect(x-rx,cy-ry+i*h,rx*2,h+.5)});c.globalAlpha=1}
 else if(sk==='sk_sakura'){const g=c.createLinearGradient(0,cy,0,cy+ry);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,250,252,.7)');c.fillStyle=g;c.fillRect(x-rx,cy,rx*2,ry)}}
// 내 사진 스킨: 키로 서버에서 사진을 받아 한 번만 불러요
const PHOTO={};function photoImg(k){if(!k||!/^[0-9a-f]{10}$/.test(k))return null;let p=PHOTO[k];if(!p){p=PHOTO[k]={img:null};try{api('/api/photo?k='+k,null,15000).then(r=>{if(r&&r.img){const im=new Image();im.onload=()=>{p.img=im};im.src=r.img}}).catch(()=>{})}catch(e){}}return p.img}
function photoPut(k,src){const p=PHOTO[k]={img:null},im=new Image();im.onload=()=>{p.img=im};im.src=src}
try{G.photoImg=photoImg;G.photoPut=photoPut}catch(e){}
// 광장 캐릭터 크기 (설정 · 광장에서만)
const mszOf=()=>{const v=+((G.settings||{}).msz)||1;return Math.max(1,Math.min(2.2,v))};
function drawMochi(x,y,o){if((o.scale||1)!==1){drawMochiB(x,y,o);return}const own=o.look&&typeof P!=='undefined'&&o.look===P.look,sk=o.skin!==undefined?o.skin:(own?P.skin:null),ev=o.ev!==undefined?o.ev:(own?P.ev:0);
 if(ev>=2&&sk&&SKIN[sk]&&!o.flash){const tr=SK_TIER[sk]|0,col=TIER_C[tr],skc=SKIN[sk].c;evoFx(ev,x,y,col,false,tr,skc,sk);drawMochiB(x,y,o);evoFx(ev,x,y,col,true,tr,skc,sk)}else drawMochiB(x,y,o)}
function drawMochiB(x,y,o){const S=o.scale||1;if(S!==1){ctx.save();ctx.translate(x,y);ctx.scale(S,S);drawMochi(0,0,{...o,scale:1});ctx.restore();return}
 const ac=o.acc!==undefined?o.acc:(o.look&&typeof P!=='undefined'&&o.look===P.look?P.acc:null),headAc=ac&&ACC[ac]&&ACC[ac].k==='head';
 const sk=o.skin!==undefined?o.skin:(o.look&&typeof P!=='undefined'&&o.look===P.look?P.skin:null),SKd=sk&&SKIN[sk],body=SKd?SKd.c:(o.body||'#fff4e2');
 const w=o.walk?Math.sin(o.t*13):0,b=Math.abs(w)*2.5,sq=1+Math.abs(w)*.05;
 if(o.swing){const p=Math.min(1,o.swing.t/o.swing.dur),sn=Math.sin(p*Math.PI);x+=Math.cos(o.swing.ang)*sn*5;y+=Math.sin(o.swing.ang)*sn*2.5}
 const rx=15*sq,ry=13.5/sq,cy=y-15-b+(13.5-ry),behind=o.wpn&&!o.swing&&(o.dy||0)<-.55,c=ctx;
 const sg=c.createRadialGradient(x,y,1,x,y,14);sg.addColorStop(0,'rgba(0,0,0,.28)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;ell(x,y,14,5);c.fill();
 if(behind)drawWeapon(x,cy,o);
 // 발
 const fc=shade(body.startsWith('#')?body:'#fff4e2',-45);c.fillStyle=fc;ell(x-6+w*3,y-2.6,5.2,3.4);c.fill();ell(x+6-w*3,y-2.6,5.2,3.4);c.fill();
 // 몸: 말랑한 그라데이션
 if(o.flash){c.fillStyle='#ffffff'}else{const g=c.createRadialGradient(x-5,cy-7,1.5,x,cy+1,rx*1.15);g.addColorStop(0,shade(body,38));g.addColorStop(.55,body);g.addColorStop(1,shade(body,-34));c.fillStyle=g}
 c.beginPath();c.ellipse(x,cy,rx,ry,0,0,Math.PI*2);c.fill();
 const phI=sk==='sk_photo'&&!o.flash?photoImg((o.look&&o.look.ph)||o.ph||''):null;
 if(phI){c.save();c.beginPath();c.ellipse(x,cy,rx,ry,0,0,Math.PI*2);c.clip();c.drawImage(phI,x-rx,cy-ry,rx*2,ry*2);c.restore()}
 else if(sk&&!o.flash){c.save();c.beginPath();c.ellipse(x,cy,rx,ry,0,0,Math.PI*2);c.clip();skinPattern(sk,x,cy,rx,ry);c.restore()}
 c.strokeStyle=rgbA(body.startsWith('#')?body:'#888888',1);c.strokeStyle=shade(body,-60);c.globalAlpha=.55;c.lineWidth=1.3;c.beginPath();c.ellipse(x,cy,rx,ry,0,0,Math.PI*2);c.stroke();c.globalAlpha=1;
 // 반짝임
 c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(x-6,cy-7,4.2,2.4,-.35,0,7);c.fill();c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(x-1.5,cy-9,1,0,7);c.fill();
 // 얼굴
 const ex=(o.dx||0)*3.5,ey=(o.dy||0)*1.5,blink=((o.t||0)%3.7)<.12;
 if(phI){}else if(blink){c.strokeStyle='#24242c';c.lineWidth=1.5;for(const s of [-1,1]){c.beginPath();c.moveTo(x+s*5+ex-2.3,cy-1+ey);c.lineTo(x+s*5+ex+2.3,cy-1+ey);c.stroke()}}
 else for(const s of [-1,1]){c.fillStyle='#24242c';ell(x+s*5+ex,cy-1+ey,2.5,3.3);c.fill();c.fillStyle='#ffffff';c.beginPath();c.arc(x+s*5+ex-.8,cy-2.4+ey,1,0,7);c.fill();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(x+s*5+ex+.9,cy+.4+ey,.5,0,7);c.fill()}
 if(!phI)for(const s of [-1,1]){const cg=c.createRadialGradient(x+s*9+ex,cy+4,.3,x+s*9+ex,cy+4,3.6);cg.addColorStop(0,'rgba(255,90,130,.65)');cg.addColorStop(1,'rgba(255,90,130,0)');c.fillStyle=cg;ell(x+s*9+ex,cy+4,3.8,2.4);c.fill()}
 if(!phI){c.strokeStyle='#3a2a30';c.lineWidth=1.2;c.lineCap='round';c.beginPath();c.arc(x+ex-1.3,cy+3+ey,1.3,.15,Math.PI-.4);c.stroke();c.beginPath();c.arc(x+ex+1.3,cy+3+ey,1.3,.4,Math.PI-.15);c.stroke();c.lineCap='butt'}
 if(sk){if(o.look&&o.look.hat&&o.look.hat!=='sprout')drawHat(o.look,x,cy-ry+.5,(o.dx||0)>=0?1:-1);else if(!headAc||ac==='ac_halo'||ac==='ac_flower'||ac==='ac_ribbon')skinTop(sk,x,cy-ry+.5,o.t||0)}
 else if(!headAc||(o.look&&o.look.hat&&o.look.hat!=='sprout')||ac==='ac_halo'||ac==='ac_flower'||ac==='ac_ribbon')drawHat(o.look||{},x,cy-13,(o.dx||0)>=0?1:-1);
 if(ac&&ACC[ac]&&!o.flash)drawAcc(ac,x,cy,rx,ry,ex,ey,o.t||0);
 if(o.wpn&&!behind)drawWeapon(x,cy,o)}
const _skp={};function skinPrev(id,ph,ev){const key=id+(ph||'')+(ev||'');if(_skp[key])return _skp[key];const c=document.createElement('canvas');c.width=c.height=128;const keep=ctx;ctx=c.getContext('2d');
 try{ctx.scale(2,2);drawMochi(32,58,{skin:id||null,ev:ev||0,body:'#fff4e2',look:id?{ph:ph||''}:{hat:'sprout'},dx:0,dy:.4,t:1,walk:false,scale:1.3})}finally{ctx=keep}const u=c.toDataURL();if(id!=='sk_photo'||(ph&&photoImg(ph)))_skp[key]=u;return u}
try{G.SKINS=SKINS;G.skinPrev=skinPrev}catch(e){}
const _acp={};function accPrev(id){if(_acp[id])return _acp[id];const c=document.createElement('canvas');c.width=c.height=128;const keep=ctx;ctx=c.getContext('2d');try{ctx.scale(2,2);drawMochi(32,58,{skin:(typeof P!=='undefined'&&P.skin)||null,acc:id||null,body:'#fff4e2',look:{},dx:0,dy:.4,t:1,walk:false,scale:1.3})}finally{ctx=keep}return _acp[id]=c.toDataURL()}
// 무기 그리기: 종류별(검·막대·단검·지팡이·활) 대기 자세 + 공격 동작
function drawSlash(f,k){const head=Math.min(1,k/.42),a0=f.ang-f.arc/2,ha=a0+f.arc*(1-Math.pow(1-head,3)),span=Math.min(f.arc*.85,ha-a0),fade=k<.42?1:1-(k-.42)/.58;
 if(span<=.01)return;const R=f.r,W=Math.max(7,R*.22),n=20;ctx.save();ctx.globalCompositeOperation='lighter';
 const path=wid=>{ctx.beginPath();for(let i=0;i<=n;i++){const a=ha-span+span*i/n;ctx.lineTo(f.x+Math.cos(a)*R,f.y+Math.sin(a)*R)}for(let i=n;i>=0;i--){const t=i/n,a=ha-span+span*t,th=wid*Math.pow(t,1.5);ctx.lineTo(f.x+Math.cos(a)*(R-th),f.y+Math.sin(a)*(R-th))}ctx.closePath()};
 ctx.fillStyle=hexA(f.col,.5*fade);path(W);ctx.fill();ctx.fillStyle=`rgba(255,255,255,${.92*fade})`;path(W*.32);ctx.fill();ctx.restore()}
// ---------------- 미니맵 ----------------
const PXC={},PXQ={};
const pkey=str=>{let h=5381;for(let i=0;i<str.length;i++)h=(h*33^str.charCodeAt(i))>>>0;return'k'+h.toString(36)};
function pixelProcess(c,N,outline){const x=c.getContext('2d'),d=x.getImageData(0,0,N,N),a=d.data,solid=new Uint8Array(N*N);
 for(let i=0;i<N*N;i++){const o=i*4;if(a[o+3]<110){a[o+3]=0}else{a[o+3]=255;solid[i]=1;for(let k=0;k<3;k++)a[o+k]=Math.min(255,Math.round(a[o+k]/24)*24)}}
 if(outline)for(let y=0;y<N;y++)for(let X=0;X<N;X++){const i=y*N+X;if(solid[i])continue;if((X>0&&solid[i-1])||(X<N-1&&solid[i+1])||(y>0&&solid[i-N])||(y<N-1&&solid[i+N])){const o=i*4;a[o]=16;a[o+1]=14;a[o+2]=34;a[o+3]=255}}
 x.putImageData(d,0,0);return c.toDataURL()}
function pxIcon(svg,N=16,outline=true){svg=svg.replace(/currentColor/g,'#eef1f8');if(!/xmlns=/.test(svg))svg=svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');if(!/<svg[^>]*\swidth=/.test(svg))svg=svg.replace('<svg','<svg width="64" height="64"');
 const k=pkey(svg+N+outline);if(PXC[k])return `<img class="px" alt="" src="${PXC[k]}">`;
 if(!PXQ[k]){PXQ[k]=1;const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(im,1,1,N-2,N-2);
  PXC[k]=pixelProcess(c,N,outline);document.querySelectorAll(`img[data-pk="${k}"]`).forEach(e=>{e.src=PXC[k];e.removeAttribute('data-pk')})};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}
 return `<img class="px" alt="" data-pk="${k}" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==">`}
// 손으로 찍은 픽셀 아트 (16x16)
function gridIcon(rows,pal){const k=pkey(rows.join('')+JSON.stringify(pal));if(PXC[k])return `<img class="px" alt="" src="${PXC[k]}">`;
 const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');rows.forEach((r,y)=>{for(let X=0;X<r.length;X++){const col=pal[r[X]];if(col){x.fillStyle=col;x.fillRect(X,y,1,1)}}});PXC[k]=c.toDataURL();return `<img class="px" alt="" src="${PXC[k]}">`}
const POTION_ROWS=["................","......oooo......",".....okkKKo.....",".....oKKKKo.....","......ogwo......","......ogGo......",".....oogGoo.....","....ogwggGGo....","...ogwgggggGo...","..owLLLLLLLLMo..","..oLwMMMMMMMDo..","..oLMMMMMMMMDo..","..oMMMMMMwMMDo..","...oMMMMMMMDo...","....oDDDDDDo....",".....oooooo....."];
const POTION_PAL={hp_potion:['#ff8a9a','#e2304d','#9a1030'],mp_potion:['#8ac2ff','#2f6ff0','#1a3c9a'],haste_potion:['#8ff5cf','#18c98d','#0a7a55']};
const GEM_ROWS=["................","................","................",".....oooooo.....","....oLwLLMMo....","...oLwLLLMMMo...","..oLLLLLMMMMDo..","..oooooooooooo..","..oMMMMMMMMMDo..","...oMMMMMMMDo...","....oMMMMMDo....",".....oMMMDo.....","......oMDo......",".......oo.......","................","................"];
function hexOf(rgb){const m=rgb.match(/\d+/g);return'#'+m.slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join('')}
// 스킬 아이콘 (종류별)
const ICON={
 melee:c=>`<svg viewBox="0 0 24 24"><path d="M5 19L17 7l3-3-.6 3.4L7 20z" fill="${c}" stroke="#fff" stroke-width="1.2"/><path d="M5 14l5 5" stroke="#ffd34d" stroke-width="2.4"/></svg>`,
 proj:c=>`<svg viewBox="0 0 24 24"><path d="M1 15Q7 12 11 12" stroke="${c}" stroke-width="3" opacity=".6" fill="none"/><circle cx="16" cy="11" r="6" fill="${c}" stroke="#fff" stroke-width="1.2"/></svg>`,
 aoe:c=>`<svg viewBox="0 0 24 24"><path d="M12 1l2.6 6.5L21 5l-3 6.3L23 15l-6.6.6L16 23l-4-5.3L8 23l-.4-7.4L1 15l5-3.7L3 5l6.4 2.5z" fill="${c}" stroke="#fff" stroke-width="1.1"/></svg>`,
 dash:c=>`<svg viewBox="0 0 24 24"><path d="M3 7h11M1 12h15M4 17h10" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="M15 5l6 7-6 7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`,
 buff:c=>`<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V5z" fill="${c}" stroke="#fff" stroke-width="1.3"/><path d="M12 7v9M8 11.5h8" stroke="#fff" stroke-width="2.2"/></svg>`};
const skillIcon=s=>pxIcon(ICON[s.type](s.col||'#ffffff').replace(/stroke-width="1\.[0-9]"/g,'stroke-width="2"'),16);
// ---------------- HUD ----------------
let hudT=0;
function esc(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function bubbleNow(x,y,text){ctx.font='11px Galmuri11,system-ui,sans-serif';const lines=[];let cur='';for(const ch of text){if(ctx.measureText(cur+ch).width>150){lines.push(cur);cur=ch}else cur+=ch}if(cur)lines.push(cur);
 const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+14,h=lines.length*14+8,bx=Math.round(x-w/2),by=Math.round(y-h);
 ctx.fillStyle='#100e22';ctx.fillRect(bx-2,by-2,w+4,h+4);ctx.fillRect(Math.round(x)-5,by+h,10,6);ctx.fillStyle='#ffffff';ctx.fillRect(bx,by,w,h);ctx.fillRect(Math.round(x)-3,by+h,6,4);
 ctx.fillStyle='#100e22';ctx.textAlign='center';lines.forEach((l,i)=>ctx.fillText(l,Math.round(x),by+15+i*14))}
// ---- 친구·온라인 창 ----
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))]);
G.auth='checking';
function loadScript(src){return new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=src;sc.onload=res;sc.onerror=()=>rej(new Error('load '+src));document.head.appendChild(sc)})}
async function fbLoad(){if(window.firebase&&window.firebase.database)return;const base='https://www.gstatic.com/firebasejs/10.12.2/';
 for(const n of ['firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js','firebase-database-compat.js'])await loadScript(base+n)}
function fbDb(fs){const wd=p=>{const r=fs.doc(p);return{get:async()=>{const x=await r.get();return{id:x.id,exists:x.exists,data:()=>x.data()}},set:d=>r.set(d),delete:()=>r.delete()}};
 const wq=q=>({where:(k,o,v)=>wq(q.where(k,o,v)),orderBy:(k,d)=>wq(q.orderBy(k,d)),limit:n=>wq(q.limit(n)),get:async()=>{const x=await q.get();const docs=x.docs.map(d=>({id:d.id,exists:true,data:()=>d.data()}));return{docs,empty:x.empty,size:x.size}}});
 return{doc:wd,collection:p=>wq(fs.collection(p))}}
const FB_ERR={'auth/email-already-in-use':'이미 있는 아이디예요. 다른 아이디를 쓰거나 로그인해 주세요','auth/invalid-email':'아이디는 한글 2~10자 또는 영문 소문자·숫자 4~16자예요','auth/weak-password':'비밀번호는 6자 이상이어야 해요',
 'auth/missing-password':'비밀번호를 입력하세요','auth/invalid-credential':'아이디 또는 비밀번호가 맞지 않아요','auth/wrong-password':'아이디 또는 비밀번호가 맞지 않아요','auth/user-not-found':'아이디 또는 비밀번호가 맞지 않아요',
 'auth/too-many-requests':'시도가 너무 많아요. 잠시 후 다시 해 주세요','auth/network-request-failed':'인터넷 연결을 확인하세요','auth/operation-not-allowed':'서버에서 로그인 기능이 꺼져 있어요 (관리자 설정 필요)'};
const fbMsg=e=>FB_ERR[e&&e.code]||'잠시 후 다시 시도해 주세요';