// =====================================================================
//  원블록 업데이트: 금 쓰는 곳 · 무지개 장비 · 아이스 섬 · 아이스 엘프 · 아이스 엘프들의 왕(보스) · 대시
// =====================================================================
// ---------- 새 블록 ----------
const tIce={glacier:tl((px,py,P)=>{const v=vhash(px>>1,py>>1,77);return v<.08?'#e8f8ff':v<.3?'#6fb8f0':v<.7?'#5aa4e6':'#4a92d8'}),
 primal:tl((px,py,P)=>{const v=fbm(px,py,91);return v>.82?'#f4fbff':palQ(v,['#b8d8f8','#c4e2fc','#d0e9ff','#a8cdf4'])}),
 primalLit:tl((px,py,P)=>{const d=Math.hypot(px-7.5,py-7.5);return d<3?'#ffffff':d<5?'#d8f4ff':palQ(fbm(px,py,92),['#b8d8f8','#c4e2fc','#d0e9ff'])}),
 slick:tl((px,py,P)=>{const v=(px+py)%7===0?'#ffffff':(px-py+16)%9===0?'#e0f6ff':'#9ee0ff';return v}),
 portal:tl((px,py,P)=>{const a=Math.atan2(py-7.5,px-7.5),r=Math.hypot(px-7.5,py-7.5),v=(Math.sin(a*3+r*.9)+1)/2;return v>.75?'#ffffff':v>.45?'#8fe4ff':v>.2?'#3fb0ff':'#1a6ad8'}),
 glucky:tl((px,py,P)=>{const e=px===0||py===0||px===15||py===15;if(e)return'#b8860b';const q=(px>=5&&px<=10&&(py===3||py===4))||(px>=9&&px<=10&&py>=4&&py<=7)||(px>=7&&px<=8&&py>=7&&py<=9)||(px>=7&&px<=8&&py>=11&&py<=12);return q?'#fff6c0':palQ(fbm(px,py,93),['#e8b020','#f8c81e','#ffd84a','#ffe27a'])}),
 crainbow:tl((px,py,P)=>{const C=['#ff4a5a','#ff9a3a','#ffe03a','#5fd36a','#3ab0ff','#7a5aff','#d45aff'];const e=px===0||py===0||px===15||py===15;if(e)return'#ffffff';return C[Math.floor(((px+py)*.5+fbm(px,py,94)*2))%7]})
};
defB('glacier','빙하',{all:tIce.glacier,h:18,tool:'pick',need:4,drop:'packed_ice',x:{minT:4}});
defB('primal_ice','태초의 얼음',{all:tIce.primal,h:999999,drop:null,x:{unb:1}});
defB('primal_ice_lit','빛나는 태초의 얼음',{all:tIce.primalLit,h:999999,drop:null,light:1,x:{unb:1}});
defB('slick_ice','미끄러운 얼음',{all:tIce.slick,h:999999,drop:null,x:{unb:1,slick:1}});
defB('ice_portal','얼음 포탈',{all:tIce.portal,h:999999,drop:null,light:1,pass:1,x:{unb:1}});
defB('gold_lucky','황금 럭키 블록',{all:tIce.glucky,h:.4,drop:'lucky',light:1});
defB('condensed_rainbow','응축된 무지개',{all:tIce.crainbow,h:2,tool:'pick',light:1});
LIGHT_LV.primal_ice_lit=15;LIGHT_LV.ice_portal=13;LIGHT_LV.condensed_rainbow=10;LIGHT_LV.gold_lucky=8;
for(const k of ['primal_ice','primal_ice_lit','slick_ice','ice_portal'])delete ITEM[k];
// ---------- 새 물건 ----------
IT('ice_shard','얼음 조각','#9ee0ff');IT('return_ticket','귀환권','#ffe08a',{ticket:1});
IT('ench_gapple','마법이 깃든 황금 사과','#ffe14a',{food:4,heal:20,glint:1});
ITEM.king_head={n:'아이스 엘프들의 왕의 머리',c:'#d8ecff',kind:'armor',part:0,def:4,dur:600,trophy:1};
ITEM.ice_bow={n:'아이스 애로우',c:'#8fd8ff',kind:'bow',icebow:1};
FX.fatigue=['공격 속도 저하','#6a5acd'];
// 무지개 · 얼음 장비
const RBC='#ff6ad5',ICC='#7fd4ff';
const gearSet=(mat,mn,col,tool,dmg,dur,def,dm,extra)=>{for(const [kind,nm,o] of [['pick','곡괭이',{tool}],['axe','도끼',{tool}],['shovel','삽',{tool}],['sword','칼',{dmg}]])ITEM[kind+'_'+mat]={n:mn+' '+nm,c:col,kind,tier:4,dur,mat,...o,...(extra||{})};
 ARM_P.forEach(([p,pn],i)=>{ITEM[p+'_'+mat]={n:mn+' '+pn,c:col,kind:'armor',part:i,def:def[i],dur:dm*[11,16,15,13][i],mat,...(extra||{})}})};
gearSet('rb','무지개',RBC,11,10,3000,[4,9,7,4],45,{rb:1});
gearSet('ic','얼음',ICC,9,8,2200,[3,8,6,3],38,{ice:1});
const MATKEY={rb:'condensed_rainbow',ic:'ice_shard'};
for(const mat of ['rb','ic']){const M=MATKEY[mat];
 R('pick_'+mat,1,['MMM','.S.','.S.'],{M,S:'stick'});R('axe_'+mat,1,['MM','MS','.S'],{M,S:'stick'});R('shovel_'+mat,1,['M','S','S'],{M,S:'stick'});R('sword_'+mat,1,['M','M','S'],{M,S:'stick'});
 if(mat==='ic'){R('helm_ic',1,['MMM','M.M'],{M});R('chest_ic',1,['M.M','MMM','MMM'],{M});R('legs_ic',1,['MMM','M.M','M.M'],{M});R('feet_ic',1,['M.M','M.M'],{M})}
 else{R('helm_rb',1,['MMM','M.M'],{M});R('chest_rb',1,['M.M','MMM','MMM'],{M});R('legs_rb',1,['MMM','M.M','M.M'],{M});R('feet_rb',1,['M.M','M.M'],{M})}}
R('condensed_rainbow',1,['RRR','RRR','RRR'],{R:'rainbow'});SL('rainbow',9,['condensed_rainbow']);
R('ice_bow',1,['.IS','I.S','.IS'],{I:'ice_shard',S:'string'});
for(const r of RCP)if(!r.h)prepR(r);
if(ITEM.gold_lucky)ITEM.gold_lucky.alias=1;ITEM.ench_gapple.alias=1;
// 아이콘
{const STK={S:'#8a5a2b',T:'#5e3a1a',U:'#b07a45'};
 const rbPaint=x=>{x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,0,16,16);['#ff4a5a','#ff9a3a','#ffe03a','#5fd36a','#3ab0ff','#9a5aff'].forEach((c,i,a)=>g.addColorStop(i/(a.length-1),c));x.globalAlpha=.55;x.fillStyle=g;x.fillRect(0,0,16,16);x.globalAlpha=1;x.globalCompositeOperation='source-over'};
 const toolSpr=(k,x,it)=>{const t=k.split('_')[0];if(!SP[t])return false;const col=it.c;spr(x,SP[t],Object.assign({},RAMP(col),STK,{G:shade(col,.55)}));if(it.rb)rbPaint(x);return true};
 for(const mat of ['rb','ic']){for(const t of ['pick','axe','shovel','sword'])ITEM[t+'_'+mat].spr=(x,it)=>toolSpr(t+'_'+mat,x,it);
  ARM_P.forEach(([p],i)=>{ITEM[p+'_'+mat].spr=(x,it)=>{spr(x,SP[['helm','chest','legs','feet'][i]],RAMP(it.c));if(it.rb)rbPaint(x);return true}})}
 ITEM.ice_shard.spr=x=>{spr(x,SP.shard,RAMP('#9ee0ff'));return true};
 ITEM.ice_bow.spr=x=>{x.fillStyle='#4a8ac8';for(let i=0;i<12;i++){const a=i/11*Math.PI;x.fillRect(Math.round(3+Math.sin(a)*6),Math.round(2+i),2,1)}x.fillStyle='#bff0ff';for(let i=0;i<12;i+=3){const a=i/11*Math.PI;x.fillRect(Math.round(3+Math.sin(a)*6),Math.round(2+i),1,1)}x.fillStyle='#e8fbff';x.fillRect(3,2,1,12);x.fillStyle='#8fe4ff';x.fillRect(8,7,6,1);x.fillRect(13,6,1,3);return true};
 ITEM.return_ticket.spr=x=>{x.fillStyle='#8a5a10';x.fillRect(1,4,14,9);x.fillStyle='#ffe08a';x.fillRect(2,5,12,7);x.fillStyle='#c89a10';x.fillRect(5,5,1,7);x.fillStyle='#5fb0ff';x.fillRect(9,6,3,3);x.fillRect(10,9,1,2);x.fillStyle='#ffffff';x.fillRect(10,7,1,1);return true};
 ITEM.ench_gapple.spr=x=>{spr(x,SP.apple,Object.assign({},RAMP('#ffe14a'),{g:'#4aa845',S:'#6b4423'}));rbPaint(x);return true};
 ITEM.king_head.spr=x=>{x.fillStyle='#d8ecff';x.fillRect(3,4,10,10);x.fillStyle='#ffd23f';for(const a of [3,6,9,12])x.fillRect(a,1,2,4);x.fillRect(3,4,10,1);x.fillStyle='#3a8ad8';x.fillRect(5,8,2,2);x.fillRect(9,8,2,2);x.fillStyle='#6a9ac8';x.fillRect(6,11,4,1);x.fillStyle='#ffffff';x.fillRect(1,6,2,3);x.fillRect(13,6,2,3);return true};
}
// 황금 럭키 블록에서 나오는 것 (두 가지씩!)
// 귀환권: 원블록(처음 자리)으로 돌아가요
function useTicket(){if(S.dead)return;if(!creative()&&!takeInv('return_ticket',1,S.sel))return;for(let i=0;i<30;i++)S.parts.push({x:PL.x,y:PL.y+.5+Math.random(),z:PL.z,vx:(Math.random()-.5)*3,vy:Math.random()*3,vz:(Math.random()-.5)*3,t:0,c:i%2?'#ffe08a':'#8fe4ff'});
 if(S.dim==='b')leaveBoss(true);respawnQuiet();snd('orb');banner('귀환권','원블록으로 돌아왔어요')}
function eatSpecial(k){if(k==='ench_gapple'){S.fx.regen={t:30,lv:2};S.fx.strength={t:120,lv:1};S.fx.fire_res={t:180,lv:1};S.fx.speed={t:60,lv:1};floatT(PL.x,PL.y+1.9,PL.z,'마법의 힘!','#ffe14a')}}
// 무지개 · 얼음 장비 효과
function gearSetCount(mat){let n=0;for(const a of S.armor||[])if(a&&ITEM[a.k]&&ITEM[a.k].mat===mat)n++;return n}

// ================= 아이스 섬 =================
const ICX=CX-120,ICZ=CZ-120,IR=70,ITOP=32,IDEP=30,IGEN=4;// 마을과 정반대 · 원블록에서 섬 끝까지 100칸
const inIsle=(x,z)=>Math.hypot(x-ICX,z-ICZ)<=IR;
function genIce(w,seed){const r=rng(seed^0x1ce),I=(x,y,z)=>(y*OWZ+z)*OWX+x,put=(x,y,z,b,force)=>{if(x<0||y<0||z<0||x>=OWX||y>=64||z>=OWZ)return;const i=I(x,y,z);if(force||!w[i])w[i]=b};
 const chests=[];
 // 반구 섬: 위는 평평한 눈밭, 아래는 둥글게
 for(let x=ICX-IR;x<=ICX+IR;x++)for(let z=ICZ-IR;z<=ICZ+IR;z++){const d=Math.hypot(x-ICX,z-ICZ);if(d>IR)continue;const dep=Math.max(1,Math.floor(IDEP*Math.sqrt(Math.max(0,1-(d/IR)**2))));
  for(let y=ITOP-dep;y<=ITOP;y++){const fromTop=ITOP-y,fromBot=y-(ITOP-dep);let b=fromTop===0?B.SNOW_BLOCK:fromTop<=3?B.DIRT:fromBot<=1?B.PACKED_ICE:B.STONE;put(x,y,z,b)}}
 // 광석 몇 덩어리 (덩어리째 넣어서 저장이 가벼워요)
 for(let k=0;k<26;k++){const a=r()*6.283,dd=r()*50,x=Math.round(ICX+Math.cos(a)*dd),z=Math.round(ICZ+Math.sin(a)*dd),y=ITOP-6-Math.floor(r()*14),ore=[B.COAL,B.IRON,B.IRON,B.GOLD,B.CRYSTAL,B.LAPIS][Math.floor(r()*6)];
  for(let i=0;i<5;i++){const X=x+Math.floor(r()*2),Y=y+Math.floor(r()*2),Z=z+Math.floor(r()*2);if(w[I(X,Y,Z)]===B.STONE)w[I(X,Y,Z)]=ore}}
 const free=(x,z,R2)=>Math.hypot(x-ICX,z-ICZ)>9&&Math.hypot(x-ICX,z-ICZ)<IR-5;
 // 빙하 (안에 보물 상자) — 다이아몬드 곡괭이로만 캐요 · TNT에는 잘 터져요
 const gl=[];for(let k=0;k<6;k++){let x,z,t=0;do{const a=k/6*6.283+r()*.6,dd=24+r()*30;x=Math.round(ICX+Math.cos(a)*dd);z=Math.round(ICZ+Math.sin(a)*dd);t++}while(t<20&&gl.some(g=>Math.hypot(g[0]-x,g[1]-z)<16));gl.push([x,z]);
  const rx=5+Math.floor(r()*3),rz=5+Math.floor(r()*3),h=7+Math.floor(r()*4);
  for(let a=-rx;a<=rx;a++)for(let c=-rz;c<=rz;c++){const e=(a/rx)**2+(c/rz)**2;if(e>1)continue;const hh=Math.round(h*Math.sqrt(1-e)*(.85+.3*vhash(a,c,k)));for(let y=ITOP-1;y<=ITOP+hh;y++)put(x+a,y,z+c,B.GLACIER,true)}
  put(x,ITOP+2,z,B.STORE,true);chests.push([x,ITOP+2,z])}
 // 얼음 가시
 for(let k=0;k<10;k++){const a=r()*6.283,dd=14+r()*48,x=Math.round(ICX+Math.cos(a)*dd),z=Math.round(ICZ+Math.sin(a)*dd);if(gl.some(g=>Math.hypot(g[0]-x,g[1]-z)<9))continue;const h=5+Math.floor(r()*9);
  for(let y=1;y<=h;y++){const rad=y<h*.4?1:0;for(let a2=-rad;a2<=rad;a2++)for(let c=-rad;c<=rad;c++)if(Math.abs(a2)+Math.abs(c)<=rad)put(x+a2,ITOP+y,z+c,B.PACKED_ICE)}}
 // 눈 덮인 가문비나무
 for(let k=0;k<34;k++){const a=r()*6.283,dd=12+r()*52,x=Math.round(ICX+Math.cos(a)*dd),z=Math.round(ICZ+Math.sin(a)*dd);if(gl.some(g=>Math.hypot(g[0]-x,g[1]-z)<9))continue;if(w[I(x,ITOP+1,z)])continue;const h=6+Math.floor(r()*4);
  for(let y=1;y<=h;y++)put(x,ITOP+y,z,B.SPRUCE_LOG||B.LOG,true);for(let y=3;y<=h+1;y++){const rad=y>h-1?0:y%2?2:1;for(let a2=-rad;a2<=rad;a2++)for(let c=-rad;c<=rad;c++){if(!a2&&!c&&y<=h)continue;if(Math.abs(a2)+Math.abs(c)>rad+1)continue;put(x+a2,ITOP+y,z+c,B.SPRUCE_LEAVES||B.LEAVES)}}put(x,ITOP+h+2,z,B.SNOW_BLOCK)}
 // 가운데 포탈 (보스방으로)
 for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++)put(ICX+a,ITOP,ICZ+c,B.PACKED_ICE,true);
 for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)put(ICX+a,ITOP,ICZ+c,B.ICE_PORTAL,true);
 for(const [a,c] of [[-3,-3],[3,-3],[-3,3],[3,3]]){for(let y=1;y<=5;y++)put(ICX+a,ITOP+y,ICZ+c,B.PACKED_ICE,true);put(ICX+a,ITOP+6,ICZ+c,B.SEA_LANTERN||B.LAMP,true)}
 return chests}
function iceChestLoot(r){const P=[['crystal',4],['ice_shard',3],['golden_apple',2],['return_ticket',1],['snowball',16],['packed_ice',12],['emerald',5],['xp_bottle',6],['iron',10],['diamond_gear',1],['ebook',1],['condensed_rainbow',1]],out=[];
 const n=4+Math.floor(r()*3);for(let i=0;i<n;i++){const [k,m]=P[Math.floor(r()*P.length)];if(k==='diamond_gear'){out.push({k:['helm_crystal','chest_crystal','legs_crystal','feet_crystal','sword4','pick4'][Math.floor(r()*6)],n:1});continue}
  if(k==='ebook'){const E=['prot','sharp','eff','unb','fort','power'][Math.floor(r()*6)];out.push({k:'ebook',n:1,e:{[E]:2+Math.floor(r()*2)}});continue}if(!ITEM[k])continue;const it=ITEM[k];out.push({k,n:1+Math.floor(r()*m),...(it.dur?{d:it.dur}:{})})}
 const a=new Array(27).fill(null);out.forEach((q,i)=>{if(q.k&&ITEM[q.k]&&ITEM[q.k].dur&&q.n>1)q.n=1;if(q.k&&ITEM[q.k]&&ITEM[q.k].dur&&q.d==null)q.d=ITEM[q.k].dur;a[i*3%27]=q});return a}
// 섬이 없는 월드(예전 월드 · 새 월드)에 섬을 놓아요
function ensureIce(){if(S.ice>=IGEN)return;const ow=S.worlds.o;if(!ow||ow.length!==OWX*OWY*OWZ)return;const was=S.ice|0;if(was===1)clearOldIce(ow);if(was===2)clearOldVil(ow);const sd=seedOf((S.code||'w')+'ice');
 if(was<3){for(const [x,y,z,kind] of genVil(ow,sd)){const k=x+','+y+','+z;S.chests[k]=vilChestLoot(kind)}const q0=was===2&&S.vil?S.vil.q|0:0;S.vilSm=1;S.vil={q:q0===4?4:Math.min(q0,1)};S.vilSeen=S.vil.q;if(S.vil.q===4)S.vilRevive=1}
 const ch=genIce(ow,sd),r=rng(sd^77);for(const [x,y,z] of ch){const k=x+','+y+','+z;if(!S.chests[k])S.chests[k]=iceChestLoot(r)}S.ice=IGEN;S.elf=S.elf||{sp:0,left:5,bow:0};for(const c of chunks)c.dirty=true;LT.dirty=true}

// ================= 아이스 엘프 · 아이스 엘프들의 왕 =================
MOBT.push('ice_elf','ice_king');
MOB.ice_elf={n:'아이스 엘프',hp:26,sp:2.6,xp:12,ice:1,stay:1};
MOB.ice_king={n:'아이스 엘프들의 왕',hp:340,sp:1.6,xp:200,ice:1,stay:1,boss:1,sc:2.1,hr:1.15,hc:1.6};
MESH.ice_elf=v=>{const bx=G.Vox.box,skin='#e8f6ff',robe='#5aa8e8',dk='#2f6fb0',hair='#f4fbff';
 bx(v,-.16,0,-.08,-.04,.45,.06,dk);bx(v,.04,0,-.08,.16,.45,.06,dk);bx(v,-.22,.45,-.12,.22,.98,.12,robe);bx(v,-.24,.45,-.14,.24,.6,.14,dk);bx(v,-.05,.6,.12,.05,.95,.13,'#bff0ff');
 bx(v,-.3,.55,-.06,-.22,.95,.06,robe);bx(v,.22,.55,-.06,.3,.95,.06,robe);bx(v,-.2,.98,-.18,.2,1.36,.2,skin);bx(v,-.22,1.28,-.2,.22,1.42,.22,hair);bx(v,-.22,1.0,-.22,.22,1.34,-.14,hair);
 bx(v,-.32,1.12,-.02,-.2,1.2,.06,skin);bx(v,.2,1.12,-.02,.32,1.2,.06,skin);bx(v,-.36,1.18,-.02,-.3,1.26,.04,skin);bx(v,.3,1.18,-.02,.36,1.26,.04,skin);
 bx(v,-.13,1.14,.2,-.05,1.22,.21,'#2a7ad8');bx(v,.05,1.14,.2,.13,1.22,.21,'#2a7ad8');bx(v,-.05,1.05,.2,.05,1.07,.21,'#8ab8d8');
 bx(v,.3,.45,.08,.34,1.2,.12,'#8fe4ff');bx(v,.28,.42,.06,.36,.48,.14,'#e8fbff');bx(v,.28,1.17,.06,.36,1.23,.14,'#e8fbff');bx(v,.33,.5,.13,.335,1.15,.135,'#ffffff')};
MESH.ice_king=v=>{const bx=G.Vox.box,skin='#e2f2ff',robe='#2f6fd8',trim='#e8fbff',gold='#ffd23f';MESH.ice_elf(v);
 bx(v,-.26,.3,-.2,.26,.98,-.13,'#1a3f8a');bx(v,-.3,.0,-.24,.3,.3,-.16,'#1a3f8a');bx(v,-.24,.45,-.14,.24,.52,.14,gold);
 for(const a of [-.18,-.06,.06,.18]){bx(v,a-.03,1.42,-.05,a+.03,1.62,.05,gold);bx(v,a-.02,1.6,-.02,a+.02,1.64,.02,'#8fe4ff')}bx(v,-.22,1.4,-.22,.22,1.46,.22,gold);
 bx(v,-.4,.3,.1,-.34,1.5,.16,'#bff0ff');bx(v,-.44,1.45,.06,-.3,1.65,.2,'#8fe4ff');bx(v,-.42,1.6,.08,-.32,1.72,.18,'#ffffff')};
// 엘프 · 왕 화살: 아이스 애로우 (맞으면 공격 속도 · 이동 속도 · 공격력 중 하나가 떨어져요)
const ICEARROW_MESH=v=>{const bx=G.Vox.box;bx(v,-.03,-.03,-.34,.03,.03,.3,'#bff0ff');bx(v,-.06,-.06,.28,.06,.06,.42,'#e8fbff');bx(v,-.09,-.012,-.38,.09,.012,-.2,'#8fe4ff');bx(v,-.012,-.09,-.38,.012,.09,-.2,'#8fe4ff')};
function iceDebuff(){const k=['slow','weak','fatigue'][Math.floor(Math.random()*3)];if(gearSetCount('ic')>=4){floatT(PL.x,PL.y+1.7,PL.z,'얼음 갑옷이 막았어요!','#bff0ff');return}const du=gearSetCount('ic')>=2?3:6;S.fx[k]={t:du,lv:1};floatT(PL.x,PL.y+1.6,PL.z,'❄ '+FX[k][0],'#8fe4ff')}
function iceShoot(m,tg,o){o=o||{};const h0=o.y||1.15,org=[m.x,m.y+h0,m.z],dx=tg[0]-org[0],dy=tg[1]+.6-org[1],dz=tg[2]-org[2],d3=Math.hypot(dx,dy,dz)||1;if(!o.noBlock){const blk=ray(org,[dx/d3,dy/d3,dz/d3],d3);if(blk&&blk.t<d3-.6)return}
 const sp=o.sp||26;shootArrow({x:org[0]+dx/d3*.6,y:org[1]+dy/d3*.6,z:org[2]+dz/d3*.6,vx:dx/d3*sp,vy:dy/d3*sp,vz:dz/d3*sp,own:'m',dmg:o.dmg||[0,3,4][DIFF_I()]||3,kb:1,ice:1,ng:1,src:m.t});snd('bow',null,m.x,m.y,m.z)}
function isleTop(x,z){let y=Math.min(WY-2,ITOP+16);while(y>0&&!solidB(getB(x,y,z)))y--;return y}
// 섬 땅을 밟으면 엘프 5명이 섬 여기저기에 나타나요 (한 번 잡으면 다시는 안 나와요)
function elfStep(dt){if(S.dim!=='o'||!S.elf||(MP.on&&!MP.host))return;const E=S.elf;
 if(!E.sp){if(S.dead||!inIsle(PL.x,PL.z)||!PL.ground||PL.y<ITOP+.5||PL.y>ITOP+14)return;E.sp=1;E.left=5;spawnElves(5);banner('아이스 섬','어디선가 아이스 엘프들이 나타났어요! 활을 조심해요');return}
 if(E.left>0&&!S.elfLoaded){S.elfLoaded=1;const have=S.mobs.filter(m=>m.t==='ice_elf').length;if(have<E.left)spawnElves(E.left-have)}}
function spawnElves(n){for(let k=0;k<n;k++){for(let t=0;t<40;t++){const a=Math.random()*6.283,dd=12+Math.random()*(IR-18),x=Math.floor(ICX+Math.cos(a)*dd),z=Math.floor(ICZ+Math.sin(a)*dd);if(Math.hypot(x-PL.x,z-PL.z)<12)continue;const y=isleTop(x,z);if(y<ITOP-2||getB(x,y+1,z)||getB(x,y+2,z))continue;const m=newMob('ice_elf',x+.5,y+1,z+.5);m.keep=1;S.mobs.push(m);
  for(let i=0;i<14;i++)S.parts.push({x:m.x,y:m.y+.6,z:m.z,vx:(Math.random()-.5)*3,vy:Math.random()*3,vz:(Math.random()-.5)*3,t:0,c:'#bff0ff'});break}}}
function iceStep(m,dt,tg,near,nd){if(m.t==='ice_elf')return elfAI(m,dt,near,nd);if(m.t==='ice_king')return kingAI(m,dt,tg,near,nd);return false}
function elfAI(m,dt,near,nd){const M=MOB[m.t];let mx=0,mz=0;m.slowT=Math.max(0,(m.slowT||0)-dt);const sp=M.sp*(m.slowT>0?.5:1);
 if(near&&nd<26){const dx=near[0]-m.x,dz=near[2]-m.z,l=Math.hypot(dx,dz)||1;m.yaw=Math.atan2(dx,dz);
  if(nd<7){mx=-dx/l;mz=-dz/l}else if(nd>15){mx=dx/l;mz=dz/l}else{const s=(m.id%2?1:-1);mx=-dz/l*s*.6;mz=dx/l*s*.6}
  m.shoot=(m.shoot??1.2)-dt;if(m.shoot<=0&&nd<24){m.shoot=1.8+Math.random()*.9;iceShoot(m,near)}}
 else{m.ai.tt-=dt;if(m.ai.tt<=0){m.ai.tt=2+Math.random()*3;m.ai.go=Math.random()<.6;m.yaw=Math.random()*6.283}if(m.ai.go){mx=Math.sin(m.yaw);mz=Math.cos(m.yaw)}}
 if((mx||mz)&&m.ground&&!groundAhead(m.x+mx*.8,m.y+.1,m.z+mz*.8)){mx=mz=0;m.ai.tt=0}
 const hit=moveBody(m,(mx*sp+m.kx)*dt,0,(mz*sp+m.kz)*dt);m.kx*=Math.exp(-5*dt);m.kz*=Math.exp(-5*dt);if(hit&&m.ground&&(mx||mz)){m.vy=7.4;m.ground=false}
 m.vy=Math.max(-26,m.vy-22*dt);moveBody(m,0,m.vy*dt,0);m.walk=mx||mz?1:0;if(m.y<-8){m.gone=true}return true}
function iceLoot(t,x,y,z){const r=n=>Math.floor(Math.random()*(n+1));
 if(t==='ice_elf'){spawnDrop('ice_shard',1+r(1),x,y+.4,z,(Math.random()-.5)*2,3,(Math.random()-.5)*2);spawnDrop('snowball',2+r(4),x,y+.4,z,(Math.random()-.5)*2,3,(Math.random()-.5)*2);addXp(12,x,y+1.2,z);
  const E=S.elf||{};E.left=Math.max(0,(E.left||1)-1);const give=!E.bow&&(Math.random()<.35||E.left===0);if(give){E.bow=1;spawnDrop('ice_bow',1,x,y+.6,z,0,4,0);banner('아이스 애로우!','엘프의 활을 얻었어요. 화살이 필요 없고 부서지지 않아요')}
  if(E.left===0)banner('아이스 엘프를 모두 물리쳤어요!','섬 가운데 포탈로 들어가면 엘프들의 왕이 기다려요');S.elf=E}}

// ================= 보스방 (차원 b) =================
DIMS.push('b');
const BR={x0:12,x1:51,z0:12,z1:51,fy:20,cy:36};
// 보스방은 보스마다 따로 하나씩, 처음 한 번만 만들어서 계속 써요 (들어갈 때마다 다시 만들지 않아요)
function bossWorld(kind){S.bossWc=S.bossWc||{};if(!S.bossWc[kind]){const keep=S.bossK;S.bossK=kind;S.bossWc[kind]=genBoss();S.bossK=keep}return S.bossWc[kind]}
function genBoss(){const w=new Uint16Array(64*64*64),I=(x,y,z)=>(y*64+z)*64+x,FIRE=S.bossK==='fire',PB=FIRE?B.PRIMAL_BASALT:B.PRIMAL_ICE,PL2=FIRE?B.PRIMAL_BASALT_LIT:B.PRIMAL_ICE_LIT;
 for(let x=BR.x0-1;x<=BR.x1+1;x++)for(let z=BR.z0-1;z<=BR.z1+1;z++)for(let y=BR.fy;y<=BR.cy+1;y++){const wall=x<BR.x0||x>BR.x1||z<BR.z0||z>BR.z1,fl=y===BR.fy,ce=y===BR.cy+1;if(wall||fl||ce){const lit=(ce&&(x%4===2)&&(z%4===2))||(wall&&!fl&&!ce&&(y===BR.fy+4||y===BR.fy+10)&&((x+z)%5===0));w[I(x,y,z)]=lit?PL2:PB}}
 // 숨을 수 있는 기둥 4개
 for(const [px,pz] of [[22,22],[41,22],[22,41],[41,41]])for(let y=BR.fy+1;y<=BR.fy+7;y++)for(let a=0;a<2;a++)for(let c=0;c<2;c++)w[I(px+a,y,pz+c)]=y===BR.fy+7?PL2:PB;
 return w}
// 보스방은 하나예요: 같이 하기에서는 방장이 먼저 들어가서 방을 열고, 포탈을 탄 사람은 모두 같은 방에서 같이 싸워요
const BOSS_N={ice:'아이스 엘프들의 왕',fire:'화염 거인'};
function enterBoss(kind){kind=kind==='fire'?'fire':'ice';if(MP.on&&!MP.host){if(MP.mdim!=='b'){toast('방장이 먼저 보스방에 들어가야 같이 싸울 수 있어요');return}
  S.bossK=MP.bk||kind;if(!S.worlds.b||S.bossKW!==S.bossK){S.worlds.b=bossWorld(S.bossK);S.bossKW=S.bossK}S.slicks=[];S.bfx=[];S.bfxv=[];switchDim('b',[32.5,BR.fy+1,15.5]);PL.yaw=0;PL.face=0;$('ob').classList.add('boss');banner(BOSS_N[S.bossK],'같이 싸워요! 대시로 굴러서 피해요 (대시 버튼 · X 키)');return}
 if(S.dim==='b')return;
 S.bossK=kind;S.worlds.b=bossWorld(kind);S.bossKW=kind;if(S.dimStore)S.dimStore.b={mobs:[],drops:[],ents:[]};S.slicks=[];S.bfx=[];S.bfxv=[];S.bossOut=0;
 switchDim('b',[32.5,BR.fy+1,15.5]);PL.yaw=0;PL.face=0;const k=newMob(kind==='fire'?'fire_giant':'ice_king',32.5,BR.fy+1,46.5);k.keep=1;k.yaw=Math.PI;k.spT=3;k.p1=2;S.mobs=[k];
 S.bossT0=S.t;$('ob').classList.add('boss');banner(BOSS_N[kind],'대시로 굴러서 피해요! (대시 버튼 · X 키)');
 setTimeout(()=>{if(!running||S.dim!=='b')return;if(fp)showDialog('3인칭을 추천해요','보스의 공격 범위가 잘 보이도록 3인칭 시점으로 싸우는 걸 추천해요!',[{label:'3인칭으로 바꾸기',main:true,fn:()=>{if(fp)$('obView').click()}},{label:'이대로 할래요'}]);else toast('보스방에서는 3인칭이 좋아요! 바닥에 나타나는 공격 표시를 피하세요')},700)}
function leaveBoss(silent){$('ob').classList.remove('boss');revertSlick();S.bfx=[];S.bfxv=[];if(!silent&&S.dim==='b'){switchDim('o',bossHome())}}
function bossHome(){return S.bossK==='fire'?[FCX+.5,FTOP+VOLH-2,FCZ+3.5]:[ICX+.5,ITOP+1,ICZ+5.5]}
function revertSlick(){if(!S.slicks||!S.worlds.b)return;for(const [x,y,z,o] of S.slicks){const b=o||B.PRIMAL_ICE;if(S.dim==='b')ed(x,y,z,b);else S.worlds.b[(y*64+z)*64+x]=b}S.slicks=[]}
// 포탈 밟기: 섬 가운데 → 보스방 · 보스를 잡은 뒤 생기는 포탈 → 섬
function iceGate(dt){const b=getB(Math.floor(PL.x),Math.floor(PL.y+.3),Math.floor(PL.z));if(b!==B.ICE_PORTAL&&b!==B.FIRE_PORTAL){S.iceGT=0;S.iceLock=false;return false}if(S.iceLock)return true;S.iceGT=(S.iceGT||0)+dt;
 if(S.iceGT>(creative()?.2:.9)){S.iceGT=0;S.iceLock=true;if(S.dim==='o')enterBoss(b===B.FIRE_PORTAL?'fire':'ice');else if(S.dim==='b'){leaveBoss();toast(S.bossK==='fire'?'파이어 섬으로 돌아왔어요':'아이스 섬으로 돌아왔어요')}}return true}
// ---- 보스 패턴 ----
// 1: 얼음 화살 (날아갈 길을 보여 주고 3초 뒤에 쏴요) · 계속
// 2: 얼음창 던지기 (3×3 범위를 보여 주고 2초 뒤에 떨어져요 · 그 자리에 미끄러운 얼음이 생겨요)
// 3: 서리 폭풍 (떨어질 곳들을 보여 주고 2초 뒤에 얼음 조각이 쏟아져요)
// 5초마다 2번 또는 3번
let bfxId=0;
function kingAI(m,dt,tg,near,nd){const M=MOB[m.t];m.slowT=Math.max(0,(m.slowT||0)-dt);if(S.dim!=='b'){m.gone=true;return true}
 const half=m.hp<M.hp*.5;
 // 천천히 가운데 근처를 돌아다녀요
 m.ang=(m.ang||0)+dt*(half?.5:.32);const T=[32+Math.cos(m.ang)*7,32+Math.sin(m.ang*1.3)*7],dx0=T[0]-m.x,dz0=T[1]-m.z,l0=Math.hypot(dx0,dz0)||1,spd=M.sp*(m.slowT>0?.5:1);
 if(l0>.5)moveBody(m,dx0/l0*spd*dt,0,dz0/l0*spd*dt);m.vy=Math.max(-26,m.vy-22*dt);moveBody(m,0,m.vy*dt,0);m.walk=1;
 if(near){m.yaw=Math.atan2(near[0]-m.x,near[2]-m.z);
  // 너무 가까이 오면 밀쳐내요
  if(nd<2.6){m.push=(m.push||0)-dt;if(m.push<=0){m.push=1.6;const l=Math.hypot(PL.x-m.x,PL.z-m.z)||1;if(Math.hypot(PL.x-m.x,PL.z-m.z)<2.8){S.hurtT=Math.min(S.hurtT,0);hurt([0,4,6][DIFF_I()]||4,'ice_king',(PL.x-m.x)/l*2.2,(PL.z-m.z)/l*2.2)}for(let i=0;i<16;i++)S.parts.push({x:m.x,y:m.y+.5,z:m.z,vx:(Math.random()-.5)*8,vy:Math.random()*2,vz:(Math.random()-.5)*8,t:0,c:'#bff0ff'})}}
  // 1번: 얼음 화살 (계속)
  m.p1=(m.p1??2)-dt;if(m.p1<=0){m.p1=half?1.3:1.9;const a=Math.atan2(near[0]-m.x,near[2]-m.z);bfxAdd({k:'line',x:m.x,z:m.z,a,len:42,t:3,y:BR.fy+1})}
  // 5초마다 2번 또는 3번
  m.spT=(m.spT??5)-dt;if(m.spT<=0){m.spT=5;if(Math.random()<.5){const cx=Math.floor(near[0])+.5,cz=Math.floor(near[2])+.5;bfxAdd({k:'sq',x:cx,z:cz,t:2,y:BR.fy+1,ox:m.x,oz:m.z})}
   else{const N=half?12:9;bfxAdd({k:'dot',x:near[0],z:near[2],t:2,y:BR.fy+1});for(let i=1;i<N;i++){const a=Math.random()*6.283,d=1.5+Math.random()*7;bfxAdd({k:'dot',x:clamp(near[0]+Math.cos(a)*d,BR.x0+1,BR.x1),z:clamp(near[2]+Math.sin(a)*d,BR.z0+1,BR.z1),t:2+Math.random()*.4,y:BR.fy+1})}}}}
 return true}
function bfxAdd(o){o.id=++bfxId;o.t0=o.t;S.bfx.push(o);if(MP.on&&MP.host)MP.sendT=0}
const KING=()=>S.mobs.find(m=>m.t==='ice_king')||[...(MP.mobs?MP.mobs.values():[])].find(m=>m.t==='ice_king');
function bfxStep(dt){if(S.dim!=='b'||!S.bfx)return;for(const f of S.bfx){f.t-=dt;if(f.t>0||f.done)continue;f.done=1;bfxFire(f)}S.bfx=S.bfx.filter(f=>!f.done||f.t>-.3);
 for(const v of S.bfxv||[]){v.t+=dt;v.x+=v.vx*dt;v.y+=v.vy*dt;v.z+=v.vz*dt;if(v.k==='shard'&&v.y<=BR.fy+1){v.gone=1;for(let i=0;i<6;i++)S.parts.push({x:v.x,y:BR.fy+1.1,z:v.z,vx:(Math.random()-.5)*4,vy:Math.random()*3,vz:(Math.random()-.5)*4,t:0,c:'#e8fbff'})}if(v.t>v.life)v.gone=1}
 S.bfxv=(S.bfxv||[]).filter(v=>!v.gone);
 // 미끄러운 얼음 위에 있으면 이동이 미끄러워요 (playerStep에서 처리)
}
const onFloor=()=>PL.y<BR.fy+3.2;
function bfxFire(f){if(f.k[0]==='f'){fireBfx(f);return}const k=KING();
 if(f.k==='line'){if(!MP.on||MP.host){const o=k||{x:f.x,z:f.z,y:BR.fy+1},sx=k?k.x:f.x,sz=k?k.z:f.z;shootArrow({x:sx+Math.sin(f.a)*1.2,y:BR.fy+2.1,z:sz+Math.cos(f.a)*1.2,vx:Math.sin(f.a)*34,vy:-.35,vz:Math.cos(f.a)*34,own:'m',dmg:[0,5,6][DIFF_I()]||5,kb:1.5,ice:1,ng:1,big:1,src:'ice_king'})}snd('bow')}
 else if(f.k==='sq'){S.bfxv.push({k:'spear',x:f.x,y:BR.fy+9,z:f.z,vx:0,vy:-30,vz:0,t:0,life:.28});setTimeout(()=>{if(!S||S.dim!=='b')return;S.shake=.35;snd('boom',null,f.x,BR.fy+1,f.z);
   for(let i=0;i<24;i++)S.parts.push({x:f.x,y:BR.fy+1.2,z:f.z,vx:(Math.random()-.5)*7,vy:Math.random()*4,vz:(Math.random()-.5)*7,t:0,c:i%2?'#bff0ff':'#ffffff'});
   if(!S.dead&&Math.abs(PL.x-f.x)<=1.6&&Math.abs(PL.z-f.z)<=1.6&&onFloor()){S.hurtT=Math.min(S.hurtT,0);hurt([0,8,10][DIFF_I()]||8,'ice_king',0,0)}
   if(!MP.on||MP.host)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const X=Math.floor(f.x)+a,Z=Math.floor(f.z)+c;if(X<BR.x0||X>BR.x1||Z<BR.z0||Z>BR.z1)continue;if(getB(X,BR.fy,Z)===B.PRIMAL_ICE){ed(X,BR.fy,Z,B.SLICK_ICE);S.slicks.push([X,BR.fy,Z])}}},280)}
 else if(f.k==='dot'){S.bfxv.push({k:'shard',x:f.x,y:BR.fy+12,z:f.z,vx:0,vy:-36,vz:0,t:0,life:1});setTimeout(()=>{if(!S||S.dim!=='b'||S.dead)return;if(Math.hypot(PL.x-f.x,PL.z-f.z)<1.7&&onFloor()){S.hurtT=Math.min(S.hurtT,0);hurt([0,5,6][DIFF_I()]||5,'ice_king',0,0)}},300)}}
function kingDead(m){S.bossOut=(S.bossOut||0)+1;revertSlick();S.bfx=[];addXp(200);
 const n=5+Math.floor(Math.random()*6);spawnDrop('ice_shard',n,m.x,m.y+1,m.z,0,4,0);spawnDrop('king_head',1,m.x,m.y+1.2,m.z,1,4,0);let np=1;if(MP.on)for(const r of MP.peers.values())if(r.x!=null&&(r.dim||'o')==='b')np++;spawnDrop('return_ticket',np,m.x,m.y+1.2,m.z,-1,4,0);
 banner('아이스 엘프들의 왕을 물리쳤어요!',`얼음 조각 ${n}개 · 왕의 머리 · 귀환권${np>1?` ${np}장 (한 사람에 하나씩)`:''}! 귀환권을 쓰면 원블록으로 돌아가요`);S.shake=.6}
// ---- 그리기: 공격 표시 · 날아가는 창 · 떨어지는 얼음 ----
const TG_COL='#ff1f4b',TG_FILL='#ff4a6e',TG_HI='#ffe14a';
const lineMesh=L=>v=>{const bx=G.Vox.box;bx(v,-.7,0,0,.7,.03,L,TG_FILL);bx(v,-.75,0,0,-.55,.16,L,TG_COL);bx(v,.55,0,0,.75,.16,L,TG_COL);bx(v,-.12,.02,0,.12,.07,L,TG_HI);for(let z=2;z<L;z+=3){bx(v,-.45,.03,z,.45,.08,z+.35,TG_HI)}};
const sqMesh=v=>{const bx=G.Vox.box;bx(v,-1.55,0,-1.55,1.55,.18,-1.3,TG_COL);bx(v,-1.55,0,1.3,1.55,.18,1.55,TG_COL);bx(v,-1.55,0,-1.55,-1.3,.18,1.55,TG_COL);bx(v,1.3,0,-1.55,1.55,.18,1.55,TG_COL);bx(v,-.12,0,-.12,.12,5,.12,TG_COL);bx(v,-.35,5,-.35,.35,5.7,.35,TG_HI)};
const sqFill=v=>{G.Vox.box(v,-1.5,0,-1.5,1.5,.02,1.5,TG_FILL)};
const ringMesh=v=>{const bx=G.Vox.box;for(let i=0;i<20;i++){const a=i/20*6.283,x=Math.cos(a)*1.55,z=Math.sin(a)*1.55;bx(v,x-.2,0,z-.2,x+.2,.16,z+.2,TG_COL)}bx(v,-.08,0,-.08,.08,6,.08,TG_HI);bx(v,-.25,6,-.25,.25,6.5,.25,TG_HI)};
const dotFill=v=>{const bx=G.Vox.box;bx(v,-1.1,0,-1.1,1.1,.02,1.1,TG_FILL)};
const SPEAR_MESH=v=>{const bx=G.Vox.box;bx(v,-.08,0,-.08,.08,3.2,.08,'#bff0ff');bx(v,-.18,-.4,-.18,.18,0,.18,'#e8fbff');bx(v,-.08,-.8,-.08,.08,-.4,.08,'#ffffff')};
const SHARD_MESH=v=>{const bx=G.Vox.box;bx(v,-.18,0,-.18,.18,.7,.18,'#bff0ff');bx(v,-.1,-.3,-.1,.1,0,.1,'#e8fbff');bx(v,-.05,.7,-.05,.05,.9,.05,'#ffffff')};
function iceMeshes(ml){if(S.dim!=='b')return;const now=performance.now()/1000;fireMeshes(ml,now);
 for(const f of S.bfx||[]){if(f.done||f.k[0]==='f')continue;const p=1-Math.max(0,f.t)/f.t0,blink=f.t<1.2?Math.floor(now*(f.t<.5?16:9))%2:Math.floor(now*3)%2,tint=blink?[1,1,.7,.55]:null;
  if(f.k==='line'){const k=KING(),x=k?k.x:f.x,z=k?k.z:f.z;ml.push({key:'tgl42',make:lineMesh(42),x,y:f.y+.02,z,yaw:f.a,tint,lit:1,glow:1})}
  else if(f.k==='sq'){ml.push({key:'tgsq',make:sqMesh,x:f.x,y:f.y+.02,z:f.z,tint,lit:1,glow:1});ml.push({key:'tgsqf',make:sqFill,x:f.x,y:f.y+.01,z:f.z,s:Math.max(.05,p),tint,lit:1,glow:1})}
  else if(f.k==='dot'){ml.push({key:'tgring',make:ringMesh,x:f.x,y:f.y+.02,z:f.z,tint,lit:1,glow:1});ml.push({key:'tgdot',make:dotFill,x:f.x,y:f.y+.01,z:f.z,s:Math.max(.05,p),tint,lit:1,glow:1})}}
 for(const v of S.bfxv||[])if(v.k==='spear'||v.k==='shard')ml.push({key:v.k==='spear'?'ispear':'ishard',make:v.k==='spear'?SPEAR_MESH:SHARD_MESH,x:v.x,y:v.y,z:v.z,yaw:now*3,lit:1,glow:1})}
// ---- 대시: 옆으로 데굴! (보스방에서만) ----
function doDash(){if(S.dim!=='b'||S.dead||S.ride)return;if((S.dashCd||0)>0){return}const f=[Math.sin(PL.yaw),Math.cos(PL.yaw)],R=[-Math.cos(PL.yaw),Math.sin(PL.yaw)];
 let mx=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,mz=(keys['w']||keys['arrowup']?1:0)-(keys['s']||keys['arrowdown']?1:0)-joy.y;let side=1;
 if(Math.hypot(mx,mz)<.2){mx=S.dashSide=-(S.dashSide||-1);mz=0}side=mx<0?-1:1;const l=Math.hypot(mx,mz)||1,vx=(R[0]*mx+f[0]*mz)/l*13,vz=(R[1]*mx+f[1]*mz)/l*13;
 S.dash={t:.32,vx,vz};S.dashCd=1;S.roll={t:0,d:.45,side};S.hurtT=Math.max(S.hurtT,.45);snd('step',B.SNOW_BLOCK);
 for(let i=0;i<12;i++)S.parts.push({x:PL.x,y:PL.y+.2,z:PL.z,vx:-vx*.2+(Math.random()-.5)*2,vy:Math.random()*2,vz:-vz*.2+(Math.random()-.5)*2,t:0,c:'#e8fbff'})}
function iceMove(dt,wx,wz){S.dashCd=Math.max(0,(S.dashCd||0)-dt);
 if(S.dash&&S.dash.t>0){S.dash.t-=dt;S.hurtT=Math.max(S.hurtT,.05);PL.svx=S.dash.vx;PL.svz=S.dash.vz;return[S.dash.vx,S.dash.vz]}
 const under=getB(Math.floor(PL.x),Math.floor(PL.y-.1),Math.floor(PL.z));
 if(PL.ground&&BD[under]&&BD[under].slick){const k=Math.min(1,dt*.7);PL.svx=(PL.svx||0)+(wx-(PL.svx||0))*k;PL.svz=(PL.svz||0)+(wz-(PL.svz||0))*k;return[PL.svx*1.15,PL.svz*1.15]}
 if(!PL.ground&&S.dim==='b'){return[wx,wz]}PL.svx=wx;PL.svz=wz;return[wx,wz]}
// 대시: 화면은 돌지 않아요
function camUp(cam){S.roll=null;return nauseaUp(cam)||[0,1,0];const r=S.roll;if(!r)return[0,1,0];r.t+=1/60;if(r.t>=r.d){S.roll=null;return[0,1,0]}const k=r.t/r.d,a=(k<.5?2*k*k:1-2*(1-k)*(1-k))*6.283*r.side,f=cam.f,U=[0,1,0],c=[f[1]*U[2]-f[2]*U[1],f[2]*U[0]-f[0]*U[2],f[0]*U[1]-f[1]*U[0]];const cl=Math.hypot(...c)||1;
 return[U[0]*Math.cos(a)+c[0]/cl*Math.sin(a),U[1]*Math.cos(a)+c[1]/cl*Math.sin(a),U[2]*Math.cos(a)+c[2]/cl*Math.sin(a)]}
// 보스방 화면: 대시 쿨타임
function drawIceHud(x){if(S.dim!=='b')return;if(MP.on&&!MP.host&&MP.mdim&&MP.mdim!=='b'){const nw=performance.now();if(!S.bxT)S.bxT=nw;if(nw-S.bxT>3000){S.bxT=0;leaveBoss();toast('방장이 보스방을 나가서 섬으로 돌아왔어요');return}}else S.bxT=0;const b=$('obDash');if(b){const cd=S.dashCd||0;b.style.setProperty('--cd',(cd/1)*100+'%');b.classList.toggle('cd',cd>0)}}
// 친구 서버: 보스 공격 표시 나누기
const BFXK=['line','sq','dot','fline','fsq','fdot'];
function iceSyncOut(o){vilSyncOut(o);if(MP.host&&S.bossK)o.bk=S.bossK==='fire'?1:0;if(MP.host&&S.dim==='b'&&S.bfx&&S.bfx.length)o.bx=S.bfx.filter(f=>!f.done).slice(-24).map(f=>[f.id,BFXK.indexOf(f.k),Math.round(f.x*10),Math.round(f.z*10),Math.round((f.a||0)*100),Math.round(f.t*10),Math.round(f.t0*10)])}
function iceSyncIn(o){vilSyncIn(o);if(o.bk!=null)MP.bk=o.bk===1?'fire':'ice';if(!Array.isArray(o.bx)||S.dim!=='b')return;S.bfx=S.bfx||[];S.bfxv=S.bfxv||[];const have=new Set(S.bfx.map(f=>f.id));for(const a of o.bx){if(!Array.isArray(a)||have.has(a[0]))continue;S.bfx.push({id:a[0],k:BFXK[a[1]|0]||'dot',x:a[2]/10,z:a[3]/10,a:a[4]/100,t:a[5]/10,t0:a[6]/10||2,y:BR.fy+1,len:42,remote:1})}}
