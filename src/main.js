
// =====================================================================
//  모찌 광장 — 배경 그림 위를 걸어 다니는 시작 화면 (좌표는 배경 그림 1672×941 기준)
//  나중에 미니게임을 붙일 때: PLAZA.portals[i].game 에 게임을 연결하면 돼요.
// =====================================================================
const PLAZA={w:1672,h:941,img:'plaza.webp',
 add:[['poly',[[330,190],[1340,190],[1440,206],[1492,232],[1508,266],[1484,300],[1380,326],[290,326],[188,300],[166,266],[184,232],[236,206]]],
  ['rect',[732,318,206,98]],['rect',[20,392,1632,410]],['rect',[772,640,128,301]],['rect',[0,560,30,60]]],
 block:[['rect',[365,384,360,16]],['rect',[1085,388,340,14]],['rect',[0,392,20,410]],
  // 왼쪽: 집·게시판·통·나무·가로등
  ['rect',[72,345,342,212]],['rect',[384,500,90,66]],['rect',[32,508,56,66]],['ell',[455,488,28,40]],['ell',[516,520,10,10]],['ell',[40,410,45,68]],
  ['rect',[150,642,74,24]],['ell',[90,690,58,58]],['ell',[25,625,28,40]],['ell',[320,712,52,54]],['ell',[215,745,46,42]],['ell',[380,786,26,20]],['ell',[500,748,50,46]],['ell',[60,792,44,20]],
  ['rect',[412,642,166,48]],['ell',[608,690,36,30]],['ell',[622,745,26,40]],['ell',[657,780,12,12]],
  // 오른쪽: 게시판·나무·특별 포탈 건물·꽃밭
  ['rect',[1182,418,192,134]],['ell',[1157,512,10,10]],['ell',[1386,445,40,52]],['ell',[1551,368,40,45]],['ell',[1636,418,38,50]],
  ['rect',[1422,440,248,148]],['rect',[1408,588,70,100]],['rect',[1600,588,72,100]],['ell',[1408,655,52,40]],
  ['rect',[1108,642,126,44]],['ell',[1060,700,30,30]],['ell',[1048,745,26,40]],['ell',[1016,780,12,12]],
  ['ell',[1186,738,52,52]],['ell',[1276,735,52,58]],['ell',[1381,766,48,36]],['ell',[1556,792,58,26]],['ell',[1636,722,36,48]],
  // 아래 아치 기둥
  ['rect',[650,772,122,169]],['rect',[902,772,112,169]],
  // 분수대(물) · 양쪽 꽃울타리 · 분수 가로등
  ['ell',[836,521,114,69]],
  ['arc',[836,535,178,100,211,112,462,622,-1]],['arc',[836,535,178,100,211,112,462,622,1]],
  ['ell',[731,632,9,16]],['ell',[942,632,9,16]]],
 portals:[{x:497,y:200,col:'#7cff6b',name:'모찌 원블록',label:'원블록',game:'oneblock'},{x:657,y:200,col:'#4f8dff',name:'모찌 술래잡기',label:'술래잡기',game:'tag'},{x:835,y:200,col:'#45e07a',name:'모찌 점프 타워',label:'점프 타워',game:'jump'},
  {x:1013,y:200,col:'#b06bff',name:'리듬 모찌',label:'리듬 모찌',game:'rhythm'},{x:1172,y:200,col:'#ffd23f',name:'모찌 카트',label:'모찌 카트',game:'race'},{x:1535,y:604,col:'#59c8ff',name:'특별 포탈 · 수정 동굴',go:'cave'},
  {x:285,y:262,col:'#8f7fff',name:'모찌 벽 통과',label:'벽 통과',game:'wall',built:1},{x:1388,y:262,col:'#ff6fc8',name:'물풍선 전쟁',label:'물풍선 전쟁',game:'balloon',built:1},{x:430,y:300,col:'#c8a24a',name:'모찌 서바이벌',label:'서바이벌',game:'bg',built:1},{x:1243,y:300,col:'#5fe0ff',name:'모찌 런 3D',label:'모찌 런',game:'run',built:1},{x:836,y:912,col:'#ffcf4a',name:'경쟁전',label:'경쟁전',game:'comp',built:1}],
 plaques:[[497,103],[657,103],[835,103],[1013,103],[1172,103]],sign:[835,48],shop:{x:232,y:560},board:{x:1265,y:572},spawn:{x:835,y:720}};
// 특별 포탈 너머: 수정 동굴 (배경 그림 1672×941)
const CAVE={id:'cave',title:'수정 동굴',w:1672,h:941,img:'cave.webp',
 add:[['poly',[[430,238],[1250,238],[1305,268],[1312,305],[1232,362],[1224,522],[1560,528],[1585,560],[1300,585],[1252,642],[1062,692],[932,742],[928,941],[748,941],[744,742],[610,690],[560,640],[470,592],[330,572],[300,560],[395,520],[395,430],[442,342],[452,300]]]],
 block:[['ell',[835,452,150,66]],['ell',[622,392,30,20]],['ell',[1050,392,30,20]],['ell',[622,560,30,20]],['ell',[1050,560,30,20]],['rect',[640,700,84,70]],['rect',[952,700,84,70]]],
 portals:[{x:485,y:212,col:'#ff6b6b',name:'모찌 결투',label:'모찌 결투',game:'duel'},{x:655,y:212,col:'#ffb02e',name:'모찌 숨바꼭질',label:'숨바꼭질',game:'hide'},{x:835,y:212,col:'#9fe0ff',name:'모찌 광장으로',label:'광장으로',go:'plaza'},
  {x:1020,y:212,col:'#ffb13a',name:'모찌 단어 릴레이',label:'단어 릴레이',game:'word'},{x:1190,y:212,col:'#6fb6ff',name:'모찌 벽 통과',label:'벽 통과',game:'wall'}],spawn:{x:837,y:880}};
PLAZA.id='plaza';PLAZA.title='모찌 광장';
let MAP=PLAZA;G.mapId='plaza';
function buildWalk(M){M=M||PLAZA;const C=4,W=Math.ceil(M.w/C),H=Math.ceil(M.h/C),a=new Uint8Array(W*H);
 const inS=([k,v],x,y)=>{if(k==='rect')return x>=v[0]&&x<=v[0]+v[2]&&y>=v[1]&&y<=v[1]+v[3];if(k==='ell')return((x-v[0])/v[2])**2+((y-v[1])/v[3])**2<=1;
  if(k==='arc'){if(y<v[6]||y>v[7]||(x-v[0])*v[8]<126)return false;const a=((x-v[0])/v[4])**2+((y-v[1])/v[5])**2,b=((x-v[0])/v[2])**2+((y-v[1])/v[3])**2;return a<=1&&b>1}
  let c=false;for(let i=0,j=v.length-1;i<v.length;j=i++){const[xi,yi]=v[i],[xj,yj]=v[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=i*C+2,y=j*C+2;a[j*W+i]=M.add.some(s=>inS(s,x,y))&&!M.block.some(s=>inS(s,x,y))?1:0}
 return{walk:a,walkW:W,walkH:H,walkC:C}}
G.map={id:'plaza',pw:PLAZA.w,ph:PLAZA.h,npcs:[],...buildWalk(PLAZA)};
const bgImg=new Image();bgImg.src=PLAZA.img;const BGS={plaza:bgImg};const WALKS={};
function curBg(){if(!BGS[G.mapId]){const im=new Image();im.src=MAP.img;BGS[G.mapId]=im}return BGS[G.mapId]}
function goMap(id){const M=id==='cave'?CAVE:PLAZA;if(M===MAP)return;MAP=M;G.mapId=id;curBg();G.map={id,pw:M.w,ph:M.h,npcs:[],...(WALKS[id]||(WALKS[id]=buildWalk(M)))};
 if(id==='cave'){P.x=M.spawn.x;P.y=M.spawn.y;P.dir={x:0,y:-1}}else{const sp=PLAZA.portals.find(q=>q.go==='cave');P.x=sp.x;P.y=sp.y+46;for(const dy of [46,36,26,16,6])if(!blocked(sp.x,sp.y+dy,P.r)){P.y=sp.y+dy;break}P.dir={x:0,y:1}}
 P.dashT=0;G.fade=1;fx.length=0;NET.last='';netSend(true);toast(id==='cave'?'수정 동굴에 왔어요! 가운데 포탈로 광장에 돌아가요':'모찌 광장으로 돌아왔어요')}
G.goMap=goMap;G.CAVE=CAVE;
// ---------------- 지도: 광장·수정 동굴에서 친구가 어디 있는지 보여 줘요 ----------------
const MAPGN={comp:'경쟁전',bg:'모찌 서바이벌',kart:'모찌 카트',race:'모찌 카트',castle:'성벽 방어',tag:'술래잡기',jump:'점프 타워',rhythm:'리듬 게임',curl:'모찌 컬링',balloon:'물풍선 전쟁',mugung:'무궁화 꽃이 피었습니다',wall:'모찌 벽 통과',timestop:'타임 스톱',run:'모찌 런 3D',duel:'모찌 결투',hide:'모찌 숨바꼭질',word:'모찌 단어 릴레이',oneblock:'원블록'};
const MAPS2={plaza:{M:PLAZA,n:'모찌 광장'},cave:{M:CAVE,n:'수정 동굴'}};
let mapTab=null,mapSel=null,mapTm=0,mapSig='';
const mapImg=id=>{if(!BGS[id]){const im=new Image();im.src=MAPS2[id].M.img;BGS[id]=im}return BGS[id]};
const whereOf=r=>r.g==='plaza'||!r.g?(MAPS2[r.sc]||MAPS2.plaza).n:(MAPGN[r.g]||'미니게임')+' 하는 중';
function openMap(back){mapTab=mapTab||(G.mapId in MAPS2?G.mapId:'plaza');mapSel=null;mapSig='';clearInterval(mapTm);
 openPanel('map','지도',`<div class="rktabs" id="mpTabs"></div><div class="mpbox"><canvas id="mpCv"></canvas></div>
 <p class="txt mpleg"><i style="background:#ffd23f"></i>나 <i style="background:#ff7ab0"></i>친구 <i style="background:#7ad8ff;border-radius:2px"></i>포탈 · 친구 이름을 누르면 지도에서 반짝여요</p>
 <div class="sec">접속한 친구</div><div id="mpList"></div>${back?'<button class="pb main" id="mpBack" style="width:100%;margin-top:10px">설정으로 돌아가기</button>':''}`,p=>{
  if(back){p.querySelector('#mpBack').onclick=back;p.querySelector('[data-close]').onclick=back}
  mapTabs();mapList(true);mapDraw();mapTm=setInterval(()=>{if(panelKind!=='map'){clearInterval(mapTm);return}mapDraw();mapList(false)},400)})}
function mapFriends(){return[...NET.remotes.values()]}
function mapTabs(){const el=$('mpTabs');if(!el)return;const fr=mapFriends();el.innerHTML=Object.entries(MAPS2).map(([id,m])=>{const n=fr.filter(r=>(r.g==='plaza'||!r.g)&&(r.sc||'plaza')===id).length;return`<button class="pb${mapTab===id?' main':''}" data-mt="${id}">${m.n}${n?` (${n})`:''}</button>`}).join('');
 el.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>{mapTab=b.dataset.mt;mapTabs();mapDraw()})}
function mapList(force){const el=$('mpList');if(!el)return;const fr=mapFriends();const sig=fr.map(r=>r.peer+r.g+r.sc+r.nick).join('|')+mapSel+G.scene+G.mapId;if(!force&&sig===mapSig)return;mapSig=sig;mapTabs();
 if(!fr.length){el.innerHTML=`<p class="txt" style="opacity:.75">${NET.mode==='ws'&&NET.on?'지금 접속한 친구가 없어요':'온라인으로 접속하면 친구 위치가 보여요'}</p>`;return}
 el.innerHTML=fr.map(r=>{const inMap=r.g==='plaza'||!r.g,canGo=inMap&&G.scene==='plaza'&&!G.guest;return`<div class="mpq${mapSel===r.peer?' on':''}" data-mp="${esc(r.peer)}"><span><b>${esc(r.nick)}</b>${r.lv?` <small>Lv.${r.lv}</small>`:''}<small class="mpw">${esc(whereOf(r))}</small></span>${canGo?`<button class="pb" data-go="${esc(r.peer)}">옆으로 가기</button>`:''}</div>`}).join('');
 el.querySelectorAll('[data-mp]').forEach(d=>d.onclick=e=>{if(e.target.closest('[data-go]'))return;const r=NET.remotes.get(d.dataset.mp);if(!r)return;mapSel=r.peer;if(r.g==='plaza'||!r.g)mapTab=MAPS2[r.sc]?r.sc:'plaza';else toast(`${r.nick}님은 ${whereOf(r)}이에요`);mapList(true);mapDraw()});
 el.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const r=NET.remotes.get(b.dataset.go);if(!r||!(r.g==='plaza'||!r.g)){toast('친구가 다른 곳으로 갔어요');return}const id=MAPS2[r.sc]?r.sc:'plaza';closePanel();if(G.mapId!==id)goMap(id);G.placeAt({x:r.x,y:r.y-40});G.fade=1;toast(`${r.nick}님 옆으로 왔어요!`)})}
function mapDraw(){const cv=$('mpCv');if(!cv)return;const M=MAPS2[mapTab].M,W=cv.parentElement.clientWidth||300,H=Math.round(W*M.h/M.w),dpr=Math.min(2,devicePixelRatio||1);
 if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px';cv.style.height=H+'px'}
 const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);const k=W/M.w,im=mapImg(mapTab),t=performance.now()/1000;
 x.fillStyle='#1d1b2e';x.fillRect(0,0,W,H);if(im.complete&&im.naturalWidth)x.drawImage(im,0,0,W,H);else im.onload=()=>mapDraw();x.fillStyle='rgba(16,14,34,.28)';x.fillRect(0,0,W,H);
 x.textAlign='center';x.font='600 10px Galmuri11,system-ui,sans-serif';
 for(const pt of M.portals||[]){const px=pt.x*k,py=pt.y*k;x.fillStyle=pt.col||'#7ad8ff';x.fillRect(px-4,py-4,8,8);x.strokeStyle='#0d0b18';x.lineWidth=1.5;x.strokeRect(px-4,py-4,8,8);if(W>460){x.fillStyle='#fff';x.strokeStyle='rgba(0,0,0,.75)';x.lineWidth=3;const l=pt.label||pt.name||'';x.strokeText(l,px,py+15);x.fillText(l,px,py+15)}}
 const dot=(px,py,col,label,big)=>{const r=big?7+Math.sin(t*6)*2:5.5;x.beginPath();x.arc(px,py,r,0,7);x.fillStyle=col;x.fill();x.lineWidth=2;x.strokeStyle='#0d0b18';x.stroke();x.font='700 12px Galmuri11,system-ui,sans-serif';x.lineWidth=3.5;x.strokeStyle='rgba(0,0,0,.85)';x.strokeText(label,px,py-11);x.fillStyle=big?'#ffe08a':'#fff';x.fillText(label,px,py-11)};
 for(const r of mapFriends())if((r.g==='plaza'||!r.g)&&(MAPS2[r.sc]?r.sc:'plaza')===mapTab&&r.peer!==mapSel)dot(r.x*k,r.y*k,'#ff7ab0',r.nick);
 const sel=mapSel&&NET.remotes.get(mapSel);if(sel&&(sel.g==='plaza'||!sel.g)&&(MAPS2[sel.sc]?sel.sc:'plaza')===mapTab)dot(sel.x*k,sel.y*k,'#ff7ab0',sel.nick,true);
 if(G.mapId===mapTab)dot(P.x*k,P.y*k,'#ffd23f',G.scene==='plaza'?'나':'나 (게임 중)')}
G.openMap=openMap;

const bg=$('bg'),bctx=bg.getContext('2d');

// ---------------- 플레이어 ----------------
const P={x:PLAZA.spawn.x,y:PLAZA.spawn.y,r:8,dir:{x:0,y:1},moveX:0,moveY:0,walk:false,t:0,dashT:0,dashCd:0,dashDir:{x:0,y:1},bubble:null,body:'#fff4e2',look:{hat:'sprout'}};
function dash(){if(P.dashCd>0||G.paused||!G.started)return;let dx=P.moveX,dy=P.moveY;if(Math.hypot(dx,dy)<.15){dx=P.dir.x;dy=P.dir.y}const l=Math.hypot(dx,dy)||1;
 P.dashDir={x:dx/l,y:dy/l};P.dashT=CFG.DASH_TIME;P.dashCd=CFG.DASH_CD;skBurst(SKP.plaza,P.skin,P.x,P.y-12,14,70)}

// ---------------- 상호작용 (포탈·상점·게시판) ----------------
function nearSpot(){const spots=MAP!==PLAZA?MAP.portals.map((p,i)=>({kind:'portal',i,x:p.x,y:p.y+6,r:46,label:p.go?'이동':'입장'})):[...PLAZA.portals.map((p,i)=>({kind:'portal',i,x:p.x,y:p.y+6,r:42,label:p.go?'이동':'입장'})),{kind:'shop',x:PLAZA.shop.x,y:PLAZA.shop.y,r:46,label:'상점'},{kind:'board',x:PLAZA.board.x,y:PLAZA.board.y,r:58,label:'게시판'}];
 let best=null,bd=1e9;for(const s of spots){const d=Math.hypot(s.x-P.x,s.y-P.y);if(d<s.r&&d<bd){bd=d;best=s}}return best}
function interact(){if(G.paused||!G.started)return;const s=nearSpot();if(!s)return;
 if(s.kind==='portal'){const p=MAP.portals[s.i];if(p.go){goMap(p.go);return}if(p.game){G.emit('enterGame',p.game);return}toast(`${p.name} · 미니게임 준비 중이에요!`);fx.push({k:'ring',x:p.x,y:p.y-6,r:46,t:0,life:.6,col:p.col})}
 else if(s.kind==='shop'){if(G.openShop)G.openShop();}
 else openPlayers()}

// ---------------- 입력 ----------------
const keys={};const joy={x:0,y:0};
addEventListener('keydown',e=>{const tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'){if(e.key==='Escape'){closeChat();e.target.blur()}return}
 const k=e.key.toLowerCase();if(k===' '||k.startsWith('arrow'))e.preventDefault();if(e.repeat)return;keys[k]=true;
 if(G.scene!=='plaza')return;
 if(!G.started){if(k==='enter')$('tStart').click();return}
 if(G.paused){if(k==='escape')closePanel();return}
 if(k==='enter'){e.preventDefault();openChat();return}
 if(k==='e'||k===' ')interact();if(k==='shift')dash();if(k==='escape')openMenu()});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const touch=matchMedia('(pointer:coarse)').matches;
if(!touch){$('joy').style.display='none';$('hint').style.display='block'}else document.body.classList.add('touch');
{const jEl=$('joy'),kn=$('knob');let jId=null;
 const jMove=e=>{const r=jEl.getBoundingClientRect();let sx=e.clientX-(r.left+r.width/2),sy=e.clientY-(r.top+r.height/2);let dx=G.rot?sy:sx,dy=G.rot?-sx:sy;const d=Math.hypot(dx,dy),mx=44;if(d>mx){dx=dx/d*mx;dy=dy/d*mx}kn.style.transform=`translate(${dx}px,${dy}px)`;const k=G.sens(G.scene);let jx=dx/mx*k,jy=dy/mx*k;const jl=Math.hypot(jx,jy);if(jl>1){jx/=jl;jy/=jl}joy.x=jx;joy.y=jy};
 jEl.addEventListener('pointerdown',e=>{jId=e.pointerId;try{jEl.setPointerCapture(jId)}catch(_){}jMove(e)});
 jEl.addEventListener('pointermove',e=>{if(e.pointerId===jId)jMove(e)});
 const jEnd=e=>{if(e.pointerId!==jId)return;jId=null;joy.x=joy.y=0;kn.style.transform=''};jEl.addEventListener('pointerup',jEnd);jEl.addEventListener('pointercancel',jEnd)}
const press=(id,fn)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();if(!G.paused&&G.started)fn()});
press('bDash',dash);press('bTalk',interact);
$('bMenu').onclick=()=>openMenu();
addEventListener('contextmenu',e=>e.preventDefault());

// ---------------- 업데이트 ----------------
function update(dt){P.t+=dt;G.fade=Math.max(0,G.fade-dt*2.5);
 for(const f of fx)f.t+=dt;for(let i=fx.length-1;i>=0;i--)if(fx[i].t>fx[i].life)fx.splice(i,1);
 for(const f of floats)f.t+=dt;for(let i=floats.length-1;i>=0;i--)if(floats[i].t>1.1)floats.splice(i,1);
 netTick(dt);if(P.bubble){P.bubble.t-=dt;if(P.bubble.t<=0)P.bubble=null}
 if(G.paused||!G.started)return;
 let mx=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,my=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
 const ml=Math.hypot(mx,my);if(ml>1){mx/=ml;my/=ml}P.moveX=mx;P.moveY=my;P.walk=ml>.15;
 if(P.dashT>0){P.dashT-=dt;const sp=CFG.SPEED*CFG.DASH_MUL*dt;moveEnt(P,P.dashDir.x*sp,P.dashDir.y*sp,P.r);if(Math.random()<.9)fx.push({k:'ghost',x:P.x,y:P.y,t:0,life:.25})}
 else if(P.walk){moveEnt(P,mx*CFG.SPEED*dt,my*CFG.SPEED*dt,P.r);const l=Math.hypot(mx,my);P.dir={x:mx/l,y:my/l}}
 P.dashCd-=dt}

// ---------------- 그리기 ----------------
// 배경 그림은 선명한 층(#bg), 캐릭터는 픽셀 층(#c), 글자는 위층(#ov)
function render(){const m=G.map,W=m.pw,H=m.ph,PX=G.cpx||1,Z=Math.max(1,VW/W,VH/H);G.zoom=Z;const vw=VW/Z,vh=VH/Z;
 const FX=G.started?P.x:MAP.spawn.x+Math.sin(P.t*.12)*420,FY=G.started?P.y:470+Math.cos(P.t*.09)*200;
 cam.x=clamp(FX-vw/2,0,Math.max(0,W-vw));cam.y=clamp(FY-vh/2,0,Math.max(0,H-vh));cam.x=Math.round(cam.x*Z/PX)*PX/Z;cam.y=Math.round(cam.y*Z/PX)*PX/Z;
 const bd=G.bdpr||1;bctx.setTransform(bd,0,0,bd,0,0);bctx.fillStyle='#14301c';bctx.fillRect(0,0,VW,VH);bctx.imageSmoothingEnabled=false;
 const BG=curBg();if(BG.complete&&BG.naturalWidth)bctx.drawImage(BG,-cam.x*Z,-cam.y*Z,W*Z,H*Z);
 G.labels.length=0;ctx.setTransform(Z/PX,0,0,Z/PX,0,0);ctx.clearRect(0,0,vw+4,vh+4);ctx.save();ctx.translate(-cam.x,-cam.y);
 // 포탈 반짝이
 for(const p of MAP.portals){for(let i=0;i<3;i++){const a=P.t*1.4+i*2.1,rr=(P.t*20+i*13)%34;ctx.fillStyle=hexA(p.col,.9-rr/40);ctx.fillRect(Math.round(p.x+Math.cos(a)*24),Math.round(p.y-20-rr),2,2)}}
 {const nw=performance.now(),tdt=Math.min(.1,(nw-(render._tt||nw))/1000);render._tt=nw;
  if(G.started&&G.wallet&&G.wallet.eq.t&&(P.walk||P.dashT>0))trailEmit(G.wallet.eq.t,P.x,P.y,tdt,'me');
  for(const r of NET.remotes.values())if(r.sc===G.mapId&&r.tr&&r.walk)trailEmit(r.tr,r.x,r.y,tdt,r.id||r.nick);trailDraw(tdt);
  // 등장 연출: 에픽 이상 스킨으로 광장에 들어오면 빛 기둥 · 전설이면 모두에게 알림
  const back=G.started&&nw-(render._ld||0)>1500;if(G.started)render._ld=nw;const tierOf=sk=>sk&&G.SK_TIER[sk]!=null?G.SK_TIER[sk]:-1;
  if(back)render._ent=0;if(!render._ent&&G.started&&(G.walletReady||!canRec())){render._ent=1;if(tierOf(P.skin)>=2)beamAt(P.x,P.y,tierOf(P.skin),P.skin,mszOf())}
  for(const r of NET.remotes.values()){if(r.sc!==G.mapId)continue;if(nw-(r._ld||0)>1500){r._fs=nw;r._bm=0}r._ld=nw;if(back)r._bm=1;const tr=tierOf(r.skin);if(!r._bm&&nw-r._fs<6000&&tr>=2){r._bm=1;beamAt(r.x,r.y,tr,r.skin,r.ms||1);if(tr>=3&&G.settings.tags!==0){const m=`✨ ${r.nick}님이 ${SKIN[r.skin].n}(으)로 등장!`;toast(m);BEAMS.msg=m}}}}
 const ents=[];
 for(const p of MAP.portals)if(p.built)ents.push({y:p.y-2,d:()=>drawArch(p)});
 for(const r of NET.remotes.values())if(r.sc===G.mapId)ents.push({y:r.y,d:()=>{const dt0=r.dance?(performance.now()-r.dance.t0)/1000:0;G.soc.withDance(ctx,r.dance&&r.dance.id,dt0,r.x,r.y,ddx=>drawMochi(r.x,r.y,{body:r.body,look:r.look,skin:r.skin,acc:r.acc,ev:r.ev,dx:ddx!=null?ddx:r.dx,dy:r.dy,t:P.t,walk:r.walk,scale:CFG.CHAR_SCALE*(r.ms||1)}));
  const up=G.settings.tags!==0?nameStack(r.x,r.y+4,r.rk,r.nick,r.tt,r.lv,'rgba(24,30,62,.92)','#eef2ff',r.tp,r.y-44-((r.ms||1)-1)*58):0;if(r.bubble)G.labels.push(['bubble',r.x,r.y-62-up-((r.ms||1)-1)*58,r.bubble.text]);if(r.emo){const k=(performance.now()-r.emo.t0)/3000;if(k<1)G.labels.push(['emo',r.x,r.y-66-up-((r.ms||1)-1)*58,r.emo.id,k]);else r.emo=null}}});
 if(G.started&&G.wallet&&G.wallet.eq.p&&G.drawPet){const pp=G.petPos||(G.petPos={x:P.x,y:P.y});const tx=P.x-P.dir.x*36-(Math.abs(P.dir.x)<.3?22:0),ty=P.y-P.dir.y*22+2;pp.x+=(tx-pp.x)*.12;pp.y+=(ty-pp.y)*.12;
  ents.push({y:pp.y,d:()=>G.drawPet(ctx,G.wallet.eq.p,pp.x,pp.y-14,2.6,P.t)})}
 if(G.started)ents.push({y:P.y,d:()=>{const dt0=P.dance?(performance.now()-P.dance.t0)/1000:0;G.soc.withDance(ctx,P.dance&&P.dance.id,dt0,P.x,P.y,ddx=>drawMochi(P.x,P.y,{body:P.body,look:P.look,skin:P.skin,acc:P.acc,dx:ddx!=null?ddx:P.dir.x,dy:P.dir.y,t:P.t,walk:P.walk||P.dashT>0,scale:CFG.CHAR_SCALE*mszOf()}));
  const me=G.soc.me;const up=nameStack(P.x,P.y+4,me&&me.rank&&me.rank.games>0?me.rank.t:-1,G.settings.nick||'나',me&&me.tt,me&&me.lv,'rgba(58,42,12,.94)','#ffe7a6',G.settings.top,P.y-44-(mszOf()-1)*58);if(P.bubble)G.labels.push(['bubble',P.x,P.y-62-up-(mszOf()-1)*58,P.bubble.text]);if(P.emo){const k=(performance.now()-P.emo.t0)/3000;if(k<1)G.labels.push(['emo',P.x,P.y-66-up-(mszOf()-1)*58,P.emo.id,k])}}});
 if(G.soc.ev)ents.push({y:-1e9,d:()=>G.soc.draw(ctx)});
 ents.sort((a,b)=>a.y-b.y).forEach(e=>e.d());beamDraw(ctx);
 skpDraw(ctx,SKP.plaza);
 for(const f of fx){const k=Math.min(1,f.t/f.life);
  if(f.k==='ghost'){ctx.globalAlpha=(1-k)*.32;ctx.fillStyle='#bfe9ff';ell(f.x,f.y-21,20,18);ctx.fill()}
  else if(f.k==='ring'){ctx.globalAlpha=1-k;ctx.strokeStyle=f.col;ctx.lineWidth=3;ell(f.x,f.y,f.r*(.4+.6*k),f.r*(.4+.6*k)*.6);ctx.stroke()}}
 ctx.globalAlpha=1;G.soc.drawFloats(ctx,1/60);ctx.restore();renderOverlay()}
const ICONS={"comp":["y.yyyyyy.y","y.yyyyyy.y",".yyyyyyyy.","..yyyyyy..","...yyyy...","....yy....","....yy....","...nnnn...","..nnnnnn..",".........."],"bg":["....r.....","....r.....","..wwwww...",".w..r..w..","rrr.k.rrr.",".w..r..w..","..wwwww...","....r.....","....r.....",".........."],"liar":["..........",".kkkkk....","kyyyyyk...","kykykyk...","kyyyyynnnn","kyyyyyk...","kyrrryk...",".kkkkk....","..........",".........."],"duel":["w........w",".w......w.","..w....w..","...w..w...","....ww....","...w..w...","..k....k..",".rk....kr.","r........r",".........."],"hide":["..nnnnnn..",".nkkkkkkn.",".nk....kn.",".nkwk.wkn.",".nk....kn.",".nkkkkkkn.",".nk.yy.kn.",".nkkkkkkn.",".nn....nn.",".........."],"home":["....rr....","...rrrr...","..rrrrrr..",".rrrrrrrr.","..wwwwww..","..wwkkww..","..wwkkww..","..wwkkww..","..........",".........."],"timestop":["....rr....","...kkkk...","..kwwwwk..",".kwwwrwwk.",".kwwwrwwk.",".kwwwrrwk.",".kwwwwwwk.","..kwwwwk..","...kkkk...",".........."],"castle": ["....rr....", "....r.....", "....k.....", "g.g.k.g.g.", "gggggggggg", "gGgggggGgg", "gggggggggg", "ggg.kk.ggg", "ggg.kk.ggg", "gggggggggg"], "tag": ["...y.y.y..", "...y.y.y.y", "...y.y.y.y", ".y.yyyyyyy", ".yyyyyyyyy", "..yyyyyyyy", "..yyyyyyy.", "...yyyyyy.", "...yyyyy..", ".........."], "jump": ["....ww....", "...wwww...", "..wwwwww..", ".wwwwwwww.", "...wwww...", "...wwww...", "...wwww...", "..........", "gggggggggg", "bbbbbbbbbb"], "rhythm": ["...wwwwww.", "...wwwwww.", "...w....w.", "...w....w.", "...w....w.", ".www..www.", "wwww.wwww.", "www...ww..", "..........", ".........."], "race": ["kwkwkwkw..", "wkwkwkwk..", "kwkwkwkw..", "wkwkwkwk..", "n.........", "n.........", "n.........", "n.........", "n.........", ".........."], "curl": ["....kkk...", "....k.....", "..rrrrrr..", ".rrrrrrrr.", ".rwwwwwwr.", ".rrrrrrrr.", "..gggggg..", ".........."], "oneblock": ["gggggggggg", "gggggggggg", "gngggnggng", "nnnnnnnnnn", "nnknnnnknn", "nnnnnnnnnn", "nnnnknnnnn", "nknnnnnnkn", "nnnnnnnnnn", "nnnnnnnnnn"], "run": ["..........","..........","....ww....","...wwww...",".w.wkwkw.w","gggwwwwggg","gggggggggg","bbbbbbbbbb","bbbbbbbbbb","bbbbbbbbbb"],"word": ["..........",".wwwwwwww.","wwwwwwwwww","wwkkwwkkww","wwwwwwwwww",".wwwwwwww.","..ww......",".ww.......","..........",".........."],"draw": ["..nnnnnn..", ".nnrnnnnn.", "nnnnnnbnnn", "nynnnnnnnn", "nnnnn..nnn", "nngnn..nnn", ".nnnnnnnn.", "..nnnnnn..", "........kk", "......kkk."], "mugung": ["...oo.....", "..oyyo....", "...oo..nn.", "......nnnn", ".ww...nnnn", "wwww...nn.", "wwww......", ".ww.......", "gggggggggg", "gggggggggg"], "wall": ["nnnnnnnnnn", "nnnwwwwnnn", "nnwwwwwwnn", "nnwwwwwwnn", "nnwwwwwwnn", "nnnwwwwnnn", "nnnnnnnnnn", "nnnnnnnnnn", "nnnnnnnnnn", "nnnnnnnnnn"], "balloon": ["....b.....", "...bbb....", "..bbbbb...", ".bbwbbbb..", ".bwbbbbbb.", ".bbbbbbbb.", ".bbbbbbbb.", "..bbbbbb..", "...bbbb...", "....c....."], "soon": ["..wwwwww..", ".ww....ww.", ".ww....ww.", "......ww..", ".....ww...", "....ww....", "....ww....", "..........", "....ww....", "....ww...."], "star": ["....yy....", "....yy....", "...yyyy...", "yyyyyyyyyy", ".yyyyyyyy.", "..yyyyyy..", "..yyyyyy..", ".yyy..yyy.", ".yy....yy.", ".........."]};
const ICOL={r:'#ff4d5e',k:'#3a2a1a',g:'#b8bccb',G:'#6f7384',y:'#ffd7a8',w:'#ffffff',b:'#3d8bff',n:'#e8c48a',c:'#ffffff'};
function portalIcon(p){const id=p.game||(p.go==='plaza'?'home':p.name==='특별 포탈'?'star':'soon'),rows=ICONS[id];if(!rows)return;const cx0=p.x,cy0=p.name==='특별 포탈'?p.y-46:p.y-41,r=17,t=P.t||0,bob=Math.round(Math.sin(t*2.5+p.x)*1.5);
 const pal={...ICOL};if(id==='comp'){pal.y='#ffd23f';pal.n='#a0622a'}if(id==='tag')pal.y='#ffd7a8';if(id==='race')pal.w='#ffffff';if(id==='jump')pal.b='#8b5a2b',pal.g='#4cc96a';if(id==='balloon')pal.b='#3d8bff',pal.w='#bfe3ff',pal.c='#ffffff';if(id==='star')pal.y='#ffd23f';if(id==='mugung'){pal.o='#ff7fb0';pal.y='#c2185b';pal.n='#fff4e2';pal.w='#ffe9d6';pal.g='#4cc96a'}if(id==='wall'){pal.n='#6a52a8';pal.w='#9fe0ff'}if(id==='run'){pal.b='#8b5a2b';pal.y='#ffd23f';pal.r='#ff5e6e';pal.g='#4cc96a';pal.w='#ffffff'}if(id==='rhythm')pal.w='#ffe08a';if(id==='liar')pal.n='#ff9a6a';if(id==='word')pal.w='#fff4e2',pal.k='#ff8a3a';if(id==='oneblock'){pal.g='#5fd16a';pal.n='#8a5a34';pal.k='#5e3d20'}
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.arc(cx0+1,cy0+2+bob,r+2,0,6.283);ctx.fill();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(cx0,cy0+bob,r+2,0,6.283);ctx.fill();ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(cx0,cy0+bob,r,0,6.283);ctx.fill();ctx.fillStyle='#20243a';ctx.beginPath();ctx.arc(cx0,cy0+bob,r-3,0,6.283);ctx.fill();
 const s=2.4,w=rows[0].length*s,h=rows.length*s;for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){const ch=rows[j][i];if(ch==='.')continue;ctx.fillStyle=pal[ch]||'#fff';ctx.fillRect(Math.round(cx0-w/2+i*s),Math.round(cy0+bob-h/2+j*s),Math.ceil(s),Math.ceil(s))}}
function drawArch(p){ctx.save();ctx.translate(p.x,p.y);ctx.scale(1.2,1.2);ctx.translate(-p.x,-p.y);drawArch0(p);ctx.restore()}
function drawArch0(p){const x=Math.round(p.x),y=Math.round(p.y),t=P.t,R=(c,a,b,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x+a,y+b,w,h)};
 // 바닥 빛
 ctx.fillStyle=hexA(p.col,.28+Math.sin(t*3)*.08);ell(x,y+6,40,11);ctx.fill();ctx.fillStyle=hexA(p.col,.5);ell(x,y+6,26,6);ctx.fill();
 // 돌기둥 · 아치
 R('#5d6170',-38,-78,14,84);R('#5d6170',24,-78,14,84);R('#8a8fa0',-36,-78,4,84);R('#8a8fa0',26,-78,4,84);R('#454856',-26,-78,2,84);R('#454856',36,-78,2,84);
 R('#5d6170',-32,-92,64,16);R('#8a8fa0',-28,-96,56,6);R('#6f7384',-24,-100,48,6);R('#8a8fa0',-16,-104,32,5);R('#454856',-32,-78,64,3);
 for(const yy of [-60,-36,-12]){R('#454856',-38,yy,14,2);R('#454856',24,yy,14,2)}
 R('#4a4e5c',-42,2,22,8);R('#4a4e5c',20,2,22,8);R('#7a7f90',-42,2,22,2);R('#7a7f90',20,2,22,2);
 // 보석
 R(p.col,-4,-102,8,8);R('#ffffff',-2,-100,3,3);
 // 소용돌이 문
 R(hexA(p.col,.55),-24,-74,48,80);R(hexA(p.col,.35),-20,-70,40,74);
 for(let i=0;i<26;i++){const a=t*2.2+i*.55,r=2+i*.85;R(i%3?hexA('#ffffff',.75):p.col,Math.round(Math.cos(a)*r*.9)-2,Math.round(-34+Math.sin(a)*r*1.3)-2,4,4)}
 R(hexA('#ffffff',.18+Math.sin(t*4)*.08),-24,-74,48,80);
 // 이름판
 R('#6b4423',-28,-122,56,16);R('#8b5a2b',-26,-120,52,12);R('#4a2e16',-28,-108,56,2)}
function renderOverlay(){const o=octx,dpr=G.odpr||1,Z=G.zoom||1,keep=ctx;o.setTransform(dpr,0,0,dpr,0,0);o.clearRect(0,0,VW,VH);ctx=o;
 try{ctx.save();ctx.scale(Z,Z);ctx.translate(-cam.x,-cam.y);ctx.textAlign='center';
  // 간판과 포탈 이름판
  if(MAP!==PLAZA){ctx.font='700 11px Galmuri11,system-ui,sans-serif';ctx.lineWidth=3;for(const p of MAP.portals){ctx.strokeStyle='#0c1430';ctx.strokeText(p.label,p.x,p.y-112);ctx.fillStyle=p.go?'#ffe08a':p.game?'#fff3c4':'#b9d4ff';ctx.fillText(p.label,p.x,p.y-112)}for(const p of MAP.portals)portalIcon(p)}
  else{
  ctx.font='700 22px Galmuri11,system-ui,sans-serif';ctx.lineWidth=4;ctx.strokeStyle='#3a1f0c';ctx.strokeText('모찌 미니게임',PLAZA.sign[0],PLAZA.sign[1]+8);ctx.fillStyle='#ffe08a';ctx.fillText('모찌 미니게임',PLAZA.sign[0],PLAZA.sign[1]+8);
  ctx.font='700 10.5px Galmuri11,system-ui,sans-serif';PLAZA.plaques.forEach(([x,y],i)=>{const p=PLAZA.portals[i];ctx.fillStyle=p.game?'#fff3c4':'#e9d2b0';ctx.fillText(p.label||'준비 중',x,y+4)});
  for(const p of MAP.portals)portalIcon(p);
  ctx.font='700 9px Galmuri11,system-ui,sans-serif';for(const p of PLAZA.portals)if(p.built){ctx.fillStyle=p.game?'#fff3c4':'#f1dcb8';ctx.fillText(p.label||'준비 중',p.x,p.y-131)}
  ctx.font='700 11px Galmuri11,system-ui,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#2a1608';ctx.strokeText('게시판',PLAZA.board.x,438);ctx.fillStyle='#ffe9c2';ctx.fillText('게시판',PLAZA.board.x,438);}
  if(G.started){const s=nearSpot();if(s)tagNow(s.kind==='portal'?MAP.portals[s.i].name+' · '+(touch?'버튼':'Space')+(MAP.portals[s.i].go?'로 이동':'로 입장'):s.kind==='shop'?'모찌 상점 · 카트와 펫 사기':'게시판 · 접속한 친구 보기',s.x,s.y-92,'#2a2342','#ffe08a','700 11px Galmuri11,system-ui,sans-serif')}
  for(const L of G.labels){if(L[0]==='tag')tagNow(L[1],L[2],L[3],L[4],L[5],L[6]);else if(L[0]==='ttl')ttlNow(L[1],L[2],L[3]);else if(L[0]==='rk')rkNow(L[1],L[2],L[3],L[4],L[5]);else if(L[0]==='rkr')rkRow(L[1],L[2],L[3]);else if(L[0]==='bubble')bubbleNow(L[1],L[2],L[3]);else if(L[0]==='emo')G.soc.emoDraw(ctx,L[3],L[1],L[2],L[4])}
  ctx.restore();
  if(!G.vig||G.vig.w!==VW||G.vig.h!==VH){const g=ctx.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.45,VW/2,VH/2,Math.hypot(VW,VH)*.62);g.addColorStop(0,'rgba(8,10,28,0)');g.addColorStop(1,'rgba(8,10,28,.3)');G.vig={g,w:VW,h:VH}}
  ctx.fillStyle=G.vig.g;ctx.fillRect(0,0,VW,VH);if(G.fade>0){ctx.fillStyle=`rgba(10,8,30,${G.fade})`;ctx.fillRect(0,0,VW,VH)}}finally{ctx=keep}}
function sizeBg(){const d=G.dpr(2);G.bdpr=d;bg.width=Math.round(VW*d);bg.height=Math.round(VH*d);bg.style.width=VW+'px';bg.style.height=VH+'px'}

// ---------------- 위쪽 표시 ----------------
const coinTxt=n=>n>=9e6?'무한 ∞':String(n);G.coinTxt=coinTxt;
// 이름표 순서: [랭크 · 엠블럼] → 닉네임 → 칭호 → 레벨
function nameStack(x,y,rk,nick,tt,lv,bg,fg,top,hy){if(top==='rk'&&!(rk>=0))top='';if(top==='tt'&&!tt)top='';
 if(top){hy-=18;if(top==='rk')G.labels.push(['rkr',rk,x,hy]);else if(top==='nick')tag(nick,x,hy,bg,fg,'700 10.5px Galmuri11,system-ui,sans-serif');else G.labels.push(['ttl',tt,x,hy])}
 if(rk>=0&&top!=='rk'){G.labels.push(['rkr',rk,x,y]);y+=19}if(top!=='nick'){tag(nick,x,y,bg,fg,'700 10.5px Galmuri11,system-ui,sans-serif');y+=17}
 if(tt&&top!=='tt'){G.labels.push(['ttl',tt,x,y]);y+=17}if(lv)tag('Lv.'+lv,x,y,'rgba(16,20,40,.88)','#9fd4ff','700 9px Galmuri11,system-ui,sans-serif');return top?18:0}
function hud(dt){hudT-=dt;if(hudT>0)return;hudT=.1;$('hNick').textContent=(G.soc&&G.soc.me?'Lv.'+G.soc.me.lv+' ':'')+(G.settings.nick||'모찌');{const x=$('hXp');if(x){const m=G.soc&&G.soc.me;x.parentNode.style.display=m?'block':'none';if(m)x.style.width=Math.round(m.cur/m.need*100)+'%'}}$('hPlace').textContent=MAP.title||'모찌 광장';{const c=$('hCoin');if(c)c.textContent='코인 '+coinTxt(G.wallet?G.wallet.coins:0)}
 const s=G.started&&nearSpot(),tb=$('bTalk');tb.style.display=s?'flex':'none';if(s)tb.querySelector('span').textContent=s.label}

// ---------------- 메뉴 ----------------
const ORIENT_NAME={auto:'자동',land:'가로',port:'세로'};
function openMenu(){const d=$('menuDrop');if(d.classList.contains('on')){closeMenu();return}if(G.paused)closePanel();
  const items=[['시즌 패스 · 스킨 도감',()=>G.Pass&&G.Pass.open()],['설정 (소리·감도·화면·조작법)',()=>G.openSettings()],['관전하기',()=>G.Spectate&&G.Spectate.open()],['새로고침',()=>location.reload()],['채팅',openChat],
  ...(NET.mode==='fb'&&G.account?[['로그아웃',fbSignOut]]:[]),...(NET.mode==='ws'?[[G.guest||!G.account?'로그인하기':'로그아웃',wsLogout]]:[])];
 d.innerHTML=items.map((it,i)=>`<button class="mi" data-i="${i}" style="animation-delay:${i*16}ms">${esc(it[0])}</button>`).join('')+(location.protocol==='file:'?`<a class="mi" href="${CFG.LATEST_URL}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">최신 버전 열기</a>`:'');
 d.querySelectorAll('button.mi').forEach(b=>b.onclick=()=>{closeMenu();items[+b.dataset.i][1]()});d.classList.add('on');$('bMenu').classList.add('on')}
function closeMenu(){$('menuDrop').classList.remove('on');$('bMenu').classList.remove('on')}
G.showHelp=()=>showHelp();G.openSens=o=>openSens(o);G.toggleFull=()=>toggleFull();
function showHelp(){showDialog('조작법','[휴대폰]\n왼쪽 조이스틱: 이동 · 대시 버튼: 빠르게 이동\n포탈·상점·게시판 앞에서 나타나는 버튼: 들어가기\n\n[키보드]\n이동 WASD/방향키 · 대시 Shift\n들어가기 Space 또는 E · 채팅 Enter · 메뉴 Esc',[{label:'🎮 게임 팁',fn:()=>{try{G.showTips()}catch(e){}}},{label:'⚔️ 경쟁전',fn:()=>{try{G.Comp.guide()}catch(e){}}},{label:'✨ 별가루 수급처',fn:showSdSrc},{label:'확인',main:true}])}
function showSdSrc(){openPanel('sdsrc','✨ 별가루 수급처',`<div class="txt" style="line-height:1.5;white-space:normal"><b>코인으로 바꾸기</b> <small>(상점 → 💰 코인 교환소)</small><br>• 1500 코인 → 별가루 1개 (하루 5번)<br><br><b>게임으로 받기</b> <small>(하루 최대 40개까지)</small><br>• 🧱 모찌 벽 통과: <b>1000점마다 1개</b><br>• 🏆 여럿이 하는 게임: <b>1등 2개 · 2~3등 1개</b><br>• 🗼 점프 타워: <b>10콤보마다 1개</b> (한 판 최대 4개)<br><br><b>그 밖에</b> <small>(하루 한도 없음)</small><br>• 📋 오늘 퀘스트 3개 모두 끝내기: <b>5개</b><br>• 🎫 시즌 패스 단계 보상: <b>3 ~ 25개</b><br>• 👕 이미 가진 스킨을 또 받으면: <b>5 · 10 · 20 · 40개</b> (등급이 높을수록 많아요)<br>• 🏷️ 이미 가진 칭호를 또 받으면: <b>10개</b><br>• ⭐ 스킨 경험치 보상을 스킨 없이 받으면: 경험치 20마다 <b>1개</b><br><br><small>별가루 200개로 시즌 패스 프리미엄을 열고, 10개로 스킨 진화 경험치 150을 받을 수 있어요. 오늘 받은 양은 매일 0시(한국 시간)에 다시 시작해요.</small></div><div class="btns"><button class="pb" id="sdBack">조작법으로</button><button class="pb main" data-close>확인</button></div>`,p=>{p.querySelector('#sdBack').onclick=()=>{closePanel();showHelp()}})}
$('c').addEventListener('pointerdown',()=>{if($('menuDrop').classList.contains('on'))closeMenu()});

// =====================================================================
//  온라인: 광장에서 친구 만나기 + 채팅
//  Claude 링크: room(실시간)·db(계정)·user(이름) / 독립 웹사이트: Firebase / 다운받은 파일: 혼자
// =====================================================================
const NET={room:null,db:null,user:null,uid:null,on:false,done:false,mode:null,remotes:new Map(),sendT:0,last:'',saySeq:0,lastSay:null};
G.net=NET;
const FRIEND_BODY=['#e3f0ff','#ffe3ec','#e8ffe0','#fff1cc','#efe3ff','#dff7f7'];
const netAvailable=()=>typeof window.claude==='object'&&window.claude!==null&&typeof window.claude.use==='function';
function netWire(room){room.onPeers(ch=>{for(const p of ch.left){const r=NET.remotes.get(p.peer);if(r)addChat('',`${r.nick}님이 나갔어요`,'sys');NET.remotes.delete(p.peer)}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe||p.kind!=='viewer')continue;netPeer(p)}updateNetBadge()},()=>{NET.on=false;updateNetBadge()});
 room.onConnection(c=>{NET.on=c;updateNetBadge();if(c)netSend(true)},()=>{NET.on=false;NET.room=null;updateNetBadge()})}
async function netInit(){updateNetBadge();if(!netAvailable()){if(wsBase()){wsInit();return}if(FIREBASE_CONFIG){fbInit();return}authGuest('offline');return}NET.mode='claude';
 const use=n=>Promise.resolve().then(()=>claude.use(n)).catch(()=>null);
 const [room,db,user]=await Promise.all([use('room'),use('db'),use('user')]);NET.room=room;NET.db=db;NET.user=user;
 if(user){try{NET.uid=await user.id()}catch(e){}try{const me=await user.me();NET.profileName=String((me&&me.name)||'').trim().split(/\s+/)[0].slice(0,10)}catch(e){}}
 if(room)netWire(room);NET.done=true;updateNetBadge();authCheck()}
function netPeer(p){const s=p.presence||{};if(typeof s.x!=='number'||typeof s.y!=='number')return;let r=NET.remotes.get(p.peer);const isNew=!r;
 if(!r){r={peer:p.peer,x:s.x,y:s.y,saySeq:null,bubble:null};NET.remotes.set(p.peer,r)}
 r.by=p.by||null;r.tx=clamp(s.x,0,PLAZA.w);r.ty=clamp(s.y,0,PLAZA.h);r.sc=s.sc==='plaza'?'plaza':String(s.sc||'').slice(0,12);r.nick=String(s.n||'모찌').replace(/[\u0000-\u001f]/g,'').slice(0,12)||'모찌';
 r.g=String(s.g||'plaza').slice(0,12);r.dx=clamp(+s.dx||0,-1,1);r.dy=clamp(+s.dy||0,-1,1);r.walk=!!s.wk;r.look={hat:'sprout',ph:typeof s.ph==='string'&&/^[0-9a-f]{10}$/.test(s.ph)?s.ph:''};r.rk=Number.isInteger(s.rk)&&s.rk>=0&&s.rk<8?s.rk:-1;r.ms=Number.isFinite(+s.ms)?Math.max(1,Math.min(2.2,+s.ms/100)):1;r.skin=typeof s.sk==='string'&&/^sk_[a-z]+$/.test(s.sk)?s.sk:null;r.acc=typeof s.ac==='string'&&/^ac_[a-z]+$/.test(s.ac)?s.ac:null;r.ev=Math.max(0,Math.min(3,s.ev|0));r.tr=typeof s.tr==='string'&&G.TRAIL[s.tr]?s.tr:'';r.lv=Math.max(0,Math.min(99,s.lv|0));r.tt=typeof s.tt==='string'?s.tt.replace(/[\u0000-\u001f]/g,'').slice(0,12):'';r.gp=s.gp&&typeof s.gp==='object'?s.gp:null;r.tp=['nick','tt','rk'].includes(s.tp)?s.tp:'';
 if(r.emSeq===undefined)r.emSeq=isNew&&Array.isArray(s.em)?s.em[0]:0;
 if(Array.isArray(s.em)&&s.em[0]!==r.emSeq){const fresh=true;r.emSeq=s.em[0];if(fresh&&/^(e|em)_[a-z]+$/.test(String(s.em[1])))r.emo={id:String(s.em[1]),t0:performance.now()}}
 {const dn=typeof s.dn==='string'&&/^(d|dn)_[a-z]+$/.test(s.dn)?s.dn:'';if(dn!==(r.dance&&r.dance.id))r.dance=dn?{id:dn,t0:performance.now()}:null}
 r.body=FRIEND_BODY[[...r.nick].reduce((a,c)=>a+c.charCodeAt(0),0)%FRIEND_BODY.length];
 if(isNew)addChat('',`${r.nick}님이 광장에 왔어요`,'sys');
 if(s.obi&&s.obi.c&&+s.obi.t!==r.inv&&Date.now()-(+s.obi.t||0)<120000&&!G.guest){r.inv=+s.obi.t;const c=String(s.obi.c).slice(0,16),wn=String(s.obi.n||'월드').slice(0,12),hn=String(s.obi.h||r.nick).slice(0,12);
  if(G.scene==='plaza'&&!G.paused)showDialog('원블록 초대장',`${hn}님이 "${wn}" 원블록 서버에 초대했어요!`,[{label:'나중에'},{label:'참가하기',main:true,fn:()=>G.OneBlock&&G.OneBlock.joinServer(c,p.peer)}]);else addChat('',`${hn}님이 원블록 서버 "${wn}"에 초대했어요 (원블록 포탈 → 친구 서버)`,'sys')}
 if(Array.isArray(s.say)&&s.say[0]!==r.saySeq){const fresh=r.saySeq!==null||Math.abs(Date.now()-(+s.say[2]||0))<15000;r.saySeq=s.say[0];const text=String(s.say[1]||'').replace(/[\u0000-\u001f]/g,'').slice(0,80);
  if(fresh&&text){addChat(r.nick+(r.g&&r.g!=='plaza'&&GAMEN[r.g]?' · '+GAMEN[r.g]:''),text,'');r.bubble={text,t:5}}}}
const GAMEN={comp:'경쟁전',bg:'서바이벌',oneblock:'원블록',kart:'카트',race:'레이스',tag:'술래잡기',jump:'점프 타워',castle:'성벽',curl:'컬링',balloon:'풍선',mugung:'무궁화',wall:'벽 통과',timestop:'타임 스톱',duel:'모찌 결투',hide:'숨바꼭질',word:'단어 릴레이',run:'모찌 런',rhythm:'리듬'};
function netSend(force){if(!NET.room||!NET.on||!G.started||G.guest)return;const o={n:G.settings.nick||'모찌',g:G.scene,sc:G.scene==='plaza'?G.mapId:'castle',x:Math.round(P.x),y:Math.round(P.y),dx:+P.dir.x.toFixed(2),dy:+P.dir.y.toFixed(2),wk:(P.walk||P.dashT>0)?1:0,sk:P.skin||'',ph:P.skin==='sk_photo'?(P.look.ph||''):'',ms:Math.round(mszOf()*100),rk:G.soc&&G.soc.me&&G.soc.me.rank&&G.soc.me.rank.games>0?G.soc.me.rank.t:-1,ac:P.acc||''};if(P.ev>=2)o.ev=P.ev;if(G.wallet&&G.wallet.eq.t)o.tr=G.wallet.eq.t;if(G.settings.top)o.tp=G.settings.top;if(G.soc&&G.soc.me){o.lv=G.soc.me.lv;if(G.soc.me.tt)o.tt=G.soc.me.tt}if(G.soc&&G.soc.em)o.em=[G.soc.em.seq,G.soc.em.id];if(P.dance)o.dn=P.dance.id;if(G.playing)o.gp=G.playing;
 if(NET.lastSay)o.say=NET.lastSay;const js=JSON.stringify(o);if(!force&&js===NET.last)return;NET.last=js;NET.room.presence(o).catch(()=>{})}
function netTick(dt){for(const r of NET.remotes.values()){const d=Math.hypot(r.tx-r.x,r.ty-r.y);if(d>360){r.x=r.tx;r.y=r.ty}else{const k=Math.min(1,dt*12);r.x+=(r.tx-r.x)*k;r.y+=(r.ty-r.y)*k}
  if(r.bubble){r.bubble.t-=dt;if(r.bubble.t<=0)r.bubble=null}}
 NET.sendT-=dt;if(NET.sendT<=0){NET.sendT=.1;netSend()}
 NET.seenT=(NET.seenT||0)-dt;if(NET.seenT<=0&&G.started&&G.account){NET.seenT=120;writeAccount()}}
function updateNetBadge(){const b=$('bOnline');b.classList.toggle('on',!!NET.on&&!G.guest);$('onTxt').textContent=NET.on&&!G.guest?`온라인 ${NET.remotes.size+1}명`:((!netAvailable()&&!FIREBASE_CONFIG&&!wsBase())||G.guest||(NET.done&&!NET.room)?'혼자 하기':'연결 중…')}
// ---- 채팅 ----
const CHAT=[];
function addChat(nick,text,cls){CHAT.push({nick,text,cls,t:Date.now()});if(CHAT.length>40)CHAT.shift();renderChat()}
function renderChat(){const box=$('chatLog');box.innerHTML='';const now=Date.now();for(const c of CHAT.slice(-6)){if((now-c.t)/1000>25&&!$('chatForm').classList.contains('on'))continue;const d=document.createElement('div');if(c.cls)d.className=c.cls;
 if(c.nick){const b=document.createElement('b');b.textContent=c.nick;d.appendChild(b)}d.appendChild(document.createTextNode(c.text));box.appendChild(d)}}
setInterval(renderChat,3000);
function openChat(){if(!NET.room||!NET.on||G.guest){toast(G.guest?'게스트는 채팅할 수 없어요. 로그인해 주세요':'온라인에 연결되면 채팅할 수 있어요');return}$('chatForm').classList.add('on');renderChat();setTimeout(()=>$('chatIn').focus(),30)}
function closeChat(){$('chatForm').classList.remove('on');renderChat()}
$('chatForm').addEventListener('submit',e=>{e.preventDefault();const t=$('chatIn').value.replace(/[\u0000-\u001f]/g,'').trim().slice(0,120);if(!t){closeChat();$('chatIn').blur();return}
 if(t.startsWith('/')){$('chatIn').value='';closeChat();$('chatIn').blur();G.soc.chatCommand(t);return}
 NET.saySeq++;NET.lastSay=[NET.saySeq,t,Date.now()];netSend(true);addChat(G.settings.nick||'나',t,'me');P.bubble={text:t,t:5};$('chatIn').value='';closeChat();$('chatIn').blur()});
$('bChat').onclick=()=>{if($('chatForm').classList.contains('on'))closeChat();else openChat()};
$('gChat').onclick=e=>{e.preventDefault();e.stopPropagation();if($('chatForm').classList.contains('on')){closeChat();$('chatIn').blur()}else openChat()};
for(const ev of ['pointerdown','touchstart','mousedown'])for(const id of ['gChat','chatForm'])$(id).addEventListener(ev,e=>e.stopPropagation());
// 게임 안에서도 채팅: 글씨를 쓰는 동안에는 게임 키가 움직이지 않게 막아요
addEventListener('keydown',e=>{if(!G.started||G.scene==='plaza')return;const tg=e.target&&e.target.tagName;
 if(tg==='INPUT'||tg==='TEXTAREA'){e.stopPropagation();if(e.key==='Escape'&&e.target.id==='chatIn'){closeChat();e.target.blur()}return}
 if(e.key==='Enter'&&G.scene==='word'){e.preventDefault();try{$('wdIn').focus()}catch(_){}return}
 if(e.key==='Enter'&&!e.isComposing&&G.scene!=='draw'){e.preventDefault();e.stopPropagation();if($('chatForm').classList.contains('on'))closeChat();else openChat()}},true);
setInterval(()=>{const ing=!!G.started&&G.scene!=='plaza';$('app').classList.toggle('ingame',ing);$('app').classList.toggle('pnl',ing&&getComputedStyle($('panel')).display!=='none')},250);
$('bOnline').onclick=()=>{closeMenu();if(G.paused)closePanel();openPlayers()};
// ---- 친구·온라인 (게시판) ----
function openPlayers(){openPanel('players','모찌 광장 게시판','<div id="plb"></div>',renderPlayers)}
function renderPlayers(){const el=$('plb');if(!el)return;const online=!!(NET.room&&NET.on&&!G.guest);
 el.innerHTML=`<div class="info" id="plState"></div><div class="sec">내 닉네임</div><div class="seg"><input id="nickIn" class="tin" maxlength="10"><button class="pb main" id="nickOk">변경</button></div>
 <div class="sec">명예의 전당 · 게임별 TOP 10</div><div id="rkTabs" class="rktabs"></div><div id="rkList"></div><div class="sec">지금 광장에 있는 모찌</div><div id="plList"></div><div class="sec">가입한 모험가</div><div id="plAll" class="info">불러오는 중…</div><div class="sec">친구 부르기</div><div class="info" id="plInv"></div>`;
 $('plState').textContent=(G.account?`계정: ${G.account.nick} · `:G.guest?'게스트 · ':'')+(online?`온라인 · 함께 있는 친구 ${NET.remotes.size}명`:'지금은 혼자 하기 모드예요');
 $('plInv').textContent=NET.mode==='fb'||NET.mode==='ws'?'이 게임 링크를 친구에게 보내 주세요. 친구가 아이디로 회원가입하면 광장에서 만나요.':'Claude에서 이 게임 페이지의 공유 메뉴로 친구를 초대하세요. 친구가 같은 링크를 열면 광장에서 만나요.';
 $('nickIn').value=G.settings.nick||'';$('nickOk').onclick=async()=>{const v=$('nickIn').value.replace(/[\u0000-\u001f]/g,'').trim().slice(0,10);if(v.length<2){toast('닉네임은 2~10자예요');return}
  if(NET.mode==='ws'&&canRec()){try{await api('/api/nick',{id:G.account.id,key:G.account.key,nick:v})}catch(e){toast(authMsg(e));return}const a=accLoad();if(a){a.nick=v;accSave(a)}}
  else if(G.account&&await nickTaken(v)){toast('이미 쓰는 닉네임이에요');return}G.settings.nick=v;if(G.account){G.account.nick=v;writeAccount()}save(true);netSend(true);toast('닉네임: '+v);renderPlayers()};
 const list=$('plList');for(const r of [{nick:(G.settings.nick||'나')+' (나)',me:true},...[...NET.remotes.values()].map(r=>({nick:r.nick})) ]){const d=document.createElement('div');d.className='plrow';const i=document.createElement('i');i.style.background=r.me?'#f3c969':'#6fb6ff';const n=document.createElement('span');n.textContent=r.nick;d.append(i,n);list.appendChild(d)}
 renderRank();const all=$('plAll');
 if(NET.mode==='ws'&&!G.guest){api('/api/users?limit=30',null,15000).then(list=>{if(!$('plAll'))return;all.textContent='';if(!list.length){all.textContent='아직 가입한 사람이 없어요.';return}
  const onN=new Set([...NET.remotes.values()].map(r=>r.nick));for(const a of list){const row=document.createElement('div');row.className='plrow';const i=document.createElement('i');const me=G.account&&a.nick===G.account.nick,on=me||onN.has(a.nick);i.style.background=on?'#4dff88':'#555b75';
   const n=document.createElement('span');n.textContent=`${String(a.nick||'모찌').slice(0,10)}${me?' (나)':''}`;const sm=document.createElement('small');sm.textContent=on?'접속 중':ago(+a.lastSeen||0);row.append(i,n,sm);all.appendChild(row)}}).catch(()=>{if($('plAll'))all.textContent='목록을 불러오지 못했어요.'});return}
 if(!NET.db||G.guest){all.textContent=G.guest?'게스트는 볼 수 없어요.':'로그인하면 볼 수 있어요.';return}
 withTimeout(NET.db.collection('accounts').orderBy('lastSeen','desc').limit(30).get(),8000).then(q=>{if(!$('plAll'))return;all.textContent='';if(q.empty){all.textContent='아직 가입한 사람이 없어요.';return}
  const onIds=new Set([...NET.remotes.values()].map(r=>r.by).filter(Boolean));
  for(const d of q.docs){const a=d.data()||{},row=document.createElement('div');row.className='plrow';const i=document.createElement('i');const me=d.id===NET.uid,on=me||onIds.has(d.id);i.style.background=on?'#4dff88':'#555b75';
   const n=document.createElement('span');n.textContent=`${String(a.nick||'모찌').slice(0,10)}${me?' (나)':''}`;const sm=document.createElement('small');sm.textContent=on?'접속 중':ago(+a.lastSeen||0);row.append(i,n,sm);all.appendChild(row)}}).catch(()=>{if($('plAll'))all.textContent='목록을 불러오지 못했어요.'})}
function ago(t){if(!t)return'';const m=Math.floor((Date.now()-t)/60000);return m<1?'방금 전':m<60?m+'분 전':m<1440?Math.floor(m/60)+'시간 전':Math.floor(m/1440)+'일 전'}

// =====================================================================
//  대기 화면 · 로그인 · 회원가입
// =====================================================================
G.auth='checking';
function setTitle(state,html,btn){G.auth=state;$('tStatus').innerHTML=html;$('tStart').textContent=btn;$('tStart').disabled=false;$('tSign').hidden=!(state==='signup'||state==='join');
 $('tGuest').hidden=!(state==='signup'||state==='account'||state==='login'||state==='join');$('tLogin').hidden=!(state==='login'||state==='join');$('tJoin').hidden=!(state==='login'||state==='join');
 $('tJoin').textContent=state==='join'?'이미 아이디가 있어요 · 로그인':'회원가입';$('tOut').hidden=!((NET.mode==='fb'&&(state==='signup'||state==='account'))||(NET.mode==='ws'&&state==='account'))}
function authGuest(why){setTitle('guest',why==='offline'?'다운받은 파일로 열었어요. <b>혼자 하기</b> 모드예요.<br>친구와 만나려면 게임 링크에서 로그인하세요.':'로그인하면 회원가입하고 친구와 만날 수 있어요.<br>지금은 <b>게스트</b>로 둘러볼 수 있어요.','게스트로 시작하기')}
async function authCheck(){if(G.started)return;if(!NET.uid||!NET.db){authGuest('signedout');return}
 try{const snap=await withTimeout(NET.db.doc('accounts/'+NET.uid).get(),9000);
  if(snap.exists){const a=snap.data()||{};G.account={nick:String(a.nick||'모찌').slice(0,10),created:a.created||Date.now()};G.settings.nick=G.account.nick;
   setTitle('account',`환영해요, <b>${esc(G.account.nick)}</b>님! 로그인되었어요.`,'게임 시작하기')}
  else{$('tNick').value=(NET.profileName||G.settings.nick||'').slice(0,10);setTitle('signup','<b>회원가입</b> · 닉네임을 정해 주세요.','회원가입하고 시작하기')}}
 catch(e){G.account={nick:G.settings.nick||NET.profileName||'모찌'};setTitle('account','서버 응답이 늦어요. 그래도 시작할 수 있어요.','게임 시작하기')}}
setTimeout(()=>{if(G.auth==='checking'){authGuest('signedout');$('tStatus').innerHTML+='<br><small>(로그인 확인이 늦어지고 있어요)</small>'}},11000);
async function nickTaken(v){try{const q=await withTimeout(NET.db.collection('accounts').where('nick','==',v).limit(5).get(),6000);return q.docs.some(d=>d.id!==NET.uid)}catch(e){return false}}
async function writeAccount(){if(!NET.db||!NET.uid||!G.account)return false;try{await NET.db.doc('accounts/'+NET.uid).set({nick:G.account.nick,created:G.account.created||Date.now(),lastSeen:Date.now()});return true}catch(e){return false}}
async function commitIme(){const a=document.activeElement;if(a&&a.tagName==='INPUT'){a.blur();await new Promise(r=>setTimeout(r,60))}}
async function startGame(){const b=$('tStart');if(b.disabled)return;await commitIme();
 if(NET.mode==='ws'&&G.auth==='login'){wsLogin();return}if(NET.mode==='ws'&&G.auth==='join'){wsSignup();return}
 if(G.auth==='login'){fbSignIn(false);return}
 if(G.auth==='signup'){const v=$('tNick').value.replace(/[\u0000-\u001f]/g,'').trim();if(v.length<2){toast('닉네임은 2~10자로 정해 주세요');return}
  b.disabled=true;b.textContent='가입하는 중…';if(await nickTaken(v)){toast('이미 쓰는 닉네임이에요');b.disabled=false;b.textContent='회원가입하고 시작하기';return}
  G.account={nick:v,created:Date.now()};G.settings.nick=v;if(!(await writeAccount())){G.account=null;toast('서버에 가입하지 못했어요. 이대로 시작할게요')}else toast('회원가입 완료! 반가워요, '+v+'님');begin();return}
 if(G.auth==='account'){if(NET.mode!=='ws')writeAccount();begin();return}
 G.guest=true;begin()}
function begin(){if(!G.walletServer)walSync();G.started=true;$('app').classList.remove('intitle');G.paused=false;G.fade=1;P.x=PLAZA.spawn.x;P.y=PLAZA.spawn.y;P.dir={x:0,y:-1};if(!G.settings.nick)G.settings.nick='모찌'+Math.floor(100+Math.random()*900);save(true);updateNetBadge();netSend(true);
 toast(G.guest?'게스트로 둘러봐요 · 위쪽 포탈들은 곧 열려요':`${G.settings.nick}님, 모찌 광장에 오신 걸 환영해요!`)}
$('tStart').onclick=startGame;$('tGuest').onclick=()=>{G.auth='guest';G.guest=true;begin()};
$('tNick').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();startGame()}});
const tp=$('tparade'),tpx=tp.getContext('2d');
function drawParade(){if(G.started)return;const keep=ctx;ctx=tpx;try{ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,tp.width,tp.height);const bodies=['#fff4e2','#ffe0e6','#e8ffe0','#e3f0ff'];
 bodies.forEach((b,i)=>drawMochi(22+i*38,38,{body:b,look:{hat:'sprout'},dx:1,dy:.2,t:P.t+i*.3,walk:true,scale:.8}))}finally{ctx=keep}}

// ---- 독립 웹사이트 모드 (Render 서버) ----
function wsBase(){if(SERVER_URL)return SERVER_URL.replace(/\/+$/,'');const h=location.hostname;
 if(/^https?:$/.test(location.protocol)&&(/\.onrender\.com$/.test(h)||window.__mochiLocal))return location.origin;return''}
function wsNet(base){const url=base.replace(/^http/,'ws')+'/ws',TAB=Math.random().toString(36).slice(2,12),rooms=new Map(),conn=new Set();let ws=null,on=false,rid=0,wait=1000;
 const tx=o=>{if(ws&&ws.readyState===1)try{ws.send(JSON.stringify(o))}catch(e){}};
 function setOn(v){if(on===v)return;on=v;for(const f of conn)try{f(v)}catch(e){}}
 function open(){try{ws=new WebSocket(url)}catch(e){setTimeout(open,wait);return}
  G.wsTx=tx;
  ws.onopen=()=>{wait=1000;G.emit('wsstate',true);setTimeout(()=>G.updCheck&&G.updCheck(),1500);for(const r of rooms.values())r._join();setOn(true)};
  ws.onclose=()=>{ws=null;setOn(false);G.emit('wsstate',false);setTimeout(open,wait);wait=Math.min(wait*1.6,10000)};ws.onerror=()=>{};
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.t==='sys'){G.emit('sys',m);return}const r=rooms.get(m.r);if(r)r._msg(m)}}
 function mkRoom(name,isRoot){const id=++rid,peers=new Map(),subs=new Set();let pres={},ready=null;
  const meP=()=>({peer:TAB,by:NET.uid,isMe:true,sameTab:true,kind:'viewer',guest:false,presence:pres,updatedAt:Date.now()});
  const mk=(k,by,v)=>({peer:k,by:by||k,isMe:by===NET.uid,sameTab:false,kind:'viewer',guest:false,presence:v||{},updatedAt:Date.now()});
  const emit=(j,u,l)=>{const ch={peers:api.peers(),joined:j,updated:u,left:l};for(const f of subs)try{f(ch)}catch(e){console.error(e)}};
  const api={name,peers:()=>[meP(),...peers.values()],
   presence(patch){for(const k in patch){if(patch[k]===null)delete pres[k];else pres[k]=patch[k]}pres={...pres};tx({t:'p',r:id,pres});return Promise.resolve()},
   onPeers(f){subs.add(f);return()=>subs.delete(f)},onConnection(f){conn.add(f);setTimeout(()=>f(on),0);return()=>conn.delete(f)},
   connected:()=>on,
   leave(){tx({t:'l',r:id});rooms.delete(id);const l=[...peers.values()];peers.clear();subs.clear();return Promise.resolve()},
   join(n){const r=mkRoom('c:'+String(n));return r._ready},
   _join(){tx({t:'j',r:id,n:name,peer:TAB,by:NET.uid,pres})},
   _msg(m){if(m.t==='s'){const seen=new Set(),j=[],u=[];for(const q of m.peers||[]){seen.add(q.peer);const p=mk(q.peer,q.by,q.pres);(peers.has(q.peer)?u:j).push(p);peers.set(q.peer,p)}
     const l=[];for(const [k,p] of peers)if(!seen.has(k)){peers.delete(k);l.push(p)}emit(j,u,l);if(ready){ready.res(api);ready=null}}
    else if(m.t==='p'){const had=peers.has(m.peer),p=mk(m.peer,m.by,m.pres);peers.set(m.peer,p);emit(had?[]:[p],had?[p]:[],[])}
    else if(m.t==='x'){const p=peers.get(m.peer);if(p){peers.delete(m.peer);emit([],[],[p])}}
    else if(m.t==='full'&&ready){ready.rej(new Error('full'));ready=null;rooms.delete(id)}}};
  api._ready=new Promise((res,rej)=>{ready={res,rej};setTimeout(()=>{if(ready){ready.rej(new Error('timeout'));ready=null;rooms.delete(id)}},15000)});
  if(isRoot){ready=null;api._ready=Promise.resolve(api)}
  rooms.set(id,api);api._join();return api}
 open();return{root:mkRoom('lobby',true)}}
function wsDb(base){const A=base+'/api/accounts';const get=u=>withTimeout(fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}),9000);
 const docs=list=>{const d=(list||[]).map(a=>({id:a.id,exists:true,data:()=>a}));return{docs:d,empty:!d.length,size:d.length}};
 const q=(o)=>({where:(k,op,v)=>q({...o,nick:v}),orderBy:()=>q(o),limit:n=>q({...o,limit:n}),get:async()=>docs(await get(A+'?limit='+(o.limit||30)+(o.nick!=null?'&nick='+encodeURIComponent(o.nick):'')))});
 return{doc:p=>{const id=p.split('/')[1];return{get:async()=>{const a=await get(A+'/'+id);return{id,exists:!!a,data:()=>a}},
   set:async d=>{const r=await withTimeout(fetch(A+'/'+id,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}),9000);if(!r.ok)throw new Error(r.status)},delete:async()=>{}}},
  collection:()=>q({})}}
function wsInit(){NET.mode='ws';const base=wsBase();let id='';try{id=localStorage.getItem('mochi_uid')||''}catch(e){}
 if(!/^[a-zA-Z0-9_-]{6,40}$/.test(id)){id='u'+Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>(b%36).toString(36)).join('');try{localStorage.setItem('mochi_uid',id)}catch(e){}}
 NET.uid=id;NET.db=null;NET.room=wsNet(base).root;netWire(NET.room);NET.done=true;updateNetBadge();wsAuthStart()}
// ---- Render 계정: 아이디 + 비밀번호 (어느 기기에서든 같은 아이디로 로그인) ----
const ACC_KEY='mochi_acc2';
function accLoad(){try{const a=JSON.parse(localStorage.getItem(ACC_KEY)||'null');return a&&a.id&&a.hash?a:null}catch(e){return null}}
function accSave(a){try{if(a)localStorage.setItem(ACC_KEY,JSON.stringify(a));else localStorage.removeItem(ACC_KEY)}catch(e){}}
async function api(path,body,ms){G.emit('apiStart');try{return await api0(path,body,ms)}finally{G.emit('apiEnd')}}
async function api0(path,body,ms){const r=await withTimeout(fetch(wsBase()+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{}),ms||60000);
 let d=null;try{d=await r.json()}catch(e){}if(!r.ok){const e=new Error(String((d&&d.error)||r.status));e.code=(d&&d.error)||r.status;e.data=d;throw e}return d}
const AUTH_MSG={idtaken:'이미 있는 아이디예요. 다른 아이디를 써 주세요',nicktaken:'이미 쓰는 닉네임이에요',noid:'없는 아이디예요. 회원가입을 먼저 해 주세요',badpw:'비밀번호가 틀렸어요',wait:'너무 많이 틀렸어요. 10분 뒤에 다시 해 보세요',id:'아이디는 한글 2~10자 또는 영문 소문자·숫자 4~16자예요',pw:'비밀번호는 4자 이상으로 정해 주세요',nick:'닉네임은 2~10자예요',full:'서버에 자리가 없어요'};
const authMsg=e=>AUTH_MSG[e&&e.code]||'서버에 연결하지 못했어요. 잠시 뒤 다시 해 보세요 (서버가 깨어나는 데 1분쯤 걸릴 수 있어요)';
function idOk(id){return /[가-힣]/.test(id)?/^[가-힣a-z0-9_]{2,10}$/.test(id):/^[a-z0-9_]{4,16}$/.test(id)}
function wsUse(d){G.account={id:d.id,nick:String(d.nick||'모찌').slice(0,10),created:d.created,key:d.hash};G.settings.nick=G.account.nick;
 const old=accLoad()||{};accSave({id:d.id,nick:G.account.nick,created:d.created,salt:d.salt,hash:d.hash});save(true);recSync();walSync()}
function showWsLogin(msg){$('tEmail').placeholder='아이디 (한글 2~10자 · 영문·숫자 4~16자)';$('tPw').placeholder='비밀번호 (4자 이상)';$('tPw').autocomplete='current-password';
 setTitle('login',(msg?msg+'<br>':'')+'<b>아이디와 비밀번호</b>로 로그인하세요.<br><small>다른 기기에서도 같은 아이디로 로그인돼요.</small>','로그인')}
function showWsJoin(){$('tPw').autocomplete='new-password';$('tNick').value=$('tNick').value||'';
 setTitle('join','<b>회원가입</b> · 아이디, 비밀번호, 닉네임을 정해 주세요.','회원가입하고 시작하기')}
function showWsAccount(extra){setTitle('account',`환영해요, <b>${esc(G.account.nick)}</b>님! 로그인되었어요.${extra?'<br><small>'+extra+'</small>':''}`,'게임 시작하기')}
async function wsAuthStart(){const a=accLoad();if(!a){showWsLogin();return}
 $('tStatus').innerHTML='로그인 확인 중… <small>(서버가 쉬고 있으면 깨어나는 데 최대 1분 걸려요)</small>';
 const L=(()=>{try{return JSON.parse(localStorage.getItem('mochi_rec_'+a.id)||'{}')}catch(e){return{}}})();
 const WL=(()=>{try{return JSON.parse(localStorage.getItem('mochi_wallet_'+a.id)||'null')}catch(e){return null}})();
 try{const d=await api('/api/restore',{...a,rec:L,wallet:WL||undefined},70000);wsUse(d);showWsAccount()}
 catch(e){if(e.code==='moved'){accSave(null);showWsLogin(`관리자가 아이디를 ${(e.data&&e.data.id)||'새 아이디'}(으)로 바꿨어요. 새 아이디로 로그인해 주세요.`);return}
  if(e.code==='bad'||e.code==='auth'){accSave(null);showWsLogin('비밀번호가 바뀌었거나 계정이 없어졌어요. 다시 로그인해 주세요.');return}
  G.account={id:a.id,nick:a.nick,created:a.created,key:a.hash};G.settings.nick=a.nick;showWsAccount('서버 응답이 늦어요. 그래도 시작할 수 있어요.')}}
function wsFields(){const id=$('tEmail').value.normalize('NFC').trim().toLowerCase(),pw=$('tPw').value;return{id,pw}}
async function wsBusy(fn,label){const b=$('tStart'),old=b.textContent;b.disabled=true;b.textContent=label;try{await fn()}finally{b.disabled=false;if(b.textContent===label)b.textContent=old}}
async function wsLogin(){const {id,pw}=wsFields();if(!id||!pw){toast('아이디와 비밀번호를 입력하세요');return}
 await wsBusy(async()=>{try{const d=await api('/api/login',{id,pw},70000);$('tPw').value='';wsUse(d);toast(`${G.account.nick}님, 로그인했어요!`);begin()}catch(e){toast(authMsg(e))}},'로그인하는 중…')}
async function wsSignup(){const {id,pw}=wsFields(),nick=$('tNick').value.replace(/[\u0000-\u001f]/g,'').trim();
 if(!idOk(id)){toast(AUTH_MSG.id);return}if(pw.length<4){toast(AUTH_MSG.pw);return}if(nick.length<2||nick.length>10){toast(AUTH_MSG.nick);return}
 await wsBusy(async()=>{try{const d=await api('/api/signup',{id,pw,nick},70000);$('tPw').value='';wsUse(d);toast('회원가입 완료! 반가워요, '+nick+'님');begin()}catch(e){toast(authMsg(e))}},'가입하는 중…')}
// ---- 게임 기록 (명예의 전당 TOP 10) ----
const fmtSec=t=>{t=Math.max(0,+t||0);return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}.${Math.floor(t*10%10)}`};
const RANK={jump:['점프 타워',-1,v=>fmtSec(v)],kart1:['카트 · 마을 서킷',-1,v=>fmtSec(v)],kart2:['카트 · 사막 협곡',-1,v=>fmtSec(v)],kart3:['카트 · 얼음 고개',-1,v=>fmtSec(v)],kart4:['카트 · 용암 성',-1,v=>fmtSec(v)],kart5:['카트 · 벚꽃 강변',-1,v=>fmtSec(v)],kart6:['카트 · 사탕 나라',-1,v=>fmtSec(v)],kart7:['카트 · 네온 시티',-1,v=>fmtSec(v)],kart8:['카트 · 해안 도로',-1,v=>fmtSec(v)],kart9:['카트 · 단풍 숲',-1,v=>fmtSec(v)],kart10:['카트 · 우주 정거장',-1,v=>fmtSec(v)],kart11:['카트 · 정글 유적',-1,v=>fmtSec(v)],kart12:['카트 · 산호 바다',-1,v=>fmtSec(v)],kart13:['카트 · 달빛 오로라',-1,v=>fmtSec(v)],oneblock:['원블록 일수',1,v=>`${v}일`],bg:['서바이벌 · 한 판 최다 킬',1,v=>`${v}킬`],tag:['술래잡기',-1,v=>`술래 ${v}초`],rhythm:['리듬 모찌',1,v=>`${v}점`],balloon:['물풍선 전쟁',1,v=>`우승 ${v}번`],wall:['모찌 벽 통과',1,v=>`${v}점`],run:['모찌 런 3D',1,v=>`${v}점`],duel:['모찌 결투',1,v=>`${v}번 쓰러뜨림`]};
// 마스터리 별: 게임마다 목표 기록 ★1~5 (server/server.js의 MAST 표와 같아야 해요)
const MAST={jump:[120,80,50,35,25],bg:[1,3,5,8,12],run:[300,600,900,1200,1500],oneblock:[3,7,15,30,60],balloon:[1,3,7,15,30],duel:[1,5,15,40,100]};
const starsOf=(g,v)=>{const T=MAST[g];if(!T||v==null)return 0;let n=0;for(const t of T)if(RANK[g][1]>0?v>=t:v<=t)n++;return n};
const starStr=n=>'★'.repeat(n)+'☆'.repeat(5-n);
const gapTxt=(g,d)=>RANK[g][1]<0?`${(Math.round(d*10)/10)}초`:`${Math.round(d*10)/10}`;
// 라이벌: 순위표에서 「도전하기」를 누르면 목표로 저장돼요 · 그 게임을 끝낼 때마다 얼마나 남았는지 알려 줘요
const rvKey=()=>'mochi_rival_'+((G.account&&G.account.id)||'');
function rivalCheck(g,v){try{const t=JSON.parse(localStorage.getItem(rvKey())||'null');if(!t||t.g!==g||!RANK[g])return;if(recBetter(g,v,t.v)&&v!==t.v){localStorage.removeItem(rvKey());toast(`🔥 라이벌 ${t.nick}님을 넘었어요! (${RANK[g][2](v)})`)}else toast(`라이벌 ${t.nick}님까지 ${gapTxt(g,Math.abs(v-t.v))} 남았어요`)}catch(e){}}
const recKey=()=>'mochi_rec_'+((G.account&&G.account.id)||'');
function recLocal(){try{return JSON.parse(localStorage.getItem(recKey())||'{}')||{}}catch(e){return{}}}
function recPut(o){try{localStorage.setItem(recKey(),JSON.stringify(o))}catch(e){}}
const recBetter=(g,a,b)=>b==null||(RANK[g][1]>0?a>b:a<b);
const canRec=()=>NET.mode==='ws'&&G.account&&G.account.key&&!G.guest;G.canRec=canRec;G.netMode=()=>NET.mode;
function recSend(g,v,x){if(!canRec())return;api('/api/rec',{id:G.account.id,key:G.account.key,g,v,x:x||''}).catch(()=>{})}
G.rec=(g,v,x)=>{if(!RANK[g]||!isFinite(+v)||!canRec())return;v=Math.round(v*100)/100;const L=recLocal();if(recBetter(g,v,L[g]&&L[g].v)){L[g]={v,x:x||''};recPut(L)}recSend(g,v,x);rivalCheck(g,v)};
G.recAdd=(g,x)=>{if(!RANK[g]||!canRec())return;const L=recLocal(),n=((L[g]&&+L[g].v)||0)+1;L[g]={v:n,x:x||''};recPut(L);recSend(g,n,x);rivalCheck(g,n)};
async function recSync(){if(!canRec())return;try{const srv=await api('/api/my',{id:G.account.id,key:G.account.key});const L=recLocal();
 if(srv&&srv._del){const D=L._d||(L._d={});for(const [g,t] of Object.entries(srv._del))if(D[g]!==t){D[g]=t;delete L[g]}}
 for(const g in RANK){const a=L[g],b=srv&&srv[g];if(b&&recBetter(g,b.v,a&&a.v))L[g]={v:b.v,x:b.x||''};else if(a&&recBetter(g,a.v,b&&b.v))recSend(g,a.v,a.x)}recPut(L)}catch(e){}}
let rankTab='@comp';
// ---- 코인 지갑 (로그인하면 서버에, 아니면 이 기기에) ----
G.wallet={coins:0,own:['basic'],eq:{k:'basic',p:''},lucky:0};G.walletServer=false;
const walKey=()=>canRec()?'mochi_wallet_'+G.account.id:'mochi_wallet_local';
function walSet(w){w=w||{};G.wallet={coins:Math.max(0,+w.coins||0),own:Array.isArray(w.own)?[...w.own]:['basic'],eq:w.eq&&typeof w.eq==='object'?{k:w.eq.k||'basic',p:w.eq.p||'',s:w.eq.s||'',a:w.eq.a||'',kc:w.eq.kc||'',kw:w.eq.kw||'',kf:w.eq.kf||'',t:w.eq.t||''}:{k:'basic',p:'',s:'',a:'',kc:'',kw:'',kf:'',t:''},sd:Math.max(0,+w.sd||0),skx:w.skx&&typeof w.skx==='object'?{...w.skx}:{},skr:w.skr?1:0,lucky:Math.max(0,+w.lucky||0),furn:w.furn&&typeof w.furn==='object'?{...w.furn}:{},ph:typeof w.ph==='string'&&/^[0-9a-f]{10}$/.test(w.ph)?w.ph:'',cs:w.cs&&typeof w.cs==='object'?{sd:w.cs.sd|0,evo:w.cs.evo|0,pxp:w.cs.pxp|0}:{sd:0,evo:0,pxp:0},ptt:Array.isArray(w.ptt)?w.ptt.filter(x=>typeof x==='string'):[]};if(!G.wallet.own.includes('basic'))G.wallet.own.unshift('basic');try{P.skin=G.wallet.eq.s||null;P.acc=G.wallet.eq.a||null;P.look.ph=G.wallet.ph||'';P.ev=P.skin&&G.SK_TIER[P.skin]!=null?G.skStage(G.wallet.skx[P.skin]||0):0}catch(e){}
 try{localStorage.setItem(walKey(),JSON.stringify(G.wallet))}catch(e){}G.emit('walletChanged')}
function walLocal(){try{return JSON.parse(localStorage.getItem(walKey())||'null')}catch(e){return null}}
async function walSync(){G.walletServer=!!canRec();walSet(walLocal()||G.wallet);if(!canRec())return;try{walSet(await api('/api/wallet',{id:G.account.id,key:G.account.key}))}catch(e){}G.walletReady=1}
function coinReward(g,place,n,v){if(g==='castle')return Math.min(60,Math.max(0,(v|0)*3));if(g==='rhythm')return v?30:20;if(g==='run')return Math.min(40,10+Math.floor((v|0)/50));if(n<=1)return 20;if(place===1)return 50;if(place===n)return 10;if(place===2)return 30;if(place===3)return 20;return 10}
G.earn=(g,place,n,v,ex)=>{if(place===1&&n>=2&&G.celebrate)setTimeout(()=>G.celebrate(),700);const add=coinReward(g,place,n,v);if(!add)return;
 if(canRec()){api('/api/earn',{id:G.account.id,key:G.account.key,g,place,n,v,...(ex||{})}).then(r=>{walSet(r.wallet);toast(`코인 +${r.add}!${r.sd?` 별가루 +${r.sd}!`:''} (모두 ${coinTxt(r.wallet.coins)})`);setTimeout(()=>G.emit('earned',r),2300)}).catch(e=>{if(e.code==='wait')return;})}
 else{walSet({...G.wallet,coins:G.wallet.coins+add});setTimeout(()=>toast(`코인 +${add}! (모두 ${G.wallet.coins})`),400)}};
// 게임에서 돌아올 때 벽에 끼지 않게 포탈 앞의 빈 자리를 찾아요
G.placeAt=p=>{const ok=(x,y)=>!blocked(x,y,P.r+2)&&!blocked(x,y+6,P.r)&&!blocked(x,y-6,P.r);
 for(const [dx,dy] of [[0,40],[0,50],[0,60],[0,70],[0,80],[70,10],[-70,10],[80,20],[-80,20],[70,-10],[-70,-10],[0,-140],[0,-120]]){if(ok(p.x+dx,p.y+dy)){P.x=p.x+dx;P.y=p.y+dy;P.dir={x:0,y:dy<0?-1:1};return}}
 for(let r=12;r<=200;r+=8)for(let k=0;k<24;k++){const a=Math.PI/2+(k%2?1:-1)*Math.ceil(k/2)*Math.PI/12,x=p.x+Math.cos(a)*r,y=p.y+40+Math.sin(a)*r;if(ok(x,y)){P.x=x;P.y=y;return}}
 P.x=PLAZA.spawn.x;P.y=PLAZA.spawn.y};
G.buy=async(item,price)=>{if(canRec()){try{const r=await api('/api/buy',{id:G.account.id,key:G.account.key,item});walSet(r.wallet);if(r.ev&&r.ev.length)G.emit('earned',{ev:r.ev});return /^fu_/.test(item)?true:r.wallet.own.includes(item)}catch(e){toast(e.code==='coins'?'코인이 모자라요':'살 수 없었어요. 잠시 뒤 다시 해 보세요');return false}}
 if(G.wallet.coins<price)return false;if(/^fu_/.test(item)){const f={...(G.wallet.furn||{})};f[item]=(f[item]||0)+1;walSet({...G.wallet,coins:G.wallet.coins-price,furn:f});return true}walSet({...G.wallet,coins:G.wallet.coins-price,own:[...G.wallet.own,item]});return true};
G.buyLucky=async(n)=>{n=n||1;if(canRec()){try{const r=await api('/api/buy',{id:G.account.id,key:G.account.key,item:'lucky',n});walSet(r.wallet);return true}catch(e){toast(e.code==='coins'?'코인이 모자라요':'살 수 없었어요');return false}}
 if(G.wallet.coins<20*n){toast('코인이 모자라요');return false}walSet({...G.wallet,coins:G.wallet.coins-20*n,lucky:(G.wallet.lucky||0)+n});return true};
G.useLucky=()=>{if((G.wallet.lucky||0)<=0)return false;walSet({...G.wallet,lucky:G.wallet.lucky-1});if(canRec())api('/api/uselucky',{id:G.account.id,key:G.account.key}).then(r=>walSet(r.wallet)).catch(()=>{});return true};
G.equip=async(o)=>{const eq={...G.wallet.eq,...o};if(canRec()){try{const r=await api('/api/equip',{id:G.account.id,key:G.account.key,...o});walSet(r.wallet);return}catch(e){toast('장착하지 못했어요');return}}walSet({...G.wallet,eq})};
// 경쟁전 랭크 순위 (랭크가 높고 포인트가 많은 순서)
function rankComp(el){api('/api/comp/top',null,15000).then(list=>{if(rankTab!=='@comp'||!$('rkList'))return;const me=G.account&&G.account.nick,C=G.RANK_C,N=G.RANK_N;
  const b=t=>`<span class="cpb r${t}" style="background:${C[t][0]};color:${C[t][1]}">${N[t]}</span>`;
  el.innerHTML=(list&&list.length?list.map((r,i)=>`<div class="plrow rkrow${r.nick===me?' me':''}"><b class="rkn" style="color:${['#ffd23f','#d8e0f0','#e0a060'][i]||'#a7b0ca'}">${i+1}등</b><span>${esc(r.nick)} ${b(r.t)}</span><small class="rkv">${r.t>=7?'프로 점수 ':''}${r.p}점</small></div>`).join(''):'<div class="info">아직 경쟁전 기록이 없어요. 광장 아래쪽 경쟁전 포탈에서 도전해 보세요!</div>');
  const m=G.soc&&G.soc.me&&G.soc.me.rank;if(m&&m.games>0)el.insertAdjacentHTML('beforeend',`<div class="info">내 랭크: ${b(m.t)} ${m.t>=7?'프로 점수 '+m.p:m.p+' / '+m.need+' 포인트'} · ${m.games}판 ${m.w}승</div>`)}).catch(()=>{if($('rkList'))el.textContent='순위를 불러오지 못했어요'})}
function renderRank(){const el=$('rkList'),tb=$('rkTabs');if(!el||!tb)return;
 // 카트는 "모찌 카트" 버튼 하나로 묶고, 누르면 아래에 맵 고르기가 나와요
 const isK=k=>/^kart\d+$/.test(k),inK=isK(rankTab),main=[['@comp','경쟁전 랭크']];let kAdded=false;for(const [k,[n]] of Object.entries(RANK)){if(isK(k)){if(!kAdded){main.push(['@kart','모찌 카트']);kAdded=true}}else main.push([k,n])}
 tb.innerHTML=main.map(([k,n])=>`<button class="pb${(k==='@kart'?inK:k===rankTab)?' main':''}" data-rk="${k}">${n}${k==='@kart'?' ▾':''}</button>`).join('');
 // 카트 맵 고르기는 탭 줄 밖(아래)에 따로 놓아요 (탭 줄은 옆으로 넘기는 한 줄이라 안에 넣으면 탭이 길쭉해져요)
 let sb=$('rkSub');if(!sb){sb=document.createElement('div');sb.id='rkSub';tb.after(sb)}sb.innerHTML=(inK?`<div class="rksub">${Object.entries(RANK).filter(([k])=>isK(k)).map(([k,[n]])=>`<button class="pb${k===rankTab?' main':''}" data-rk="${k}">${n.replace(/^카트 · /,'')}</button>`).join('')}</div>`:'');
 for(const b of [...tb.querySelectorAll('[data-rk]'),...sb.querySelectorAll('[data-rk]')])b.onclick=()=>{const k=b.dataset.rk;rankTab=k==='@kart'?(inK?rankTab:'kart1'):k;renderRank()};
 if(0)tb.querySelectorAll('[data-rk]').forEach(b=>b.onclick=()=>{const k=b.dataset.rk;rankTab=k==='@kart'?(inK?rankTab:'kart1'):k;renderRank()});
 if(!wsBase()||NET.mode==='claude'){el.textContent='순위는 Render 게임 링크(mochi-g1l3.onrender.com)에서 볼 수 있어요.';return}
 el.textContent='불러오는 중…';const g=rankTab;
 if(g==='@comp'){rankComp(el);return}
 api('/api/rank?g='+g,null,15000).then(list=>{if(rankTab!==g||!$('rkList'))return;const R=RANK[g];
  if(!list||!list.length){el.innerHTML='<div class="info">아직 기록이 없어요. 첫 1등이 되어 보세요!</div>';return}
  const adm=!!(G.soc&&G.soc.me&&G.soc.me.admin)&&canRec();
  const me=G.account&&G.account.nick;el.innerHTML=list.map((r,i)=>`<div class="plrow rkrow${r.nick===me?' me':''}"><b class="rkn" style="color:${['#ffd23f','#d8e0f0','#e0a060'][i]||'#a7b0ca'}">${i+1}등</b><span>${esc(r.nick)}${r.x?` <small>· ${esc(r.x)}</small>`:''}</span><small class="rkv">${esc(R[2](r.v))}</small>${adm?`<button class="pb rkdel" data-rd="${i}" title="기록 지우기">지우기</button>`:''}</div>`).join('');
  if(adm)el.querySelectorAll('[data-rd]').forEach(b=>b.onclick=()=>{const r=list[+b.dataset.rd];if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='정말?';b.classList.add('main');setTimeout(()=>{if(b.isConnected){b.dataset.ok='';b.textContent='지우기';b.classList.remove('main')}},3000);return}b.disabled=true;api('/api/admin',{id:G.account.id,key:G.account.key,cmd:'delrec',g,nick:r.nick,v:r.v}).then(x=>{toast(x.msg||'지웠어요');renderRank()}).catch(e=>{toast(e.msg||e.message||'지우지 못했어요');b.disabled=false})});
  const L=recLocal()[g];if(canRec()&&L)el.insertAdjacentHTML('beforeend',`<div class="info">내 최고 기록: ${esc(R[2](L.v))}</div>`);
  if(canRec()&&MAST[g]){const s=starsOf(g,L&&L.v),T=MAST[g];el.insertAdjacentHTML('beforeend',`<div class="info mast">마스터리 <b style="color:#ffd23f;letter-spacing:2px">${starStr(s)}</b>${s<5?` · 다음 ★은 ${esc(R[2](T[s]))} ${R[1]>0?'이상':'이하'}`:' · 모두 모았어요! 🎉'}</div>`)}
  if(canRec())api('/api/rival',{id:G.account.id,key:G.account.key,g}).then(rv=>{if(rankTab!==g||!$('rkList')||!rv||!rv.above)return;const a=rv.above,gap=rv.me?gapTxt(g,Math.abs(a.v-rv.me.v)):null;
   el.insertAdjacentHTML('beforeend',`<div class="info rvbox">🔥 내 라이벌 <b>${esc(a.nick)}</b> · ${esc(R[2](a.v))}${gap?` <small>(내 기록과 ${gap} 차이 · ${rv.rank}등)</small>`:''} <button class="pb main" id="rvGo">도전하기</button></div>`);
   const bt=$('rvGo');if(bt)bt.onclick=()=>{try{localStorage.setItem(rvKey(),JSON.stringify({g,nick:a.nick,v:a.v}))}catch(e){}closePanel();toast(`🔥 ${a.nick}님(${R[2](a.v)})을 넘어 보세요! 목표를 저장했어요`)}}).catch(()=>{})})
 .catch(()=>{if($('rkList'))el.textContent='순위를 불러오지 못했어요. 잠시 뒤 다시 열어 보세요.'})}
// ---- 독립 웹사이트 모드 (Firebase) ----
function fbRoom(rt,uid){const ref=rt.ref('presence'),me=ref.child(uid),peers=new Map();
 const mk=(k,v)=>({peer:k,by:k,isMe:k===uid,sameTab:k===uid,kind:'viewer',guest:false,presence:v||{},updatedAt:Date.now()});const fresh=v=>!v||!v._t||Date.now()-v._t<6*3600e3;
 return{presence:o=>me.set({...o,_t:Date.now()}).catch(()=>{}),leave:()=>me.remove().catch(()=>{}),
  onPeers(fn){const emit=(j,u,l)=>fn({peers:[...peers.values()],joined:j,updated:u,left:l});
   ref.on('child_added',x=>{if(!fresh(x.val()))return;const p=mk(x.key,x.val());peers.set(x.key,p);emit([p],[],[])});
   ref.on('child_changed',x=>{const p=mk(x.key,x.val());const had=peers.has(x.key);peers.set(x.key,p);emit(had?[]:[p],had?[p]:[],[])});
   ref.on('child_removed',x=>{const p=peers.get(x.key)||mk(x.key,{});peers.delete(x.key);emit([],[],[p])});return()=>ref.off()},
  onConnection(fn){const c=rt.ref('.info/connected');c.on('value',x=>{const v=!!x.val();if(v)me.onDisconnect().remove();fn(v)});return()=>c.off()}}}
function showLogin(){setTitle('login','아이디로 <b>로그인</b>하거나 <b>회원가입</b>하세요.<br>친구와 같은 광장에서 만나요.','로그인')}
const ID_DOMAIN='@mochi-rpg.game';
async function fbSignIn(join){await commitIme();const id=$('tEmail').value.normalize('NFC').trim().toLowerCase(),pw=$('tPw').value;if(!id||!pw){toast('아이디와 비밀번호를 입력하세요');return}
 const ko=/[가-힣]/.test(id);if(ko?!/^[가-힣a-z0-9_]{2,10}$/.test(id):!/^[a-z0-9_]{4,16}$/.test(id)){toast('아이디는 한글 2~10자 또는 영문 소문자·숫자 4~16자로 정해 주세요');return}const em=(ko?'k_'+Array.from(new TextEncoder().encode(id),b=>b.toString(16).padStart(2,'0')).join(''):id)+ID_DOMAIN;
 const b=join?$('tJoin'):$('tStart'),old=b.textContent;b.disabled=true;b.textContent=join?'가입하는 중…':'로그인하는 중…';
 try{if(join)await NET.fb.auth.createUserWithEmailAndPassword(em,pw);else await NET.fb.auth.signInWithEmailAndPassword(em,pw);$('tPw').value=''}catch(e){toast(fbMsg(e))}finally{b.disabled=false;b.textContent=old}}
// Render 계정 로그아웃: 저장하고 로그인 화면으로 돌아가요
function wsLogout(){const out=G.account&&!G.guest;showDialog(out?'로그아웃':'로그인하기',out?`${G.account.nick}님, 로그아웃할까요?\n로그인 화면으로 돌아가서 다른 아이디로 다시 로그인할 수 있어요.`:'로그인 화면으로 돌아갈까요?\n게스트로 한 기록은 저장되지 않아요.',[{label:'취소'},{label:out?'로그아웃':'로그인하러 가기',main:true,fn:async()=>{
 try{if(G.scene==='oneblock'&&G.OneBlock&&G.OneBlock.stop)await G.OneBlock.stop()}catch(e){}try{save(true)}catch(e){}try{if(NET.room&&NET.room.leave)await NET.room.leave()}catch(e){}
 accSave(null);location.reload()}}])}
async function fbSignOut(){try{if(NET.room&&NET.room.leave)await NET.room.leave()}catch(e){}try{await NET.fb.auth.signOut()}catch(e){}location.reload()}
async function fbInit(){NET.mode='fb';G.auth='checking';$('tStatus').innerHTML='서버에 연결하는 중…';$('tStart').disabled=true;
 try{await fbLoad();if(!firebase.apps.length)firebase.initializeApp(FIREBASE_CONFIG);NET.fb={auth:firebase.auth(),fs:firebase.firestore(),rt:firebase.database()}}
 catch(e){authGuest('offline');$('tStatus').innerHTML='서버에 연결하지 못했어요. 인터넷 연결을 확인하세요.<br>지금은 게스트로 둘러볼 수 있어요.';return}
 NET.fb.auth.onAuthStateChanged(u=>{if(G.started)return;if(!u){NET.uid=null;showLogin();return}
  NET.uid=u.uid;NET.db=fbDb(NET.fb.fs);NET.profileName=(u.email||'').split('@')[0].slice(0,10);
  if(!NET.room){NET.room=fbRoom(NET.fb.rt,u.uid);netWire(NET.room)}NET.done=true;updateNetBadge();$('tStatus').innerHTML='로그인 확인 중…';authCheck()})}
$('tJoin').onclick=()=>{if(NET.mode==='ws'){if(G.auth==='join')showWsLogin();else showWsJoin();return}fbSignIn(true)};
$('tOut').onclick=()=>{if(NET.mode==='ws'){accSave(null);location.reload();return}fbSignOut()};
$('tPw').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();if(NET.mode==='ws')startGame();else fbSignIn(false)}});

// ---- 터치 감도: 전체 감도 + 게임마다 따로 ----
const SENS_GAMES=[['plaza','모찌 광장'],['oneblock','모찌 원블록'],['bg','모찌 서바이벌'],['kart','모찌 카트'],['tag','술래잡기'],['jump','점프 타워'],['balloon','물풍선 전쟁'],['wall','모찌 벽 통과'],['curl','모찌 컬링']];
G.sens=g=>{const o=G.settings.sensG||{};const v=o[g]!=null?o[g]:G.settings.sens;return clamp(+v||1,.3,3)};
let sensBack=null;// 설정 창에서 왔으면 닫을 때 설정 창으로 돌아가요
function openSens(only,back){sensBack=back||null;openPanel('sens','터치 감도','<div id="snb"></div>',()=>renderSens(only))}
function renderSens(only){const el=$('snb');if(!el)return;const o=G.settings.sensG||(G.settings.sensG={}),g0=G.settings.sens||1;const pct=v=>Math.round(v*100)+'%';
 const row=(k,n)=>{const own=o[k]!=null;return`<div class="snr${own?' on':''}"><div class="snh"><b>${n}</b><button class="pb${own?' main':''}" data-own="${k}">${own?'따로 설정 중':'전체 감도 사용'}</button></div>
  <div class="sns"><input type="range" min="30" max="300" step="10" value="${Math.round((own?o[k]:g0)*100)}" data-g="${k}" ${own?'':'disabled'}><span>${pct(own?o[k]:g0)}</span></div></div>`};
 const list=only?SENS_GAMES.filter(([k])=>k===only):SENS_GAMES;
 el.innerHTML=`<p class="txt" style="font-size:12px">조이스틱이 얼마나 예민하게 움직이는지, 화면을 끌어서 시점을 돌릴 때 얼마나 빨리 돌아가는지 정해요. (100%가 보통)</p>
 <div class="snr on"><div class="snh"><b>전체 감도 (모든 게임)</b></div><div class="sns"><input type="range" min="30" max="300" step="10" value="${Math.round(g0*100)}" id="snAll"><span>${pct(g0)}</span></div></div>
 <div class="sec">${only?'이 게임만 따로':'게임마다 따로 (켜면 전체 감도 대신 써요)'}</div>${list.map(([k,n])=>row(k,n)).join('')}
 <div class="btns">${only?'<button class="pb" id="snMore">모든 게임 보기</button>':''}<button class="pb" id="snReset">처음대로</button><button class="pb main" id="snOk">확인</button></div>`;
 const sv=()=>save(true);
 $('snAll').oninput=e=>{G.settings.sens=+e.target.value/100;e.target.nextElementSibling.textContent=pct(G.settings.sens);el.querySelectorAll('[data-g]').forEach(r=>{if(o[r.dataset.g]==null){r.value=e.target.value;r.nextElementSibling.textContent=pct(G.settings.sens)}})};$('snAll').onchange=sv;
 el.querySelectorAll('[data-g]').forEach(r=>{r.oninput=()=>{o[r.dataset.g]=+r.value/100;r.nextElementSibling.textContent=pct(o[r.dataset.g])};r.onchange=sv});
 el.querySelectorAll('[data-own]').forEach(b=>b.onclick=()=>{const k=b.dataset.own;if(o[k]!=null)delete o[k];else o[k]=G.settings.sens||1;sv();renderSens(only)});
 $('snReset').onclick=()=>{G.settings.sens=1;G.settings.sensG={};sv();renderSens(only)};$('snOk').onclick=()=>sensBack?sensBack():closePanel();if(sensBack){$('snOk').textContent='설정으로 돌아가기';const x=$('panel').querySelector('[data-close]');if(x){x.removeAttribute('data-close');x.onclick=e=>{e.stopPropagation();sensBack()}}}const m=$('snMore');if(m)m.onclick=()=>renderSens(null)}
G.openSens=openSens;
// ---- 게임 안 메뉴: 새로고침 · 화면 전환 ----
function orientNext(){const o=['auto','land','port'];setOrient(o[(o.indexOf(G.settings.orient)+1)%3]);setTimeout(()=>dispatchEvent(new Event('resize')),30);toast('화면: '+ORIENT_NAME[G.settings.orient])}
function gameMenu(){const fs=!!(document.fullscreenElement||document.webkitFullscreenElement),mo=!!(G.Music&&G.Music.on),only=SENS_GAMES.some(([k])=>k===G.scene)?G.scene:null;
 const XB=(G.menuExtra&&G.menuExtra[G.scene])?G.menuExtra[G.scene]():[];const B=[['fs',fs?'전체 화면 끄기':'전체 화면',1],['mu',mo?'배경 음악 끄기':'배경 음악 켜기'],['sn','터치 감도'],['or','화면 전환 · '+ORIENT_NAME[G.settings.orient]],['hp','조작법'],['rl','새로고침'],...XB.map(x=>[x[0],x[1]])];
 openPanel('gmenu','게임 메뉴',`<div class="gmg">${B.map(([k,n,m])=>`<button class="pb${m?' main':''}" data-gm="${k}">${n}</button>`).join('')}</div><p class="txt gmn">새로고침하면 게임에서 나가 처음 화면부터 다시 시작해요 · 화면 전환: 자동 → 가로 → 세로</p>`,p=>{
  p.querySelectorAll('[data-gm]').forEach(b=>b.onclick=()=>{const k=b.dataset.gm;
   const xb=XB.find(x=>x[0]===k);if(xb){xb[2]();gameMenu();return}
   if(k==='fs'){toggleFull();setTimeout(()=>{dispatchEvent(new Event('resize'));if(panelKind==='gmenu')gameMenu()},300)}
   else if(k==='mu'){G.Music&&G.Music.toggle();gameMenu()}
   else if(k==='sn')openSens(only,()=>gameMenu());
   else if(k==='or'){orientNext();setTimeout(()=>{if(panelKind==='gmenu')gameMenu()},120)}
   else if(k==='hp'){if(!(G.gameHelp&&G.gameHelp()))showHelp()}
   else if(k==='rl')showDialog('새로고침','지금 게임에서 나가고 처음 화면부터 다시 시작할까요?',[{label:'취소',fn:()=>setTimeout(gameMenu,30)},{label:'새로고침',main:true,fn:()=>location.reload()}])})})}
{const gt=$('gTools'),chk=()=>{gt.style.display=/\bin(3d|ob|bg|race|kart|tag|jump|rhythm|curl|balloon|mugung|wall|draw|ts|hs|g2)\b/.test($('app').className)?'flex':'none'};new MutationObserver(chk).observe($('app'),{attributes:true,attributeFilter:['class']});chk();gt.onclick=gameMenu}
// ---------------- 저장 (닉네임·설정만 이 기기에) ----------------
function save(){try{localStorage.setItem(CFG.SAVE_KEY,JSON.stringify({settings:G.settings}))}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(CFG.SAVE_KEY)||'null');if(s&&s.settings)Object.assign(G.settings,s.settings)}catch(e){}}

// ---------------- 시작 ----------------
Object.assign(G,{P,PLAZA,NET,interact,openPlayers,openChat,startGame,begin,openMenu,toast});
load();layout();sizeBg();addEventListener('resize',sizeBg);addEventListener('orientationchange',()=>setTimeout(sizeBg,250));
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{if(G.scene==='plaza'){update(dt);render();hud(dt);if(!G.started)drawParade()}else netTick(dt)}catch(e){console.error(e)}requestAnimationFrame(loop)}
requestAnimationFrame(loop);netInit();renderChat();
