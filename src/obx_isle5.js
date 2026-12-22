// =====================================================================
//  원블록 업데이트: 섬 탐험 도감 · 섬 이동 포탈 · 프리즘 군주 도전 모드
// =====================================================================
IT('prism_shard','프리즘 파편','#e8e4ff');IT('dex_medal','탐험가 훈장','#ffd54a');
R('star_core',1,['AA','AB'],{A:'prism_shard',B:'emerald'});
for(const r of RCP)if(!r.h)prepR(r);
{const fr=(x,c,a)=>{x.fillStyle=c;for(const q of a)x.fillRect(q[0],q[1],q[2],q[3])};
 ITEM.prism_shard.spr=x=>{fr(x,'#5a4a90',[[7,1,2,2],[6,3,4,4],[5,7,6,4],[6,11,4,3]]);fr(x,'#e8e4ff',[[7,2,2,2],[7,4,2,5],[6,8,4,2]]);fr(x,'#8fd8ff',[[6,5,1,3]]);fr(x,'#ff7a2a',[[9,5,1,3]]);fr(x,'#ffffff',[[7,3,1,2]]);return true};
 ITEM.dex_medal.spr=x=>{fr(x,'#c04040',[[5,1,2,6],[9,1,2,6]]);fr(x,'#8a6a10',[[4,6,8,8],[3,7,10,6]]);fr(x,'#ffd54a',[[5,7,6,6],[4,8,8,4]]);fr(x,'#fff2a0',[[6,8,2,2]]);return true}}
const DEXI=[{id:'ice',n:'아이스 섬',cx:()=>ICX,cz:()=>ICZ,R:()=>IR},{id:'fire',n:'파이어 섬',cx:()=>FCX,cz:()=>FCZ,R:()=>FIR},{id:'vil',n:'곡식 마을',cx:()=>VX,cz:()=>VZ,R:()=>VR},
 {id:'sd',n:'사막 섬',cx:()=>ISL.sd.cx,cz:()=>ISL.sd.cz,R:()=>ISL.sd.R},{id:'st',n:'번개 섬',cx:()=>ISL.st.cx,cz:()=>ISL.st.cz,R:()=>ISL.st.R},
 {id:'jg',n:'정글 섬',cx:()=>ISL3.jg.cx,cz:()=>ISL3.jg.cz,R:()=>ISL3.jg.R},{id:'oc',n:'산호 섬',cx:()=>ISL3.oc.cx,cz:()=>ISL3.oc.cz,R:()=>ISL3.oc.R},{id:'dk',n:'달빛 섬',cx:()=>ISL3.dk.cx,cz:()=>ISL3.dk.cz,R:()=>ISL3.dk.R}];
const DEX_BOSS={ice_king:'ice',fire_giant:'fire',plague_king:'vil',pharaoh:'sd',storm_lord:'st',treant:'jg',guardian:'oc',moon_queen:'dk'},DEX_CH=3;
const dexS=()=>{const d=S.dex||(S.dex={});d.v=d.v||{};d.b=d.b||{};d.c=d.c||{};d.r=d.r||{};return d};
const dexDone=(d,id)=>d.v[id]&&d.b[id]&&(d.c[id]||[]).length>=DEX_CH;
function dexReward(id,n){const d=dexS();if(d.r[id])return;d.r[id]=1;const x=PL.x,y=PL.y+1,z=PL.z;spawnDrop('emerald',4,x,y,z,.6,4,.6);spawnDrop('xp_bottle',3,x,y,z,-.6,4,.6);addXp(80);
 banner(n+' 도감 완성!','에메랄드 4개 · 경험치 병 3개를 받았어요');
 if(DEXI.every(q=>d.r[q.id])&&!d.r.all){d.r.all=1;spawnDrop('dex_medal',1,x,y,z,0,5,0);spawnDrop('golden_apple',5,x,y,z,.8,4,-.6);spawnDrop('xp_bottle',10,x,y,z,-.8,4,-.6);spawnDrop('emerald',20,x,y,z,0,4,.9);setTimeout(()=>{if(S)banner('탐험가 훈장!','모든 섬의 도감을 완성했어요 · 훈장 · 황금 사과 · 보상')},3200)}}
function dexCheck(){const d=dexS();for(const q of DEXI)if(!d.r[q.id]&&dexDone(d,q.id))dexReward(q.id,q.n)}
function dexBoss(t){if(!S)return;const id=DEX_BOSS[t];if(!id)return;const d=dexS();if(!d.b[id]){d.b[id]=1;toast('📖 도감에 도장을 찍었어요 · '+DEXI.find(q=>q.id===id).n+' 보스');dexCheck()}}
function dexChest(fk){if(!S||S.dim!=='o'||typeof fk!=='string')return;const [x,,z]=fk.split(',').map(Number);const q=DEXI.find(q=>Math.hypot(x-q.cx(),z-q.cz())<=q.R()+6);if(!q)return;const d=dexS(),a=d.c[q.id]||(d.c[q.id]=[]);if(a.length>=DEX_CH||a.includes(fk))return;a.push(fk);if(a.length===DEX_CH)toast('📖 도감: '+q.n+' 상자 '+DEX_CH+'개를 모두 열었어요');dexCheck()}
function dexSync(){const d=dexS();for(const k in FRAG_OK)if(FRAG_OK[k]()&&!d.b[k]){d.b[k]=1}if(S.dragonDead&&0)0}
function openDex(){if(!S)return;dexSync();const d=dexS();const mk=b=>b?'<b style="color:#3fc060">✔</b>':'<span style="opacity:.35">·</span>';let n=0;
 const rows=DEXI.map(q=>{const c=(d.c[q.id]||[]).length,ok=dexDone(d,q.id);if(ok)n++;return`<tr><td>${q.n}</td><td>${mk(d.v[q.id])}</td><td>${mk(d.b[q.id])}</td><td>${c>=DEX_CH?mk(1):c+'/'+DEX_CH}</td><td>${d.r[q.id]?'🎁':ok?'✨':''}</td></tr>`}).join('');
 openPanel('obdex','섬 탐험 도감',`<div style="font-size:13px;line-height:1.5"><table style="width:100%;text-align:center;border-collapse:collapse"><tr style="opacity:.7"><td style="text-align:left">섬</td><td>가 봤어요</td><td>보스</td><td>상자</td><td>보상</td></tr>${rows}</table><p>완성한 섬 <b>${n}/${DEXI.length}</b> · 섬마다 에메랄드와 경험치 병, 전부 모으면 <b>탐험가 훈장</b>!</p><p>프리즘 군주 도전 <b>${S.chal|0}</b>번 성공${(S.chal|0)>=1?' · 다음은 '+(Math.min(5,S.chal|0)+1)+'단계':''}</p><p style="opacity:.7">섬의 포탈(돌벽돌 바닥 가운데 다이아 블록)을 밟으면 가 본 섬으로 바로 갈 수 있어요.</p></div>`)}
// ---------- 섬 이동 포탈 ----------
const PTL_N={hub:'본섬'},ptlN=id=>PTL_N[id]||(DEXI.find(q=>q.id===id)||{}).n||id;
function topAt(x,z){for(let y=OWY-14;y>2;y--){const b=getB(x,y,z);if(b&&solidB(b))return b===B.LEAVES||b===B.LOG?-1:y}return -1}
function flatSpot(cx,cz,r0,r1){for(let r=r0;r<=r1;r+=2)for(let i=0;i<16;i++){const a=i/16*6.283+r*.37,x=Math.floor(cx+Math.cos(a)*r),z=Math.floor(cz+Math.sin(a)*r);const y=topAt(x,z);if(y<0)continue;let ok=true;
  for(let dx=-2;dx<=2&&ok;dx++)for(let dz=-2;dz<=2&&ok;dz++){if(topAt(x+dx,z+dz)!==y){ok=false;break}for(let h=1;h<=4;h++)if(getB(x+dx,y+h,z+dz)){ok=false;break}}
  if(ok)return[x,y,z]}return null}
function buildPortal(x,y,z){for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){const inner=Math.abs(dx)<=1&&Math.abs(dz)<=1;setB(x+dx,y,z+dz,!inner?B.STONE_BRICKS:(dx||dz)?B.GLOWSTONE:B.DIAB)}
 for(const[dx,dz]of[[-2,-2],[2,-2],[-2,2],[2,2]]){for(let h=1;h<=2;h++)setB(x+dx,y+h,z+dz,B.STONE_BRICKS);setB(x+dx,y+3,z+dz,B.GLOWSTONE)}}
function ensurePortal(id,cx,cz,r0,r1){S.ptl=S.ptl||{};if(S.ptl[id])return;const p=flatSpot(cx,cz,r0,r1);if(!p)return;S.ptl[id]=p;buildPortal(p[0],p[1],p[2]);for(const c of chunks)c.dirty=true;LT.dirty=true}
function ptlList(){const d=dexS(),a=[];if(S.ptl&&S.ptl.hub)a.push('hub');for(const q of DEXI)if(d.v[q.id]&&S.ptl&&S.ptl[q.id])a.push(q.id);return a}
function ptlGo(id){const p=S.ptl&&S.ptl[id];if(!p)return;closePanel();PL.x=p[0]+.5+1.6;PL.z=p[2]+.5;PL.y=p[1]+1.05;PL.vx=PL.vy=PL.vz=0;if(PL.vel)PL.vel=[0,0,0];S.ptlCd=3;S.shake=.3;snd('boom',null,PL.x,PL.y,PL.z);for(let i=0;i<24;i++)S.parts.push({x:PL.x,y:PL.y+1,z:PL.z,vx:(Math.random()-.5)*4,vy:Math.random()*4,vz:(Math.random()-.5)*4,t:0,c:['#8fd8ff','#c898ff','#ffd54a'][i%3]});toast('✨ '+ptlN(id)+'(으)로 왔어요')}
function openTravel(from){const L=ptlList().filter(id=>id!==from);openPanel('obtravel','섬 이동 포탈',`<div style="font-size:13px">${L.length?'어디로 갈까요?':'아직 갈 수 있는 곳이 없어요 · 섬에 가 보면 열려요'}</div><div class="btns" style="flex-wrap:wrap">${L.map(id=>`<button class="pb" data-g="${id}">${ptlN(id)}</button>`).join('')}</div>`,()=>{for(const b of panel.querySelectorAll('[data-g]'))b.onclick=()=>ptlGo(b.dataset.g)})}
function isle5Tick(dt){if(!S||S.dim!=='o'||S.dead)return;S.ptlCd=Math.max(0,(S.ptlCd||0)-dt);
 const host=!MP.on||MP.host;S.i5T=(S.i5T||0)-dt;
 if(S.i5T<=0){S.i5T=.5;const d=dexS();for(const q of DEXI)if(!d.v[q.id]&&Math.hypot(PL.x-q.cx(),PL.z-q.cz())<q.R()-4){d.v[q.id]=1;toast('📖 도감에 도장을 찍었어요 · '+q.n)}
  if(host){if(!(S.ptl&&S.ptl.hub)&&Object.keys(d.v).length){S.ptl=S.ptl||{};const p=[CX+3,CY,CZ];S.ptl.hub=p;buildPortal(p[0],p[1],p[2]);for(const c of chunks)c.dirty=true;LT.dirty=true}for(const q of DEXI)if(d.v[q.id]&&!(S.ptl&&S.ptl[q.id])&&Math.hypot(PL.x-q.cx(),PL.z-q.cz())<q.R())ensurePortal(q.id,q.cx(),q.cz(),9,q.R()-8)}
  dexSync();dexCheck()}
 if(S.ptl&&!S.ui&&S.ptlCd<=0&&PL.ground){for(const id in S.ptl){const p=S.ptl[id];if(Math.abs(PL.x-p[0]-.5)<.6&&Math.abs(PL.z-p[2]-.5)<.6&&Math.abs(PL.y-p[1]-1)<.6){if(!host){S.ptlCd=3;toast('같이 하기에서는 방장만 쓸 수 있어요');return}S.ptlCd=2;openTravel(id);return}}}}
