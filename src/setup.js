
// =====================================================================
//  설정 창 · 처음 온 사람 안내 · 서버 깨우는 중 안내 · Claude 아티팩트 버전 안내
// =====================================================================
const RENDER_URL=(typeof SERVER_URL==='string'&&SERVER_URL?SERVER_URL.replace(/\/+$/,''):'https://mochi-g1l3.onrender.com')+'/';
const isRender=()=>NET.mode==='ws';

// ---------------- 설정 ----------------
function setVal(k,v){G.settings[k]=v;save(true)}
function openSettings(){closeMenu&&closeMenu();const S=G.settings,mv=S.mv==null?100:S.mv,sv=S.sv==null?100:S.sv;
 const row=(label,html)=>`<div class="strow"><span>${label}</span><div>${html}</div></div>`;
 const seg=(k,opts,cur)=>`<div class="stseg">${opts.map(([v,n])=>`<button class="pb${String(cur)===String(v)?' main':''}" data-sk="${k}" data-sv="${v}">${n}</button>`).join('')}</div>`;
 const fsOn=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),mOn=!!(G.Music&&G.Music.on),mvv=mOn?mv:0;
 openPanel('settings','설정',
  `<div class="stq"><button class="pb main" id="stFs">${fsOn()?'전체 화면 끄기':'전체 화면'}</button><button class="pb" id="stSens">터치 감도</button><button class="pb" id="stHelp">조작법</button><button class="pb" id="stTut">처음 안내</button>${G.soc&&G.soc.me&&G.soc.me.admin?'<button class="pb" id="stPw">플레이어 비번 · 아이디 바꾸기</button>':''}<button class="pb main" id="stOr">화면 방향 · ${ORIENT_NAME[G.settings.orient]||'자동'}</button></div><div class="stgrid">`+
  row('배경 음악',`<div class="stseg"><button class="pb${mOn?' main':''}" data-mo="1">켜기</button><button class="pb${mOn?'':' main'}" data-mo="0">끄기</button></div><input type="range" min="0" max="100" step="5" value="${mvv}" id="stMv"><b id="stMvT">${mvv}</b>`)+
  row('효과음',`<input type="range" min="0" max="100" step="5" value="${sv}" id="stSv"><b id="stSvT">${sv}</b>`)+
  row('진동',seg('vib',[[1,'켜기'],[0,'끄기']],S.vib===0?0:1)+(navigator.vibrate?'':'<small class="stn">이 기기는 진동이 안 돼요</small>'))+
  row('화질',seg('gq',[['high','높음'],['low','낮음 (가벼움)']],S.gq==='low'?'low':'high'))+
  row('이름표',seg('tags',[[1,'보이기'],[0,'숨기기']],S.tags===0?0:1))+
  row('머리 위에 표시',seg('top',[['','없음'],['nick','닉네임'],['tt','칭호'],['rk','경쟁전 랭크']],S.top||'')+'<small class="stn">고른 것이 모찌 머리 위로 올라가요 · 친구들도 봐요</small>')+
  row('내 모찌 크기 (광장)',`<input type="range" min="100" max="220" step="10" value="${Math.round((S.msz||1)*100)}" id="stMs"><b id="stMsT">${Math.round((S.msz||1)*100)}%</b><small class="stn">친구들도 이 크기로 봐요 · 게임 안은 그대로</small>`)+
  `</div>`,
 p=>{const mvI=p.querySelector('#stMv'),svI=p.querySelector('#stSv');
  mvI.oninput=()=>{const v=+mvI.value;p.querySelector('#stMvT').textContent=v;G.settings.mv=v;if(G.Music){if(v===0&&G.Music.on)G.Music.setOn(false);else if(v>0&&!G.Music.on)G.Music.setOn(true);G.Music.setVol()}};mvI.onchange=()=>save(true);
  {const b=p.querySelector('#stPw');if(b)b.onclick=()=>G.playerInfo('',true)}
  const msI=p.querySelector('#stMs');msI.oninput=()=>{const v=+msI.value;p.querySelector('#stMsT').textContent=v+'%';G.settings.msz=v/100};msI.onchange=()=>{save(true);try{netSend(true)}catch(e){}};
  svI.oninput=()=>{const v=+svI.value;p.querySelector('#stSvT').textContent=v;G.settings.sv=v;G.applySfx()};svI.onchange=()=>{save(true);if(G.Music)G.Music.beep(660,.15)};
  p.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{const k=b.dataset.sk,v=b.dataset.sv;setVal(k,/^\d+$/.test(v)?+v:v);p.querySelectorAll(`[data-sk="${k}"]`).forEach(x=>x.classList.toggle('main',x===b));
   if(k==='gq'){dispatchEvent(new Event('resize'));toast(v==='low'?'화질 낮음: 화면이 가벼워져요':'화질 높음')}if(k==='vib'&&v==='1')G.vib(60);if(k==='top'){try{netSend(true)}catch(e){}}});
  const mSync=()=>{const on=!!(G.Music&&G.Music.on);p.querySelectorAll('[data-mo]').forEach(x=>x.classList.toggle('main',(x.dataset.mo==='1')===on));const v=on?(G.settings.mv==null?100:G.settings.mv):0;mvI.value=v;p.querySelector('#stMvT').textContent=v};
  p.querySelectorAll('[data-mo]').forEach(x=>x.onclick=()=>{if(!G.Music)return;const want=x.dataset.mo==='1';if(want&&!G.settings.mv)G.settings.mv=100;if(want!==G.Music.on)G.Music.setOn(want);G.Music.setVol&&G.Music.setVol();mSync()});
  const _mi=mvI.oninput;mvI.oninput=()=>{_mi();p.querySelectorAll('[data-mo]').forEach(x=>x.classList.toggle('main',(x.dataset.mo==='1')===!!(G.Music&&G.Music.on)))};
  p.querySelector('#stSens').onclick=()=>G.openSens(null,()=>openSettings());
  p.querySelector('#stFs').onclick=()=>{G.toggleFull();setTimeout(()=>{const b=p.querySelector('#stFs');if(b)b.textContent=document.fullscreenElement||document.webkitFullscreenElement?'전체 화면 끄기':'전체 화면'},300)};
  p.querySelector('#stHelp').onclick=()=>G.showHelp();
  p.querySelector('#stOr').onclick=()=>{const o=['auto','land','port'],n=o[(o.indexOf(G.settings.orient)+1)%3];setOrient(n);setTimeout(()=>dispatchEvent(new Event('resize')),30);toast('화면: '+ORIENT_NAME[n]+(n==='auto'?' (폰 방향을 따라가요)':''));setTimeout(()=>{if(panelKind==='settings')openSettings()},120)};
  p.querySelector('#stTut').onclick=()=>{closePanel();setTimeout(()=>Tut.start(true),200)}})}
G.openSettings=openSettings;

// ---------------- Claude 아티팩트 버전 안내 ----------------
function needRender(what){showDialog(`${what}은(는) Render 버전에서 돼요`,`여기(Claude 아티팩트)에서는 ${what} 같은 서버 기능을 쓸 수 없어요.\n아래 주소로 들어가서 회원가입하면 레벨·퀘스트·업적·선물·관전·이벤트를 모두 쓸 수 있어요.\n\n${RENDER_URL}`,
 [{label:'주소 복사',fn:()=>{try{navigator.clipboard.writeText(RENDER_URL).then(()=>toast('주소를 복사했어요'),()=>toast(RENDER_URL))}catch(e){toast(RENDER_URL)}}},{label:'열기',main:true,fn:()=>{try{window.open(RENDER_URL,'_blank','noopener')}catch(e){}}}])}
G.needRender=needRender;
setInterval(()=>{if(!G.started||isRender()||G.paused)return;let seen=0;try{seen=+localStorage.getItem('mochi_rnote')||0}catch(e){}if(Date.now()-seen<3*86400e3)return;try{localStorage.setItem('mochi_rnote',String(Date.now()))}catch(e){}
 setTimeout(()=>{addChat('',`레벨·퀘스트·선물·관전·이벤트는 Render 버전(${RENDER_URL})에서 할 수 있어요`,'sys notice')},4000)},3000);

// ---------------- 서버 깨우는 중 안내 ----------------
// Render 무료 서버는 한동안 아무도 없으면 잠들어서, 첫 요청이 30초~1분 걸릴 수 있어요.
let slowN=0,slowT=0;
// 기다리는 동안 미니게임 팁을 바꿔 가며 보여 줘요
const TIPS=['모찌 카트: 드리프트로 게이지를 모으면 부스터가 생겨요','모찌 카트: 「고스트랑 둘이서」로 내 최고 기록과 겨뤄 보세요','원블록: 꾹 누르면 몇 %를 옮길지 정할 수 있어요','원블록: 제작대의 초록 책을 누르면 재료가 저절로 올라가요',
 '모찌 라이어: 단어를 너무 자세히 말하면 라이어가 정답을 맞혀요','모찌 숨바꼭질: 가구로 변신한 뒤엔 가만히 있는 게 제일 안전해요','모찌 결투: 칼은 가까이, 활은 멀리서 강해요','메뉴의 관전하기로 다른 사람의 게임을 구경할 수 있어요',
 '모찌 수첩에서 퀘스트를 깨면 코인과 경험치를 받아요','레벨 5마다 보너스 코인을 받아요','명예의 전당에서 게임별 1등을 볼 수 있어요','설정에서 터치 감도와 화면 방향을 바꿀 수 있어요'];
let tipI=Math.floor(Math.random()*TIPS.length),tipT=0;
function wakeOn(on){const w=$('wake');w.classList.toggle('on',on);clearInterval(tipT);if(!on)return;const t=w.querySelector('small');const nx=()=>{if(t)t.textContent='팁 · '+TIPS[tipI++%TIPS.length]};nx();tipT=setInterval(nx,4500)}
G.on('apiStart',()=>{slowN++;if(!slowT)slowT=setTimeout(()=>{if(slowN>0)wakeOn(true)},2500)});
G.on('apiEnd',()=>{slowN=Math.max(0,slowN-1);if(!slowN){clearTimeout(slowT);slowT=0;wakeOn(false)}});

// ---------------- 처음 온 사람 안내 ----------------
const Tut=(()=>{let i=-1,steps=[],moved=0,last=null,timer=0,forced=false;
 const doneKey=()=>'mochi_tut_'+(G.account&&!G.guest?G.account.id:'guest');
 // 다 본 표시는 기기(localStorage)와 서버 계정 둘 다에 저장해요. 기기 저장이 지워지는 휴대폰(시크릿 모드·앱 안 브라우저)에서도 다시 안 떠요.
 const acct=()=>!!(G.account&&!G.guest&&G.account.id&&G.canRec&&G.canRec());
 const done=()=>{if(G.soc&&G.soc.me&&G.soc.me.tut)return true;try{return localStorage.getItem(doneKey())==='1'}catch(e){return false}};
 const setDone=()=>{try{localStorage.setItem(doneKey(),'1')}catch(e){}if(G.soc&&G.soc.me)G.soc.me.tut=1;if(acct())api('/api/tut',{id:G.account.id,key:G.account.key}).catch(()=>{})};
 const mobile=matchMedia('(pointer:coarse)').matches;
 function mk(){return[
  {t:'모찌 광장에 온 걸 환영해요!',p:`여기는 친구들과 미니게임을 하는 광장이에요.${isRender()&&canRec()?'\n환영 선물로 300코인을 드렸어요!':''}\n짧게 둘러볼까요?`},
  {t:'움직여 보세요',p:mobile?'왼쪽 아래를 누른 채 손가락을 움직이면 모찌가 걸어요.\n조금 걸어 보세요!':'WASD 또는 방향키로 움직여요. Shift는 대시!\n조금 걸어 보세요!',el:mobile?'joy':null,wait:'move'},
  {t:'포탈로 게임하러 가요',p:`빛나는 문이 포탈이에요. 문 앞에 가서 ${mobile?'"들어가기" 버튼':'Space 또는 E'}을 누르면 게임이 시작돼요.\n카트, 점프 타워, 원블록 등 여러 게임이 있어요.`},
  {t:'모찌 수첩',p:'레벨, 오늘의 퀘스트, 업적과 칭호, 선물 보내기가 들어 있어요.\n퀘스트를 끝내면 코인을 받아요!',el:'bBook'},
  {t:'이모티콘과 춤',p:'친구에게 인사하거나 춤을 춰요.\n상점에서 더 많은 이모티콘과 춤을 살 수 있어요.',el:'bEmo'},
  {t:'채팅',p:'친구와 이야기해요. 게임 안에서도 채팅할 수 있어요.',el:'bChat'},
  {t:'메뉴',p:'관전하기, 채팅, 설정(소리·터치 감도·전체 화면·조작법)이 여기 있어요.',el:'bMenu'},
  {t:'준비 끝!',p:'즐겁게 놀아요! 이 안내는 메뉴 → 설정에서 다시 볼 수 있어요.'}]}
 function offsetIn(el){let x=0,y=0,e=el;const app=$('app');while(e&&e!==app){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y,w:el.offsetWidth,h:el.offsetHeight}}
 function show(){const s=steps[i],box=$('tut'),ring=$('tutRing');if(!s){end(true);return}box.classList.add('on');$('tutT').textContent=s.t;$('tutP').textContent=s.p;$('tutN').textContent=`${i+1} / ${steps.length}`;
  $('tutNext').textContent=i===steps.length-1?'시작하기':s.wait==='move'?'건너뛰기':'다음';const el=s.el&&$(s.el);
  if(el&&el.offsetWidth){const r=offsetIn(el);ring.style.cssText=`display:block;left:${r.x-6}px;top:${r.y-6}px;width:${r.w+12}px;height:${r.h+12}px`;$('tutBox').classList.toggle('low',r.y<(G.rot?innerWidth:innerHeight)/2)}else{ring.style.display='none';$('tutBox').classList.remove('low')}
  if(s.wait==='move'){moved=0;last={x:P.x,y:P.y}}}
 function next(){i++;G.vib(15);show()}
 function end(fin){$('tut').classList.remove('on');$('tutRing').style.display='none';i=-1;clearInterval(timer);timer=0;setDone();if(fin)toast('즐겁게 놀아요!')}
 function start(force){if(i>=0)return;forced=!!force;steps=mk();i=0;show();clearInterval(timer);timer=setInterval(()=>{const s=steps[i];if(!s)return;
   if(panelKind&&$('tut').classList.contains('on')){$('tut').classList.add('hide')}else $('tut').classList.remove('hide');
   if(s.wait==='move'&&last){moved+=Math.hypot(P.x-last.x,P.y-last.y);last={x:P.x,y:P.y};if(moved>90){toast('잘했어요!');next()}}},150)}
 $('tutNext').onclick=()=>next();$('tutSkip').onclick=()=>end(false);
 // 처음 접속하면 자동으로 (선물 창 같은 게 닫힌 뒤에)
 let wait=0;setInterval(()=>{if(i>=0||!G.started||G.scene!=='plaza')return;if(done()){return}if(acct()&&!(G.soc&&G.soc.me)&&wait<20){wait++;return}if(panelKind||G.paused){wait=0;return}wait++;if(wait>=6)start(false)},500);
 return{start,end}})();
G.Tut=Tut;

// ---------------- 게스트 환영 선물 (이 기기 코인) ----------------
setInterval(()=>{if(!G.started||canRec()||G.walletServer)return;let got=false;try{got=localStorage.getItem('mochi_gw_local')==='1'}catch(e){}if(got)return;try{localStorage.setItem('mochi_gw_local','1')}catch(e){}
 walSet({...G.wallet,coins:(G.wallet.coins||0)+300});toast('환영 선물로 300코인을 드렸어요!')},2000);

// 수정 동굴 게임 입장
G.on('enterGame',id=>{if(id==='duel')Duel.open();else if(id==='hide')Hide.open();else if(id==='word')Word.open()});

// ---------------- 게임별 조작 안내 (처음 들어갔을 때 한 번 + 게임 메뉴의 「조작법」) ----------------
const GHELP={
 race:['모찌 카트','• 핸들: 왼쪽·오른쪽 버튼 (PC: 방향키·A/D)\n• 드리프트 버튼으로 미끄러지며 게이지를 모으면 부스터가 생겨요 (PC: Shift)\n• 부스터 버튼으로 가속 (PC: Space·Ctrl·E)\n• 아이템 상자를 먹으면 아이템 버튼으로 써요 (PC: Q·X)'],
 tag:['모찌 술래잡기','• 왼쪽 조이스틱으로 이동 (PC: WASD·방향키)\n• 술래는 몽둥이를 휘두르거나 덫을 놓아요 (PC: Space·J)\n• 대시 버튼으로 잠깐 빨리 달려요 (PC: Shift)\n• 술래였던 시간이 짧을수록 높은 등수예요'],
 jump:['점프 타워','• 왼쪽 조이스틱으로 좌우 이동\n• 점프 버튼을 길게 누를수록 더 높이 뛰어요 (PC: Space)\n• 아이템 상자를 먹으면 아이템 버튼으로 바로 써요 (PC: E·K)'],
 mugung:['무궁화 꽃이 피었습니다','• 달리기 버튼을 꾹 누르면 달려요 (PC: 스페이스 · →)\n• 손을 떼면 멈춰요. 바로 멈추지 않으니 조금 일찍!\n• 술래가 돌아봤을 때 움직이면 출발선으로\n• 술래에게 먼저 닿으면 이겨요'],
 wall:['모찌 벽 통과','• 동글 · 납작 · 길쭉 · 꼬마 버튼으로 모양 바꾸기\n• ◀ ▶ 버튼으로 줄 옮기기 (화면을 밀어도 돼요)\n• PC: ← → 줄 · ↑ 길쭉 · ↓ 납작 · 스페이스 꼬마 · R 동글\n• 벽 구멍과 같은 모양 · 같은 줄이면 통과!\n• 연속 통과하면 점수 ×2 ×3 ×4 · 구멍 속 아이템도 챙겨요'],
 push:['모찌 밀어내기','• 왼쪽 조이스틱으로 이동 (PC: WASD·방향키)\n• 밀기 버튼으로 보는 쪽으로 돌진해요 (PC: Space·J)\n• 돌진하다 부딪치면 상대가 멀리 날아가요\n• 떡판 밖으로 나가면 풍덩! 탈락이에요\n• 20초가 지나면 떡판이 점점 작아져요'],
 balloon:['물풍선 던지기','• 왼쪽 조이스틱으로 이동\n• 던지기 버튼을 누른 채 끌면 방향과 거리를 조준하고, 떼면 날아가요\n• 그냥 톡 누르면 보는 방향으로 던져요 (PC: 마우스로 조준·클릭)'],
 duel:['모찌 결투','• 왼쪽을 눌러 끌면 이동 (PC: WASD)\n• 공격 버튼 (PC: J·Space·클릭) — 가장 가까운 상대를 자동으로 노려요\n• 칼은 막기 버튼으로 상대 공격을 막아요 (PC: K·Shift)\n• 칼은 가까이, 총·활은 멀리서 싸워요'],
 hide:['모찌 숨바꼭질','• 도망자: 20초 안에 변신 버튼으로 가구가 돼서 숨어요\n• 술래: 칼로 가구를 쳐서 진짜 모찌를 찾아요 (진짜 가구를 치면 잠깐 멈춰요)\n• 왼쪽 조이스틱으로 이동해요'],
 word:['모찌 단어 릴레이','• 키워드가 나오면 차례대로 그 키워드에 맞는 단어를 채팅으로 써요\n• 5초 안에 못 쓰면 탈락! 이미 나온 단어는 안 돼요\n• 틀린 단어는 시간 안에 다시 쓰면 돼요 · 마지막까지 남으면 우승'],
 liar:['모찌 라이어','• 처음에 내 단어를 확인해요 (라이어는 다른 단어를 받아요)\n• 내 차례에 단어를 한 줄로 설명해요 — 단어를 그대로 말하면 안 돼요\n• 토론 뒤 라이어라고 생각하는 사람에게 투표해요\n• 라이어가 잡히면 정답 단어를 맞혀서 역전할 수 있어요'],
 run:['모찌 런 3D','• 달리고 뛰어서 골인 문까지 가요\n• 코인을 모으고 톡톡이는 위에서 밟아요\n• 가시와 가시공은 피해요. 체력은 3칸이에요'],
 rhythm:['모찌 리듬','• 노트가 아래 판정선에 닿을 때 그 줄을 톡 눌러요 (PC: 키보드)\n• 끊기지 않게 맞히면 콤보 점수가 올라가요'],
 bg:['모찌 서바이벌','• 비행기에서 뛰어내리기 → 낮아지면 낙하산이 펴져요\n• 왼쪽 조이스틱 이동 (끝까지 밀면 달리기) · 오른쪽 화면을 밀어서 둘러봐요\n• 발사 버튼을 누른 채 밀면 쏘면서 조준을 옮길 수 있어요\n• 줍기 버튼으로 총·탄약·회복약·헬멧·조끼를 주워요\n• 하얀 원이 다음 안전 지역 · 자기장 밖에 있으면 체력이 줄어요\n• 마지막까지 살아남으면 1등!\n(PC: WASD · 마우스 · 클릭 발사 · 오른쪽 클릭 조준 · R 장전 · F 줍기 · H 회복 · M 지도)'],
 oneblock:['원블록','• 왼쪽 조이스틱으로 이동, 화면을 끌어서 둘러봐요\n• 블록을 꾹 누르면 캐고, 톡 누르면 놓거나 써요\n• 가방: 톡 눌러 들고 다른 칸에 놓기 · 꾹 누르면 % 정해서 옮기기\n• 제작대의 초록 책을 누르면 재료가 저절로 올라가요\n• 어두운 곳(동굴·지붕 아래·밤)에는 몬스터가 나와요. 횃불로 밝혀 주세요\n• 건축 버튼: 바닥·벽·선 모드로 바꾸고, 시작 칸과 끝 칸을 누르면 한 번에 채워져요\n(PC: WASD · B키로 건축 모드 이동 · 마우스 드래그로 보기)']};
// ---------------- 조작법 → 🎮 게임 팁: 게임마다 하는 방법과 꿀팁 ----------------
const GTIPS=[
 ['tag','🏃 술래잡기','술래를 피해 도망다니는 게임이에요. 술래에게 잡히면 내가 술래가 돼요. 끝났을 때 술래였던 시간이 짧을수록 높은 등수예요.',['대시는 위급할 때를 위해 아껴 두세요. 술래가 가까이 붙었을 때 쓰면 제일 좋아요','장애물을 사이에 두고 빙글빙글 돌면 술래가 잘 못 잡아요','술래가 되면 덫을 길목에 놓아 두세요. 몽둥이는 바로 앞에서 휘둘러야 맞아요','끝나기 직전에 술래가 되지 않는 게 가장 중요해요']],
 ['jump','🗼 점프 타워','발판을 밟고 위로 올라가 꼭대기에 먼저 닿으면 이겨요. 떨어져도 다시 올라가면 돼요.',['점프 버튼을 길게 누를수록 높이 뛰어요. 가까운 발판은 짧게 톡!','아이템 상자는 꼭 먹어요. 스프링 신발은 겹쳐 먹을수록 더 높이 뛰어요','옆 발판이 움직일 때는 내려오는 순간을 노려 타요','경쟁전은 제한 시간이 있어요. 마스터·프로는 27초 안이면 큰 가산점!']],
 ['race','🏎 모찌 카트','트랙을 정해진 바퀴만큼 돌아 먼저 들어오면 이겨요.',['커브 앞에서 드리프트를 하면 부스터 게이지가 차요. 게이지가 차면 꼭 부스터를 쓰세요','벽에 부딪히면 많이 느려져요. 안쪽 길로 짧게 도는 연습을 해요','아이템은 뒤에 있을 때 쓰면 역전할 수 있어요','1등이 2등보다 멀리 앞서면 경쟁전 가산점이 있어요']],
 ['balloon','🎈 물풍선 전쟁','물풍선을 던져서 상대를 맞히는 게임이에요. 하트 3개가 다 없어지면 탈락, 마지막까지 남으면 우승!',['물풍선은 멀리 가서 터지면서 주변까지 적셔요. 상대 발밑을 노리세요','나무 상자 뒤에 숨으면 물풍선을 막아요','30초마다 아이템이 떨어져요: ❤️ 하트 · 👟 신발 · 🎈 거대 물풍선 · 🫧 방패 · 🎯 쌍둥이','맞으면 잠깐 무적이에요. 그때 과감하게 공격하세요']],
 ['wall','🧱 모찌 벽 통과','다가오는 벽의 구멍과 같은 모양 · 같은 줄로 바꿔서 통과해요. 하트가 다 없어지면 끝나요.',['왼쪽 위에 다음 벽이 보여요. 미리 준비하세요','연속으로 통과할수록 점수가 ×2 ×3 ×4 로 올라가요','닿기 직전에 바꾸면 「아슬아슬!」 보너스','구멍 속 아이템: 🛡️ 방패 · 🐢 느리게 · ❤️ 하트','1000점마다 별가루 1개!']],
 ['rhythm','🎵 리듬 모찌','떨어지는 음표가 판정선에 닿을 때 그 줄을 눌러요. 맞히면 그 음이 소리 나서 노래가 연주돼요.',['처음엔 「쉬움 · 느리게」로 곡을 익혀요','콤보가 끊기지 않게 정확함보다 박자를 먼저 맞춰요','가사 읽기를 켜면 가사를 읽어 줘요','클래식 탭에 아주 어려운 곡(왕벌의 비행 등)이 있어요']],
 ['run','🏃 모찌 런 3D','달리고 뛰어서 골인 문까지 가요. 코인을 모으면 점수가 올라가요.',['톡톡이(초록)는 위에서 밟으면 쓰러져요. 빨간 가시공은 밟으면 아파요','점프 버튼을 오래 누르면 더 높이 뛰어요','스프링을 밟으면 아주 높이 올라가요 — 위에 코인이 많아요','깃발을 지나면 체크포인트예요. 떨어져도 거기서 다시 시작해요']],
 ['word','💬 단어 릴레이','키워드가 나오면 차례대로 그 키워드에 맞는 단어를 채팅으로 써요. 5초 안에 못 쓰면 탈락!',['내 차례가 오기 전에 미리 단어를 써 둬도 돼요','남들이 잘 안 쓰는 단어를 하나 아껴 두세요','이미 나온 단어는 안 돼요. 틀리면 시간 안에 다시 쓰면 돼요']],
 ['duel','⚔️ 모찌 결투','무기를 골라 상대를 쓰러뜨리는 게임이에요.',['칼은 막기로 상대 공격을 막을 수 있어요. 막고 바로 반격!','총·활은 거리를 두고 싸우는 게 유리해요','공격 버튼은 가장 가까운 상대를 자동으로 노려요']],
 ['hide','🙈 숨바꼭질','도망자는 가구로 변신해서 숨고, 술래는 진짜 모찌를 찾아요.',['방에 원래 있을 법한 가구로 변신하면 잘 안 들켜요','술래는 진짜 가구를 치면 잠깐 멈추니 함부로 치지 마세요','움직이면 들키기 쉬워요. 숨었으면 가만히!']],
 ['bg','🪂 모찌 서바이벌','하늘에서 뛰어내려 무기를 줍고 마지막까지 살아남는 게임이에요.',['내리자마자 가까운 건물에서 총과 헬멧·조끼를 챙겨요','하얀 원 안으로 미리 이동하세요. 원 밖에 있으면 체력이 줄어요','높은 곳이나 엄폐물 뒤에서 싸우면 유리해요']],
 ['oneblock','🟩 원블록','하늘에 블록 하나! 캐면 계속 새 블록이 나와요. 블록을 모아 섬을 넓히고 살아남아요.',['처음엔 나무를 모아 제작대 → 나무 곡괭이를 만들어요','밤과 어두운 곳에는 몬스터가 나와요. 횃불을 많이 놓아요','보스를 잡으면 나오는 귀환권을 쓰면 원블록으로 바로 돌아와요','활은 꾹 눌러 당겼다가 손을 떼면 세게 쏴요','같이 하기에서는 방장이 먼저 보스방에 들어가야 친구들도 같이 들어가요','무지개 블록 9개 → 응축된 무지개 → 무지개 장비!','앞에 보이는 큰 섬은 식량의 마을! 촌장에게 말을 걸면 퀘스트를 줘요','역병의 모찌에게 맞으면 독에 걸려요. 역병의 왕의 가스는 바닥 표시를 보고 피해요','물약은 제작대에서도 만들어요: 물병 + 재료 (설탕 → 신속, 거미 눈 → 독 …)','아이스 섬은 마을과 정반대쪽, 원블록에서 100칸 거리에 있어요. 섬 가운데 포탈에 보스가 있어요','보스방에서는 대시로 굴러서 피할 수 있어요']],
 ['comp','🏆 경쟁전','랜덤 게임 2개를 연달아 해서 포인트를 모아 랭크를 올려요.',['시작 화면에서 「나중에 하기」를 누르면 포인트가 안 깎여요','게임 중간에 나가면 진 걸로 쳐요','자세한 규칙은 조작법 → 「⚔️ 경쟁전」에서 봐요']]];
G.showTips=function(sel){const cur=sel||GTIPS[0][0],g=GTIPS.find(t=>t[0]===cur)||GTIPS[0],ctl=GHELP[g[0]];
 openPanel('gtips','🎮 게임 팁',`<div class="lrbtns" style="margin:0 0 8px;display:flex;flex-wrap:wrap;gap:5px">${GTIPS.map(t=>`<button class="pb${t[0]===g[0]?' main':''}" data-gt="${t[0]}" style="padding:5px 8px;font-size:12px">${t[1]}</button>`).join('')}</div>
 <div class="txt" style="white-space:normal;line-height:1.6"><b style="font-size:16px">${g[1]}</b><br><b>어떤 게임?</b><br>${g[2]}<br><br><b>꿀팁</b><br>${g[3].map(x=>'• '+x).join('<br>')}${ctl?`<br><br><b>조작</b><br>${esc(ctl[1]).replace(/\n/g,'<br>')}`:''}</div>
 <div class="btns"><button class="pb" id="gtBack">조작법으로</button><button class="pb main" data-close>확인</button></div>`,p=>{p.querySelectorAll('[data-gt]').forEach(b=>b.onclick=()=>G.showTips(b.dataset.gt));p.querySelector('#gtBack').onclick=()=>{closePanel();G.showHelp()}})};
const CLS2G={inbg:'bg',inkart:'race',inrace:'race',intag:'tag',injump:'jump',incurl:'curl',inballoon:'balloon',inpush:'push',inmg:'mugung',inwl:'wall',ints:'timestop',indraw:'draw',inwd:'word',inrn:'run',inrhythm:'rhythm',inob:'oneblock',in3d:'castle'};
G.on('enterGame',id=>{G.curGame=id;try{if(G.netMode&&G.netMode()==='ws'){const a=G.account&&!G.guest&&G.account.key?{id:G.account.id,key:G.account.key}:{};api0('/api/play',{g:id,...a},15000).catch(()=>{})}}catch(e){}});
function curGameOf(){const c=$('app').className;for(const [k,v] of Object.entries(CLS2G))if(new RegExp('\\b'+k+'\\b').test(c))return v;if(/\bing2\b/.test(c))return G.curGame;return null}
G.gameHelp=()=>{const g=curGameOf(),h=g&&GHELP[g];if(!h)return false;showDialog(h[0]+' · 조작법',h[1],[{label:'알겠어요',main:true}]);return true};
function helpCard(g){const h=GHELP[g];if(!h)return;let el=$('ghelp');if(!el){el=document.createElement('div');el.id='ghelp';el.className='glass';$('app').appendChild(el)}
 el.innerHTML=`<b>${esc(h[0])} · 조작법</b><p></p><div><button class="pb main" id="ghOk">알겠어요</button><small>게임 메뉴의 「조작법」에서 다시 볼 수 있어요</small></div>`;el.querySelector('p').textContent=h[1];el.classList.add('on');
 const off=()=>{el.classList.remove('on');clearTimeout(el._t)};el.querySelector('#ghOk').onclick=off;clearTimeout(el._t);el._t=setTimeout(off,14000)}
{let prev=null;new MutationObserver(()=>{const g=curGameOf();if(g&&g!==prev&&g!=='castle'){let seen=false;try{seen=localStorage.getItem('mochi_gh_'+g)==='1';if(!seen)localStorage.setItem('mochi_gh_'+g,'1')}catch(e){}if(!seen)setTimeout(()=>{if(curGameOf()===g)helpCard(g)},700)}if(!g){const el=$('ghelp');if(el)el.classList.remove('on')}prev=g}).observe($('app'),{attributes:true,attributeFilter:['class']})}
// ---------------- 업데이트 알림: 새 버전이면 광장에 들어왔을 때 한 번만 보여 줘요 ----------------
const UPD={v:'2026-12-24b',title:'새 소식이 있어요!',items:[
 ['원블록: 크리에이티브는 빈 가방으로 시작','크리에이티브 모드로 새 월드를 만들면 이제 가방이 비어 있어요. 「모든 아이템」에서 필요한 걸 눌러 꺼내 써요'],
 ['모찌 런 3D가 생겼어요!','테트리스가 없어지고, 같은 하늘색 포탈에 3D 달리기 게임이 들어왔어요. 모찌가 되어 코인을 모으고, 톡톡이를 밟고, 가시를 피해 골인 문까지 달려요! 스프링 · 체크포인트 · 최고 기록 · 순위표 · 마스터리 별이 있어요. (테트리스 기록과 별은 없어졌어요)'],
 ['원블록: 모찌 팁 책','원블록을 시작하면 「모찌 팁 책」을 한 권 줘요! 손에 들고 누르면 열려요. 어떤 칼이 좋은지, 방어구 재료, 철·다이아몬드 얻는 법, 마법과 모루 쓰는 법이 들어 있어요. 잃어버리면 책 한 권으로 다시 만들 수 있어요'],
 ['원블록: 모루가 마인크래프트처럼','마법이 걸린 책을 왼쪽에 놓아도 장비와 합쳐져요. 책끼리 합치면 마법이 모이고, 같은 마법은 한 단계 올라가요. 합칠 수 없을 땐 이유도 알려 줘요'],
 ['원블록: 새로 만든 섬 20개를 없앴어요','하늘의 섬 20개와 거기서 나오던 구름 조각 · 공허 조각을 없앴어요. 이미 만든 월드에서는 접속하면 그 섬들이 사라져요 (원래 있던 섬들은 그대로예요)'],
 ['원블록: 덜 느리게','멀리 있는 땅은 조금 덜 그리고, 뒤쪽 땅은 안 그려서 훨씬 가벼워졌어요'],
 ['원블록: 섬 탐험 도감 · 섬 이동 포탈','화면 위 「도감」 버튼에서 섬마다 가 보기 · 보스 · 상자 3개 도장을 모아요! 섬을 다 채우면 에메랄드와 경험치 병, 여덟 섬을 모두 채우면 탐험가 훈장을 받아요. 가 본 섬에는 돌벽돌 포탈이 생겨요 — 가운데 다이아 블록을 밟으면 가 본 섬으로 바로 가요 (같이 하기는 방장만)'],
 ['원블록: 프리즘 군주 도전 모드','프리즘 군주를 이긴 뒤에도 또 싸울 수 있어요! 이기면 프리즘 파편 3개를 주고, 파편 3개 + 에메랄드 1개로 별 핵을 다시 만들어요. 도전할수록(최대 6단계) 체력과 공격이 세지고 보상도 늘어요'],
 ['모찌 카트: 새 코스 3개','정글 유적 순환로(보통) · 산호 바다 순환 도로(어려움) · 달빛 오로라 고원(쉬움)이 생겼어요'],
 ['술래잡기: 얼음 연못 맵 · 방패','로비에서 맵을 고를 수 있어요! 얼음 연못은 바닥이 미끄러워요. 술래가 아닌 사람은 덫 대신 방패 버튼으로 잠깐 술래를 막아요'],
 ['원블록: 별조각 · 프리즘 군주','파이어·사막·번개·정글·산호·달빛 섬의 보스를 쓰러트리면 별조각이 나와요! 여섯 개를 모아 제작대에서 「별 핵」을 만들고, 넓은 땅에서 손에 들고 쓰면 중간 보스 프리즘 군주가 나타나요. 체력이 줄면 빛깔(공격)이 바뀌고, 많이 줄면 모든 빛이 한꺼번에 나와요. 이기면 별빛 왕관과 별빛 검을 줘요. 이미 보스를 잡은 월드는 섬 밖에서 별조각을 챙겨 줘요.'],
 ['원블록: 정글 섬 · 산호 섬 · 달빛 섬','아주 멀리 새 섬 3개가 더 생겼어요! 세 섬 모두 가운데에 하늘 끝까지 닿는 빛기둥이 있어요. 정글 섬은 덩굴 모찌와 나무왕, 산호 섬은 해파리 모찌와 바다 수호자, 달빛 섬은 그림자 모찌와 달빛 여왕이 지켜요. 몬스터를 모두 잡고 가운데 신전·마당에 들어가 보스를 물리치면 새 왕관과 귀환권을 줘요. 비취·진주·달 조각으로 새 도구와 갑옷도 만들 수 있고, 같은 갑옷 4개를 입으면 섬의 나쁜 효과를 막아요.'],
 ['🔥 라이벌 알림','누가 내 기록을 넘으면 알림함으로 알려 줘요! 순위표 아래에는 내 바로 위 라이벌이 나와요. 「도전하기」를 누르면 목표로 저장돼서, 게임이 끝날 때마다 얼마나 남았는지 알려 줘요.'],
 ['⭐ 마스터리 별','점프 타워 · 서바이벌 · 모찌 런 · 원블록 · 물풍선 전쟁 · 결투에 별 1~5개 목표가 생겼어요. 순위표에서 내 별과 다음 목표를 볼 수 있고, 새 별을 얻을 때마다 코인을 받아요.'],
 ['원블록: 사막 섬 · 번개 섬','아주 멀리(약 240~270칸)에 새 섬 2개가 생겼어요! 두 섬 가운데에는 하늘 높이 닿는 빛기둥이 있어서 다른 섬에서도 보여요. 사막 섬은 미라와 파라오, 번개 섬은 번개 모찌와 번개 군주가 있어요. 보물 상자와 새 장비도 찾아보세요.'],
 ['원블록: 하늘 128칸 · 날기','건물을 128칸 높이까지 지을 수 있어요! 크리에이티브에서는 점프를 두 번 누르면 마인크래프트처럼 날 수 있어요 (점프=위로, 웅크리기=아래로).'],
 ['원블록: 곡식 마을이 작아졌어요','곡식 마을 섬을 반으로 줄였어요. 마을 안(집 · 밭 · 포탈)은 그대로예요.'],
 ['원블록: 보스전 렉 줄이기','보스방에 들어가고 나올 때 멈칫하던 걸 줄였어요. 보스방은 보스마다 따로 한 번만 만들어서 계속 써요.'],
 ['원블록: 파이어 섬 🔥','원블록에서 약 100칸 떨어진 곳에 불타는 파이어 섬이 생겼어요! 섬에 내리면 화산 도깨비 6마리가 불덩이를 던져요. 흑요석 금고 속 보물 상자(다이아몬드 곡괭이나 TNT로 열어요)와 불씨 광석도 찾아보세요.'],
 ['원블록: 화염 거인 👹','화산 꼭대기 분화구의 불꽃 포탈로 들어가면 보스방! 화염 숨결 · 운석(바닥이 8초 동안 타올라요) · 불기둥을 대시로 피하세요. 체력이 절반이 되면 화를 내며 도깨비를 불러요.'],
 ['원블록: 불씨 장비 · 화염 지팡이 · 불꽃 고추','불씨 조각으로 불씨 도구와 갑옷을 만들어요 (2개 입으면 불이 금방 꺼지고, 4개면 불에 타지 않아요). 화염 지팡이는 화살 없이 몬스터를 태우는 불덩이를 쏴요. 불꽃 고추를 먹으면 잠깐 화염 저항!'],
 ['✨ 별가루 200개 선물!','12월 26일까지 가입한 모든 모찌에게 별가루 200개를 드려요. 이미 가입한 모찌도 받아요! 알림함을 확인해 보세요.'],
 ['친구 기능을 없앴어요','위쪽 「친구」 버튼과 친구 신청 · 친구 목록을 없앴어요. 같이 하기 · 관전하기 · 선물 보내기 · 친구 고스트는 닉네임으로 그대로 할 수 있어요.'],
 ['설정: 화면 방향 바꾸기','설정의 「지도」 버튼 자리에 「화면 방향」 버튼이 생겼어요. 누를 때마다 자동 → 가로 → 세로로 바뀌어요. 폰을 세워 들고도 가로 화면으로 할 수 있어요.'],
 ['음성 채팅을 없앴어요','잘 쓰지 않는 음성 채팅 기능을 없앴어요. 친구 신청 · 친구 목록은 그대로 쓸 수 있어요.'],
 ['원블록: 아이스 섬이 마을 반대쪽으로','아이스 섬이 원블록에서 100칸 거리, 마을과 정반대쪽으로 옮겨졌어요. 원블록에서 뒤를 돌아보면 보여요! (월드가 통째로 옮겨져도 지은 것 · 상자 · 침대는 그대로예요)'],
 ['원블록: 마을이 더 가까워졌어요','식량의 마을이 시작 자리에서 50칸 거리로 가까워졌어요. 예전 마을 자리는 치워지고 새 자리에 마을이 다시 생겨요 (끝낸 퀘스트는 그대로예요).'],
 ['원블록: 모찌 촌장','식량의 마을 촌장 집 앞에 모찌 촌장님이 생겼어요 (하얀 수염 · 밀짚모자 · 지팡이). 가까이 가면 「💬 촌장과 대화」 버튼이 나와요.'],
 ['친구 서버: 던진 물건 주고받기','친구 서버에서 던진 물건(Q 키 · 던지기 칸)이 모두에게 보이고, 먼저 주운 사람이 가져가요.'],
 ['원블록 친구 서버: 내 서버처럼','친구 서버에서도 쉬운 건축(바닥 · 벽 · 선)으로 한 번에 수백 칸을 놓을 수 있어요. 친구도 촌장의 퀘스트를 받고 마을 버튼을 밟을 수 있어요.'],
 ['원블록: 식량의 마을 🌾','시작하면 앞쪽에 커다란 섬이 생겼어요! 촌장 집 · 대장간 · 집 두 채가 있는 식량의 마을이에요. 촌장에게 말을 걸어 보세요.'],
 ['역병의 모찌 · 역병의 왕','마을 가운데 버튼을 밟으면 포탈에서 역병의 모찌 10마리가 나와요 (맞으면 독). 다 잡으면 역병의 왕이 나타나요: 독가스 · 멀미 가스 · 부하 소환! 물리치면 황금 당근 64개.'],
 ['물약을 제작대에서도','물병 + 재료로 제작대에서 물약을 만들 수 있어요 (설탕 → 신속, 반짝이는 수박 → 치유 …). 물병 + 레드스톤 = 길게, + 발광석 가루 = II, + 화약 = 던지는 물약.'],
 ['원블록 화면이 더 밝고 선명해졌어요','너무 어둡던 색을 밝게 하고 채도를 올렸어요. 아이스 섬은 마을 뒤쪽 더 먼 곳으로 옮겼어요.'],
 ['원블록 크리에이티브: 재료도 무한','크리에이티브에서는 막대기·재료 같은 쌓을 수 있는 아이템도 무한(∞)이고, 제작대에서 만들어도 재료가 줄지 않아요. 결과 칸을 두 번 누르면 한 번에 많이 만들어요.'],
 ['원블록: 크리에이티브 ↔ 서바이벌','크리에이티브 월드에서 아래쪽 버튼으로 크리에이티브와 서바이벌을 마음대로 바꿀 수 있어요. 서바이벌로 바꾸면 블록을 모아서 쓰고 다치고 배고파져요.'],
 ['리듬 모찌: 가사 읽기 고침','이제 내가 음표를 칠 때, 그 음표의 글자를 그 순간에 읽어요. 음이 높으면 목소리도 높고, 음이 길면 길게 읽어요. 못 치면 읽지 않아요.'],
 ['👀 관전 게임 추가','이제 술래잡기 · 물풍선 전쟁 · 모찌 결투도 관전할 수 있어요! (메뉴 → 관전하기) 관전 중에는 「다른 사람 ▶」으로 보고 싶은 친구를 바꿀 수 있어요.'],
 ['원블록: 활 당기기 🏹','활과 아이스 보우를 꾹 누르면 당기고(최대 1초), 손을 떼면 쏴요. 많이 당길수록 멀리 · 세게 날아가요. 톡 누르면 약하게 바로 쏴요.'],
 ['원블록: 보스방','보스방은 하나예요! 같이 하기에서는 방장이 먼저 들어가면 포탈을 탄 친구들도 같은 방에서 같이 싸워요. 보스를 잡으면 귀환권이 사람 수만큼 나와요. 보스의 공격 표시도 더 잘 보이게 바꿨어요.'],
 ['원블록: 가방','가방 칸이 커졌어요. 새 도구는 같은 것끼리 한 칸에 16개까지 쌓여요. 황금 당근은 배고픔 4칸을 채워요.'],
 ['원블록','럭키 블록에서 황금 당근이 나와요! 보스방 대시를 해도 이제 화면이 돌지 않아요.'],
 ['경쟁전 강등','이제 경쟁전 포인트가 0 아래로 내려가면 아래 랭크로 떨어져요. 예: 골드 1점에서 5점 깎이면 실버 296점. 브론즈는 0에서 멈추고, 프로는 게임으로는 떨어지지 않아요.'],
 ['원블록: 아이스 섬 ❄️','원블록 시작하면 저 멀리(약 100칸) 눈 덮인 아이스 섬이 보여요! 빙하 속 보물 상자(다이아몬드 곡괭이로 캐거나 TNT로 날려요), 아이스 엘프 5명, 가운데 포탈이 있어요. 엘프의 아이스 애로우에 맞으면 공격 속도 · 이동 속도 · 공격력 중 하나가 잠깐 떨어져요.'],
 ['원블록: 아이스 엘프들의 왕 👑','섬 가운데 포탈로 들어가면 보스방! 얼음 화살 · 얼음창(미끄러운 얼음) · 서리 폭풍을 피하세요. 보스방에서는 「대시」 버튼(키보드 X)으로 옆으로 굴러 피할 수 있어요. 잡으면 얼음 조각 5~10개 · 왕의 머리 · 귀환권!'],
 ['원블록: 새 장비','얼음 조각으로 얼음 장비와 아이스 보우(화살 필요 없음 · 안 닳음)를, 무지개 블록 9개로 만든 「응축된 무지개」로 무지개 장비를 만들어요. 무지개 장비를 다 입으면 조금 빨라져요.'],
 ['💰 코인 교환소','상점(카트 차고)에 「💰 코인 교환소」가 생겼어요! 남는 코인으로 별가루(하루 5번) · 스킨 진화 +150(하루 5번) · 시즌 패스 1단계(하루 3번)로 바꾸거나, 코인 칭호(황금 손 모찌 · 모찌 재벌 · 백만 코인 클럽)를 살 수 있어요.'],
 ['게임 팁','설정 → 조작법 → 「🎮 게임 팁」에서 모든 게임의 방법과 꿀팁을 볼 수 있어요.'],
 ['경쟁전 실수 막기','경쟁전 시작 화면의 「그만두기」가 「나중에 하기」로 바뀌었어요. 누르면 포인트가 안 깎이고 다음에 같은 게임으로 이어서 해요. 그만두기는 한 번 더 물어봐요.'],
 ['리듬 모찌: 가사 읽기 · 어려운 곡','음표를 칠 때 그 글자를 읽어 줘요 (곡 고르는 화면의 「가사 읽기」). 어려운 곡 3개 추가: 터키 행진곡 · 산속 마왕의 궁전에서 · 왕벌의 비행 (클래식 탭).'],
 ['경쟁전 술래잡기 봇','경쟁전 술래잡기 봇 속도: 전설 +10% · 마스터 · 프로 +15%. 조작법 → 경쟁전에서 최근 바뀐 점도 볼 수 있어요.'],
 ['물풍선 아이템!','물풍선 전쟁에 30초마다 아이템이 하늘에서 떨어져요 (자리는 랜덤). ❤️ 하트 · 👟 헤르메스의 신발 · 🎈 거대 물풍선 · 🫧 물방울 방패 · 🎯 쌍둥이 물풍선! 그리고 이제 모든 물풍선 게임은 하트 3개로 시작해요.'],
 ['업데이트 5분 뒤에','업데이트 알림에서 「5분 뒤에 하기」를 누르면 5분 뒤에 다시 물어봐요.'],
 ['경쟁전 감점 바뀜','경쟁전은 한 게임에 최대 70점, 두 게임 합쳐 최대 140점까지 깎여요. 마스터 · 프로 점프 타워는 제한 시간 30초, 27초 안에 들어오면 큰 가산점이에요. 마스터부터 카트 봇 속도는 +20%예요.'],
 ['경쟁전 규칙 모음','설정 → 조작법 → 「⚔️ 경쟁전」에서 경쟁전 규칙, 랭크별 규칙, 봇이 얼마나 강해지는지 한눈에 볼 수 있어요.'],
 ['원블록에서도 진화 스킨','원블록 3인칭 시점에서 내 진화 스킨 효과가 보여요. 같이 하는 친구의 스킨과 진화 효과도 보여요.'],
 ['진화한 스킨이 게임 안에서도','스킨 진화(2단계 · 3단계) 효과가 이제 술래잡기 · 점프 타워 · 물풍선 · 결투 · 단어 릴레이 같은 게임 안에서도 보여요. 친구의 진화 스킨도 보여요.'],
 ['업데이트 소식','「좋아요!」를 누른 소식은 다음부터 다시 안 나오고, 새로 생긴 소식만 보여줘요.'],
 ['음성이 겹쳐 들리던 문제 고침','말하기 버튼을 빨리 여러 번 누르면 마이크가 두 개 켜져서 목소리가 두 겹(여러 명처럼)으로 갔어요. 이제 마이크는 하나만 켜요.'],
 ['스프링 신발 무제한 겹치기','점프 타워의 스프링 신발을 겹쳐 먹으면 이제 끝없이 더 높이 뛰어요.'],
 ['경쟁전 기록도 순위표에','이제 경쟁전에서 세운 기록(점프 타워 · 카트 · 술래잡기 · 물풍선 · 벽 통과 · 리듬)도 순위표에 들어가요.'],
 ['별가루 바뀜','벽 통과는 1000점마다 별가루 1개예요. 경쟁전에서 이겨도 이제 별가루는 안 줘요.'],
 ['전설부터 경쟁전이 매우 어려워져요','전설 · 마스터 · 프로는 지면 포인트가 2.5배 · 3배 · 3.5배 깎여요 (한 게임 최대 70점). 카트 봇은 전설 +25%, 마스터부터 +20% 빨라지고 실수를 거의 안 해요.'],
 ['음성이 덜 끊겨요','인터넷이 흔들려도 목소리가 덜 끊기게 조금 더 모아서 틀어요. 소리가 아예 안 나오면 알아서 다른 길로 바꿔서 틀어요.'],
 ['모찌 단어 릴레이!','수정 동굴의 라이어 자리에 새 게임! 키워드(예: 과일)가 나오면 차례대로 그 키워드의 단어를 채팅으로 써요. 5초 안에 못 쓰면 💥 탈락, 마지막까지 남으면 우승! 혼자(컴퓨터와) 또는 친구와 2~8명.'],
 ['벽 통과 별가루','모찌 벽 통과에서 1000점마다 별가루 1개를 받아요! 설정 → 조작법 → 「✨ 별가루 수급처」에서 별가루 받는 곳을 모두 볼 수 있어요.'],
 ['모찌 테트리스!','그림 맞히기 자리(하늘색 포탈)에 테트리스가 생겼어요. 보관 · 다음 블록 · 그림자 · 콤보 · 연속 테트리스까지! 혼자 하며 최고 기록에 도전해요. (경쟁전에는 없어요)'],
 ['벽 통과가 더 재밌어졌어요','3번째 벽부터 좌우로 움직여요. 연속 통과하면 점수 ×2 ×3 ×4, 닿기 직전에 바꾸면 아슬아슬 보너스! 구멍 속 아이템 🛡️ 방패 · 🐢 느리게 · ❤️ 하트. 10개마다 단계가 오르고 배경이 바뀌어요. 왼쪽 위에 다음 벽이 보여요.'],
 ['그림 맞히기는 빠졌어요','그 자리는 테트리스가 됐어요.'],
 ['음성 소리 고침','이제 아이폰 무음 모드에서도 친구 목소리가 큰 스피커로 나와요. 마이크는 🎤를 누르는 동안만 켜져요. 친구 창의 「🔔 소리 테스트」로 소리가 나는지 확인할 수 있어요.'],
 ['음성 채팅 고침','마이크가 막혀 있어도 친구 목소리는 들을 수 있어요. 친구 창에 서버 · 마이크 · 소리 상태가 보여요. 카카오톡 안에서 열었다면 「다른 브라우저로 열기」로 크롬이나 사파리에서 열어 주세요.'],
 ['벽 통과가 광장에!','서바이벌 옆 포탈이 모찌 벽 통과로 바뀌었어요. 수정 동굴에서도 그대로 할 수 있어요. 무궁화 꽃이 피었습니다는 빠졌어요 (경쟁전에서도).'],
 ['친구','위쪽 「친구」 버튼에서 닉네임으로 친구 신청을 하고, 받은 신청은 수락하거나 거절해요. 친구는 30명까지예요.'],
 ['음성 채팅','친구 창에서 음성 채팅을 켜면 왼쪽에 🎤 버튼이 생겨요. 누르는 동안만 친구에게 목소리가 들려요 (PC: V 키). 와이파이가 달라도 돼요! 친구끼리만 들리고, 친구마다 음소거할 수 있어요.'],
 ['벽 통과','구멍이 움직이는 벽이 없어졌어요. 벽 속도는 30% 빨라졌어요. 처음 6개 벽은 가운데로만 오고, 줄은 한 칸씩만 바뀌어요. 경쟁전에서도 하트가 항상 3개예요.'],
 ['빛기둥 크기','등장할 때 빛기둥이 캐릭터 크기에 맞춰 나와요. 모찌가 크면 빛기둥도 크고 굵게!'],
 ['모찌 벽 통과','수정 동굴 오른쪽 포탈! 다가오는 벽 구멍 모양대로 모찌를 동글 · 납작 · 길쭉 · 꼬마로 찌그러뜨려 통과해요. 최고 기록에 도전!'],
 ['자동 새로고침','이제 새 버전이 나오면 "업데이트가 되었어요!" 하고 저절로 새로고침돼요. 게임 중이면 게임이 끝난 뒤에 해요.'],
 ['에픽 · 전설 3단계','에픽과 전설 스킨은 3단계 모습이 스킨마다 달라졌어요! 불사조 날개, 행성 고리, 무지개 후광, 황제의 망토… 도감에서 미리 볼 수 있어요.'],
 ['경쟁전 저장 고침','경쟁전 결과가 가끔 저장되지 않던 문제를 고쳤어요. 인터넷이 느려도 다시 저장하고, 앱이 꺼져도 이어서 하거나 결과를 다시 보낼 수 있어요.'],
 ['술래잡기 1분','술래잡기 한 판이 2분에서 1분으로 짧아졌어요. 더 빠르고 짜릿하게!'],
 ['프리미엄 패스','프리미엄 패스는 이제 별가루 200개로 열어요. 이미 연 모찌는 그대로예요.'],
 ['새 디자인','창 · 버튼 · 탭 · 알림이 더 깔끔하고 고급스럽게 바뀌었어요. 픽셀 느낌은 그대로!'],
 ['칭호 등급','칭호에도 등급이 생겼어요. 전설은 금빛으로 반짝, 에픽은 보랏빛, 시즌 칭호는 얼음빛, 레어는 푸른빛 명판이에요.'],
 ['새 시즌 패스 화면','시즌 패스가 눈꽃 배너 · 레벨 길 · 보상 카드로 새로워졌어요. 받을 보상은 금빛으로 빛나요.']]};
G.UPD=UPD;
(function updWatch(){let shown=false;const seen=()=>{try{return localStorage.getItem('mochi_upd')===UPD.v}catch(e){return true}};
 const tick=()=>{if(shown||seen())return;const tut=$('tut');if(!G.started||G.scene!=='plaza'||panelKind||(tut&&tut.style.display!=='none'&&tut.offsetParent))return;
  shown=true;try{localStorage.setItem('mochi_upd',UPD.v)}catch(e){}
  // 「좋아요!」를 누른 소식은 다음부터 안 보여주고, 새로 생긴 소식만 보여줘요
  const old=updSeen(),items=UPD.items.filter(([a])=>!old.has(a));if(!items.length)return;
  openPanel('upd',UPD.title,`<p class="txt" style="opacity:.8;font-size:12px">${UPD.v} 업데이트 · 새 소식 ${items.length}개</p><div class="rcres">${items.map(([a,b])=>`<div class="q"><b style="color:#ffe08a">${esc(a)}</b><br><small>${esc(b)}</small></div>`).join('')}</div><div class="btns"><button class="pb main" id="updOk">좋아요!</button></div>`,p=>{p.querySelector('#updOk').onclick=()=>{const s=updSeen();for(const [a] of items)s.add(a);try{localStorage.setItem('mochi_upd_seen',JSON.stringify([...s].slice(-300)))}catch(e){}closePanel()}})};
 function updSeen(){try{const v=JSON.parse(localStorage.getItem('mochi_upd_seen')||'[]');return new Set(Array.isArray(v)?v:[])}catch(e){return new Set()}}
 setInterval(tick,2000)})();
try{G._t={pk:()=>panelKind,PLAZA:()=>PLAZA,NET:()=>NET,send:()=>netSend(true),Pp:()=>P,joy:()=>joy,blocked:(x,y)=>blocked(x,y,P.r)}}catch(e){}
try{G._t.openPlayers=()=>openPlayers()}catch(e){}

// ---- 자동 업데이트: 새 버전이 올라오면 '업데이트가 되었어요' 하고 새로고침 (게임 중이면 끝나고) ----
(()=>{const base=()=>{try{const h=location.hostname;if(/^https?:$/.test(location.protocol)&&(/\.onrender\.com$/.test(h)||window.__mochiLocal))return location.origin}catch(e){}return''};
 const U={want:'',told:false,shown:false,since:0,later:0,tm:0};G.upd=U;
 const safe=()=>{if(!G.started)return true;if(G.scene!=='plaza')return false;if(G.comp&&G.comp.on)return false;
  if(typeof panelKind!=='undefined'&&panelKind&&Date.now()-U.since<20000)return false;return true};
 function go(){try{save(true)}catch(e){}try{sessionStorage.setItem('mochi_rl',JSON.stringify({v:U.want,t:Date.now()}))}catch(e){}location.reload()}
 function tick(){if(!U.want||U.shown||Date.now()<U.later)return;if(!safe()){if(!U.told&&G.started&&G.scene!=='plaza'){U.told=true;try{toast('업데이트가 있어요! 게임이 끝나면 새로고침해요')}catch(e){}}return}
  U.shown=true;clearTimeout(U.tm);U.tm=setTimeout(go,3000);
  // 「5분 뒤에 하기」: 지금은 안 하고 5분 뒤에 다시 물어봐요 (계속 미룰 수 있어요)
  try{showDialog('업데이트가 되었어요!','새로운 모찌 미니게임으로 바꿀게요. 3초 뒤에 저절로 새로고침해요.',[{label:'지금 새로고침',main:true,fn:go},{label:'5분 뒤에 하기',fn:()=>{clearTimeout(U.tm);U.shown=false;U.later=Date.now()+300000;try{toast('5분 뒤에 다시 알려 줄게요')}catch(e){}}}])}catch(e){}}
 async function check(){const b=base();if(!b||U.want||!window.__build)return;try{const r=await fetch(b+'/api/ver',{cache:'no-store'});const j=await r.json();const v=j&&j.v;
  if(!v||v===window.__build)return;
  // 방금 이 버전으로 새로고침했는데도 옛날 버전이면 (캐시) 잠깐 기다려요
  try{const l=JSON.parse(sessionStorage.getItem('mochi_rl')||'null');if(l&&l.v===v&&Date.now()-l.t<120000)return}catch(e){}
  U.want=v;U.since=Date.now();tick()}catch(e){}}
 G.updCheck=check;setInterval(check,45000);setInterval(tick,1000);setTimeout(check,8000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});addEventListener('online',check);addEventListener('focus',check)})();
