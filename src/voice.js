// =====================================================================
//  친구 · 음성 채팅 — 친구끼리만 목소리가 들려요 (무전기처럼 누르는 동안 말하기)
//  목소리는 게임 서버가 친구에게만 전달해요 → 와이파이 · 휴대폰 데이터가 달라도 돼요
//  16000Hz · μ-law(전화 음질) · 80ms마다 보내기 · 친구마다 음소거
// =====================================================================
const Voice=(()=>{
const VOICE_OFF=true;// 음성 채팅 기능은 없앴어요 (친구 목록은 그대로)
const RATE=16000,CHUNK=1280;
const V={on:false,authed:false,sentAuth:false,talking:false,mic:null,ctx:null,src:null,proc:null,out:[],q:0,peers:new Map(),fr:[],rq:[],lvl:0,loading:false};
let mute={};try{mute=JSON.parse(localStorage.getItem('mochi_vmute')||'{}')||{}}catch(e){}
const saveMute=()=>{try{localStorage.setItem('mochi_vmute',JSON.stringify(mute))}catch(e){}};
const inApp=()=>/KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|Line\/|DaumApps|everytimeApp|; wv\)/i.test(navigator.userAgent||'');
const inClaude=()=>{try{return window.top!==window.self}catch(e){return true}};
const ok=()=>NET.mode==='ws'&&canRec()&&!G.guest&&G.account&&G.account.id&&G.account.key&&typeof G.wsTx==='function';
function actx(){if(!V.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;V.ctx=new C()}if(V.ctx.state!=='running'&&V.ctx.state!=='closed')V.ctx.resume().catch(()=>{});return V.ctx}
// 소리는 숨은 <audio>로 내보내요: 아이폰 무음 모드 · 통화용 작은 스피커 문제를 피해요
function outNode(c){if(V.dst&&V.dstCtx===c)return V.dst;let d=c.destination;
 try{if(c.createMediaStreamDestination&&!window.__vcNoEl&&!V.direct){const m=c.createMediaStreamDestination();let el=V.el;if(!el){el=document.createElement('audio');el.setAttribute('playsinline','');el.setAttribute('webkit-playsinline','');el.autoplay=true;el.style.cssText='position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:0;top:0';document.body.appendChild(el);V.el=el}el.srcObject=m.stream;el.play().catch(()=>{});d=m}}catch(e){d=c.destination}
 const comp=c.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;comp.connect(d);V.dst=comp;V.dstCtx=c;return comp}
function wake(){const c=actx();if(c)outNode(c);if(V.el&&V.el.paused&&!V.direct)V.el.play().catch(()=>{})}
// <audio> 길이 막혔는지 살펴요: 소리를 받는 중인데 <audio>가 멈춰 있으면 다시 틀고, 두 번 넘게 안 되면 바로 스피커로 바꿔요
function health(){if(!V.on||V.direct||!V.el||!V.dstCtx)return;const busy=[...V.peers.values()].some(p=>Date.now()-(p.last||0)<1500);if(!busy){V.hc=0;return}
 const ct=V.el.currentTime,stuck=V.el.paused||ct===V.hlast;V.hlast=ct;if(!stuck){V.hc=0;return}V.hc=(V.hc||0)+1;V.el.play().catch(()=>{});actx();
 if(V.hc>=3){V.direct=true;try{V.dst.disconnect();V.dst.connect(V.dstCtx.destination)}catch(e){}try{V.el.pause();V.el.srcObject=null}catch(e){}V.hc=0}}
setInterval(health,700);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&V.on)setTimeout(wake,100)});
for(const ev of ['pointerdown','touchend','keydown'])addEventListener(ev,()=>{if(V.on&&(V.ctx&&V.ctx.state!=='running'||V.el&&V.el.paused&&!V.direct))wake()},{passive:true,capture:true});
function sess(t){try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}}
// ---------------- μ-law ----------------
function mulaw(s){const BIAS=132,CLIP=32635;let x=Math.max(-1,Math.min(1,s))*32767|0;const sign=x<0?0x80:0;if(x<0)x=-x;if(x>CLIP)x=CLIP;x+=BIAS;let e=7;for(let m=0x4000;(x&m)===0&&e>0;e--,m>>=1);const man=(x>>(e+3))&0x0f;return ~(sign|(e<<4)|man)&0xff}
const UL=new Float32Array(256);for(let i=0;i<256;i++){const u=~i&0xff,sign=u&0x80,e=(u>>4)&7,man=u&0x0f;let x=((man<<3)+132)<<e;x-=132;UL[i]=(sign?-x:x)/32768}
// ---------------- 서버 연결 ----------------
function auth(){if(!ok()||V.sentAuth)return;V.sentAuth=true;G.wsTx({t:'va',id:G.account.id,key:G.account.key})}
function sendOn(){if(V.authed)G.wsTx({t:'von',on:V.on?1:0})}
G.on('wsstate',on=>{if(!on){V.authed=false;V.sentAuth=false;stopTalk()}else{auth()}});
setInterval(()=>{if(ok()&&!V.sentAuth)auth();if(!ok()&&V.on&&!G.started)return},2000);
G.on('vmsg',m=>{if(m.t==='va'){V.authed=!!m.ok;if(V.authed){sendOn();loadList()}else V.sentAuth=false;return}
 if(m.t==='fr'){loadList();return}
 if(m.t==='vd'){play(String(m.n||''),String(m.d||''),m.q|0);return}
 if(m.t==='ve'){const p=V.peers.get(String(m.n||''));if(p)p.end=Date.now();return}
 if(m.t==='vk'&&!V.on){toast(`🎤 ${String(m.n||'친구')}님이 말하고 있어요. 친구 창에서 음성 채팅을 켜면 들려요`);return}});
// ---------------- 친구 목록 ----------------
async function loadList(){if(!ok()||V.loading)return;V.loading=true;try{const r=await api('/api/friend/list',{id:G.account.id,key:G.account.key});V.fr=r.fr||[];V.rq=r.rq||[];dot();if(panelKind==='friends')render()}catch(e){}V.loading=false}
async function act(path,body,msg){try{const r=await api(path,{id:G.account.id,key:G.account.key,...body});V.fr=r.fr||V.fr;V.rq=r.rq||V.rq;if(msg)toast(typeof msg==='function'?msg(r):msg);dot();if(panelKind==='friends')render();return r}
 catch(e){const k=e&&(e.error||e.message||e);toast({nouser:'그 닉네임을 찾지 못했어요',self:'나에게는 신청할 수 없어요',already:'이미 친구예요',full:'친구는 30명까지예요',busy:'그 친구에게 신청이 너무 많이 와 있어요'}[k]||'잠시 뒤에 다시 해 주세요');return null}}
function dot(){const d=$('frDot');if(d)d.textContent=V.rq.length?String(V.rq.length):'';const b=$('bFr');if(b)b.classList.toggle('vcOn',V.on)}
// ---------------- 마이크 · 말하기 ----------------
function micHelp(){if(inApp())showDialog('여기서는 마이크가 안 돼요','카카오톡 · 인스타그램 같은 앱 안에서 연 화면은 마이크를 쓸 수 없어요. 오른쪽 위(또는 아래) 「⋯」 → 「다른 브라우저로 열기」를 눌러 크롬이나 사파리에서 열어 주세요. 듣기는 여기서도 돼요.',[{label:'알겠어요',main:true}]);
 else showDialog('마이크 허락이 필요해요','브라우저 주소창 옆의 자물쇠(또는 휴대폰 설정 → 브라우저 → 마이크)에서 「허용」으로 바꾼 뒤 새로고침해 주세요. 듣기는 마이크 없이도 돼요.',[{label:'알겠어요',main:true}])}
// 마이크는 딱 하나만: 빨리 두 번 눌러도 마이크 · 녹음기가 두 개 생기지 않게 잠가요 (두 개면 목소리가 겹쳐서 여러 명처럼 들려요)
function micStart(){if(V.proc)return Promise.resolve(true);if(V.micP)return V.micP;V.micP=micOpen().finally(()=>{V.micP=null});return V.micP}
async function micOpen(){if(V.proc)return true;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){V.micErr=1;micHelp();return false}
 try{V.mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}})}
 catch(e){V.micErr=1;micHelp();return false}V.micErr=0;
 const c=actx();if(!c)return false;if(V.proc){try{V.mic.getTracks().forEach(t=>t.stop())}catch(e){}return true}V.src=c.createMediaStreamSource(V.mic);V.proc=c.createScriptProcessor(4096,1,1);const z=c.createGain();z.gain.value=0;V.src.connect(V.proc);V.proc.connect(z);z.connect(c.destination);
 let pos=0;const ratio=c.sampleRate/RATE;
 V.proc.onaudioprocess=e=>{const inp=e.inputBuffer.getChannelData(0);let pk=0;for(let i=0;i<inp.length;i++){const a=Math.abs(inp[i]);if(a>pk)pk=a}V.lvl=V.lvl*.6+pk*.4;if(V.talking)V.tpk=Math.max(V.tpk||0,pk);
  if(!V.talking){pos=0;return}
  // 16000Hz로 줄이기 (구간 평균)
  while(pos<inp.length){const a=Math.floor(pos),b=Math.min(inp.length,Math.floor(pos+ratio));let s=0,n=0;for(let i=a;i<Math.max(a+1,b);i++){s+=inp[i];n++}V.out.push(mulaw(s/n));pos+=ratio}pos-=inp.length;
  while(V.out.length>=CHUNK)flush(CHUNK)};
 return true}
function flush(n){const a=V.out.splice(0,n);if(!a.length)return;let s='';for(let i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);G.wsTx({t:'vd',d:btoa(s),q:++V.q})}
async function startTalk(){if(VOICE_OFF)return;wake();clearTimeout(V.relT);if(!V.on){toast('먼저 친구 창에서 음성 채팅을 켜 주세요');return}if(!V.authed){toast('서버에 연결 중이에요. 잠시 뒤에 해 주세요');auth();return}
 sess('play-and-record');if(!(await micStart())){sess('playback');return}actx();if(V.ctx&&V.ctx.state!=='running')await V.ctx.resume().catch(()=>{});V.talking=true;V.out=[];V.tpk=0;V.t0=Date.now();ptt()}
function stopTalk(){if(!V.talking)return;V.talking=false;if(V.out.length)flush(V.out.length);if(G.wsTx)G.wsTx({t:'ve'});ptt();
 if(Date.now()-V.t0>900&&(V.tpk||0)<.01)toast('마이크에서 소리가 안 들어와요. 다른 앱이 마이크를 쓰고 있는지, 마이크 허락이 켜져 있는지 확인해 주세요');
 clearTimeout(V.relT);V.relT=setTimeout(()=>{if(!V.talking){micRelease();setTimeout(wake,150)}},1200)}
function micRelease(){try{V.proc&&V.proc.disconnect();V.src&&V.src.disconnect()}catch(e){}try{V.mic&&V.mic.getTracks().forEach(t=>t.stop())}catch(e){}V.proc=V.src=V.mic=null;V.micOk=V.micOk||!V.micErr;sess('playback')}
function micStop(){stopTalk();micRelease()}
// ---------------- 듣기 (친구마다 따로 이어 붙여 재생) ----------------
function play(n,d,q){if(VOICE_OFF)return;if(!V.on||!n||mute[n])return;const c=actx();if(!c)return;
 // 같은 조각이 두 번 오면 (연결이 겹칠 때) 한 번만 틀어요
 {const p0=V.peers.get(n);if(p0&&q){const recent=Date.now()-(p0.last||0)<1500;if(recent&&p0.seen&&p0.seen.has(q))return;if(!recent||!p0.seen)p0.seen=new Set();p0.seen.add(q);if(p0.seen.size>400)p0.seen=new Set([...p0.seen].slice(-200))}}let bin;try{bin=atob(d)}catch(e){return}const L=bin.length;if(!L)return;
 const f=new Float32Array(L);for(let i=0;i<L;i++)f[i]=UL[bin.charCodeAt(i)&255];
 let buf;try{buf=c.createBuffer(1,L,RATE);buf.copyToChannel?buf.copyToChannel(f,0):buf.getChannelData(0).set(f)}
 catch(e){const r=c.sampleRate/RATE,M=Math.floor(L*r);buf=c.createBuffer(1,M,c.sampleRate);const o=buf.getChannelData(0);for(let i=0;i<M;i++){const x=i/r,a=Math.floor(x),b=Math.min(L-1,a+1);o[i]=f[a]+(f[b]-f[a])*(x-a)}}
 let p=V.peers.get(n);if(!p||p.c!==c){p={t:0,c,g:c.createGain(),lead:.3,seen:new Set(q?[q]:[])};p.g.gain.value=1.7;p.g.connect(outNode(c));V.peers.set(n,p)}if(V.el&&V.el.paused&&!V.direct)V.el.play().catch(()=>{});
 // 흔들림 버퍼: 처음엔 0.3초 쌓고, 말하는 중에 끊기면 조금씩 더 쌓아요 (최대 0.8초)
 const now=c.currentTime,fresh=Date.now()-(p.last||0)>700;let gap=false;
 if(p.t<now+.02){if(!fresh){p.lead=Math.min(.8,p.lead+.12);p.under=(p.under||0)+1}p.t=now+p.lead;gap=true}
 else if(p.t>now+p.lead+.6){p.drop=(p.drop||0)+1;return} // 너무 밀리면 뒤로 돌아가지 말고 이 조각을 버려요 (돌아가면 소리가 겹쳐요)
 if(gap&&buf.length===L){const k=Math.min(L,80);for(let i=0;i<k;i++)f[i]*=i/k;try{buf.copyToChannel?buf.copyToChannel(f,0):buf.getChannelData(0).set(f)}catch(e){}}
 let pk=0;for(let i=0;i<L;i++){const a=Math.abs(f[i]);if(a>pk)pk=a}if(V.rn!==n||Date.now()-(p.last||0)>1200)V.rpk=0;V.rpk=Math.max(V.rpk||0,pk);V.rn=n;
 const s=c.createBufferSource();s.buffer=buf;s.connect(p.g);s.start(p.t);if(window.__vcLog)(p.log||(p.log=[])).push([p.t,buf.duration]);p.t+=buf.duration;p.last=Date.now();p.end=0}
const talkingNow=n=>{const p=V.peers.get(n);return!!(p&&p.last&&Date.now()-p.last<500&&!(p.end&&Date.now()-p.end>250))};
setInterval(()=>{const el=$('vcTalk');if(!el)return;const L=[...V.peers.keys()].filter(talkingNow);const s=(V.talking?['나']:[]).concat(L);const h=s.length?'🎤 '+s.map(esc).join(' · ')+' 말하는 중':'';if(el.dataset.h!==h){el.dataset.h=h;el.textContent=h;el.style.display=h?'block':'none'}
 const b=$('vcPTT');if(b){b.style.display=V.on&&G.started?'flex':'none';b.style.setProperty('--lv',Math.min(1,V.lvl*3).toFixed(2))}},150);
function ptt(){const b=$('vcPTT');if(b)b.classList.toggle('on',V.talking)}
// ---------------- 켜기 · 끄기 ----------------
async function setOn(v){if(VOICE_OFF){V.on=false;return}if(v&&!ok()){showDialog('음성 채팅','음성 채팅은 로그인하고 Render 사이트(https://mochi-g1l3.onrender.com/)에서 쓸 수 있어요.',[{label:'알겠어요',main:true}]);return}
 V.on=!!v;actx();if(V.on){V.on=true;G.settings.voice=1;try{save()}catch(e){}sendOn();dot();wake();if(await micStart())setTimeout(()=>{if(!V.talking)micRelease()},300)}else{micStop();G.settings.voice=0;try{save()}catch(e){}sendOn();dot()}if(panelKind==='friends')render();
 if(V.on)toast(!V.micErr?'음성 채팅을 켰어요. 🎤 버튼을 누르는 동안 친구에게 들려요':'듣기는 켜졌어요. 말하려면 마이크를 허락해 주세요')}
// ---------------- 친구 창 ----------------
function open(){if(NET.mode!=='ws'){G.needRender('친구 · 음성 채팅');return}if(!canRec()){showDialog('친구','친구와 음성 채팅은 로그인하면 쓸 수 있어요.',[{label:'알겠어요',main:true}]);return}
 openPanel('friends','친구','<div id="frBody"><p class="txt">불러오는 중…</p></div>',()=>render());loadList()}
function render(){const el=$('frBody');if(!el)return;const online=[...NET.remotes.values()].map(r=>r.nick).filter(n=>n&&!V.fr.some(f=>f.n===n));
 el.innerHTML=`${V.rq.length?`<div class="sec">친구 신청 ${V.rq.length}개</div>`+V.rq.map(r=>`<div class="frrow"><span><b>${esc(r.n)}</b>님이 친구 신청을 했어요</span><span class="frbt"><button class="pb main" data-ok="${esc(r.n)}">수락</button><button class="pb" data-no="${esc(r.n)}">거절</button></span></div>`).join(''):''}
 <div class="sec">내 친구 ${V.fr.length}/30</div>${V.fr.length?V.fr.map(f=>`<div class="frrow"><span><i class="frd ${f.on?'on':''}"></i><b>${esc(f.n)}</b> <small>${f.on?'접속 중':'접속 안 함'}</small></span>
  <span class="frbt"><button class="pb" data-del="${esc(f.n)}">삭제</button></span></div>`).join(''):'<p class="txt" style="opacity:.75;font-size:12px">아직 친구가 없어요. 아래에서 닉네임으로 친구 신청을 해요!</p>'}
 <div class="sec">친구 신청하기</div><div class="frrow"><input id="frTo" class="tin" maxlength="10" placeholder="친구 닉네임" style="flex:1;min-width:0"><button class="pb main" id="frGo">신청</button></div>
 ${online.length?`<div class="rktabs">${online.slice(0,12).map(n=>`<button class="pb" data-pick="${esc(n)}">${esc(n)}</button>`).join('')}</div>`:''}
 <p class="txt" style="font-size:11px;opacity:.7">모르는 사람의 친구 신청은 거절해요.</p>`;

 el.querySelectorAll('[data-ok]').forEach(b=>b.onclick=()=>act('/api/friend/ok',{from:b.dataset.ok},`${b.dataset.ok}님과 친구가 되었어요!`));
 el.querySelectorAll('[data-no]').forEach(b=>b.onclick=()=>act('/api/friend/no',{from:b.dataset.no},'거절했어요'));
 el.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>showDialog('친구 삭제',`${b.dataset.del}님을 친구에서 뺄까요?`,[{label:'취소'},{label:'삭제',main:true,fn:()=>act('/api/friend/del',{nick:b.dataset.del},'친구에서 뺐어요')}]));
 el.querySelectorAll('[data-mu]').forEach(b=>b.onclick=()=>{const n=b.dataset.mu;if(mute[n])delete mute[n];else mute[n]=1;saveMute();render()});
 el.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{$('frTo').value=b.dataset.pick});
 $('frGo').onclick=()=>{const to=$('frTo').value.trim();if(to.length<2){toast('친구 닉네임을 써 주세요');return}act('/api/friend/req',{to},r=>r&&r.linked?`${to}님과 친구가 되었어요!`:`${to}님에게 친구 신청을 보냈어요`)}}
// ---------------- 버튼 ----------------
const pb=$('vcPTT');pb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{pb.setPointerCapture(e.pointerId)}catch(_){}startTalk()});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])pb.addEventListener(ev,()=>stopTalk());
$('bFr').onclick=e=>{e.stopPropagation();try{closeMenu()}catch(_){}open()};
addEventListener('keydown',e=>{if(e.repeat||e.key.toLowerCase()!=='v'||!V.on)return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;startTalk()});
addEventListener('keyup',e=>{if(e.key.toLowerCase()==='v')stopTalk()});
for(const ev of ['pointerdown','touchend','keydown'])addEventListener(ev,()=>{if(V.on)wake();else if(V.ctx&&V.ctx.state==='suspended')V.ctx.resume().catch(()=>{})},{capture:true});
addEventListener('blur',()=>stopTalk());document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTalk()});
// 다시 들어오면 켜 둔 설정대로 (마이크는 처음 누를 때 허락받아요)
setTimeout(()=>{if(!VOICE_OFF&&G.settings&&G.settings.voice&&ok()){V.on=true;sendOn();dot()}},3000);
return{open,setOn,startTalk,stopTalk,loadList,talking:talkingNow,get state(){return V},mulaw,UL,play}})();
G.Voice=Voice;
