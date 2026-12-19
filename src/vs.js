// =====================================================================
//  게임 시작 전 카운트다운 동안 보여 주는 플레이어 카드 (VS 화면)
//  카드 배경 = 경쟁전 랭크 · 테두리 위 가운데 = 랭크 엠블럼 · 가운데 = 모찌
//  아래 = 닉네임 · 칭호 · 레벨
// =====================================================================
const VS=(()=>{
let key=null,el=null,shown=false,dismissed=false,lastTick=0,raf=0,ems=[],wd=0,countEl=null;
const BOT_TT=['연습벌레','말랑 장인','봇 모찌','쫀득한 실력','꿀떡 수집가','동네 고수'];
const hs=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
function infoOf(q){const me=G.soc&&G.soc.me,nm=String(q.name||'모찌').slice(0,12);
 if(q.me){return{nm,me:1,lv:me&&me.lv||0,rk:me&&me.rank&&me.rank.games>0?me.rank.t:-1,tt:me&&me.tt||'',sk:P.skin||null,ph:P.skin==='sk_photo'?(P.look&&P.look.ph||''):'',look:P.look||{hat:'sprout'},body:P.body||'#fff4e2',acc:P.acc||null,ev:P.ev||0}}
 const id=q.pid||q.id||q.peer||'',pi=G.plInfo&&G.plInfo(id);
 if(pi&&!q.bot)return{nm,lv:pi.lv||0,rk:pi.rk,tt:pi.tt||'',sk:pi.sk,ph:pi.ph,look:{hat:'sprout',ph:pi.ph},body:q.body||'#e3f0ff'};
 if(q.remote&&!q.bot&&!/^b(ot)?\d+$/.test(id))return{nm,lv:0,rk:-1,tt:'',sk:null,ph:'',look:{hat:'sprout'},body:q.body||'#e3f0ff'};
 // 봇: 이름으로 레벨·칭호를 정해요. 경쟁전에서는 내 랭크와 같은 랭크
 const h=hs(nm),c=G.comp&&G.comp.on?G.comp.T:-1;
 return{nm,bot:1,lv:5+h%26+(c>0?c*6:0),rk:c,tt:BOT_TT[h%BOT_TT.length],sk:null,ph:'',look:{hat:'sprout'},body:q.body||'#ffe0e6'}}
function mochiCv(o){const c=document.createElement('canvas');c.width=c.height=160;c.className='vsmo';const keep=ctx;ctx=c.getContext('2d');
 try{ctx.scale(2.5,2.5);drawMochi(32,56,{skin:o.sk||null,ph:o.ph||'',body:o.body,look:o.sk?{ph:o.ph||''}:o.look,acc:o.acc||null,ev:o.ev||0,dx:0,dy:.4,t:1,walk:false,scale:1.3})}catch(e){}finally{ctx=keep}return c}
const esc2=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
function build(list){hide(true);const app=$('app');el=document.createElement('div');el.id='vsOv';
 const n=Math.min(8,list.length),per=VH>VW*1.1?Math.min(n,2):n<=4?n:Math.ceil(n/2),gap=n>4?8:12,vw=VW,vh=VH,rows=Math.ceil(n/per);
 let w=Math.min(n<=2?190:170,(vw-28-gap*(per-1))/per);w=Math.min(w,((vh-90)/rows-30)/1.42);w=Math.max(70,Math.floor(w));
 const inf=list.slice(0,8).map(infoOf);
 el.innerHTML=`<div class="vsbg"></div><div class="vsrow" style="gap:${30}px ${gap}px;max-width:${per*(w+gap)}px"></div><div class="vscd"><span>매치<br>시작까지:</span><b>-</b></div>${n===2?'<div class="vsvs">VS</div>':''}<div class="vstip">화면을 누르면 닫혀요</div>`;
 const row=el.querySelector('.vsrow');ems=[];
 inf.forEach((o,i)=>{const d=document.createElement('div');const skt=o.sk&&G.SK_TIER[o.sk]!=null?G.SK_TIER[o.sk]:-1;d.className='vsc '+(o.rk>=0?'r'+o.rk:'rn')+(o.me?' me':'')+(skt>=2?' sk'+skt:'');d.style.width=w+'px';d.style.height=Math.round(w*1.42)+'px';d.style.animationDelay=(i*.07)+'s';
  const es=Math.round(w*.44);
  d.innerHTML=`${skt>=2?`<div class="vssk">${G.TIER_N[skt]} · ${esc2((SKIN[o.sk]||{}).n||'')}</div>`:''}${o.rk>=0?`<div class="vsrk">${(G.RANK_N||[])[o.rk]||''}</div>`:''}<div class="vsbar"><div class="vstx"><b class="vsnm">${esc2(o.nm)}</b><small class="vstt ${o.tt?G.ttlKind(o.tt):''}">${o.tt?esc2(o.tt):o.bot?'봇':'칭호 없음'}</small></div><div class="vslv"><small>Lv</small><b>${o.lv||'?'}</b></div></div>`;
  const mc=mochiCv(o);mc.style.width=mc.style.height=Math.round(w*.86)+'px';d.insertBefore(mc,d.firstChild);
  if(o.rk>=0){const ec=document.createElement('canvas');ec.className='vsem';ec.width=Math.round(es*1.7*2);ec.height=es*2;ec.style.width=Math.round(es*1.7)+'px';ec.style.height=es+'px';ec.style.top=Math.round(-es*.55)+'px';d.appendChild(ec);ems.push([ec,o.rk])}
  row.appendChild(d)});
 countEl=el.querySelector('.vscd b');
 el.addEventListener('pointerdown',e=>{e.preventDefault();dismissed=true;hide()});
 app.appendChild(el);shown=true;anim()}
function anim(){cancelAnimationFrame(raf);const T=performance.now()/1000;
 for(const [c,t] of ems){const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);const r=c.height*.34;G.rkEmblem(g,t,c.width/2,c.height/2,r,T)}
 if(shown)raf=requestAnimationFrame(anim)}
function hide(now){shown=false;cancelAnimationFrame(raf);clearInterval(wd);const e=el;el=null;if(!e)return;if(now){e.remove();return}e.classList.add('out');setTimeout(()=>e.remove(),320)}
// 게임의 그리기에서 카운트다운 동안 계속 불러요. k = 이번 판을 가리키는 값(게임 상태 객체)
function tick(k,left,num,list){if(G.settings&&G.settings.vs===0)return;lastTick=performance.now();
 if(k!==key){key=k;dismissed=false;hide(true);if(left>1.4&&Array.isArray(list)&&list.length){build(list);clearInterval(wd);wd=setInterval(()=>{if(performance.now()-lastTick>350)hide()},120)}}
 if(!shown)return;if(left<=1||dismissed){hide();return}
 if(countEl){const s=String(num);if(countEl.textContent!==s){countEl.textContent=s;countEl.classList.remove('pop');void countEl.offsetWidth;countEl.classList.add('pop')}}}
return{tick,hide:()=>hide(true),infoOf}})();
G.VS=VS;
