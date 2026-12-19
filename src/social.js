
// =====================================================================
//  모찌 수첩: 레벨 · 일일 퀘스트 · 업적과 칭호 · 선물 · 우편함
//  관리자 명령(/공지 · /코인 비 · /코인 지급 …) · 광장 이벤트 · 이모티콘과 춤
// =====================================================================
const SOC=Object.assign(G.soc,{me:null,loadT:0,loading:false,notice:null,ev:null,taken:new Set(),dbl:0,coins:null,gold:null,picking:new Set(),got:0,emSeq:0,em:null,dance:null,lastNotice:0});
const sAcc=()=>({id:G.account.id,key:G.account.key});
const isAdminMe=()=>!!(SOC.me&&SOC.me.admin);

// ---------------- 내 정보 불러오기 ----------------
async function socLoad(){if(!canRec()||SOC.loading)return;SOC.loading=true;try{const r=await api('/api/me',sAcc());SOC.me=r;if(r.wallet)walSet(r.wallet);socInbox(r.inbox||[]);netSend(true);if(panelKind==='book')renderBook()}catch(e){}SOC.loading=false;SOC.loadT=60}
function socInbox(list){if(!list.length)return;const allMsg=list.every(m=>m.k==='msg');const lines=list.map(m=>m.k==='msg'?`[알림] ${m.m}`:`${m.f}님 → ${m.k==='coins'?m.v+'코인':m.k==='xp'?'경험치 '+m.v:itemName(m.v)}${m.m?` ("${m.m}")`:''}`);
 const show=()=>showDialog(allMsg?'알림':'선물이 왔어요!',lines.join('\n'),[{label:allMsg?'확인':'고마워요!',main:true}]);if(G.scene==='plaza'&&!G.paused)show();else{toast(allMsg?'알림이 왔어요! 광장에서 확인해요':'선물이 도착했어요! 광장에서 확인해요');SOC.pendInbox=show}}
function itemName(id){const all=[...(G.KARTS||[]),...(G.PETS||[]),...SKINS,...TRAILS,...ACCS,...EMOS,...DANCES,...(G.KDECO||[])];const it=all.find(x=>x.id===id);return it?it.n:id}
setInterval(()=>{if(!G.started)return;if(canRec()){SOC.loadT-=1;if(!SOC.me||SOC.loadT<=0)socLoad()}if(SOC.pendInbox&&G.scene==='plaza'&&!G.paused){const f=SOC.pendInbox;SOC.pendInbox=null;f()}},1000);
// 게임에서 코인을 받으면 경험치·레벨·업적 알림
G.on('earned',r=>{const ev=r.ev||[];let d=0;const say=s=>{setTimeout(()=>toast(s),d);d+=2300};
 if(ev.some(e=>e.k==='lv'))G.vib([60,40,60]);if(r.xp)say(`경험치 +${r.xp}${r.dbl?' · 코인 두 배 이벤트!':''}`);for(const e of ev){if(e.k==='lv')say(`레벨 업! Lv.${e.lv} (+${e.c}코인)`);else if(e.k==='lvb')say(`레벨 ${e.lv} 달성 보상! +${e.c}코인`);else if(e.k==='ach')say(`업적 달성: ${e.t} (+${e.c}코인)`);else if(e.k==='quest')say(`퀘스트 완료 보상 +${e.c}코인`);else if(e.k==='qall')say(`오늘의 퀘스트 모두 완료! +${e.c}코인`);else if(e.k==='sd')say(`별가루 +${e.v}!`);else if(e.k==='chal'){G.vib([80,40,80,40,120]);say(`도전 성공! ${(SKIN[e.id]||{}).n||e.id}을(를) 얻었어요!`)}}
 SOC.loadT=Math.min(SOC.loadT,2)});

// ---------------- 모찌 수첩 ----------------
let bookTab='me',giftTo='',giftKind='coins',giftAmt=100,giftItem='',giftXp=500;
function openBook(tab){if(tab)bookTab=tab;if(NET.mode!=='ws'){G.needRender('모찌 수첩');return}if(!canRec()){showDialog('모찌 수첩','레벨·퀘스트·업적·선물은 로그인하면 쓸 수 있어요.',[{label:'확인',main:true}]);return}
 openPanel('book','모찌 수첩','<div class="rktabs" id="bkTabs"></div><div id="bkBody"><p class="txt">불러오는 중…</p></div>',()=>{renderBook()});if(!SOC.me)socLoad()}
function bar(p,col){return`<div class="bkbar"><i style="width:${Math.round(Math.max(0,Math.min(1,p))*100)}%;background:${col||'#ffd23f'}"></i></div>`}
function renderBook(){const tb=$('bkTabs'),el=$('bkBody');if(!tb||!el)return;const M=SOC.me;
 const tabs=[['me','내 정보'],['quest','오늘의 퀘스트'],['ach','업적·칭호'],['gift','선물 보내기']];
 tb.innerHTML=tabs.map(([k,n])=>`<button class="pb${k===bookTab?' main':''}" data-bt="${k}">${n}</button>`).join('');tb.querySelectorAll('[data-bt]').forEach(b=>b.onclick=()=>{bookTab=b.dataset.bt;renderBook()});
 if(!M){el.innerHTML='<p class="txt">불러오는 중…</p>';return}
 if(bookTab==='me'){const st=M.st||{};el.innerHTML=`<div class="bkme"><canvas id="bkMo" width="120" height="120"></canvas><div><p class="txt" style="font-size:20px;margin:0"><b>Lv.${M.lv}</b> ${esc(G.settings.nick||'모찌')}</p>${M.rank?`<p class="txt" style="margin:2px 0">경쟁전 <span class="cpb r${M.rank.t}" style="background:${G.RANK_C[M.rank.t][0]};color:${G.RANK_C[M.rank.t][1]}">${G.RANK_N[M.rank.t]}</span> <small>${M.rank.t>=7?'프로 점수 '+M.rank.p:M.rank.p+' / '+M.rank.need}</small></p>`:''}${M.tt?`<p class="txt" style="margin:4px 0">${G.ttlHtml(M.tt)}</p>`:''}
  <p class="txt" style="margin:6px 0 2px">경험치 ${M.cur} / ${M.need}</p>${bar(M.cur/M.need)}<p class="txt" style="font-size:12px;opacity:.8">레벨이 오를 때마다 (레벨 × 20) 코인을 받아요.</p></div></div>
  <div class="sec">기록</div><div class="bkst"><div><b>${st.play||0}</b><small>게임 판수</small></div><div><b>${st.win||0}</b><small>1등</small></div><div><b>${st.earned||0}</b><small>번 코인</small></div><div><b>${st.gift||0}</b><small>보낸 선물</small></div><div><b>${st.quest||0}</b><small>끝낸 퀘스트</small></div><div><b>${(M.ach||[]).filter(a=>a.done).length}/${(M.ach||[]).length}</b><small>업적</small></div></div>
  ${M.admin?'<div class="sec">관리자</div><p class="txt">채팅에 <b>/명령어</b>를 치면 관리자 명령어를 볼 수 있어요.</p>':''}`;
  const c=$('bkMo');if(c){const keep=ctx;ctx=c.getContext('2d');try{ctx.scale(2,2);drawMochi(30,52,{body:P.body,look:P.look,skin:P.skin,acc:P.acc,dx:0,dy:.4,t:P.t,scale:1.3})}finally{ctx=keep}}return}
 if(bookTab==='quest'){const q=M.quests||[],allDone=q.every(x=>x.done);el.innerHTML=`<p class="txt" style="font-size:12px;opacity:.85">매일 밤 12시(한국 시간)에 새 퀘스트 3개가 나와요. 끝내면 코인과 경험치 30을 받아요.</p>`+
  q.map((x,i)=>`<div class="bkq${x.done?' done':''}"><div><b>${esc(x.t)}</b>${bar(x.p/x.n,x.p>=x.n?'#4dff88':'#ffd23f')}<small>${Math.min(x.p,x.n)} / ${x.n} · 보상 ${x.c}코인</small></div>${x.done?'<span class="ok">받음 ✓</span>':`<button class="pb${x.p>=x.n?' main':''}" data-qk="${i}" ${x.p>=x.n?'':'disabled'}>받기</button>`}</div>`).join('')+
  (G.Comp&&G.Comp.throneBox?G.Comp.throneBox():'')+`<div class="bkq${M.qall?' done':''}"><div><b>보너스 · 3개 모두 끝내기</b><small>보상 100코인 + 경험치 50</small></div>${M.qall?'<span class="ok">받음 ✓</span>':`<button class="pb${allDone?' main':''}" data-qall="1" ${allDone?'':'disabled'}>받기</button>`}</div>`;
  el.querySelectorAll('[data-qk],[data-qall]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{const r=await api('/api/quest/claim',{...sAcc(),k:+b.dataset.qk||0,all:!!b.dataset.qall});SOC.me=r.me;walSet(r.me.wallet);G.emit('earned',{ev:r.ev});renderBook()}catch(e){toast('아직 받을 수 없어요');renderBook()}});return}
 if(bookTab==='ach'){const ts=M.titles||[];el.innerHTML=`<div class="sec">칭호 고르기 <small style="opacity:.75">(닉네임 아래에 보여요)</small></div><div class="ttgrid"><button class="pb ttb${!M.title?' on':''}" data-tt="">없음</button>${ts.map(t=>`<button class="pb ttb${M.title===t.id?' on':''}" data-tt="${t.id}">${G.ttlHtml(t.t)}</button>`).join('')}</div>
  <div class="sec">업적 (${(M.ach||[]).filter(a=>a.done).length}/${(M.ach||[]).length})</div>`+(M.ach||[]).map(a=>`<div class="bkq${a.done?' done':''}"><div><b>${a.done?'🏅 ':'🔒 '}${esc(a.t)}</b><small>${esc(a.d)} · 보상 ${a.c}코인${a.done?' · 칭호를 쓸 수 있어요':''}</small></div></div>`).join('');
  el.querySelectorAll('[data-tt]').forEach(b=>b.onclick=async()=>{try{const r=await api('/api/title',{...sAcc(),t:b.dataset.tt});SOC.me=r.me;netSend(true);toast(r.me.tt?`칭호: ${r.me.tt}`:'칭호를 뺐어요');renderBook()}catch(e){toast('바꾸지 못했어요')}});return}
 if(bookTab==='gift'){const online=[...NET.remotes.values()].map(r=>r.nick);const items=[...ACCS,...EMOS,...DANCES,...(G.KDECO||[])];
  el.innerHTML=`<p class="txt" style="font-size:12px;opacity:.85">닉네임을 쓰고 코인이나 물건을 보내요. 받는 친구는 다음 접속 때 알림을 받아요. 코인은 하루 3000개까지 보낼 수 있어요.</p>
  <div class="sec">누구에게?</div><div class="seg"><input id="gfTo" class="tin" maxlength="10" placeholder="친구 닉네임" value="${esc(giftTo)}"></div>${online.length?`<div class="rktabs">${online.slice(0,12).map(n=>`<button class="pb" data-gto="${esc(n)}">${esc(n)}</button>`).join('')}</div>`:''}
  <div class="sec">무엇을?</div><div class="rktabs"><button class="pb${giftKind==='coins'?' main':''}" data-gk="coins">코인</button><button class="pb${giftKind==='item'?' main':''}" data-gk="item">물건 사서 보내기</button>${isAdminMe()?`<button class="pb${giftKind==='xp'?' main':''}" data-gk="xp">경험치 (관리자)</button>`:''}</div>
  ${giftKind==='xp'&&isAdminMe()?`<div class="rktabs">${[100,500,1000,5000].map(n=>`<button class="pb${giftXp===n?' main':''}" data-gx="${n}">경험치 ${n}</button>`).join('')}</div><div class="seg"><input id="gfXp" class="tin" inputmode="numeric" maxlength="6" placeholder="직접 쓰기 (1~100000)" value="${giftXp}"></div>`:giftKind==='coins'?`<div class="rktabs">${[50,100,300,500,1000].map(n=>`<button class="pb${giftAmt===n?' main':''}" data-ga="${n}">${n}코인</button>`).join('')}</div>`:`<select id="gfItem" class="tin" style="width:100%">${items.map(it=>`<option value="${it.id}"${giftItem===it.id?' selected':''}>${esc(it.n)} · ${it.p}코인</option>`).join('')}</select>`}
  <div class="sec">한마디 (선택)</div><div class="seg"><input id="gfMsg" class="tin" maxlength="40" placeholder="예: 생일 축하해!"></div>
  <div class="btns"><button class="pb main" id="gfGo">선물 보내기</button></div><p class="txt" style="font-size:12px">내 코인: ${G.coinTxt(G.wallet.coins)}</p>`;
  const keepTo=()=>{giftTo=$('gfTo').value.trim();const s=$('gfItem');if(s)giftItem=s.value;const x=$('gfXp');if(x&&+x.value>0)giftXp=Math.min(100000,Math.floor(+x.value))};
  el.querySelectorAll('[data-gto]').forEach(b=>b.onclick=()=>{giftTo=b.dataset.gto;renderBook()});el.querySelectorAll('[data-gk]').forEach(b=>b.onclick=()=>{keepTo();giftKind=b.dataset.gk;renderBook()});el.querySelectorAll('[data-gx]').forEach(b=>b.onclick=()=>{keepTo();giftXp=+b.dataset.gx;renderBook()});el.querySelectorAll('[data-ga]').forEach(b=>b.onclick=()=>{keepTo();giftAmt=+b.dataset.ga;renderBook()});
  $('gfGo').onclick=async()=>{keepTo();const to=giftTo;if(to.length<2){toast('친구 닉네임을 써 주세요');return}if(to===G.settings.nick){toast('나에게는 보낼 수 없어요');return}
   if(giftKind==='xp'&&isAdminMe()){keepTo();const n=giftXp,msg=($('gfMsg')||{}).value||'';showDialog('경험치 선물',`${to}님에게 경험치 ${n}을(를) 보낼까요?`,[{label:'취소',fn:()=>setTimeout(()=>openBook('gift'),30)},{label:'보내기',main:true,fn:async()=>{await adminRun({cmd:'givexp',nick:to,n,msg});setTimeout(()=>openBook('gift'),30)}}]);return}
   const what=giftKind==='coins'?`${giftAmt}코인`:itemName(giftItem||items[0].id);
   showDialog('선물 보내기',`${to}님에게 ${what}을(를) 보낼까요?`,[{label:'취소',fn:()=>setTimeout(()=>openBook('gift'),30)},{label:'보내기',main:true,fn:async()=>{try{const body={...sAcc(),to,msg:($('gfMsg')||{}).value||''};if(giftKind==='coins')body.coins=giftAmt;else body.item=giftItem||items[0].id;
     const r=await api('/api/gift',body);walSet(r.wallet);toast(`${to}님에게 ${what}을(를) 보냈어요!`);G.emit('earned',{ev:r.ev||[]})}catch(e){toast({nouser:'그 닉네임을 찾지 못했어요',coins:'코인이 모자라요',daily:'오늘은 코인을 더 보낼 수 없어요 (하루 3000개)',has:'친구가 이미 가지고 있어요',self:'나에게는 보낼 수 없어요',amount:'10~1000코인만 보낼 수 있어요'}[e.code]||'보내지 못했어요')}setTimeout(()=>openBook('gift'),30)}}])};return}}

// ---------------- 관리자 명령어 (채팅에 / 로 시작) ----------------
const CMDS=[['/명령어','관리자 명령어 목록 보기'],['/경쟁전 포인트 닉네임 100','그 사람에게 경쟁전 포인트 주기 (빼려면 -100) · 랭크도 저절로 올라가요'],['/플레이어 정보','가입한 사람들의 정보 보기 (/플레이어 정보 이름 으로 찾기)'],['/가로 숫자','점프 타워 가로 길이 (기본 360, 200~1200 · /가로 기본 으로 되돌리기)'],['/세로 숫자','점프 타워 층 수 (기본 64층, 10~500 · /세로 기본)'],['/로켓 · /구름 발판 …','점프 타워 상자에서 그 아이템만 나오게 (/아이템 으로 목록, /아이템 끝 으로 랜덤)'],['/타워 초기화','점프 타워 명령어(가로·세로·아이템·무한)를 한 번에 모두 기본으로 되돌리기'],['/로켓 무한 · /무한','점프 타워 아이템 무한으로 쓰기 (이름 뒤 무한 → 그 아이템, /무한 → 처음 먹은 아이템, /무한 끝 → 끄기)'],['/게임 통계 [일수]','게임별로 들어온 횟수·사람 수 보기 (기본 7일, 적은 순)'],['/공지 내용','모든 사람 화면 위에 공지 띄우기'],['/공지 끝','공지 내리기'],['/코인 비 [초]','광장에 코인 비 내리기 (기본 40초, 10~180초)'],['/코인 지급 닉네임 1000','그 닉네임 주인에게 코인 주기'],
 ['/경험치 지급 닉네임 500','그 닉네임에게 경험치 보내기 (1~100000)'],['/황금 모찌','광장에 숨은 황금 모찌 찾기 (먼저 찾으면 500코인)'],['/코인 두배 [분]','게임 코인 두 배 이벤트 (기본 30분)'],['/이벤트','이벤트 목록 보기'],['/이벤트 끝','진행 중인 이벤트 끝내기']];
async function adminRun(body){try{const r=await api('/api/admin',{...sAcc(),...body});addChat('','[관리자] '+(r.msg||'완료'),'sys');toast(r.msg||'완료')}catch(e){const m=typeof e.code==='string'&&/[가-힣]/.test(e.code)?e.code:'명령을 실행하지 못했어요';addChat('','[관리자] '+m,'sys');toast(m)}}
async function gameStats(days){try{const r=await api('/api/admin',{...sAcc(),cmd:'stats',days});
  const lines=r.list.map((x,i)=>`${i+1}. ${x.name} — ${days}일: ${x.u}명 · ${x.n}번 입장 | 전체: 끝까지 한 판 ${x.fin}번 · ${x.ppl}명`);
  showDialog(`게임 통계 (최근 ${days}일 · 적은 순)`,`${r.since?`${r.since}부터 모은 기록이에요.`:'입장 기록은 이번 업데이트부터 모여요. 지금은 「전체」 숫자를 보세요.'}\n가입한 사람 ${r.users}명\n\n`+lines.join('\n'),[{label:'확인',main:true}]);addChat('','[관리자] 게임 통계를 열었어요','sys')}catch(e){toast('통계를 불러오지 못했어요')}}
// 관리자: 가입한 사람들 정보 (비밀번호는 안 보여요)
const GNM={tag:'술래잡기',jump:'점프 타워',kart:'카트',race:'레이스',balloon:'물풍선',push:'밀어내기',mugung:'무궁화',wall:'벽 통과',duel:'결투',rhythm:'리듬',bg:'서바이벌',oneblock:'원블록',tetris:'테트리스',word:'단어 릴레이',hide:'숨바꼭질',comp:'경쟁전'};
function playerInfo(q,edit){if(!(G.soc&&G.soc.me&&G.soc.me.admin)){toast('관리자만 쓸 수 있어요');return}const fd=t=>{if(!t)return'-';const d=new Date(t),p=n=>String(n).padStart(2,'0');return`${d.getFullYear()}.${p(d.getMonth()+1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`};
 const ago=t=>{if(!t)return'-';const s=(Date.now()-t)/1000;return s<60?'방금':s<3600?Math.floor(s/60)+'분 전':s<86400?Math.floor(s/3600)+'시간 전':Math.floor(s/86400)+'일 전'};
 const load=qq=>api('/api/admin',{id:G.account.id,key:G.account.key,cmd:'players',q:qq},15000);
 const render=(p,r)=>{const el=p.querySelector('#piL');if(edit)r={...r,list:r.list.filter(o=>!o.admin)};p.querySelector('#piN').textContent=edit?(r.list.length?`찾은 사람 ${r.list.length}명 · 바꿀 사람의 칸에 새 아이디나 비밀번호를 써요`:''):`가입한 사람 ${r.total}명${r.list.length<r.total?` · 찾은 사람 ${r.list.length}명`:''} · 최근 접속 순`;
  el.innerHTML=r.list.length?r.list.map((o,i)=>{const rk=o.rank?`<span class="cpb r${o.rank.t}" style="background:${G.RANK_C[o.rank.t][0]};color:${G.RANK_C[o.rank.t][1]}">${o.rank.n}</span>`:'';
   const top=Object.entries(o.g||{}).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([g,n])=>`${GNM[g]||g} ${n}`).join(' · ');
   return`<div class="q pirow" data-i="${i}"><b>${esc(o.nick)}</b> <small style="opacity:.75">(${esc(o.id)})</small> ${o.admin?'<small style="color:#ffd23f">관리자</small>':''} ${rk}<span style="float:right">Lv.${o.lv}</span><br>
    <small>코인 ${o.coins<0?'무한':o.coins.toLocaleString()} · 최근 접속 ${ago(o.seen)}</small>
    <div class="pidt" style="display:${edit?'block':'none'}">${edit?'':`<small>가입: ${fd(o.created)}<br>마지막 접속: ${fd(o.seen)}<br>경험치 ${o.xp.toLocaleString()} · 게임 ${o.play}판 · 1등 ${o.win} · 3등 안 ${o.top3} · 번 코인 ${o.earned.toLocaleString()}<br>
    ${o.rank?`경쟁전: ${o.rank.n} ${o.rank.p}점 · ${o.rank.games}판 ${o.rank.w}승<br>`:''}${top?`많이 한 게임: ${top}<br>`:''}칭호: ${o.title?esc(o.title):'-'} · 업적 ${o.ach}개 · 스킨 ${o.skins}개${o.photo?' · 사진 모찌':''}${o.pwTemp?'<br><b style="color:#ffb340">임시 비밀번호를 쓰는 중</b>':''}</small>`}${o.admin?'':`<div class="pied" data-u="${esc(o.id)}" style="margin-top:6px">
     <div class="seg"><input class="tin" data-f="pw" maxlength="40" placeholder="새 비밀번호 (4글자 이상)"><button class="pb main" data-a="pw">비밀번호 바꾸기</button></div>
     <div class="seg" style="margin-top:4px"><input class="tin" data-f="id" maxlength="16" placeholder="새 아이디"><button class="pb main" data-a="id">아이디 바꾸기</button></div>
     <div class="btns" style="margin-top:4px"><button class="pb" data-rp="${esc(o.id)}">임시 비밀번호 만들기 (6자리 숫자)</button></div></div>`}</div></div>`}).join(''):'<div class="q">찾는 사람이 없어요</div>';
  el.querySelectorAll('.pirow').forEach(d=>d.onclick=()=>{if(edit)return;const x=d.querySelector('.pidt');x.style.display=x.style.display==='none'?'block':'none'});
  el.querySelectorAll('.pied').forEach(box=>{box.onclick=ev=>ev.stopPropagation();const uid=box.dataset.u;
   box.querySelector('[data-a="pw"]').onclick=e=>{const v=box.querySelector('[data-f="pw"]').value;if(v.length<4){toast('비밀번호는 4글자 이상이에요');return}e.target.disabled=true;
    api('/api/admin',{id:G.account.id,key:G.account.key,cmd:'setpw',uid,pw:v},15000).then(r=>{showDialog('비밀번호를 바꿨어요',`${r.nick} 님에게 알려 주세요\n\n아이디:  ${r.id}\n비밀번호:  ${r.pw}`,[{label:'확인',main:true,fn:()=>playerInfo(r.nick,edit)}]);box.querySelector('[data-f="pw"]').value='';e.target.disabled=false}).catch(err=>{toast(err.message||'바꾸지 못했어요');e.target.disabled=false})};
   box.querySelector('[data-a="id"]').onclick=e=>{const v=box.querySelector('[data-f="id"]').value.normalize('NFC').trim().toLowerCase();if(!v){toast('새 아이디를 써 주세요');return}e.target.disabled=true;
    api('/api/admin',{id:G.account.id,key:G.account.key,cmd:'setid',uid,nid:v},15000).then(r=>{showDialog('아이디를 바꿨어요',`${r.nick} 님에게 알려 주세요\n\n예전 아이디:  ${r.old}\n새 아이디:  ${r.id}\n\n비밀번호는 그대로예요. 기록과 섬도 같이 옮겼어요.`,[{label:'확인',main:true,fn:()=>playerInfo(edit?r.nick:r.id,edit)}])}).catch(err=>{toast(err.message||'바꾸지 못했어요');e.target.disabled=false})}});
  el.querySelectorAll('[data-rp]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='정말 만들까요? (지금 비밀번호는 못 써요)';b.classList.add('main');setTimeout(()=>{if(b.isConnected&&b.dataset.ok==='1'){b.dataset.ok='';b.textContent='임시 비밀번호 만들기 (6자리 숫자)';b.classList.remove('main')}},4000);return}
   b.disabled=true;api('/api/admin',{id:G.account.id,key:G.account.key,cmd:'resetpw',uid:b.dataset.rp},15000).then(r=>{showDialog('임시 비밀번호',`${r.nick} 님에게 알려 주세요\n\n아이디:  ${r.id}\n임시 비밀번호:  ${r.pw}`,[{label:'확인',main:true,fn:()=>playerInfo(r.nick,edit)}]);b.textContent='임시 비밀번호를 만들었어요';b.dataset.ok=''}).catch(e=>{toast((e&&(e.msg||e.error))||'만들지 못했어요');b.disabled=false})})};
 openPanel('pinfo',edit?'플레이어 비번 · 아이디 바꾸기':'플레이어 정보',`<p class="txt cpsm">${edit?'관리자만 쓸 수 있어요. 바꿀 플레이어의 닉네임을 쳐요.':'관리자만 볼 수 있어요. 비밀번호는 보이지 않아요. 이름을 누르면 자세히 보여요.'}</p>
  <div class="seg"><input id="piQ" class="tin" maxlength="20" placeholder="${edit?'플레이어 닉네임':'닉네임이나 아이디로 찾기'}" value="${esc(q||'')}"><button class="pb main" id="piS">찾기</button></div><p class="txt cpsm" id="piN">불러오는 중…</p><div class="rcres" id="piL"></div>`,
  p=>{const go=()=>load(p.querySelector('#piQ').value.trim()).then(r=>{if(panelKind==='pinfo')render(p,r)}).catch(e=>{p.querySelector('#piN').textContent=(e&&e.msg)||'정보를 불러오지 못했어요'});
   p.querySelector('#piS').onclick=go;p.querySelector('#piQ').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};if(!edit||q)go();else{p.querySelector('#piN').textContent='';setTimeout(()=>p.querySelector('#piQ').focus(),50)}})}
G.playerInfo=playerInfo;
function openChpw(temp){if(!canRec()){toast('로그인해야 비밀번호를 바꿀 수 있어요');return}
 openPanel('chpw','비밀번호 바꾸기',`${temp?'<p class="txt" style="color:#ffe08a">관리자가 만든 <b>임시 비밀번호</b>로 들어왔어요. 내가 기억하기 쉬운 새 비밀번호로 바꿔 주세요!</p>':''}
  <p class="txt cpsm">아이디: <b>${esc(G.account.id)}</b></p><input id="cpw1" class="tin" type="password" maxlength="40" placeholder="새 비밀번호 (4글자 이상)" style="width:100%;margin:4px 0"><input id="cpw2" class="tin" type="password" maxlength="40" placeholder="한 번 더" style="width:100%;margin:4px 0">
  <div class="btns"><button class="pb main" id="cpwOk">바꾸기</button><button class="pb" id="cpwNo">${temp?'나중에':'취소'}</button></div>`,p=>{
  p.querySelector('#cpwNo').onclick=()=>closePanel();
  p.querySelector('#cpwOk').onclick=async e=>{const a=p.querySelector('#cpw1').value,b=p.querySelector('#cpw2').value;if(a.length<4){toast('비밀번호는 4글자 이상이에요');return}if(a!==b){toast('두 비밀번호가 달라요');return}
   e.target.disabled=true;try{const r=await api('/api/chpw',{id:G.account.id,key:G.account.key,pw:a},15000);G.account.key=r.hash;const o=accLoad()||{};accSave({...o,id:r.id,salt:r.salt,hash:r.hash});if(G.soc.me)G.soc.me.pwTemp=0;toast('비밀번호를 바꿨어요!');closePanel()}catch(err){toast('바꾸지 못했어요');e.target.disabled=false}}})}
G.openChpw=openChpw;
// 임시 비밀번호로 들어왔으면 바꾸라고 알려 줘요 (한 번)

// 점프 타워 명령어는 서버에 저장해서 모든 플레이어에게 적용돼요
function jPush(msg){addChat('',msg+' (모든 플레이어에게 적용)','sys');try{api('/api/admin',{id:G.account.id,key:G.account.key,cmd:'jcfg',cfg:G.Jump.cfg(),msg},15000).catch(()=>toast('서버에 저장하지 못했어요'))}catch(e){}}
function chatCommand(t){const s=t.replace(/\s+/g,' ').trim();if(NET.mode!=='ws'){G.needRender('관리자 명령어');return}
 if(!isAdminMe()){toast('/ 명령어는 관리자만 쓸 수 있어요');addChat('','/ 명령어는 관리자만 쓸 수 있어요','sys');return}
 {const pm=s.match(/^\/플레이어 ?정보(?: (.+))?$/);if(pm){playerInfo((pm[1]||'').trim());return}}
 {const cp=s.match(/^\/경쟁전 ?포인트 (.+) (-?\d+)$/);if(cp){adminRun({cmd:'cpoint',nick:cp[1].trim(),v:+cp[2]});return}if(/^\/경쟁전 ?포인트/.test(s)){toast('/경쟁전 포인트 닉네임 100 처럼 써요 (빼려면 -100)');return}}
 if(/^\/(명령어|도움말|help)$/i.test(s)){showDialog('관리자 명령어',CMDS.map(([c,d])=>`${c}\n   ${d}`).join('\n'),[{label:'확인',main:true}]);return}
 if(G.Jump&&G.Jump.setSize){const mm=s.match(/^\/(가로|세로)(?: (.+))?$/);if(mm){const J=G.Jump,isW=mm[1]==='가로',arg=(mm[2]||'').trim();
  if(!arg){toast(`/${mm[1]} 숫자 로 써요 (기본 ${isW?J.BASE_W:J.BASE_F}${isW?'':'층'} · 지금 ${isW?(J.custom.w||J.BASE_W):(J.custom.f||J.BASE_F)})`);return}
  let v=/^(기본|끝|원래대로)$/.test(arg)?null:parseInt(arg,10);if(v!==null&&!(v>0)){toast('숫자를 써 주세요');return}
  if(v!==null){const lo=isW?200:10,hi=isW?1200:500;if(v<lo||v>hi){toast(`${mm[1]}는 ${lo}~${hi} 사이로 정해요`);return}if(isW&&v===J.BASE_W||!isW&&v===J.BASE_F)v=null}
  if(isW)J.setSize(v,undefined);else J.setSize(undefined,v);
  const msg=v===null?`점프 타워 ${mm[1]}를 기본으로 되돌렸어요`:isW?`점프 타워 가로를 ${v}로 바꿨어요 (기본 ${J.BASE_W}) · 발판 사이 거리도 같이 바뀌어요`:`점프 타워를 ${v}층으로 바꿨어요 (기본 ${J.BASE_F}층)`;
  toast(msg+(v!==null?' · 이 판은 공식 기록에 안 남아요':''));jPush('[관리자] '+msg);return}}
 if(G.Jump&&G.Jump.ITEM_NAME){const IN=G.Jump.ITEM_NAME,key=s.slice(1).replace(/\s/g,'');
  if(/^(아이템|점프아이템)$/.test(key)){showDialog('점프 타워 아이템 명령어',Object.values(IN).map(n=>'/'+n).join('\n')+'\n\n/아이템 끝 (다시 랜덤으로)\n\n고르면 이 방의 상자에서 그 아이템만 나와요.\n\n/타워 초기화 → 가로·세로·아이템·무한 모두 기본으로\n\n[무한]\n/로켓 무한 처럼 이름 뒤에 무한 → 그 아이템을 무한으로\n/무한 → 처음 먹은 아이템을 무한으로\n/무한 끝 → 끄기',[{label:'확인',main:true}]);return}
  if(/^(타워|점프|점프타워)(초기화|리셋|기본)$/.test(key)){const J=G.Jump;J.setSize(null,null);J.force(null);J.setInf(null);
   const msg='점프 타워를 기본으로 되돌렸어요 (가로 '+J.BASE_W+' · '+J.BASE_F+'층 · 아이템 랜덤 · 무한 끔)';toast(msg+(J.running?' · 가로·세로는 다음 판부터 적용돼요':''));jPush('[관리자] '+msg);return}
  if(/^무한(끝|끄기|해제)$/.test(key)){G.Jump.setInf(null);toast('점프 타워 무한 아이템을 껐어요');jPush('[관리자] 점프 타워 무한 아이템 끔');return}
  if(key==='무한'){G.Jump.setInf('*');toast('처음 먹은 아이템을 무한으로 쓸 수 있어요 (/무한 끝 으로 꺼요) · 이 판은 공식 기록에 안 남아요');jPush('[관리자] 점프 타워: 처음 먹은 아이템 무한');return}
  {const mi=key.match(/^(.+)무한$/);if(mi){const id=Object.keys(IN).find(k=>IN[k].replace(/\s/g,'')===mi[1]);if(id){G.Jump.setInf(id);toast(`점프 타워에서 ${IN[id]}을(를) 무한으로 쓸 수 있어요 (/무한 끝 으로 꺼요) · 이 판은 공식 기록에 안 남아요`);jPush(`[관리자] 점프 타워: ${IN[id]} 무한`);return}}}
  if(/^(아이템끝|랜덤|아이템랜덤)$/.test(key)){G.Jump.force(null);toast('점프 타워 상자가 다시 랜덤으로 나와요');jPush('[관리자] 점프 타워 아이템: 랜덤');return}
  const id=Object.keys(IN).find(k=>IN[k].replace(/\s/g,'')===key);if(id){G.Jump.force(id);toast(`점프 타워 상자에서 ${IN[id]}만 나와요 (/아이템 끝 으로 되돌려요)`);jPush(`[관리자] 점프 타워 아이템: ${IN[id]}만`);return}}
 if(/^\/이벤트$/.test(s)){showDialog('이벤트 명령어',CMDS.filter(c=>/코인 비|황금|두배|이벤트 끝/.test(c[0])).map(([c,d])=>`${c}\n   ${d}`).join('\n'),[{label:'확인',main:true}]);return}
 let m;
 if(/^\/공지 ?(끝|내리기|삭제)$/.test(s)){adminRun({cmd:'noticeoff'});return}
 if((m=s.match(/^\/공지 (.+)$/))){adminRun({cmd:'notice',text:m[1]});return}
 if((m=s.match(/^\/코인 ?비(?: (\d+))?(?: ?초)?$/))){adminRun({cmd:'rain',sec:+m[1]||40});return}
 if((m=s.match(/^\/코인 ?(?:지급|지금|주기) ['"‘’“”]?(.+?)['"‘’“”]? (\d+) ?(?:코인|개)?$/))){adminRun({cmd:'give',nick:m[1].trim(),n:+m[2]});return}
 if((m=s.match(/^\/(?:경험치|exp|xp) ?(?:지급|지금|주기|선물) ['"‘’“”]?(.+?)['"‘’“”]? (\d+) ?(?:경험치|xp)?$/i))){adminRun({cmd:'givexp',nick:m[1].trim(),n:+m[2]});return}
 if(/^\/황금 ?모찌$/.test(s)){adminRun({cmd:'gold'});return}
 if((m=s.match(/^\/(?:게임 ?)?통계(?: (\d+))?(?: ?일)?$/))){gameStats(+m[1]||7);return}
 if((m=s.match(/^\/코인 ?두 ?배(?: (\d+))?(?: ?분)?$/))){adminRun({cmd:'double',min:+m[1]||30});return}
 if(/^\/이벤트 ?(끝|종료|멈춤)$/.test(s)){adminRun({cmd:'end'});return}
 toast('모르는 명령어예요. /명령어 로 목록을 볼 수 있어요');addChat('','모르는 명령어예요. /명령어 로 목록을 볼 수 있어요','sys')}

// ---------------- 공지 · 이벤트 (서버에서 바로 와요) ----------------
function showNotice(n,fresh){SOC.notice=n;const el=$('notice');if(!n){el.classList.remove('on');return}
 el.innerHTML='';const b=document.createElement('b');b.textContent='📢 공지';const sp=document.createElement('span');sp.textContent=n.text;el.append(b,sp);el.classList.add('on');clearTimeout(SOC.nTimer);SOC.nTimer=setTimeout(()=>el.classList.remove('on'),fresh?25000:12000);
 if(fresh||n.t>SOC.lastNotice)addChat('','[공지] '+n.text,'sys notice');SOC.lastNotice=Math.max(SOC.lastNotice,n.t||0)}
$('notice').onclick=()=>$('notice').classList.remove('on');
function setEvent(ev,fresh){SOC.ev=ev;SOC.taken=new Set(ev&&ev.taken||[]);SOC.coins=null;SOC.gold=null;SOC.got=0;
 if(!ev)return;const left=Math.max(0,Math.round((ev.end-Date.now())/1000));
 if(ev.k==='rain'){const s=`🪙 코인 비 이벤트! 광장에 ${left}초 동안 코인이 내려요`;addChat('',s,'sys notice');if(fresh)bigMsg('코인 비가 내려요!','광장을 돌아다니며 코인을 주워요');else toast(s)}
 if(ev.k==='gold'){const s='✨ 황금 모찌 찾기! 광장 어딘가에 황금 모찌가 숨어 있어요 (먼저 찾으면 500코인)';addChat('',s,'sys notice');if(fresh)bigMsg('황금 모찌를 찾아라!','먼저 찾는 사람이 500코인');else toast(s)}}
function bigMsg(a,b){const el=$('evBig');el.innerHTML='';const h=document.createElement('b');h.textContent=a;const s=document.createElement('span');s.textContent=b;el.append(h,s);el.classList.add('on');clearTimeout(SOC.bTimer);SOC.bTimer=setTimeout(()=>el.classList.remove('on'),3500)}
G.on('sys',m=>{if(m.k==='jcfg'){try{G.Jump.applyCfg(m.jcfg)}catch(e){}if(m.msg&&!isAdminMe()){addChat('',m.msg,'sys');if(G.scene==='jump')toast(m.msg.replace(/^\[관리자\] /,''))}return}
 if(m.k==='state'){try{G.Jump.applyCfg(m.jcfg)}catch(e){}if(m.notice&&m.notice.t>SOC.lastNotice)showNotice(m.notice,false);else if(!m.notice)SOC.notice=null;SOC.dbl=+m.dbl||0;if(m.ev&&(!SOC.ev||SOC.ev.seed!==m.ev.seed))setEvent(m.ev,false);else if(!m.ev)SOC.ev=null;return}
 if(m.k==='notice'){showNotice(m.notice,true);return}
 if(m.k==='ev'){setEvent(m.ev,true);return}
 if(m.k==='evend'){if(SOC.ev){addChat('',SOC.ev.k==='rain'?'코인 비가 그쳤어요':'이벤트가 끝났어요','sys')}SOC.ev=null;return}
 if(m.k==='take'){SOC.taken.add(m.i|0);return}
 if(m.k==='gold'){const who=String(m.nick||'').slice(0,12);addChat('',`✨ ${who}님이 황금 모찌를 찾았어요! (+${m.c}코인)`,'sys notice');bigMsg(`${who}님이 찾았어요!`,'황금 모찌 +'+m.c+'코인');SOC.ev=null;return}
 if(m.k==='dbl'){SOC.dbl=+m.dbl||0;const s=SOC.dbl>Date.now()?`💰 지금부터 ${Math.round((SOC.dbl-Date.now())/60000)}분 동안 게임 코인 두 배!`:'코인 두 배 이벤트가 끝났어요';addChat('',s,'sys notice');toast(s);return}
 if(m.k==='inbox'&&G.account&&m.to===G.account.nick){SOC.loadT=0}});
// 처음 접속할 때(웹소켓이 없어도) 공지·이벤트 확인
setTimeout(()=>{if(wsBase())api('/api/sys').then(m=>G.emit('sys',m)).catch(()=>{})},2500);
// 이벤트 표시 줄
setInterval(()=>{const el=$('evBar');const now=Date.now(),parts=[];if(SOC.ev&&now<SOC.ev.end){if(SOC.ev.k==='rain')parts.push(`🪙 코인 비 ${Math.max(0,Math.ceil((SOC.ev.end-now)/1000))}초 · 주운 코인 ${SOC.got}개`);if(SOC.ev.k==='gold')parts.push('✨ 황금 모찌 찾는 중!')}
 if(SOC.dbl>now)parts.push(`💰 코인 두 배 ${Math.ceil((SOC.dbl-now)/60000)}분`);el.textContent=parts.join(' · ');el.classList.toggle('on',!!parts.length&&G.started)},500);

// ---- 광장에 코인 · 황금 모찌 ----
function srng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function walkPoint(r){for(let k=0;k<60;k++){const x=80+r()*(PLAZA.w-160),y=140+r()*(PLAZA.h-220);if(!solidAt(x,y)&&!solidAt(x+10,y)&&!solidAt(x-10,y))return{x,y}}return{x:PLAZA.spawn.x,y:PLAZA.spawn.y}}
function evPrep(){const e=SOC.ev;if(!e||G.map.id!=='plaza')return;if(e.k==='rain'&&!SOC.coins){const r=srng(e.seed),step=(e.end-e.st)/e.n;SOC.coins=[];for(let i=0;i<e.n;i++){const p=walkPoint(r);SOC.coins.push({i,x:p.x,y:p.y,t0:e.st+i*step})}}
 if(e.k==='gold'&&!SOC.gold){const r=srng(e.seed);let p;for(let k=0;k<20;k++){p=walkPoint(r);if(Math.hypot(p.x-PLAZA.spawn.x,p.y-PLAZA.spawn.y)>260)break}SOC.gold=p}}
SOC.draw=c=>{const e=SOC.ev;if(!e||G.map.id!=='plaza')return;evPrep();const now=Date.now(),t=P.t;
 if(e.k==='rain'&&SOC.coins)for(const k of SOC.coins){if(SOC.taken.has(k.i)||now<k.t0||now>k.t0+12000)continue;const fall=Math.min(1,(now-k.t0)/700),y=k.y-(1-fall)*(1-fall)*220,sp=Math.abs(Math.cos(t*5+k.i));
  c.fillStyle='rgba(0,0,0,.25)';ell(k.x,k.y+2,7*fall,2.5*fall);c.fill();c.fillStyle='#c98a00';c.beginPath();c.ellipse(k.x,y-8,7*sp+1,8,0,0,7);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.ellipse(k.x,y-8,6*sp+.5,7,0,0,7);c.fill();if(sp>.5){c.fillStyle='#fff6b0';c.fillRect(k.x-1,y-12,2,6)}
  if(now>k.t0+9000&&Math.floor(now/120)%2)continue}
 if(e.k==='gold'&&SOC.gold&&now>=e.st){const g=SOC.gold;c.save();c.globalAlpha=.55+.15*Math.sin(t*3);drawMochi(g.x,g.y,{body:'#ffd23f',look:{hat:'sprout'},dx:Math.sin(t*.7),dy:.4,t,scale:.9});c.restore();
  for(let i=0;i<3;i++){const a=t*2+i*2.1;c.fillStyle='#fff6b0';c.fillRect(Math.round(g.x+Math.cos(a)*20),Math.round(g.y-24+Math.sin(a)*14),2,2)}}};
setInterval(()=>{const e=SOC.ev;if(!e||!G.started||G.scene!=='plaza'||G.map.id!=='plaza'||!canRec())return;evPrep();const now=Date.now();
 if(e.k==='rain'&&SOC.coins)for(const k of SOC.coins){if(SOC.taken.has(k.i)||SOC.picking.has(k.i)||now<k.t0+600||now>k.t0+12000)continue;if(Math.hypot(P.x-k.x,P.y-k.y)<28){SOC.picking.add(k.i);SOC.taken.add(k.i);
   api('/api/event/pick',{...sAcc(),i:k.i}).then(r=>{G.vib(20);SOC.got=r.got;walSet(r.wallet);addFloat(`+${r.c}`,k.x,k.y-24);if(r.got>=r.cap)toast(`이번 코인 비에서 주울 수 있는 만큼(${r.cap}개) 다 주웠어요!`)}).catch(err=>{if(err.code==='cap')toast('이번 코인 비에서는 더 주울 수 없어요')}).finally(()=>SOC.picking.delete(k.i))}}
 if(e.k==='gold'&&SOC.gold&&now>=e.st&&!SOC.goldReq&&Math.hypot(P.x-SOC.gold.x,P.y-SOC.gold.y)<30){SOC.goldReq=true;api('/api/event/gold',sAcc()).then(r=>{walSet(r.wallet);bigMsg('황금 모찌를 찾았어요!',`+${r.c}코인`)}).catch(()=>{}).finally(()=>SOC.goldReq=false)}},100);
const FLOATS=[];function addFloat(s,x,y){FLOATS.push({s,x,y,t:0})}
SOC.drawFloats=(c,dt)=>{for(const f of FLOATS){f.t+=dt;c.globalAlpha=Math.max(0,1-f.t);c.font='700 12px Galmuri11,system-ui,sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#3a2a00';c.strokeText(f.s,f.x,f.y-f.t*26);c.fillStyle='#ffe08a';c.fillText(f.s,f.x,f.y-f.t*26);c.globalAlpha=1}
 for(let i=FLOATS.length-1;i>=0;i--)if(FLOATS[i].t>1)FLOATS.splice(i,1)};

// =====================================================================
//  이모티콘과 춤
// =====================================================================
const EMO_FREE=[{id:'e_hi',n:'안녕!'},{id:'e_lol',n:'ㅋㅋㅋ'},{id:'e_heart',n:'하트'},{id:'e_what',n:'?!'}];
const EMOS=[{id:'em_love',n:'하트 뿅뿅',p:100,d:'하트가 퐁퐁 솟아올라요'},{id:'em_cool',n:'멋짐 선글라스',p:120,d:'선글라스를 쓰고 후훗'},{id:'em_cry',n:'눈물 펑펑',p:100,d:'눈물이 분수처럼'},{id:'em_party',n:'축하 폭죽',p:150,d:'알록달록 폭죽 팡팡'}];
const DANCES=[{id:'dn_wave',n:'물결 춤',p:200,d:'말랑말랑 물결처럼 흔들흔들'},{id:'dn_spin',n:'빙글 춤',p:300,d:'제자리에서 빙글빙글'},{id:'dn_jump',n:'폴짝 춤',p:250,d:'신나게 폴짝폴짝'}];
const DANCE_FREE={id:'d_bounce',n:'통통 춤'};
function emoDraw(c,id,x,y,k){// k: 0~1 진행
 const a=k<.1?k/.1:k>.85?(1-k)/.15:1;c.save();c.globalAlpha=Math.max(0,a);c.textAlign='center';c.textBaseline='middle';
 const pill=(s,col)=>{c.font='700 12px Galmuri11,system-ui,sans-serif';const w=c.measureText(s).width+14;c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.roundRect?c.roundRect(x-w/2,y-11,w,22,8):c.rect(x-w/2,y-11,w,22);c.fill();c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.moveTo(x-4,y+10);c.lineTo(x,y+16);c.lineTo(x+4,y+10);c.fill();c.fillStyle=col||'#2a2342';c.fillText(s,x,y+1)};
 const heart=(hx,hy,s,col)=>{c.fillStyle=col||'#ff4d6d';c.beginPath();c.moveTo(hx,hy+s*.9);c.bezierCurveTo(hx-s*1.4,hy-s*.1,hx-s*.6,hy-s*1.2,hx,hy-s*.35);c.bezierCurveTo(hx+s*.6,hy-s*1.2,hx+s*1.4,hy-s*.1,hx,hy+s*.9);c.fill()};
 if(id==='e_hi')pill('안녕! 👋');else if(id==='e_lol')pill('ㅋㅋㅋㅋ','#e0367a');else if(id==='e_what')pill('?!','#3d6bff');
 else if(id==='e_heart'){heart(x,y,9+Math.sin(k*20)*1.5)}
 else if(id==='em_love'){for(let i=0;i<5;i++){const kk=(k*1.6+i*.2)%1;heart(x+Math.sin(i*2.3+kk*6)*16,y+10-kk*46,4+i%2*2,i%2?'#ff8ab0':'#ff4d6d')}}
 else if(id==='em_cool'){pill('후훗 😎','#2a2342')}
 else if(id==='em_cry'){pill('흑흑…','#3d8bff');c.fillStyle='#6ab8ff';for(let i=0;i<6;i++){const kk=(k*3+i/6)%1;c.fillRect(x-14-kk*14,y+34+kk*20,3,4);c.fillRect(x+12+kk*14,y+34+kk*20,3,4)}}
 else if(id==='em_party'){const cs=['#ff4d6d','#ffd23f','#4dd0ff','#7dff8a','#c58aff'];for(let i=0;i<22;i++){const ang=i/22*6.28,r=8+k*46,yy=y+Math.sin(ang)*r*.8+k*k*30;c.fillStyle=cs[i%5];c.fillRect(x+Math.cos(ang)*r,yy,3,3)}pill('축하해요! 🎉','#d07a00')}
 c.restore()}
// 춤: 모찌 그리기 전 화면 변환 (광장 모든 모찌)
SOC.danceXf=(id,t)=>{if(!id)return null;if(id==='d_bounce')return{oy:-Math.abs(Math.sin(t*8))*6,sx:1+Math.sin(t*16)*.04,sy:1-Math.sin(t*16)*.04,dx:Math.sin(t*4)>0?1:-1};
 if(id==='dn_wave')return{oy:-Math.abs(Math.sin(t*5))*3,rot:Math.sin(t*5)*.25,sx:1,sy:1,dx:Math.sin(t*5)};
 if(id==='dn_spin')return{oy:-Math.abs(Math.sin(t*6))*4,sx:Math.cos(t*9),sy:1,dx:Math.cos(t*9)>0?1:-1};
 if(id==='dn_jump'){const ph=(t*2.2)%1,h=Math.sin(ph*Math.PI);return{oy:-h*22,sx:ph<.1||ph>.9?1.15:1-h*.08,sy:ph<.1||ph>.9?.85:1+h*.1,dx:0}}return null};
SOC.withDance=(c,id,t,x,y,draw)=>{const f=SOC.danceXf(id,t);if(!f){draw();return}c.save();c.translate(x,y+f.oy);if(f.rot)c.rotate(f.rot);c.scale(Math.abs(f.sx)<.15?.15*Math.sign(f.sx||1):f.sx,f.sy);c.translate(-x,-y);draw(f.dx);c.restore()};
function sendEmote(id){if(G.guest||!G.account){toast('로그인하면 이모티콘을 쓸 수 있어요');return}SOC.emSeq++;SOC.em={id,seq:SOC.emSeq,t:performance.now()};P.emo={id,t0:performance.now()};netSend(true)}
function setDance(id){P.dance=id?{id,t0:performance.now()}:null;netSend(true)}
function openEmo(){const pop=$('emoPop');if(pop.classList.contains('on')){pop.classList.remove('on');return}const own=G.wallet.own||[];
 const emos=[...EMO_FREE,...EMOS.filter(e=>own.includes(e.id))],dances=[DANCE_FREE,...DANCES.filter(d=>own.includes(d.id))];
 pop.innerHTML=`<div class="eh">이모티콘</div><div class="eg">${emos.map(e=>`<button class="pb" data-em="${e.id}">${esc(e.n)}</button>`).join('')}</div><div class="eh">춤 <small>(움직이면 멈춰요)</small></div><div class="eg">${dances.map(d=>`<button class="pb${P.dance&&P.dance.id===d.id?' main':''}" data-dn="${d.id}">${esc(d.n)}</button>`).join('')}<button class="pb" data-dn="">멈추기</button></div><div class="ef">더 많은 이모티콘·춤은 상점에서!</div>`;
 pop.querySelectorAll('[data-em]').forEach(b=>b.onclick=()=>{sendEmote(b.dataset.em);pop.classList.remove('on')});pop.querySelectorAll('[data-dn]').forEach(b=>b.onclick=()=>{setDance(b.dataset.dn);pop.classList.remove('on')});pop.classList.add('on')}
$('bEmo').onclick=e=>{e.stopPropagation();if(G.scene!=='plaza'){toast('이모티콘은 광장에서 쓸 수 있어요');return}openEmo()};
$('bBook').onclick=e=>{e.stopPropagation();closeMenu();openBook()};
for(const ev of ['pointerdown','touchstart','mousedown'])$('emoPop').addEventListener(ev,e=>e.stopPropagation());
$('c').addEventListener('pointerdown',()=>$('emoPop').classList.remove('on'));
// 움직이면 춤을 멈춰요
setInterval(()=>{if(P.dance&&(P.walk||P.dashT>0)){P.dance=null;netSend(true)}if(P.emo&&performance.now()-P.emo.t0>3200)P.emo=null},150);
G.soc.openBook=openBook;G.P=P;G.soc.chatCommand=chatCommand;G.soc.emoDraw=emoDraw;

// =====================================================================
//  관전하기: 친구가 하는 게임 방에 몰래 들어가 구경해요 (카트 · 점프 타워 · 술래잡기 · 물풍선 · 결투)
// =====================================================================
const SPEC_GAMES={race:'모찌 카트',jump:'점프 타워',tag:'술래잡기',balloon:'물풍선 전쟁',duel:'모찌 결투'};
const cleanGp=gp=>{if(!gp||typeof gp!=='object'||!SPEC_GAMES[gp.g])return null;const r=String(gp.r||'');if(!/^[\w-]{3,40}$/.test(r))return null;const m=Array.isArray(gp.m)?gp.m.filter(x=>typeof x==='string').slice(0,8).map(x=>x.slice(0,40)):[];if(!m.length)return null;
 return{g:gp.g,r,m,h:String(gp.h||m[0]).slice(0,40),tk:gp.tk|0,lp:gp.lp|0,f:gp.f?1:0,sd:gp.sd|0}};
const Spectate={open(){closeMenu&&closeMenu();if(NET.mode!=='ws'){G.needRender('관전');return}if(!NET.room||!NET.on||G.guest){toast('관전은 로그인하고 온라인일 때 할 수 있어요');return}if(G.scene!=='plaza'){toast('광장에서 관전할 수 있어요');return}
  const list=[...NET.remotes.values()].map(r=>({r,gp:cleanGp(r.gp)})).filter(x=>x.gp);
  openPanel('spec','관전하기',`<p class="txt">친구가 하고 있는 게임을 구경해요. 관전하는 동안 내 모찌는 게임에 나오지 않아요.<br><small style="opacity:.8">관전할 수 있는 게임: ${Object.values(SPEC_GAMES).join(' · ')}</small></p>`+
   (list.length?list.map((x,i)=>`<div class="q"><b>${esc(x.r.nick)}</b> · ${SPEC_GAMES[x.gp.g]}${x.gp.g==='race'?` (${x.gp.lp}바퀴)`:''} · ${x.gp.m.length}명<button class="pb main" data-sp="${i}">관전하기</button></div>`).join(''):'<p class="txt" style="opacity:.75">지금 여럿이 게임하는 친구가 없어요.<br>(혼자 하는 게임은 관전할 수 없어요)</p>')+'<div class="btns"><button class="pb" id="spRe">새로고침</button></div>',
   p=>{p.querySelector('#spRe').onclick=()=>Spectate.open();p.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>Spectate.watch(list[+b.dataset.sp]))})},
 async watch(x){const gp=x.gp,f=G.specStart&&G.specStart[gp.g];if(!f){toast('이 게임은 관전할 수 없어요');return}closePanel();toast(`${x.r.nick}님의 ${SPEC_GAMES[gp.g]}에 관전하러 가요…`);
  try{const room=await NET.room.join(gp.r);const me=(room.peers().find(p=>p.isMe&&p.sameTab)||{}).peer||('spec'+Math.random().toString(36).slice(2,8));f(gp,room,me);G.watching=true}catch(e){toast('관전하러 들어가지 못했어요')}}};
G.Spectate=Spectate;
// 공용 관전 바 (술래잡기 · 물풍선 · 결투): 지금 보는 사람 · 다른 사람 ▶ · 나가기
G.specUI={on(o){let el=$('gSpec');if(!el){el=document.createElement('div');el.id='gSpec';el.className='glass specbar';el.innerHTML='<span id="gSpecN">관전 중</span><button class="pb" id="gSpecNext">다른 사람 ▶</button><button class="pb" id="gSpecOut">나가기</button>';$('app').appendChild(el)}
  el.style.display='flex';$('app').classList.add('gspec');$('gSpecNext').onclick=()=>o.next();$('gSpecOut').onclick=()=>o.out();clearInterval(G.specUI.t);const up=()=>{const n=o.name();$('gSpecN').textContent='👀 관전 중 · '+(n||'기다리는 중…')};up();G.specUI.t=setInterval(up,300)},
 off(){clearInterval(G.specUI.t);const el=$('gSpec');if(el)el.style.display='none';$('app').classList.remove('gspec');G.watching=false}};
// 관전용 '나': 목록에 안 들어가고, 첫 번째로 들어온 사람을 따라다녀요
G.specFollow=(S,list)=>{const L=list.filter(q=>!q.left);if(!L.length)return;if(!S.me||S.me.spec||!L.includes(S.me))S.me=L[0]};
G.specNext=(S,list)=>{const L=list.filter(q=>!q.left);if(!L.length)return;S.me=L[(L.indexOf(S.me)+1)%L.length]};
