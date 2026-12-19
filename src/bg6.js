
// =====================================================================
//  bg6: 화면 표시 · 조작 · 소리 · 게임 진행 · 로비 · 결과
// =====================================================================
// ---------- 소리 (직접 만든 소리) ----------
let AC=null,NB=null,MG=null,loopN={};
function ac(){if(AC){if(AC.state==='suspended')AC.resume().catch(()=>{});return AC}try{AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=.5;MG.connect(AC.destination);const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;NB=b}catch(e){AC=null}return AC}
function nz(t,o){const a=AC,s=a.createBufferSource();s.buffer=NB;s.playbackRate.value=o.rate||1;const f=a.createBiquadFilter();f.type=o.type||'lowpass';f.frequency.value=o.f||2000;f.Q.value=o.q||.7;const g=a.createGain();g.gain.setValueAtTime(o.v,t);g.gain.exponentialRampToValueAtTime(.0008,t+o.d);s.connect(f);f.connect(g);g.connect(o.out||MG);s.start(t,Math.random()*1.5);s.stop(t+o.d+.05)}
function tn(t,f0,f1,d,v,type,out){const a=AC,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(out||MG);o.start(t);o.stop(t+d+.05)}
const SHOT={ar:{f:1700,d:.16,v:.9,th:110},smg:{f:2200,d:.11,v:.7,th:140},sg:{f:900,d:.32,v:1.2,th:70},sr:{f:2400,d:.45,v:1.3,th:60,echo:1},pt:{f:2000,d:.12,v:.7,th:150}};
function sfx(k,src){if(!S)return;const a=ac();if(!a||!NB)return;const t=a.currentTime+.003;let vol=1,far=0;
 if(src&&src!==S.me&&CAM){const p=src.x!=null?[src.x,src.y||0,src.z]:src;const d=Math.hypot(p[0]-CAM.eye[0],p[2]-CAM.eye[2]);if(d>320)return;vol=1/(1+d/22);far=clampN(d/160,0,1)}
 const out=a.createGain();out.gain.value=vol;if(far>0){const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=lerpN(9000,900,far);out.connect(lp);lp.connect(MG)}else out.connect(MG);
 if(k.startsWith('shot_')){const s=SHOT[k.slice(5)]||SHOT.ar;nz(t,{f:s.f,q:.8,v:s.v*.9,d:s.d,type:'bandpass',out});nz(t,{f:s.f*2.2,v:s.v*.35,d:s.d*.5,type:'highpass',out});tn(t,s.th*1.6,s.th*.6,s.d*.9,s.v*.6,'sine',out);if(s.echo||far>.3)nz(t+.12+far*.2,{f:600,v:s.v*.25,d:.5,out});return}
 const o={out};switch(k){
  case'reload':tn(t,900,700,.04,.2,'square',out);nz(t+.35,{f:3000,v:.25,d:.05,type:'bandpass',out});tn(t+.9,500,380,.05,.22,'square',out);nz(t+1.2,{f:2500,v:.3,d:.06,type:'bandpass',out});break;
  case'shell':nz(t,{f:2600,v:.3,d:.05,type:'bandpass',out});tn(t+.05,700,500,.04,.15,'square',out);break;
  case'dry':tn(t,1800,1700,.02,.2,'square',out);break;case'pick':tn(t,500,700,.05,.18,'triangle',out);nz(t,{f:3000,v:.12,d:.04,type:'bandpass',out});break;
  case'hit':tn(t,1500,1400,.04,.2,'square',out);break;case'hithead':tn(t,2400,2300,.06,.22,'square',out);tn(t+.03,3200,3100,.05,.12,'triangle',out);break;
  case'kill':tn(t,1200,1200,.06,.2,'square',out);tn(t+.08,1600,1600,.08,.2,'square',out);break;case'hurt':nz(t,{f:300,v:.6,d:.15,out});tn(t,140,80,.12,.3,'sine',out);break;
  case'heal':nz(t,{f:1500,v:.15,d:.6,type:'bandpass',rate:.6,out});break;case'healdone':tn(t,700,700,.08,.15,'triangle',out);tn(t+.08,1050,1050,.12,.15,'triangle',out);break;
  case'boom':nz(t,{f:400,v:1.6,d:1.6,rate:.5,out});tn(t,80,30,.9,.9,'sine',out);nz(t+.05,{f:2500,v:.4,d:.3,type:'highpass',out});break;
  case'throw':case'swing':nz(t,{f:1200,v:.25,d:.18,type:'bandpass',rate:1.5,out});break;case'pan':tn(t,420,410,.6,.35,'triangle',out);tn(t,1260,1240,.4,.15,'triangle',out);nz(t,{f:4000,v:.4,d:.05,type:'highpass',out});break;
  case'jump':nz(t,{f:800,v:.5,d:.6,rate:.6,out});break;case'chute':nz(t,{f:500,v:.7,d:.35,out});tn(t,180,90,.2,.3,'sine',out);break;case'land':nz(t,{f:350,v:.7,d:.2,out});break;
  case'zone':for(let i=0;i<3;i++)tn(t+i*.3,880,880,.2,.18,'square',out);break;case'win':[523,659,784,1046,1318].forEach((f,i)=>tn(t+i*.12,f,f,.35,.18,'triangle',out));break;
  case'step':nz(t,{f:600,v:.12,d:.07,rate:1.3,out});break}}
function loops(){if(!AC||!S)return;const want={plane:S.me.st==='plane'&&S.phase!=='end'?.35:0,wind:S.me.st==='fall'?.5:S.me.st==='chute'?.15:0};
 for(const k in want){let L=loopN[k];if(!L&&want[k]>0){const s=AC.createBufferSource();s.buffer=NB;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=k==='plane'?220:900;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(MG);s.start();L=loopN[k]={s,g}}
  if(L)L.g.gain.value+=(want[k]-L.g.gain.value)*.1}}
function stopLoops(){for(const k in loopN){try{loopN[k].s.stop()}catch(e){}}loopN={}}
// ---------- 조작 ----------
const IN={fire:false,look:null,fireLook:null,lockOn:false,heal:false};
const isTouch=matchMedia('(pointer:coarse)').matches;
function lookBy(dx,dy){if(!S)return;if(G.rot){const t=dx;dx=dy;dy=-t}const me=S.me,k=(G.sens?G.sens('bg'):1)*(me.ads&&curW(me)?1/Math.sqrt(WEAP[curW(me).k].zoom||1):1);
 if(me.st==='ground'&&me.alive){me.yaw-=dx*.0042*k;me.pitch=clampN(me.pitch-dy*.0038*k,-1.45,1.45)}else{S.camYaw-=dx*.005;S.camPitch=clampN(S.camPitch-dy*.004,-1.2,.6)}}
let wired=false;
function wire(){if(wired)return;wired=true;const $b=id=>$(id);
 cv.addEventListener('pointerdown',e=>{if(!S)return;if(!isTouch&&e.pointerType==='mouse'){if(!document.pointerLockElement){try{cv.requestPointerLock()}catch(_){}return}if(e.button===0)IN.fire=true;if(e.button===2)toggleAds(true);return}
  if(IN.look)return;IN.look={id:e.pointerId,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(IN.look&&e.pointerId===IN.look.id){lookBy(e.clientX-IN.look.x,e.clientY-IN.look.y);IN.look.x=e.clientX;IN.look.y=e.clientY}});
 const up=e=>{if(IN.look&&e.pointerId===IN.look.id)IN.look=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
 addEventListener('mousemove',e=>{if(document.pointerLockElement===cv&&S)lookBy(e.movementX*1.2,e.movementY*1.2)});
 addEventListener('mouseup',e=>{if(e.button===0)IN.fire=false;if(e.button===2&&S&&!isTouch)toggleAds(false)});
 // 발사 버튼: 누르고 있으면 계속 쏘고, 누른 채로 밀면 시점도 돌아가요
 const fb=$b('bgFire');fb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();IN.fire=true;IN.fireLook={id:e.pointerId,x:e.clientX,y:e.clientY};try{fb.setPointerCapture(e.pointerId)}catch(_){}});
 fb.addEventListener('pointermove',e=>{if(IN.fireLook&&e.pointerId===IN.fireLook.id){lookBy(e.clientX-IN.fireLook.x,e.clientY-IN.fireLook.y);IN.fireLook.x=e.clientX;IN.fireLook.y=e.clientY}});
 const fu=e=>{IN.fire=false;IN.fireLook=null};fb.addEventListener('pointerup',fu);fb.addEventListener('pointercancel',fu);
 const tap=(id,fn)=>$b(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(S)fn()});
 tap('bgAds',()=>toggleAds());tap('bgRel',()=>startReload(S.me));tap('bgJump',()=>{IN.jump=true});tap('bgCrouch',()=>{S.me.crouch=!S.me.crouch});tap('bgHeal',()=>{IN.heal=!IN.heal;renderHealC()});
 tap('bgNade',()=>selSlot('g'));tap('bgDrop',()=>{const me=S.me;if(me.st==='plane')jumpOut(me);else if(me.st==='fall'){me.st='chute';sfx('chute')}});
 $b('bgSlots').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-sl]');if(!b||!S)return;e.preventDefault();e.stopPropagation();selSlot(b.dataset.sl)});
 $b('bgPick').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-it]');if(!b||!S)return;e.preventDefault();e.stopPropagation();const it=S.items.find(i=>i.id===+b.dataset.it);if(it)pickup(S.me,it)});
 $b('bgHealC').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-h]');if(!b||!S)return;e.preventDefault();e.stopPropagation();IN.heal=false;renderHealC();startHeal(S.me,b.dataset.h)});
 $b('bgExit').onclick=()=>showDialog(S&&S.practice?'연습장 나가기':'서바이벌 나가기',S&&S.practice?'광장으로 돌아갈까요?':S&&S.phase!=='end'?'지금 나가면 이번 판은 진 걸로 해요. 나갈까요?':'광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
 $b('bgMapB').onclick=()=>{S.bigMap=!S.bigMap};ov.addEventListener('pointerdown',()=>{});
 addEventListener('keydown',e=>{if(!running||G.paused||!S)return;const k=e.key.toLowerCase();const me=S.me;
  if(k===' '||k==='e'){if(me.st==='plane')jumpOut(me);else if(me.st==='fall'){me.st='chute';sfx('chute')}else IN.jump=true}
  if(k==='r')startReload(me);if(k==='c'||k==='control')me.crouch=!me.crouch;if(k==='f'){const n=nearItems(me)[0];if(n)pickup(me,n)}if(k==='m'||k==='tab'){e.preventDefault();S.bigMap=!S.bigMap}
  if(k==='1')selSlot('p1');if(k==='2')selSlot('p2');if(k==='3')selSlot('s');if(k==='4')selSlot('m');if(k==='5'||k==='g')selSlot('g');
  if(k==='h'){for(const h of ['med','kit','band','drink'])if(!canHeal(me,h)){startHeal(me,h);break}}
  if(k==='escape'){e.stopImmediatePropagation();if(document.pointerLockElement)document.exitPointerLock();else $b('bgExit').click()}},true);
 addEventListener('resize',()=>{if(running)resize()})}
function toggleAds(v){const me=S.me;if(!me.alive||me.st!=='ground')return;const w=curW(me);if(!w||!WEAP[w.k].zoom){me.ads=false;return}me.ads=v==null?!me.ads:v;if(me.ads){me.reloadT=me.reloadT>0&&!WEAP[w.k].shell?me.reloadT:0}}
function selSlot(sl){const me=S.me;if(sl==='g'){if(me.nades<=0){toast('수류탄이 없어요');return}}else if(!me.slots[sl]){toast('그 칸은 비어 있어요');return}if(me.cur!==sl){me.cur=sl;me.reloadT=0;me.ads=false;me.fireT=Math.max(me.fireT,.35);me.healT=0}}
function renderHealC(){const el=$('bgHealC');if(!IN.heal||!S){el.style.display='none';return}el.style.display='flex';el.innerHTML=Object.keys(HEAL).map(k=>`<button data-h="${k}" class="${S.me.heals[k]?'':'off'}"><b>${HEAL[k].n}</b><small>${S.me.heals[k]}개 · ${HEAL[k].t}초</small></button>`).join('')}
// ---------- 화면 크기 ----------
function resize(){const r=$('bgz').getBoundingClientRect();const w=Math.max(1,Math.round(G.rot?r.height:r.width)),h=Math.max(1,Math.round(G.rot?r.width:r.height));VW=w;VH=h;DPR=Math.min(devicePixelRatio||1,S&&S.gfx>1?1.6:S&&S.gfx>0?1.2:1);
 cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);cv.style.width=w+'px';cv.style.height=h+'px';ov.width=Math.round(w*DPR);ov.height=Math.round(h*DPR);ov.style.width=w+'px';ov.style.height=h+'px';$('bgz').classList.toggle('short',h<520)}
// ---------- 진행 ----------
function step(dt){const me=S.me;S.time+=dt;S.dtR=dt;if(S.phase!=='end'||true){S.plane.t+=dt}
 const pp=planePos(S.plane.t);if(me.st==='plane'&&!overMap(pp)&&S.plane.t>8){jumpOut(me);toast('비행기가 지도를 벗어나서 자동으로 뛰어내렸어요')}
 if(S.phase==='plane'&&me.st!=='plane'){S.phase='play'}
 // 내 조작
 if(me.alive){let mx=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,mz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
  const yaw=me.st==='ground'?me.yaw:S.camYaw,c=Math.cos(yaw),s=Math.sin(yaw);const wx=mx*c+mz*s,wz=-mx*s+mz*c;const run=keys['shift']||Math.hypot(joy.x,joy.y)>.93;
  if(me.st!=='plane'){moveEnt(me,dt,wx,wz,run,IN.jump);IN.jump=false}if(me.st==='fall'||me.st==='chute')me.yaw=S.camYaw;
  if(me.st==='ground'){reloadStep(me,dt);healStep(me,dt);me.fireT=Math.max(0,me.fireT-dt);me.swingT=Math.max(0,me.swingT-dt);me.recoil=Math.max(0,me.recoil-dt*5);
   if(IN.fire){const w=curW(me);if(w&&(me.healT>0)){me.healT=0;toast('회복을 멈췄어요')}if(w&&(WEAP[w.k].auto||!IN.fired)){if(fire(me))IN.fired=true}}else IN.fired=false;
   if(me.spd>2&&me.ground&&Math.floor(me.walk/2.2)!==Math.floor((me.walk-me.spd*dt*1.6)/2.2))sfx('step')}
  me.boostT=(me.boostT||0)+dt;if(me.boostT>=1.5){me.boostT=0;if(me.boost>0){me.boost=Math.max(0,me.boost-2.2);if(me.hp<100&&me.alive)me.hp=Math.min(100,me.hp+(me.boost>60?1.6:1))}}}
 else me.deathT+=dt;
 for(const b of S.ents){if(b.bot){if(MP.on&&!MP.host)continue;if(b.alive||b.st!=='ground')botStep(b,dt);else b.deathT+=dt;if(b.alive&&b.st==='ground'){b.bt=(b.bt||0)+dt;if(b.bt>=1.5){b.bt=0;if(b.boost>0){b.boost=Math.max(0,b.boost-2.2);b.hp=Math.min(100,b.hp+1)}}}}}
 if(S.practice)prStep(dt);nadeStep(dt);if(S.time>1)zoneStep(dt);mpLerp(dt);mpTick(dt);for(const d of S.dmgNums)d.t+=dt;S.dmgNums=S.dmgNums.filter(d=>d.t<1.1);
 S.adsK+=((me.ads?1:0)-S.adsK)*Math.min(1,dt*12);S.kick=Math.max(0,S.kick-dt*6);S.shake=Math.max(0,S.shake-dt*2);S.redT=Math.max(0,S.redT-dt);
 for(const a of [S.tracers,S.fx,S.flashes])for(let i=a.length-1;i>=0;i--){const f=a[i];f.t+=dt;if(f.v){f.p=V3.add(f.p,V3.mul(f.v,dt))}if(f.t>=(f.life||.06))a.splice(i,1)}
 if(S.hitMark){S.hitMark.t+=dt;if(S.hitMark.t>.3)S.hitMark=null}for(let i=S.dmgDir.length-1;i>=0;i--){S.dmgDir[i].t+=dt;if(S.dmgDir[i].t>1.2)S.dmgDir.splice(i,1)}for(const f of S.feed)f.t+=dt;
 if(S.phase==='end'){S.endT+=dt;if(S.endT>2.4&&!S.shown){S.shown=true;showResult()}}
 loops()}
// ---------- HUD ----------
function hud(){const x=ox,me=S.me,w=curW(me),D=DPR;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,VW,VH);const cx=VW/2,cy=VH/2;x.font='700 12px Galmuri11,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';
 const txt=(s,X,Y,c,f)=>{if(f)x.font=f;x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.65)';x.strokeText(s,X,Y);x.fillStyle=c||'#fff';x.fillText(s,X,Y)};
 // 자기장 밖이면 화면이 파랗게
 const z=S.zone;if(me.alive&&z&&Math.hypot(me.x-z.cx,me.z-z.cz)>z.r&&me.st==='ground'){x.fillStyle='rgba(40,90,255,.16)';x.fillRect(0,0,VW,VH);txt('자기장 밖이에요! 하얀 원 안으로 가요',cx,VH*.28,'#bcd4ff','700 15px Galmuri11,system-ui')}
 if(S.redT>0){const g=x.createRadialGradient(cx,cy,Math.min(VW,VH)*.3,cx,cy,Math.max(VW,VH)*.7);g.addColorStop(0,'rgba(200,0,0,0)');g.addColorStop(1,`rgba(200,0,0,${S.redT*.9})`);x.fillStyle=g;x.fillRect(0,0,VW,VH)}
 // 조준
 if(me.alive&&me.st==='ground'){const ads=S.adsK>.8&&w;if(w&&w.k==='sr'&&S.adsK>.85){// 저격 조준경
   const R=Math.min(VW,VH)*.46;x.fillStyle='#000';x.beginPath();x.rect(0,0,VW,VH);x.arc(cx,cy,R,0,Math.PI*2);x.fill('evenodd');x.strokeStyle='rgba(0,0,0,.9)';x.lineWidth=1.2;x.beginPath();x.moveTo(cx-R,cy);x.lineTo(cx+R,cy);x.moveTo(cx,cy-R);x.lineTo(cx,cy+R);x.stroke();
   x.lineWidth=3;x.beginPath();x.moveTo(cx-R,cy);x.lineTo(cx-R*.12,cy);x.moveTo(cx+R*.12,cy);x.lineTo(cx+R,cy);x.moveTo(cx,cy+R*.12);x.lineTo(cx,cy+R);x.stroke();for(let i=1;i<5;i++){x.fillStyle='#000';x.fillRect(cx-4,cy+i*R*.06,8,1.5)}
   const g=x.createRadialGradient(cx,cy,R*.8,cx,cy,R);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.7)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,6.283);x.fill()}
  else if(ads&&WEAP[w.k].sight==='dot'){x.fillStyle='rgba(255,40,40,.95)';x.beginPath();x.arc(cx,cy,2.2,0,6.283);x.fill()}
  else if(!ads&&w&&!WEAP[w.k].melee&&w.k!=='nade'){const sp=curSpread(me,WEAP[w.k]),g=4+sp*VH/(2*Math.tan(fovCur/2))*Math.PI/180;x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.beginPath();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){x.moveTo(cx+a*g,cy+b*g);x.lineTo(cx+a*(g+8),cy+b*(g+8))}x.stroke();x.fillStyle='#fff';x.fillRect(cx-1,cy-1,2,2)}
  else{x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(cx,cy,2,0,6.283);x.fill()}
  if(S.hitMark){const k=S.hitMark;x.strokeStyle=k.kill?'#ff4040':k.head?'#ffd23f':'#fff';x.lineWidth=2.4;x.beginPath();for(const [a,b] of [[1,1],[-1,1],[1,-1],[-1,-1]]){x.moveTo(cx+a*7,cy+b*7);x.lineTo(cx+a*14,cy+b*14)}x.stroke()}}
 // 맞힌 데미지 숫자 (머리 위로 떠올라요)
 for(const d of S.dmgNums){const p=[d.p[0],d.p[1]+d.t*.9,d.p[2]],q=M4.tp(VP,p),w=VP[3]*p[0]+VP[7]*p[1]+VP[11]*p[2]+VP[15];if(w<=.1)continue;const sx=(q[0]/w*.5+.5)*VW,sy=(1-(q[1]/w*.5+.5))*VH,al=Math.min(1,(1.1-d.t)*3);
  x.globalAlpha=al;x.textAlign='center';txt(String(d.v),sx,sy,d.head?'#ffd23f':'#ffffff',`800 ${d.head?20:17}px system-ui`);x.globalAlpha=1}
 // 맞은 방향
 for(const d of S.dmgDir){const a=d.a-(-me.yaw)-Math.PI;const ang=-(me.yaw)+Math.PI-d.a;x.strokeStyle=`rgba(255,40,30,${(1-d.t/1.2)*.85})`;x.lineWidth=6;x.beginPath();const R=Math.min(VW,VH)*.22,mid=-Math.PI/2-(d.a-Math.PI-(-me.yaw)+Math.PI);const m2=-Math.PI/2+(Math.atan2(Math.sin(d.a+me.yaw),Math.cos(d.a+me.yaw)))+Math.PI;x.arc(cx,cy,R,m2-.32,m2+.32);x.stroke()}
 // 나침반
 {const W2=Math.min(360,VW*.46),y=20+(G.rot?0:0),hd=((-me.yaw*180/Math.PI)%360+360)%360,yaw=me.st==='ground'?hd:((-S.camYaw*180/Math.PI)%360+360)%360;x.fillStyle='rgba(0,0,0,.28)';x.fillRect(cx-W2/2,y-12,W2,24);
  x.save();x.beginPath();x.rect(cx-W2/2,y-12,W2,24);x.clip();for(let a=0;a<360;a+=15){let d=((a-yaw+540)%360)-180;const px=cx+d*W2/120;if(Math.abs(d)>62)continue;const L={0:'북',90:'동',180:'남',270:'서'}[a];
   if(L)txt(L,px,y,a===0?'#ffd23f':'#fff','700 13px Galmuri11,system-ui');else{x.fillStyle='rgba(255,255,255,.75)';x.fillRect(px-.5,y-(a%45?3:6),1,a%45?6:12);if(a%45===0)txt(a+'',px,y+1,'rgba(255,255,255,.8)','600 9px system-ui')}}x.restore();
  x.fillStyle='#ffd23f';x.beginPath();x.moveTo(cx,y+13);x.lineTo(cx-4,y+18);x.lineTo(cx+4,y+18);x.fill()}
 // 미니맵 · 생존자
 const ms=Math.min(132,VW*.3,VH*.24),mx0=VW-ms-12,my0=52;miniMap(x,mx0,my0,ms,S.bigMap);
 if(S.practice)prHud(x,VW,my0+ms+14);else{const alive=S.ents.filter(e=>e.alive).length;x.textAlign='right';txt(`생존 ${alive}  ·  킬 ${me.kills}`,VW-12,my0+ms+13,'#fff','700 13px Galmuri11,system-ui')}
 if(z&&z.st!=='done'&&!S.practice){const s=Math.max(0,Math.ceil(z.t)),t=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;txt(z.st==='wait'?`자기장 ${z.i+1}단계까지 ${t}`:`자기장 줄어드는 중 ${t}`,VW-12,my0+ms+30,z.st==='wait'?'#dfe8ff':'#8fb3ff','600 12px Galmuri11,system-ui')}
 // 킬 로그
 x.textAlign='left';S.feed.forEach((f,i)=>{if(f.t>7)return;const s=f.a?`${f.a}  ▸ ${f.w} ▸  ${f.v}`:`${f.v}  (${f.w})`;txt(s,12,64+i*18,f.me?'#ffd23f':'#fff','600 12px Galmuri11,system-ui')});
 // 체력 · 부스트 · 방어구
 if(me.alive&&me.st==='ground'){const bw=Math.min(300,VW*.36),bx=cx-bw/2,by=VH-26;x.fillStyle='rgba(0,0,0,.45)';x.fillRect(bx-2,by-2,bw+4,14);const hp=me.hp/100;x.fillStyle=hp>.5?'#f2f2f2':hp>.25?'#ffb340':'#ff4a3a';x.fillRect(bx,by,bw*hp,10);x.textAlign='right';txt(`체력 ${Math.ceil(me.hp)}`,bx-8,by+5,hp>.25?'#fff':'#ff8a7a','800 13px system-ui');
  if(me.boost>0){x.fillStyle='#ffd23f';x.fillRect(bx,by-7,bw*me.boost/100,4)}x.textAlign='left';let ax=bx;for(const [a,n] of [[me.helm,'헬멧'],[me.vest,'조끼']]){if(!a)continue;txt(`${n}${a.k.slice(-1)} ${Math.round(a.d/ARMOR[a.k].dur*100)}%`,ax,by-18,'#cfe0ff','600 11px Galmuri11,system-ui');ax+=78}
  // 탄약
  if(w&&WEAP[w.k]&&WEAP[w.k].ammo){x.textAlign='center';txt(`${w.mag}`,cx+bw/2+34,by+2,w.mag<=Math.ceil(WEAP[w.k].mag*.2)?'#ff7a6a':'#fff','800 22px system-ui');txt(`/ ${me.ammo[WEAP[w.k].ammo]}`,cx+bw/2+76,by+5,'#cfd6e4','700 13px system-ui')}
  else if(w&&w.k==='nade'){x.textAlign='center';txt(`수류탄 ${me.nades}`,cx+bw/2+50,by+3,'#fff','700 14px Galmuri11,system-ui')}
  // 진행 원 (장전 · 회복)
  const prog=me.healT>0?[1-me.healT/me.healMax,HEAL[me.healK].n+' 사용 중']:me.reloadT>0&&w&&WEAP[w.k]?[1-me.reloadT/WEAP[w.k].rl,'장전 중']:null;
  if(prog){x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=5;x.beginPath();x.arc(cx,cy+60,18,0,6.283);x.stroke();x.strokeStyle='#fff';x.beginPath();x.arc(cx,cy+60,18,-Math.PI/2,-Math.PI/2+prog[0]*6.283);x.stroke();x.textAlign='center';txt(prog[1],cx,cy+92,'#fff','700 12px Galmuri11,system-ui')}}
 // 단계 안내
 x.textAlign='center';if(me.st==='plane')txt(overMap(planePos(S.plane.t))?'뛰어내리기 버튼(PC: Space)으로 내려가요':'비행기가 지도 위로 가는 중…',cx,VH*.72,'#fff','700 15px Galmuri11,system-ui');
 if(me.st==='fall'||me.st==='chute'){const g=Math.round(me.y-groundAt(me.x,me.z,me.y));txt(`높이 ${g}m`,cx,VH*.72,'#fff','800 18px system-ui');if(me.st==='fall')txt('낮아지면 낙하산이 저절로 펴져요',cx,VH*.72+22,'#dde','600 12px Galmuri11,system-ui')}
 if(!me.alive&&S.phase==='end')txt(`${S.result.place}등 · ${S.result.by?S.result.by+'에게 당했어요':''}`,cx,VH*.3,'#ffb0a0','800 20px Galmuri11,system-ui');
 if(S.result&&S.result.win)txt('1등! 마지막까지 살아남았어요!',cx,VH*.3,'#ffd23f','800 24px Galmuri11,system-ui');
 // 버튼 상태
 const st=me.st;$('bgz').dataset.st=me.alive?st:'dead';const sl=$('bgSlots');const key=['p1','p2','s','m'].map(s=>me.slots[s]?me.slots[s].k+me.slots[s].mag:'-').join()+me.cur+me.nades+JSON.stringify(me.ammo);if(sl.dataset.k!==key){sl.dataset.k=key;
  sl.innerHTML=['p1','p2','s','m','g'].map(s=>{const it=s==='g'?(me.nades?{k:'nade'}:null):me.slots[s];const nm=it?WEAP[it.k].n:['주무기 1','주무기 2','권총','근접','수류탄'][['p1','p2','s','m','g'].indexOf(s)];const am=it&&WEAP[it.k].ammo?`${it.mag}/${me.ammo[WEAP[it.k].ammo]}`:s==='g'&&it?`${me.nades}개`:'';return`<button data-sl="${s}" class="${me.cur===s?'on':''} ${it?'':'off'}"><b>${nm}</b><small>${am}</small></button>`}).join('')}
 const near=me.alive&&st==='ground'?nearItems(me).slice(0,4):[];const pk=near.map(i=>i.id+':'+i.n).join();const pe=$('bgPick');if(pe.dataset.k!==pk){pe.dataset.k=pk;pe.innerHTML=near.map(it=>`<button data-it="${it.id}">줍기 · ${itemName(it.k)}${it.n>1?' '+it.n:''}</button>`).join('')}
 $('bgAds').classList.toggle('on',!!me.ads);$('bgCrouch').classList.toggle('on',!!me.crouch);$('bgDrop').textContent=st==='plane'?'뛰어내리기':'낙하산 펴기'}
function miniMap(x,X,Y,s,big){if(!mapImg)return;const me=S.me,z=S.zone;let span=big?MAP:180,cxW=big?0:clampN(me.x,-HALF+span/2,HALF-span/2),czW=big?0:clampN(me.z,-HALF+span/2,HALF-span/2);
 if(big){s=Math.min(VW,VH)*.82;X=VW/2-s/2;Y=VH/2-s/2}const toS=(wx,wz)=>[X+(wx-(cxW-span/2))/span*s,Y+(wz-(czW-span/2))/span*s];
 x.save();x.fillStyle='rgba(0,0,0,.5)';x.fillRect(X-3,Y-3,s+6,s+6);x.beginPath();x.rect(X,Y,s,s);x.clip();const sx=(cxW-span/2+HALF)/MAP*256,sy=(czW-span/2+HALF)/MAP*256;x.drawImage(mapImg,sx,sy,span/MAP*256,span/MAP*256,X,Y,s,s);
 if(z){const [a,b]=toS(z.cx,z.cz);x.strokeStyle='rgba(60,120,255,.95)';x.lineWidth=2.5;x.beginPath();x.arc(a,b,z.r/span*s,0,6.283);x.stroke();if(z.st!=='done'){const [c,d]=toS(z.nx,z.nz);x.strokeStyle='#fff';x.lineWidth=1.6;x.beginPath();x.arc(c,d,z.nr/span*s,0,6.283);x.stroke()}}
 if(me.st==='plane'||big&&S.plane.t<30){const p0=toS(S.plane.x0,S.plane.z0),p1=toS(S.plane.x0+S.plane.dx*700,S.plane.z0+S.plane.dz*700);x.setLineDash([5,4]);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=1.5;x.beginPath();x.moveTo(...p0);x.lineTo(...p1);x.stroke();x.setLineDash([])}
 const p=me.st==='plane'?planePos(S.plane.t):[me.x,0,me.z],[a,b]=toS(p[0],p[2]),yaw=me.st==='ground'?me.yaw:S.camYaw;x.translate(a,b);x.rotate(-yaw);x.fillStyle='#ffd23f';x.strokeStyle='#000';x.lineWidth=1.2;x.beginPath();x.moveTo(0,-7);x.lineTo(5,5);x.lineTo(0,2);x.lineTo(-5,5);x.closePath();x.fill();x.stroke();x.restore();
 if(big){x.textAlign='center';x.fillStyle='#fff';x.font='700 13px Galmuri11,system-ui';x.fillText('지도 · 파란 원: 지금 자기장 · 하얀 원: 다음 안전 지역',VW/2,Y+s+16)}}
// ---------- 루프 ----------
function loop(now){if(!running)return;raf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);render();hud()}catch(e){console.error(e);S.err=String(e)}}
// ---------- 시작 · 끝 ----------
let built=null;
function start(opt){cv=$('bgGl');ov=$('bgOv');ox=ov.getContext('2d');if(!gl){gl=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'})||cv.getContext('experimental-webgl');if(!gl){toast('이 기기는 3D를 지원하지 않아요');return false}}
 if(!initGL()){toast('3D를 준비하지 못했어요');return false}if(!MDL.ar)buildModels();
 const seed=opt.seed||(Math.random()*1e9|0);if(built!==seed){buildWorld(seed);makeMapImg();built=seed}
 entId=1;itemId=1;GR=mkRng(seed*7+13);const nb=opt.practice?0:opt.bots==null?24:opt.bots;const nick=(G.settings&&G.settings.nick)||'모찌';
 S={phase:'plane',time:0,diff:opt.diff||'normal',gfx:opt.gfx==null?1:opt.gfx,ents:[],items:[],crates:[],nades:[],tracers:[],fx:[],flashes:[],feed:[],dmgDir:[],kick:0,shake:0,redT:0,adsK:0,camYaw:0,camPitch:-.25,dtR:.016,bigMap:false,shown:false,n:nb+1};
 planeInit();S.camYaw=Math.atan2(-S.plane.dx,-S.plane.dz);zoneInit();spawnLoot();S.lootReady=true;S.dmgNums=[];S.bots=[];
 const me=newEnt({name:nick,me:true});me.look.top=(()=>{const h=(P&&P.body)||'#fff4e2';return[parseInt(h.slice(1,3),16)/255*.55,parseInt(h.slice(3,5),16)/255*.55,parseInt(h.slice(5,7),16)/255*.55]})();S.me=me;S.ents.push(me);
 const names=[...BOT_NAMES],nr=mkRng(seed^0x5bd1);for(let i=names.length-1;i>0;i--){const j=Math.floor(nr()*(i+1));[names[i],names[j]]=[names[j],names[i]]}for(let i=0;i<nb;i++){const br=mkRng(seed+i*31);br();const b=newEnt({name:names[i%names.length]+(i>=names.length?i:''),bot:true,nid:'b'+i,look:newLook(br)});botInit(b);S.ents.push(b);S.bots.push(b)}
 if(opt.mp){S.ents.forEach(e=>{if(e.bot)e.name=BOT_NAMES[+e.nid.slice(1)%BOT_NAMES.length]+(+e.nid.slice(1)>=BOT_NAMES.length?e.nid.slice(1):'')});mpSetup(opt.mp);MP.mem=opt.mp.mem;S.n=S.ents.length}
 if(opt.practice)prSetup();$('bgz').classList.toggle('prac',!!opt.practice);
 $('bgz').style.display='block';$('app').classList.add('inbg');G.scene='bg';wire();resize();running=true;last=performance.now();raf=requestAnimationFrame(loop);IN.fire=false;IN.heal=false;renderHealC();ac();
 setTimeout(()=>{if(running)toast(S.practice?'연습장이에요! 위쪽 버튼으로 무기를 바꾸고 표적을 맞혀 봐요':isTouch?'오른쪽 화면을 밀어서 둘러보고, 뛰어내리기 버튼을 눌러요':'화면을 누르면 마우스로 둘러봐요 · Space 뛰어내리기')},300);return true}
function stop(){if(MP.on){try{MP.room&&MP.room.leave&&MP.room.leave().catch(()=>{})}catch(e){}}mpReset();running=false;cancelAnimationFrame(raf);stopLoops();try{if(document.pointerLockElement)document.exitPointerLock()}catch(e){}$('bgz').style.display='none';$('bgz').classList.remove('prac');$('app').classList.remove('inbg');G.scene='plaza';
 const p=PLAZA.portals.find(q=>q.game==='bg');if(p)G.placeAt(p);else{P.x=PLAZA.spawn.x;P.y=PLAZA.spawn.y}G.fade=1;S=null;toast('광장으로 돌아왔어요')}
function showResult(){const r=S.result,me=S.me,n=S.n;const t=Math.floor(S.time);G.earn&&G.earn('bg',r.place,n,me.kills);if(me.kills>0&&G.rec)G.rec('bg',me.kills);
 showDialog(r.win?'1등! 마지막까지 살아남았어요':`${r.place}등 / ${n}명`,`킬 ${me.kills}  ·  준 피해 ${Math.round(me.dmg)}  ·  버틴 시간 ${Math.floor(t/60)}분 ${t%60}초${r.by&&!r.win?`\n${r.by}에게 당했어요`:''}`,MP.on?[{label:'구경하기'},{label:'나가기',main:true,fn:()=>stop()}]:[{label:'나가기',fn:()=>stop()},{label:'한 판 더',main:true,fn:()=>{const o=S.opt;stop();setTimeout(()=>{start(o);S.opt=o},60)}}])}
// ---------- 로비 ----------
const BGSET={bots:24,diff:'normal',gfx:1};try{Object.assign(BGSET,JSON.parse(localStorage.getItem('mochi_bg_set')||'{}'))}catch(e){}
function openLobby(){lobbyStop();openPanel('bglobby','모찌 서바이벌','<div id="bglb"></div>',renderLobby)}
function renderLobby(){const el=$('bglb');if(!el)return;const opt=(k,v,l)=>`<button class="pb ${BGSET[k]===v?'main':''}" data-k="${k}" data-v="${v}">${l}</button>`;
 el.innerHTML=`<div class="info">비행기에서 뛰어내려 무기와 회복약을 줍고, 줄어드는 자기장 안에서 마지막까지 살아남으면 1등!</div>
 <button class="pb big" id="bgPrac">연습장 · 여러 무기로 표적 맞히기</button>
 <div class="sec">같이 하는 봇</div><div class="seg">${opt('bots',12,'12명')}${opt('bots',24,'24명')}${opt('bots',36,'36명')}</div>
 <div class="sec">봇 실력</div><div class="seg">${opt('diff','easy','쉬움')}${opt('diff','normal','보통')}${opt('diff','hard','어려움')}</div>
 <div class="sec">그래픽</div><div class="seg">${opt('gfx',0,'가볍게')}${opt('gfx',1,'보통')}${opt('gfx',2,'선명하게')}</div>
 <div class="sec">친구와 같이 하기 <small style="opacity:.75">(빈자리는 봇이 채워요)</small></div><div class="seg"><button class="pb ${fillBots?'main':''}" data-fill="1">봇 채우기</button><button class="pb ${fillBots?'':'main'}" data-fill="0">친구끼리만</button></div>
 ${lobbyOn()?`<div class="seg">${[2,3,4,6,8].map(n=>`<button class="pb" data-room="${n}">${n}명 방</button>`).join('')}</div><div id="bgrooms"></div>`:'<p class="txt" style="opacity:.75;font-size:12px">친구와 같이 하기는 로그인해서 온라인으로 접속했을 때만 돼요.</p>'}
 <div class="sec">조작</div><div class="info small">${isTouch?'왼쪽 조이스틱 이동(끝까지 밀면 달리기) · 오른쪽 화면 밀어서 둘러보기 · 발사 버튼을 누른 채로 밀면 쏘면서 조준':'WASD 이동 · Shift 달리기 · 마우스 둘러보기 · 왼쪽 클릭 발사 · 오른쪽 클릭 조준 · R 장전 · F 줍기 · C 앉기 · H 회복 · 1~5 무기 · M 지도'}</div>
 <button class="pb main big" id="bgGo">혼자 시작하기 (봇과)</button>`;
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=b.dataset.v;BGSET[k]=isNaN(+v)?v:+v;try{localStorage.setItem('mochi_bg_set',JSON.stringify(BGSET))}catch(e){}renderLobby()});
 el.querySelectorAll('[data-fill]').forEach(b=>b.onclick=()=>{fillBots=b.dataset.fill==='1';renderLobby()});el.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>hostWait(+b.dataset.room));
 if(lobbyOn()){renderRooms();clearInterval(LB.timer);LB.timer=setInterval(()=>{if(panelKind!=='bglobby'){clearInterval(LB.timer);LB.timer=0;return}renderRooms()},600)}
 $('bgPrac').onclick=()=>{closePanel();const o={practice:1,bots:0,seed:PR_SEED,diff:'normal',gfx:BGSET.gfx};toast('연습장을 만드는 중…');setTimeout(()=>{if(start(o))S.opt=o},50)};
 $('bgGo').onclick=()=>{closePanel();const o={bots:BGSET.bots,diff:BGSET.diff,gfx:BGSET.gfx};toast('섬을 만드는 중…');setTimeout(()=>{if(start(o))S.opt=o},50)}}
G.on('enterGame',id=>{if(id==='bg')openLobby()});
return{start,stop,openLobby,get state(){return S},get world(){return W},get running(){return running},get phase(){return S?(S.me.st==='plane'?'plane':S.phase==='end'?'end':S.me.st):null},
 dbg:{prGive,prLane,eyeY,get W(){return W},findCover,botSee,DIFF,MP,hAt,ray,fire,pickup,startHeal,jumpOut,curW,WEAP,HEAL,ARMOR,MDL,los,hurt,selSlot,toggleAds,nearItems,zoneNext,dropItem,camera:()=>CAM,get gl(){return gl},planePos,render,step}}})();
G.BG=BG;
