
// =====================================================================
//  bg7: 친구와 같이 하기 (카트처럼 방 만들기 · 빈자리는 봇) · 맞힌 데미지 숫자
//  방장 기기가 봇과 시간을 맡고, 각자 자기 움직임·사격·맞은 것을 알려요.
// =====================================================================
const MP={on:false,host:false,room:null,hostPeer:'',me:'',peers:new Map(),unsub:null,sendT:0,seq:0,hits:[],shots:[],nades:[],drops:[],picks:[],bdd:[],seen:{},dd:null};
const ST_CODE={plane:0,fall:1,chute:2,ground:3},ST_NAME=['plane','fall','chute','ground'];
function mpReset(){if(MP.unsub)try{MP.unsub()}catch(e){}Object.assign(MP,{on:false,host:false,room:null,hostPeer:'',me:'',peers:new Map(),unsub:null,sendT:0,seq:0,hits:[],shots:[],nades:[],drops:[],picks:[],bdd:[],seen:{},dd:null})}
const nidOf=e=>e?(e.nid||(e.me?MP.me:'')):'';
function entByNid(id){if(!S||!id)return null;if(id===MP.me)return S.me;return S.ents.find(e=>e.nid===id)||null}
const push=(a,v,max)=>{a.push(v);if(a.length>max)a.shift()};
// ---- 맞힌 데미지 숫자 ----
function dmgNum(t,v,head){if(!S||v<=0)return;S.dmgNums.push({p:[t.x+(Math.random()-.5)*.4,t.y+(t.crouch?1.35:1.95),t.z+(Math.random()-.5)*.4],v:Math.round(v),head,t:0});if(S.dmgNums.length>24)S.dmgNums.shift()}
// 방어구를 계산해서 실제로 줄어드는 체력 (예상 숫자에도 써요)
function armorCut(t,dm,part,wk){const ar=part==='head'?t.helm:t.vest;if(!ar||wk==='zone'||wk==='fall')return dm;return dm*(1-ARMOR[ar.k].red)}
// 다른 기기가 주인인 대상이면 맞은 소식을 보내고 끝 (true)
function mpRoute(t,dm,part,src,wk){if(!MP.on||!src)return false;const mine=src.me||(MP.host&&src.bot);if(!mine)return false;
 const remoteHuman=t.remote&&!t.bot,remoteBot=t.bot&&!MP.host;if(!remoteHuman&&!remoteBot)return false;
 push(MP.hits,[++MP.seq,nidOf(t),Math.round(dm*10),part==='head'?1:0,wk,nidOf(src)],16);MP.sendT=0;
 if(src.me){const real=armorCut(t,dm,part,wk);src.dmg+=real;dmgNum(t,real,part==='head');S.hitMark={t:0,head:part==='head',kill:false};sfx(part==='head'?'hithead':'hit')}
 t.hurtT=.25;return true}
function mpSetup(mp){mpReset();if(!mp)return;Object.assign(MP,{on:true,host:mp.host,room:mp.room,hostPeer:mp.hostPeer,me:mp.me});S.me.nid=mp.me;
 // 같이 하는 친구 (처음엔 비행기 안)
 for(const pid of mp.mem){if(pid===mp.me)continue;const e=newEnt({name:'친구',remote:true,nid:pid});S.ents.push(e);MP.peers.set(pid,e)}
 MP.unsub=MP.room.onPeers(ch=>{for(const p of ch.left){const e=MP.peers.get(p.peer);if(e&&e.alive){e.alive=false;e.gone=true;S.feed.unshift({t:0,a:'',v:e.name,w:'나감'});checkWin()}if(!MP.host&&p.peer===MP.hostPeer){toast('방장이 나갔어요. 봇은 멈춰요')}}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;try{mpPeer(p)}catch(e){console.error(e)}}},()=>{})}
function seenNew(peer,key,seq){const k=peer+'|'+key;const s=MP.seen[k];if(s==null){MP.seen[k]=seq;return'first'}if(seq<=s)return false;MP.seen[k]=seq;return true}
function mpPeer(p){const s=p.presence||{},a=s.bg;if(!a)return;let e=MP.peers.get(p.peer);if(!e){if(!Array.isArray(MP.mem)||!MP.mem.includes(p.peer))return;e=newEnt({name:'친구',remote:true,nid:p.peer});S.ents.push(e);MP.peers.set(p.peer,e)}
 e.name=String(s.n||'모찌').slice(0,10);
 // 위치 · 상태
 if(Array.isArray(a.p)){e.tx=a.p[0]/10;e.ty=a.p[1]/10;e.tz=a.p[2]/10;if(e.x===0&&e.z===0||Math.hypot(e.tx-e.x,e.tz-e.z)>30){e.x=e.tx;e.y=e.ty;e.z=e.tz}}
 if(Array.isArray(a.a)){e.tyaw=a.a[0]/100;e.pitch=a.a[1]/100}e.st=ST_NAME[a.s]||e.st;e.crouch=!!a.c;e.ads=!!a.ad;e.kills=a.k|0;e.hp=a.hp??e.hp;
 e.cur='p1';e.slots={p1:WEAP[a.w]?{k:a.w,mag:1}:null,p2:null,s:null,m:null};e.helm=a.hm?{k:'helm'+a.hm,d:100}:null;e.vest=a.vs?{k:'vest'+a.vs,d:100}:null;e.healT=a.hv?1:0;e.spd=a.v||0;
 if(a.al===0&&e.alive){e.alive=false;e.deathT=0;const d=a.dd||{};const by=entByNid(d.by);if(by===S.me){S.me.kills++;toast(`${e.name} 쓰러뜨림! (${S.me.kills}킬)`);sfx('kill');S.hitMark={t:0,kill:true}}
  S.feed.unshift({t:0,a:by?by.name:'',v:e.name,w:d.w==='zone'?'자기장':d.w==='fall'?'추락':d.w==='nade'?'수류탄':WEAP[d.w]?WEAP[d.w].n:'',me:by===S.me});if(S.feed.length>5)S.feed.pop();checkWin()}
 // 맞은 소식 (나 · 방장이면 봇)
 if(Array.isArray(a.hit))for(const h of a.hit){const r=seenNew(p.peer,'hit',h[0]);if(r!==true)continue;const tid=String(h[1]);let tg=null;if(tid===MP.me)tg=S.me;else if(MP.host&&/^b\d+$/.test(tid))tg=entByNid(tid);if(!tg||!tg.alive)continue;
  const src=entByNid(String(h[5]||''))||e;hurtLocal(tg,clampN(h[2]/10,0,300),h[3]?'head':'body',src,String(h[4]||''),[tg.x-src.x,0,tg.z-src.z])}
 // 다른 사람 총알 · 수류탄 보이기
 if(Array.isArray(a.sh))for(const q of a.sh){if(seenNew(p.peer,'sh',q[0])!==true)continue;const o=[q[1]/10,q[2]/10,q[3]/10],b=[q[4]/10,q[5]/10,q[6]/10];S.tracers.push({a:o,b,t:0,life:.1});const sh=entByNid(String(q[8]||''))||e;S.flashes.push({e:sh,t:0});sfx('shot_'+(q[7]||'ar'),{x:o[0],y:o[1],z:o[2]})}
 if(Array.isArray(a.nd))for(const q of a.nd){if(seenNew(p.peer,'nd',q[0])!==true)continue;S.nades.push({x:q[1]/10,y:q[2]/10,z:q[3]/10,vx:q[4]/10,vy:q[5]/10,vz:q[6]/10,t:0,fuse:3.3,own:null,spin:0,remote:true})}
 // 떨어뜨린 물건 · 주운 물건
 if(Array.isArray(a.dr))for(const q of a.dr){if(S.items.some(i=>i.id===q[0])||MP.gone&&MP.gone.has(q[0]))continue;S.items.push({id:q[0],k:q[1],n:q[2],x:q[3]/10,y:q[4]/10,z:q[5]/10,mag:q[6]|0,d:q[7]||undefined,spin:Math.random()*6})}
 if(Array.isArray(a.pk)){MP.gone=MP.gone||new Set();for(const id of a.pk){MP.gone.add(id);const i=S.items.findIndex(x=>x.id===id);if(i>=0)S.items.splice(i,1)}}
 if(Array.isArray(a.cr))for(const c of a.cr){if(!S.crates.some(x=>x.id===c[0]))S.crates.push({id:c[0],x:c[1]/10,y:c[2]/10,z:c[3]/10,yaw:0})}
 // 방장: 봇 · 시간
 if(!MP.host&&p.peer===MP.hostPeer){if(a.tm!=null){const d=a.tm/10-S.time;if(Math.abs(d)>.4){S.time+=d;S.plane.t+=d;if(S.zone&&S.zone.st!=='done')S.zone.t-=d}}
  if(Array.isArray(a.zn)&&S.zone&&(a.zn[0]!==S.zone.i)){/* 자기장 단계는 같은 씨앗이라 똑같이 흘러가요 */}
  if(Array.isArray(a.bt))a.bt.forEach((v,i)=>{const b=S.bots[i];if(!b||!Array.isArray(v))return;b.tx=v[0]/10;b.ty=v[1]/10;b.tz=v[2]/10;if(b.x===0&&b.z===0||Math.hypot(b.tx-b.x,b.tz-b.z)>30){b.x=b.tx;b.y=b.ty;b.z=b.tz}b.tyaw=v[3]/100;b.pitch=v[4]/100;b.hp=v[5];b.st=ST_NAME[v[6]]||b.st;
   const al=!!v[7];if(!al&&b.alive){b.alive=false;b.deathT=0}b.cur='p1';b.slots={p1:WEAP[v[8]]?{k:v[8],mag:1}:null,p2:null,s:null,m:null};b.crouch=!!v[9];b.helm=v[10]?{k:'helm'+v[10],d:100}:null;b.vest=v[11]?{k:'vest'+v[11],d:100}:null;b.spd=v[12]||0;b.kills=v[13]|0});
  if(Array.isArray(a.bdd))for(const q of a.bdd){if(seenNew(p.peer,'bdd',q[0])!==true)continue;const b=entByNid(String(q[1])),by=entByNid(String(q[2]||''));if(b){b.alive=false}if(by===S.me){S.me.kills++;toast(`${b?b.name:'봇'} 쓰러뜨림! (${S.me.kills}킬)`);sfx('kill');S.hitMark={t:0,kill:true}}
   S.feed.unshift({t:0,a:by?by.name:'',v:b?b.name:'',w:q[3]==='zone'?'자기장':q[3]==='nade'?'수류탄':WEAP[q[3]]?WEAP[q[3]].n:'',me:by===S.me});if(S.feed.length>5)S.feed.pop();checkWin()}}}
// 남의 기기가 주인인 사람·봇은 받은 위치로 부드럽게 움직여요
function mpLerp(dt){if(!MP.on)return;const k=Math.min(1,dt*10);for(const e of S.ents){if(!(e.remote||(e.bot&&!MP.host))||e.tx==null)continue;const ox=e.x,oz=e.z;e.x+=(e.tx-e.x)*k;e.y+=(e.ty-e.y)*k;e.z+=(e.tz-e.z)*k;
 if(e.tyaw!=null){let d=((e.tyaw-e.yaw+Math.PI*3)%(Math.PI*2))-Math.PI;e.yaw+=d*k}e.walk+=Math.hypot(e.x-ox,e.z-oz)*1.6;e.hurtT=Math.max(0,(e.hurtT||0)-dt);if(!e.alive)e.deathT+=dt}}
function mpTick(dt){if(!MP.on)return;MP.sendT-=dt;if(MP.sendT>0)return;MP.sendT=.1;const me=S.me,w=curW(me);
 const o={p:[Math.round(me.x*10),Math.round(me.y*10),Math.round(me.z*10)],a:[Math.round(me.yaw*100),Math.round(me.pitch*100)],s:ST_CODE[me.st]|0,hp:Math.round(me.hp),al:me.alive?1:0,w:w?w.k:'',c:me.crouch?1:0,ad:me.ads?1:0,k:me.kills,hm:me.helm?+me.helm.k.slice(-1):0,vs:me.vest?+me.vest.k.slice(-1):0,hv:me.healT>0?1:0,v:Math.round(me.spd||0)};
 if(!me.alive&&MP.dd)o.dd=MP.dd;if(MP.hits.length)o.hit=MP.hits;if(MP.shots.length)o.sh=MP.shots;if(MP.nades.length)o.nd=MP.nades;if(MP.drops.length)o.dr=MP.drops;if(MP.picks.length)o.pk=MP.picks;if(MP.crates&&MP.crates.length)o.cr=MP.crates;
 if(MP.host){o.tm=Math.round(S.time*10);o.bt=S.bots.map(b=>{const bw=curW(b);return[Math.round(b.x*10),Math.round(b.y*10),Math.round(b.z*10),Math.round(b.yaw*100),Math.round(b.pitch*100),Math.round(b.hp),ST_CODE[b.st]|0,b.alive?1:0,bw?bw.k:'',b.crouch?1:0,b.helm?+b.helm.k.slice(-1):0,b.vest?+b.vest.k.slice(-1):0,Math.round(b.spd||0),b.kills]});if(MP.bdd.length)o.bdd=MP.bdd}
 MP.room.presence({n:G.settings.nick||'모찌',bg:o}).catch(()=>{})}
// ---- 로비: 방 만들기 · 참가하기 (카트와 같은 방식) ----
const LB={mode:null,n:0,code:'',hostPeer:'',timer:0,force:false};let fillBots=true;
const lobbyOn=()=>!!(typeof NET!=='undefined'&&NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
const lobbyMe=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
const lobbyPeers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
const lobbySet=v=>{if(NET.room)NET.room.presence({bq:v}).catch(()=>{})};
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
function renderRooms(){const el=$('bgrooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.bq&&p.presence.bq.h&&!p.presence.bq.go);
 const cnt=r=>1+ps.filter(q=>q.presence&&q.presence.bq&&q.presence.bq.j===r.peer).length;const sig=rooms.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<div class="sec">기다리는 방</div>'+rooms.map(r=>`<div class="q"><b>${esc(String(r.presence.n||'모찌'))}님의 방</b> · ${cnt(r)}/${+r.presence.bq.n||2}명${r.presence.bq.fb?' + 봇 채움':''}<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:8px">지금 기다리는 방이 없어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title,host){openPanel('bgwait',title,`<p class="txt" id="bgwt" style="white-space:pre-line"></p><div class="btns">${host?'<button class="pb main" id="bggo2">지금 모인 사람끼리 출발</button>':''}<button class="pb" id="bgwc">취소</button></div>`,p=>{p.querySelector('#bgwc').onclick=()=>{lobbyStop();closePanel()};const g=p.querySelector('#bggo2');if(g)g.onclick=()=>{LB.force=true}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.n=n;LB.force=false;LB.code=Math.random().toString(36).slice(2,8);const fb=fillBots?1:0,seed=Math.random()*1e9|0,tot=BGSET.bots+1,diff=BGSET.diff;lobbySet({h:1,n,c:LB.code,fb,seed,tot,diff});waitPanel(`${n}명 서바이벌${fb?' · 빈자리는 봇':''}`,true);
 LB.timer=setInterval(()=>{if(panelKind!=='bgwait'){lobbyStop();return}const me=lobbyMe(),js=lobbyPeers().filter(p=>p.presence&&p.presence.bq&&p.presence.bq.j===me).sort((a,b)=>(a.presence.bq.t||0)-(b.presence.bq.t||0));
  $('bgwt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명\n친구가 서바이벌 포탈 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>String(p.presence.n||'모찌'))].slice(0,n).join(' · ')}`;
  if(1+js.length>=n||(LB.force&&js.length)){clearInterval(LB.timer);LB.timer=0;const m=js.slice(0,n-1).map(p=>p.peer),name='bg-'+LB.code;lobbySet({h:1,n,c:LB.code,fb,seed,tot,diff,go:name,m});LB.mode='going';$('bgwt').textContent='모두 모였어요! 비행기에 타요…';
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();const o={bots:fb?Math.max(0,tot-1-m.length):0,diff,gfx:BGSET.gfx,seed,mp:{host:true,room,hostPeer:me,me,mem:[me,...m],name}};startMP(o)}).catch(()=>{toast('방을 열지 못했어요');lobbyStop();closePanel()})}
  else if(LB.force&&!js.length){LB.force=false;toast('아직 들어온 친구가 없어요')}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';LB.hostPeer=hostPeer;lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='bgwait'){lobbyStop();return}const me=lobbyMe(),h=lobbyPeers().find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.bq;
  if(!c||!c.h){$('bgwt').textContent='방이 없어졌어요.';lobbyStop();return}$('bgwt').textContent=`${String(h.presence.n||'모찌')}님의 방${c.fb?' · 빈자리는 봇':''}\n모두 모이면 자동으로 출발해요.`;
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('bgwt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   LB.mode='going';NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();const mem=[hostPeer,...c.m];const o={bots:c.fb?Math.max(0,(+c.tot||25)-mem.length):0,diff:c.diff||'normal',gfx:BGSET.gfx,seed:+c.seed||1,mp:{host:false,room,hostPeer,me,mem,name:String(c.go)}};startMP(o)}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}
function startMP(o){toast('섬을 만드는 중…');setTimeout(()=>{if(start(o)){S.opt=null}},50)}
