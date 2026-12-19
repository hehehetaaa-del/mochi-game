// =====================================================================
//  경쟁전: 6개 게임 중 (모찌 결투는 뺐어요) 서버가 고른 2개를 연달아 해서 랭크 포인트를 얻어요
//  브론즈 → 실버 → 골드 → 다이아몬드 → 신화 → 전설 → 마스터 → 프로
// =====================================================================
const Comp=(()=>{
const TN=['브론즈','실버','골드','다이아몬드','신화','전설','마스터','프로'],NEED=[100,300,500,2000,3000,4000,5000,0],GB=[17,30,36,67,84,80,84,90];
const JLIM=[60,50,50,40,35,30,30,30],JBIG=[null,null,null,[30,'매우 많은'],[30,'매우 많은'],[26,'엄청나게 많은'],[27,'엄청나게 많은'],[27,'엄청나게 많은']];
const LIVES=t=>t<=3?5:t===4?4:t<=6?3:2,HEARTS=t=>t>=5?2:3;
const GN={tag:'술래잡기',jump:'점프 타워',kart:'모찌 카트',balloon:'물풍선 전쟁',wall:'모찌 벽 통과',duel:'모찌 결투',rhythm:'리듬 모찌'};
const GOBJ=g=>({tag:G.Tag,jump:G.Jump,kart:G.Kart,balloon:G.Balloon,wall:G.Wall,duel:G.Duel,rhythm:G.Rhythm})[g];
// 봇 버프: 다이아몬드부터 점점 세지고(d: 다이아 1 → 프로 2), 승급전이면 더 세져요
// 전설부터(X=1 전설 · 2 마스터 · 3 프로) 봇이 아주 매우 강해져요
function buffOf(g,T,promo){const d=T>=3?1+(T-3)*.25:0,p=promo?1:0,X=T>=5?T-4:0;
 if(g==='tag'){if(T>=6)return{spd:1.15+.07*p};if(T===5)return{spd:1.1+.07*p};return{spd:1+.08*d+.07*p}} // 전설 +10% · 마스터 · 프로 +15%
 if(g==='kart'){if(T>=6)return{spd:1.2+.04*p,err:.02};if(T===5)return{spd:1.25+.04*p,err:.05};return{spd:1+.035*d+.04*p,err:Math.max(.3,1-.2*d-.2*p)}} // 전설 +25% · 마스터부터 +20% · 실수 거의 없음
 if(g==='balloon')return{rate:1+.2*d+.25*p+.4*X,aim:Math.max(.25,1-.1*d-.15*p-.12*X),spd:1+.05*d+.05*p+.08*X};
 if(g==='mugung')return{spd:1+.04*d+.04*p,err:Math.max(.3,1-.2*d-.2*p)};
 if(g==='duel')return{rate:1+.2*d+.25*p,aim:Math.max(.4,1-.12*d-.15*p),spd:1+.06*d+.06*p,def:Math.max(.6,1-.1*d-.1*p)};
 return{}}
const wallSpd=(T,promo)=>T*.045+(promo?.04:0)+(T>=5?(T-4)*.06:0);
function buffText(g,T,promo){if(g==='wall')return`벽 속도 +${Math.round(wallSpd(T,promo)*100)}%`;const b=buffOf(g,T,promo),pc=v=>`+${Math.round((v-1)*100)}%`,L=[];
 if(b.spd&&b.spd>1)L.push((g==='kart'?'봇 최고 속도 ':'봇 이동 속도 ')+pc(b.spd));if(b.rate&&b.rate>1)L.push('봇 공격 빈도 '+pc(b.rate));if(b.aim&&b.aim<1)L.push('봇 조준 정확도 +'+Math.round((1-b.aim)*100)+'%');
 if(b.err&&b.err<1)L.push(g==='mugung'?'봇이 늦게 멈추는 실수 -'+Math.round((1-b.err)*100)+'%':'봇 실수 -'+Math.round((1-b.err)*100)+'%');if(b.mass&&b.mass>1)L.push('봇 무게 '+pc(b.mass));if(b.def&&b.def<1)L.push('봇이 받는 피해 -'+Math.round((1-b.def)*100)+'%');return L.join(' · ')}
const C={on:false,cur:null,T:0,promo:false,bf:{},buffOf,lim:60,lives:5,mid:'',games:[],i:0,res:[],done:false,t0:0,watch:0,
 is(g){return this.on&&this.cur===g},report};
G.comp=C;
const myRank=()=>(G.soc&&G.soc.me&&G.soc.me.rank)||{t:0,p:0,need:100,n:'브론즈',w:0,games:0};
function badge(t,big){const c=G.RANK_C[t];return`<span class="cpb r${t}${big?' big':''}" style="background:${c[0]};color:${c[1]}${t===7?';box-shadow:0 0 0 2px #ffd23f inset':''}">${TN[t]}</span>`}
function bar(r){if(r.t>=7)return`<div class="cpbar"><i style="width:100%;background:#ffd23f"></i></div><p class="txt cpsm">프로 점수 ${r.p}점 · 계속 쌓여요</p>`;
 return`<div class="cpbar"><i style="width:${Math.min(100,Math.round(r.p/r.need*100))}%"></i></div><p class="txt cpsm">${r.p} / ${r.need} 포인트 · 다음 랭크 ${badge(r.t+1)}</p>`}
// 이 랭크에서 각 게임 규칙 한 줄
function ruleOf(g,t){const hi=t>=3;
 if(g==='tag')return'1등 · 2등은 포인트, 3등 · 4등은 포인트가 깎여요';
 if(g==='jump'){const b=JBIG[t];return`${JLIM[t]}초 안에 꼭대기까지!${b?` ${b[0]}초 안이면 ${b[1]} 가산점`:''}${hi?' · 빠를수록 더 받아요':''}`}
 if(g==='kart')return`8명 중 1~4등은 포인트, 6등부터 깎여요${hi?' · 1등이 2등보다 멀리 앞서면 가산점':''}`;
 if(g==='balloon')return`하트 ${HEARTS(t)}개로 시작 · 최후의 1명이면 포인트${hi?' · 하트가 많이 남으면 가산점':''}`;
 if(g==='mugung')return`6명 중 1~3등은 포인트, 4등부터 깎여요 · 한 번도 안 들키면 가산점${hi?'(많이)':''} · 25초 안에 터치하면 가산점`;
 if(g==='wall')return`1분 동안 버티면 포인트 (하트 3개) · 남은 하트 · 한 번도 안 부딪치기 · 아슬아슬 통과로 가산점${hi?'(많이)':''} · 랭크가 높을수록 벽이 빨라요`;
 if(g==='duel')return'무기는 랜덤! 쓰러뜨린 수로 등수가 정해져요';
 if(g==='rhythm')return`생명 ${LIVES(t)}개 · 노래는 랜덤(쉬운 곡 빼고) · 빠르기 · 완곡을 고르면 가산점${hi?'(많이)':''}`;return''}
// ---------------- 입장 화면 ----------------
// 조작법 → 경쟁전: 경쟁전 규칙 모음 (히든 퀘스트는 여기 안 나와요)
const LMUL=[.5,.7,1,1,1,2.5,3,3.5];let guideT=-1;
// 경쟁전이 바뀌면 여기에도 적어요 (최신이 위)
const CHANGES=['강등이 생겼어요: 포인트가 0 아래로 내려가면 아래 랭크로 떨어져요 (프로는 게임으로는 안 떨어져요)','술래잡기 봇 속도: 전설 +10% · 마스터 +15% · 프로 +15%','물풍선 전쟁: 모든 랭크 하트 3개 · 30초마다 아이템','카트 봇 속도: 전설 +25% · 마스터부터 +20% · 실수 거의 없음','점프 타워: 마스터 · 프로 제한 30초 · 27초 안이면 큰 가산점','한 게임 최대 −70점 · 두 게임 합쳐 최대 −140점','전설부터 지면 깎이는 양 ×2.5 · ×3 · ×3.5','경쟁전 기록도 순위표에 들어가요','경쟁전에서 이겨도 별가루는 없어요','시즌이 끝나면 랭크가 처음부터 다시 시작해요'];
function guide(t){if(t==null)t=guideT>=0?guideT:myRank().t;guideT=t;const G2=['tag','jump','kart','balloon','wall','rhythm'];
 openPanel('compguide','⚔️ 경쟁전 규칙',`<div class="txt" style="line-height:1.55;white-space:normal">
 <b>어떻게 해요?</b><br>• 술래잡기 · 점프 타워 · 모찌 카트 · 물풍선 전쟁 · 모찌 벽 통과 · 리듬 모찌 중에서 <b>랜덤으로 2개</b>를 연달아 해요.<br>• 잘하면 포인트를 받고, 못하면 깎여요. 두 게임 합계가 0 이하면 <b>경쟁전 패배</b>로 더 깎여요.<br>• 중간에 나가면 그 게임은 진 걸로 쳐요.<br>• 한 게임에 깎이는 포인트는 <b>최대 70점</b>, 두 게임 합쳐 <b>최대 140점</b>이에요.<br>• 포인트가 0 아래로 내려가면 <b>아래 랭크로 강등</b>돼요 (예: 골드 1점에서 −5 → 실버 296점). 브론즈는 0에서 멈추고, 프로는 게임으로는 0에서 멈춰요.<br>• 다음 랭크에 거의 닿으면 <b>승급전</b>! 봇이 더 강해지지만 잘하면 바로 승급해요.<br>• 프로는 끝이 없어서 포인트가 계속 쌓여요.<br>• 경쟁전 랭크는 <b>시즌 패스와 같이</b> 시즌이 끝나면 브론즈 0점부터 다시 시작해요.<br>• 이기면 코인 60 · 지면 코인 20, 그리고 경험치를 받아요. (별가루는 없어요)<br>• 경쟁전에서 세운 기록도 순위표에 들어가요.
 <br><br><b>최근 바뀐 점</b><br>${CHANGES.map(c=>'• '+c).join('<br>')}
 <br><br><b>랭크 올리기</b><br>${TN.slice(0,7).map((n,i)=>`${n} → ${TN[i+1]}: ${NEED[i]}포인트`).join('<br>')}
 </div><div class="sec">랭크별 규칙 · 봇 강화</div><div class="lrbtns" style="margin:4px 0 8px">${TN.map((n,i)=>`<button class="pb${i===t?' main':''}" data-gt="${i}" style="padding:6px 8px;font-size:12px">${n}</button>`).join('')}</div>
 <div class="txt cpsm" style="white-space:normal">${badge(t)} 이기면 기본 <b>+${GB[t]}</b> · 지면 깎이는 양 <b>×${LMUL[t]}</b>${t>=5?' <span style="color:#ff8a8a">(전설부터는 깎이는 게 커요)</span>':''} · 봇: ${['조금 약해요','보통이에요','조금 강해요','강해요','꽤 강해요','아주 매우 강해요','엄청나게 강해요','최강이에요'][t]}</div>
 <div class="rcres">${G2.map(g=>{const bt=buffText(g,t,false);return`<div class="q"><b>${GN[g]}</b><br><small>${ruleOf(g,t)}</small>${bt?`<br><small style="color:#ff9a8a">봇 강화: ${bt}</small>`:''}</div>`}).join('')}</div>
 <div class="btns"><button class="pb" id="cgBack">조작법으로</button><button class="pb main" data-close>확인</button></div>`,
 p=>{p.querySelectorAll('[data-gt]').forEach(b=>b.onclick=()=>guide(+b.dataset.gt));p.querySelector('#cgBack').onclick=()=>{closePanel();guideT=-1;G.showHelp()}})}
// ---- 히든 퀘스트를 받는 순간: 아주 간지 나게! (빛줄기 · 왕관 · 반짝이 · 팡파르) ----
function throneReveal(th,prev){if(document.getElementById('thrRev'))return;
 if(!document.getElementById('thrCss')){const st=document.createElement('style');st.id='thrCss';st.textContent=`
#thrRev{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;overflow:hidden;font-family:Galmuri11,system-ui,sans-serif;animation:thrIn .5s ease-out both;cursor:pointer}
#thrRev .bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,var(--c2) 0%,#0a0614 60%,#000 100%);opacity:.96}
#thrRev .rays{position:absolute;left:50%;top:45%;width:260vmax;height:260vmax;margin:-130vmax 0 0 -130vmax;background:repeating-conic-gradient(from 0deg,var(--c1) 0deg 6deg,transparent 6deg 18deg);opacity:.32;animation:thrSpin 14s linear infinite;mask-image:radial-gradient(circle,#000 0,#000 18%,transparent 60%);-webkit-mask-image:radial-gradient(circle,#000 0,#000 18%,transparent 60%)}
#thrRev .ring{position:absolute;left:50%;top:45%;width:40px;height:40px;margin:-20px 0 0 -20px;border:4px solid var(--c1);border-radius:50%;animation:thrRing 1.6s ease-out .2s both}
#thrRev .ring.b{animation-delay:.55s}
#thrRev .box{position:relative;text-align:center;color:#fff;padding:20px;max-width:560px}
#thrRev .tag{display:inline-block;letter-spacing:6px;font-size:13px;color:var(--c1);border:1px solid var(--c1);padding:4px 12px;border-radius:20px;animation:thrFade .6s .3s both;text-shadow:0 0 8px var(--c1)}
#thrRev .ico{font-size:110px;line-height:1.1;margin:10px 0 4px;filter:drop-shadow(0 0 24px var(--c1)) drop-shadow(0 0 60px var(--c1));animation:thrDrop 1s cubic-bezier(.2,1.6,.4,1) .45s both,thrFloat 2.4s ease-in-out 1.5s infinite}
#thrRev .t{font-size:clamp(30px,8vw,56px);font-weight:700;background:linear-gradient(90deg,var(--c1),#fff,var(--c1),#fff,var(--c1));background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:thrZoom .8s cubic-bezier(.2,1.4,.4,1) .9s both,thrShine 2.6s linear 1.7s infinite;filter:drop-shadow(0 3px 0 #000)}
#thrRev .d{font-size:15px;line-height:1.6;opacity:.92;margin-top:10px;animation:thrFade .8s 1.4s both}
#thrRev .go{margin-top:18px;padding:12px 28px;font:700 16px Galmuri11,system-ui;border:0;border-radius:14px;color:#1a1020;background:linear-gradient(180deg,#fff,var(--c1));box-shadow:0 0 24px var(--c1);animation:thrFade .6s 2s both}
#thrRev i{position:absolute;width:6px;height:6px;background:var(--c1);box-shadow:0 0 10px var(--c1);animation:thrSpark var(--d) linear var(--w) infinite}
@keyframes thrIn{from{opacity:0}to{opacity:1}}@keyframes thrSpin{to{transform:rotate(360deg)}}@keyframes thrRing{from{transform:scale(1);opacity:1}to{transform:scale(40);opacity:0}}
@keyframes thrFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes thrDrop{from{opacity:0;transform:translateY(-160px) scale(2.4) rotate(-25deg)}to{opacity:1;transform:none}}
@keyframes thrFloat{50%{transform:translateY(-10px) rotate(3deg)}}@keyframes thrZoom{from{opacity:0;transform:scale(3);letter-spacing:30px}to{opacity:1;transform:none;letter-spacing:2px}}
@keyframes thrShine{to{background-position:-300% 0}}@keyframes thrSpark{from{transform:translateY(0) scale(1);opacity:1}to{transform:translateY(-110vh) scale(.2);opacity:0}}`;document.head.appendChild(st)}
 const keep=th.role==='keep',el=document.createElement('div');el.id='thrRev';el.style.setProperty('--c1',keep?'#ffd23f':'#ff4d7a');el.style.setProperty('--c2',keep?'#5a3a06':'#4a0a2a');
 const tag=prev?(keep?'왕좌의 주인이 바뀌었어요':'왕좌를 빼앗겼어요'):'히든 퀘스트 해금';
 const desc=keep?`프로 1위! 지금부터 당신이 <b>왕좌의 주인</b>이에요.<br>시즌이 끝날 때까지 1위를 지키면 칭호 「${ordKo(th.s)} 정점에 선 자」를 받아요.`
  :`프로 1위 ${esc(th.top||'')}님이 왕좌에 앉아 있어요 (${th.topP}점).<br>그 점수를 넘으면 왕좌가 당신 것이 돼요! 탈환하는 동안 오르는 포인트는 50% 줄어요.`;
 let sp='';for(let i=0;i<34;i++)sp+=`<i style="left:${Math.random()*100}%;top:${100+Math.random()*20}%;--d:${2.5+Math.random()*3}s;--w:${Math.random()*3}s;transform:scale(${.5+Math.random()})"></i>`;
 el.innerHTML=`<div class="bg"></div><div class="rays"></div><div class="ring"></div><div class="ring b"></div>${sp}<div class="box"><div class="tag">✦ ${tag} ✦</div><div class="ico">${keep?'👑':'⚔️'}</div><div class="t">${keep?'왕좌를 지켜라':'왕좌를 탈환해라'}</div><div class="d">${desc}</div><button class="go">${keep?'왕좌를 지키겠어요':'탈환하러 가요'}</button></div>`;
 document.body.appendChild(el);let ok=false;setTimeout(()=>ok=true,1600);el.onclick=()=>{if(!ok)return;el.style.transition='opacity .4s';el.style.opacity='0';setTimeout(()=>el.remove(),420)};
 try{G.vib&&G.vib(keep?[60,40,60,40,200]:[120,60,120])}catch(e){}
 // 팡파르
 try{const A=new(window.AudioContext||window.webkitAudioContext)(),t0=A.currentTime+.4,N=keep?[523,659,784,1047,784,1047,1319]:[392,466,587,784,698,932,1175],D=[.14,.14,.14,.3,.14,.14,.7];let t=t0;
  N.forEach((f,i)=>{for(const [ty,v] of [['square',.05],['triangle',.09]]){const o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.value=f*(ty==='triangle'?.5:1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+D[i]+.25);o.connect(g);g.connect(A.destination);o.start(t);o.stop(t+D[i]+.3)}t+=D[i]});
  const bm=A.createOscillator(),bg=A.createGain();bm.type='sine';bm.frequency.setValueAtTime(70,t0);bm.frequency.exponentialRampToValueAtTime(35,t0+1);bg.gain.setValueAtTime(.35,t0);bg.gain.exponentialRampToValueAtTime(.001,t0+1.2);bm.connect(bg);bg.connect(A.destination);bm.start(t0);bm.stop(t0+1.3)}catch(e){}}
setInterval(()=>{try{const me=G.soc&&G.soc.me,acc=G.account&&G.account.id;if(!me||!acc||G.scene!=='plaza'||G.paused||document.getElementById('thrRev'))return;const th=me.throne,cur=th?th.role+':'+th.s:'',K='mochi_thr_'+acc;let old=null;try{old=localStorage.getItem(K)}catch(e){}
 if(cur===(old||''))return;try{localStorage.setItem(K,cur)}catch(e){}if(th){const pr=old&&old.split(':')[1]===String(th.s)?old.split(':')[0]:null;throneReveal(th,pr)}}catch(e){}},1500);
// 히든 퀘스트 (프로만 보여요)
function throneBox(){const th=G.soc&&G.soc.me&&G.soc.me.throne;if(!th)return'';const d=Math.max(0,Math.ceil((th.end-Date.now())/864e5));
 return th.role==='keep'?`<div class="cpthr keep"><b>👑 히든 퀘스트 · 왕좌를 지켜라</b><small>지금 프로 1위예요! 시즌이 끝날 때(${d}일 남음)까지 1위를 지키면 칭호 「${ordKo(th.s)} 정점에 선 자」를 받아요.</small></div>`
 :`<div class="cpthr take"><b>⚔️ 히든 퀘스트 · 왕좌를 탈환해라</b><small>프로 1위 ${esc(th.top)}님(${th.topP}점)을 넘으면 왕좌를 지켜라 퀘스트로 바뀌어요. 내 점수 ${th.my}점 · 탈환하는 동안 오르는 포인트가 50% 줄어요 · ${d}일 남음</small></div>`}
const ordKo=n=>['','첫번째','두번째','세번째','네번째','다섯번째','여섯번째','일곱번째','여덟번째','아홉번째','열번째'][n]||`${n}번째`;
function openLobby(){const r=myRank(),login=typeof canRec==='function'&&canRec();
 openPanel('comp','경쟁전',`<div class="cpme">${badge(r.t,true)}<div style="flex:1"><b style="font-size:16px">${esc(G.settings.nick||'모찌')}</b><p class="txt cpsm" style="margin:2px 0">경쟁전 ${r.games||0}판 · ${r.w||0}승</p>${bar(r)}</div></div>
 <p class="txt">술래잡기 · 점프 타워 · 모찌 카트 · 물풍선 전쟁 · 모찌 벽 통과 · 리듬 모찌 중에서 <b>랜덤으로 2개</b>를 연달아 해요.<br>잘하면 포인트를 얻어 랭크가 올라가요. 랭크가 높을수록 봇이 강해져요!<br><small style="color:#ffb3b3">진 게임은 포인트가 깎이고, 경쟁전에서 지면(두 게임 합계가 0 이하) 패배 점수가 더 깎여요. 전설부터는 깎이는 포인트가 커요. 단, 한 게임에 깎이는 건 최대 70점(두 게임 합쳐 최대 140점)이에요.</small><br><small>경쟁전 랭크는 시즌 패스와 같이 시즌이 끝나면 처음부터 다시 시작해요.</small></p>${throneBox()}
 ${G.soc&&G.soc.me&&G.soc.me.admin?`<div class="sec">관리자 · 내 티어 바꾸기</div><div class="rcres"><div class="q" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">${TN.map((n,i)=>`<button class="pb${i===r.t?' main':''}" data-adt="${i}" style="padding:6px 8px;font-size:12px">${n}</button>`).join('')}<input id="adP" type="number" min="0" value="${r.p||0}" style="width:90px;font-size:16px;padding:6px;border-radius:6px;border:0"><span class="txt cpsm">포인트</span></div></div>`:''}
 <div class="btns" style="margin:8px 0"><button class="pb main big" id="cpGo"${login?'':' disabled'}>경쟁전 시작</button></div>${login?'':'<p class="txt cpsm" style="color:#ffb3c4">경쟁전은 로그인해야 할 수 있어요 (랭크가 계정에 저장돼요)</p>'}
 <div class="sec">지금 내 랭크(${TN[r.t]})의 규칙</div><div class="rcres">${Object.keys(GN).filter(g=>g!=='duel').map(g=>`<div class="q"><b>${GN[g]}</b><br><small>${ruleOf(g,r.t)}</small></div>`).join('')}</div>
 <div class="sec">랭크 올리기</div><div class="rcres">${TN.slice(0,7).map((n,i)=>`<div class="q">${badge(i)} → ${badge(i+1)}<span style="float:right">${NEED[i]} 포인트</span></div>`).join('')}</div>
 <div class="sec">경쟁전 랭킹</div><div class="rcres" id="cpTop"><div class="q">불러오는 중…</div></div>`,
 p=>{const b=p.querySelector('#cpGo');if(b)b.onclick=()=>begin();
  p.querySelectorAll('[data-adt]').forEach(el=>el.onclick=async()=>{try{const v=await api('/api/comp/setrank',{id:G.account.id,key:G.account.key,t:+el.dataset.adt,p:+($('adP').value||0)});if(G.soc.me){G.soc.me.rank=v.rank;G.soc.me.throne=v.throne}toast(`관리자: ${v.rank.n} ${v.rank.p}포인트로 바꿨어요`);openLobby()}catch(e){toast('바꾸지 못했어요')}});
  api('/api/comp/top',null,12000).then(L=>{const el=$('cpTop');if(!el)return;el.innerHTML=L&&L.length?L.map((q,i)=>`<div class="q"><b>${i+1}</b> ${esc(q.nick)} ${badge(q.t)}<span style="float:right">${q.t>=7?'프로 점수 ':''}${q.p}</span></div>`).join(''):'<div class="q">아직 기록이 없어요. 첫 번째 주인공이 되어 보세요!</div>'}).catch(()=>{const el=$('cpTop');if(el)el.innerHTML='<div class="q">랭킹을 불러오지 못했어요</div>'})})}
// ---------------- 한 판 ----------------
// 진행 중인 경쟁전을 기기에 저장해 둬요 (앱이 꺼져도 이어 하거나 결과를 다시 보낼 수 있게)
const PK=()=>'mochi_comp_pend_'+((G.account&&G.account.id)||'');
function pendSave(){try{localStorage.setItem(PK(),JSON.stringify({mid:C.mid,games:C.games,T:C.T,promo:C.promo,lim:C.lim,lives:C.lives,i:C.i,res:C.res,t:Date.now()}))}catch(e){}}
function pendGet(){try{const o=JSON.parse(localStorage.getItem(PK())||'null');return o&&o.mid&&Date.now()-o.t<12*3600e3?o:null}catch(e){return null}}
function pendClear(){try{localStorage.removeItem(PK())}catch(e){}}
async function begin(force){if(C.starting)return;if(C.on&&C.i===0&&!C.cur){intro();return}if(C.on)return;const pd=pendGet();if(pd&&!force){resumeAsk(pd);return}
 C.starting=true;try{const r=await api('/api/comp/start',{id:G.account.id,key:G.account.key,prev:pd?{mid:pd.mid,res:pd.res}:undefined,abandon:force?1:0},15000);pendClear();
  Object.assign(C,{on:true,cur:null,mid:r.mid,games:r.games,T:r.T,promo:!!r.promo,lim:r.lim||JLIM[r.T],lives:LIVES(r.T),i:0,res:[],done:false,t0:Date.now()});pendSave();
  if(r.prev){try{if(G.soc&&G.soc.me)G.soc.me.rank=r.rank}catch(e){}toast(`지난 경쟁전은 끝내지 않아서 ${r.prev.total>=0?'+':''}${r.prev.total} 포인트로 기록됐어요`)}
  try{fetch((typeof wsBase==='function'&&wsBase()||'')+'/api/play',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({g:'comp',id:G.account.id,key:G.account.key})}).catch(()=>{})}catch(e){}
  intro()}catch(e){toast('경쟁전을 시작하지 못했어요. 잠시 뒤 다시 해 보세요')}finally{C.starting=false}}
// 끝내지 않은 경쟁전: 이어 하기 · 결과 저장 · 그만두기
function resumeAsk(pd){const done=pd.i>=2;
 openPanel('compres2','끝나지 않은 경쟁전',`<p class="txt">${done?'두 게임을 다 했는데 결과가 아직 저장되지 않았어요.':`경쟁전 ${pd.i}/2 게임까지 했어요. 이어서 할 수 있어요!`}</p>
  <div class="rcres">${pd.games.map((g,i)=>`<div class="q"><b>${i+1}. ${GN[g]}</b><span style="float:right">${i<pd.i?rawLine(g,pd.res[i]):'아직 안 함'}</span></div>`).join('')}</div>
  <div class="btns">${done?'<button class="pb main" id="crS">결과 저장하기</button>':'<button class="pb main" id="crR">이어서 하기</button>'}<button class="pb" id="crN">${done?'저장 안 하고 새로 시작':'그만두고 새로 시작 (남은 게임은 진 걸로)'}</button></div>`,
  p=>{const S=p.querySelector('#crS'),R=p.querySelector('#crR');
   if(S)S.onclick=()=>{Object.assign(C,{on:true,cur:null,...pd,done:true});finish()};
   if(R)R.onclick=()=>{Object.assign(C,{on:true,cur:null,...pd,done:false,t0:Date.now()});if(C.i===0)intro();else midPanel(C.games[0],rawLine(C.games[0],C.res[0]))};
   p.querySelector('#crN').onclick=()=>showDialog('정말 새로 시작할까요?',done?'저장 안 한 결과는 사라져요.':'하지 않은 게임은 진 걸로 쳐서 포인트가 깎여요.',[{label:'아니요',main:true,fn:()=>resumeAsk(pd)},{label:'새로 시작',fn:()=>begin(true)}])})}
function intro(){const t=C.T;openPanel('compgo',(C.promo?'승급전! · ':'경쟁전 · ')+TN[t],`${C.promo?`<div class="cppromo">승급전<small>두 게임 다 잘하면 ${TN[t+1]}(으)로 승급! 대신 봇이 매우 강해요</small></div>`:''}<p class="txt">이번 경쟁전 게임이에요! ${badge(t)} 랭크라서 봇이 ${['조금 약해요','보통이에요','조금 강해요','강해요','꽤 강해요','아주 매우 강해요','엄청나게 강해요','최강이에요'][t]}.</p>${t>=5?`<p class="txt" style="color:#ff8a8a">⚠️ 전설부터는 봇이 아주 매우 강하고, 지면 포인트가 <b>${['','','','','','2.5','3','3.5'][t]}배</b> 깎여요! (한 게임에 최대 70점, 합쳐서 최대 140점)</p>`:''}
 <div class="rcres">${C.games.map((g,i)=>{const bt=buffText(g,t,C.promo);return`<div class="q"><b>${i+1}. ${GN[g]}</b><br><small>${ruleOf(g,t)}</small>${bt?`<br><small style="color:#ff9a8a">봇 버프: ${bt}</small>`:''}</div>`}).join('')}</div>
 <p class="txt cpsm">게임 안에서 중간에 나가면 그 게임은 진 걸로 쳐요. 지금 「나중에 하기」를 누르면 포인트는 안 깎이고, 다음에 같은 게임으로 이어서 해요.</p><div class="btns"><button class="pb main" id="cpS">1번째 게임 시작 · ${GN[C.games[0]]}</button><button class="pb" id="cpL">나중에 하기 (안 깎여요)</button></div>`,
 p=>{p.querySelector('#cpS').onclick=()=>launch(C.games[0]);p.querySelector('#cpL').onclick=()=>{pendSave();C.on=false;closePanel();toast('다음에 경쟁전을 누르면 같은 게임으로 이어서 해요')}})}
function launch(g){C.bf=buffOf(g,C.T,C.promo);if(g==='rhythm'){rhythmOpt();return}closePanel();C.cur=g;C.done=false;C.lt=Date.now();
 try{if(g==='tag')G.Tag.start(4);else if(g==='jump')G.Jump.start(null);else if(g==='kart'){const n=(G.Kart.TRACKS||[0,1,2]).length||3;G.Kart.start(Math.floor(Math.random()*n),null)}else if(g==='balloon')G.Balloon.start(null);else if(g==='wall')G.Wall.start(null);else if(g==='duel')G.Duel.start(null)}
 catch(e){console.error(e);report(g,{quit:1});return}
 setTimeout(()=>{if(C.is(g))toast(`경쟁전 ${C.i+1}/2 · ${GN[g]} · ${ruleOf(g,C.T)}`)},700);watch()}
function rhythmOpt(){let sp=1,full=false;const R=G.Rhythm;
 const draw=()=>{const hi=C.T>=3;openPanel('comprm','리듬 모찌 · 경쟁전',`<p class="txt">노래는 랜덤이에요 (쉬운 곡은 빠져요). 생명 ${C.lives}개를 다 잃지 않으면 포인트!</p>
  <div class="sec">빠르기</div><div class="c3pp">${[[1,'보통'],[1.25,'1.25배'],[1.5,'1.5배']].map(([v,l])=>`<button class="pb${sp===v?' main':''}" data-sp="${v}">${l}<small style="display:block;opacity:.8">${v===1?'가산점 없음':`가산점 +${v===1.5?(hi?80:20):(hi?40:10)}%`}</small></button>`).join('')}</div>
  <div class="sec">길이</div><div class="c3pp"><button class="pb${!full?' main':''}" data-fu="0">짧게<small style="display:block;opacity:.8">가산점 없음</small></button><button class="pb${full?' main':''}" data-fu="1">완곡 (끝까지)<small style="display:block;opacity:.8">가산점 +${hi?30:10}%</small></button></div>
  <div class="btns"><button class="pb main" id="cpRm">시작!</button></div>`,p=>{
  p.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{sp=+b.dataset.sp;draw()});p.querySelectorAll('[data-fu]').forEach(b=>b.onclick=()=>{full=b.dataset.fu==='1';draw()});
  p.querySelector('#cpRm').onclick=()=>{closePanel();const pool=R.SONGS.filter(s=>(s.lv||1)>=2),song=pool[Math.floor(Math.random()*pool.length)];C.cur='rhythm';C.done=false;C.lt=Date.now();
   try{R.setFull(full);R.setSpd(sp);R.start(song)}catch(e){console.error(e);report('rhythm',{quit:1});return}setTimeout(()=>{if(C.is('rhythm'))toast(`경쟁전 ${C.i+1}/2 · ${song.name} · ${sp}배 빠르기${full?' · 완곡':''}`)},600);watch()}})};draw()}
// 게임을 나가 버리면 진 걸로
function watch(){clearInterval(C.watch);C.watch=setInterval(()=>{if(!C.on||!C.cur){clearInterval(C.watch);return}const o=GOBJ(C.cur);if(Date.now()-C.lt>2500&&o&&!o.running&&!C.done)report(C.cur,{quit:1})},500)}
function report(g,d){if(!C.on||C.cur!==g||C.done)return;C.done=true;clearInterval(C.watch);C.res[C.i]=d||{quit:1};C.cur=null;
 try{if(g==='rhythm')G.Rhythm.setSpd(1);const o=GOBJ(g);if(o&&o.running)o.stop()}catch(e){}
 const line=rawLine(g,d);C.i++;pendSave();
 if(C.i<2)setTimeout(()=>midPanel(g,line),350);
 else setTimeout(finish,350)}
function midPanel(g,line){{const nx=C.games[1];openPanel('compmid','경쟁전 1/2 끝!',`<div class="rcres"><div class="q"><b>${GN[g]}</b><span style="float:right">${line}</span></div></div>
  <p class="txt">다음 게임은 <b>${GN[nx]}</b>이에요!<br><small>${ruleOf(nx,C.T)}</small>${buffText(nx,C.T,C.promo)?`<br><small style="color:#ff9a8a">봇 버프: ${buffText(nx,C.T,C.promo)}</small>`:''}</p><div class="btns"><button class="pb main" id="cpN">2번째 게임 시작 · ${GN[nx]}</button><button class="pb" id="cpQ">그만두기 (진 걸로 쳐요)</button></div>`,
  p=>{p.querySelector('#cpN').onclick=()=>launch(nx);p.querySelector('#cpQ').onclick=()=>showDialog('정말 그만둘까요?',`남은 게임(${GN[nx]})은 진 걸로 쳐서 포인트가 깎여요.`,[{label:'계속 하기',main:true,fn:()=>midPanel(C.games[0],rawLine(C.games[0],C.res[0]))},{label:'그만두기',fn:()=>{C.res[1]={quit:1};C.i=2;pendSave();finish()}}])})}}
function rawLine(g,d){if(!d||d.quit)return d&&d.why?d.why:'중간에 나감';if(g==='jump')return d.t?`${d.t.toFixed(1)}초 골인`:'시간 초과';if(g==='rhythm')return d.ok?`성공 · 정확도 ${d.acc}%`:'생명을 다 잃었어요';if(g==='mugung')return`${d.place}등 / ${d.n}명${d.ft?` · ${d.ft}초 터치`:''}${d.c?` · ${d.c}번 들킴`:' · 안 들킴'}`;if(g==='wall')return d.ok?`1분 버팀 · 하트 ${d.hp}개 · ${d.sc|0}개 통과`:`${d.sc|0}개 통과하고 납작`;if(g==='balloon')return d.place===1?`우승 · 하트 ${d.hp}개`:`${d.place}등`;return`${d.place}등 / ${d.n}명`}
// 결과 저장: 실패하면 몇 번 더 시도하고, 그래도 안 되면 기기에 남겨 뒀다가 다시 보내요
async function finish(){if(C.saving)return;C.saving=true;const old=myRank();let r=null,gone=false;C.cur=null;
 openPanel('compsave','경쟁전 결과 저장 중',`<p class="txt" id="csT">결과를 저장하고 있어요…</p>`);
 const waits=[0,1500,3000,6000,10000,15000];
 for(let k=0;k<waits.length&&!r&&!gone;k++){if(waits[k]){const t=$('csT');if(t)t.textContent=`인터넷이 느려요. 다시 저장하는 중… (${k}/${waits.length-1})`;await new Promise(z=>setTimeout(z,waits[k]))}
  try{r=await api('/api/comp/end',{id:G.account.id,key:G.account.key,mid:C.mid,res:C.res},15000)}catch(e){if(e&&e.message==='match')gone=true}}
 C.saving=false;
 if(!r){C.on=false;if(gone){pendClear();openPanel('compsave','저장하지 못했어요',`<p class="txt">이 경쟁전은 서버에서 찾을 수 없어요. (다른 기기에서 새 경쟁전을 시작했을 수 있어요)</p><div class="btns"><button class="pb main" id="csB">닫기</button></div>`,p=>p.querySelector('#csB').onclick=()=>closePanel());return}
  openPanel('compsave','저장하지 못했어요',`<p class="txt">인터넷이 연결되지 않아 결과를 저장하지 못했어요.<br>결과는 이 기기에 남아 있어요. 다음에 앱을 열면 자동으로 다시 저장해요.</p><div class="btns"><button class="pb main" id="csR">다시 저장하기</button><button class="pb" id="csB">나중에</button></div>`,
   p=>{p.querySelector('#csR').onclick=()=>{C.on=true;finish()};p.querySelector('#csB').onclick=()=>closePanel()});return}
 pendClear();C.on=false;C.cur=null;try{if(G.soc&&G.soc.me)G.soc.me.rank=r.rank;if(r.wallet)walSet(r.wallet);if(r.ev&&r.ev.length)G.emit('earned',{ev:r.ev});netSend(true)}catch(e){}
 try{const i=PLAZA.portals.findIndex(p=>p.game==='comp');if(i>=0&&G.scene==='plaza')G.placeAt(PLAZA.portals[i])}catch(e){}
 const nr=r.rank,up=r.up;if(up){G.vib&&G.vib([80,50,80,50,160]);sfxUp()}if(r.win&&G.celebrate)setTimeout(()=>G.celebrate(up?'승급!':'승리!'),400);
 openPanel('compres',up?'승급!':r.down?'강등':'경쟁전 결과',`${up?`<div class="cpup">${badge(old.t,true)} <span style="font-size:22px">→</span> ${badge(nr.t,true)}<p class="txt" style="color:#ffd23f;font-size:18px;margin:6px 0">${TN[nr.t]} 승급을 축하해요!</p></div>`:''}${r.down?`<div class="cpup">${badge(old.t,true)} <span style="font-size:22px">→</span> ${badge(nr.t,true)}<p class="txt" style="color:#ff8a8a;font-size:18px;margin:6px 0">${TN[nr.t]}(으)로 강등됐어요… 다시 올라가 봐요!</p></div>`:''}
  <p class="txt" style="font-size:26px;text-align:center;margin:4px 0;color:${r.win?'#7dff8a':'#ff8a8a'}">${r.win?'승리!':'아쉬워요'}</p>
  <div class="rcres">${r.lines.map(l=>`<div class="q"><b>${l.n}</b> <small>${esc(l.why)}</small><span style="float:right;color:${l.pts>=0?'#7dff8a':'#ff8a8a'}">${l.pts>=0?'+':''}${l.pts}</span></div>`).join('')}
  <div class="q"><b>합계</b><span style="float:right;font-size:16px;color:${r.total>=0?'#7dff8a':'#ff8a8a'}">${r.total>=0?'+':''}${r.total} 포인트</span></div></div>
  <div class="cpme" style="margin-top:8px">${badge(nr.t,true)}<div style="flex:1">${bar(nr)}</div></div><p class="txt cpsm">코인 +${r.coins}</p>
  <div class="btns"><button class="pb main" id="cpA">한 판 더</button><button class="pb" id="cpB">광장으로</button></div>`,
  p=>{p.querySelector('#cpA').onclick=()=>{closePanel();begin()};p.querySelector('#cpB').onclick=()=>closePanel()})}
function sfxUp(){try{const a=G.audioCtx||new (window.AudioContext||window.webkitAudioContext)();G.audioCtx=a;[523,659,784,1047].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.08,a.currentTime+i*.12);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+i*.12+.3);o.connect(g).connect(a.destination);o.start(a.currentTime+i*.12);o.stop(a.currentTime+i*.12+.32)})}catch(e){}}
G.on('enterGame',g=>{if(g==='comp')openLobby()});
(()=>{let tried='';setInterval(()=>{try{if(!G.started||C.on||C.starting||!canRec()||G.scene!=='plaza')return;const pd=pendGet();if(!pd||tried===pd.mid)return;tried=pd.mid;
  if(pd.i>=2){if(!panelKind){Object.assign(C,{on:true,cur:null,...pd,done:true});finish()}}else toast('끝나지 않은 경쟁전이 있어요. 경쟁전 포탈에서 이어서 할 수 있어요')}catch(e){}},3000)})();
return{openLobby,begin,state:C,ruleOf,launch,buffOf,buffText,wallSpd,throneBox,guide,throneReveal}})();
G.Comp=Comp;
