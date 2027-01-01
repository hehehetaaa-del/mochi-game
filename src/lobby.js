
// =====================================================================
//  공용 대기실: 혼자(컴퓨터와) · 2~6명 방 만들기 · 방 참가
//  o = {key, title, desc(html), extra()->html, bind(panel), solo:'혼자 (컴퓨터 3명)', max:6, start(mp|null)}
// =====================================================================
function makeLobby(o){
 const LB={mode:null,timer:0,code:''},K=o.key,max=o.max||6,cl=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
 const on=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
 const meP=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
 const peers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
 const set=v=>{if(NET.room)NET.room.presence({[K]:v}).catch(()=>{})};
 function stop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)set(null);LB.mode=null}
 function open(){stop();const ok=on();
  openPanel(K+'party',o.title,`${o.desc}${o.extra?o.extra():''}
  <div class="c3pp"><button class="pb main" data-n="1">${o.solo||'혼자 (컴퓨터 3명)'}</button>${Array.from({length:max-(o.min||2)+1},(_,i)=>i+(o.min||2)).map(n=>`<button class="pb" data-n="${n}" ${ok?'':'disabled'}>${n}명 방</button>`).join('')}</div>
  ${ok?`<div id="${K}rooms"></div>`:'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요.</p>'}`,
  p=>{if(o.bind)o.bind(p);p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();setTimeout(()=>o.start(null),50)}else host(n)})});
  if(ok){rooms();LB.timer=setInterval(()=>{if(panelKind!==K+'party'){clearInterval(LB.timer);LB.timer=0;return}rooms()},500)}}
 function rooms(){const el=$(K+'rooms');if(!el)return;const ps=peers(),rs=ps.filter(p=>p.presence&&p.presence[K]&&p.presence[K].h&&!p.presence[K].go);
  const cnt=r=>1+ps.filter(q=>q.presence&&q.presence[K]&&q.presence[K].j===r.peer).length;const sig=rs.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
  el.innerHTML=rs.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rs.map(r=>`<div class="q"><b>${esc(cl(r.presence.n)||'모찌')}님의 방</b> · ${cnt(r)}/${Math.min(max,+r.presence[K].n||2)}명<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요.</p>';
  el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>join(b.dataset.j))}
 function wait(title){openPanel(K+'wait',title,`<p class="txt" id="${K}wt" style="white-space:pre-line"></p><div class="btns"><button class="pb" id="${K}wc">취소</button></div>`,p=>{p.querySelector('#'+K+'wc').onclick=()=>{stop();closePanel()}})}
 function host(n){stop();LB.mode='host';LB.code=Math.random().toString(36).slice(2,8);set({h:1,n,c:LB.code});wait(`${n}명 ${o.title} · 친구 기다리는 중`);
  LB.timer=setInterval(()=>{if(panelKind!==K+'wait'){stop();return}const me=meP(),js=peers().filter(p=>p.presence&&p.presence[K]&&p.presence[K].j===me).sort((a,b)=>(a.presence[K].t||0)-(b.presence[K].t||0));
   $(K+'wt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명\n친구가 같은 포탈에서 입장 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>cl(p.presence.n)||'모찌')].slice(0,n).join(' · ')}`;
   if(1+js.length>=n){clearInterval(LB.timer);LB.timer=0;const m=js.slice(0,n-1).map(p=>p.peer),name=K+'-'+LB.code,sd=(Math.random()*1e9)|0;set({h:1,n,c:LB.code,go:name,m,sd});LB.mode='going';$(K+'wt').textContent='모두 모였어요! 시작해요…';
    NET.room.join(name).then(room=>{setTimeout(()=>set(null),8000);LB.mode=null;closePanel();o.start({host:true,room,hostPeer:me,me,mem:[me,...m],sd,name})}).catch(()=>{toast('방을 열지 못했어요');stop();closePanel()})}},400)}
 function join(hp){stop();LB.mode='join';set({j:hp,t:Date.now()});wait('방장 기다리는 중');
  LB.timer=setInterval(()=>{if(panelKind!==K+'wait'){stop();return}const me=meP(),h=peers().find(p=>p.peer===hp),c=h&&h.presence&&h.presence[K];
   if(!c||!c.h){$(K+'wt').textContent='방이 없어졌어요.';stop();return}$(K+'wt').textContent=`${cl(h.presence.n)||'모찌'}님의 방\n모두 모이면 자동으로 시작해요.`;
   if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$(K+'wt').textContent='방이 가득 차서 들어가지 못했어요.';stop();return}
    LB.mode='going';NET.room.join(String(c.go)).then(room=>{stop();closePanel();o.start({host:false,room,hostPeer:hp,me,mem:[hp,...c.m],sd:c.sd|0,name:String(c.go)})}).catch(()=>{toast('방에 들어가지 못했어요');stop();closePanel()})}},400)}
 return{open,stop}}
// 동굴 게임에서 나가면 동굴 포탈 옆으로
function backToCave(i){G.scene='plaza';if(G.mapId!=='plaza')goMap('plaza');const p=PLAZA.portals.find(q=>q.game==='duel')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
// 온라인 게임 공용: 방 참가자 목록/나간 사람 · 상태 보내기
function mpRoom(mp,onPeer,onLeft){const R={on:!!mp,host:!!(mp&&mp.host),room:mp&&mp.room,me:mp?mp.me:'me',hostPeer:mp?mp.hostPeer:'',mem:mp?mp.mem:['me'],unsub:null};
 if(mp)R.unsub=mp.room.onPeers(ch=>{G.peerLooks(ch);for(const p of ch.left)onLeft&&onLeft(p.peer);for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;onPeer(p)}},()=>{});
 R.send=o=>{if(R.on)R.room.presence({n:G.settings.nick||'모찌',...G.myLook(),ac:P.acc||'',...o}).catch(()=>{})};
 R.leave=()=>{if(!R.on)return;try{R.unsub&&R.unsub()}catch(e){}R.room.leave().catch(()=>{});R.on=false};return R}
const cleanNick=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
// 게임 안 다른 사람의 스킨 · 사진 (3D 게임 빼고 보여요)
const PL={};G.myLook=()=>{const m=G.soc&&G.soc.me;return{ev:P.ev|0,sk:P.skin||'',ph:P.skin==='sk_photo'?(P.look&&P.look.ph||''):'',lv:m&&m.lv||0,rk:m&&m.rank&&m.rank.games>0?m.rank.t:-1,tt:m&&m.tt||''}};
G.peerLooks=ch=>{try{for(const p of [...(ch.joined||[]),...(ch.updated||[])]){const d=p.presence||p.data||{};if(typeof d.sk==='string')PL[p.peer]={sk:/^sk_[a-z]+$/.test(d.sk)?d.sk:null,ph:typeof d.ph==='string'&&/^[0-9a-f]{10}$/.test(d.ph)?d.ph:'',lv:Math.max(0,Math.min(99,d.lv|0)),rk:Number.isInteger(d.rk)&&d.rk>=0&&d.rk<8?d.rk:-1,tt:typeof d.tt==='string'?d.tt.slice(0,16):'',ev:Math.max(0,Math.min(3,d.ev|0))}}}catch(e){}};
G.plEv=id=>(PL[id]&&PL[id].ev)||0;
G.plInfo=id=>PL[id]||null;G.plSk=id=>(PL[id]&&PL[id].sk)||null;G.plPh=id=>(PL[id]&&PL[id].ph)||'';
const okSkin=v=>typeof v==='string'&&/^sk_[a-z]+$/.test(v)?v:null,okAcc=v=>typeof v==='string'&&/^ac_[a-z]+$/.test(v)?v:null;
function seedRng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// 공용 캔버스 크기
function fitCanvas(cv){const VW=G.rot?innerHeight:innerWidth,VH=G.rot?innerWidth:innerHeight,d=G.dpr(2);cv.width=Math.round(VW*d);cv.height=Math.round(VH*d);cv.style.width=VW+'px';cv.style.height=VH+'px';return{VW,VH,d}}
function ptIn(cv,e){const r=cv.getBoundingClientRect();if(G.rot)return{x:e.clientY-r.top,y:r.right-e.clientX};return{x:e.clientX-r.left,y:e.clientY-r.top}}
function gtxt(c,s,x,y,sz,col,al,w){c.font=`${w||700} ${sz}px Galmuri11,system-ui,sans-serif`;c.textAlign=al||'center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=Math.max(2,sz/6);c.strokeStyle='rgba(10,8,30,.85)';c.strokeText(s,x,y);c.fillStyle=col||'#fff';c.fillText(s,x,y)}
function rrect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
const BOTNAMES=['말랑이','쫀득이','몽글이','찹쌀이','콩떡이'];
function resultsPanel(kind,title,rows,meIdx,onAgain,onBack,earnId){const n=rows.length;if(meIdx>=0&&G.earn&&earnId)G.earn(earnId,meIdx+1,n);
 openPanel(kind,title,`<p class="txt" style="font-size:24px;text-align:center;color:#ffe08a;margin:4px 0">${meIdx<0?'관전 결과':meIdx===0?'우승!':`${meIdx+1}등`}</p><div class="rcres">${rows.map((r,i)=>`<div class="q"><b>${i+1}등</b> ${esc(r.name)}${r.me?' (나)':''}<span style="float:right">${esc(r.v)}</span></div>`).join('')}</div>
 <div class="btns">${onAgain?'<button class="pb main" id="rsAgain">다시 하기</button>':''}<button class="pb${onAgain?'':' main'}" id="rsBack">광장으로</button></div>`,p=>{const a=p.querySelector('#rsAgain');if(a)a.onclick=()=>{closePanel();onAgain()};p.querySelector('#rsBack').onclick=()=>{closePanel();onBack()}})}
