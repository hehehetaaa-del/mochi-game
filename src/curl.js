
// =====================================================================
//  주황 포탈 · 모찌 컬링 — 모찌 스톤을 미끄러뜨려 과녁 한가운데에!
//  1~6명 · 혼자면 컴퓨터와 1:1 · 방장이 계산하고 다른 사람은 따라 그려요
// =====================================================================
const Curl=(()=>{
const W2=110,R=12,HACK=860,HOG=260,BACK=-82,TOP=-150,BOT=930,DEC=125,DEC_SW=84,CURL=11,ENDS=3,PER=4,VMIN=330,VMAX=485,AMAX=.12;
const TEAM=[{n:'빨강팀',c:'#ff6b81',d:'#b93a52',l:'#ffc2cc'},{n:'파랑팀',c:'#5aa9ff',d:'#2a64b0',l:'#c4e2ff'}];
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
let cv,cx,VW=0,VH=0,dpr=1,running=false,raf=0,last=0,S=null,resShown=false;
const MP={on:false,host:true,room:null,me:'me',hostPeer:'',unsub:null,sendT:0,seen:{},sweep:{},seq:0,lastSnap:0,holdUntil:0};
let keys={},hold=false,holdT=0,sweepT=0,drag=null,aimDir=0,spinSel=0,aim=0;

// ---------------- 상태 ----------------
function newGame(tm,nm){return{tm,nm,ph:'wait',e:0,ti:0,ft:0,sc:[0,0],es:[],st:[],cur:-1,sw:0,th:null,thTeam:0,aimT:0,cpuT:0,settleT:0,endT:0,am:[0,0],banner:null,fx:[],camY:HACK-200,seq:0,sent:0}}
const thrower=g=>{const team=g.ti%2===0?g.ft:1-g.ft,mem=g.tm[team],k=(Math.floor(g.ti/2)+g.e)%mem.length;return{team,id:mem[k]}};
const nameOf=id=>id==='cpu'?'컴퓨터':id===MP.me?(G.settings.nick||'나'):(S.nm[id]||'모찌');
const myTeam=()=>S.tm[0].includes(MP.me)?0:S.tm[1].includes(MP.me)?1:-1;
const live=()=>S.st.filter(s=>!s.out);
function left(team){let n=0;for(let i=S.ti;i<PER*2;i++)if((i%2===0?S.ft:1-S.ft)===team)n++;return n}

// ---------------- 물리 ----------------
function phys(h){const g=S,cur=g.st[g.cur];
 for(const s of g.st){if(s.out)continue;const v=Math.hypot(s.vx,s.vy);if(v<=0)continue;const sweep=g.sw&&s===cur,dec=(sweep?DEC_SW:DEC)*h;
  if(v<=dec){s.vx=0;s.vy=0;continue}const k=(v-dec)/v;s.vx*=k;s.vy*=k;
  if(s.spin){const c=s.spin*CURL*(sweep?.5:1)*h*(v<200?1.6:1);s.vx+=-s.vy/v*c;s.vy+=s.vx/v*c}
  s.x+=s.vx*h;s.y+=s.vy*h;s.rot=(s.rot||0)+(s.spin||0)*h*3;
  if(Math.abs(s.x)>W2-R+3||s.y<BACK-R){s.out=true;s.vx=s.vy=0;g.fx.push({k:'txt',x:s.x,y:s.y,s:'아웃!',t:0})}}
 const L=g.st;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.out||b.out)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=2*R||d===0)continue;
  const nx=dx/d,ny=dy/d,rel=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(rel>0){const im=rel*.665;a.vx-=im*nx;a.vy-=im*ny;b.vx+=im*nx;b.vy+=im*ny;a.hit=b.hit=true;if(rel>40)g.fx.push({k:'bang',x:(a.x+b.x)/2,y:(a.y+b.y)/2,t:0});knock(rel)}
  const o=(2*R-d)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o}}
const moving=()=>S.st.some(s=>!s.out&&(s.vx||s.vy));
function launch(team,vx,vy,spin){S.st.push({x:0,y:HACK,vx,vy,spin,team,hit:false,rot:0});S.cur=S.st.length-1;S.ph='move';S.settleT=0}
function scoreEnd(){const d=s=>Math.hypot(s.x,s.y),inH=live().filter(s=>d(s)<=60+R).sort((a,b)=>d(a)-d(b));
 if(!inH.length)return[-1,0];const w=inH[0].team,opp=inH.find(s=>s.team!==w),lim=opp?d(opp):1e9;return[w,inH.filter(s=>s.team===w&&d(s)<lim).length]}

// ---------------- 컴퓨터 ----------------
function cpuShot(team){const d=s=>Math.hypot(s.x,s.y),ls=live(),inH=ls.filter(s=>d(s)<75).sort((a,b)=>d(a)-d(b)),noise=()=>(Math.random()-.5);
 let tx=noise()*24,ty=noise()*30,v;
 if(inH.length&&inH[0].team!==team&&Math.random()<.75){const t=inH[0];tx=t.x;ty=t.y;v=Math.sqrt(2*DEC*(HACK-ty))+150+Math.random()*60}
 else{const guard=ls.find(s=>s.team!==team&&s.y>40&&s.y<HOG&&Math.abs(s.x)<20);if(guard&&Math.random()<.5){tx=guard.x;ty=guard.y;v=Math.sqrt(2*DEC*(HACK-ty))+160}
  else v=Math.sqrt(2*DEC*Math.hypot(tx,HACK-ty))}
 const a=Math.atan2(tx,HACK-ty)+noise()*.012;v=Math.min(VMAX,v*(1+noise()*.05));return[Math.sin(a)*v,-Math.cos(a)*v,0]}

// ---------------- 방장(또는 혼자) 진행 ----------------
function beginThrow(){const {team,id}=thrower(S);S.th=id;S.thTeam=team;S.ph='aim';S.aimT=30;S.cur=-1;S.sw=0;S.am=[0,0];S.cpuT=1.4+Math.random()*.8;
 if(id===MP.me){aim=0;spinSel=0;S.banner={a:'내 차례!',b:'조준하고 던지기 버튼을 꾹 눌렀다 떼요',t:2.2}}else S.banner={a:`${nameOf(id)} 차례`,b:TEAM[team].n,t:1.6}}
function hostStep(dt){const g=S;
 if(g.ph==='wait'){g.ph='ready';g.endT=2.2;g.banner={a:'모찌 컬링',b:`${ENDS}엔드 · 팀마다 스톤 ${PER}개`,t:2.2};return}
 if(g.ph==='ready'){g.endT-=dt;if(g.endT<=0)beginThrow();return}
 if(g.ph==='aim'){g.aimT-=dt;if(g.th==='cpu'){g.cpuT-=dt;if(g.cpuT<=0){const [vx,vy,sp]=cpuShot(g.thTeam);launch(g.thTeam,vx,vy,sp)}}
  else if(g.aimT<=0){const [vx,vy,sp]=cpuShot(g.thTeam);launch(g.thTeam,vx,vy,sp);if(g.th===MP.me){hold=false;toast('시간이 지나서 자동으로 던졌어요')}}return}
 if(g.ph==='move'){let sw=g.th!=='cpu'&&sweepT>0&&myTeam()===g.thTeam;for(const [id,v] of Object.entries(MP.sweep))if(v&&g.tm[g.thTeam].includes(id))sw=true;g.sw=sw?1:0;
  if(!moving()){g.settleT+=dt;if(g.settleT>.6){const c=g.st[g.cur];if(c&&!c.out&&c.y>HOG&&!c.hit){c.out=true;g.fx.push({k:'txt',x:c.x,y:c.y,s:'호그라인 못 넘었어요',t:0})}
    g.st=live();g.cur=-1;g.sw=0;g.ti++;if(g.ti>=PER*2){const [w,n]=scoreEnd();g.es.push(w<0?[0,0]:w===0?[n,0]:[0,n]);if(w>=0){g.sc[w]+=n;g.ft=w}g.ph='end';g.endT=3.4;
     g.banner=w<0?{a:`${g.e+1}엔드 끝`,b:'아무도 점수를 못 냈어요',t:3}:{a:`${TEAM[w].n} ${n}점!`,b:`${g.e+1}엔드 끝`,t:3,c:TEAM[w].c};for(let i=0;i<30&&w>=0;i++)g.fx.push({k:'conf',x:(Math.random()-.5)*120,y:(Math.random()-.5)*60,vx:(Math.random()-.5)*60,vy:-40-Math.random()*60,c:i%2?TEAM[w].c:'#fff36b',t:0})}
    else beginThrow()}}else g.settleT=0;return}
 if(g.ph==='end'){g.endT-=dt;if(g.endT<=0){if(g.e+1>=ENDS){g.ph='over'}else{g.e++;g.ti=0;g.st=[];beginThrow()}}}}

// ---------------- 소리 (작게) ----------------
let ac=null;function knock(rel){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(320+Math.min(300,rel),t);o.frequency.exponentialRampToValueAtTime(120,t+.08);g.gain.setValueAtTime(Math.min(.25,rel/600),t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.13)}catch(e){}}

// ---------------- 입력 ----------------
const myTurn=()=>S&&S.ph==='aim'&&S.th===MP.me&&!S.sent;
const canSweep=()=>S&&S.ph==='move'&&S.th!=='cpu'&&myTeam()===S.thTeam;
const power=()=>{const k=(holdT/.9)%2;return k<1?k:2-k};
function release(){if(!hold)return;hold=false;if(!myTurn())return;const p=power(),v=VMIN+p*(VMAX-VMIN),vx=Math.sin(aim)*v,vy=-Math.cos(aim)*v;
 if(MP.on&&!MP.host){MP.seq=Date.now();MP.throwReq=[MP.seq,Math.round(vx*10)/10,Math.round(vy*10)/10,spinSel];S.sent=1;MP.holdUntil=performance.now()+1800;MP.sendT=0;launch(S.thTeam,vx,vy,spinSel)}
 else launch(S.thTeam,vx,vy,spinSel)}
function mainDown(){if(myTurn()){hold=true;holdT=0}else if(canSweep())sweepT=.35}

// ---------------- 그리기 ----------------
function resize(){VW=G.rot?innerHeight:innerWidth;VH=G.rot?innerWidth:innerHeight;dpr=G.dpr(2);cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr);cv.style.width=VW+'px';cv.style.height=VH+'px'}
const horiz=()=>VW>VH*1.1;
function view(){const h=horiz(),sc=h?Math.min(2.2,(VH-74)/(2*W2+30)):Math.min(2.2,VW/(2*W2+40)),L=(h?VW:VH)/sc;return{h,sc,L}}
let V={h:false,sc:1,L:800};
function w2s(x,y){return V.h?[VW/2+(S.camY-y)*V.sc,VH/2+24+x*V.sc]:[VW/2+x*V.sc,VH/2+(y-S.camY)*V.sc]}
function px(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function circ(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,Math.max(.5,r),0,Math.PI*2);cx.fill()}
function lineW(x1,y1,x2,y2,c,w){const a=w2s(x1,y1),b=w2s(x2,y2);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke()}
function txt(s,x,y,size,c,al){cx.textAlign=al||'center';cx.font=`700 ${size}px Galmuri11,system-ui,sans-serif`;cx.lineWidth=Math.max(3,size/5);cx.strokeStyle='#14162c';cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
function drawStone(s,sx,sy,r,a){const T=TEAM[s.team];cx.globalAlpha=a==null?1:a;circ(sx+r*.12,sy+r*.25,r,'rgba(20,40,70,.25)');circ(sx,sy,r,'#6c7488');circ(sx,sy,r*.86,T.d);circ(sx,sy-r*.06,r*.78,T.c);circ(sx-r*.3,sy-r*.36,r*.22,T.l);
 const e=Math.max(1,r*.13),ex=r*.28,ey=-r*.02;px('#2a1a2e',sx-ex-e/2,sy+ey-e,e,e*1.6);px('#2a1a2e',sx+ex-e/2,sy+ey-e,e,e*1.6);px('rgba(255,120,140,.6)',sx-ex-r*.25,sy+r*.22,r*.22,r*.12);px('rgba(255,120,140,.6)',sx+ex+r*.04,sy+r*.22,r*.22,r*.12);
 const ro=s.rot||0;px('#ffffff',sx+Math.cos(ro)*r*.62-1,sy+Math.sin(ro)*r*.62-1,2,2);cx.globalAlpha=1}
function drawHouse(f){for(const [r,c] of [[60,'#4f8dff'],[42,'#f6fbff'],[24,'#ff5a6a'],[8,'#f6fbff']])f(0,0,r,c)}
function draw(dt){V=view();const g=S,t=performance.now()/1000;
 // 던질 때는 호그라인까지 보이게 넓게
 const span=HACK+50-(BACK-20),aimSc=Math.min(V.sc,V.h?(VW-160)/span:(VH-280)/span),zt=g.ph==='aim'?aimSc:V.sc;if(!g.zoom)g.zoom=zt;g.zoom+=(zt-g.zoom)*Math.min(1,dt*4);V.sc=g.zoom;V.L=(V.h?VW:VH)/V.sc;cx.setTransform(dpr,0,0,dpr,0,0);cx.imageSmoothingEnabled=false;
 // 카메라
 const cur=g.st[g.cur];let ty;if(g.ph==='move'&&cur&&!cur.out)ty=cur.y-V.L*.08;else if(g.ph==='aim')ty=V.h?(VW/2-130)/V.sc+(BACK-20):(BACK-20)-(130-VH/2)/V.sc;else ty=V.L*.18;
 const lo=TOP+V.L/2,hi=BOT-V.L/2;if(g.ph!=='aim')ty=lo>hi?(TOP+BOT)/2:Math.max(lo,Math.min(hi,ty));g.camY+=(ty-g.camY)*Math.min(1,dt*3.5);
 px('#1d2a44',0,0,VW,VH);for(let i=0;i<40;i++)px('rgba(255,255,255,.08)',(i*97)%VW,(i*61)%VH,2,2);
 // 얼음판
 const c1=w2s(-W2-8,TOP),c2=w2s(W2+8,BOT);px('#5a6b8c',Math.min(c1[0],c2[0]),Math.min(c1[1],c2[1]),Math.abs(c2[0]-c1[0]),Math.abs(c2[1]-c1[1]));
 const a1=w2s(-W2,TOP),a2=w2s(W2,BOT);px('#e8f6ff',Math.min(a1[0],a2[0]),Math.min(a1[1],a2[1]),Math.abs(a2[0]-a1[0]),Math.abs(a2[1]-a1[1]));
 for(let i=0;i<90;i++){const p=w2s(((i*53)%220)-110,TOP+((i*137)%1080));px('rgba(160,200,230,.35)',p[0],p[1],2,2)}
 const hc=w2s(0,0);drawHouse((x,y,r,c)=>circ(hc[0],hc[1],r*V.sc,c));
 lineW(-W2,0,W2,0,'rgba(60,80,120,.5)',1);lineW(0,TOP,0,BOT,'rgba(60,80,120,.25)',1);lineW(-W2,HOG,W2,HOG,'#e05561',3);lineW(-W2,BACK,W2,BACK,'rgba(60,80,120,.6)',2);
 const hk=w2s(0,HACK+26);px('#30384a',hk[0]-6,hk[1]-4,12,8);
 // 조준선
 if(g.ph==='aim'){const a=g.th===MP.me?aim:(g.am[0]||0)/1000,sp=g.th===MP.me?spinSel:g.am[1]||0;let x=0,y=HACK,vx=Math.sin(a)*470,vy=-Math.cos(a)*470;
  for(let i=0;i<60;i++){const h=1/30,v=Math.hypot(vx,vy);if(v<5)break;const k=Math.max(0,v-DEC*h)/v;vx*=k;vy*=k;if(sp){const c=sp*CURL*h*(v<200?1.6:1);vx+=-vy/v*c;vy+=vx/v*c}x+=vx*h;y+=vy*h;if(i%3===0){const p=w2s(x,y);px(g.th===MP.me?'rgba(255,170,40,.9)':'rgba(120,130,160,.6)',p[0]-2,p[1]-2,4,4)}}
  const p=w2s(0,HACK);drawStone({team:g.thTeam,rot:0},p[0],p[1],R*V.sc)}
 // 스톤
 for(const s of g.st){if(s.out)continue;const p=w2s(s.x,s.y);drawStone(s,p[0],p[1],R*V.sc)}
 // 모찌 (던지는 사람 · 쓸기)
 const keep=ctx;ctx=cx;try{const sc=Math.max(.55,Math.min(1.1,V.sc*.55));
  if(g.ph==='aim'){const p=w2s(0,HACK+R+(V.h?18:30)/V.sc);drawMochi(p[0],p[1]+(V.h?10:0),{body:g.th==='cpu'?'#d8d8e8':TEAM[g.thTeam].l,skin:g.th===MP.me?P.skin:null,acc:g.th===MP.me?P.acc:null,look:g.th===MP.me?(P.look||{}):{},dx:V.h?1:0,dy:V.h?0:-1,t,walk:false,scale:sc})}
  if(g.ph==='move'&&cur&&!cur.out&&g.sw){const p=w2s(cur.x+(V.h?0:20),cur.y-(V.h?-24:26));const j=Math.sin(t*30)*3;drawMochi(p[0]+j,p[1],{body:TEAM[cur.team].l,look:{},dx:0,dy:0,t,walk:true,scale:sc*.8});
   const q=w2s(cur.x,cur.y-24);px('#a0703a',q[0]-10+j,q[1]-1,20,3);px('#f0d060',q[0]-12+j,q[1]+1,24,4)}}finally{ctx=keep}
 // 효과
 for(const f of g.fx){f.t+=dt;const p=w2s(f.x,f.y);if(f.k==='txt'){cx.globalAlpha=Math.max(0,1-f.t/1.4);txt(f.s,p[0],p[1]-24-f.t*20,13,'#ffffff');cx.globalAlpha=1}
  else if(f.k==='bang'){const r=6+f.t*60;cx.globalAlpha=Math.max(0,1-f.t*3);for(let k=0;k<6;k++){const an=k/6*6.28;px('#ffffff',p[0]+Math.cos(an)*r-2,p[1]+Math.sin(an)*r-2,4,4)}cx.globalAlpha=1}
  else if(f.k==='conf'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=80*dt;px(f.c,p[0],p[1],5,5)}}
 g.fx=g.fx.filter(f=>f.t<(f.k==='conf'?2.4:f.k==='bang'?.35:1.4));
 // 하우스 미리보기 (하우스가 화면 밖일 때)
 const hs=w2s(0,0);if(hs[0]<-40||hs[0]>VW+40||hs[1]<-40||hs[1]>VH+40){const k=.62,bx=VW-72,by=V.h?156:132;px('rgba(10,16,34,.75)',bx-62,by-62,124,124);px('#e8f6ff',bx-58,by-58,116,116);drawHouse((x,y,r,c)=>circ(bx,by,r*k,c));
  for(const s of live()){if(Math.abs(s.x)>95||Math.abs(s.y)>95)continue;const sx=V.h?bx-s.y*k:bx+s.x*k,sy=V.h?by+s.x*k:by+s.y*k;drawStone(s,sx,sy,R*k)}txt('하우스',bx,by-66,11,'#ffe08a')}
 hud(t)}
function hud(t){const g=S,sat=window.__sat||0,top=10+sat;
 px('rgba(10,14,30,.8)',8,top,236,52);txt(`${g.sc[0]}`,34,top+30,24,TEAM[0].c);txt(':',60,top+28,18,'#fff');txt(`${g.sc[1]}`,84,top+30,24,TEAM[1].c);
 txt(`${Math.min(ENDS,g.e+1)}/${ENDS} 엔드`,160,top+20,12,'#e8ecff');
 for(let tm=0;tm<2;tm++){const n=g.ph==='end'||g.ph==='over'?0:left(tm)-(g.ph==='move'&&g.thTeam===tm?0:0);for(let i=0;i<PER;i++)circ(122+i*12,top+33+tm*11,4,i<n?TEAM[tm].c:'#3a4260')}
 txt(TEAM[0].n,34,top+47,9,'#ffc2cc');txt(TEAM[1].n,84,top+47,9,'#c4e2ff');
 let msg='';if(g.ph==='aim')msg=g.th===MP.me?`내 차례! ${Math.ceil(g.aimT)}초`:`${nameOf(g.th)} 던지는 중`;else if(g.ph==='move')msg=canSweep()?'쓸기 버튼을 연타하면 더 멀리·덜 휘어요!':`${TEAM[g.thTeam].n} 스톤이 미끄러지는 중`;
 if(msg)txt(msg,VW/2,V.h?top+82:top+80,13,g.ph==='aim'&&g.th===MP.me?'#ffe08a':'#ffffff');
 if(hold&&myTurn()){const p=power(),gx=VW-118,gy=VH-(V.h?250:290)-(window.__sb||0),gh=150;px('rgba(10,14,30,.8)',gx-4,gy-4,22,gh+8);
  const z1=(Math.sqrt(2*DEC*800)-VMIN)/(VMAX-VMIN),z2=(Math.sqrt(2*DEC*920)-VMIN)/(VMAX-VMIN);px('#5be07a',gx,gy+gh*(1-z2),14,gh*(z2-z1));
  px(p>z2?'#ff6a6a':p>=z1?'#fff36b':'#ffb347',gx+3,gy+gh*(1-p),8,gh*p);txt('힘',gx+7,gy-10,11,'#fff')}
 if(g.banner){g.banner.t-=1/60;const b=g.banner;if(b.t<=0)g.banner=null;else{cx.globalAlpha=Math.min(1,b.t*2);px('rgba(10,14,30,.78)',VW/2-150,VH*.38-34,300,62);txt(b.a,VW/2,VH*.38,24,b.c||'#ffe08a');txt(b.b,VW/2,VH*.38+20,12,'#ffffff');cx.globalAlpha=1}}
 if(g.ph==='wait'&&MP.on&&!MP.host)txt('방장 기다리는 중…',VW/2,VH/2,16,'#ffffff')}
function syncButtons(){const m=$('ulMain'),mt=myTurn(),sw=canSweep();m.style.display=mt||sw?'flex':'none';m.classList.toggle('sweep',sw);m.querySelector('span').textContent=mt?(hold?'떼면 던지기!':'꾹 눌러 던지기'):'쓸기!';
 for(const id of ['ulL','ulR','ulSpin'])$(id).style.display=mt?'flex':'none';$('ulSpin').querySelector('span').textContent=spinSel===0?'회전 없음':spinSel>0?'↻ 오른쪽 휨':'↺ 왼쪽 휨'}

// ---------------- 결과 ----------------
function results(){if(resShown)return;resShown=true;const g=S,w=g.sc[0]===g.sc[1]?-1:g.sc[0]>g.sc[1]?0:1,mt=myTeam();if(mt>=0&&w===mt&&G.recAdd)G.recAdd('curl');if(mt>=0&&G.earn)G.earn('curl',w===mt?1:w<0?2:2,w<0?3:2);
 const head=w<0?'무승부!':`${TEAM[w].n} 승리!`,sub=mt<0?'':w<0?'비겼어요':w===mt?'우리 팀이 이겼어요!':'아쉽게 졌어요';
 const rows=[0,1].map(tm=>`<div class="q"><b style="color:${TEAM[tm].c}">${TEAM[tm].n}</b> ${g.es.map(e=>e[tm]).join(' · ')} <span style="float:right"><b>${g.sc[tm]}</b>점</span><br><small>${g.tm[tm].map(id=>esc(nameOf(id))).join(', ')}</small></div>`).join('');
 openPanel('ulres','모찌 컬링 결과',`<p class="txt" style="font-size:26px;text-align:center;color:${w<0?'#ffe08a':TEAM[w].c};margin:4px 0">${head}</p><p class="txt" style="text-align:center">${sub}</p><div class="rcres">${rows}</div>
  <div class="btns">${MP.on?'':'<button class="pb main" id="ulAgain">다시 하기</button>'}<button class="pb${MP.on?' main':''}" id="ulBack">광장으로</button></div>`,
  p=>{const a=p.querySelector('#ulAgain');if(a)a.onclick=()=>{closePanel();stop(true);start(null)};p.querySelector('#ulBack').onclick=()=>{closePanel();stop()}})}

// ---------------- 온라인 ----------------
function snap(){const g=S,ls=live();return{h:1,q:++g.seq,ph:g.ph,e:g.e,ti:g.ti,ft:g.ft,sc:g.sc,es:g.es,th:g.th,tt:g.thTeam,at:Math.ceil(g.aimT),sw:g.sw,am:g.am,cur:ls.indexOf(g.st[g.cur]),
 st:ls.map(s=>[Math.round(s.x*10)/10,Math.round(s.y*10)/10,Math.round(s.vx),Math.round(s.vy),s.team,s.spin|0,s.hit?1:0]),tm:g.tm,nm:g.nm,bn:g.banner&&g.banner.t>.5?[g.banner.a,g.banner.b,g.banner.c||'']:null}}
function applySnap(a){const g=S;if(!a||!(a.q>MP.lastSnap))return;MP.lastSnap=a.q;
 if(performance.now()<MP.holdUntil&&a.ph==='aim')return;
 if(Array.isArray(a.tm))g.tm=a.tm;if(a.nm&&typeof a.nm==='object')g.nm=a.nm;
 if(a.ph==='aim'&&(g.ph!=='aim'||g.ti!==a.ti||g.th!==a.th)){g.sent=0;if(a.th===MP.me){aim=0;spinSel=0}}
 Object.assign(g,{ph:a.ph,e:a.e|0,ti:a.ti|0,ft:a.ft|0,sc:a.sc||[0,0],es:a.es||[],th:a.th,thTeam:a.tt|0,aimT:+a.at||0,sw:a.sw|0,am:Array.isArray(a.am)?a.am:[0,0]});
 if(Array.isArray(a.st)){const old=g.st;g.st=a.st.map((v,i)=>({x:+v[0],y:+v[1],vx:+v[2],vy:+v[3],team:v[4]|0,spin:v[5]|0,hit:!!v[6],rot:old[i]?old[i].rot:0}));g.cur=a.cur}
 if(a.bn&&(!g.banner||g.banner.a!==a.bn[0]))g.banner={a:clean(a.bn[0]),b:clean(a.bn[1]),c:a.bn[2]||null,t:2}}
function mpSetup(mp){Object.assign(MP,{on:false,host:true,room:null,me:'me',hostPeer:'',unsub:null,sendT:0,seen:{},sweep:{},seq:0,lastSnap:0,holdUntil:0,throwReq:null});if(!mp)return;
 Object.assign(MP,{on:true,host:mp.host,room:mp.room,me:mp.me,hostPeer:mp.hostPeer});
 MP.unsub=MP.room.onPeers(ch=>{for(const p of ch.left){if(!MP.host&&p.peer===MP.hostPeer&&S.ph!=='over')showDialog('모찌 컬링이 끝났어요','방장이 나갔어요.',[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}]);
   if(MP.host){for(const tm of S.tm){const i=tm.indexOf(p.peer);if(i>=0)tm[i]='cpu'}}}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;const a=(p.presence||{}).cu;if(!a)continue;
   if(MP.host){MP.sweep[p.peer]=!!a.s;if(Array.isArray(a.a)&&S.th===p.peer)S.am=[+a.a[0]||0,+a.a[1]||0];
    if(Array.isArray(a.t)&&a.t[0]!==MP.seen[p.peer]){MP.seen[p.peer]=a.t[0];if(S.ph==='aim'&&S.th===p.peer){let vx=+a.t[1]||0,vy=+a.t[2]||0;const v=Math.hypot(vx,vy);if(v>VMAX+1){vx*=VMAX/v;vy*=VMAX/v}if(vy<0)launch(S.thTeam,vx,vy,Math.sign(+a.t[3]||0))}}}
   else if(p.peer===MP.hostPeer&&a.h)applySnap(a)}},()=>{})}
function mpTick(dt){if(!MP.on)return;MP.sendT-=dt;if(MP.sendT>0)return;MP.sendT=.1;let cu;
 if(MP.host){if(S.th===MP.me)S.am=[Math.round(aim*1000),spinSel];cu=snap()}else{cu={};if(myTurn())cu.a=[Math.round(aim*1000),spinSel];if(MP.throwReq)cu.t=MP.throwReq;cu.s=sweepT>0?1:0}
 MP.room.presence({n:G.settings.nick||'모찌',cu}).catch(()=>{})}

// ---------------- 진행 ----------------
function step(dt){const g=S;sweepT=Math.max(0,sweepT-dt);if(hold)holdT+=dt;
 if(myTurn()){aim=Math.max(-AMAX,Math.min(AMAX,aim+(aimDir+((keys.d||keys.arrowright)?1:0)-((keys.a||keys.arrowleft)?1:0))*.09*dt))}
 if(!MP.on||MP.host)hostStep(dt);else if(g.ph==='aim'&&g.th!==MP.me)g.aimT=Math.max(0,g.aimT-dt);
 if(g.ph==='move'||(MP.on&&!MP.host)){const n=Math.ceil(dt/(1/120));for(let i=0;i<n;i++)phys(dt/n)}
 mpTick(dt);if(g.ph==='over'&&!resShown)setTimeout(results,600)}
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{const n=window.__ulSpeed||1;for(let i=0;i<n;i++)step(dt);draw(dt);syncButtons()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}

// ---------------- 대기실 ----------------
const LB={mode:null,timer:0,code:''};
const lobbyOn=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
const lobbyMe=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
const lobbyPeers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
const lobbySet=v=>{if(NET.room)NET.room.presence({uq:v}).catch(()=>{})};
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
const SPLIT=n=>n===3?1:Math.ceil(n/2);
function openLobby(){lobbyStop();const on=lobbyOn();
 openPanel('ulparty','모찌 컬링',`<p class="txt">모찌 스톤을 미끄러뜨려 <b>과녁(하우스) 한가운데</b>에 가깝게 세워요! 상대 스톤을 쳐내도 돼요.<br>◀ ▶로 조준 · 회전으로 휘게 · <b>던지기 버튼을 꾹</b> 눌렀다 떼면 힘이 정해져요. 같은 팀 스톤이 미끄러질 땐 <b>쓸기</b>를 연타해요.<br>${ENDS}엔드 · 팀마다 엔드당 스톤 ${PER}개 · 과녁에 상대보다 가까운 스톤 수만큼 점수!</p>
 <div class="c3pp"><button class="pb main" data-n="1">혼자 (컴퓨터와 1:1)</button>${[2,3,4,5,6].map(n=>`<button class="pb" data-n="${n}" ${on?'':'disabled'}>${n}명 방<small style="display:block;font-size:10px;opacity:.8">${SPLIT(n)} 대 ${n-SPLIT(n)}</small></button>`).join('')}</div>
 ${on?'<div id="ulrooms"></div>':'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요.</p>'}`,
 p=>{p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();setTimeout(()=>start(null),50)}else hostWait(n)})});
 if(on){renderRooms();LB.timer=setInterval(()=>{if(panelKind!=='ulparty'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},500)}}
function renderRooms(){const el=$('ulrooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.uq&&p.presence.uq.h&&!p.presence.uq.go);
 const cnt=r=>1+ps.filter(q=>q.presence&&q.presence.uq&&q.presence.uq.j===r.peer).length;const sig=rooms.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rooms.map(r=>`<div class="q"><b>${esc(clean(r.presence.n)||'모찌')}님의 방</b> · ${cnt(r)}/${+r.presence.uq.n||2}명<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title){openPanel('ulwait',title,'<p class="txt" id="ulwt" style="white-space:pre-line"></p><div class="btns"><button class="pb" id="ulwc">취소</button></div>',p=>{p.querySelector('#ulwc').onclick=()=>{lobbyStop();closePanel()}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.code=Math.random().toString(36).slice(2,8);lobbySet({h:1,n,c:LB.code});waitPanel(`${n}명 모찌 컬링 · 친구 기다리는 중`);
 LB.timer=setInterval(()=>{if(panelKind!=='ulwait'){lobbyStop();return}const me=lobbyMe(),js=lobbyPeers().filter(p=>p.presence&&p.presence.uq&&p.presence.uq.j===me).sort((a,b)=>(a.presence.uq.t||0)-(b.presence.uq.t||0));
  $('ulwt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명 (${SPLIT(n)} 대 ${n-SPLIT(n)})\n친구가 주황 포탈에서 입장 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>clean(p.presence.n)||'모찌')].slice(0,n).join(' · ')}`;
  if(1+js.length>=n){clearInterval(LB.timer);LB.timer=0;const sel=js.slice(0,n-1),m=sel.map(p=>p.peer),name='curl-'+LB.code,nm={};nm[me]=G.settings.nick||'모찌';for(const p of sel)nm[p.peer]=clean(p.presence.n)||'모찌';
   lobbySet({h:1,n,c:LB.code,go:name,m});LB.mode='going';$('ulwt').textContent='모두 모였어요! 팀을 나누는 중…';
   const all=[me,...m];for(let i=all.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[all[i],all[j]]=[all[j],all[i]]}const a=SPLIT(n),tm=[all.slice(0,a),all.slice(a)];
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();start({host:true,room,hostPeer:me,me,tm,nm})}).catch(()=>{toast('방을 열지 못했어요');lobbyStop();closePanel()})}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='ulwait'){lobbyStop();return}const me=lobbyMe(),h=lobbyPeers().find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.uq;
  if(!c||!c.h){$('ulwt').textContent='방이 없어졌어요.';lobbyStop();return}$('ulwt').textContent=`${clean(h.presence.n)||'모찌'}님의 방\n모두 모이면 자동으로 시작해요.`;
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('ulwt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   LB.mode='going';NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();start({host:false,room,hostPeer,me,tm:[[hostPeer],[me]],nm:{}})}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}

// ---------------- 시작 · 끝 ----------------
function start(mp){cv=$('ulCv');cx=cv.getContext('2d');resShown=false;mpSetup(mp);
 const tm=mp?mp.tm:[['me'],['cpu']],nm=mp?mp.nm:{};S=newGame(tm,nm);if(mp&&mp.host)S.endT=2;
 keys={};hold=false;holdT=0;sweepT=0;aim=0;spinSel=0;aimDir=0;
 $('app').classList.add('incurl');$('curl').style.display='block';resize();S.camY=HACK-view().L*.3;G.scene='curl';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){if(MP.on){try{MP.unsub&&MP.unsub()}catch(e){}MP.room&&MP.room.leave().catch(()=>{});MP.on=false}running=false;cancelAnimationFrame(raf);if(restart)return;
 $('curl').style.display='none';$('app').classList.remove('incurl');G.scene='plaza';const p=PLAZA.portals[6];G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
addEventListener('resize',()=>{if(running)setTimeout(resize,60)});
$('ulExit').onclick=()=>showDialog('모찌 컬링 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
const mb=$('ulMain');mb.addEventListener('pointerdown',e=>{e.preventDefault();mainDown()});for(const ev of ['pointerup','pointercancel','pointerleave'])mb.addEventListener(ev,()=>release());
for(const [id,d] of [['ulL',-1],['ulR',1]]){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();aimDir=d});for(const ev of ['pointerup','pointercancel','pointerleave'])b.addEventListener(ev,()=>{if(aimDir===d)aimDir=0})}
$('ulSpin').addEventListener('pointerdown',e=>{e.preventDefault();spinSel=spinSel===0?1:spinSel===1?-1:0});
const cvEl=$('ulCv');cvEl.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY]});cvEl.addEventListener('pointermove',e=>{if(!drag||!myTurn())return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=[e.clientX,e.clientY];
 const d=G.rot?(V.h?dx:dy):(V.h?dy:dx);aim=Math.max(-AMAX,Math.min(AMAX,aim+d*.0007))});addEventListener('pointerup',()=>{drag=null});
addEventListener('keydown',e=>{if(!running)return;const k=e.key.toLowerCase();keys[k]=true;if(k===' '){e.preventDefault();if(!e.repeat||canSweep())mainDown()}if((k==='q'||k==='e')&&!e.repeat&&myTurn())spinSel=k==='e'?(spinSel===1?0:1):(spinSel===-1?0:-1);if(k.startsWith('arrow'))e.preventDefault()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys[k]=false;if(k===' '&&running)release()});
return{start,stop,openLobby,step,launch,cpuShot,scoreEnd,get state(){return S},get running(){return running},get MP(){return MP},set aim(v){aim=v},set spin(v){spinSel=v},
 throwNow(p){if(!myTurn())return false;hold=true;holdT=p*.9;release();return true},HACK,DEC,VMIN,VMAX}})();
G.Curl=Curl;
G.on('enterGame',id=>{if(id==='curl')Curl.openLobby()});
