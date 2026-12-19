
// =====================================================================
//  수정 동굴 · 모찌 숨바꼭질 — 도망자는 가구로 변신해서 숨고, 술래는 칼로 가구를 쳐요
//  가구를 쳤는데 도망자면 잡혀서 관전! 진짜 가구를 치면 술래가 잠깐 멈춰요
//  술래가 도망자보다 빨라요 · 숨는 시간 20초 → 찾는 시간 2분 30초
// =====================================================================
const Hide=(()=>{
const AW=1100,AH=704,T=44,HIDE_T=20,SEEK_T=150,SP_H=170,SP_S=215,SW_R=72,SW_ARC=1.9,SW_CD=.65,MISS_STUN=.1;
const OUT=[[0,0,AW,24],[0,AH-24,AW,24],[0,0,24,AH],[AW-24,0,24,AH]];
// 맵 3개: 벽 배치·바닥·자주 나오는 가구가 달라요 (방 번호로 정해져서 모두 같은 맵)
const MAPS=[{n:'모찌네 거실',walls:[[372,24,24,210],[372,420,24,260],[724,200,24,260],[24,460,200,24],[870,320,206,24]],floor:['#c9915a','#bf8650'],wall:['#6b4a8a','#8a6aaa'],pick:null},
 {n:'모찌 도서관',walls:[[230,24,24,190],[230,350,24,190],[480,170,24,360],[730,24,24,220],[730,400,24,280],[880,250,196,24]],floor:['#5a6fa8','#52669c'],wall:['#7a5230','#9a7050'],pick:{fu_shelf:6,fu_table:3,fu_chair:4,fu_lamp:3,fu_clock:2,fu_plant:2,fu_sofa:1,fu_window:2,fu_bear:1}},
 {n:'모찌 파티 홀',walls:[[24,240,230,24],[846,240,230,24],[24,460,230,24],[846,460,230,24],[538,24,24,150],[538,540,24,140]],floor:['#e8e2d8','#d6cec2'],wall:['#c0566a','#d8788a'],pick:{fu_cake:4,fu_table:4,fu_chair:5,fu_tree:3,fu_piano:2,fu_aquarium:2,fu_sofa:2,fu_tv:2,fu_bear:2,fu_plant:2}}];
let WALLS=OUT.concat(MAPS[0].walls),MAPI=0;
// 숨바꼭질 맵에 놓이는 가구 (변신할 수 있는 모양)
const FURN=[{id:'fu_bed',n:'포근한 침대',p:200,w:2,h:2,d:'폭신폭신 모찌 침대'},{id:'fu_table',n:'나무 탁자',p:120,w:2,h:1,d:'둥근 나무 탁자'},{id:'fu_chair',n:'의자',p:60,w:1,h:1,d:'작은 나무 의자'},
 {id:'fu_sofa',n:'소파',p:250,w:2,h:1,d:'푹신한 하늘색 소파'},{id:'fu_lamp',n:'스탠드',p:80,w:1,h:1,d:'따뜻한 불빛 스탠드'},{id:'fu_plant',n:'화분',p:50,w:1,h:1,d:'초록 잎 화분'},
 {id:'fu_rug',n:'둥근 러그',p:100,w:3,h:2,d:'바닥에 까는 러그 (위에 다른 가구를 놓을 수 있어요)',rug:1},{id:'fu_shelf',n:'책장',p:150,w:2,h:1,d:'책이 가득한 책장'},{id:'fu_tv',n:'텔레비전',p:300,w:2,h:1,d:'모찌 방송이 나오는 TV'},
 {id:'fu_clock',n:'괘종시계',p:90,w:1,h:1,d:'똑딱똑딱 큰 시계'},{id:'fu_piano',n:'피아노',p:500,w:2,h:1,d:'반짝이는 검정 피아노'},{id:'fu_aquarium',n:'어항',p:400,w:2,h:1,d:'물고기가 헤엄치는 어항'},
 {id:'fu_window',n:'창문',p:70,w:2,h:1,d:'햇살이 들어오는 창문'},{id:'fu_bear',n:'곰 인형',p:120,w:1,h:1,d:'커다란 곰 인형'},{id:'fu_cake',n:'케이크',p:80,w:1,h:1,d:'딸기 생크림 케이크'},{id:'fu_tree',n:'반짝 트리',p:350,w:1,h:1,d:'별이 달린 반짝 트리'}];
const FU=Object.fromEntries(FURN.map(f=>[f.id,f]));
const TYPES=FURN.filter(f=>!f.rug).map(f=>f.id);
let cv,cx,ui,gl=null,VW=0,VH=0,dpr=1,udpr=1,running=false,raf=0,S=null,R=null,resShown=false,last=0,floorC=null;
const now=()=>performance.now()/1000;
let ac=null;const snd=(f,d,type)=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(40,f*.6),t+(d||.1));g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+(d||.1));o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+(d||.1)+.02)}catch(e){}};
const gt=()=>S.st?(Date.now()-S.st)/1000:-99;
const phaseOf=t=>t<0?'wait':t<HIDE_T?'hide':t<HIDE_T+SEEK_T?'seek':'end';
// ---- 가구 배치 (같은 방이면 모두 같아요) ----
function fbox(id,x,y){const f=FU[id];return{x0:x-f.w*T/2,y0:y-f.h*T,x1:x+f.w*T/2,y1:y}}
function hitWall(x0,y0,x1,y1){return WALLS.some(([wx,wy,ww,wh])=>x0<wx+ww&&x1>wx&&y0<wy+wh&&y1>wy)}
function makeProps(sd){MAPI=((sd>>>3)%MAPS.length+MAPS.length)%MAPS.length;const M=MAPS[MAPI];WALLS=OUT.concat(M.walls);const r=seedRng(sd),list=[];let tries=0;const bag=M.pick?Object.entries(M.pick).flatMap(([k,n])=>Array(n).fill(k)):TYPES;
 // 러그 몇 장 (위로 걸어 다녀요)
 for(let i=0;i<3;i++){const x=120+r()*(AW-240),y=140+r()*(AH-200);if(!hitWall(x-66,y-88,x+66,y))list.push({id:'fu_rug',x,y,rug:true})}
 while(list.length<34&&tries<3000){tries++;const id=bag[Math.floor(r()*bag.length)],f=FU[id],x=60+Math.round(r()*(AW-120)/T)*T,y=90+Math.round(r()*(AH-120)/T)*T,b=fbox(id,x,y);
  if(b.x0<30||b.x1>AW-30||b.y0<30||b.y1>AH-30||hitWall(b.x0-6,b.y0-6,b.x1+6,b.y1+6))continue;
  if(list.some(o=>!o.rug&&(()=>{const c=fbox(o.id,o.x,o.y);return b.x0<c.x1+40&&b.x1>c.x0-40&&b.y0<c.y1+40&&b.y1>c.y0-40})()))continue;list.push({id,x,y})}
 return list}
function solidAt(x,y,r){if(hitWall(x-r,y-r,x+r,y+r))return true;for(const o of S.props){if(o.rug)continue;const b=fbox(o.id,o.x,o.y);if(x+r>b.x0+4&&x-r<b.x1-4&&y+r>b.y1-T*.6&&y-r<b.y1)return true}return false}
function moveQ(q,dx,dy){const r=13;if(!solidAt(q.x+dx,q.y,r))q.x+=dx;if(!solidAt(q.x,q.y+dy,r))q.y+=dy;q.x=Math.max(34,Math.min(AW-34,q.x));q.y=Math.max(40,Math.min(AH-30,q.y))}
function freeSpot(r){for(let k=0;k<200;k++){const x=60+r()*(AW-120),y=70+r()*(AH-120);if(!solidAt(x,y,18))return{x,y}}return{x:AW/2,y:AH/2}}
function mkQ(o){return{x:AW/2,y:AH/2,face:1,mv:{x:0,y:0},fm:'',caught:false,cd:0,stun:0,swing:null,evSeen:undefined,...o}}
// ---- 술래 칼 ----
function ev(e){if(!R.on)return;S.evSeq++;S.ev.push([S.evSeq,...e]);if(S.ev.length>12)S.ev.shift()}
function swing(q,ang){if(!q.seeker||q.cd>0||q.stun>0||phaseOf(gt())!=='seek')return;q.cd=SW_CD;q.swing={t0:now(),ang};snd(340,.12,'sawtooth');if(q.me)ev(['w',Math.round(ang*100)]);
 let caught=0;for(const o of S.list){if(o===q||o.caught||o.left)continue;const dx=o.x-q.x,dy=(o.y-10)-(q.y-10),d=Math.hypot(dx,dy),reach=SW_R+(o.fm?FU[o.fm].w*T*.35:14);if(d>reach)continue;if(Math.abs(clampAng(Math.atan2(dy,dx)-ang))>SW_ARC/2&&d>30)continue;
  catchQ(o,q);caught++}
 if(!caught){let thud=false;for(const p of S.props){if(p.rug)continue;const b=fbox(p.id,p.x,p.y),cx0=Math.max(b.x0,Math.min(b.x1,q.x+Math.cos(ang)*SW_R*.7)),cy0=Math.max(b.y0,Math.min(b.y1,q.y-10+Math.sin(ang)*SW_R*.7));if(Math.hypot(cx0-(q.x+Math.cos(ang)*SW_R*.6),cy0-(q.y-10+Math.sin(ang)*SW_R*.6))<SW_R*.55){thud=true;S.fx.push({k:'thud',x:cx0,y:cy0,t:0});break}}
  if(thud){q.stun=MISS_STUN;snd(120,.15,'triangle');if(q.me){S.fx.push({k:'txt',x:q.x,y:q.y-56,s:'꽝! 진짜 가구',t:0,c:'#ffb3b3'});G.vib(40)}}}}
const clampAng=a=>{while(a>Math.PI)a-=6.283;while(a<-Math.PI)a+=6.283;return a};
function catchQ(o,by){if(o.caught)return;o.caught=true;o.fm='';S.fx.push({k:'catch',x:o.x,y:o.y-20,t:0});S.feed.push({t:now(),s:`${o.name} 잡힘!`});snd(900,.25,'triangle');snd(600,.3,'triangle');
 if(o.remote)ev(['c',o.id]);if(o.me){G.vib([80,40,80]);S.specI=0}}
function transform(q,cycle){if(q.seeker||q.caught||phaseOf(gt())==='wait')return;let id;
 const TY=S.types&&S.types.length?S.types:TYPES;if(q.fm&&cycle){const i=TY.indexOf(q.fm);id=TY[(i+1)%TY.length]}else{let best=null,bd=260;for(const p of S.props){if(p.rug)continue;const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<bd){bd=d;best=p}}id=best?best.id:TY[Math.floor(Math.random()*TY.length)]}
 q.fm=id;S.fx.push({k:'poof',x:q.x,y:q.y-20,t:0});snd(700,.12,'triangle');if(q.me)G.vib(15)}
function untransform(q){if(!q.fm)return;q.fm='';S.fx.push({k:'poof',x:q.x,y:q.y-20,t:0})}
// ---- 입력 ----
const keys={};let joy=null,mouseAim=null,mouseT=0;
function myMove(){let x=0,y=0;if(keys.a||keys.arrowleft)x--;if(keys.d||keys.arrowright)x++;if(keys.w||keys.arrowup)y--;if(keys.s||keys.arrowdown)y++;if(joy&&joy.on){const dx=joy.x-joy.sx,dy=joy.y-joy.sy,d=Math.hypot(dx,dy);if(d>8){x=dx/Math.max(d,50);y=dy/Math.max(d,50)}}const m=Math.hypot(x,y);return m>1?{x:x/m,y:y/m}:{x,y}}
function aimOf(q){if(q.me&&mouseAim&&now()-mouseT<1.5)return Math.atan2(mouseAim.y-(q.y-10),mouseAim.x-q.x);return q.mv.x||q.mv.y?Math.atan2(q.mv.y,q.mv.x):(q.lastAng!=null?q.lastAng:(q.face>0?0:Math.PI))}
// ---- 컴퓨터 ----
function botStep(q,dt,ph){q.think=(q.think||0)-dt;
 if(q.seeker){if(ph!=='seek'){q.mv={x:0,y:0};return}
  // 보이는 도망자(변신 안 함) 쫓기, 아니면 가구를 하나씩 쳐 보기
  let tgt=null,bd=260;for(const o of S.list)if(!o.seeker&&!o.caught&&!o.fm&&!o.left){const d=Math.hypot(o.x-q.x,o.y-q.y);if(d<bd){bd=d;tgt={x:o.x,y:o.y}}}
  if(!tgt){if(!q.goal||q.think<=0){const objs=[...S.props.filter(p=>!p.rug).map(p=>({x:p.x,y:p.y+8})),...S.list.filter(o=>o.fm&&!o.caught&&!o.left).map(o=>({x:o.x,y:o.y+8,h:1}))];
    objs.sort((a,b)=>Math.hypot(a.x-q.x,a.y-q.y)-Math.hypot(b.x-q.x,b.y-q.y));q.goal=objs[Math.floor(Math.random()*Math.min(5,objs.length))];q.think=3+Math.random()*2}tgt=q.goal}
  if(tgt){const dx=tgt.x-q.x,dy=tgt.y-q.y,d=Math.hypot(dx,dy)||1;q.mv=d>44?{x:dx/d,y:dy/d}:{x:0,y:0};if(d<62&&q.cd<=0&&Math.random()<dt*2.5){swing(q,Math.atan2(dy-10,dx));q.goal=null;q.think=0}}return}
 // 도망자
 if(ph==='hide'||!q.fm){if(!q.goal){const p=S.props.filter(p=>!p.rug)[Math.floor(Math.random()*S.props.length*.9)]||S.props[0],f=FU[p.id],side=Math.random()<.5?-1:1;q.goal={x:p.x+side*(f.w*T/2+T*.7),y:p.y,type:Math.random()<.65?p.id:TYPES[Math.floor(Math.random()*TYPES.length)]}}
  const dx=q.goal.x-q.x,dy=q.goal.y-q.y,d=Math.hypot(dx,dy);if(d>8&&q.think>-6){q.mv={x:dx/d,y:dy/d}}else{q.mv={x:0,y:0};if(!q.fm){q.fm=q.goal.type;S.fx.push({k:'poof',x:q.x,y:q.y-20,t:0})}}if(q.think<-6)q.think=0}
 else{q.mv={x:0,y:0};const sk=S.list.find(o=>o.seeker);if(sk&&Math.hypot(sk.x-q.x,sk.y-q.y)<70&&Math.random()<dt*.4){q.fm='';q.goal=null}}}
// ---- 한 프레임 ----
function step(dt){const t=gt(),ph=phaseOf(t),me=S.me;
 if(ph!==S.ph){S.ph=ph;if(ph==='hide')snd(600,.2);if(ph==='seek'){snd(800,.3);S.feed.push({t:now(),s:'술래가 찾기 시작했어요!'})}}
 const hiders=S.list.filter(q=>!q.seeker&&!q.left),alive=hiders.filter(q=>!q.caught);
 if(!S.done&&((ph==='seek'&&hiders.length&&!alive.length)||ph==='end'||(t>2&&!S.list.some(q=>q.seeker&&!q.left)))){S.done=true;S.win=alive.length&&S.list.some(q=>q.seeker&&!q.left)?'hider':alive.length?'hider':'seeker';snd(500,.5);setTimeout(results,1600)}
 for(const q of S.list){if(q.remote){q.x+=(q.tx-q.x)*Math.min(1,dt*12);q.y+=(q.ty-q.y)*Math.min(1,dt*12);continue}
  q.cd=Math.max(0,q.cd-dt);q.stun=Math.max(0,q.stun-dt);if(q.caught){q.mv={x:0,y:0};continue}
  const frozen=ph==='wait'||(q.seeker&&ph==='hide')||S.done||q.stun>0;
  if(frozen)q.mv={x:0,y:0};else if(q.me)q.mv=myMove();else if(q.bot)botStep(q,dt,ph);
  const sp=(q.seeker?SP_S:SP_H)*(q.swing&&now()-q.swing.t0<.2?.5:1);moveQ(q,q.mv.x*sp*dt,q.mv.y*sp*dt);if(q.mv.x)q.face=q.mv.x>0?1:-1;if(q.mv.x||q.mv.y)q.lastAng=Math.atan2(q.mv.y,q.mv.x)}
 for(const f of S.fx)f.t+=dt;S.fx=S.fx.filter(f=>f.t<.8);S.feed=S.feed.filter(f=>now()-f.t<4);
 R.sendT=(R.sendT||0)-dt;if(R.on&&R.sendT<=0){R.sendT=.08;const o={hs:{p:[Math.round(me.x),Math.round(me.y)],f:me.face,fm:me.fm||'',c:me.caught?1:0,ev:S.ev}};if(R.host&&S.st)o.hs.st=Math.max(0,S.st-Date.now());R.send(o)}
 // 버튼
 const atk=$('hsAtk'),tf=$('hsTf'),un=$('hsUn');if(atk){atk.style.display=me.seeker?'block':'none';atk.classList.toggle('off',me.cd>0||me.stun>0||ph!=='seek')}
 if(tf){tf.style.display=!me.seeker&&!me.caught?'block':'none';tf.querySelector('span').textContent=me.fm?'다른 가구':'변신'}if(un)un.style.display=!me.seeker&&!me.caught&&me.fm?'block':'none';
 $('hsSpec').style.display=me.caught||S.spectate?'flex':'none'}
function peer(p){const s=p.presence||{},a=s.hs;if(!a)return;const q=S.list.find(x=>x.id===p.peer);if(!q)return;
 q.name=cleanNick(s.n)||'모찌';q.skin=okSkin(s.sk);q.acc=okAcc(s.ac);q.left=false;if(Array.isArray(a.p)){q.tx=Math.max(0,Math.min(AW,+a.p[0]||0));q.ty=Math.max(0,Math.min(AH,+a.p[1]||0));if(!q.seen){q.x=q.tx;q.y=q.ty;q.seen=true}}
 q.face=a.f<0?-1:1;q.fm=typeof a.fm==='string'&&FU[a.fm]&&!FU[a.fm].rug?a.fm:'';if(a.c&&!q.caught){q.caught=true;S.fx.push({k:'catch',x:q.x,y:q.y-20,t:0});S.feed.push({t:now(),s:`${q.name} 잡힘!`})}
 if(!R.host&&p.peer===R.hostPeer&&a.st!=null&&!S.st)S.st=Date.now()+Math.max(0,Math.min(8000,+a.st||0));
 if(Array.isArray(a.ev)){const mx=a.ev.reduce((m,e)=>Math.max(m,Array.isArray(e)?e[0]|0:0),0);if(q.evSeen===undefined){q.evSeen=mx;return}
  for(const e of a.ev){if(!Array.isArray(e)||(e[0]|0)<=q.evSeen)continue;q.evSeen=e[0]|0;if(e[1]==='w')q.swing={t0:now(),ang:(+e[2]||0)/100};else if(e[1]==='c'&&e[2]===S.me.id&&!S.me.caught)catchQ(S.me,q)}}}
// ---- 3D 그리기 ----
const U=1/T;// 픽셀 → 3D 단위
function persp(f,a,n,fa){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]}
function lookAt(e,c,u){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];let l=Math.hypot(...z);z=z.map(v=>v/l);let x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(...x);x=x.map(v=>v/l);
 const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1]}
function mul(a,b){const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r}
function proj3(m,x,y,z){const X=m[0]*x+m[4]*y+m[8]*z+m[12],Y=m[1]*x+m[5]*y+m[9]*z+m[13],W=m[3]*x+m[7]*y+m[11]*z+m[15];if(W<=.05)return null;return{x:(X/W*.5+.5)*VW,y:(1-(Y/W*.5+.5))*VH,w:W}}
// 가구 3D 모형 (발밑 가운데가 원점, 앞쪽이 +z)
function furn3(v,id){const B=(a,b,c,d,e,f,col)=>Vox.box(v,a,b,c,d,e,f,col);
 switch(id){
 case'fu_bed':B(-1,0,-1,1,.35,1,'#8a5a34');B(-.92,.35,-.92,.92,.5,.92,'#ffffff');B(-.93,.36,-.15,.93,.56,.93,'#ffb3c8');B(-1,0,-1,1,1.05,-.84,'#a8744a');B(-.75,.5,-.8,-.08,.66,-.42,'#fff4fa');B(.08,.5,-.8,.75,.66,-.42,'#fff4fa');break;
 case'fu_table':B(-.95,.62,-.45,.95,.72,.45,'#c98a50');for(const [x,z] of [[-.85,-.35],[.77,-.35],[-.85,.27],[.77,.27]])B(x,0,z,x+.08,.62,z+.08,'#8a5a34');B(-.15,.72,-.15,.15,.92,.15,'#ffffff');B(-.08,.92,-.08,.08,1.02,.08,'#ff6b6b');break;
 case'fu_chair':B(-.35,.42,-.35,.35,.5,.35,'#c98a50');B(-.35,.5,-.42,.35,1.05,-.32,'#8a5a34');for(const [x,z] of [[-.33,-.33],[.25,-.33],[-.33,.25],[.25,.25]])B(x,0,z,x+.08,.42,z+.08,'#8a5a34');break;
 case'fu_sofa':B(-1,.08,-.45,1,.45,.45,'#3a70b0');B(-.85,.45,-.25,.85,.58,.45,'#6aa8f0');B(-1,.45,-.5,1,1.02,-.22,'#4a8ad0');B(-1,.45,-.45,-.8,.78,.45,'#2a5890');B(.8,.45,-.45,1,.78,.45,'#2a5890');break;
 case'fu_lamp':B(-.22,0,-.22,.22,.06,.22,'#3a3030');B(-.04,.06,-.04,.04,1.2,.04,'#5a4a3a');B(-.32,1.12,-.32,.32,1.52,.32,'#ffe08a');B(-.26,1.1,-.26,.26,1.13,.26,'#fff4c0');break;
 case'fu_plant':B(-.26,0,-.26,.26,.42,.26,'#c96a3a');B(-.29,.38,-.29,.29,.46,.29,'#e08a50');B(-.05,.42,-.05,.05,1.1,.05,'#3fae4a');B(-.35,.7,-.12,-.02,.92,.12,'#5fd36a');B(.02,.85,-.12,.38,1.05,.12,'#5fd36a');B(-.12,1.0,-.3,.12,1.2,.05,'#4cc05a');break;
 case'fu_rug':B(-1.45,0,-.95,1.45,.03,.95,'#e8806a');B(-1.1,.03,-.65,1.1,.05,.65,'#ffd08a');B(-.6,.05,-.35,.6,.06,.35,'#e8806a');break;
 case'fu_shelf':B(-1,0,-.35,1,1.8,.35,'#7a4a2a');B(-.92,.08,-.3,.92,1.72,.3,'#5a3420');{const cs=['#ff6b6b','#4d8bff','#ffd23f','#4dd06a','#b05aff','#ff9a2a'];for(let r=0;r<3;r++){const y=.12+r*.56;B(-.92,y+.48,-.3,.92,y+.54,.3,'#7a4a2a');for(let i=0;i<9;i++)B(-.85+i*.19,y,-.2,-.85+i*.19+.15,y+.36+((i*7+r)%3)*.04,.28,cs[(i+r)%6])}}break;
 case'fu_tv':B(-.85,0,-.3,.85,.45,.3,'#5a3a2a');B(-.9,.5,-.1,.9,1.5,.08,'#2a2a38');B(-.82,.58,.08,.82,1.42,.1,'#7ad7ff');B(-.2,.85,.1,.2,1.15,.11,'#fff4e2');B(-.1,.45,-.06,.1,.5,.06,'#3a3a48');break;
 case'fu_clock':B(-.3,0,-.25,.3,1.95,.25,'#8a5a34');B(-.22,1.42,.25,.22,1.84,.27,'#e8c48a');B(-.02,1.6,.27,.02,1.78,.29,'#3a2a1a');B(-.16,.4,.25,.16,1.25,.26,'#5a3420');B(-.06,.55,.26,.06,.75,.28,'#ffd23f');break;
 case'fu_piano':B(-1,.35,-.45,1,1.25,.45,'#1a1a24');B(-.92,.78,.45,.92,.88,.72,'#ffffff');for(let i=0;i<12;i++)B(-.86+i*.15,.88,.45,-.86+i*.15+.06,.92,.62,'#1a1a24');for(const x of [-.95,.85])B(x,0,-.4,x+.1,.35,.4,'#1a1a24');B(-.2,1.25,-.4,.2,1.32,.4,'#2a2a38');break;
 case'fu_aquarium':B(-1,0,-.42,1,.5,.42,'#3a3a48');B(-.95,.5,-.37,.95,1.32,.37,'#7ad7ff');B(-.95,.5,-.37,.95,.62,.37,'#e8d2a8');B(-.4,.85,.37,-.2,.97,.39,'#ff9a2a');B(.3,1.05,.37,.46,1.15,.39,'#ffd23f');B(.6,.62,-.2,.66,1.1,.2,'#3fae4a');B(-.97,1.32,-.39,.97,1.36,.39,'#3a3a48');break;
 case'fu_window':B(-1,0,-.1,1,1.7,.1,'#ffffff');B(-.88,.12,.1,-.04,1.58,.12,'#9fd8ff');B(.04,.12,.1,.88,1.58,.12,'#9fd8ff');B(-1.05,.05,.1,-.8,1.72,.16,'#ffb3c8');B(.8,.05,.1,1.05,1.72,.16,'#ffb3c8');break;
 case'fu_bear':B(-.3,0,-.25,.3,.62,.25,'#a8744a');B(-.26,.62,-.22,.26,1.04,.22,'#a8744a');B(-.26,1.0,-.08,-.12,1.14,.06,'#a8744a');B(.12,1.0,-.08,.26,1.14,.06,'#a8744a');B(-.1,.72,.22,.1,.86,.28,'#e0b080');B(-.16,.9,.22,-.1,.96,.23,'#22243a');B(.1,.9,.22,.16,.96,.23,'#22243a');B(-.2,.15,.25,.2,.45,.27,'#e0b080');break;
 case'fu_cake':B(-.32,0,-.32,.32,.42,.32,'#ffffff');B(-.33,.16,-.33,.33,.24,.33,'#ffd6e6');B(-.34,.42,-.34,.34,.47,.34,'#fff4fa');for(const [x,z] of [[-.18,-.18],[.12,-.18],[-.18,.12],[.12,.12]])B(x,.47,z,x+.08,.56,z+.08,'#ff4d6d');B(-.02,.47,-.02,.02,.7,.02,'#ffe08a');B(-.03,.7,-.03,.03,.78,.03,'#ff9a2a');break;
 case'fu_tree':B(-.08,0,-.08,.08,.3,.08,'#6b4423');B(-.45,.3,-.45,.45,.75,.45,'#2f9a3a');B(-.33,.75,-.33,.33,1.15,.33,'#3fb84a');B(-.2,1.15,-.2,.2,1.5,.2,'#4cc95a');B(-.08,1.5,-.08,.08,1.66,.08,'#ffd23f');for(const [x,y,z,c] of [[-.3,.5,.45,'#ff4d6d'],[.2,.62,.45,'#4d8bff'],[-.1,.95,.33,'#ffd23f'],[.15,1.25,.2,'#ff4d6d']])B(x,y,z,x+.08,y+.08,z+.03,c);break}}
function floorMesh(v){const M=MAPS[MAPI],nx=Math.ceil(AW/T),nz=Math.ceil(AH/T);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)Vox.box(v,i,-.06,j,i+1,0,j+1,(i+j)%2?M.floor[0]:M.floor[1]);
 for(const [wx,wy,ww,wh] of WALLS){Vox.box(v,wx*U,0,wy*U,(wx+ww)*U,1.3,(wy+wh)*U,MAPS[MAPI].wall[0]);Vox.box(v,wx*U-.02,1.3,wy*U-.02,(wx+ww)*U+.02,1.38,(wy+wh)*U+.02,MAPS[MAPI].wall[1])}}
function swordMesh(v){Vox.box(v,-.03,-.03,0,.03,.03,.16,'#8a5a34');Vox.box(v,-.1,-.03,.16,.1,.03,.2,'#ffd23f');Vox.box(v,-.035,-.015,.2,.035,.015,.78,'#e8f0ff')}
let MVP=null;
function camTarget(){const me=S.me;if(!me.caught&&!S.spectate)return me;const alive=S.list.filter(q=>!q.caught&&!q.left);if(!alive.length)return me;S.specI=((S.specI||0)%alive.length+alive.length)%alive.length;return alive[S.specI]}
function draw(){const me=S.me,t=now(),ph=phaseOf(gt()),ct=camTarget(),port=VH>VW;
 const tx=ct.x*U,tz=ct.y*U,dist=port?11:8.5,eye=[tx,dist*1.05,tz+dist*.85],fc=[.1,.08,.18];
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(fc[0],fc[1],fc[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
 const m=mul(persp(port?1.0:.85,VW/VH,.1,70),lookAt(eye,[tx,0,tz-.4],[0,1,0]));MVP=m;const fog=[fc,24,48];
 const meshes=[{key:'hfloor'+MAPI,make:floorMesh,x:0,y:0,z:0}],iSeek=me.seeker&&!S.spectate;
 for(const p of S.props){const f=FU[p.id];meshes.push({key:'hf_'+p.id,make:v=>furn3(v,p.id),x:p.x*U,y:0,z:(p.y-f.h*T/2)*U})}
 const mos=[];
 for(const q of S.list){if(q.left||(q.caught&&!q.me))continue;
  if(q.fm){const f=FU[q.fm];meshes.push({key:'hf_'+q.fm,make:v=>furn3(v,q.fm),x:q.x*U,y:0,z:(q.y-f.h*T/2)*U,tint:q.caught?[0,0,0,.5]:null})}
  else{const ang=q.lastAng!=null?q.lastAng:(q.face>0?0:Math.PI),yaw=Math.atan2(Math.cos(ang),Math.sin(ang)),walk=Math.hypot(q.mv.x,q.mv.y)>.1||(q.remote&&Math.hypot(q.tx-q.x,q.ty-q.y)>2);
   mos.push({x:q.x*U,y:walk?Math.abs(Math.sin(t*12))*.08:0,z:q.y*U,yaw,s:.95,sq:walk?1+Math.sin(t*24)*.04:1,body:q.me?P.body:'#fff4e2',hat:'sprout',skin:q.me?P.skin:q.skin,acc:q.me?P.acc:q.acc,tint:q.caught?[0,0,0,.5]:q.stun>0?[1,1,1,.4]:null});
   if(q.seeker){const sw=q.swing&&t-q.swing.t0<.25,a=sw?q.swing.ang+(-1+(t-q.swing.t0)/.25*2)*.9:ang+.6,syaw=Math.atan2(Math.cos(a),Math.sin(a));meshes.push({key:'hsword',make:swordMesh,x:q.x*U+Math.cos(a)*.25,y:.42,z:q.y*U+Math.sin(a)*.25,yaw:syaw})}}}
 Vox.drawMeshes(gl,m,eye,fog,meshes);Vox.drawMochis(gl,m,eye,fog,mos);
 // 2D 겹쳐 그리기 (이름 · 효과 · 정보)
 const c=ui.getContext('2d');c.setTransform(udpr,0,0,udpr,0,0);c.clearRect(0,0,VW,VH);
 for(const q of S.list){if(q.left||(q.caught&&!q.me))continue;const h=q.fm?FU[q.fm].h*.0+1.9:1.25,pp=proj3(m,q.x*U,h,q.y*U);if(!pp)continue;
  if(q.seeker){gtxt(c,'술래',pp.x,pp.y-4,12,'#ff6b6b');if(q.stun>0)gtxt(c,'★',pp.x+12,pp.y-16,11,'#ffe08a');
   if(q.swing&&t-q.swing.t0<.25){const k=(t-q.swing.t0)/.25;c.fillStyle=`rgba(255,240,200,${.3*(1-k)})`;c.beginPath();const o=proj3(m,q.x*U,.05,q.y*U);if(o){c.moveTo(o.x,o.y);for(let i=0;i<=10;i++){const a=q.swing.ang-SW_ARC/2+SW_ARC*i/10,r=proj3(m,(q.x+Math.cos(a)*SW_R)*U,.05,(q.y+Math.sin(a)*SW_R)*U);if(r)c.lineTo(r.x,r.y)}c.closePath();c.fill()}}}
  else if(!iSeek||q.me)gtxt(c,q.me?'나':q.name,pp.x,pp.y-4,11,q.me?'#ffe08a':(q.fm?'#bfe8ff':'#fff'))}
 for(const f of S.fx){const k=f.t/.8,pp=proj3(m,f.x*U,1,f.y*U);if(!pp)continue;
  if(f.k==='poof'){for(let i=0;i<8;i++){const a=i*.785;c.fillStyle=`rgba(255,255,255,${.8*(1-k)})`;c.beginPath();c.arc(pp.x+Math.cos(a)*k*34,pp.y+Math.sin(a)*k*22,7*(1-k)+2,0,7);c.fill()}}
  else if(f.k==='thud'){c.strokeStyle=`rgba(255,200,120,${1-k})`;c.lineWidth=3;c.beginPath();c.arc(pp.x,pp.y,8+k*22,0,7);c.stroke()}
  else if(f.k==='catch'){gtxt(c,'잡았다!',pp.x,pp.y-20-k*40,22,'#ff6b6b');for(let i=0;i<10;i++){const a=i*.63;c.fillStyle=`rgba(255,224,138,${1-k})`;c.fillRect(pp.x+Math.cos(a)*k*44,pp.y+Math.sin(a)*k*44,4,4)}}
  else if(f.k==='txt'){c.globalAlpha=Math.max(0,1-k);gtxt(c,f.s,pp.x,pp.y-30-k*20,13,f.c||'#fff');c.globalAlpha=1}}
 if(ph==='hide'&&iSeek){c.fillStyle='rgba(6,4,18,.96)';c.fillRect(0,0,VW,VH);gtxt(c,'술래는 눈을 감고 기다려요…',VW/2,VH/2-20,20,'#ffe08a');gtxt(c,String(Math.ceil(HIDE_T-gt())),VW/2,VH/2+30,48,'#fff')}
 if(joy&&joy.on){c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(joy.sx,joy.sy,52,0,7);c.fill();const dx=joy.x-joy.sx,dy=joy.y-joy.sy,d=Math.hypot(dx,dy),mm=Math.min(d,52)/(d||1);c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(joy.sx+dx*mm,joy.sy+dy*mm,22,0,7);c.fill()}
 const sat=window.__sat||0,gtt=gt(),left=ph==='hide'?HIDE_T-gtt:ph==='seek'?HIDE_T+SEEK_T-gtt:0,lt=Math.max(0,Math.ceil(left));
 gtxt(c,ph==='hide'?`숨는 시간 ${lt}초`:ph==='seek'?`찾는 시간 ${Math.floor(lt/60)}:${String(lt%60).padStart(2,'0')}`:'',VW/2,port?sat+68:sat+22,18,ph==='hide'?'#7ad7ff':lt<=20?'#ff9a9a':'#ffe08a');
 const hiders=S.list.filter(q=>!q.seeker&&!q.left),alive=hiders.filter(q=>!q.caught).length;
 rrect(c,12,sat+10,210,40,10);c.fillStyle='rgba(0,0,0,.45)';c.fill();gtxt(c,me.seeker?'나는 술래! 가구를 칼로 쳐요':me.caught?'잡혔어요 · 관전 중':me.fm?`${FU[me.fm].n}(으)로 변신 중`:'나는 도망자! 변신 버튼으로 숨어요',22,sat+22,11,me.seeker?'#ff9a9a':'#bfe8ff','left');gtxt(c,`남은 도망자 ${alive} / ${hiders.length}`,22,sat+39,11,'#fff','left');
 S.feed.forEach((f,i)=>gtxt(c,f.s,VW/2,(port?sat+92:sat+48)+i*18,12,'#ffb3c4'));
 if(me.caught||S.spectate){const ct2=camTarget();$('hsSpecN').textContent=`관전 중 · ${ct2&&ct2!==me?ct2.name+(ct2.seeker?' (술래)':''):'…'}`}
 if(ph==='wait'){const l=S.st?Math.max(0,-gtt):null;c.fillStyle='rgba(8,6,24,.6)';c.fillRect(0,0,VW,VH);gtxt(c,l==null?'방장 기다리는 중…':l>0?String(Math.ceil(l)):'시작!',VW/2,VH/2-20,l==null?20:56,'#ffe08a');gtxt(c,me.seeker?'당신은 술래예요! 20초 뒤에 찾기 시작해요':'당신은 도망자예요! 20초 안에 변신 버튼으로 가구가 돼요',VW/2,VH/2+34,14,me.seeker?'#ff9a9a':'#bfe8ff')}
 if(S.done)gtxt(c,S.win==='seeker'?'술래 승리!':'도망자 승리!',VW/2,VH/2,40,'#ffe08a')}
function resizeAll(){VW=G.rot?innerHeight:innerWidth;VH=G.rot?innerWidth:innerHeight;dpr=G.dpr(1.5);udpr=G.dpr(2);cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr);cv.style.width=VW+'px';cv.style.height=VH+'px';ui.width=Math.round(VW*udpr);ui.height=Math.round(VH*udpr);ui.style.width=VW+'px';ui.style.height=VH+'px'}
function loop(){if(!running)return;const n=performance.now(),dt=Math.min(.05,(n-last)/1000);last=n;try{step(dt);draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function results(){if(resShown||!running)return;resShown=true;const list=S.list.filter(q=>!q.left||q.me);const win=q=>S.win==='seeker'?q.seeker:!q.seeker&&!q.caught;
 const order=[...list].sort((a,b)=>(win(b)?1:0)-(win(a)?1:0)),mi=win(S.me)?0:Math.max(1,order.indexOf(S.me));
 resultsPanel('hsres',S.win==='seeker'?'술래 승리!':'도망자 승리!',order.map(q=>({name:q.name+(q.seeker?' (술래)':''),me:q.me,v:win(q)?'승리':q.seeker?'패배':q.caught?'잡힘':'패배'})),mi,R.on?null:()=>{stop(true);start(null)},()=>stop(),'hide')}
function start(mp){cv=$('hkCv');ui=$('hkUi');if(!gl){gl=cv.getContext('webgl',{antialias:true,alpha:false});if(!gl){toast('이 기기는 3D를 지원하지 않아요');return}}resShown=false;const sd=mp?mp.sd||1:(Math.random()*1e9)|0,r=seedRng(sd^0x5eed);
 const ids=mp?mp.mem.slice():['me','b0','b1','b2'],seekerId=ids[Math.floor(r()*ids.length)];
 S={list:[],me:null,props:[],fx:[],feed:[],ev:[],evSeq:0,ph:'wait',st:0,done:false,win:null,spectate:false,specI:0};S.props=makeProps(sd);S.mapI=MAPI;S.types=[...new Set(S.props.filter(o=>!o.rug).map(o=>o.id))];S.feed.push({t:now(),s:`맵: ${MAPS[MAPI].n}`});
 ids.forEach((id,i)=>{const isMe=mp?id===mp.me:id==='me',q=mkQ({id,me:isMe,bot:!mp&&!isMe,remote:!!mp&&!isMe,seeker:id===seekerId,name:isMe?(G.settings.nick||'모찌'):mp?'모찌':BOTNAMES[i-1]});const sp=freeSpot(seedRng(sd+i*97));q.x=q.tx=sp.x;q.y=q.ty=sp.y;if(q.seeker){q.x=q.tx=AW/2;q.y=q.ty=AH/2+60;while(solidAt(q.x,q.y,18))q.y+=20}S.list.push(q);if(isMe)S.me=q});
 S.st=mp?0:Date.now()+3000;R=mpRoom(mp,peer,id=>{const q=S.list.find(x=>x.id===id);if(q)q.left=true});if(mp&&mp.host)S.st=Date.now()+4000;
 $('app').classList.add('ing2');$('hideg').style.display='block';resizeAll();G.scene='hide';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){R&&R.leave();running=false;cancelAnimationFrame(raf);for(const k in keys)keys[k]=false;joy=null;if(restart)return;$('hideg').style.display='none';$('app').classList.remove('ing2');backToCave(1)}
const LB=makeLobby({key:'hq',title:'모찌 숨바꼭질',desc:`<p class="txt">한 명은 <b>술래</b>, 나머지는 <b>도망자</b>예요 (술래는 무작위).<br>도망자: 20초 안에 숨어요. <b>변신</b> 버튼을 누르면 가까운 가구로 변해요. 한 번 더 누르면 다른 가구로 바뀌어요.<br>술래: 20초 동안 눈을 감은 뒤, <b>칼</b>로 가구를 쳐요. 도망자면 잡히고 관전 모드가 돼요. 진짜 가구를 치면 0.1초 멈춰요. 술래가 도망자보다 빨라요!<br>2분 30초 안에 모두 잡으면 술래 승리, 한 명이라도 남으면 도망자 승리.</p>`,solo:'혼자 (컴퓨터 3명)',start});
// ---- 입력 연결 ----
addEventListener('resize',()=>{if(running)setTimeout(resizeAll,60)});
addEventListener('keydown',e=>{if(!running)return;if(document.activeElement&&/input|textarea/i.test(document.activeElement.tagName))return;const k=e.key.toLowerCase();keys[k]=true;const me=S.me;if(e.repeat)return;
 if(k==='j'||k===' '){e.preventDefault();if(me.seeker)swing(me,aimOf(me));else transform(me,true)}if(k==='k'&&!me.seeker)untransform(me)});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
const cvEl=$('hkUi');const toWorld=p=>{if(!MVP)return{x:S.me.x,y:S.me.y};let best=null,bd=1e9;const me=S.me;for(let dz=-300;dz<=300;dz+=15)for(let dx=-400;dx<=400;dx+=15){const q=proj3(MVP,(me.x+dx)*U,0,(me.y+dz)*U);if(!q)continue;const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;best={x:me.x+dx,y:me.y+dz}}}return best||{x:me.x,y:me.y}};
cvEl.addEventListener('pointerdown',e=>{if(!running)return;e.preventDefault();const p=ptIn(cvEl,e);if(e.pointerType==='mouse'){mouseAim=toWorld(p);mouseT=now();if(S.me.seeker)swing(S.me,aimOf(S.me));return}if(p.x<VW*.55){joy={on:true,id:e.pointerId,sx:p.x,sy:p.y,x:p.x,y:p.y};try{cvEl.setPointerCapture(e.pointerId)}catch(x){}}});
cvEl.addEventListener('pointermove',e=>{if(!running)return;const p=ptIn(cvEl,e);if(joy&&joy.on&&e.pointerId===joy.id){joy.x=p.x;joy.y=p.y}if(e.pointerType==='mouse'){mouseAim=toWorld(p);mouseT=now()}});
const endJoy=e=>{if(joy&&e.pointerId===joy.id)joy=null};cvEl.addEventListener('pointerup',endJoy);cvEl.addEventListener('pointercancel',endJoy);
$('hsAtk').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(running)swing(S.me,aimOf(S.me))});
$('hsTf').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(running)transform(S.me,true)});
$('hsUn').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(running)untransform(S.me)});
$('hsSpecNext').onclick=()=>{if(S)S.specI=(S.specI||0)+1};
$('hkExit').onclick=()=>showDialog('모찌 숨바꼭질 나가기','동굴로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
return{start,stop,open:LB.open,get state(){return S},get running(){return running}}})();
G.Hide=Hide;
