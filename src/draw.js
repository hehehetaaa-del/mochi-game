
// =====================================================================
//  하얀 포탈 · 모찌 그림 맞히기 — 한 명이 픽셀 그림을 그리면 나머지가 맞혀요!
//  2~8명 · 방장이 순서·시간·점수를 관리 · 그림은 그리는 사람이 통째로 보내요
// =====================================================================
const Draw=(()=>{
const GW=40,GH=30,TDRAW=80,TCHOOSE=12,TREVEAL=4;
const PAL=['#ffffff','#1f1f2e','#ff4d5e','#ff9a3c','#ffd23f','#4cc96a','#3d8bff','#9b5de5','#8b5a2b','#ff8fc7'];
const WORDS='사과 바나나 고양이 강아지 자동차 비행기 우산 시계 안경 모자 의자 책상 연필 가방 신발 나무 꽃 해 달 별 구름 눈사람 집 학교 버스 자전거 기차 배 물고기 토끼 거북이 코끼리 기린 사자 펭귄 오리 닭 돼지 피자 햄버거 아이스크림 케이크 수박 딸기 포도 당근 컵 숟가락 칫솔 전화기 컴퓨터 텔레비전 축구공 풍선 로봇 공룡 무지개 산 바다 화산 왕관 열쇠 문 침대 거울 양말 장갑 하트 번개 불 손 발 모찌 떡볶이 김밥 라면 달팽이 거미 나비 해바라기 선인장 우주선 로켓 성 텐트 눈 귀 연 북 기타 피아노 쿠키 도넛 사탕 문어 고래 상어 개구리 뱀 부엉이'.split(' ');
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
const norm=s=>String(s||'').normalize('NFC').replace(/\s+/g,'').toLowerCase();
let running=false,S=null,timer=0,last=0,cv,cx,tool='pen',color=1,size=1,drawing=false,prev=null,dirty=false,resShown=false;
const MP={on:false,host:true,room:null,me:'me',hostPeer:'',unsub:null,sendT:0,cvT:0,gseq:{},pick:null,guess:null,gs:0,peerCv:{}};
let grid=new Uint8Array(GW*GH);

// ---------------- 그림 압축 ----------------
function enc(gr){let s='',i=0;while(i<gr.length){const c=gr[i];let n=1;while(i+n<gr.length&&gr[i+n]===c&&n<35)n++;s+=c+n.toString(36);i+=n}return s}
function dec(s){const gr=new Uint8Array(GW*GH);let k=0;for(let i=0;i+1<s.length&&k<gr.length;i+=2){const c=+s[i]||0,n=parseInt(s[i+1],36)||1;for(let j=0;j<n&&k<gr.length;j++)gr[k++]=c}return gr}

// ---------------- 상태 ----------------
function newGame(order,names){const sc={};for(const id of order)sc[id]=0;return{order,names,sc,ph:'wait',ri:-1,rounds:order.length*(order.length<=3?2:1),drawer:null,word:'',choices:[],t:0,guessed:{},chat:[],hint:[],seq:0,solo:order.length<2}}
const nameOf=id=>id===MP.me?(G.settings.nick||'나'):(S.names[id]||'모찌');
function say(text,kind,who){S.chat.push([who?nameOf(who):'',text,kind||'']);S.chat=S.chat.slice(-7)}
const isDrawer=()=>S&&S.drawer===MP.me;

// ---------------- 방장 진행 ----------------
function nextTurn(){const g=S;g.ri++;if(g.ri>=g.rounds||!g.order.length){g.ph='over';return}g.drawer=g.order[g.ri%g.order.length];
 const pool=[...WORDS];g.choices=[];for(let i=0;i<3;i++)g.choices.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);g.word='';g.ph='choose';g.t=TCHOOSE;g.guessed={};g.hint=[];
 say(`${nameOf(g.drawer)}님이 그릴 차례예요`,'sys')}
function pickWord(i){const g=S;if(g.ph!=='choose')return;if(typeof i==='string'){const w=clean(i).slice(0,20);g.word=w||g.choices[0]}else g.word=g.choices[Math.max(0,Math.min(2,i|0))];g.ph='draw';g.t=TDRAW;g.hint=[];if(isDrawer()){grid.fill(0);dirty=true}}
function guess(id,text){const g=S;if(g.ph!=='draw'||id===g.drawer||g.guessed[id]!=null)return;const tx=clean(text).slice(0,20);if(!tx)return;
 if(norm(tx)===norm(g.word)){const n=Object.keys(g.guessed).length;g.guessed[id]=g.t;const pts=Math.round(60+g.t*1.5)-n*10;g.sc[id]=(g.sc[id]||0)+Math.max(30,pts);say(`${nameOf(id)}님이 맞혔어요!`,'ok');
  if(Object.keys(g.guessed).length>=g.order.length-1)endDraw()}
 else say(tx,'',id)}
function endDraw(){const g=S;if(g.ph!=='draw')return;g.ph='reveal';g.t=TREVEAL;say(`정답은 "${g.word}"`,'sys')}
function hostStep(dt){const g=S;if(g.ph==='wait'){nextTurn();return}g.t-=dt;
 if(g.ph==='choose'&&g.t<=0)pickWord(Math.floor(Math.random()*3));
 else if(g.ph==='draw'){const half=TDRAW/2,w=[...g.word];if(g.t<half&&g.hint.length<1&&w.length>1)g.hint.push(Math.floor(Math.random()*w.length));if(g.t<=0)endDraw()}
 else if(g.ph==='reveal'&&g.t<=0)nextTurn()}

// ---------------- 그리기 입력 ----------------
function cellAt(e){const r=cv.getBoundingClientRect();let lx,ly,w,h;if(G.rot){lx=e.clientY-r.top;ly=r.right-e.clientX;w=r.height;h=r.width}else{lx=e.clientX-r.left;ly=e.clientY-r.top;w=r.width;h=r.height}
 return[Math.floor(lx/w*GW),Math.floor(ly/h*GH)]}
function paint(x,y){const c=tool==='erase'?0:color,s=size;for(let j=0;j<s;j++)for(let i=0;i<s;i++){const X=x+i-(s>1?1:0),Y=y+j-(s>1?1:0);if(X>=0&&Y>=0&&X<GW&&Y<GH)grid[Y*GW+X]=c}dirty=true}
function line(a,b){let [x0,y0]=a;const [x1,y1]=b,dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(let k=0;k<200;k++){paint(x0,y0);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
function fill(x,y){if(x<0||y<0||x>=GW||y>=GH)return;const from=grid[y*GW+x],to=color;if(from===to)return;const st=[[x,y]];while(st.length){const [a,b]=st.pop();if(a<0||b<0||a>=GW||b>=GH||grid[b*GW+a]!==from)continue;grid[b*GW+a]=to;st.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])}dirty=true}
const canDraw=()=>S&&S.ph==='draw'&&isDrawer();

// ---------------- 화면 ----------------
function renderBoard(){const k=cv.width/GW;cx.imageSmoothingEnabled=false;const gr=isDrawer()?grid:(MP.peerCv[S.drawer]||new Uint8Array(GW*GH));
 cx.fillStyle='#ffffff';cx.fillRect(0,0,cv.width,cv.height);for(let i=0;i<gr.length;i++){if(!gr[i])continue;cx.fillStyle=PAL[gr[i]];cx.fillRect((i%GW)*k,Math.floor(i/GW)*k,Math.ceil(k),Math.ceil(k))}
 if(canDraw()){cx.strokeStyle='rgba(0,0,0,.05)';cx.lineWidth=1;for(let x=1;x<GW;x++){cx.beginPath();cx.moveTo(x*k,0);cx.lineTo(x*k,cv.height);cx.stroke()}for(let y=1;y<GH;y++){cx.beginPath();cx.moveTo(0,y*k);cx.lineTo(cv.width,y*k);cx.stroke()}}}
function wordView(){const g=S;if(g.ph==='draw'||g.ph==='reveal'){if(isDrawer()||g.ph==='reveal'||g.guessed[MP.me]!=null)return g.word;return[...g.word].map((c,i)=>g.hint.includes(i)?c:'＿').join(' ')+`  (${[...g.word].length}글자)`}
 if(g.ph==='choose')return isDrawer()?'그릴 단어를 골라요':`${nameOf(g.drawer)}님이 단어를 고르는 중…`;return''}
let lastSig='';
function ui(){const g=S;const top=$('dwTop');const ph=g.ph;
 top.innerHTML=`<span class="dwt">${ph==='draw'||ph==='choose'?Math.max(0,Math.ceil(g.t))+'초':''}</span><b class="dww">${esc(wordView())}</b><span class="dwr">${Math.min(g.rounds,g.ri+1)}/${g.rounds}</span>`;
 const sig=JSON.stringify([ph,g.drawer,g.choices,Object.keys(g.guessed),g.sc,g.chat,g.solo]);if(sig===lastSig)return;lastSig=sig;
 $('dwPlayers').innerHTML=[...g.order].sort((a,b)=>(g.sc[b]||0)-(g.sc[a]||0)).map(id=>`<div class="dwp${id===g.drawer?' dr':''}${g.guessed[id]!=null?' ok':''}">${id===g.drawer?'✏️ ':g.guessed[id]!=null?'✔ ':''}${esc(nameOf(id))}<b>${g.sc[id]||0}</b></div>`).join('');
 $('dwChat').innerHTML=g.chat.map(([w,t,k])=>`<div class="${k}">${w?`<b>${esc(w)}</b> `:''}${esc(t)}</div>`).join('');
 const ch=$('dwChoose');if(ph==='choose'&&isDrawer()){ch.style.display='flex';ch.innerHTML='<p>그릴 단어를 하나 골라요</p>'+g.choices.map((w,i)=>`<button class="pb main" data-w="${i}">${esc(w)}</button>`).join('');ch.insertAdjacentHTML('beforeend','<div class="dwcustom"><input id="dwCustomIn" maxlength="20" placeholder="직접 쓰기 (최대 12자)" autocomplete="off"><button class="pb" id="dwCustomGo">이 단어로</button></div>');ch.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const i=+b.dataset.w;if(!MP.on||MP.host)pickWord(i);else{MP.pick=[g.ri,i];MP.sendT=0}ch.style.display='none'});const goCustom=()=>{const v=clean($('dwCustomIn').value).slice(0,20);if(!v)return;if(!MP.on||MP.host)pickWord(v);else{MP.pick=[g.ri,v];MP.sendT=0}ch.style.display='none'};$('dwCustomGo').onclick=goCustom;$('dwCustomIn').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();goCustom()}}}else ch.style.display='none';
 $('dwTools').style.display=canDraw()?'flex':'none';$('dwGuess').style.display=!isDrawer()&&ph==='draw'&&g.guessed[MP.me]==null?'flex':'none'}
function layout(){const VW=G.rot?innerHeight:innerWidth,VH=G.rot?innerWidth:innerHeight,land=VW>VH*1.15,el=$('draw');el.classList.toggle('land',land);
 const sat=window.__sat||0;const tl=$('dwTools');if(land){if(tl.parentNode!==$('dwSide'))$('dwSide').appendChild(tl)}else if(tl.parentNode!==el)el.appendChild(tl);
 let bw;if(land)bw=Math.min((VH-70-sat)*4/3,VW-262);else bw=Math.min(VW-16,(VH-330)*4/3);bw=Math.max(160,Math.floor(bw/GW)*GW);
 cv.style.width=bw+'px';cv.style.height=bw*3/4+'px';cv.width=GW*12;cv.height=GH*12;$('dwBoardWrap').style.width=bw+'px'}

// ---------------- 결과 ----------------
function results(){if(resShown)return;resShown=true;const g=S,r=[...g.order].sort((a,b)=>(g.sc[b]||0)-(g.sc[a]||0));if(!g.solo&&G.rec)G.rec('draw',g.sc[MP.me]||0);if(!g.solo&&G.earn)G.earn('draw',r.indexOf(MP.me)+1,r.length);
 const rows=r.map((id,k)=>`<div class="q"><b>${k+1}등</b> ${esc(nameOf(id))}${id===MP.me?' (나)':''}<span style="float:right">${g.sc[id]||0}점</span></div>`).join('');
 openPanel('dwres','그림 맞히기 결과',`<p class="txt" style="font-size:22px;text-align:center;color:#ffe08a;margin:4px 0">${g.solo?'그림 연습 끝!':r[0]===MP.me?'우승! 그림 천재':`${r.indexOf(MP.me)+1}등`}</p>${g.solo?'<p class="txt">친구와 같이 하면 서로 맞히는 게임이 돼요.</p>':`<div class="rcres">${rows}</div>`}
 <div class="btns">${MP.on?'':'<button class="pb main" id="dwAgain">다시 하기</button>'}<button class="pb${MP.on?' main':''}" id="dwBack">광장으로</button></div>`,
 p=>{const a=p.querySelector('#dwAgain');if(a)a.onclick=()=>{closePanel();stop(true);start(null)};p.querySelector('#dwBack').onclick=()=>{closePanel();stop()}})}

// ---------------- 온라인 ----------------
function snap(){const g=S;return{h:1,q:++g.seq,ph:g.ph,ri:g.ri,rd:g.rounds,dr:g.drawer,ch:g.choices,w:g.word?btoa(unescape(encodeURIComponent(g.word))):'',t:Math.round(g.t*10)/10,gu:g.guessed,sc:g.sc,ct:g.chat,hi:g.hint,or:g.order,nm:g.names}}
function applySnap(a){const g=S;if(!(a.q>(g.lastQ||0)))return;g.lastQ=a.q;const wasDraw=g.ph==='draw'&&g.drawer===MP.me;
 Object.assign(g,{ph:a.ph,ri:a.ri|0,rounds:a.rd|0,drawer:a.dr,choices:Array.isArray(a.ch)?a.ch.map(clean):[],t:+a.t||0,guessed:a.gu||{},sc:a.sc||{},chat:Array.isArray(a.ct)?a.ct:[],hint:Array.isArray(a.hi)?a.hi:[]});
 if(Array.isArray(a.or))g.order=a.or;if(a.nm&&typeof a.nm==='object')g.names=a.nm;try{g.word=a.w?decodeURIComponent(escape(atob(a.w))):''}catch(e){g.word=''}
 if(g.ph==='draw'&&g.drawer===MP.me&&!wasDraw&&g.myRi!==g.ri){g.myRi=g.ri;grid.fill(0);dirty=true}}
function mpSetup(mp){Object.assign(MP,{on:false,host:true,room:null,me:'me',hostPeer:'',unsub:null,sendT:0,cvT:0,gseq:{},pick:null,guess:null,gs:0,peerCv:{}});if(!mp)return;
 Object.assign(MP,{on:true,host:mp.host,room:mp.room,me:mp.me,hostPeer:mp.hostPeer});
 MP.unsub=MP.room.onPeers(ch=>{for(const p of ch.left){if(!MP.host&&p.peer===MP.hostPeer&&S.ph!=='over')showDialog('그림 맞히기가 끝났어요','방장이 나갔어요.',[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}]);
   if(MP.host){const i=S.order.indexOf(p.peer);if(i>=0){say(`${nameOf(p.peer)}님이 나갔어요`,'sys');S.order.splice(i,1);S.rounds=Math.max(S.ri+1,S.rounds-1);if(S.drawer===p.peer&&(S.ph==='draw'||S.ph==='choose'))endDraw()}}}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;const a=(p.presence||{}).dw;if(!a)continue;
   if(Array.isArray(a.c)&&typeof a.c[1]==='string')MP.peerCv[p.peer]=dec(a.c[1]);
   if(MP.host){if(Array.isArray(a.pk)&&a.pk[0]===S.ri&&S.drawer===p.peer)pickWord(a.pk[1]);if(Array.isArray(a.dn)&&a.dn[0]===S.ri&&S.drawer===p.peer&&S.ph==='draw')endDraw();
    if(Array.isArray(a.g)&&a.g[0]!==MP.gseq[p.peer]){const first=MP.gseq[p.peer]===undefined&&false;MP.gseq[p.peer]=a.g[0];if(!first)guess(p.peer,a.g[1])}}
   else if(p.peer===MP.hostPeer&&a.h)applySnap(a)}},()=>{})}
function mpTick(dt){if(!MP.on)return;MP.sendT-=dt;MP.cvT-=dt;if(MP.sendT>0&&!(dirty&&MP.cvT<=0))return;MP.sendT=MP.host?.2:.25;
 const dw=MP.host?snap():{};if(isDrawer()&&(S.ph==='draw'||S.ph==='reveal')){dw.c=[S.ri,enc(grid)];MP.cvT=.15;dirty=false}
 if(!MP.host){if(MP.pick)dw.pk=MP.pick;if(MP.guess)dw.g=MP.guess;if(MP.done)dw.dn=MP.done}
 MP.room.presence({n:G.settings.nick||'모찌',dw}).catch(()=>{})}

// ---------------- 대기실 ----------------
const LB={mode:null,timer:0,code:''};
const lobbyOn=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
const lobbyMe=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
const lobbyPeers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
const lobbySet=v=>{if(NET.room)NET.room.presence({dq:v}).catch(()=>{})};
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
function openLobby(){lobbyStop();const on=lobbyOn();
 openPanel('dwparty','모찌 그림 맞히기',`<p class="txt">한 명이 단어를 골라 <b>픽셀 그림</b>을 그리면, 나머지가 채팅으로 맞혀요! 빨리 맞힐수록 점수가 커요. 그린 사람도 맞힌 사람 수만큼 점수를 받아요.<br>그리는 시간 ${TDRAW}초 · 절반이 지나면 글자 하나를 힌트로 보여 줘요.</p>
 <div class="c3pp"><button class="pb main" data-n="1">혼자 (그림 연습)</button>${[2,3,4,5,6,8].map(n=>`<button class="pb" data-n="${n}" ${on?'':'disabled'}>${n}명 방</button>`).join('')}</div>
 ${on?'<div id="dwrooms"></div>':'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요.</p>'}`,
 p=>{p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();setTimeout(()=>start(null),50)}else hostWait(n)})});
 if(on){renderRooms();LB.timer=setInterval(()=>{if(panelKind!=='dwparty'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},500)}}
function renderRooms(){const el=$('dwrooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.dq&&p.presence.dq.h&&!p.presence.dq.go);
 const cnt=r=>1+ps.filter(q=>q.presence&&q.presence.dq&&q.presence.dq.j===r.peer).length;const sig=rooms.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rooms.map(r=>`<div class="q"><b>${esc(clean(r.presence.n)||'모찌')}님의 방</b> · ${cnt(r)}/${+r.presence.dq.n||2}명<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title,host){openPanel('dwwait',title,`<p class="txt" id="dwwt" style="white-space:pre-line"></p><div class="btns">${host?'<button class="pb main" id="dwgo">지금 모인 사람끼리 시작</button>':''}<button class="pb" id="dwwc">취소</button></div>`,p=>{p.querySelector('#dwwc').onclick=()=>{lobbyStop();closePanel()};const go=p.querySelector('#dwgo');if(go)go.onclick=()=>{LB.force=true}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.force=false;LB.code=Math.random().toString(36).slice(2,8);lobbySet({h:1,n,c:LB.code});waitPanel(`${n}명 그림 맞히기 · 친구 기다리는 중`,true);
 LB.timer=setInterval(()=>{if(panelKind!=='dwwait'){lobbyStop();return}const me=lobbyMe(),js=lobbyPeers().filter(p=>p.presence&&p.presence.dq&&p.presence.dq.j===me).sort((a,b)=>(a.presence.dq.t||0)-(b.presence.dq.t||0));
  $('dwwt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명\n친구가 하얀 포탈에서 입장 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>clean(p.presence.n)||'모찌')].slice(0,n).join(' · ')}`;
  if(1+js.length>=n||(LB.force&&js.length>=1)){clearInterval(LB.timer);LB.timer=0;const sel=js.slice(0,n-1),m=sel.map(p=>p.peer),name='draw-'+LB.code,nm={};nm[me]=G.settings.nick||'모찌';for(const p of sel)nm[p.peer]=clean(p.presence.n)||'모찌';
   lobbySet({h:1,n,c:LB.code,go:name,m});LB.mode='going';$('dwwt').textContent='시작해요…';
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();start({host:true,room,hostPeer:me,me,order:[me,...m],nm})}).catch(()=>{toast('방을 열지 못했어요');lobbyStop();closePanel()})}
  else if(LB.force){LB.force=false;toast('친구가 한 명 이상 있어야 해요')}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='dwwait'){lobbyStop();return}const me=lobbyMe(),h=lobbyPeers().find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.dq;
  if(!c||!c.h){$('dwwt').textContent='방이 없어졌어요.';lobbyStop();return}$('dwwt').textContent=`${clean(h.presence.n)||'모찌'}님의 방\n방장이 시작하면 들어가요.`;
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('dwwt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   LB.mode='going';NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();start({host:false,room,hostPeer,me,order:[hostPeer,...c.m],nm:{}})}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}

// ---------------- 시작 · 끝 ----------------
function tick(){if(!running)return;const now=performance.now(),dt=Math.min(.25,(now-last)/1000);last=now;try{const n=window.__dwSpeed||1;
 for(let i=0;i<n;i++){if(!MP.on||MP.host)hostStep(dt);else S.t=Math.max(0,S.t-dt)}mpTick(dt);renderBoard();ui();if(S.ph==='over'&&!resShown)setTimeout(results,500)}catch(e){console.error(e)}timer=requestAnimationFrame(tick)}
function start(mp){cv=$('dwCv');cx=cv.getContext('2d');resShown=false;lastSig='';mpSetup(mp);const me=mp?mp.me:'me';
 S=newGame(mp?mp.order:[me],mp?mp.nm:{});grid.fill(0);tool='pen';color=1;size=1;
 $('app').classList.add('indraw');$('draw').style.display='flex';layout();syncTools();G.scene='draw';running=true;last=performance.now();timer=requestAnimationFrame(tick);
 if(!mp)setTimeout(()=>toast('혼자서는 그림 연습이에요 · 친구와 하면 맞히기 게임!'),300)}
function stop(restart){if(MP.on){try{MP.unsub&&MP.unsub()}catch(e){}MP.room&&MP.room.leave().catch(()=>{});MP.on=false}running=false;cancelAnimationFrame(timer);if(restart)return;
 $('draw').style.display='none';$('app').classList.remove('indraw');G.scene='plaza';const p=PLAZA.portals.find(q=>q.game==='draw')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
function syncTools(){document.querySelectorAll('#dwTools [data-c]').forEach(b=>b.classList.toggle('on',tool!=='erase'&&+b.dataset.c===color));document.querySelectorAll('#dwTools [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===tool||(b.dataset.t==='size'&&size>1)))}
// 팔레트
$('dwTools').innerHTML=PAL.slice(1).map((c,i)=>`<button class="dwc" data-c="${i+1}" style="background:${c}"></button>`).join('')+'<button class="dwb" data-t="pen">✏️</button><button class="dwb" data-t="fill">🪣</button><button class="dwb" data-t="erase">지우개</button><button class="dwb" data-t="size">굵게</button><button class="dwb" data-t="clear">전체 지우기</button><button class="dwb dwdone" data-t="done">✔ 완료</button>';
$('dwTools').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c){color=+b.dataset.c;if(tool==='erase')tool='pen'}else{const t=b.dataset.t;if(t==='size')size=size>1?1:3;else if(t==='clear'){if(canDraw()){grid.fill(0);dirty=true}}else if(t==='done'){finish();return}else tool=t}syncTools()});
function finish(){if(!canDraw())return;showDialog('그림 완료','다 그렸나요? 바로 정답을 공개하고 다음 차례로 넘어가요.',[{label:'더 그릴래요'},{label:'완료!',main:true,fn:()=>{if(!canDraw())return;if(!MP.on||MP.host)endDraw();else{MP.done=[S.ri];MP.sendT=0;MP.cvT=0;dirty=true}}}])}
cv=$('dwCv');cv.addEventListener('pointerdown',e=>{if(!canDraw())return;e.preventDefault();cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);const c=cellAt(e);if(tool==='fill'){fill(c[0],c[1]);return}drawing=true;prev=c;paint(c[0],c[1])});
cv.addEventListener('pointermove',e=>{if(!drawing||!canDraw())return;const c=cellAt(e);line(prev,c);prev=c});
for(const ev of ['pointerup','pointercancel'])cv.addEventListener(ev,()=>{drawing=false;prev=null});
$('dwForm').addEventListener('submit',e=>{e.preventDefault();const inp=$('dwIn'),v=inp.value.trim();if(!v)return;inp.value='';if(!MP.on||MP.host)guess(MP.me,v);else{MP.gs++;MP.guess=[MP.gs,v.slice(0,20)];MP.sendT=0}});
$('dwExit').onclick=()=>showDialog('그림 맞히기 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
addEventListener('resize',()=>{if(running)setTimeout(layout,60)});
return{start,stop,openLobby,get state(){return S},get running(){return running},get MP(){return MP},enc,dec,paintAt(x,y){paint(x,y)},get grid(){return grid},WORDS}})();
G.Draw=Draw;
G.on('enterGame',id=>{if(id==='draw')Draw.openLobby()});
