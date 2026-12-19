// =====================================================================
//  시즌 패스 · 별가루 · 도전 스킨
// =====================================================================
const Pass=(()=>{
let data=null,tab='pass',bookSel=null;
const COL=[{id:'col0',t:'과일 수집가',tier:0},{id:'col1',t:'레어 헌터',tier:1},{id:'col2',t:'에픽 컬렉터',tier:2},{id:'col3',t:'전설의 수집가',tier:3},{id:'colA',t:'모찌 도감 완성',tier:-1}];
const BOOK=()=>SKINS.filter(k=>SK_TIER[k.id]!=null&&k.id!=='sk_king').map(k=>k.id);
function bookHtml(){const w=G.wallet||{own:[],skx:{}},own=w.own||[],all=BOOK(),have=all.filter(k=>own.includes(k)).length;
 const sel=bookSel||all.find(k=>own.includes(k))||all[0],k=SKIN[sel],tr=SK_TIER[sel]|0,has=own.includes(sel),xp=(w.skx||{})[sel]||0,stg=has?skStage(xp):0,fx=skfxOf(sel);
 const det=`<div class="bkdet t${tr}"><div class="bkst">${[1,2,3].map(e=>`<div class="${has&&stg>=e?'on':''}"><img src="${skinPrev(sel,'',e)}" alt=""><small>${e}단계${e===3?' ✦':''}</small></div>`).join('')}</div>
  <b>${esc(k.n)} <span class="tier t${tr}">${TIER_N[tr]}</span></b><small>${esc(k.d||'')}</small>
  <small>전용 효과: ${esc(fx?fx.n:'-')} · 3단계: ${EVO3N[sel]||['왕관','왕관 + 망토','왕관 + 망토 + 날개','큰 왕관 + 금빛 날개 + 고리'][tr]}</small>
  <small class="${has?'bkok':'bkno'}">${has?`가지고 있어요 · 진화 ${stg}단계 (${xp})`:'얻는 법: '+esc((G.SK_HOW||{})[sel]||'?')}</small></div>`;
 const sec=[0,1,2,3].map(t=>{const L=all.filter(id=>(SK_TIER[id]|0)===t),n=L.filter(id=>own.includes(id)).length,c=COL[t];
  return`<div class="bksec"><div class="bkh"><span class="tier t${t}">${TIER_N[t]}</span> ${n} / ${L.length} <small>${n===L.length?'✓ ':'다 모으면 '}${ttlHtml(c.t)}</small></div><div class="bkgrid">${L.map(id=>{const o=own.includes(id);return`<button class="bkc${o?' on':''}${id===sel?' sel':''}" data-bk="${id}"><img src="${skinPrev(id,'',o?skStage((w.skx||{})[id]||0):0)}" alt=""><small>${esc(SKIN[id].n.replace(' 모찌',''))}</small></button>`}).join('')}</div></div>`}).join('');
 return`<div class="bktop">모은 스킨 <b>${have}</b> / ${all.length}<div class="skbar"><i style="width:${Math.round(have/all.length*100)}%"></i></div><small>${have===all.length?'✓ ':'모두 모으면 '}${ttlHtml('모찌 도감 완성')} · 칭호는 수첩에서 골라요</small></div>${det}${sec}`}
const RNM={c:'코인',sd:'별가루',ex:'진화 경험치'};
function rwHtml(o,lock){let img='',nm='',sub='';
 if(o.sk){const k=SKIN[o.sk]||{},t=SK_TIER[o.sk]|0;img=`<img src="${skinPrev(o.sk,'')}" alt="">`;nm=k.n||o.sk;sub=`<span class="tier t${t}">${TIER_N[t]}</span>${/한정/.test(k.d||'')?' <span class="tier lim">한정</span>':''}`;img=`<span class="psim">${img}</span>`}
 else if(o.tr){const k=TRAIL[o.tr]||{};img=`<i class="psic tr" style="--c:${k.c}">✧</i>`;nm=k.n||o.tr;sub='발자국'}
 else if(o.tt){img='<i class="psic tt">◆</i>';nm=(data&&data.pt&&data.pt[o.tt])||'칭호';sub='칭호'}
 else if(o.c){img='<i class="psic co">◎</i>';nm=`${o.c}`;sub='코인'}
 else if(o.sd){img='<i class="psic sd">✦</i>';nm=`${o.sd}`;sub='별가루'}
 else if(o.ex){img='<i class="psic ex">▲</i>';nm=`+${o.ex}`;sub='진화 경험치'}
 return`<div class="psrw${lock?' lk':''}">${img}<div><b>${esc(nm)}</b>${sub?`<small>${sub}</small>`:''}</div></div>`}
function dleft(end){const ms=end-Date.now(),d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5);return ms<=0?'곧 끝나요':d>0?`${d}일 ${h}시간 남음`:`${h}시간 남음`}
function render(p){const el=p.querySelector('#psB');if(!el)return;const D=data;
 if(!D){el.innerHTML='<p class="txt">불러오는 중…</p>';return}
 const lv=D.lv,cur=lv>=D.max?D.per:D.xp-lv*D.per,canF=[],canP=[];for(let l=1;l<=lv;l++){if(!D.f.includes(l))canF.push(l);if(D.prem&&!D.p.includes(l))canP.push(l)}const can=canF.length+canP.length;
 const rar=o=>o.sk?['c','r','e','l'][SK_TIER[o.sk]|0]:o.tr?'t':o.tt?'l':o.ex?'e':'n';
 const nxt=lv<D.max?D.table[lv]:null,nxtTxt=nxt?[nxt[0],D.prem?nxt[1]:null].filter(Boolean).map(o=>o.sk?(SKIN[o.sk]||{}).n:o.tr?(TRAIL[o.tr]||{}).n:o.tt?(D.pt[o.tt]||'칭호'):o.c?`코인 ${o.c}`:o.sd?`별가루 ${o.sd}`:`진화 +${o.ex}`).join(' · '):'';
 const head=`<div class="sphero"><div class="sphl"><small>SEASON ${D.s}</small><b>${esc(D.name)}</b><span class="spd">${dleft(D.end)}</span></div><div class="splv"><small>LEVEL</small><b>${lv}</b><i>/ ${D.max}</i></div></div>
  <div class="spxp"><div class="spbar"><i style="width:${Math.round(cur/D.per*100)}%"></i></div><div class="spxl"><span>${lv>=D.max?'최고 레벨 달성':`${cur} / ${D.per} EXP`}</span>${nxtTxt?`<span>다음 <b>${esc(nxtTxt)}</b></span>`:''}</div></div>
  <div class="spcur"><span class="spsd">✦ <b>${sdTxt(D.sd)}</b> 별가루</span><details class="spinfo"><summary>모으는 법</summary><p>1등 ✦2 · 3등 안 ✦1 · 점프 타워 10콤보마다 ✦1 · 벽 통과 1000점마다 ✦1 · 오늘의 퀘스트 모두 완료 ✦5<br>게임으로는 하루 40개까지 모여요. 패스 경험치는 레벨 경험치와 같이 쌓여요.</p></details></div>
  <div class="rktabs"><button class="pb${tab==='pass'?' main':''}" data-pt="pass">시즌 패스</button><button class="pb${tab==='chal'?' main':''}" data-pt="chal">도전 스킨</button><button class="pb${tab==='book'?' main':''}" data-pt="book">도감</button></div>`;
 let body='';
 if(tab==='pass'){const cell=(o,got,ready,lock,pr)=>`<div class="spc ${rar(o)}${pr?' pr':''}${got?' got':''}${ready?' rd':''}${lock?' lk':''}">${rwHtml(o,lock)}${got?'<em class="ok">✓</em>':lock?'<em class="lkm">🔒</em>':ready?'<em class="go">받기</em>':''}</div>`;
  body=`${D.prem?'':`<div class="spprem"><div><small>PREMIUM PASS</small><b>프리미엄 패스</b><span>한정 오로라 모찌 · 발자국 4종 · 칭호 오로라의 주인</span></div><button class="pb${D.sd>=D.price?' main':''}" id="psBuy">✦ ${D.price} 열기</button></div>`}
  ${can?`<button class="pb main spall" id="psAll">받을 보상 ${can}개 모두 받기</button>`:''}
  <div class="sptrack"><div class="sphead"><span></span><span>무료</span><span class="pr">${D.prem?'프리미엄 ✓':'프리미엄'}</span></div>${D.table.map((r,i)=>{const l=i+1,reach=l<=lv,gf=D.f.includes(l),gp=D.p.includes(l);
   return`<div class="sprow${reach?' on':''}${l===lv+1?' nx':''}${l===lv?' cur':''}"><div class="spnode"><b>${l}</b></div>${cell(r[0],gf,reach&&!gf,false,false)}${cell(r[1],gp,reach&&D.prem&&!gp,!D.prem,true)}</div>`}).join('')}</div>`}
 else if(tab==='book')body=bookHtml();
 else{body=`<p class="txt cpsm">도전 스킨은 상점에도 패스에도 없어요. 도전을 깨면 바로 받아요!</p><div class="pslist">${D.chal.map(c=>{const k=SKIN[c.id]||{},t=SK_TIER[c.id]|0;
   return`<div class="shit${c.done?' eq':' lock'}"><img src="${skinPrev(c.id,'')}" alt=""><div class="shtx"><b>${esc(k.n||c.id)} <span class="tier t${t}">${TIER_N[t]}</span></b><small>${esc(c.t)}</small><div class="skbar"><i style="width:${Math.round(c.v/c.n*100)}%"></i></div><small>${c.done?'얻었어요!':`${c.v} / ${c.n}`}</small></div>${c.done?'<span class="sheq">가지고 있어요</span>':''}</div>`}).join('')}</div>`}
 el.innerHTML=head+body;
 el.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{tab=b.dataset.pt;render(p)});
 el.querySelectorAll('[data-bk]').forEach(b=>b.onclick=()=>{bookSel=b.dataset.bk;render(p);const d=p.querySelector('.bkdet');if(d)d.scrollIntoView({block:'nearest',behavior:'smooth'})});
 const a=el.querySelector('#psAll');if(a)a.onclick=async()=>{a.disabled=true;try{const r=await api('/api/pass/claim',{id:G.account.id,key:G.account.key},15000);data=r.pass;walSet(r.wallet);G.vib([50,30,50]);try{G.Music.beep(880,.12)}catch(e){}
   const said=r.got.map(g=>g.k==='coins'?`코인 +${g.v}`:g.k==='sd'?`별가루 +${g.v}${g.why?` (${g.why})`:''}`:g.k==='ex'?`진화 +${g.v}`:g.k==='sk'?`스킨: ${(SKIN[g.v]||{}).n||g.v}`:g.k==='tr'?`발자국: ${(TRAIL[g.v]||{}).n||g.v}`:g.k==='tt'?`칭호: 《${g.n}》`:'');
   showDialog('보상을 받았어요!',said.filter(Boolean).join('\n'),[{label:'확인',main:true,fn:()=>open()}]);if(r.ev&&r.ev.length)G.emit('earned',{ev:r.ev})}catch(e){toast((e.data&&e.data.msg)||'받지 못했어요');render(p)}};
 const b=el.querySelector('#psBuy');if(b)b.onclick=()=>{if(D.sd<D.price){toast(`별가루가 ${D.price-D.sd}개 모자라요`);return}if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent=`한 번 더 누르면 열려요`;b.classList.add('main');return}
   b.disabled=true;api('/api/pass/buy',{id:G.account.id,key:G.account.key},15000).then(r=>{data=r.pass;walSet(r.wallet);toast('프리미엄 패스를 열었어요!');render(p)}).catch(e=>{toast((e.data&&e.data.msg)||'열지 못했어요');render(p)})};
 const nx=el.querySelector('.sprow.cur')||el.querySelector('.sprow.nx'),tk=el.querySelector('.sptrack');if(nx&&tk&&tab==='pass')tk.scrollTop=Math.max(0,nx.offsetTop-tk.clientHeight/2+nx.clientHeight/2);}
function open(t){if(t)tab=t;if(!canRec()){toast('시즌 패스는 로그인해야 쓸 수 있어요');return}
 openPanel('pass','시즌 패스',`<div id="psB"></div>`,p=>{render(p);api('/api/pass',{id:G.account.id,key:G.account.key},15000).then(r=>{data=r;if(panelKind==='pass')render(p)}).catch(()=>{const e=p.querySelector('#psB');if(e)e.innerHTML='<p class="txt">불러오지 못했어요</p>'})})}
// 1등 세리머니: 내 스킨 전용 효과가 화면 가득 · 큰 모찌가 폴짝
function celebrate(title){const app=$('app');if(!app)return;const o0=$('celCv');if(o0)o0.remove();const c=document.createElement('canvas');c.id='celCv';const W=VW,H=VH,dpr=Math.min(2,devicePixelRatio||1);c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);app.appendChild(c);
 const g=c.getContext('2d'),sk=P.skin&&SKIN[P.skin]&&P.skin!=='sk_photo'?P.skin:null,tier=sk?(SK_TIER[sk]|0):-1,L=[],t0=performance.now()/1000;let last=0;title=title||'1등!';
 try{G.vib([60,40,60,40,140]);G.Music&&[523,659,784,1046].forEach((f,i)=>setTimeout(()=>G.Music.beep(f,.12),i*110))}catch(e){}
 const step=()=>{const now=performance.now()/1000,a=now-t0;if(a>3.4||!c.isConnected){c.remove();return}
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);g.globalAlpha=a>2.9?Math.max(0,1-(a-2.9)/.5):1;
  if(tier>=2){const col=TIER_C[tier],bw=W*(tier>=3?.28:.2),gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,hexA(col,0));gr.addColorStop(.7,hexA(col,.35));gr.addColorStop(1,hexA('#ffffff',.5));g.fillStyle=gr;g.fillRect(W/2-bw/2,0,bw,H)}
  if(now-last>.1&&a<2.5){last=now;if(sk)skBurst(L,sk,W/2+(Math.random()-.5)*W*.85,H*.15+Math.random()*H*.45,7,150);else{const cs=['#ff5a7a','#ffd23f','#5fd36a','#4fb8ff','#c77dff'];for(let i=0;i<7;i++)L.push({s:'dot',c:cs[i%5],x:Math.random()*W,y:-10,vx:(Math.random()-.5)*60,vy:60+Math.random()*80,g:120,t0:now,life:1.6,r:0})}}
  skpDraw(g,L,2.4);
  const pop=Math.min(1,a*3.5),hop=a<2.6?Math.abs(Math.sin(a*5.5))*H*.05:0,sc=Math.min(4.2,H/150)*(.6+.4*pop);
  const keep=ctx;ctx=g;try{drawMochi(W/2,H*.78-hop,{look:P.look,body:P.body||'#fff4e2',acc:P.acc,dx:0,dy:.4,t:a,walk:false,scale:sc})}finally{ctx=keep}
  g.textAlign='center';const fs=Math.round(Math.min(72,W/7)*(.5+.5*pop));g.font=`900 ${fs}px Galmuri11,system-ui,sans-serif`;g.lineWidth=fs/9;g.strokeStyle='#1a1030';g.strokeText(title,W/2,H*.28);
  const tg=g.createLinearGradient(0,H*.28-fs,0,H*.28);tg.addColorStop(0,'#fff6c0');tg.addColorStop(1,tier>=0?TIER_C[tier]:'#ffd23f');g.fillStyle=tg;g.fillText(title,W/2,H*.28);
  if(sk){g.font='800 15px Galmuri11,system-ui,sans-serif';g.lineWidth=4;const s2=`${SKIN[sk].n} 세리머니`;g.strokeText(s2,W/2,H*.28+24);g.fillStyle='#ffffff';g.fillText(s2,W/2,H*.28+24)}
  requestAnimationFrame(step)};requestAnimationFrame(step)}
G.celebrate=celebrate;
return{open,celebrate,get data(){return data}}})();
G.Pass=Pass;
