
// =====================================================================
//  초록 포탈 · 모찌 점프 타워 — 발판을 뛰어 올라 꼭대기에 먼저 닿으면 승리!
//  발판: 풀밭(보통) · 구름(밟으면 사라져요) · 돌(좌우로 움직여요) · 얼음(미끄러워요) · 스프링(높이 튀어요)
// =====================================================================
const Jump=(()=>{
const GRAV=1550,VJ=640,SPRING=930,MOVE=165,BASE_W=360,BASE_F=64;let JW=BASE_W,FLOORS=BASE_F;
// 관리자 /가로 /세로 : 탑 크기 바꾸기 (바꾼 판은 공식 기록에 안 남아요)
let CUS={w:null,f:null};try{CUS=JSON.parse(sessionStorage.getItem('mochi_jsize')||'{}')||{}}catch(e){}
const KX=()=>JW/BASE_W,KW=()=>Math.max(1,JW/BASE_W);
function mySize(){return(CUS.w||CUS.f)?[CUS.w||BASE_W,CUS.f||BASE_F]:null}
function roomSize(){const m=mySize();if(m)return m;if(S&&S.list)for(const o of S.list)if(o.remote&&o.sz)return o.sz;return null}
function applySize(z){JW=z?z[0]:BASE_W;FLOORS=z?z[1]:BASE_F}
const COLS=['#fff4e2','#a9d4ff','#ffb3c4','#b8f0a6'];
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
let cv,cx,VWj=0,VHj=0,dpr=1,running=false,raf=0,last=0,S=null;
const MPJ={on:false,host:false,room:null,hostPeer:'',me:'',peers:new Map(),unsub:null,sendT:0};
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let keysJ={};
// ---------------- 타워 만들기 (같은 seed → 같은 타워) ----------------
function makeTower(seed){const r=rng(seed),pl=[],floors=[];let y=0,cxm=JW/2;
 pl.push({f:0,x:0,y:0,w:JW,t:'ground',bx:0});floors.push(0);
 for(let k=1;k<=FLOORS;k++){const h=k/FLOORS;const gap=74+h*22+r()*6;y-=gap;floors.push(y);
  const kx=KX(),kw=KW();const w=Math.round((88-h*36+r()*22)*kw);let nx=cxm+(r()-.5)*2*(70+h*32)*kx;nx=Math.max(w/2+12,Math.min(JW-w/2-12,nx));
  const roll=r();let t='grass';const pm=pl.length&&pl[pl.length-1].t==='move';
  if(k>3){if(roll<.16+h*.1)t='cloud';else if(roll<.3+h*.12&&!pm)t='move';else if(roll<.44+h*.1)t='ice';else if(roll<.5+h*.06&&k%5!==0)t='spring'}
  if(k===FLOORS)t='goal';
  const p={f:k,x:nx-w/2,y,w:t==='goal'?JW:w,t,bx:nx-w/2,amp:0,sp:0,ph:r()*6.3};
  if(t==='goal'){p.x=0;p.bx=0}
  if(t==='move'){p.amp=Math.max(0,Math.min(60*kx,(JW-w-24)/2));p.sp=1.1+r()*.9;p.bx=Math.max(12+p.amp,Math.min(JW-w-12-p.amp,nx-w/2))}
  if(t==='spring'){p.w=Math.max(Math.round(56*kw),w-Math.round(20*kw));p.x=p.bx=Math.max(12,Math.min(JW-p.w-12,nx-p.w/2))}
  pl.push(p);cxm=nx;
  // 장식용 보조 발판 (밟을 수 있어요)
  if(k<FLOORS&&r()<.5){const w2=Math.round((52+r()*30)*kw);let x2=nx+(r()<.5?-1:1)*(110+r()*60)*kx;x2=Math.max(w2/2+12,Math.min(JW-w2/2-12,x2));if(Math.abs(x2-nx)>w2/2+w/2+20)pl.push({f:k,x:x2-w2/2,y:y-(r()<.4?26:0),w:w2,t:'grass',bx:x2-w2/2,deco:1,ph:0,amp:0,sp:0})}}
 return{pl,floors,top:y}}
const platX=(p,t)=>p.t==='move'?p.bx+p.amp*Math.sin(t*p.sp+p.ph):p.x;
function crumbled(p,t){const c=p.cr;if(c==null)return false;return t>c&&t<c+3.2}

// ---------------- 콤보: 멈추지 않고 계속 위층으로 올라가면 점프 · 달리기가 세져요 ----------------
// 새 층에 내려앉을 때마다 +1 · 아래층으로 떨어지거나 3초 동안 못 올라가면 끊겨요 · 30콤보에서 최고 (점프 +16%, 속도 +14%)
const CB_T=3,CB_MAX=30;
function combo(q,p){if(p.f>q.cbF){q.cb++;q.cbF=p.f;q.cbT=0;q.cbMax=Math.max(q.cbMax,q.cb);
  if(q.me){if(q.cb%10===0){S.fx.push({k:'txt',x:q.x,y:q.y-50,s:`${q.cb}콤보! 점프 UP`,t:0});G.vib(40);try{G.Music.beep(660+q.cb*8,.08)}catch(e){}}else if(q.cb>=3&&q.cb%5===0)S.fx.push({k:'txt',x:q.x,y:q.y-46,s:`${q.cb}콤보!`,t:0})}}
 else if(p.f<q.cbF){if(q.me&&q.cb>=5)S.fx.push({k:'txt',x:q.x,y:q.y-46,s:'콤보 끊김…',t:0});q.cb=0;q.cbF=p.f}}
function comboHud(W,sat){const q=S.me;if(!q||q.fin!=null||q.cb<2)return;const k=Math.min(q.cb,CB_MAX)/CB_MAX,left=Math.max(0,1-q.cbT/CB_T),x=W/2,y=36+sat;
 const col=q.cb>=30?`hsl(${(performance.now()/5)%360},95%,65%)`:q.cb>=20?'#ff7a3a':q.cb>=10?'#ffd23f':'#ffffff';
 cx.textAlign='center';cx.font=`700 ${18+Math.round(k*8)}px Galmuri11,system-ui,sans-serif`;cx.lineWidth=4;cx.strokeStyle='#14162c';cx.strokeText(`${q.cb} 콤보`,x,y);cx.fillStyle=col;cx.fillText(`${q.cb} 콤보`,x,y);
 cx.fillStyle='rgba(20,22,44,.8)';cx.fillRect(x-40,y+6,80,6);cx.fillStyle=left<.3?'#ff6a6a':col;cx.fillRect(x-39,y+7,Math.round(78*left),4);
 cx.font='700 10px Galmuri11,system-ui,sans-serif';cx.fillStyle='#bfe6ff';const s=`점프 +${Math.round(16*k)}% · 속도 +${Math.round(14*k)}%`;cx.strokeText(s,x,y+24);cx.fillText(s,x,y+24);cx.textAlign='left'}
// ---------------- 달리는 모찌 ----------------
function mk(o){return{x:JW/2,y:0,vx:0,vy:0,face:1,on:false,coy:0,buf:0,hold:false,pl:null,fin:null,walk:false,maxH:0,falls:0,item:null,slip:0,stun:0,chute:false,shield:0,feather:0,airJ:0,boots:0,noCut:0,cb:0,cbF:0,cbT:0,cbMax:0,...o}}
function makeBoxes(tw){const bx=[];for(const p of tw.pl){if(p.deco||p.t==='goal'||p.t==='ground'||p.t==='spring'||p.f%4!==2)continue;bx.push({id:p.f,p})}return bx}
const boxPos=b=>({x:platX(b.p,gt())+b.p.w/2,y:b.p.y-30});
const hasFoes=()=>S.list.some(q=>!q.me&&q.fin==null);
const FOE_ITEMS=['candy','swap','blizzard'];
let itemBag=[],forcedIt=null,infIt=null;try{forcedIt=sessionStorage.getItem('mochi_jforce')||null;infIt=sessionStorage.getItem('mochi_jinf')||null}catch(e){}
// 무한 아이템: infIt = 아이템 id(그 아이템을 무한으로) 또는 '*'(처음 먹은 아이템을 무한으로). S.infLock = 이번 판에 무한인 아이템
function infLockNow(q,id){if(!S||!q||!q.me)return;S.infLock=id;q.item=id;markCustom();S.fx.push({k:'txt',x:q.x,y:q.y-64,s:ITEM_NAME[id]+' 무한!',t:0})}
function roomForced(){if((G.comp&&G.comp.is('jump')))return null;if(forcedIt)return forcedIt;if(S&&S.list)for(const o of S.list)if(o.remote&&o.fi&&ITEM_NAME[o.fi])return o.fi;return null}
function markCustom(){if(!S)return;const why=[];if(JW!==BASE_W)why.push('가로 '+JW);if(FLOORS!==BASE_F)why.push('세로 '+FLOORS+'층');if(roomForced())why.push('아이템 '+ITEM_NAME[roomForced()]);if(S.infLock)why.push(ITEM_NAME[S.infLock]+' 무한');if(why.length){const prev=S.custom?S.custom.split(' · '):[];S.custom=[...new Set([...prev,...why])].join(' · ')}}
function pickItem(){{const f=roomForced();if(f){markCustom();return f}}const foes=hasFoes();if(!itemBag.length){itemBag=['banana','chute','candy','swap','rocket','shield','feather','cloud','blizzard','boots'];for(let i=itemBag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[itemBag[i],itemBag[j]]=[itemBag[j],itemBag[i]]}}
 let it=itemBag.pop();for(let k=0;k<12&&!foes&&FOE_ITEMS.includes(it);k++){if(!itemBag.length)itemBag=['banana','chute','rocket','shield','feather','cloud','boots'];it=itemBag.pop()}return it}
const ITEM_NAME={banana:'바나나',chute:'낙하산',candy:'이상한 사탕',swap:'교환',rocket:'로켓',shield:'보호막',feather:'깃털',cloud:'구름 발판',blizzard:'눈보라',boots:'스프링 신발'};
function newState(seed,list){const tw=makeTower(seed);return{seed,tw,boxes:makeBoxes(tw),got:{},bananas:[],clouds:[],list,t:-3.5,st:0,res:false,banner:null,me:list.find(q=>q.me),fx:[],finCount:0,start:0}}
const gt=()=>S.st?(Date.now()-S.st)/1000:S.t;
function jumpIn(){return keysJ['w']||keysJ['arrowup']||keysJ[' ']||jbtn}
let jbtn=false;
function stepQ(q,dt,t){if(q.fin!=null){q.vx*=.9;q.walk=false;return}
 q.slip=Math.max(0,q.slip-dt);q.stun=Math.max(0,q.stun-dt);q.shield=Math.max(0,q.shield-dt);q.feather=Math.max(0,q.feather-dt);q.boots=Math.max(0,q.boots-dt);if(q.boots<=0)q.bootsN=0;q.noCut=Math.max(0,q.noCut-dt);if(q.feather<=0)q.airJ=0;
 let ix=((keysJ['d']||keysJ['arrowright']?1:0)-(keysJ['a']||keysJ['arrowleft']?1:0))+(Math.abs(joy.x)>.15?joy.x:0);ix=Math.max(-1,Math.min(1,ix));if(q.stun>0)ix=0;
 const want=q.stun>0||q.slip>0?false:jumpIn();if(want&&!q.hold)q.buf=.13;q.hold=want;q.buf=Math.max(0,q.buf-dt);q.coy=Math.max(0,q.coy-dt);
 q.cbT+=dt;if(q.cb>0&&q.cbT>CB_T){if(q.me&&q.cb>=5)S.fx.push({k:'txt',x:q.x,y:q.y-46,s:'콤보 끝!',t:0});q.cb=0}const cbk=Math.min(q.cb,CB_MAX)/CB_MAX;
 const ice=q.pl&&q.pl.t==='ice'&&q.on;let acc=ice?420:(q.on?2600:1500);if(q.slip>0)acc=70;if(q.stun>0)acc=900;if(q.chute&&!q.on)acc=2100;const tgt=ix*MOVE*KW()*(q.chute&&!q.on?1.25:1)*(1+.14*cbk);
 if(Math.abs(tgt-q.vx)<acc*dt)q.vx=tgt;else q.vx+=Math.sign(tgt-q.vx)*acc*dt;if(ix!==0)q.face=ix>0?1:-1;
 if(q.buf>0&&(q.on||q.coy>0)){q.vy=-VJ*(q.boots>0?1+.32*Math.max(1,q.bootsN||1):1)*(1+.16*cbk);if(cbk>.3)S.fx.push({k:'fire',x:q.x,y:q.y+2,t:0});if(q.me)skBurst(SKP.jump,P.skin,q.x,q.y-4,9,50);q.on=false;q.coy=0;q.buf=0;q.pl=null;S.fx.push({k:'puff',x:q.x,y:q.y,t:0});if(q.boots>0)S.fx.push({k:'txt',x:q.x,y:q.y-40,s:(q.bootsN||1)>1?`뿅×${q.bootsN}!`:'뿅!',t:0})}
 else if(q.buf>0&&q.airJ>0&&!q.on){q.vy=-VJ*.92;q.airJ--;q.buf=0;S.fx.push({k:'feath',x:q.x,y:q.y,t:0})}
 if(!want&&q.vy<-260&&q.noCut<=0)q.vy*=Math.pow(.02,dt);  // 짧게 누르면 낮은 점프
 const py=q.y;q.vy+=GRAV*dt;q.vy=Math.min(q.vy,900);
 if(q.chute)q.vy=Math.min(q.vy,150);if(q.noCut>0&&Math.random()<.7)S.fx.push({k:'fire',x:q.x+(Math.random()-.5)*8,y:q.y+4,t:0});
 // 올라탄 움직이는 발판 따라가기
 if(q.on&&q.pl&&q.pl.t==='move'){q.x+=platX(q.pl,t)-q.pl.px}
 q.x+=q.vx*dt;q.y+=q.vy*dt;
 if(q.x<12){q.x=12;q.vx=Math.max(0,q.vx)}if(q.x>JW-12){q.x=JW-12;q.vx=Math.min(0,q.vx)}
 // 착지 (아래로 떨어질 때 발판 윗면만)
 let landed=null;
 if(q.vy>=0){const fk=S.tw.floors;for(const p of S.clouds.length?[...S.clouds,...S.tw.pl]:S.tw.pl){if(p.y<py-6||p.y>q.y+14)continue;if(Math.abs(p.y-q.y)>60&&p.y<py)continue;
   if(p.t==='cloud'&&crumbled(p,t))continue;const x0=platX(p,t);if(q.x>x0-8&&q.x<x0+p.w+8&&py<=p.y+3&&q.y>=p.y){landed=p;break}}}
 if(landed){const p=landed;q.y=p.y;q.vy=0;if(!q.on){S.fx.push({k:'puff',x:q.x,y:q.y,t:0,s:1});if(p.f>=0)combo(q,p)}q.on=true;q.pl=p;q.coy=0;
  if(p.t==='cloud'&&p.cr==null)p.cr=t+.5;
  if(p.t==='spring'){q.vy=-SPRING;q.on=false;q.pl=null;S.fx.push({k:'txt',x:q.x,y:q.y-40,s:'붕!',t:0})}
  if(p.t==='goal'&&q.fin==null){q.fin=t;S.finCount++;q.place=S.finCount;if(q.me)fanfare(q)}}
 else{if(q.on){q.coy=.1}q.on=false}
 if(q.pl&&q.pl.t==='move')q.pl.px=platX(q.pl,t);
 if(q.pl&&q.pl.t==='cloud'&&crumbled(q.pl,t)){q.on=false;q.pl=null}
 const prevMax=q.maxH;q.maxH=Math.max(q.maxH,-q.y);if(q.me&&q.y>q.lastY+200)q.falls++;q.lastY=q.maxH>0?-q.maxH:0;
 q.walk=q.on&&Math.abs(q.vx)>20;
 if(q.on&&q.slip<=0)for(let i=S.bananas.length-1;i>=0;i--){const b=S.bananas[i];if(b.by===q.id)continue;if(Math.abs(q.x-b.x)<15&&Math.abs(q.y-b.y)<12){S.bananas.splice(i,1);if(q.shield>0){S.fx.push({k:'txt',x:q.x,y:q.y-46,s:'보호막!',t:0});break}q.slip=1.5;if(q.me)G.vib(100);q.vx=q.face*MOVE*1.5;q.vy=-200;q.on=false;q.pl=null;S.fx.push({k:'txt',x:q.x,y:q.y-46,s:'꽈당!',t:0});break}}
 if(q.me&&!q.item&&q.stun<=0)for(const b of S.boxes){if(S.got[b.id])continue;const bp=boxPos(b);if(Math.abs(q.x-bp.x)<22&&Math.abs(q.y-14-bp.y)<26){S.got[b.id]=1;q.item=pickItem();if(infIt==='*'&&!S.infLock&&!S.cmpLim)infLockNow(q,q.item);S.fx.push({k:'txt',x:q.x,y:q.y-50,s:ITEM_NAME[q.item]+'!',t:0});break}}}
function openChute(q){if(q.chute)return;q.chute=true;if(q.me)S.fx.push({k:'txt',x:q.x,y:q.y-50,s:'낙하산 펼침!',t:0})}
function dropChute(q){if(!q.chute)return;q.chute=false;S.fx.push({k:'chuteoff',x:q.x,y:q.y-70,t:0});S.fx.push({k:'txt',x:q.x,y:q.y-50,s:'낙하산 버림',t:0})}
function nearestFoe(){const q=S.me;let best=null,bd=1e9;for(const o of S.list){if(o===q||o.fin!=null)continue;const d=Math.hypot(o.x-q.x,(o.y-q.y)*.8);if(d<bd){bd=d;best=o}}return best}
// 아이템 버튼: 누르면 바로 써요 (낙하산이 펼쳐져 있으면 먼저 버려요)
function useItem(){const q=S&&S.me;if(!running||!q||gt()<0||q.fin!=null)return;
 if(q.chute){dropChute(q);return}
 if(!q.item||q.stun>0)return;const it=q.item;q.item=S.infLock===it?it:null;const say=s=>S.fx.push({k:'txt',x:q.x,y:q.y-46,s,t:0});
 if(it==='banana'){let x=q.x,y=q.y;if(!q.on){let best=null;for(const p of S.tw.pl){if(p.y<q.y-2)continue;const x0=platX(p,gt());if(q.x>x0&&q.x<x0+p.w&&(!best||p.y<best.y))best=p}if(best)y=best.y}
  const b={id:q.id+':'+(++MPJ.bSeq),x,y,by:q.id,ts:gt()};S.bananas.push(b);MPJ.bn=[...MPJ.bn,b].slice(-3);say('바나나 설치!')}
 else if(it==='chute')openChute(q);
 else if(it==='candy'){const f=nearestFoe();if(!f){say('아무도 없어요');return}S.fx.push({k:'beam',x:q.x,y:q.y-14,x2:f.x,y2:f.y-14,t:0});S.fx.push({k:'txt',x:f.x,y:f.y-50,s:'기절!',t:0});MPJ.cdSeq++;MPJ.cd=[MPJ.cdSeq,f.id];if(!f.remote&&!(f.shield>0))f.stun=1}
 else if(it==='blizzard'){say('눈보라!');S.fx.push({k:'snow',x:q.x,y:q.y,t:0});MPJ.cdSeq++;MPJ.cd=[MPJ.cdSeq,'*'];for(const o of S.list)if(o!==q&&!o.remote&&o.fin==null&&!(o.shield>0))o.stun=1.3}
 else if(it==='swap'){const c=S.list.filter(o=>o!==q&&o.fin==null);if(!c.length){say('아무도 없어요');return}const f=c[Math.floor(Math.random()*c.length)];
  const ox=q.x,oy=q.y,om=q.maxH,nx=f.remote&&f.tx!=null?f.tx:f.x,ny=f.remote&&f.ty!=null?f.ty:f.y,nm=f.maxH;
  MPJ.swSeq++;MPJ.sw=[MPJ.swSeq,f.id,Math.round(ox),Math.round(oy),Math.round(om)];
  S.fx.push({k:'flash',x:ox,y:oy,t:0});S.fx.push({k:'flash',x:nx,y:ny,t:0});S.fx.push({k:'txt',x:nx,y:ny-50,s:'교환!',t:0});
  q.x=nx;q.y=ny;q.vx=0;q.vy=0;q.on=false;q.pl=null;q.maxH=Math.max(q.maxH,nm);if(!f.remote){f.x=ox;f.y=oy;f.maxH=om}}
 else if(it==='rocket'){q.vy=-1180;q.on=false;q.pl=null;q.noCut=.7;q.slip=0;say('로켓 발사!')}
 else if(it==='shield'){q.shield=8;say('보호막 8초!')}
 else if(it==='feather'){q.feather=10;q.airJ=3;say('깃털: 공중 점프 3번!')}
 else if(it==='boots'){q.bootsN=q.boots>0?(q.bootsN||1)+1:1;q.boots=10;say(q.bootsN>1?`스프링 신발 ×${q.bootsN}! 더 높이 (10초)`:'스프링 신발 10초!')}
 else if(it==='cloud'){const w=74,c={id:q.id+':c'+(++MPJ.cSeq),x:Math.max(8,Math.min(JW-w-8,q.x-w/2)),y:Math.round(q.y+(q.on?0:6)),w,t:'magic',f:-1,ph:0,amp:0,sp:0,ts:gt(),by:q.id};c.bx=c.x;
  if(q.on){q.vy=-VJ;q.on=false;q.pl=null;c.y=Math.round(q.y-84)}S.clouds.push(c);MPJ.cl=[...MPJ.cl,c].slice(-3);say('구름 발판!')}}
function fanfare(q){S.banner={a:`골인! ${q.place}등`,b:`기록 ${fmt(q.fin)}`,t:3};for(let i=0;i<40;i++)S.fx.push({k:'conf',x:q.x+(Math.random()-.5)*200,y:q.y-100-Math.random()*150,vx:(Math.random()-.5)*60,vy:30+Math.random()*80,c:COLS[i%4],t:0})}
function fmt(t){t=Math.max(0,t);return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}.${Math.floor(t*10%10)}`}

// ---------------- 그리기 ----------------
function resize(){VWj=G.rot?innerHeight:innerWidth;VHj=G.rot?innerWidth:innerHeight;dpr=G.dpr(2);cv.width=Math.round(VWj*dpr);cv.height=Math.round(VHj*dpr);cv.style.width=VWj+'px';cv.style.height=VHj+'px'}
function px(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
const lerpC=(a,b,t)=>{const A=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),B=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
function skyAt(h){const k=Math.max(0,Math.min(1,h/(Math.abs(S.tw.top)||1)));return k<.5?[lerpC('#9be4ff','#4aa8f0',k*2),lerpC('#d8f6ff','#8fd0ff',k*2)]:[lerpC('#4aa8f0','#241a5c',(k-.5)*2),lerpC('#8fd0ff','#5b3fa0',(k-.5)*2)]}
function drawPlat(p,t){const x=Math.round(platX(p,t)),y=Math.round(p.y),w=p.w;
 if(p.t==='cloud'){if(crumbled(p,t))return;const sh=p.cr!=null&&t>p.cr-.5&&t<p.cr?Math.floor(Math.sin(t*60)*2):0;px('#ffffff',x+4+sh,y,w-8,10);px('#ffffff',x+sh,y+4,w,8);px('#e4f3ff',x+4+sh,y+10,w-8,4);for(let i=10;i<w-10;i+=22)px('#ffffff',x+i+sh,y-4,14,6);return}
 if(p.t==='goal'){px('#ffd23f',x,y,w,12);px('#fff0a0',x,y,w,4);px('#c9981d',x,y+12,w,4);for(let i=0;i<w;i+=16)px(((i/16)|0)%2?'#2b2b3a':'#fafafa',x+i,y-16,16,8);px('#6d4c41',x+w/2-2,y-60,4,60);px('#ff5a6a',x+w/2+2,y-60,26,16);px('#ff8a98',x+w/2+2,y-60,26,5);return}
 const body=p.t==='ice'?['#bfeaff','#8fd0f5','#6cc0ea']:p.t==='move'?['#9aa0ad','#767c8a','#5e6474']:p.t==='spring'?['#9aa0ad','#767c8a','#5e6474']:p.t==='ground'?['#6fbf4a','#8a5a2b','#6e4520']:['#6fbf4a','#8a5a2b','#6e4520'];
 if(p.t==='ice'||p.t==='move'||p.t==='spring'){px(body[0],x,y,w,6);px(body[1],x,y+6,w,6);px(body[2],x,y+12,w,3)}else{px('#84d05c',x,y,w,4);px(body[0],x,y+3,w,4);px(body[1],x,y+7,w,8);px(body[2],x,y+15,w,3);for(let i=6;i<w-4;i+=18)px('#6e4520',x+i,y+9,4,3)}
 if(p.t==='ice'){for(let i=8;i<w-8;i+=20)px('#ffffff',x+i,y+1,8,2)}
 if(p.t==='move'){for(let i=0;i<w;i+=16)px(((i/16)|0)%2?'#ffd23f':'#2b2b3a',x+i,y+9,8,3)}
 if(p.t==='spring'){const sq=S.me&&S.me.pl===p&&S.me.on?4:0;for(let i=0;i<3;i++){px('#d9d9e3',x+w/2-10,y-6-i*4+sq,20,3)}px('#ff5a6a',x+w/2-12,y-18+sq*2,24,6);px('#ffb0b8',x+w/2-12,y-18+sq*2,24,2)}}
function draw(){const t=gt(),me=S.me,sc=Math.min(2.2,VWj/JW*1.0,VHj/520),vw=VWj/sc,vh=VHj/sc,camX=JW/2;
 const camY=me.y-vh*.58;const h=-camY;const [c1,c2]=skyAt(h+vh/2);
 cx.setTransform(1,0,0,1,0,0);const g=cx.createLinearGradient(0,0,0,cv.height);g.addColorStop(0,c1);g.addColorStop(1,c2);cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height);
 cx.setTransform(dpr*sc,0,0,dpr*sc,dpr*(VWj/2-camX*sc),dpr*(-camY*sc));cx.imageSmoothingEnabled=false;
 // 별(높이 올라가면)
 const sk=Math.max(0,Math.min(1,(h/Math.abs(S.tw.top))*1.6-.5));if(sk>0)for(let i=0;i<50;i++){const sx=((i*97)%800)-220,sy=Math.floor((camY-300)/600)*600+((i*173)%1400)-100;const tw=(Math.sin(t*2+i)+1)/2;px(`rgba(255,255,255,${sk*(.4+tw*.6)})`,sx,sy,3,3)}
 // 구름(시차 없이 월드에 고정)
 for(let i=0;i<14;i++){const cyy=-i*330-100,cxx=((i*131)%420)-30+Math.sin(t*.1+i)*12;if(cyy<camY-60||cyy>camY+vh+60)continue;px('rgba(255,255,255,.55)',cxx,cyy,70,14);px('rgba(255,255,255,.55)',cxx+14,cyy-10,40,12)}
 // 타워 벽 (좌우)
 const lw=Math.max(0,(vw-JW)/2)+30;for(const side of [0,1]){const x0=side?JW:-lw;px('#6e7280',x0,camY-4,lw,vh+8);for(let y=Math.floor(camY/24)*24;y<camY+vh+24;y+=24){px('#868c9c',x0,y,lw,2);const off=((y/24)|0)%2?0:20;for(let x=x0+off;x<x0+lw;x+=40)px('#868c9c',x,y,2,24)}px('#4e5260',side?JW:-6,camY-4,6,vh+8)}
 for(const p of S.tw.pl){if(p.y<camY-60||p.y>camY+vh+60)continue;drawPlat(p,t)}
 for(const c of S.clouds){const a=Math.max(0,Math.min(1,(7-(t-c.ts))/1.2)),bl=t-c.ts>5.8&&Math.floor(t*10)%2;if(bl)continue;cx.globalAlpha=.55+.45*a;px('#ffd0ec',c.x+4,c.y,c.w-8,9);px('#ffe6f6',c.x,c.y+3,c.w,8);px('#f7b3dc',c.x+4,c.y+10,c.w-8,3);for(let i=8;i<c.w-8;i+=18)px('#fff4fb',c.x+i,c.y-4,12,6);cx.globalAlpha=1}
 for(const b of S.bananas){if(b.y<camY-40||b.y>camY+vh+40)continue;drawIcon('banana',b.x-9,b.y-14,1.5)}
 for(const b of S.boxes){if(S.got[b.id])continue;const bp=boxPos(b);if(bp.y<camY-60||bp.y>camY+vh+60)continue;drawBox(bp.x,bp.y+Math.sin(t*3+b.id)*2,t)}
 const keep=ctx;ctx=cx;try{
  const all=[...S.list].sort((a,b)=>a.y-b.y);for(const q of all){const mine=q.me;cx.globalAlpha=mine?1:.8;
   const sq=q.on?1:Math.max(.85,1-Math.abs(q.vy)/3500),st=q.on?1:1+Math.min(.12,Math.abs(q.vy)/6000);
   cx.save();if(q.slip>0){cx.translate(q.x,q.y-12);cx.rotate(t*16);cx.translate(-q.x,-(q.y-12))}
   drawMochi(q.x,q.y,{ev:q.me?P.ev|0:G.plEv(q.id),skin:q.me?P.skin:(q.sk||G.plSk(q.id)),ph:q.me?(P.look&&P.look.ph):G.plPh(q.id),acc:q.me?P.acc:null,body:q.body,look:{hat:'sprout'},dx:q.face*.8,dy:.1,t:t,walk:q.walk,scale:1.0});cx.restore();cx.globalAlpha=1;
   if(q.chute){const cyy=q.y-70;px('#ff5a6a',q.x-22,cyy,44,6);px('#fafafa',q.x-14,cyy,10,6);px('#fafafa',q.x+4,cyy,10,6);px('#ff5a6a',q.x-26,cyy+6,52,4);px('#fafafa',q.x-18,cyy+6,10,4);px('#fafafa',q.x+8,cyy+6,10,4);px('#c93a4a',q.x-28,cyy+10,56,3);for(const dx of [-24,-8,8,24])px('#fafafa',q.x+dx,cyy+13,1,28)}
   if(q.shield>0){const a=.35+.2*Math.sin(t*8);cx.strokeStyle=`rgba(120,220,255,${q.shield<1.5&&Math.floor(t*10)%2?0:a+.3})`;cx.lineWidth=2;cx.beginPath();cx.arc(q.x,q.y-16,24,0,7);cx.stroke();cx.fillStyle=`rgba(120,220,255,${a*.35})`;cx.fill()}
   if(q.feather>0)for(const sd of [-1,1]){px('#ffffff',q.x+sd*16-(sd<0?8:0),q.y-24,8,4);px('#e6f2ff',q.x+sd*20-(sd<0?6:0),q.y-20,6,3)}
   if(q.boots>0){px('#ff5a6a',q.x-10,q.y-3,8,4);px('#ff5a6a',q.x+2,q.y-3,8,4);px('#d9d9e3',q.x-9,q.y+1,6,2);px('#d9d9e3',q.x+3,q.y+1,6,2)}
   if(q.stun>0)for(let i=0;i<3;i++){const a=t*7+i*2.1;px('#fff36b',q.x+Math.cos(a)*14-2,q.y-44+Math.sin(a)*4,5,5)}
   cx.font='700 10px Galmuri11,system-ui,sans-serif';cx.textAlign='center';const nm=q.name+(q.fin!=null?` ${q.place}등`:''),w=cx.measureText(nm).width+8;px(mine?'rgba(255,210,63,.92)':'rgba(20,22,44,.7)',q.x-w/2,q.y-52,w,14);cx.fillStyle=mine?'#2a1c04':'#fff';cx.fillText(nm,q.x,q.y-42)}}finally{ctx=keep}
 skpDraw(cx,SKP.jump);
 for(const f of S.fx){if(f.k==='beam'){const n=14;for(let i=0;i<n;i++){const k=i/n;if(Math.min(1,f.t*3)<k)continue;px(['#ff7ad9','#7ad7ff','#fff36b'][i%3],f.x+(f.x2-f.x)*k+Math.sin(t*20+i)*3,f.y+(f.y2-f.y)*k+Math.cos(t*20+i)*3,6,6)}continue}
  if(f.k==='fire'){const k=f.t/.35;px(k<.4?'#fff36b':k<.7?'#ffb02e':'#ff5a3a',f.x-3,f.y+f.t*80,6-k*4,6-k*4);continue}
  if(f.k==='feath'){px(`rgba(255,255,255,${1-f.t*2})`,f.x-14-f.t*30,f.y-6+f.t*20,10,4);px(`rgba(255,255,255,${1-f.t*2})`,f.x+4+f.t*30,f.y-6+f.t*20,10,4);continue}
  if(f.k==='snow'){for(let i=0;i<24;i++){const a=i/24*6.28,r=f.t*260;px(`rgba(220,240,255,${1-f.t})`,f.x+Math.cos(a)*r,f.y-14+Math.sin(a)*r*.7,5,5)}continue}
  if(f.k==='chuteoff'){const y=f.y-f.t*60,xx=f.x+f.t*40;cx.globalAlpha=Math.max(0,1-f.t);px('#ff5a6a',xx-22,y,44,6);px('#fafafa',xx-14,y,10,6);px('#fafafa',xx+4,y,10,6);cx.globalAlpha=1;continue}
  if(f.k==='flash'){if(f.t<.5){cx.fillStyle=`rgba(190,120,255,${1-f.t*2})`;const r=10+f.t*50;cx.fillRect(Math.round(f.x-r),Math.round(f.y-r-14),Math.round(r*2),Math.round(r*2))}continue}
  if(f.k==='puff'){cx.fillStyle=`rgba(255,255,255,${.7*(1-f.t*2.5)})`;if(f.t<.4){const s=4+f.t*14;cx.fillRect(Math.round(f.x-12-f.t*20),Math.round(f.y-s/2),s,s);cx.fillRect(Math.round(f.x+10+f.t*20),Math.round(f.y-s/2),s,s)}}
  else if(f.k==='txt'){cx.textAlign='center';cx.font='700 14px Galmuri11,system-ui,sans-serif';cx.fillStyle=`rgba(255,240,120,${1-f.t})`;cx.fillText(f.s,f.x,f.y-f.t*30)}else px(f.c,f.x,f.y,5,5)}
 cx.setTransform(dpr,0,0,dpr,0,0);hud(t);comboHud(VWj,window.__sat||0)}
function rankList(){return[...S.list].sort((a,b)=>(a.fin!=null)!==(b.fin!=null)?(a.fin!=null?-1:1):a.fin!=null?a.fin-b.fin:b.maxH-a.maxH)}
function hud(t){const W=VWj,me=S.me,top=Math.abs(S.tw.top),sat=window.__sat||0;cx.textAlign='left';cx.lineWidth=4;cx.strokeStyle='#14162c';
 const m=Math.max(0,Math.floor(me.maxH/10));cx.font='700 22px Galmuri11,system-ui,sans-serif';cx.fillStyle='#fff';cx.strokeText(`${m}m`,12,34+sat);cx.fillText(`${m}m`,12,34+sat);
 cx.font='700 13px Galmuri11,system-ui,sans-serif';const tt=fmt(me.fin!=null?me.fin:t);cx.strokeText(tt,12,54+sat);cx.fillText(tt,12,54+sat);
 if(MPJ.on||S.list.length>1){const rk=rankList().indexOf(me)+1;const s=`${rk} / ${S.list.length}등`;cx.strokeText(s,12,74+sat);cx.fillStyle='#ffe08a';cx.fillText(s,12,74+sat)}
 else if(S.cmpLim){const left=S.cmpLim-(me.fin!=null?me.fin:t);cx.fillStyle=left<10?'#ff7a7a':'#ffe08a';const s=me.fin!=null?`경쟁전 · 제한 ${S.cmpLim}초 안에 골인!`:`경쟁전 · 남은 시간 ${Math.max(0,left).toFixed(1)}초`;cx.strokeText(s,12,74+sat);cx.fillText(s,12,74+sat)}
 else{const b=bestTime();if(b){cx.fillStyle='#ffe08a';const s=`내 기록 ${fmt(b)}`;cx.strokeText(s,12,74+sat);cx.fillText(s,12,74+sat)}}
 // 높이 막대 (오른쪽)
 const bh=Math.min(220,VHj*.45),bx=W-24,by=64+sat;px('rgba(20,22,44,.7)',bx-5,by-5,16,bh+10);px('#3a3f5c',bx,by,6,bh);px('#ffd23f',bx-3,by-2,12,4);
 for(const q of S.list){const p=Math.max(0,Math.min(1,q.maxH/top)),y=by+bh-p*bh;px(shadeC(q.body),bx-4,y-4,14,8);px(q.body,bx-3,y-3,12,6);if(q.me)px('#ffd23f',bx-8,y-1,4,2)}
 {const sx=Math.round(W/2-24),sy=10+sat;px('rgba(20,22,44,.78)',sx,sy,48,48);px('#3a3f5c',sx+3,sy+3,42,42);if(me.chute)drawIcon('chute',sx+10,sy+10,2.2);else if(me.item)drawIcon(me.item,sx+10,sy+10,2.2);else{cx.fillStyle='rgba(255,255,255,.3)';cx.textAlign='center';cx.font='700 11px Galmuri11,system-ui,sans-serif';cx.fillText('아이템',W/2,sy+28)}}
 {const ib=$('jtItem');if(ib){ib.classList.toggle('empty',!me.item&&!me.chute);ib.querySelector('span').textContent=me.chute?'낙하산 버리기':me.item?ITEM_NAME[me.item]:'아이템'}}
 if(t<0){cx.textAlign='center';cx.font='700 72px Galmuri11,system-ui,sans-serif';cx.lineWidth=8;const n=Math.ceil(-t);G.VS.tick(S,-t,n,S.list);const s=n>3?'준비':String(n);cx.strokeText(s,W/2,VHj*.4);cx.fillStyle='#ffe08a';cx.fillText(s,W/2,VHj*.4)}
 else if(t<1){cx.textAlign='center';cx.font='700 56px Galmuri11,system-ui,sans-serif';cx.lineWidth=8;cx.strokeText('출발!',W/2,VHj*.4);cx.fillStyle='#7dff8a';cx.fillText('출발!',W/2,VHj*.4)}
 if(S.banner){cx.textAlign='center';cx.font='700 38px Galmuri11,system-ui,sans-serif';cx.lineWidth=7;cx.strokeText(S.banner.a,W/2,VHj*.34);cx.fillStyle='#ffe08a';cx.fillText(S.banner.a,W/2,VHj*.34);cx.font='700 16px Galmuri11,system-ui,sans-serif';cx.lineWidth=4;cx.strokeText(S.banner.b,W/2,VHj*.34+28);cx.fillStyle='#fff';cx.fillText(S.banner.b,W/2,VHj*.34+28)}}
function drawBox(x,y,t){x=Math.round(x);y=Math.round(y);px('rgba(0,0,0,.2)',x-10,y+12,20,4);px('#a67c1d',x-11,y-11,22,22);px('#ffd23f',x-9,y-9,18,18);px('#fff0a0',x-9,y-9,18,3);px('#d9a521',x-9,y+6,18,3);
 for(const [a,b,w,h] of [[-3,-6,6,2],[1,-4,2,4],[-1,-1,2,3],[-1,4,2,2]])px('#ffffff',x+a,y+b,w,h)}
function drawIcon(kind,x,y,s){const R=(a,b,w,h,c)=>px(c,x+a*s,y+b*s,w*s,h*s);
 if(kind==='banana'){R(2,7,2,2,'#c9981d');R(3,8,3,2,'#ffd23f');R(5,9,4,2,'#ffd23f');R(8,8,2,2,'#ffd23f');R(9,6,2,2,'#ffd23f');R(10,4,2,2,'#ffd23f');R(2,6,2,2,'#ffd23f');R(11,3,2,2,'#6d4c41');R(4,10,4,1,'#c9981d')}
 else if(kind==='chute'){R(1,1,10,2,'#ff5a6a');R(0,3,12,3,'#ff5a6a');R(3,1,2,2,'#fafafa');R(7,1,2,2,'#fafafa');R(2,3,2,3,'#fafafa');R(8,3,2,3,'#fafafa');R(0,6,1,4,'#fafafa');R(11,6,1,4,'#fafafa');R(5,6,2,4,'#fafafa');R(4,10,4,3,'#fff4e2')}
 else if(kind==='candy'){R(0,3,3,6,'#6ab8ff');R(9,3,3,6,'#6ab8ff');R(3,2,6,8,'#ff7ad9');R(4,3,4,6,'#ffb3ec');R(5,4,2,2,'#ffffff')}
 else if(kind==='rocket'){R(5,0,2,2,'#ff5a6a');R(4,2,4,6,'#e8e8f0');R(5,3,2,2,'#6ab8ff');R(2,6,2,3,'#ff5a6a');R(8,6,2,3,'#ff5a6a');R(4,8,4,1,'#9aa0ad');R(4,9,4,2,'#ffb02e');R(5,11,2,1,'#fff36b')}
 else if(kind==='shield'){R(2,1,8,2,'#78dcff');R(1,3,10,4,'#78dcff');R(2,7,8,2,'#4ab0e0');R(3,9,6,1,'#4ab0e0');R(5,10,2,1,'#4ab0e0');R(3,3,3,3,'#e6f8ff')}
 else if(kind==='feather'){R(8,0,3,2,'#ffffff');R(6,2,4,2,'#ffffff');R(4,4,4,2,'#ffffff');R(3,6,3,2,'#e6f2ff');R(2,8,2,2,'#e6f2ff');R(1,10,1,2,'#9aa0ad');R(6,3,1,6,'#c8d8ee')}
 else if(kind==='cloud'){R(2,3,8,2,'#ffe6f6');R(1,5,10,4,'#ffd0ec');R(3,1,3,2,'#fff4fb');R(7,2,3,2,'#fff4fb');R(2,9,8,1,'#f7b3dc')}
 else if(kind==='blizzard'){R(5,0,2,12,'#bfe8ff');R(0,5,12,2,'#bfe8ff');R(2,2,2,2,'#e6f8ff');R(8,2,2,2,'#e6f8ff');R(2,8,2,2,'#e6f8ff');R(8,8,2,2,'#e6f8ff');R(5,5,2,2,'#ffffff')}
 else if(kind==='boots'){R(1,3,4,5,'#ff5a6a');R(7,3,4,5,'#ff5a6a');R(1,8,5,2,'#c93a4a');R(7,8,5,2,'#c93a4a');R(2,10,2,1,'#d9d9e3');R(8,10,2,1,'#d9d9e3');R(2,11,3,1,'#9aa0ad');R(8,11,3,1,'#9aa0ad')}
 else if(kind==='swap'){R(1,3,8,2,'#c69cff');R(8,1,2,6,'#c69cff');R(10,2,1,4,'#c69cff');R(3,8,8,2,'#7ad7ff');R(2,6,2,6,'#7ad7ff');R(1,7,1,4,'#7ad7ff')}}
function shadeC(c){return typeof shade==='function'?shade(c,-60):'#333'}
const bestKey='mochi_jt_best';function bestTime(){try{return +localStorage.getItem(bestKey)||0}catch(e){return 0}}
function saveBest(v){try{localStorage.setItem(bestKey,String(v))}catch(e){}}

// ---------------- 진행 ----------------
function step(dt){const t=gt();if(!S.st)S.t+=dt;if(S.banner){S.banner.t-=dt;if(S.banner.t<=0)S.banner=null}
 for(const f of S.fx){f.t+=dt;if(f.k==='conf'){f.x+=f.vx*dt;f.y+=f.vy*dt}}S.fx=S.fx.filter(f=>f.t<(f.k==='conf'?2.5:f.k==='puff'?.45:f.k==='flash'?.5:f.k==='beam'?.6:f.k==='fire'?.35:f.k==='feath'?.5:1));S.bananas=S.bananas.filter(b=>t-b.ts<30);S.clouds=S.clouds.filter(c=>t-c.ts<7);for(const q of S.list)if(q.pl&&q.pl.t==='magic'&&!S.clouds.includes(q.pl)){q.on=false;q.pl=null}
 if(t<0){if(!S.spec)S.me.y=0;return}
 for(const q of S.list){if(q.remote){if(q.tx!=null){const k=Math.min(1,dt*10);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;q.maxH=Math.max(q.maxH,-q.ty)}continue}stepQ(q,dt,t)}
 if(!S.res&&S.cmpLim&&S.me&&S.me.fin==null&&t>S.cmpLim){S.res=true;S.banner={a:'시간 초과!',b:`${S.cmpLim}초 안에 못 올라갔어요`,t:3};setTimeout(results,1500)}
 if(!S.res){const all=S.list.length>0&&S.list.every(q=>q.fin!=null);if(S.spec){if(all){S.res=true;setTimeout(results,1500)}return}const mine=S.me.fin!=null;if(!MPJ.on?mine:all||(mine&&t-S.me.fin>20)){S.res=true;setTimeout(results,mine?1800:0)}}}
function results(){if(!running)return;const list=rankList();const me=S.me;let extra='';if((G.comp&&G.comp.is('jump'))&&!S.spec){if(me.fin!=null&&G.rec&&!S.custom)G.rec('jump',me.fin);G.comp.report('jump',S.custom?{quit:1,why:'명령어 사용'}:{t:me.fin!=null&&me.fin<=S.cmpLim?+me.fin.toFixed(2):0});return}
 if(S.spec){openPanel('jtres','점프 타워 결과 (관전)',`<div class="rcres">${list.map((q,i)=>`<div class="q"><b>${i+1}등</b> · ${esc(q.name)} <span style="float:right">${q.fin!=null?fmt(q.fin):Math.floor(q.maxH/10)+'m'}</span></div>`).join('')}</div><div class="btns"><button class="pb main" id="jtBack">광장으로</button></div>`,p=>{p.querySelector('#jtBack').onclick=()=>{closePanel();stop()}});return}if(me.fin!=null&&G.rec&&!S.custom)G.rec('jump',me.fin);if(G.earn&&(me.fin!=null||list.length>1))G.earn('jump',list.indexOf(me)+1,list.length,undefined,S.custom?null:{cb:me.cbMax});
 if(S.custom)extra=`<p class="txt" style="color:#ffb3c4">관리자 명령어(${S.custom})를 쓴 판이라 공식 기록에 저장되지 않아요</p>`;
 else if(!MPJ.on&&me.fin!=null){const b=bestTime();if(!b||me.fin<b){saveBest(me.fin);extra=b?`<p class="txt" style="color:#ffd23f">새 기록! (이전 ${fmt(b)})</p>`:'<p class="txt" style="color:#ffd23f">첫 기록이에요!</p>'}else extra=`<p class="txt">내 기록 ${fmt(b)}</p>`}
 if(me.cbMax>=2)extra+=`<p class="txt">최고 콤보 <b style="color:#ffd23f">${me.cbMax}</b>${me.cbMax>=10?` · 별가루 +${Math.min(4,Math.floor(me.cbMax/10))}`:''}</p>`;
 const rows=list.map((q,i)=>`<div class="q"><b>${i+1}등</b> · ${esc(q.name)}${q.me?' (나)':''} <span style="float:right">${q.fin!=null?fmt(q.fin):Math.floor(q.maxH/10)+'m'}</span></div>`).join('');
 openPanel('jtres','점프 타워 결과',`${extra}<div class="rcres">${rows}</div><div class="btns">${MPJ.on?'':'<button class="pb main" id="jtAgain">다시 도전</button>'}<button class="pb${MPJ.on?' main':''}" id="jtBack">광장으로</button></div>`,
  p=>{const a=p.querySelector('#jtAgain');if(a)a.onclick=()=>{closePanel();stop(true);start()};p.querySelector('#jtBack').onclick=()=>{closePanel();stop()}})}
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{if(!G.paused||MPJ.on){const n=window.__jtSpeed||1;for(let i=0;i<n;i++)step(dt)}mpTick(dt);draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}

// ---------------- 온라인 ----------------
function mpSetup(mp){Object.assign(MPJ,{on:false,host:false,room:null,hostPeer:'',me:'',peers:new Map(),unsub:null,sendT:0});if(!mp)return;
 Object.assign(MPJ,{on:true,host:mp.host,room:mp.room,hostPeer:mp.hostPeer,me:mp.me});
 MPJ.unsub=MPJ.room.onPeers(ch=>{G.peerLooks(ch);for(const p of ch.left){const q=MPJ.peers.get(p.peer);if(q){MPJ.peers.delete(p.peer);S.list=S.list.filter(r=>r!==q)}if(!MPJ.host&&p.peer===MPJ.hostPeer&&!S.st){showDialog('점프 타워가 끝났어요','방장이 나가서 시작하지 못했어요.',[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}])}}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;mpPeer(p)}},()=>{})}
function mpPeer(p){const s=p.presence||{},a=s.jt;if(!a)return;let q=MPJ.peers.get(p.peer);
 if(!q){q=mk({id:p.peer,name:clean(s.n)||'모찌',body:COLS[(MPJ.peers.size+1)%4],remote:true});MPJ.peers.set(p.peer,q);S.list.push(q)}
 if(S.spec&&S.me&&S.me.spec)S.me=q;
 q.name=clean(s.n)||'모찌';if(Array.isArray(a.p)){q.tx=a.p[0];q.ty=a.p[1];q.face=a.p[2]||1;q.walk=!!a.w;if(q.x==null||q.y===0&&q.tx!=null&&Math.abs(q.ty)>200){q.x=q.tx;q.y=q.ty}}
 if(a.f!=null&&q.fin==null){q.fin=+a.f;S.finCount++;q.place=S.finCount}
 if(Array.isArray(a.bn)){for(const b of a.bn){if(!Array.isArray(b))continue;q.bseen=q.bseen||new Set();if(q.bseen.has(b[0]))continue;q.bseen.add(b[0]);if(q.bnInit)S.bananas.push({id:b[0],x:+b[1]||0,y:+b[2]||0,by:q.id,ts:gt()})}}
 q.fi=typeof a.fi==='string'&&ITEM_NAME[a.fi]?a.fi:null;q.sz=Array.isArray(a.sz)&&a.sz.length===2?[Math.max(200,Math.min(1200,a.sz[0]|0)),Math.max(10,Math.min(500,a.sz[1]|0))]:null;if(q.sz&&!mySize()&&S.t<0&&(q.sz[0]!==JW||q.sz[1]!==FLOORS)){applySize(q.sz);S.tw=makeTower(S.seed);S.boxes=makeBoxes(S.tw);markCustom()} q.bnInit=1;const fl=a.s|0;q.chute=!!(fl&1);q.shield=fl&2?1:0;q.feather=fl&4?1:0;q.boots=fl&8?1:0;if(fl&16&&Math.random()<.6)S.fx.push({k:'fire',x:q.x,y:q.y+4,t:0});
 if(Array.isArray(a.cl)){q.clseen=q.clseen||new Set();for(const c of a.cl){if(!Array.isArray(c)||q.clseen.has(c[0]))continue;q.clseen.add(c[0]);if(q.clInit)S.clouds.push({id:c[0],x:+c[1]||0,bx:+c[1]||0,y:+c[2]||0,w:74,t:'magic',f:-1,ph:0,amp:0,sp:0,ts:gt(),by:q.id})}}q.clInit=1;
 if(q.cdSeq==null){q.cdSeq=Array.isArray(a.cd)?a.cd[0]:0;q.swSeq=Array.isArray(a.sw)?a.sw[0]:0}
 if(Array.isArray(a.cd)){if(a.cd[0]!==q.cdSeq){q.cdSeq=a.cd[0];const m=S.me;if((a.cd[1]===m.id||a.cd[1]==='*')&&m.fin==null){if(a.cd[1]==='*')S.fx.push({k:'snow',x:q.x,y:q.y,t:0});else S.fx.push({k:'beam',x:q.x,y:q.y-14,x2:m.x,y2:m.y-14,t:0});if(m.shield>0)S.fx.push({k:'txt',x:m.x,y:m.y-50,s:'보호막!',t:0});else{m.stun=a.cd[1]==='*'?1.3:1;S.fx.push({k:'txt',x:m.x,y:m.y-50,s:a.cd[1]==='*'?'꽁꽁!':'기절!',t:0})}}}}
 if(Array.isArray(a.sw)){if(a.sw[0]!==q.swSeq){q.swSeq=a.sw[0];const m=S.me;if(a.sw[1]===m.id&&m.fin==null&&!(m.shield>0)){S.fx.push({k:'flash',x:m.x,y:m.y,t:0});m.x=+a.sw[2]||m.x;m.y=+a.sw[3]||m.y;m.vx=0;m.vy=0;m.on=false;m.pl=null;m.maxH=Math.max(m.maxH,+a.sw[4]||0);S.fx.push({k:'flash',x:m.x,y:m.y,t:0});S.fx.push({k:'txt',x:m.x,y:m.y-50,s:'교환!',t:0})}}}
 if(!MPJ.host&&p.peer===MPJ.hostPeer&&a.st&&!S.st){S.st=+a.st;if(a.sd&&a.sd!==S.seed){S.seed=a.sd;S.tw=makeTower(a.sd);S.boxes=makeBoxes(S.tw)}}}
function mpTick(dt){if(!MPJ.on||S.spec)return;MPJ.sendT-=dt;if(MPJ.sendT>0)return;MPJ.sendT=.1;const q=S.me;
 const jt={p:[Math.round(q.x),Math.round(q.y),q.face],w:q.walk?1:0};if(q.fin!=null)jt.f=Math.round(q.fin*100)/100;if(MPJ.host){jt.st=S.st;jt.sd=S.seed}
 if(MPJ.bn.length)jt.bn=MPJ.bn.map(b=>[b.id,Math.round(b.x),Math.round(b.y)]);if(MPJ.cd)jt.cd=MPJ.cd;if(MPJ.sw)jt.sw=MPJ.sw;jt.s=(q.chute?1:0)|(q.shield>0?2:0)|(q.feather>0?4:0)|(q.boots>0?8:0)|(q.noCut>0?16:0);if(MPJ.cl.length)jt.cl=MPJ.cl.filter(c=>gt()-c.ts<7).map(c=>[c.id,Math.round(c.x),Math.round(c.y)]);
 if(forcedIt&&G.soc&&G.soc.me&&G.soc.me.admin)jt.fi=forcedIt;{const z=mySize();if(z)jt.sz=z}MPJ.room.presence({n:G.settings.nick||'모찌',...G.myLook(),jt}).catch(()=>{})}
const LB={mode:null,timer:0,code:''};
const lobbyOn=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
const lobbyMe=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
const lobbyPeers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
const lobbySet=v=>{if(NET.room)NET.room.presence({jq:v}).catch(()=>{})};
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
function openLobby(){lobbyStop();const on=lobbyOn();const b=bestTime();
 openPanel('jtparty','모찌 점프 타워',`<p class="txt">발판을 뛰어서 꼭대기까지 올라가요! 떨어지면 아래 발판으로 내려가요.<br>🟢풀밭 · ☁️구름(곧 사라져요) · 🪨돌(움직여요) · 🧊얼음(미끄러워요) · 스프링(높이 튀어요)<br>중간의 <b>아이템 상자</b> (아이템 버튼을 누르면 바로 써요): 바나나 · 낙하산(한 번 더 누르면 버려요) · 이상한 사탕(1초 기절) · 교환 · 로켓 · 보호막 · 깃털(공중 점프) · 구름 발판 · 눈보라(모두 꽁꽁) · 스프링 신발${b?`<br><b>내 기록 ${fmt(b)}</b>`:''}</p>
 <div class="c3pp"><button class="pb main" data-n="1">혼자 (기록 도전)</button>${[2,3,4].map(n=>`<button class="pb" data-n="${n}" ${on?'':'disabled'}>${n}명 방</button>`).join('')}</div>
 ${on?'<div id="jtrooms"></div>':'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요.</p>'}`,
 p=>{p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();setTimeout(()=>start(),50)}else hostWait(n)})});
 if(on){renderRooms();LB.timer=setInterval(()=>{if(panelKind!=='jtparty'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},500)}}
function renderRooms(){const el=$('jtrooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.jq&&p.presence.jq.h&&!p.presence.jq.go);
 const cnt=r=>1+ps.filter(q=>q.presence&&q.presence.jq&&q.presence.jq.j===r.peer).length;const sig=rooms.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rooms.map(r=>`<div class="q"><b>${esc(clean(r.presence.n)||'모찌')}님의 방</b> · ${cnt(r)}/${+r.presence.jq.n||2}명<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title){openPanel('jtwait',title,'<p class="txt" id="jtwt"></p><div class="btns"><button class="pb" id="jtwc">취소</button></div>',p=>{p.querySelector('#jtwc').onclick=()=>{lobbyStop();closePanel()}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.code=Math.random().toString(36).slice(2,8);lobbySet({h:1,n,c:LB.code});waitPanel(`${n}명 점프 타워 · 친구 기다리는 중`);
 LB.timer=setInterval(()=>{if(panelKind!=='jtwait'){lobbyStop();return}const me=lobbyMe(),js=lobbyPeers().filter(p=>p.presence&&p.presence.jq&&p.presence.jq.j===me).sort((a,b)=>(a.presence.jq.t||0)-(b.presence.jq.t||0));
  $('jtwt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명\n친구가 초록 포탈에서 입장 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>clean(p.presence.n)||'모찌')].slice(0,n).join(' · ')}`;
  if(1+js.length>=n){clearInterval(LB.timer);LB.timer=0;const m=js.slice(0,n-1).map(p=>p.peer),name='jump-'+LB.code;lobbySet({h:1,n,c:LB.code,go:name,m});LB.mode='going';$('jtwt').textContent='모두 모였어요! 시작해요…';
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();start({host:true,room,hostPeer:me,me,mem:[me,...m],name})}).catch(()=>{toast('방을 열지 못했어요');lobbyStop();closePanel()})}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='jtwait'){lobbyStop();return}const me=lobbyMe(),h=lobbyPeers().find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.jq;
  if(!c||!c.h){$('jtwt').textContent='방이 없어졌어요.';lobbyStop();return}$('jtwt').textContent=`${clean(h.presence.n)||'모찌'}님의 방\n모두 모이면 자동으로 시작해요.`;
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('jtwt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   LB.mode='going';NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();start({host:false,room,hostPeer,me,mem:[hostPeer,...c.m],name:String(c.go)})}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}

// ---------------- 시작 · 끝 ----------------
function start(mp){const cmp=(G.comp&&G.comp.is('jump'));applySize(cmp?null:mySize());cv=$('jtCv');cx=cv.getContext('2d');const nick=G.settings.nick||'모찌';const seed=mp?(mp.host?(Math.random()*1e9|0):0):(Math.random()*1e9|0);
 const spec=!!(mp&&mp.spec),li=mp&&Array.isArray(mp.mem)?Math.max(0,mp.mem.indexOf(mp.me))%4:0;const meQ=mk({id:mp?mp.me:'me',name:nick,body:P.body||COLS[0],me:!spec,x:JW/2-60+li*40,y:0});const list=spec?[]:[meQ];
 S=newState(seed,list);S.custom='';S.infLock=null;markCustom();if(!cmp&&infIt&&infIt!=='*'&&ITEM_NAME[infIt]&&!spec)infLockNow(meQ,infIt);S.cmpLim=cmp?G.comp.lim:0;S.spec=spec;if(spec){S.me=meQ;meQ.spec=true}G.playing=mp&&!spec&&mp.name?{g:'jump',r:String(mp.name).slice(0,40),m:mp.mem.slice(0,8),h:mp.hostPeer}:null;$('jump').classList.toggle('spec',spec);mpSetup(mp);if(mp&&mp.host)S.st=Date.now()+5000;if(mp&&!mp.host)S.t=-99;
 itemBag=[];MPJ.bn=[];MPJ.cl=[];MPJ.cSeq=0;MPJ.cd=null;MPJ.sw=null;MPJ.bSeq=0;MPJ.cdSeq=0;MPJ.swSeq=0;keysJ={};jbtn=false;$('app').classList.add('injump');$('jump').style.display='block';resize();G.scene='jump';running=true;last=performance.now();raf=requestAnimationFrame(loop);
 if(!mp)setTimeout(()=>{if(running)toast('점프(Space)는 길게 누르면 더 높이! 아이템은 E키 · 버튼')},200)}
function stop(restart){G.playing=null;if(MPJ.on){try{MPJ.unsub&&MPJ.unsub()}catch(e){}MPJ.room&&MPJ.room.leave().catch(()=>{});MPJ.on=false}running=false;cancelAnimationFrame(raf);if(restart)return;
 $('jump').style.display='none';$('app').classList.remove('injump');G.scene='plaza';const p=PLAZA.portals.find(q=>q.game==='jump')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
addEventListener('resize',()=>{if(running)setTimeout(resize,60)});
G.specStart=G.specStart||{};G.specStart.jump=(gp,room,me)=>start({spec:true,host:false,room,hostPeer:gp.h,me,mem:gp.m});
$('jtSpecNext').onclick=()=>{if(!S||!S.spec)return;const L=S.list;if(!L.length)return;S.me=L[(L.indexOf(S.me)+1)%L.length]};
$('jtExit').onclick=()=>showDialog('점프 타워 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
$('jtItem').addEventListener('pointerdown',e=>{e.preventDefault();useItem()});
const jb=$('jtJump');jb.addEventListener('pointerdown',e=>{e.preventDefault();jbtn=true});for(const ev of ['pointerup','pointercancel','pointerleave'])jb.addEventListener(ev,()=>{jbtn=false});
addEventListener('keydown',e=>{if(!running)return;const k=e.key.toLowerCase();keysJ[k]=true;if(k===' '||k==='arrowup'||k==='arrowdown')e.preventDefault();if((k==='e'||k==='k'||k==='shift')&&!e.repeat)useItem()});
addEventListener('keyup',e=>{keysJ[e.key.toLowerCase()]=false});
function force(id){forcedIt=id&&ITEM_NAME[id]?id:null;itemBag=[];try{if(forcedIt)sessionStorage.setItem('mochi_jforce',forcedIt);else sessionStorage.removeItem('mochi_jforce')}catch(e){}}
function setInf(id){infIt=id==='*'||ITEM_NAME[id]?id:null;try{if(infIt)sessionStorage.setItem('mochi_jinf',infIt);else sessionStorage.removeItem('mochi_jinf')}catch(e){}
 if(running&&S&&S.me&&!S.spec&&S.me.fin==null){if(!infIt)S.infLock=null;else if(infIt!=='*')infLockNow(S.me,infIt);else if(S.me.item)infLockNow(S.me,S.me.item)}}
function setSize(w,f){if(w!==undefined)CUS.w=w;if(f!==undefined)CUS.f=f;try{sessionStorage.setItem('mochi_jsize',JSON.stringify(CUS))}catch(e){}}
// 관리자 명령어 설정 (서버가 모두에게 보내요): 가로 · 층 · 고정 아이템 · 무한
function cfg(){return{w:CUS.w||null,f:CUS.f||null,fi:forcedIt||null,inf:infIt||null}}
function applyCfg(c){c=c&&typeof c==='object'?c:{};CUS={w:+c.w>=200&&+c.w<=1200?+c.w:null,f:+c.f>=10&&+c.f<=500?+c.f:null};forcedIt=c.fi&&ITEM_NAME[c.fi]?c.fi:null;infIt=c.inf==='*'||ITEM_NAME[c.inf]?c.inf:null;itemBag=[];
 try{sessionStorage.setItem('mochi_jsize',JSON.stringify(CUS));if(forcedIt)sessionStorage.setItem('mochi_jforce',forcedIt);else sessionStorage.removeItem('mochi_jforce');if(infIt)sessionStorage.setItem('mochi_jinf',infIt);else sessionStorage.removeItem('mochi_jinf')}catch(e){}
 if(running&&S&&S.me&&!S.cmpLim){if(infIt&&infIt!=='*'&&!S.spec)infLockNow(S.me,infIt);else if(!infIt)S.infLock=null;markCustom()}}
return{start,stop,openLobby,step,boxPos,force,setInf,cfg,applyCfg,get inf(){return infIt},useItem,ITEM_NAME,setSize,get size(){return[JW,FLOORS]},get custom(){return CUS},BASE_W,BASE_F,get state(){return S},get running(){return running},get MP(){return MPJ},makeTower,get JW(){return JW},VJ,GRAV,MOVE,SPRING,get FLOORS(){return FLOORS}}})();
G.Jump=Jump;
G.on('enterGame',id=>{if(id==='jump')Jump.openLobby()});
