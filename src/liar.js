
// =====================================================================
//  수정 동굴 · 모찌 라이어 — 한 명만 다른 단어를 받아요! 설명을 듣고 투표로 라이어를 잡아요
//  모두 같은 주제의 단어를 받지만, 라이어 한 명만 다른 단어예요 (라이어도 자기가 라이어인지 몰라요)
//  설명 → 자유 토론 → 투표 → 라이어가 잡히면 시민 단어 맞히기 (맞히면 라이어 역전승)
// =====================================================================
const Liar=(()=>{
const WORD_T=6,HINT_T=25,TALK_T=40,VOTE_T=25,REVEAL_T=5,GUESS_T=20;
// 주제 → 단어 → 컴퓨터가 쓰는 설명 3개
const CATS={
 '과일':{사과:['빨갛거나 초록색이에요','아삭아삭 씹혀요','나무에서 따요'],바나나:['노란색이에요','껍질을 벗겨 먹어요','원숭이가 좋아해요'],딸기:['씨가 겉에 붙어 있어요','케이크 위에 올려요','봄에 많이 나와요'],
  수박:['여름에 먹어요','겉은 초록 줄무늬예요','크고 무거워요'],포도:['송이로 달려 있어요','보라색이 많아요','알맹이가 동글동글해요'],귤:['겨울에 많이 먹어요','껍질이 잘 벗겨져요','주황색이에요']},
 '동물':{고양이:['수염이 있어요','혼자 있는 걸 좋아해요','높은 곳에 잘 올라가요'],강아지:['꼬리를 흔들어요','산책을 좋아해요','사람이랑 친해요'],토끼:['귀가 길어요','깡충깡충 뛰어요','당근을 좋아해요'],
  펭귄:['추운 곳에 살아요','뒤뚱뒤뚱 걸어요','날지 못하는 새예요'],사자:['갈기가 있어요','동물의 왕이래요','크게 울부짖어요'],코끼리:['코가 길어요','몸이 아주 커요','귀가 펄럭여요']},
 '음식':{피자:['조각으로 잘라 먹어요','치즈가 쭉 늘어나요','배달로 많이 시켜요'],라면:['뜨거운 물에 끓여요','면이 꼬불꼬불해요','국물이 있어요'],김밥:['소풍 때 먹어요','동그랗게 썰어요','김으로 말아요'],
  떡볶이:['빨갛고 매워요','쫄깃쫄깃해요','분식집에서 팔아요'],햄버거:['빵 사이에 끼워요','감자튀김이랑 먹어요','패티가 들어가요'],치킨:['바삭바삭해요','다리가 인기예요','콜라랑 먹어요']},
 '장소':{학교:['친구들이 많아요','종이 울려요','선생님이 있어요'],병원:['아플 때 가요','흰 옷 입은 사람이 있어요','주사를 맞기도 해요'],바다:['파도가 쳐요','모래가 있어요','물이 짜요'],
  놀이공원:['줄을 오래 서요','롤러코스터가 있어요','퍼레이드를 해요'],도서관:['조용히 해야 해요','책이 가득해요','빌려 갈 수 있어요'],영화관:['불을 꺼서 어두워요','팝콘을 먹어요','큰 화면이 있어요']},
 '물건':{우산:['비 올 때 써요','펴고 접어요','손잡이가 있어요'],시계:['똑딱똑딱 소리가 나요','시간을 알려줘요','바늘이 돌아가요'],안경:['눈 앞에 써요','잘 보이게 해줘요','렌즈가 있어요'],
  의자:['앉을 때 써요','다리가 네 개예요','책상이랑 같이 있어요'],가방:['물건을 넣어요','어깨에 메요','지퍼가 있어요'],연필:['깎아서 써요','지우개로 지워요','나무로 만들어요']},
 '탈것':{자동차:['바퀴가 네 개예요','운전대가 있어요','주유소에 가요'],비행기:['하늘을 날아요','공항에서 타요','날개가 있어요'],자전거:['페달을 밟아요','바퀴가 두 개예요','헬멧을 써요'],
  기차:['레일 위로 달려요','칸이 여러 개예요','역에서 타요'],배:['물 위에 떠요','항구에 있어요','멀미가 날 수 있어요'],버스:['정류장에서 기다려요','여러 명이 같이 타요','번호가 있어요']},
 '직업':{의사:['병을 고쳐요','흰 가운을 입어요','청진기를 써요'],경찰:['나쁜 사람을 잡아요','호루라기가 있어요','순찰차를 타요'],요리사:['맛있는 걸 만들어요','높은 모자를 써요','주방에서 일해요'],
  소방관:['불을 꺼요','빨간 차를 타요','사다리를 올라가요'],선생님:['가르쳐 줘요','칠판에 써요','숙제를 내줘요'],가수:['노래를 불러요','무대에 서요','마이크를 들어요']},
 '날씨·자연':{눈:['하얗고 차가워요','겨울에 와요','눈사람을 만들어요'],비:['우산이 필요해요','하늘에서 떨어져요','웅덩이가 생겨요'],무지개:['색깔이 일곱 개예요','비 온 뒤에 떠요','하늘에 걸려요'],
  번개:['번쩍 빛나요','천둥이랑 같이 와요','무서울 수 있어요'],바람:['눈에 안 보여요','연을 날려요','나뭇잎이 흔들려요'],해:['아침에 떠요','아주 뜨거워요','낮을 밝혀요']}};
// 어느 단어에나 맞는 애매한 설명 (컴퓨터가 가끔 써요)
const GEN={'과일':['달콤해요','시장에서 팔아요','디저트로 먹어요'],'동물':['털이 있어요','동물원에서 볼 수 있어요','귀여워요'],'음식':['맛있어요','친구랑 같이 먹어요','간식으로도 먹어요'],
 '장소':['사람들이 많이 가요','주말에 가기도 해요','넓어요'],'물건':['집에 하나쯤 있어요','매일 써요','가게에서 사요'],'탈것':['빨리 갈 수 있어요','여행 갈 때 타요','타려면 기다려야 해요'],
 '직업':['어른이 돼서 할 수 있어요','사람들을 도와줘요','열심히 일해요'],'날씨·자연':['하늘이랑 관련 있어요','계절에 따라 달라요','밖에 나가면 느껴요']};
const BODY=['#ffd9e8','#d9f0ff','#e8ffd9','#fff0c8','#eadcff','#ffe0c8','#d0fff4'];
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').trim().slice(0,24);
const cleanL=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&]/g,'').slice(0,90);
const norm=s=>String(s||'').normalize('NFC').replace(/\s+/g,'').toLowerCase();
const b64=s=>btoa(unescape(encodeURIComponent(s))),unb64=s=>{try{return decodeURIComponent(escape(atob(String(s||''))))}catch(e){return''}};
let ac=null;const snd=(f,d,type)=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(40,f*.7),t+(d||.1));g.gain.setValueAtTime(.05*((G.settings.sv==null?100:G.settings.sv)/100),t);g.gain.exponentialRampToValueAtTime(.001,t+(d||.1));o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+(d||.1)+.02)}catch(e){}};
const now=()=>performance.now()/1000;
let actSig='',running=false,S=null,raf=0,last=0,cv,cx,VW=0,VH=0,resShown=false,R=null,lastSig='',area={x:0,y:0,w:0,h:0};
const MP={seq:0,act:{},seen:{},sendT:0};

// ---------------- 상태 ----------------
function newGame(ids,names,looks,rng){const cats=Object.keys(CATS),cat=cats[Math.floor(rng()*cats.length)],ws=Object.keys(CATS[cat]);
 const ci=Math.floor(rng()*ws.length);let li=Math.floor(rng()*(ws.length-1));if(li>=ci)li++;
 const liar=ids[Math.floor(rng()*ids.length)],words={};for(const id of ids)words[id]=id===liar?ws[li]:ws[ci];
 const start=Math.floor(rng()*ids.length),ord=[...ids.slice(start),...ids.slice(0,start)];
 return{ord,nm:names,look:looks,cat,words,liar,ph:'wait',t:3,turn:0,round:1,rounds:ids.length<=4?2:1,hints:[],chat:[],cn:0,voted:{},votes:{},acc:null,opts:[],gs:null,win:null,ready:{},q:0,bot:{},done:false}}
const me=()=>R?R.me:'me';
const nameOf=id=>S&&S.nm[id]||'모찌';
const isBot=id=>/^b\d$/.test(id);
const citizenWord=()=>{for(const id of S.ord)if(id!==S.liar)return S.words[id];const ws=Object.keys(CATS[S.cat]);return ws.find(w=>w!==S.words[S.liar])};
function sys(t){S.chat.push(['',t,'sys',++S.cn]);S.chat=S.chat.slice(-30)}

// ---------------- 방장 진행 ----------------
function setPh(ph,t){S.ph=ph;S.t=t;S.bot={};MP.sendT=0;if(ph==='hint'||ph==='vote')snd(660,.2);if(ph==='talk')snd(520,.2);if(ph==='end')snd(880,.4)}
function speaker(){return S.ord[S.turn]}
function addHint(id,text){if(S.ph!=='hint'||speaker()!==id)return;let tx=clean(text).slice(0,24);const w=S.words[id];
 if(w&&norm(tx).includes(norm(w)))tx='(단어를 말해서 가렸어요)';if(!tx)tx='(말 없음)';S.hints.push([id,tx,S.round]);snd(760,.08);nextTurn()}
function nextTurn(){S.turn++;if(S.turn>=S.ord.length){S.turn=0;S.round++;if(S.round>S.rounds){setPh('talk',TALK_T);sys('설명 끝! 누가 라이어 같은지 이야기해요');return}sys(`${S.round}바퀴째 설명이에요`)}S.t=HINT_T;S.bot={};MP.sendT=0}
function addChat(id,text){if(!(S.ph==='talk'||S.ph==='vote'||S.ph==='end'))return;const tx=clean(text).slice(0,40);if(!tx)return;
 const w=S.words[id];S.chat.push([id,w&&norm(tx).includes(norm(w))&&S.ph!=='end'?tx.split(w).join('○○'):tx,'',++S.cn]);S.chat=S.chat.slice(-30);MP.sendT=0}
function vote(id,tg){if(S.ph!=='vote'||S.voted[id]||!S.ord.includes(tg)||tg===id||!S.ord.includes(id))return;S.votes[id]=tg;S.voted[id]=1;snd(600,.06);MP.sendT=0;
 if(S.ord.every(x=>S.voted[x]))tally()}
function tally(){const cnt={};for(const k in S.votes)if(S.ord.includes(k))cnt[S.votes[k]]=(cnt[S.votes[k]]||0)+1;
 let best=null,bn=0,tie=false;for(const id of S.ord){const n=cnt[id]||0;if(n>bn){best=id;bn=n;tie=false}else if(n===bn&&n>0)tie=true}
 S.acc=tie||!best?null:best;setPh('reveal',REVEAL_T);sys(S.acc?`${nameOf(S.acc)}님이 ${bn}표로 지목됐어요!`:'표가 똑같이 나뉘어서 아무도 지목하지 못했어요');snd(300,.4,'sawtooth')}
function afterReveal(){if(S.acc&&S.acc===S.liar){const ws=Object.keys(CATS[S.cat]).filter(w=>w!==S.words[S.liar]);for(let i=ws.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ws[i],ws[j]]=[ws[j],ws[i]]}
  S.opts=ws;setPh('guess',GUESS_T);sys(`${nameOf(S.liar)}님이 라이어였어요! 마지막 기회: 시민의 단어를 맞히면 라이어가 이겨요`)}
 else{S.win='liar';setPh('end',0);sys(S.acc?`${nameOf(S.acc)}님은 시민이었어요… 라이어는 ${nameOf(S.liar)}님! 라이어 승리`:`라이어는 ${nameOf(S.liar)}님이었어요! 라이어 승리`)}}
function guess(id,w){if(S.ph!=='guess'||id!==S.liar||!S.opts.includes(w))return;S.gs=w;const ok=w===citizenWord();S.win=ok?'liar':'citizen';setPh('end',0);
 sys(ok?`"${w}" 정답! 라이어 역전승!`:`"${w}"… 틀렸어요! 시민 단어는 "${citizenWord()}" · 시민 승리`)}
function hostStep(dt){if(S.ph==='end')return;S.t-=dt;const B=S.bot;
 if(S.ph==='wait'){if(S.t<=0){setPh('word',WORD_T);sys(`주제는 "${S.cat}"! 내 단어를 확인해요`)}return}
 if(S.ph==='word'){if(S.t<=0){S.turn=0;S.round=1;setPh('hint',HINT_T);sys(`${nameOf(speaker())}님부터 차례로 단어를 설명해요`)}return}
 if(S.ph==='hint'){const sp=speaker();if(isBot(sp)){if(B.at==null)B.at=HINT_T-(2.5+Math.random()*3.5);if(S.t<=B.at)addHint(sp,botHint(sp))}else if(S.t<=0){S.hints.push([sp,'(시간 초과)',S.round]);nextTurn()}return}
 if(S.ph==='talk'){botTalk(dt);const hum=S.ord.filter(x=>!isBot(x));if(S.t<=0||hum.length&&hum.every(x=>S.ready[x])){setPh('vote',VOTE_T);sys('투표 시간! 라이어 같은 사람을 골라요')}return}
 if(S.ph==='vote'){for(const id of S.ord)if(isBot(id)&&!S.voted[id]){if(B[id]==null)B[id]=VOTE_T-(2+Math.random()*9);if(S.t<=B[id])vote(id,botVote(id))}if(S.t<=0&&S.ph==='vote')tally();return}
 if(S.ph==='reveal'){if(S.t<=0)afterReveal();return}
 if(S.ph==='guess'){if(isBot(S.liar)){if(B.g==null)B.g=GUESS_T-(3+Math.random()*4);if(S.t<=B.g){const cw=citizenWord();guess(S.liar,Math.random()<.45?cw:S.opts.filter(w=>w!==cw)[Math.floor(Math.random()*(S.opts.length-1))])}}
  if(S.t<=0&&S.ph==='guess'){S.win='citizen';setPh('end',0);sys(`시간 끝! 시민 단어는 "${citizenWord()}" · 시민 승리`)}}}

// ---------------- 컴퓨터 ----------------
function botHint(id){const w=S.words[id],own=CATS[S.cat][w].filter(h=>!S.hints.some(x=>x[1]===h)),gen=GEN[S.cat].filter(h=>!S.hints.some(x=>x[1]===h));
 const useGen=gen.length&&(Math.random()<(id===S.liar?.4:.2)||!own.length);const pool=useGen?gen:own.length?own:CATS[S.cat][w];return pool[Math.floor(Math.random()*pool.length)]}
function suspicion(by){const w=S.words[by],mine=CATS[S.cat][w],out={};
 const keys=mine.join(' ').split(/\s+/).filter(t=>t.length>=2).map(t=>t.slice(0,2));
 for(const id of S.ord){if(id===by)continue;let s=Math.random()*.8;for(const [hid,h] of S.hints){if(hid!==id)continue;
   if(mine.includes(h))s-=1;else if(GEN[S.cat].includes(h))s+=.15;else if(Object.values(CATS[S.cat]).some(l=>l.includes(h)))s+=Math.random()<.75?2:0;
   else if(/^\(/.test(h))s+=.6;else{const hit=keys.filter(k=>h.includes(k)).length;s+=hit?-.5*hit:.45}}out[id]=s}return out}
function botVote(id){const s=suspicion(id);let best=null,bs=-1e9;for(const k in s)if(s[k]>bs){bs=s[k];best=k}return best}
function botTalk(dt){const B=S.bot;for(const id of S.ord){if(!isBot(id))continue;if(B['c'+id]==null)B['c'+id]=TALK_T-(3+Math.random()*16);if(B['c'+id]!==-99&&S.t<=B['c'+id]){B['c'+id]=-99;
  const s=suspicion(id),sus=Object.keys(s).sort((a,b)=>s[b]-s[a])[0],n=nameOf(sus);
  const L=[`${n}님 설명이 좀 이상했어요`,`저는 ${n}님이 수상해요`,`음… ${n}님 말이 좀 애매했어요`,'다들 비슷했는데… 어렵네요','제 설명은 확실해요!',`${n}님, 진짜 같은 단어 맞아요?`];
  S.chat.push([id,L[Math.floor(Math.random()*L.length)],'',++S.cn]);S.chat=S.chat.slice(-30);MP.sendT=0}}}

// ---------------- 온라인 ----------------
function snap(){return{h:1,q:++S.q,ph:S.ph,t:Math.round(S.t*10)/10,or:S.ord,nm:S.nm,lk:S.look,c:S.cat,tu:S.turn,ro:S.round,rs:S.rounds,hi:S.hints,ch:S.chat.slice(-14),vd:S.voted,
 vs:S.ph==='reveal'||S.ph==='guess'||S.ph==='end'?S.votes:{},ac:S.acc,li:S.ph==='guess'||S.ph==='end'?S.liar:'',op:S.opts,gs:S.gs,wn:S.win,
 w:Object.fromEntries(Object.entries(S.words).map(([k,v])=>[k,b64(v)]))}}
function applySnap(a){if(!(a.q>(S.lq||0)))return;S.lq=a.q;const was=S.ph;
 const arr=v=>Array.isArray(v)?v:[],obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
 Object.assign(S,{ph:String(a.ph||'wait'),t:+a.t||0,ord:arr(a.or).map(String).slice(0,8),cat:CATS[a.c]?a.c:S.cat,turn:a.tu|0,round:a.ro|0,rounds:a.rs|0||1,
  hints:arr(a.hi).filter(Array.isArray).map(h=>[String(h[0]),clean(h[1]),h[2]|0]),voted:obj(a.vd),votes:obj(a.vs),acc:a.ac?String(a.ac):null,opts:arr(a.op).map(clean),gs:a.gs?clean(a.gs):null,win:a.wn==='liar'||a.wn==='citizen'?a.wn:null});
 const nm=obj(a.nm);S.nm={};for(const k of S.ord)S.nm[k]=cleanNick(nm[k])||'모찌';const lk=obj(a.lk);S.look={};for(const k of S.ord){const l=obj(lk[k]);S.look[k]={sk:okSkin(l.sk),ac:okAcc(l.ac),b:/^#[0-9a-f]{6}$/i.test(l.b)?l.b:'#fff4e2'}}
 S.chat=arr(a.ch).filter(Array.isArray).map(c=>[String(c[0]||''),cleanL(c[1]),c[2]==='sys'?'sys':'',c[3]|0]);
 const w=obj(a.w);S.words={};for(const k of S.ord)S.words[k]=unb64(w[k]).slice(0,12);if(a.li)S.liar=String(a.li);
 if(S.ph!==was){if(S.ph==='hint'||S.ph==='vote')snd(660,.2);if(S.ph==='end')snd(880,.4)}}
function peer(p){const s=p.presence||{},a=s.lr;if(!a)return;
 if(R.host){const id=p.peer;if(!S.ord.includes(id))return;S.nm[id]=cleanNick(s.n)||'모찌';S.look[id]={sk:okSkin(s.sk),ac:okAcc(s.ac),b:'#fff4e2'};
  const seen=MP.seen[id]||(MP.seen[id]={});
  for(const k of ['hn','ch','vt','rd','gu']){const v=a[k];if(!Array.isArray(v)||v[0]===seen[k])continue;seen[k]=v[0];
   if(k==='hn')addHint(id,v[1]);else if(k==='ch')addChat(id,v[1]);else if(k==='vt')vote(id,String(v[1]));else if(k==='rd'){if(S.ph==='talk'){S.ready[id]=1;MP.sendT=0}}else if(k==='gu')guess(id,clean(v[1]))}}
 else if(p.peer===R.hostPeer&&a.h)applySnap(a)}
function left(id){if(R.host){if(!S.ord.includes(id))return;sys(`${nameOf(id)}님이 나갔어요`);const wasSp=S.ph==='hint'&&speaker()===id,i=S.ord.indexOf(id);S.ord.splice(i,1);
  if(id===S.liar&&S.ph!=='end'){S.win='citizen';setPh('end',0);sys('라이어가 나가서 시민 승리!');return}
  if(S.ord.length<2&&S.ph!=='end'){S.win='citizen';setPh('end',0);return}
  if(S.ph==='hint'){if(i<S.turn)S.turn--;if(wasSp){S.turn--;nextTurn()}else if(S.turn>=S.ord.length){S.turn=S.ord.length-1;nextTurn()}}
  if(S.ph==='vote'&&S.ord.every(x=>S.voted[x]))tally();MP.sendT=0}
 else if(id===R.hostPeer&&S.ph!=='end')showDialog('모찌 라이어가 끝났어요','방장이 나갔어요.',[{label:'동굴로 돌아가기',main:true,fn:()=>stop()}])}
// 내 행동: 방장이면 바로, 아니면 방장에게 보내요
function act(k,v){if(!R.on||R.host){const id=me();if(k==='hn')addHint(id,v);else if(k==='ch')addChat(id,v);else if(k==='vt')vote(id,v);else if(k==='rd'){S.ready[id]=1}else if(k==='gu')guess(id,v);return}
 MP.seq++;MP.act[k]=[MP.seq,v];MP.sendT=0;if(k==='vt'){S.voted[me()]=1}if(k==='rd')S.ready[me()]=1}
function netTick(dt){if(!R.on)return;MP.sendT-=dt;if(MP.sendT>0)return;MP.sendT=R.host?.25:.3;R.send({lr:R.host?snap():{...MP.act}})}

// ---------------- 그리기 ----------------
function seats(){const n=S.ord.length,cxp=area.x+area.w/2,cyp=area.y+area.h*.56,rx=Math.min(area.w*.4,260),ry=Math.min(area.h*.3,130);
 return S.ord.map((id,i)=>{const a=Math.PI/2+i/n*Math.PI*2;return{id,x:cxp+Math.cos(a)*rx,y:cyp+Math.sin(a)*ry+18}})}
function bubble(x,y,s,col){cx.font='700 12px Galmuri11,system-ui,sans-serif';const w=Math.min(190,cx.measureText(s).width+16),h=24;let bx=Math.max(area.x+4,Math.min(area.x+area.w-w-4,x-w/2));
 cx.fillStyle=col||'#ffffff';rrect(cx,bx,y-h,w,h,8);cx.fill();cx.beginPath();cx.moveTo(x-5,y-1);cx.lineTo(x+5,y-1);cx.lineTo(x,y+6);cx.fill();
 cx.fillStyle='#24203a';cx.textAlign='left';cx.textBaseline='middle';let t=s;while(cx.measureText(t).width>w-14&&t.length>2)t=t.slice(0,-2)+'…';cx.fillText(t,bx+8,y-h/2)}
function draw(){const d=G.dpr(2);cx.setTransform(d,0,0,d,0,0);const t=now();
 // 배경: 보랏빛 수정 방 + 둥근 탁자
 const bg=cx.createLinearGradient(0,0,0,VH);bg.addColorStop(0,'#1d1440');bg.addColorStop(1,'#2e1f55');cx.fillStyle=bg;cx.fillRect(0,0,VW,VH);
 for(let i=0;i<14;i++){const x=(i*137.5)%VW,y=(i*71)%Math.max(60,VH*.35),s=4+(i%3)*2;cx.fillStyle=`rgba(${160+i*5},${120+i*4},255,${.25+.15*Math.sin(t*1.5+i)})`;cx.beginPath();cx.moveTo(x,y-s*2);cx.lineTo(x+s,y);cx.lineTo(x,y+s*2);cx.lineTo(x-s,y);cx.fill()}
 const tcx=area.x+area.w/2,tcy=area.y+area.h*.56+10,trx=Math.min(area.w*.28,180),trY=Math.min(area.h*.17,72);
 cx.fillStyle='#5a3a24';cx.beginPath();cx.ellipse(tcx,tcy+10,trx,trY,0,0,Math.PI*2);cx.fill();cx.fillStyle='#8a5a34';cx.beginPath();cx.ellipse(tcx,tcy,trx,trY,0,0,Math.PI*2);cx.fill();
 cx.fillStyle='#a8744a';cx.beginPath();cx.ellipse(tcx,tcy,trx*.82,trY*.78,0,0,Math.PI*2);cx.fill();
 // 탁자 위 카드: 주제
 gtxt(cx,S.cat?`주제 · ${S.cat}`:'',tcx,tcy-4,14,'#ffe08a');
 const ph=S.ph,mid=me(),st=seats(),sp=ph==='hint'?speaker():null;
 const cnt={};for(const k in S.votes)cnt[S.votes[k]]=(cnt[S.votes[k]]||0)+1;
 const keep=ctx;ctx=cx;try{for(const q of [...st].sort((a,b)=>a.y-b.y)){const L=S.look[q.id]||{},isMe=q.id===mid,sc=1.35;
   if(q.id===sp){cx.strokeStyle='#ffd23f';cx.lineWidth=3;cx.beginPath();cx.ellipse(q.x,q.y,26,9,0,0,Math.PI*2);cx.stroke()}
   if(ph==='reveal'||ph==='guess'||ph==='end'){if(q.id===S.acc){cx.strokeStyle='#ff4d5e';cx.lineWidth=3;cx.beginPath();cx.ellipse(q.x,q.y,28,10,0,0,Math.PI*2);cx.stroke()}}
   const bob=q.id===sp?Math.abs(Math.sin(t*6))*3:0;
   drawMochi(q.x,q.y-bob,{body:isMe?P.body:L.b||'#fff4e2',look:isMe?P.look:{hat:'sprout'},skin:isMe?P.skin:L.sk,ph:isMe?(P.look&&P.look.ph):G.plPh(q.id),acc:isMe?P.acc:L.ac,dx:0,dy:.6,t,scale:sc});
   gtxt(cx,nameOf(q.id)+(isMe?' (나)':''),q.x,q.y+14,12,isMe?'#ffe08a':'#ffffff');
   if(ph==='vote'&&S.voted[q.id])gtxt(cx,'✔ 투표함',q.x,q.y+29,10,'#9fe0ff');
   if((ph==='reveal'||ph==='guess'||ph==='end')&&cnt[q.id])gtxt(cx,`${cnt[q.id]}표`,q.x+30,q.y-30,14,'#ff9a9a');
   if((ph==='guess'||ph==='end')&&q.id===S.liar)gtxt(cx,'라이어!',q.x,q.y-56,15,'#ff4d5e');
   else{// 말풍선: 방금 한 채팅 > 마지막 설명
    const ch=chatPop[q.id];if(ch&&t-ch.t<4)bubble(q.x,q.y-46,ch.s,'#d9f0ff');else{const h=[...S.hints].reverse().find(x=>x[0]===q.id);if(h)bubble(q.x,q.y-46,h[1])}
    if(q.id===sp)gtxt(cx,'말하는 중…',q.x,q.y-(([...S.hints].some(x=>x[0]===q.id))?78:54),11,'#ffd23f')}}}finally{ctx=keep}
 // 위쪽: 단계 · 시간 · 내 단어
 const sat=window.__sat||0,top=8+sat,PHN={wait:'곧 시작해요',word:'내 단어 확인',hint:`설명 ${S.round}/${S.rounds}바퀴`,talk:'자유 토론',vote:'투표',reveal:'투표 결과',guess:'라이어의 마지막 기회',end:S.win==='liar'?'라이어 승리!':'시민 승리!'};
 const hw=Math.min(area.w-(area.w<520?110:16),330);cx.fillStyle='rgba(8,6,24,.55)';rrect(cx,area.x+8,top,hw,48,10);cx.fill();
 gtxt(cx,PHN[ph]||'',area.x+18,top+15,13,'#ffe08a','left');if(ph!=='end'&&ph!=='reveal')gtxt(cx,ph==='wait'&&!S.cat?'방장 기다리는 중…':`${Math.max(0,Math.ceil(S.t))}초`,area.x+18,top+34,12,'#ffffff','left');
 const myW=S.words[mid];if(myW&&ph!=='wait'){const wx=area.x+8+hw-10;gtxt(cx,'내 단어',wx,top+14,10,'#bfe8ff','right');gtxt(cx,myW,wx,top+33,19,'#ffffff','right')}
 if(ph==='word'){cx.fillStyle='rgba(8,6,24,.7)';cx.fillRect(area.x,area.y,area.w,area.h);gtxt(cx,`주제: ${S.cat}`,area.x+area.w/2,area.y+area.h/2-46,16,'#bfe8ff');
  gtxt(cx,myW||'',area.x+area.w/2,area.y+area.h/2,40,'#ffe08a');gtxt(cx,'이게 내 단어예요! 한 명만 다른 단어를 받았어요',area.x+area.w/2,area.y+area.h/2+44,12,'#ffffff');gtxt(cx,'(라이어도 자기가 라이어인지 몰라요)',area.x+area.w/2,area.y+area.h/2+64,11,'#cfc8ff')}
 if(ph==='end'){const cw=citizenWord(),lw=S.words[S.liar];gtxt(cx,`시민 단어 "${cw}" · 라이어 단어 "${lw||'?'}"`,area.x+area.w/2,area.y+area.h-18,13,'#ffe08a')}}
const chatPop={};let chatN=0;
// ---------------- 옆 칸 (기록 · 입력 · 투표) ----------------
function ui(){const ph=S.ph,mid=me(),sp=ph==='hint'?speaker():null;
 // 새 채팅은 말풍선으로
 for(const c of S.chat)if(c[3]>chatN){chatN=c[3];if(c[0]&&c[2]!=='sys')chatPop[c[0]]={s:c[1],t:now()}}
 const myTurn=sp===mid,canChat=ph==='talk'||ph==='vote'||ph==='end',isLiarGuess=ph==='guess'&&S.liar===mid;
 const sig=JSON.stringify([ph,S.turn,S.round,S.hints.length,S.chat.length,S.chat[S.chat.length-1],S.voted,S.ready[mid],S.acc,S.opts,S.ord,S.nm,S.win]);
 if(sig===lastSig)return;lastSig=sig;
 const byR={};for(const h of S.hints)(byR[h[2]]=byR[h[2]]||[]).push(h);
 const hz=$('lrHints'),hs=Object.keys(byR).map(r=>`<div class="lrr">설명 ${r}바퀴</div>`+byR[r].map(h=>`<div class="lrh"><b>${esc(nameOf(h[0]))}</b> ${esc(h[1])}</div>`).join('')).join('');if(hz.dataset.n!==String(S.hints.length)+ph){hz.dataset.n=String(S.hints.length)+ph;hz.innerHTML=hs;hz.scrollTop=hz.scrollHeight}
 const log=S.chat.map(c=>c[2]==='sys'?`<div class="lrs">${esc(c[1])}</div>`:`<div class="lrc"><b>${esc(nameOf(c[0]))}</b> ${esc(c[1])}</div>`).join('');
 const lg=$('lrLog');const stick=lg.scrollHeight-lg.scrollTop-lg.clientHeight<40||ph!==lg.dataset.ph;lg.dataset.ph=ph;lg.innerHTML=log||'<div class="lrs">곧 시작해요</div>';if(stick)lg.scrollTop=lg.scrollHeight;
 $('lrForm').style.display=myTurn||canChat?'flex':'none';{const inp=$('lrIn'),ph2=myTurn?'설명을 써요 (예: 빨간색이에요)':'채팅';if(inp.placeholder!==ph2){inp.placeholder=ph2;inp.maxLength=myTurn?24:40}}
 const asig=JSON.stringify([ph,S.turn,S.round,!!S.voted[mid],!!S.ready[mid],S.opts,S.ord,S.nm,S.liar,S.acc]);if(asig===actSig)return;actSig=asig;
 let a='';
 if(ph==='hint')a=myTurn?`<p class="lrq">내 차례! 단어를 직접 말하지 말고 설명해요</p>`:`<p class="lrq">${esc(nameOf(sp))}님이 설명하는 중…</p>`;
 else if(ph==='talk')a=`<p class="lrq">누가 라이어 같은지 이야기해요</p><button class="pb${S.ready[mid]?'':' main'}" id="lrReady" ${S.ready[mid]?'disabled':''}>${S.ready[mid]?'투표 기다리는 중':'바로 투표하기'}</button>`;
 else if(ph==='vote')a=S.voted[mid]?'<p class="lrq">투표했어요! 다른 사람을 기다려요</p>':`<p class="lrq">라이어 같은 사람을 골라요</p><div class="lrbtns">${S.ord.filter(x=>x!==mid).map(x=>`<button class="pb" data-vt="${esc(x)}">${esc(nameOf(x))}</button>`).join('')}</div>`;
 else if(ph==='guess')a=isLiarGuess?`<p class="lrq">들켰어요! 시민들의 단어는 뭘까요?</p><div class="lrbtns">${S.opts.map(w=>`<button class="pb main" data-gu="${esc(w)}">${esc(w)}</button>`).join('')}</div>`:`<p class="lrq">${esc(nameOf(S.liar))}님이 시민 단어를 고르는 중…</p>`;
 else if(ph==='reveal')a='<p class="lrq">두근두근…</p>';
 $('lrAct').innerHTML=a;
 const rb=$('lrReady');if(rb)rb.onclick=()=>act('rd',1);
 $('lrAct').querySelectorAll('[data-vt]').forEach(b=>b.onclick=()=>act('vt',b.dataset.vt));
 $('lrAct').querySelectorAll('[data-gu]').forEach(b=>b.onclick=()=>{act('gu',b.dataset.gu);b.parentNode.querySelectorAll('button').forEach(x=>x.disabled=true)})}
function layout(){VW=G.rot?innerHeight:innerWidth;VH=G.rot?innerWidth:innerHeight;const d=G.dpr(2);cv.width=Math.round(VW*d);cv.height=Math.round(VH*d);cv.style.width=VW+'px';cv.style.height=VH+'px';
 const land=VW>VH*1.1,el=$('liarg');el.classList.toggle('land',land);
 if(land){const sw=Math.min(340,Math.max(250,VW*.38));area={x:0,y:0,w:VW-sw,h:VH}}else{const sh=Math.round(VH*.44);area={x:0,y:0,w:VW,h:VH-sh}}}

// ---------------- 결과 ----------------
function results(){if(resShown||!running)return;resShown=true;const mid=me(),win=id=>S.win==='liar'?id===S.liar:id!==S.liar;
 const order=[...S.ord].sort((a,b)=>(win(b)?1:0)-(win(a)?1:0)),wins=order.filter(win).length,mi=win(mid)?0:wins;
 resultsPanel('lrres',S.win==='liar'?'라이어 승리!':'시민 승리!',order.map(id=>({name:nameOf(id)+(id===S.liar?' (라이어)':''),me:id===mid,v:`${S.words[id]||''} · ${win(id)?'승리':'패배'}`})),
  S.ord.includes(mid)?mi:-1,R.on?null:()=>{stop(true);start(null)},()=>stop(),'liar')}

// ---------------- 시작 · 끝 ----------------
function loop(){if(!running)return;const n=performance.now(),dt=Math.min(.25,(n-last)/1000);last=n;try{if(!R.on||R.host)hostStep(dt);else S.t=Math.max(0,S.t-dt);netTick(dt);draw();ui();
 if(S.ph==='end'&&!S.done){S.done=true;setTimeout(results,3500)}}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function start(mp){cv=$('lrCv');cx=cv.getContext('2d');resShown=false;lastSig='';actSig='';chatN=0;for(const k in chatPop)delete chatPop[k];Object.assign(MP,{seq:0,act:{},seen:{},sendT:0});
 const sd=mp?mp.sd||1:(Math.random()*1e9)|0,rng=seedRng(sd^0x11a7),ids=mp?mp.mem.slice():['me','b0','b1','b2','b3'],nm={},lk={};
 ids.forEach((id,i)=>{const isMe=mp?id===mp.me:id==='me';nm[id]=isMe?(G.settings.nick||'모찌'):mp?'모찌':BOTNAMES[(i-1)%BOTNAMES.length];lk[id]={sk:isMe?P.skin||null:null,ac:isMe?P.acc||null:null,b:isMe?'#fff4e2':BODY[i%BODY.length]}});
 R=mpRoom(mp,peer,left);S=newGame(ids,nm,lk,rng);if(mp&&!mp.host){S.cat='';S.words={}}
 $('app').classList.add('ing2','inlr');$('liarg').style.display='block';layout();G.scene='liar';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){R&&R.leave();running=false;cancelAnimationFrame(raf);try{document.activeElement&&document.activeElement.blur()}catch(e){}if(restart)return;$('liarg').style.display='none';$('app').classList.remove('ing2','inlr');backToCave(3)}
const LB=makeLobby({key:'lq',title:'모찌 라이어',min:3,max:8,solo:'혼자 (컴퓨터 4명)',desc:`<p class="txt">모두 같은 주제의 단어를 받는데, <b>한 명만 다른 단어</b>를 받아요. 그 사람이 <b>라이어</b>! (라이어도 자기가 라이어인지 몰라요)<br>
① 차례대로 내 단어를 한 줄로 설명해요. 단어를 그대로 말하면 안 돼요.<br>② 자유롭게 이야기한 뒤 <b>투표</b>로 라이어를 골라요.<br>③ 라이어가 잡히면, 라이어가 시민 단어를 맞힐 마지막 기회! 맞히면 라이어 역전승이에요.</p>`,start});
// ---- 입력 연결 ----
$('lrForm').addEventListener('submit',e=>{e.preventDefault();if(!running)return;const inp=$('lrIn'),v=inp.value.trim();if(!v)return;const ph=S.ph,mid=me();
 if(ph==='hint'&&speaker()===mid){const w=S.words[mid];if(w&&norm(v).includes(norm(w))){toast('단어를 그대로 말하면 안 돼요!');return}inp.value='';act('hn',v)}
 else if(ph==='talk'||ph==='vote'||ph==='end'){inp.value='';act('ch',v)}});
$('lrExit').onclick=()=>showDialog('모찌 라이어 나가기','동굴로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
addEventListener('resize',()=>{if(running)setTimeout(layout,60)});
return{start,stop,open:LB.open,get state(){return S},get running(){return running},CATS}})();
G.Liar=Liar;
