// =====================================================================
//  원블록 업데이트: 작은 섬 20개 + 10개 섬마다 중간 보스 (하늘 거인 · 공허 군주)
//  작은 섬 1~10: 상자에서 「구름 조각」 → 10개 모아 손에 들고 쓰면 하늘 거인
//  작은 섬 11~20: 상자에서 「공허 조각」 → 10개 모아 쓰면 공허 군주
// =====================================================================
IT('isl_a','구름 조각','#bfe8ff');IT('isl_b','공허 조각','#b070ff');
ITEM.titan_blade={n:'거인의 검',c:'#9fd8ff',kind:'sword',tier:4,dur:4500,dmg:15,mat:'sl'};
ITEM.void_blade={n:'공허의 검',c:'#b070ff',kind:'sword',tier:4,dur:5000,dmg:17,mat:'sl'};
{const fr=(x,c,a)=>{x.fillStyle=c;for(const q of a)x.fillRect(q[0],q[1],q[2],q[3])};
 const shard=(x,it,d)=>{fr(x,d,[[7,1,2,2],[6,3,4,4],[5,7,6,4],[6,11,4,3]]);fr(x,it.c,[[7,2,2,2],[7,4,2,5],[6,8,4,2]]);fr(x,'#ffffff',[[7,3,1,2]]);return true};
 ITEM.isl_a.spr=(x,it)=>shard(x,it,'#3a5a88');ITEM.isl_b.spr=(x,it)=>shard(x,it,'#3a1a60');
 for(const k of ['titan_blade','void_blade'])ITEM[k].spr=(x,it)=>{spr(x,SP.sword,Object.assign({},RAMP(it.c),{S:'#8a5a2b',T:'#5e3a1a',U:'#b07a45',G:shade(it.c,.55)}));return true}}
const I6N=20,I6THEMES=['grass','sand','snow','stone','hay','ruin','crystal','melon','obs','rainbow'];
const i6Load=d=>{const o=d&&typeof d==='object'?d:{};return{g:o.g|0,l:Array.isArray(o.l)?o.l.filter(q=>Array.isArray(q)&&q.length>=4).slice(0,I6N):[],got:Array.from({length:I6N},(_,i)=>(o.got&&o.got[i])|0),dn:[(o.dn&&o.dn[0])|0,(o.dn&&o.dn[1])|0]}};
function i6Place(sd){const rr=rng(sd^0x16c3),busy=[[CX,CZ,28],[ICX,ICZ,IR+10],[FCX,FCZ,FIR+10],[VX,VZ,VR+10],[ISL.sd.cx,ISL.sd.cz,ISL.sd.R+10],[ISL.st.cx,ISL.st.cz,ISL.st.R+10],[ISL3.jg.cx,ISL3.jg.cz,ISL3.jg.R+10],[ISL3.oc.cx,ISL3.oc.cz,ISL3.oc.R+10],[ISL3.dk.cx,ISL3.dk.cz,ISL3.dk.R+10]],L=[];
 for(let tr=0;tr<6000&&L.length<I6N;tr++){const r=15+Math.floor(rr()*8),x=Math.floor(r+8+rr()*(OWX-2*r-16)),z=Math.floor(r+8+rr()*(OWZ-2*r-16));if(busy.some(q=>Math.hypot(x-q[0],z-q[1])<q[2]+r))continue;if(L.some(q=>Math.hypot(x-q[0],z-q[1])<q[2]+r+9))continue;L.push([x,z,r,26+Math.floor(rr()*20)])}
 return L}
function genMini(w,i,q,sd){const{put}=mkPut(w),[cx,cz,R,T]=q,r=rng(sd^(i*7919+11)),th=I6THEMES[i%10],tb=i>=10;const ph=r()*6.28;
 const TOP={grass:B.GRASS,sand:B.SAND,snow:B.SNOW,stone:B.GRAVEL,hay:B.HAY,ruin:B.GRASS,crystal:B.GRASS,melon:B.GRASS,obs:B.OBSIDIAN,rainbow:B.GRASS}[th],UND=th==='sand'?B.SANDSTONE:tb?B.OBSIDIAN:B.DIRT;
 for(let dx=-R-2;dx<=R+2;dx++)for(let dz=-R-2;dz<=R+2;dz++){const d=Math.hypot(dx,dz),a=Math.atan2(dz,dx),lim=R*(1+.14*Math.sin(a*3+ph)+.08*Math.sin(a*5+ph*2));if(d>lim)continue;const dep=Math.floor((lim-d)*.55)+2;for(let k=0;k<dep;k++){const y=T-k;put(cx+dx,y,cz+dz,k===0?TOP:k<3?UND:B.STONE,true)}}
 const top=(x,z)=>T;const spots=[];for(let n=0;n<14;n++){const a=r()*6.28,d=4+r()*(R-7);spots.push([Math.floor(cx+Math.cos(a)*d),Math.floor(cz+Math.sin(a)*d)])}
 spots.forEach(([x,z],n)=>{const y=T+1;if(th==='grass'||th==='snow'||th==='ruin'||th==='melon'){if(n<5){const h=3+Math.floor(r()*2);for(let k=0;k<h;k++)put(x,y+k,z,B.LOG,true);for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)for(let dy=0;dy<2;dy++)if(Math.abs(dx)+Math.abs(dz)+dy<4)put(x+dx,y+h-1+dy,z+dz,B.LEAVES)}else if(th==='melon'&&n<10)put(x,y,z,n%2?B.MELON:B.PUMPKIN,true);else put(x,y,z,B.STONE,true)}
  else if(th==='crystal'){if(n<7){const h=2+Math.floor(r()*3);for(let k=0;k<h;k++)put(x,y+k,z,B.CRYSTAL,true)}}
  else if(th==='rainbow'){for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)put(x+dx,T,z+dz,B.RAINBOW,true)}
  else if(th==='obs'){for(let k=0;k<3;k++)put(x,y+k,z,B.OBSIDIAN,true);put(x,y+3,z,B.LAMP,true)}
  else if(th==='sand'||th==='stone'||th==='hay'){const h=1+Math.floor(r()*2);for(let k=0;k<h;k++)put(x,y+k,z,th==='sand'?B.SANDSTONE:B.STONE,true)}});
 if(th==='ruin')for(let k=0;k<4;k++){const a=k*1.57+.78;put(cx+Math.round(Math.cos(a)*5),T+1,cz+Math.round(Math.sin(a)*5),B.BRICK,true);put(cx+Math.round(Math.cos(a)*5),T+2,cz+Math.round(Math.sin(a)*5),B.BRICK,true)}
 if(tb)for(let k=1;k<=4;k++){put(cx-3,T+k,cz+3,B.STONE_BRICKS,true);put(cx+3,T+k,cz+3,B.STONE_BRICKS,true)}
 for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)put(cx+dx,T,cz+dz,B.STONE_BRICKS,true);
 put(cx,T+1,cz,B.STORE,true);put(cx+2,T+1,cz,B.GLOWSTONE,true);put(cx-2,T+1,cz,B.GLOWSTONE,true);return[cx,T+1,cz]}
function i6Loot(i,rr){const out=[{k:i<10?'isl_a':'isl_b',n:1}],P=[['gold',5],['emerald',4],['golden_apple',2],['xp_bottle',5],['crystal',3],['return_ticket',1],['ebook',1]],n=2+Math.floor(rr()*3);
 for(let t=0;t<n;t++){const[k,m]=P[Math.floor(rr()*P.length)];if(k==='ebook'){const E=['prot','sharp','eff','unb','fort','power'][Math.floor(rr()*6)];out.push({k:'ebook',n:1,e:{[E]:2+Math.floor(rr()*2)}});continue}if(ITEM[k])out.push({k,n:1+Math.floor(rr()*m)})}return out}
function ensureIsle6(){if(S.i6&&S.i6.g)return;const ow=S.worlds.o;if(!ow||ow.length!==OWX*OWY*OWZ)return;S.i6=S.i6||i6Load(null);const sd=seedOf((S.code||'w')+'isl6');
 if(!S.i6.l.length)S.i6.l=i6Place(sd);const rr=rng(sd^5);S.i6.l.forEach((q,i)=>{const c=genMini(ow,i,q,sd),k=c.join(',');if(!S.chests[k])S.chests[k]=i6Loot(i,rr)});
 S.i6.g=1;for(const c of chunks)c.dirty=true;LT.dirty=true}
function i6Chest(fk){if(!S||!S.i6||typeof fk!=='string')return;const i=S.i6.l.findIndex(q=>fk===q[0]+','+(q[3]+1)+','+q[1]);if(i>=0&&!S.i6.got[i]){S.i6.got[i]=1;const t=i<10?0:1,n=S.i6.got.slice(t*10,t*10+10).reduce((a,b)=>a+b,0);toast('☁ 작은 섬 '+(i+1)+' 상자! '+(t?'공허':'구름')+' 조각 '+n+'/10')}}
// ---------- 중간 보스 ----------
MOBT.push('sky_titan','void_lord');
MOB.sky_titan={n:'하늘 거인',hp:1500,sp:2.2,xp:900,i2:1,i3:1,stay:1,boss:1,sc:2.9,hr:1.4,hc:2.1};
MOB.void_lord={n:'공허 군주',hp:2400,sp:2.5,xp:1500,i2:1,i3:1,stay:1,boss:1,sc:2.7,hr:1.4,hc:2.0};
DEATH.sky_titan='하늘 거인의 빛에 당했어요';DEATH.void_lord='공허 군주의 어둠에 당했어요';
const tintC=(c,m)=>{if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return c;const r=c.slice(1,3),g=c.slice(3,5),b=c.slice(5,7);return'#'+(m?g+b+r:b+r+g)};
for(const[k,m]of[['sky_titan',0],['void_lord',1]])MESH[k]=v=>{const o=G.Vox.box;G.Vox.box=(vv,a,b,c,d,e,f,col)=>o(vv,a,b,c,d,e,f,tintC(col,m));try{MESH.prism_lord(v)}finally{G.Vox.box=o}};
const MID=[{t:'sky_titan',it:'isl_a',n:'하늘 거인',lv:1},{t:'void_lord',it:'isl_b',n:'공허 군주',lv:2}];
function useShard(tier){const M=MID[tier];if(S.dead||S.dim!=='o')return;if(MP.on&&!MP.host){toast('같이 하기에서는 방장이 써야 해요');return}if(!S.i6){toast('아직 작은 섬이 없어요');return}if(S.i6.dn[tier]){toast(M.n+'은(는) 이미 물리쳤어요');return}
 if(cnt(M.it)<10){toast((tier?'공허':'구름')+' 조각이 10개 필요해요 (작은 섬 '+(tier*10+1)+'~'+(tier*10+10)+'번 상자)');return}
 if(S.mobs.some(q=>q.t===M.t&&!q.gone)){toast('이미 '+M.n+'이(가) 있어요');return}if(!PL.ground){toast('땅 위에서 써 주세요');return}
 for(let tr=0;tr<30;tr++){const a=Math.random()*6.283,x=Math.floor(PL.x+Math.cos(a)*9),z=Math.floor(PL.z+Math.sin(a)*9);let y=Math.floor(PL.y)+4;while(y>PL.y-6&&!solidB(getB(x,y,z)))y--;if(!solidB(getB(x,y,z))||getB(x,y+1,z)||getB(x,y+2,z)||getB(x,y+3,z)||getB(x,y+4,z))continue;
  const m=newMob(M.t,x+.5,y+1,z+.5);m.keep=1;m.yaw=a+3.14;m.t0=0;m.lv=M.lv;m.mhp=m.hp;S.mobs.push(m);S.shake=.6;snd('boom',null,m.x,m.y,m.z);for(let i=0;i<30;i++)S.parts.push({x:m.x,y:m.y+1,z:m.z,vx:(Math.random()-.5)*6,vy:Math.random()*5,vz:(Math.random()-.5)*6,t:0,c:['#ff7a2a','#f0c040','#8fd8ff','#3fc060','#3fd8d0','#c898ff'][i%6]});
  banner(M.n,'작은 섬 열 개의 힘이에요! 빛깔마다 공격이 달라요');return}
 toast('주변이 너무 좁아요 · 넓은 땅에서 써 주세요')}
function midBoss(m){const tier=m.t==='void_lord'?1:0,M=MID[tier];S.i6=S.i6||i6Load(null);S.i6.dn[tier]=1;addXp(M.lv?1500:900);for(const q of S.mobs)if(q.boss2)q.gone=true;S.i2fx=[];if(!creative())for(let i=0;i<10;i++)takeInv(M.it,1);
 const dr=(k,n,vx,vz)=>{if(ITEM[k])spawnDrop(k,n,m.x,m.y+1.2,m.z,vx||0,4,vz||0)};dr(tier?'void_blade':'titan_blade',1,1,0);dr('emerald',tier?25:15,0,1);dr('golden_apple',tier?6:4,0,-1);dr('crystal',tier?16:10,1,1);dr('xp_bottle',tier?14:9,-1,-1);dr('return_ticket',1,-1,1);
 banner(M.n+'을(를) 물리쳤어요!',(tier?'공허의 검':'거인의 검')+' · 보석 보상!');S.shake=.8}
// 잃어버린 조각 돌려주기 (바닥에서 사라졌을 때)
function i6Tick(dt){if(!S||S.dim!=='o'||S.dead||!S.i6||(MP.on&&!MP.host))return;S.i6T=(S.i6T||0)-dt;if(S.i6T>0)return;S.i6T=3;
 for(let t=0;t<2;t++){if(S.i6.dn[t])continue;const k=MID[t].it,got=S.i6.got.slice(t*10,t*10+10).reduce((a,b)=>a+b,0);if(!got||creative())continue;if(S.mobs.some(q=>q.t===MID[t].t&&!q.gone))continue;
  let have=cnt(k)+S.drops.filter(d=>d.k===k).reduce((a,d)=>a+(d.n||1),0);const own=new Set(S.i6.l.map(q=>q[0]+','+(q[3]+1)+','+q[1]));for(const[ck,a]of Object.entries(S.chests||{}))if(!own.has(ck)&&Array.isArray(a))for(const s of a)if(s&&s.k===k)have+=s.n|0;
  if(have<got){S.i6.lost=(S.i6.lost||0)+1;if(S.i6.lost>=2){S.i6.lost=0;spawnDrop(k,got-have,PL.x,PL.y+1,PL.z,.6,4,.6);toast('잃어버린 '+(t?'공허':'구름')+' 조각을 돌려 드렸어요')}}else S.i6.lost=0}}
