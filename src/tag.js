
// =====================================================================
//  파란 포탈 · 모찌 술래잡기 — 술래에게 닿으면 내가 술래! 술래였던 시간이 가장 짧은 모찌가 1등
// =====================================================================
const Tag=(()=>{
const MAPS=[["########################################", "#.....,,,,,,,,,,,,,,,,,,,,,,,,,,,,,....#", "#.TT..,......B.........F......B..,..TT.#", "#.TT..,..BBB.B..###..........BB..,..TT.#", "#.....,......B..#.....TT.........,.....#", "#..F..,.........#.....TT....###..,..F..#", "#.....,..##.....#...........#....,.....#", "#,,,,,,,,#,,,,,,,,,,,,,,,,,,#,,,,,,,,,,#", "#.....,..#.....,...WWWWW....#....,.....#", "#.BB..,........,..WWWWWWW........,..BB.#", "#.BB..,..TT....,..WWWWWWW....TT..,..BB.#", "#.....,..TT....,...WWWWW.....TT..,.....#", "#..F..,........,.................,..F..#", "#,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,#", "#.....,....###.,......BBBB.......,.....#", "#.TT..,......#.,..F.........###..,..TT.#", "#.TT..,......#.,..............#..,..TT.#", "#.....,..BB....,....TT........#..,.....#", "#.....,..BB....,....TT....BB.....,..F..#", "#..F..,........,..........BB.....,.....#", "#.....,..###...,....###..........,.TT..#", "#.....,....#...,......#....F.....,.TT..#", "#.TT..,....#...,......#..........,.....#", "#.TT..,,,,,,,,,,,,,,,,,,,,,,,,,,,,,....#", "#......................................#", "########################################"],["########################################", "#......................................#", "#.TT............F...................TT.#", "#.TT.....B....................B.....TT.#", "#..............IIIIIIIIII..............#", "#..........IIIIIIIIWWIIIIIIII..........#", "#.....B..IIIIIIIIIIWWIIIIIIIIII..B.....#", "#......IIIIIIIIIIIIIIIIIIIIIIIIII......#", "#.....IIIIII##IIIIIIIIIIII##IIIIII.....#", "#....FIIIIII##IIIIIIIIIIII##IIIIIIF....#", "#....IIIIIIIIIIIIIIIIIIIIIIIIIIIIII....#", "#...IIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII...#", "#...BIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIB...#", "#...IIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII...#", "#...IIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII...#", "#....IIIIIIIIIIIIIIIIIIIIIIIIIIIIII....#", "#....FIIIIII##IIIIIIIIIIII##IIIIIIF....#", "#.....IIIIII##IIIIIIIIIIII##IIIIII.....#", "#......IIIIIIIIIIIIIIIIIIIIIIIIII......#", "#.....B..IIIIIIIIIIWWIIIIIIIIII..B.....#", "#..........IIIIIIIIWWIIIIIIII..........#", "#.TT...........IIIIIIIIII...........TT.#", "#.TT.....B....................B.....TT.#", "#.......................F..............#", "#......................................#", "########################################"]];let MAP=MAPS[0],mapId=-1;
const TS=32,MW=MAP[0].length,MH=MAP.length,WW=MW*TS,WH=MH*TS,R=12,MAXV=200,ROUND=60,SOLIDT='#TBW';
const COLS=['#fff4e2','#a9d4ff','#ffb3c4','#b8f0a6','#fff1cc','#efe3ff'];
const SPAWN=[[3,1],[36,24],[36,1],[3,24],[20,12],[20,24]].map(([x,y])=>[x*TS+TS/2,y*TS+TS/2]);
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').slice(0,12);
let cv,cx,VWt=0,VHt=0,dpr=1,running=false,raf=0,last=0,S=null,mapCv=null;
const MPT={on:false,host:false,room:null,hostPeer:'',me:'',peers:new Map(),unsub:null,sendT:0};
const solidAt=(x,y)=>{const tx=Math.floor(x/TS),ty=Math.floor(y/TS);if(tx<0||ty<0||tx>=MW||ty>=MH)return true;return SOLIDT.includes(MAP[ty][tx])};
const blockedAt=(x,y)=>solidAt(x-R,y-R)||solidAt(x+R,y-R)||solidAt(x-R,y+R)||solidAt(x+R,y+R)||solidAt(x,y-R)||solidAt(x,y+R)||solidAt(x-R,y)||solidAt(x+R,y);

// ---------------- 맵 그림 (픽셀) ----------------
function buildMap(){mapCv=document.createElement('canvas');mapCv.width=WW;mapCv.height=WH;const g=mapCv.getContext('2d');
 const p=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};const hs=(x,y,i)=>((x*73856093^y*19349663^i*83492791)>>>0)%1000/1000;
 const grass=(X,Y,tx,ty)=>{p('#6fbf4a',X,Y,TS,TS);for(let i=0;i<5;i++){const a=hs(tx,ty,i),b=hs(tx,ty,i+9);p(i%2?'#5aa83a':'#84d05c',X+Math.floor(a*14)*2,Y+Math.floor(b*14)*2,2,i%2?4:2)}};
 for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const c=MAP[ty][tx],X=tx*TS,Y=ty*TS;
  if(c===','){p('#d9b77a',X,Y,TS,TS);for(let i=0;i<3;i++)p('#c29e62',X+Math.floor(hs(tx,ty,i)*14)*2,Y+Math.floor(hs(tx,ty,i+5)*14)*2,4,2)}
  else if(c==='#'){p('#7d8494',X,Y,TS,TS);p('#9aa0ad',X+2,Y+2,TS-4,TS-8);for(const [a,b,w] of [[2,2,13],[17,2,13],[2,13,8],[12,13,18],[2,22,13],[17,22,13]])p('#b4b9c4',X+a,Y+b,w,2);p('#5e6474',X,Y+TS-6,TS,6)}
  else if(c==='I'){p('#cfeaff',X,Y,TS,TS);p('#e6f6ff',X+2,Y+2,TS-4,TS-4);for(let i=0;i<3;i++){const a=hs(tx,ty,i+40),b=hs(tx,ty,i+50);p('#ffffff',X+4+Math.floor(a*10)*2,Y+4+Math.floor(b*10)*2,6,2)}p('#a9d4f0',X,Y+TS-2,TS,2)}
  else if(c==='W'){p('#3f8fd6',X,Y,TS,TS);for(let i=0;i<2;i++)p('#7cc0f2',X+4+Math.floor(hs(tx,ty,i)*10)*2,Y+6+i*12,8,2);const e=(dx,dy)=>MAP[ty+dy]&&MAP[ty+dy][tx+dx]!=='W';if(e(0,-1))p('#c7ecff',X,Y,TS,3);if(e(-1,0))p('#2c6fae',X,Y,3,TS);if(e(1,0))p('#2c6fae',X+TS-3,Y,3,TS);if(e(0,1))p('#2c6fae',X,Y+TS-3,TS,3)}
  else{grass(X,Y,tx,ty);if(c==='F')for(let i=0;i<4;i++){const fx=X+4+Math.floor(hs(tx,ty,i+20)*11)*2,fy=Y+4+Math.floor(hs(tx,ty,i+30)*11)*2;p(['#ff8ab0','#fff36b','#ffffff','#c69cff'][i],fx,fy,4,4);p('#ffe08a',fx+1,fy+1,2,2)}}}
 for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const c=MAP[ty][tx],X=tx*TS,Y=ty*TS;
  if(c==='B'){p('rgba(0,0,0,.2)',X+2,Y+TS-6,TS-4,6);p('#2f7d32',X+2,Y+6,TS-4,TS-10);p('#2f7d32',X+6,Y+2,TS-12,TS-4);p('#43a047',X+6,Y+6,TS-14,TS-16);p('#66bb6a',X+8,Y+6,8,4);p('#e53935',X+20,Y+12,4,4);p('#e53935',X+10,Y+20,4,4)}
  if(c==='T'){const L=MAP[ty][tx-1]==='T',U=MAP[ty-1]&&MAP[ty-1][tx]==='T';if(L||U)continue;const cxT=X+TS,cyT=Y+TS;
   p('rgba(0,0,0,.22)',cxT-26,cyT+14,52,12);p('#6d4c41',cxT-6,cyT,12,24);p('#4e342e',cxT-6,cyT+18,12,6);
   for(const [a,b,w,h,col] of [[-28,-26,56,40,'#2e7d32'],[-22,-32,44,52,'#2e7d32'],[-22,-24,40,32,'#43a047'],[-14,-28,24,12,'#66bb6a'],[-18,-18,8,8,'#81c784']])p(col,cxT+a,cyT+b,w,h)}}}

// ---------------- 상태 ----------------
function mk(o){return{x:0,y:0,vx:0,vy:0,dx:0,dy:1,walk:false,dashT:0,dashCd:0,it:0,...o}}
function newState(list){return{list,it:null,imm:{},frz:{},traps:[],tid:0,sw:{},t:-3.5,st:0,res:false,banner:null,fx:[],me:list.find(q=>q.me)}}
const gt=()=>S.st?(Date.now()-S.st)/1000:S.t;
const isAuth=()=>!MPT.on||MPT.host;
function moveQ(q,ix,iy,dt,t){q.dashT=Math.max(0,q.dashT-dt);q.dashCd=Math.max(0,q.dashCd-dt);q.swCd=Math.max(0,(q.swCd||0)-dt);q.trCd=Math.max(0,(q.trCd||0)-dt);q.shCd=Math.max(0,(q.shCd||0)-dt);const ty0=Math.floor(q.y/TS),tx0=Math.floor(q.x/TS),ice=MAP[ty0]&&MAP[ty0][tx0]==='I';
 let l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l;l=1}if((S.frz[q.id]||0)>t){ix=iy=0}
 const mul=(q.skill||1)*(S.it===q.id?1.08*1.1:1)*(q.dashT>0?1.7:1),k=Math.min(1,dt*(S.it===q.id?3.5:12)*(ice?.22:1));q.vx+=(ix*MAXV*mul-q.vx)*k;q.vy+=(iy*MAXV*mul-q.vy)*k;
 if(l>.15){q.dx=ix;q.dy=iy}q.walk=Math.hypot(q.vx,q.vy)>25;
 const nx=q.x+q.vx*dt;if(!blockedAt(nx,q.y))q.x=nx;else q.vx=0;const ny=q.y+q.vy*dt;if(!blockedAt(q.x,ny))q.y=ny;else q.vy=0;
 q.x=clamp(q.x,R,WW-R);q.y=clamp(q.y,R,WH-R)}
// 술래 판정 (혼자 하기 · 방장만)
const SWING_R=42,SWING_A=.95,TRAP_MAX=3,TRAP_STUN=3;
function tagTo(it,q,t){S.imm[it.id]=t+2.5;S.frz[q.id]=t+1.3;S.it=q.id;announce()}
function swingHit(it,ang,t){if(!it||it.id!==S.it||(S.frz[it.id]||0)>t)return false;let best=null,bd=1e9;
 for(const q of S.list){if(q===it||(S.imm[q.id]||0)>t)continue;const dx=q.x-it.x,dy=q.y-it.y,d=Math.hypot(dx,dy);if(d>SWING_R+R)continue;
  let da=Math.abs(Math.atan2(dy,dx)-ang);if(da>Math.PI)da=Math.PI*2-da;if(d>R*2+6&&da>SWING_A)continue;if(d<bd){bd=d;best=q}}
 if(best){S.fx.push({k:'bonk',x:best.x,y:best.y-30,t:0});tagTo(it,best,t);return true}return false}
function addTrap(q,x,y,t){if(q.id!==S.it)return;S.traps.push({id:++S.tid,x,y,by:q.id});while(S.traps.length>TRAP_MAX)S.traps.shift()}
function authStep(dt,t){if(t<0||t>=ROUND)return;const L=S.list;if(!S.it||!L.find(q=>q.id===S.it)){S.it=L[Math.floor(Math.random()*L.length)].id;announce()}
 const it=L.find(q=>q.id===S.it);it.tt=(it.tt||0)+dt;
 // 덫: 술래가 아닌 모찌가 밟으면 3초 멈춤
 for(const q of L){if(q===it)continue;const k=S.traps.findIndex(tr=>Math.hypot(tr.x-q.x,tr.y-q.y)<20);if(k>=0){S.traps.splice(k,1);S.frz[q.id]=t+TRAP_STUN;S.fx.push({k:'txt',x:q.x,y:q.y-50,s:'덫에 걸렸어요!',t:0})}}
 if((S.frz[it.id]||0)>t)return;
 for(const q of L){if(q===it||(S.imm[q.id]||0)>t)continue;if(Math.hypot(q.x-it.x,q.y-it.y)<R*2+6){tagTo(it,q,t);break}}}
function announce(){const q=S.list.find(o=>o.id===S.it);if(!q)return;S.fx.push({k:'ring',x:q.x,y:q.y,t:0});if(q.me)S.banner={a:'내가 술래!',b:'몽둥이를 휘두르거나 덫을 놓아요',t:2};else S.banner={a:`${q.name} 술래!`,b:S.me.id===S.it?'':'도망쳐요!',t:1.6}}
// 컴퓨터 모찌
function botInput(q,t,dt){q.think=(q.think||0)-dt;if(q.think>0)return q.dir||[0,0];q.think=.18+Math.random()*.12;
 const it=S.list.find(o=>o.id===S.it);let best=null,bs=-1e9;const amIt=it===q;
 let tgt=null;if(amIt){let bd=1e9;for(const o of S.list){if(o===q||(S.imm[o.id]||0)>t)continue;const d=Math.hypot(o.x-q.x,o.y-q.y);if(d<bd){bd=d;tgt=o}}}
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2,ux=Math.cos(a),uy=Math.sin(a);let ok=1,px=q.x,py=q.y;for(let s=1;s<=4;s++){const nx=q.x+ux*s*22,ny=q.y+uy*s*22;if(blockedAt(nx,ny)){ok=s-1;break}px=nx;py=ny}
  let sc=ok*4+Math.random()*6+(q.dir?(ux*q.dir[0]+uy*q.dir[1])*10:0);
  if(amIt&&tgt)sc-=Math.hypot(tgt.x-px,tgt.y-py)*.6;if(!amIt)for(const tr of S.traps)if(Math.hypot(tr.x-px,tr.y-py)<30&&Math.random()<.75)sc-=150;else if(it&&!amIt){const d=Math.hypot(it.x-px,it.y-py);sc+=Math.min(d,420)*.5;if(d<90)sc+=d}
  if(ok===0)sc-=200;if(sc>bs){bs=sc;best=[ux,uy]}}
 q.dir=best;if(amIt&&tgt){const d=Math.hypot(tgt.x-q.x,tgt.y-q.y);if(d<SWING_R+R-4){q.dx=(tgt.x-q.x)/d;q.dy=(tgt.y-q.y)/d;if(Math.random()<.6)doSwing(q)}if(d>160&&Math.random()<.25)doTrap(q)}
 if(amIt&&tgt&&Math.hypot(tgt.x-q.x,tgt.y-q.y)<120&&q.dashCd<=0&&Math.random()<.5){q.dashT=.3;q.dashCd=3.5}
 if(!amIt&&it&&Math.hypot(it.x-q.x,it.y-q.y)<90&&q.dashCd<=0&&Math.random()<.4){q.dashT=.3;q.dashCd=3.5}
 if(!amIt&&it&&Math.hypot(it.x-q.x,it.y-q.y)<70&&(q.shCd||0)<=0&&Math.random()<.3)doShield(q);return best}
function myInput(){return[(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y]}
function dashMe(){const q=S&&S.me;if(!q||S.spec||q.dashCd>0||gt()<0||(S.frz[q.id]||0)>gt())return;q.dashT=.3;q.dashCd=2.6}
function doSwing(q){const t=gt();if(!q||t<0||t>=ROUND||q.id!==S.it||(q.swCd||0)>0||(S.frz[q.id]||0)>t)return;q.swCd=.75;const ang=Math.atan2(q.dy,q.dx);
 S.sw[q.id]={t0:t,ang};if(isAuth())swingHit(q,ang,t);else if(q.me){MPT.swSeq=(MPT.swSeq||0)+1;MPT.sw=[MPT.swSeq,Math.round(ang*100)]}}
const SH_T=1.6,SH_CD=8;
function doShield(q){const t=gt();if(!q||t<0||t>=ROUND||q.id===S.it||(q.shCd||0)>0||(S.frz[q.id]||0)>t)return;q.shCd=SH_CD;S.imm[q.id]=t+SH_T;if(!isAuth()&&q.me){MPT.shSeq=(MPT.shSeq||0)+1;MPT.sh=[MPT.shSeq]}S.fx.push({k:'txt',x:q.x,y:q.y-50,s:'방패!',t:0})}
function doTrap(q){if(q&&S&&q.id!==S.it){doShield(q);return}const t=gt();if(!q||t<0||t>=ROUND||q.id!==S.it||(q.trCd||0)>0||(S.frz[q.id]||0)>t)return;q.trCd=6;
 if(isAuth())addTrap(q,q.x,q.y,t);else if(q.me){MPT.trSeq=(MPT.trSeq||0)+1;MPT.tr=[MPT.trSeq,Math.round(q.x),Math.round(q.y)];S.traps.push({id:-MPT.trSeq,x:q.x,y:q.y,by:q.id,local:1})}
 if(q.me)S.fx.push({k:'txt',x:q.x,y:q.y-50,s:'덫 설치!',t:0})}
function useMain(){const q=S&&S.me;if(!q||S.spec)return;if(q.id===S.it)doSwing(q);else dashMe()}

// ---------------- 그리기 ----------------
function resize(){VWt=G.rot?innerHeight:innerWidth;VHt=G.rot?innerWidth:innerHeight;dpr=G.dpr(2);cv.width=Math.round(VWt*dpr);cv.height=Math.round(VHt*dpr);cv.style.width=VWt+'px';cv.style.height=VHt+'px'}
function px(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function fmt(t){t=Math.max(0,t);return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`}
function draw(){const t=gt(),me=S.me,sc=Math.min(2,VWt/480,VHt/440),vw=VWt/sc,vh=VHt/sc;
 const camX=vw>=WW?WW/2:clamp(me.x,vw/2,WW-vw/2),camY=vh>=WH?WH/2:clamp(me.y,vh/2,WH-vh/2);
 cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#3c6e2a';cx.fillRect(0,0,cv.width,cv.height);
 cx.setTransform(dpr*sc,0,0,dpr*sc,dpr*(VWt/2-camX*sc),dpr*(VHt/2-camY*sc));cx.imageSmoothingEnabled=false;cx.drawImage(mapCv,0,0);
 const amIt=me.id===S.it;for(const tr of S.traps)drawTrap(tr,amIt||tr.by===me.id?1:.32,t);
 const keep=ctx;ctx=cx;try{for(const q of [...S.list].sort((a,b)=>a.y-b.y)){const it=q.id===S.it,frz=(S.frz[q.id]||0)>t,imm=(S.imm[q.id]||0)>t;
   if(it){px('rgba(255,60,80,.35)',q.x-18,q.y-4,36,8)}
   if(q.dashT>0)for(let i=1;i<4;i++)px(hexA(q.body,.3),q.x-q.dx*i*10-8,q.y-q.dy*i*10-14,16,12);
   const back=it&&q.dy<-.4;if(it&&back)drawClub(q,t);
   if(!(imm&&Math.floor(t*10)%2))drawMochi(q.x,q.y,{ev:q.me?P.ev|0:G.plEv(q.id),skin:q.me?P.skin:(q.sk||G.plSk(q.id)),ph:q.me?(P.look&&P.look.ph):G.plPh(q.id),acc:q.me?P.acc:null,body:q.body,look:it?{hat:'bandana',c1:'#e53950',c2:'#e53950'}:{hat:'sprout'},dx:q.dx,dy:q.dy,t:t,walk:q.walk&&!frz,scale:1.15});
   if(it&&!back)drawClub(q,t);
   if(frz)for(let i=0;i<3;i++){const a=t*6+i*2.1;px('#fff36b',q.x+Math.cos(a)*14-2,q.y-44+Math.sin(a)*4,4,4)}
   cx.font='700 11px Galmuri11,system-ui,sans-serif';cx.textAlign='center';const nm=(it?'술래 · ':'')+q.name,w=cx.measureText(nm).width+8;
   px(it?'rgba(229,57,80,.92)':q.me?'rgba(255,210,63,.9)':'rgba(20,22,44,.7)',q.x-w/2,q.y-62,w,15);cx.fillStyle=it||!q.me?'#fff':'#2a1c04';cx.fillText(nm,q.x,q.y-51)}}finally{ctx=keep}
 for(const f of S.fx){if(f.k==='ring'){cx.strokeStyle=`rgba(255,80,100,${1-f.t})`;cx.lineWidth=3;cx.strokeRect(f.x-10-f.t*40,f.y-20-f.t*40,20+f.t*80,20+f.t*80)}
  else{cx.textAlign='center';cx.font='700 15px Galmuri11,system-ui,sans-serif';cx.lineWidth=4;cx.strokeStyle=`rgba(20,22,44,${1-f.t})`;const s=f.k==='bonk'?'딱!':f.s;cx.strokeText(s,f.x,f.y-f.t*30);cx.fillStyle=f.k==='bonk'?`rgba(255,230,90,${1-f.t})`:`rgba(255,255,255,${1-f.t})`;cx.fillText(s,f.x,f.y-f.t*30)}}
 cx.setTransform(dpr,0,0,dpr,0,0);hud(t,camX,camY,sc)}
function drawTrap(tr,a,t){cx.globalAlpha=a;const x=Math.round(tr.x),y=Math.round(tr.y);px('rgba(0,0,0,.25)',x-14,y-2,28,8);px('#5d6470',x-13,y-6,26,10);px('#8a929e',x-11,y-5,22,3);
 for(let i=-10;i<=8;i+=6){px('#c9ced6',x+i,y-11,3,6);px('#c9ced6',x+i,y+3,3,6)}px('#d6a03a',x-3,y-3,6,5);cx.globalAlpha=1}
function drawClub(q,t){const sw=S.sw[q.id];let a=Math.atan2(q.dy,q.dx)-.9,p=-1;if(sw){p=(t-sw.t0)/.25;if(p>=0&&p<=1)a=sw.ang-1.4+p*2.8;else p=-1}
 cx.save();cx.translate(q.x+q.dx*8,q.y-18);cx.rotate(a);px('#6e4520',4,-3,16,6);px('#8a5a2b',18,-6,20,12);px('#a8733d',18,-6,20,4);px('#5a3618',24,0,3,3);px('#5a3618',32,-3,3,3);cx.restore();
 if(p>=0){cx.strokeStyle=`rgba(255,255,255,${.6*(1-p)})`;cx.lineWidth=4;cx.beginPath();cx.arc(q.x,q.y-18,SWING_R-10,sw.ang-SWING_A,sw.ang+SWING_A);cx.stroke()}}
function hud(t,camX,camY,sc){const W=VWt,H=VHt,me=S.me,st=(window.__sat||0);cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#14162c';
 const left=t<0?ROUND:Math.max(0,ROUND-t);cx.font='700 22px Galmuri11,system-ui,sans-serif';cx.strokeText(fmt(left),W/2,34+st);cx.fillStyle=left<15?'#ff8a8a':'#fff';cx.fillText(fmt(left),W/2,34+st);
 const itq=S.list.find(q=>q.id===S.it);cx.font='700 13px Galmuri11,system-ui,sans-serif';const s2=itq?(itq.me?'지금 내가 술래예요!':`술래: ${itq.name}`):'술래를 정하는 중…';cx.strokeText(s2,W/2,54+st);cx.fillStyle=itq&&itq.me?'#ff8a8a':'#ffe08a';cx.fillText(s2,W/2,54+st);
 cx.textAlign='left';cx.font='700 12px Galmuri11,system-ui,sans-serif';const mt=`내 술래 시간 ${Math.floor(me.tt||0)}초`;cx.strokeText(mt,12,H-(touch?190:16));cx.fillStyle='#fff';cx.fillText(mt,12,H-(touch?190:16));
 // 미니맵
 const mw=Math.min(150,W*.32),mh=mw*WH/WW,mx=12,my=12+st;px('rgba(20,22,44,.7)',mx-3,my-3,mw+6,mh+6);cx.globalAlpha=.85;cx.drawImage(mapCv,mx,my,mw,mh);cx.globalAlpha=1;
 for(const q of S.list){const x=mx+q.x/WW*mw,y=my+q.y/WH*mh;px(q.id===S.it?'#ff3b55':q.me?'#ffd23f':'#ffffff',x-3,y-3,6,6)}
 // 화살표: 술래(또는 내가 술래면 가장 가까운 모찌) 방향
 if(t>=0&&itq){let tg=null;if(itq.me){let bd=1e9;for(const q of S.list)if(!q.me){const d=Math.hypot(q.x-me.x,q.y-me.y);if(d<bd){bd=d;tg=q}}}else tg=itq;
  if(tg){const sx=(tg.x-camX)*sc+W/2,sy=(tg.y-camY)*sc+H/2;if(sx<0||sy<0||sx>W||sy>H){const a=Math.atan2(sy-H/2,sx-W/2),r=Math.min(W,H)/2-40,ax=W/2+Math.cos(a)*r,ay=H/2+Math.sin(a)*r;
   cx.save();cx.translate(ax,ay);cx.rotate(a);cx.fillStyle=itq.me?'#ffd23f':'#ff3b55';cx.beginPath();cx.moveTo(16,0);cx.lineTo(-8,-11);cx.lineTo(-8,11);cx.fill();cx.restore()}}}
 if(t<0){cx.textAlign='center';cx.font='700 64px Galmuri11,system-ui,sans-serif';cx.lineWidth=8;const n=Math.ceil(-t);G.VS.tick(S,-t,n,S.list);const s=n>3?'준비':String(n);cx.strokeText(s,W/2,H*.44);cx.fillStyle='#ffe08a';cx.fillText(s,W/2,H*.44)}
 if(S.banner){cx.textAlign='center';cx.font='700 34px Galmuri11,system-ui,sans-serif';cx.lineWidth=7;cx.strokeText(S.banner.a,W/2,H*.36);cx.fillStyle=S.banner.a.startsWith('내가')?'#ff8a8a':'#ffe08a';cx.fillText(S.banner.a,W/2,H*.36);
  if(S.banner.b){cx.font='700 15px Galmuri11,system-ui,sans-serif';cx.lineWidth=4;cx.strokeText(S.banner.b,W/2,H*.36+26);cx.fillStyle='#fff';cx.fillText(S.banner.b,W/2,H*.36+26)}}
 const amIt=me.id===S.it,d=$('tgDash'),tb=$('tgTrap');
 if(d){const cd=amIt?(me.swCd||0):me.dashCd;d.classList.toggle('cool',cd>0);d.classList.toggle('club',amIt);d.querySelector('span').textContent=cd>0?cd.toFixed(1):amIt?'휘두르기':'대시'}
 if(tb){tb.style.display=!S.spec&&t>=0&&t<ROUND?'flex':'none';tb.classList.toggle('sh',!amIt);const cdv=amIt?(me.trCd||0):(me.shCd||0);tb.classList.toggle('cool',cdv>0);tb.querySelector('span').textContent=cdv>0?Math.ceil(cdv)+'초':amIt?'덫':'방패'}}

// ---------------- 진행 ----------------
function step(dt){const t=gt();if(!S.st)S.t+=dt;if(S.banner){S.banner.t-=dt;if(S.banner.t<=0)S.banner=null}for(const f of S.fx)f.t+=dt;S.fx=S.fx.filter(f=>f.t<1);for(const k in S.sw)if(gt()-S.sw[k].t0>.4)delete S.sw[k];
 if(t<0)return;
 for(const q of S.list){if(q.remote){if(q.tx!=null){const k=Math.min(1,dt*10);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k}continue}
  if(t>=ROUND){q.vx=q.vy=0;q.walk=false;continue}const [ix,iy]=q.me?myInput():botInput(q,t,dt);moveQ(q,ix,iy,dt,t)}
 if(isAuth())authStep(dt,t);
 if(t>=ROUND&&!S.res){S.res=true;setTimeout(results,900)}}
function results(){if(!running)return;const list=[...S.list].sort((a,b)=>(a.tt||0)-(b.tt||0));if(S.spec){openPanel('tgres','술래잡기 결과 (관전)',`<div class="rcres">${list.map((q,i)=>`<div class="q"><b>${i+1}등</b> · ${esc(q.name)} <span style="float:right">술래 ${Math.round(q.tt||0)}초</span></div>`).join('')}</div><div class="btns"><button class="pb main" id="tgBack">광장으로</button></div>`,p=>{p.querySelector('#tgBack').onclick=()=>{closePanel();stop()}});return}if((G.comp&&G.comp.is('tag'))&&S.me){if(G.rec)G.rec('tag',Math.round(S.me.tt||0));G.comp.report('tag',{place:list.indexOf(S.me)+1,n:list.length,v:Math.round(S.me.tt||0)});return}if(S.me&&G.rec)G.rec('tag',Math.round(S.me.tt||0));if(S.me&&G.earn)G.earn('tag',list.indexOf(S.me)+1,list.length);
 const rows=list.map((q,i)=>`<div class="q"><b>${i+1}등</b> · ${esc(q.name)}${q.me?' (나)':''} <span style="float:right">술래 ${Math.round(q.tt||0)}초</span></div>`).join('');
 openPanel('tgres','술래잡기 결과',`<p class="txt">술래였던 시간이 짧을수록 높은 등수예요.</p><div class="rcres">${rows}</div><div class="btns">${MPT.on?'':'<button class="pb main" id="tgAgain">한 판 더</button>'}<button class="pb${MPT.on?' main':''}" id="tgBack">광장으로</button></div>`,
  p=>{const a=p.querySelector('#tgAgain');if(a)a.onclick=()=>{closePanel();stop(true);start(S.list.length,null,mapId)};p.querySelector('#tgBack').onclick=()=>{closePanel();stop()}})}
function loop(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{if(!G.paused||MPT.on)step(dt);mpTick(dt);draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}

// ---------------- 온라인: 각자 위치, 방장이 술래·시간을 정해요 ----------------
function mpSetup(mp){Object.assign(MPT,{on:false,host:false,room:null,hostPeer:'',me:'',peers:new Map(),unsub:null,sendT:0});if(!mp)return;
 Object.assign(MPT,{on:true,host:mp.host,room:mp.room,hostPeer:mp.hostPeer,me:mp.me});
 MPT.unsub=MPT.room.onPeers(ch=>{G.peerLooks(ch);for(const p of ch.left){const q=MPT.peers.get(p.peer);if(q){MPT.peers.delete(p.peer);S.list=S.list.filter(r=>r!==q);if(S.spec&&S.me===q){S.me=null;G.specFollow(S,S.list);if(!S.me)S.me=q}}
   if(!MPT.host&&p.peer===MPT.hostPeer&&!S.res){S.res=true;showDialog('술래잡기가 끝났어요','방장이 나가서 이번 판이 끝났어요.',[{label:'광장으로 돌아가기',main:true,fn:()=>stop()}])}}
  for(const p of [...ch.joined,...ch.updated]){if(p.isMe&&p.sameTab||p.kind!=='viewer')continue;mpPeer(p)}},()=>{})}
function mpPeer(p){const s=p.presence||{},a=s.tg;if(!a)return;let q=MPT.peers.get(p.peer);
 if(!q){q=mk({id:p.peer,name:clean(s.n)||'모찌',body:COLS[(MPT.peers.size+1)%COLS.length],remote:true});MPT.peers.set(p.peer,q);S.list.push(q);if(S.spec)G.specFollow(S,S.list)}
 q.name=clean(s.n)||'모찌';const t0=gt();
 if(q.swSeq==null)q.swSeq=Array.isArray(a.sw)?a.sw[0]:0;if(q.trSeq==null)q.trSeq=Array.isArray(a.tr)?a.tr[0]:0;
 if(Array.isArray(a.sw)&&a.sw[0]!==q.swSeq){const first=false;q.swSeq=a.sw[0];if(!first){const ang=(+a.sw[1]||0)/100;S.sw[q.id]={t0,ang};if(MPT.host)swingHit(q,ang,t0)}}
 if(q.shSeq==null)q.shSeq=Array.isArray(a.sh)?a.sh[0]:0;if(Array.isArray(a.sh)&&a.sh[0]!==q.shSeq){q.shSeq=a.sh[0];if(MPT.host&&gt()>=0&&!S.res)S.imm[q.id]=gt()+SH_T}
 if(Array.isArray(a.tr)&&a.tr[0]!==q.trSeq){const first=false;q.trSeq=a.tr[0];if(!first&&MPT.host)addTrap(q,+a.tr[1]||0,+a.tr[2]||0,t0)}
 if(Array.isArray(a.p)){q.tx=a.p[0];q.ty=a.p[1];if(!q.x&&!q.y){q.x=q.tx;q.y=q.ty}q.dx=(a.p[2]||0)/10;q.dy=(a.p[3]||0)/10;q.walk=!!a.w;q.dashT=a.d?.2:0}
 if(!MPT.host&&p.peer===MPT.hostPeer&&a.H){const H=a.H;if(H.st&&!S.st)S.st=+H.st;const t=gt();
  if(H.it!==S.it){S.it=H.it;if(S.it)announce()}S.frz={};S.imm={};for(const [id,f,i] of H.f||[]){S.frz[id]=t+f;S.imm[id]=t+i}
  for(const [id,v] of H.tt||[]){const r=S.list.find(o=>o.id===id);if(r)r.tt=v}
  if(Array.isArray(H.tp)){const was=new Set(S.traps.filter(tr=>!tr.local).map(tr=>tr.id));S.traps=H.tp.map(([id,x,y,by])=>({id,x,y,by}));if(S.traps.length)for(const tr of S.traps)was.delete(tr.id)}}}
function mpTick(dt){if(!MPT.on||S.spec)return;MPT.sendT-=dt;if(MPT.sendT>0)return;MPT.sendT=.1;const q=S.me,t=gt();
 const a={p:[Math.round(q.x),Math.round(q.y),Math.round(q.dx*10),Math.round(q.dy*10)],w:q.walk?1:0,d:q.dashT>0?1:0};if(MPT.sw)a.sw=MPT.sw;if(MPT.tr)a.tr=MPT.tr;if(MPT.sh)a.sh=MPT.sh;
 const mysw=S.sw[q.id];if(MPT.host&&mysw){MPT.hs=(MPT.hs||0)+(MPT.hsT!==mysw.t0?1:0);MPT.hsT=mysw.t0}if(MPT.host&&MPT.hs)a.sw=[MPT.hs,Math.round((mysw?mysw.ang:0)*100)];
 if(MPT.host)a.H={st:S.st,it:S.it,tt:S.list.map(o=>[o.id,Math.round((o.tt||0)*10)/10]),f:S.list.filter(o=>(S.frz[o.id]||0)>t||(S.imm[o.id]||0)>t).map(o=>[o.id,Math.max(0,(S.frz[o.id]||0)-t).toFixed(1)*1,Math.max(0,(S.imm[o.id]||0)-t).toFixed(1)*1]),tp:S.traps.map(tr=>[tr.id,Math.round(tr.x),Math.round(tr.y),tr.by])};
 MPT.room.presence({n:G.settings.nick||'모찌',...G.myLook(),tg:a}).catch(()=>{})}

// ---------------- 입장 · 방 ----------------
const LB={mode:null,timer:0,code:''};let tagMap=-1;const MAPN=['초원 광장','얼음 연못'];
const lobbyOn=()=>!!(NET.room&&NET.on&&!G.guest&&typeof NET.room.join==='function'&&typeof NET.room.peers==='function');
const lobbyMe=()=>{const m=NET.room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:''};
const lobbyPeers=()=>NET.room.peers().filter(p=>p.kind==='viewer'&&!(p.isMe&&p.sameTab));
const lobbySet=v=>{if(NET.room)NET.room.presence({tq:v}).catch(()=>{})};
function lobbyStop(){clearInterval(LB.timer);LB.timer=0;if(LB.mode)lobbySet(null);LB.mode=null}
function openLobby(){lobbyStop();const on=lobbyOn();
 openPanel('tgparty','모찌 술래잡기',`<p class="txt">술래에게 닿거나 술래의 몽둥이에 맞으면 내가 술래가 돼요!<br>술래는 몽둥이를 휘두르고 덫을 놓을 수 있어요. 술래가 아닐 땐 방패(E)로 1.6초 동안 잡히지 않아요(8초마다). 얼음 연못은 바닥이 미끄러워요. 덫을 밟으면 3초 동안 못 움직여요.<br>1분 동안 술래였던 시간이 가장 짧은 모찌가 1등이에요.</p>
 <div class="sec">맵 고르기</div><div class="c3pp"><button class="pb" data-m="-1">무작위</button>${MAPN.map((n,i)=>`<button class="pb" data-m="${i}">${n}</button>`).join('')}</div>
 <div class="c3pp"><button class="pb main" data-n="1">혼자 (컴퓨터와)</button>${[2,3,4,5].map(n=>`<button class="pb" data-n="${n}" ${on?'':'disabled'}>${n}명 방</button>`).join('')}</div>
 ${on?'<div id="tgrooms"></div>':'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 온라인으로 접속했을 때만 돼요.</p>'}`,
 p=>{const sync=()=>p.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('main',+b.dataset.m===tagMap));sync();p.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{tagMap=+b.dataset.m;sync()});p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===1){closePanel();const mm=tagMap<0?Math.floor(Math.random()*MAPS.length):tagMap;setTimeout(()=>start(4,null,mm),50)}else hostWait(n)})});
 if(on){renderRooms();LB.timer=setInterval(()=>{if(panelKind!=='tgparty'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},500)}}
function renderRooms(){const el=$('tgrooms');if(!el)return;const ps=lobbyPeers(),rooms=ps.filter(p=>p.presence&&p.presence.tq&&p.presence.tq.h&&!p.presence.tq.go);
 const cnt=r=>1+ps.filter(q=>q.presence&&q.presence.tq&&q.presence.tq.j===r.peer).length;const sig=rooms.map(r=>r.peer+':'+cnt(r)).join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;
 el.innerHTML=rooms.length?'<p class="txt" style="margin-top:12px">기다리는 방</p>'+rooms.map(r=>`<div class="q"><b>${esc(clean(r.presence.n)||'모찌')}님의 방</b> · ${cnt(r)}/${+r.presence.tq.n||2}명<button class="pb main" data-j="${esc(r.peer)}">참가하기</button></div>`).join(''):'<p class="txt" style="opacity:.7;font-size:12px;margin-top:10px">지금 기다리는 방이 없어요.</p>';
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinWait(b.dataset.j))}
function waitPanel(title){openPanel('tgwait',title,'<p class="txt" id="tgwt"></p><div class="btns"><button class="pb" id="tgwc">취소</button></div>',p=>{p.querySelector('#tgwc').onclick=()=>{lobbyStop();closePanel()}})}
function hostWait(n){lobbyStop();LB.mode='host';LB.code=Math.random().toString(36).slice(2,8);LB.mid=tagMap<0?Math.floor(Math.random()*MAPS.length):tagMap;lobbySet({h:1,n,c:LB.code,mp:LB.mid});waitPanel(`${n}명 술래잡기 · 친구 기다리는 중`);
 LB.timer=setInterval(()=>{if(panelKind!=='tgwait'){lobbyStop();return}const me=lobbyMe(),js=lobbyPeers().filter(p=>p.presence&&p.presence.tq&&p.presence.tq.j===me).sort((a,b)=>(a.presence.tq.t||0)-(b.presence.tq.t||0));
  $('tgwt').textContent=`모인 사람 ${Math.min(1+js.length,n)} / ${n}명\n친구가 파란 포탈에서 입장 → 참가하기를 누르면 들어와요.\n${['나 (방장)',...js.map(p=>clean(p.presence.n)||'모찌')].slice(0,n).join(' · ')}`;
  if(1+js.length>=n){clearInterval(LB.timer);LB.timer=0;const m=js.slice(0,n-1).map(p=>p.peer),name='tag'+LB.mid+'-'+LB.code;lobbySet({h:1,n,c:LB.code,go:name,m,mp:LB.mid});LB.mode='going';$('tgwt').textContent='모두 모였어요! 시작해요…';
   NET.room.join(name).then(room=>{setTimeout(()=>lobbySet(null),8000);LB.mode=null;closePanel();start(n,{host:true,room,hostPeer:me,me,mem:[me,...m],name})}).catch(()=>{toast('방을 열지 못했어요');lobbyStop();closePanel()})}},400)}
function joinWait(hostPeer){lobbyStop();LB.mode='join';lobbySet({j:hostPeer,t:Date.now()});waitPanel('방장 기다리는 중');
 LB.timer=setInterval(()=>{if(panelKind!=='tgwait'){lobbyStop();return}const me=lobbyMe(),h=lobbyPeers().find(p=>p.peer===hostPeer),c=h&&h.presence&&h.presence.tq;
  if(!c||!c.h){$('tgwt').textContent='방이 없어졌어요.';lobbyStop();return}$('tgwt').textContent=`${clean(h.presence.n)||'모찌'}님의 방\n모두 모이면 자동으로 시작해요.`;
  if(c.go){clearInterval(LB.timer);LB.timer=0;if(!Array.isArray(c.m)||!c.m.includes(me)){$('tgwt').textContent='방이 가득 차서 들어가지 못했어요.';lobbyStop();return}
   LB.mode='going';NET.room.join(String(c.go)).then(room=>{lobbyStop();closePanel();start(+c.n||2,{host:false,room,hostPeer,me,mem:[hostPeer,...c.m],name:String(c.go)})}).catch(()=>{toast('방에 들어가지 못했어요');lobbyStop();closePanel()})}},400)}

// ---------------- 시작 · 끝 ----------------
function start(n,mp,mid0){cv=$('tgCv');cx=cv.getContext('2d');const mid=mp&&mp.name?Math.min(MAPS.length-1,+((/^tag(\d)-/.exec(String(mp.name))||[0,0])[1])):Math.min(MAPS.length-1,Math.max(0,mid0|0));if(!mapCv||mapId!==mid){MAP=MAPS[mid];mapId=mid;buildMap()}const nick=G.settings.nick||'모찌';
 const li=mp&&Array.isArray(mp.mem)?Math.max(0,mp.mem.indexOf(mp.me))%SPAWN.length:0;const [sx,sy]=SPAWN[li];
 const spec=!!(mp&&mp.spec),list=spec?[]:[mk({id:mp?mp.me:'me',name:nick,body:P.body||COLS[0],me:true,x:sx,y:sy})];
 if(!mp){const names=['찹쌀','인절미','꿀떡','송편','가래떡'];for(let i=1;i<n;i++){const [bx,by]=SPAWN[i];list.push(mk({id:'b'+i,name:names[i-1],body:COLS[i],bot:true,skill:(G.comp&&G.comp.is('tag'))?(.8+G.comp.T*.028+Math.random()*.06)*(G.comp.bf.spd||1):.86+Math.random()*.1,x:bx,y:by}))}}
 S=newState(list);S.spec=spec;if(spec)S.me=mk({id:'spec',name:'',body:COLS[0],x:WW/2,y:WH/2,spec:true,remote:true});G.playing=mp&&!spec&&mp.name?{g:'tag',r:String(mp.name).slice(0,40),m:mp.mem.slice(0,8),h:mp.hostPeer}:null;mpSetup(mp);if(mp&&mp.host)S.st=Date.now()+5000;if(mp&&!mp.host){S.t=-99}
 $('app').classList.add('intag');$('tag').style.display='block';resize();G.scene='tag';running=true;last=performance.now();raf=requestAnimationFrame(loop);
 if(!mp)setTimeout(()=>{if(running)toast('술래(빨간 머리띠)의 몽둥이와 덫을 조심하세요!')},200)}
function stop(restart){G.playing=null;if(S&&S.spec)G.specUI.off();if(MPT.on){try{MPT.unsub&&MPT.unsub()}catch(e){}MPT.room&&MPT.room.leave().catch(()=>{});MPT.on=false}running=false;cancelAnimationFrame(raf);if(restart)return;
 $('tag').style.display='none';$('app').classList.remove('intag');G.scene='plaza';const p=PLAZA.portals.find(q=>q.game==='tag')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
addEventListener('resize',()=>{if(running)setTimeout(resize,60)});
G.specStart=G.specStart||{};G.specStart.tag=(gp,room,me)=>{start(Math.max(2,gp.m.length),{spec:true,host:false,room,hostPeer:gp.h,me,mem:gp.m,name:gp.r});G.specUI.on({name:()=>S&&S.me&&!S.me.spec?S.me.name+(S.me.id===S.it?' (술래)':''):'',next:()=>G.specNext(S,S.list),out:()=>stop()})};
$('tgExit').onclick=()=>showDialog('술래잡기 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
$('tgDash').addEventListener('pointerdown',e=>{e.preventDefault();useMain()});
$('tgTrap').addEventListener('pointerdown',e=>{e.preventDefault();if(!S.spec)doTrap(S&&S.me)});
addEventListener('keydown',e=>{if(!running)return;const k=e.key.toLowerCase();if(k===' '||k==='j'){e.preventDefault();useMain()}else if(k==='shift')dashMe();else if((k==='e'||k==='k')&&!S.spec)doTrap(S&&S.me)});
return{start,stop,openLobby,doShield:()=>doShield(S&&S.me),moveQ:(q,ix,iy,dt)=>moveQ(q,ix,iy,dt,gt()),get map(){return mapId},get MAPS(){return MAPS},get state(){return S},get running(){return running},get MP(){return MPT},blockedAt,ROUND}})();
G.Tag=Tag;
G.on('enterGame',id=>{if(id==='tag')Tag.openLobby()});
