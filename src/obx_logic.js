// ================= 모양 블록 · 물과 용암 · 농작물 · 던지기 · TNT · 나침반·시계·지도 =================
const rotB=(q,f)=>{let [x0,y0,z0,x1,y1,z1]=q;for(let i=0;i<f;i++){const a=Math.min(z0,z1),b2=Math.max(z0,z1),c=Math.min(1-x0,1-x1),e=Math.max(1-x0,1-x1);x0=a;x1=b2;z0=c;z1=e}return[x0,y0,z0,x1,y1,z1]};
const DIRS=[[0,1],[1,0],[0,-1],[-1,0]];// 0:+z 1:+x 2:-z 3:-x
const faceIdx=()=>((Math.round(PL.yaw/(Math.PI/2))%4)+4)%4;
const shp=b=>BD[b]&&BD[b].shape;
function conn(nb,kind){const d=BD[nb];if(!d)return false;if(opq(nb))return true;if(kind==='fence')return d.shape==='fence'||d.shape==='gate';if(kind==='wall')return d.shape==='wall'||d.shape==='gate';if(kind==='pane')return d.shape==='pane'||(d.tr&&!d.leaf&&!d.fluid&&!d.shape);return false}
function fluidH(b,x,y,z){const d=BD[b],up=getB(x,y+1,z);if(BD[up]&&BD[up].fluid===d.fluid)return 1;return d.lv===0?.875:Math.max(.12,(8-d.lv)/9)}
function shapeBoxes(b,x,y,z,col){const d=BD[b],st=d.st|0;if(d.rs){const r=rsBoxes(b,d,x,y,z,col);if(r)return r}if(d.boxes)return d.boxes;switch(d.shape){
 case 'banner':return col?[]:[[.4375,0,.4375,.5625,1.8,.5625],rotB([.0625,.6,.4,.9375,1.75,.47],st),rotB([.0625,1.75,.4,.9375,1.8,.5],st)];
 case 'portal':return[st?[.375,0,0,.625,1,1]:[0,0,.375,1,1,.625]];
 case 'eframe':return[[0,0,0,1,.8125,1]];
 case 'panel':return[rotB(d.small?[.125,.125,0,.875,.875,.0625]:[0,0,0,1,1,.0625],st)];
 case 'slab':return[[0,0,0,1,.5,1]];
 case 'stairs':return[[0,0,0,1,.5,1],rotB([0,.5,.5,1,1,1],st)];
 case 'carpet':return[[0,0,0,1,.0625,1]];
 case 'bed':return[[0,0,0,1,.5625,1]];
 case 'farm':return[[0,0,0,1,.9375,1]];
 case 'cactus':return[[.0625,0,.0625,.9375,1,.9375]];
 case 'pot':return[[.3125,0,.3125,.6875,.375,.6875]];
 case 'ladder':return[rotB([0,0,0,1,1,.125],st)];
 case 'plate':return[[.0625,0,.0625,.9375,st?.03:.0625,.9375]];
 case 'button':return[[.3125,0,.375,.6875,st?.06:.125,.625]];
 case 'lever':return col?[]:[[.3125,0,.25,.6875,.1875,.75],st?[.44,.1,.44,.56,.62,.56].map((v,i)=>i===0||i===3?v+.15:v):[.44,.1,.44,.56,.62,.56].map((v,i)=>i===0||i===3?v-.15:v)];
 case 'door':{const f=st>>2,open=st>>1&1;return[rotB([0,0,0,1,1,.1875],(f+(open?1:0))%4)]}
 case 'trapdoor':return[st?[0,0,.8125,1,1,1]:[0,0,0,1,.1875,1]];
 case 'gate':{const ax=st>>1,open=st&1;if(col)return open?[]:[rotB([0,0,.375,1,1.5,.625],ax)];const r=[rotB([0,0,.4375,.125,1,.5625],ax),rotB([.875,0,.4375,1,1,.5625],ax)];if(!open)r.push(rotB([.125,.375,.4375,.875,.5625,.5625],ax),rotB([.125,.75,.4375,.875,.9375,.5625],ax));return r}
 case 'fence':case 'wall':case 'pane':{const k=d.shape,H=col&&k!=='pane'?1.5:1,r=[k==='fence'?[.375,0,.375,.625,H,.625]:k==='wall'?[.25,0,.25,.75,col?1.5:1,.75]:[.4375,0,.4375,.5625,1,.5625]];
  for(let f=0;f<4;f++){const [dx,dz]=DIRS[f];if(!conn(getB(x+dx,y,z+dz),k))continue;
   if(k==='fence'){if(col)r.push(rotB([.375,0,.625,.625,H,1],f));else r.push(rotB([.4375,.375,.625,.5625,.5625,1],f),rotB([.4375,.75,.625,.5625,.9375,1],f))}
   else if(k==='wall')r.push(rotB([.3125,0,.75,.6875,col?1.5:.8125,1],f));else r.push(rotB([.4375,0,.5625,.5625,1,1],f))}return r}}
 if(d.fluid)return[[0,0,0,1,fluidH(b,x,y,z),1]];return FULL}
const FACE_UV=[(P,q,o)=>[o[2]?q[5]:q[2],1-(o[1]?q[4]:q[1])],(P,q,o)=>[o[2]?q[5]:q[2],1-(o[1]?q[4]:q[1])],(P,q,o)=>[o[0]?q[3]:q[0],o[2]?q[5]:q[2]],(P,q,o)=>[o[0]?q[3]:q[0],o[2]?q[5]:q[2]],(P,q,o)=>[o[0]?q[3]:q[0],1-(o[1]?q[4]:q[1])],(P,q,o)=>[o[0]?q[3]:q[0],1-(o[1]?q[4]:q[1])]];
function emitBox(v,x,y,z,q,d,bright,skip,lv){for(let f=0;f<6;f++){if(skip&&skip(f))continue;const [n,quad,s0]=FACES[f],t=d.faces?d.faces[f]:f===2?d.t:f===3?d.b:d.s,u0=(t%AT)/AT+.0006,v0=Math.floor(t/AT)/AT+.0006,us=1/AT-.0012,l=lv!=null?lv*s0:bright?1.3:s0;
  for(const k of [0,1,2,0,2,3]){const o=quad[k],uv=FACE_UV[f](null,q,o);v.push(x+(o[0]?q[3]:q[0]),y+(o[1]?q[4]:q[1]),z+(o[2]?q[5]:q[2]),u0+uv[0]*us,v0+uv[1]*us,l)}}}
function emitShape(v,b,d,x,y,z){const br=BRIGHT.has(b);if(d.rs&&rsEmit(v,b,d,x,y,z))return;
 if(d.fluid){const h=fluidH(b,x,y,z);emitBox(v,x,y,z,[0,0,0,1,h,1],d,br,f=>{const n=FACES[f][0],X=x+n[0],Y=y+n[1],Z=z+n[2],nb=getB(X,Y,Z);if(f===2)return BD[nb]&&BD[nb].fluid===d.fluid;if(opq(nb))return true;if(BD[nb]&&BD[nb].fluid===d.fluid)return f===3||fluidH(nb,X,Y,Z)>=h-.001;return false});return}
 let dd=d;if(d.art){const t=PAINT[((x*7+y*13+z*31)%PAINT.length+PAINT.length)%PAINT.length];dd={...d,s:t,t:d.t,b:d.b};dd.s=t;dd.face=t}
 for(const q of shapeBoxes(b,x,y,z,false))emitBox(v,x,y,z,q,dd,br,null)}
// ---------- 놓기 · 열고 닫기 ----------
function shapePlaceId(it,tg,x,y,z){const base=it.b,d=BD[base];if(!d||!d.shape)return base;const f=faceIdx(),n=tg.block.n;
 if(d.shape==='stairs'||d.shape==='banner')return base+f;
 if(d.shape==='ladder'||d.shape==='panel'){if(n[1]!==0)return -1;return base+DIRS.findIndex(q=>q[0]===n[0]&&q[1]===n[2])}
 if(d.shape==='gate')return base+((f%2)<<1);
 if(d.shape==='door')return base+f*4;return base}
const ACT_SH=new Set(['door','trapdoor','gate','lever','button']);
function useShape(bx,by,bz){const b=getB(bx,by,bz),d=BD[b];if(!d||!ACT_SH.has(d.shape))return false;
 if((d.shape==='door'||d.shape==='trapdoor')&&/iron/.test(d.d)){toast('철문은 레버·버튼·압력판 옆에 두면 열려요');return true}
 if(d.shape==='door'){const lowY=d.st&1?by-1:by,lb=getB(bx,lowY,bz),ld=BD[lb];if(!ld||ld.shape!=='door')return true;const ns=ld.st^2;ed(bx,lowY,bz,ld.base+ns);if(BD[getB(bx,lowY+1,bz)]&&BD[getB(bx,lowY+1,bz)].shape==='door')ed(bx,lowY+1,bz,ld.base+(ns|1));return true}
 if(d.shape==='trapdoor'||d.shape==='gate'){ed(bx,by,bz,d.base+(d.st^1));return true}
 if(d.shape==='lever'){ed(bx,by,bz,d.base+(d.st^1));powerAround(bx,by,bz,!(d.st));return true}
 if(d.shape==='button'){if(d.st)return true;ed(bx,by,bz,d.base+1);powerAround(bx,by,bz,true);S.timers.push({t:1,fn:()=>{const b2=getB(bx,by,bz);if(BD[b2]&&BD[b2].shape==='button'){ed(bx,by,bz,BD[b2].base);powerAround(bx,by,bz,false)}}});return true}
 return false}
// 레버·버튼·압력판 신호: 둘레 2칸 안의 문·다락문·울타리 문·TNT·발광 블록이 반응해요
function powerAround(x,y,z,on){rsDirty()}
function plateStep(){const cells=[[PL.x,PL.y,PL.z],...mobList().map(m=>[m.x,m.y,m.z])];S.plates=S.plates||{};const now={};
 for(const [x,y,z] of cells){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),b=getB(X,Y,Z);if(BD[b]&&BD[b].shape==='plate')now[X+','+Y+','+Z]=1}
 for(const k of Object.keys(now))if(!S.plates[k]){const [x,y,z]=k.split(',').map(Number),b=getB(x,y,z);ed(x,y,z,BD[b].base+1);powerAround(x,y,z,true)}
 for(const k of Object.keys(S.plates))if(!now[k]){const [x,y,z]=k.split(',').map(Number),b=getB(x,y,z);if(BD[b]&&BD[b].shape==='plate'){ed(x,y,z,BD[b].base);powerAround(x,y,z,false)}}S.plates=now}
// ---------- 물 · 용암 ----------
const isW=b=>BD[b]&&BD[b].fluid==='w',isL=b=>BD[b]&&BD[b].fluid==='l';
const soft=b=>!b||CROSS.has(b)||(BD[b]&&(BD[b].shape==='carpet'||BD[b].shape==='plate'||BD[b].shape==='button'||BD[b].shape==='lever'));
function flowQ(x,y,z,dl){if(MP.on&&!MP.host)return;for(const [a,b,c] of [[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const X=x+a,Y=y+b,Z=z+c;const bt=getB(X,Y,Z);if(BD[bt]&&(BD[bt].fluid||/_powder$/.test(BD[bt].d||'')))S.flowQ.push([X,Y,Z,dl??(isL(bt)?1.5:.3)])}}
function fluidSet(x,y,z,nb){const old=getB(x,y,z);if(CROSS.has(old)){const it=Object.keys(ITEM).find(k=>ITEM[k].b===old);if(it)dropAt(it,1,x,y,z)}edit(x,y,z,nb)}
function flowStep(dt){if(!S.flowQ.length)return;const q=S.flowQ;S.flowQ=[];const done=new Set();let n=0;
 for(const e of q){e[3]-=dt;if(e[3]>0||n>60){S.flowQ.push(e);continue}const [x,y,z]=e,k=x+','+y+','+z;if(done.has(k))continue;done.add(k);n++;const b=getB(x,y,z),d=BD[b];if(!d)continue;
  if(/_powder$/.test(d.d||'')){if(DIRS.some(([a,c])=>isW(getB(x+a,y,z+c)))||isW(getB(x,y+1,z)))edit(x,y,z,ITEM[d.d.replace('_powder','_concrete')].b);continue}
  if(!d.fluid)continue;const W=d.fluid==='w',FL=W?WATER:LAVA,step=W?1:2;
  // 물과 용암이 만나면
  const other=[[1,0,0],[-1,0,0],[0,1,0],[0,0,1],[0,0,-1],[0,-1,0]].map(([a,b2,c])=>[x+a,y+b2,z+c]);
  if(!W&&other.some(([X,Y,Z])=>isW(getB(X,Y,Z)))){edit(x,y,z,d.lv===0?B.OBSIDIAN:B.COBBLE);burst(x+.5,y+.6,z+.5,B.COBBLE);continue}
  if(W){let hit=false;for(const [X,Y,Z] of other){const ob=getB(X,Y,Z);if(isL(ob)){edit(X,Y,Z,BD[ob].lv===0?B.OBSIDIAN:(Y<y?B.STONE:B.COBBLE));hit=true}}if(hit)continue}
  // 원천이 아닌 물은 이어져 있어야 남아요
  if(d.lv>0){let best=8;const up=getB(x,y+1,z);if(BD[up]&&BD[up].fluid===d.fluid)best=1;for(const [a,c] of DIRS){const nb=getB(x+a,y,z+c);if(BD[nb]&&BD[nb].fluid===d.fluid)best=Math.min(best,BD[nb].lv+step)}
   if(W&&d.lv>0){let src=0;for(const [a,c] of DIRS){const nb=getB(x+a,y,z+c);if(isW(nb)&&BD[nb].lv===0)src++}if(src>=2&&solidB(getB(x,y-1,z)))best=0}
   if(best>=8){edit(x,y,z,0);flowQ(x,y,z);continue}if(best!==d.lv){edit(x,y,z,FL[best]);flowQ(x,y,z);continue}}
  const lvNow=BD[getB(x,y,z)].lv,below=getB(x,y-1,z);
  if(y>0&&(soft(below)||(BD[below]&&BD[below].fluid===d.fluid&&BD[below].lv>1))){if(soft(below)){fluidSet(x,y-1,z,FL[1]);flowQ(x,y-1,z)}continue}
  if(y>0&&BD[below]&&BD[below].fluid&&BD[below].fluid!==d.fluid){flowQ(x,y-1,z,.05);continue}
  const nl=lvNow+step;if(nl>=8)continue;for(const [a,c] of DIRS){const X=x+a,Z=z+c,nb=getB(X,y,Z);if(!inW(X,y,Z))continue;if(soft(nb)){fluidSet(X,y,Z,FL[nl]);flowQ(X,y,Z)}else if(BD[nb]&&BD[nb].fluid===d.fluid&&BD[nb].lv>nl){edit(X,y,Z,FL[nl]);flowQ(X,y,Z)}}}}
function inFluid(e,h){const b=getB(Math.floor(e.x),Math.floor(e.y+(h||.3)),Math.floor(e.z));return BD[b]&&BD[b].fluid||null}
// ---------- 양동이 · 낚싯대 · 부싯돌 ----------
function useBucket(cam){const k=held();const d=aimDir(cam),h=rayF(cam.eye,d,7);
 if(k==='bucket'){if(!h||!BD[getB(h.x,h.y,h.z)]||!BD[getB(h.x,h.y,h.z)].fluid){return false}const bt=getB(h.x,h.y,h.z);if(BD[bt].lv!==0){toast('흐르는 물은 담을 수 없어요. 원천을 눌러요');return true}
  ed(h.x,h.y,h.z,0);flowQ(h.x,h.y,h.z);takeInv('bucket',1,S.sel);addInv(isW(bt)?'water_bucket':'lava_bucket',1);return true}
 const r=ray(cam.eye,d,7);if(!r){toast('블록 옆을 눌러서 부어요');return true}const x=r.x+r.n[0],y=r.y+r.n[1],z=r.z+r.n[2],cur=getB(x,y,z);if(!soft(cur)&&!(BD[cur]&&BD[cur].fluid))return true;
 if(!canEdit())return true;fluidSet(x,y,z,k==='water_bucket'?B.WATER:B.LAVA);if(MP.on&&!MP.host)req(x,y,z,k==='water_bucket'?B.WATER:B.LAVA);flowQ(x,y,z,.1);if(!creative()){S.slots[S.sel]={k:'bucket',n:1};S.invV++}return true}
function rayF(o,d,max){let x=Math.floor(o[0]),y=Math.floor(o[1]),z=Math.floor(o[2]);for(let t=0;t<=max;t+=.1){const X=Math.floor(o[0]+d[0]*t),Y=Math.floor(o[1]+d[1]*t),Z=Math.floor(o[2]+d[2]*t);const b=getB(X,Y,Z);if(b&&t>.2)return{x:X,y:Y,z:Z,t,b}}return null}
function useRod(cam){const F=S.fish;if(F){S.fish=null;if(F.bite>0){const r=Math.random(),pool=r<.05?[['bow',1],['ebook',1],['saddle',1],['name_tag',1]]:r<.15?[['bowl',1],['leather',1],['string',1],['stick',1],['ink_sac',1],['bone',1]]:[['raw_fish',1],['raw_fish',1],['raw_fish',1],['raw_salmon',1],['pufferfish',1],['clownfish',1]];
   const [k,n]=pool[Math.floor(Math.random()*pool.length)];if(k==='ebook'){const es=Object.keys(ENCH),e=es[Math.floor(Math.random()*es.length)];spawnDrop('ebook',1,F.x,F.y+.5,F.z,(PL.x-F.x)*1.2,5,(PL.z-F.z)*1.2,null,0,{[e]:1})}else spawnDrop(k,n,F.x,F.y+.5,F.z,(PL.x-F.x)*1.2,5,(PL.z-F.z)*1.2);addXp(1+Math.floor(Math.random()*3));floatT(F.x,F.y+1,F.z,'낚았다!','#ffe08a')}wearTool();return}
 const d=aimDir(cam),h=rayF(cam.eye,d,14);if(!h||!isW(h.b)){toast('낚싯대는 물을 향해 던져요');return}S.fish={x:h.x+.5,y:h.y+.9,z:h.z+.5,t:4+Math.random()*12,bite:0}}
function fishStep(dt){const F=S.fish;if(!F)return;if(Math.hypot(F.x-PL.x,F.z-PL.z)>18||!isW(getB(Math.floor(F.x),Math.floor(F.y-.5),Math.floor(F.z)))){S.fish=null;return}
 if(F.bite>0){F.bite-=dt;if(F.bite<=0){F.t=4+Math.random()*10}}else{F.t-=dt;if(F.t<=0){F.bite=1.2;for(let i=0;i<6;i++)S.parts.push({x:F.x,y:F.y,z:F.z,vx:(Math.random()-.5)*2,vy:2,vz:(Math.random()-.5)*2,t:0,c:'#cfe8ff'})}}}
function useFlint(cam){const r=ray(cam.eye,aimDir(cam),6);if(!r)return;const bt=getB(r.x,r.y,r.z);if(bt===B.OBSIDIAN&&tryLightPortal(r)){wearTool();return}if(bt===B.TNT){primeTNT(r.x,r.y,r.z);wearTool();return}toast('부싯돌과 부시로 TNT에 불을 붙일 수 있어요');}
// ---------- TNT ----------
function primeTNT(x,y,z){if(getB(x,y,z)!==B.TNT)return;ed(x,y,z,0);S.tnt.push({x:x+.5,y,z:z+.5,t:3.5,vy:2})}
function tntStep(dt){for(const T of S.tnt){T.t-=dt;T.vy-=20*dt;const ny=T.y+T.vy*dt;if(solidB(getB(Math.floor(T.x),Math.floor(ny),Math.floor(T.z)))){T.vy=0;T.y=Math.floor(ny)+1}else T.y=ny;
  if(T.t<=0){T.gone=true;boomEffect(T.x,T.y,T.z);const cx=Math.floor(T.x),cy=Math.floor(T.y),cz=Math.floor(T.z);for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){if(a*a+b*b+c*c>9.5)continue;const X=cx+a,Y=cy+b,Z=cz+c;if(X===CX&&Y===CY&&Z===CZ)continue;const bt=getB(X,Y,Z);if(!bt||bt===B.OBSIDIAN||bt===B.BEDROCK||BD[bt].fluid||BD[bt].unb)continue;
    if(bt===B.TNT){primeTNT(X,Y,Z);S.tnt[S.tnt.length-1].t=.3+Math.random()*.6;continue}if(Math.random()<.3&&BD[bt].d&&ITEM[BD[bt].d])dropAt(BD[bt].d,1,X,Y,Z);ed(X,Y,Z,0)}
   for(const m of mobList()){const dd=Math.hypot(m.x-T.x,m.y-T.y,m.z-T.z);if(dd<6&&(!MP.on||MP.host))hitMob(m,Math.round((1-dd/6)*20),(m.x-T.x)/dd||0,(m.z-T.z)/dd||0,'tnt')}}}
 S.tnt=S.tnt.filter(t=>!t.gone)}
const TNT_MESH=v=>{G.Vox.box(v,-.5,0,-.5,.5,1,.5,'#d23a3a');G.Vox.box(v,-.51,.35,-.51,.51,.65,.51,'#f4f0e6')};
// ---------- 던지기: 눈덩이 · 달걀 · 엔더 진주 · 엔더의 눈 ----------
function throwIt(k,cam){const d=aimDir(cam);if(!creative())takeInv(k,1,S.sel);const sp=k==='ender_eye'?8:/^splash_/.test(k)?14:20;shootArrow({x:PL.x+d[0]*.5,y:PL.y+.9+d[1]*.5,z:PL.z+d[2]*.5,vx:d[0]*sp,vy:d[1]*sp+(k==='ender_eye'?5:1),vz:d[2]*sp,own:'p',dmg:0,kb:k==='snowball'?.6:.3,pick:false,thr:k});exhaust(.05)}
function thrLand(a,m){const k=a.thr;a.gone=true;for(let i=0;i<6;i++)S.parts.push({x:a.x,y:a.y,z:a.z,vx:(Math.random()-.5)*3,vy:1+Math.random()*2,vz:(Math.random()-.5)*3,t:0,c:ITEM[k].c});
 if(k==='egg'&&Math.random()<.125&&(!MP.on||MP.host))S.mobs.push(newMob('chicken',a.x,a.y,a.z));
 if(k==='ender_pearl'&&!S.dead){Object.assign(PL,{x:a.x,y:Math.max(a.y,Math.floor(a.y)+(solidB(getB(Math.floor(a.x),Math.floor(a.y),Math.floor(a.z)))?1:0)),z:a.z,vy:0});if(boxHit(PL.x,PL.y,PL.z))PL.y=Math.floor(PL.y)+1;PL.peak=PL.y;S.hurtT=0;hurt(5,'fall');floatT(PL.x,PL.y+1.4,PL.z,'순간이동!','#3aa86a')}
 if(/^splash_/.test(k))splashAt(k,a.x,a.y,a.z);if(k==='xp_bottle')addXp(3+Math.floor(Math.random()*8),a.x,a.y+1,a.z);
 if(k==='ender_eye'&&Math.random()<.8)spawnDrop('ender_eye',1,a.x,a.y+.3,a.z,0,2,0)}
// ---------- 농작물 · 나무 ----------
const PLANT={};for(const [nm,c] of Object.entries(CROPS))PLANT[c.seed]=nm;
function cropDrops(b){const d=BD[b];if(!d||!d.crop)return POP[b]||[];const ripe=d.st===3,r=n=>Math.floor(Math.random()*(n+1));
 switch(d.crop){case'wheat':return ripe?[['wheat',1],['seeds',r(3)]]:[['seeds',1]];case'carrot':return[['carrot',ripe?1+r(3):1]];case'potato':return ripe?[['potato',1+r(3)],...(Math.random()<.02?[['poison_potato',1]]:[])]:[['potato',1]];
  case'beet':return ripe?[['beetroot',1],['beet_seeds',1+r(2)]]:[['beet_seeds',1]];case'wart':return[['nether_wart',ripe?2+r(2):1]];case'pstem':return[['pumpkin_seeds',r(1)]];case'mstem':return[['melon_seeds',r(1)]]}return[]}
function cropGrow(x,y,z,b,force){const d=BD[b],C=CROPS[d.crop];if(!C)return;if(d.st<3){const soil=getB(x,y-1,z);if(!force&&C.soil&&soil!==C.soil)return;ed(x,y,z,C.ids[Math.min(3,d.st+(force?1+Math.floor(Math.random()*2):1))]);return}
 if((d.crop==='pstem'||d.crop==='mstem')&&!force){const [a,c]=DIRS[Math.floor(Math.random()*4)],X=x+a,Z=z+c;if(!getB(X,y,Z)&&[B.DIRT,B.GRASS,B.FARM].includes(getB(X,y-1,Z)))ed(X,y,Z,d.crop==='pstem'?B.PUMPKIN:B.MELON)}}
const TREE={oak:{h:[4,6],lv:B.LEAVES,lg:B.LOG},birch:{h:[5,7]},spruce:{h:[6,8],cone:1},jungle:{h:[7,10]},acacia:{h:[4,6],flat:1},dark_oak:{h:[5,7],wide:1}};
function growTreeT(x,y,z,type){const T=TREE[type]||TREE.oak,W=WOOD[type]||WOOD.oak,lg=W.log,lv=W.leaves,h=T.h[0]+Math.floor(Math.random()*(T.h[1]-T.h[0]+1));for(let i=1;i<=h+1;i++){const b=getB(x,y+i,z);if(b&&!BD[b].leaf)return false}
 for(let i=0;i<h;i++)ed(x,y+i,z,lg);const L=(X,Y,Z)=>{if(inW(X,Y,Z)&&!getB(X,Y,Z))ed(X,Y,Z,lv)};
 if(T.cone){for(let dy=2;dy<=h;dy++){const r=dy>=h-1?(dy===h?0:1):((h-dy)%2?1:2);for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)if(Math.abs(a)+Math.abs(c)<=r+ (r>1?1:0))L(x+a,y+dy,z+c)}L(x,y+h,z)}
 else{const R=T.wide?3:T.flat?3:2,lo=T.flat?h-1:h-2,hi=T.flat?h:h+1;for(let dy=lo;dy<=hi;dy++){const r=dy>=h?R-1:R;for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){if(Math.abs(a)===r&&Math.abs(c)===r&&(dy>=h||Math.random()<.5))continue;L(x+a,y+dy,z+c)}}}
 if(type==='jungle'&&Math.random()<.5)for(let i=1;i<h-1;i++)if(Math.random()<.3){const [a,c]=DIRS[Math.floor(Math.random()*4)];if(!getB(x+a,y+i,z+c))ed(x+a,y+i,z+c,B.VINE+DIRS.findIndex(q=>q[0]===-a&&q[1]===-c))}return true}
const SAP_TYPE=b=>{for(const [w,W] of Object.entries(WOOD))if(W.sapling===b)return w;return null};
const LEAF_TYPE=b=>{for(const [w,W] of Object.entries(WOOD))if(W.leaves===b)return w;return null};
// ---------- 몸에 닿는 블록: 선인장 · 거미줄 · 영혼 모래 · 마그마 · 슬라임 · 사다리 ----------
function touchStep(dt){if(S.dead)return{};const X=Math.floor(PL.x),Y=Math.floor(PL.y),Z=Math.floor(PL.z),r={};
 for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)for(let b=0;b<=1;b++){const bt=getB(X+a,Y+b,Z+c);if(bt===B.CACTUS&&Math.abs(PL.x-(X+a+.5))<.5+HW+.03&&Math.abs(PL.z-(Z+c+.5))<.5+HW+.03&&PL.y<Y+b+1&&PL.y+PH>Y+b){r.cactus=1}}
 const inC=(dy)=>getB(X,Math.floor(PL.y+dy),Z);
 const wet=dy=>{const Yc=Math.floor(PL.y+dy),b=getB(X,Yc,Z),d=BD[b];return d&&d.fluid&&PL.y+dy<Yc+fluidH(b,X,Yc,Z)?d.fluid:null};
 for(const dy of [.1,.7]){const b=inC(dy),d=BD[b];if(b===B.COBWEB)r.web=1;if(d&&d.shape==='ladder')r.ladder=1;const f=wet(dy);if(f)r[f==='w'?'water':'lava']=1}
 if(wet(.75)==='w')r.headWater=1;const under=getB(X,Math.floor(PL.y-.05),Z);if(under===B.SOUL_SAND)r.slow=1;if(under===B.MAGMA)r.magma=1;if(under===B.SLIME_BLOCK)r.slime=1;if(under===B.ICE||under===B.PACKED_ICE)r.ice=1;return r}
// ---------- 나침반 · 시계 · 지도 ----------
let mapCv=null,mapT=0;const blkCol={};function bcol(b){if(blkCol[b])return blkCol[b];const d=BD[b];if(!d||!atlasCv)return'#000';const t=d.t,c=atlasCv.getContext('2d').getImageData((t%AT)*16+8,Math.floor(t/AT)*16+8,1,1).data;return blkCol[b]=c[3]?`rgb(${c[0]},${c[1]},${c[2]})`:'#4aa845'}
function drawTools(x){const k=held(),it=k&&ITEM[k];if(!it||!it.hud)return;const R=34,cx=VW-R-14,cy=(window.__sat||0)+150;x.save();
 if(it.hud==='compass'){x.fillStyle='#2a2838';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.strokeStyle='#c8c8d0';x.lineWidth=3;x.stroke();const a=Math.atan2(CX+.5-PL.x,CZ+.5-PL.z)-PL.yaw;x.translate(cx,cy);x.rotate(-a);x.fillStyle='#ff3a3a';x.beginPath();x.moveTo(0,-R+6);x.lineTo(6,0);x.lineTo(-6,0);x.fill();x.fillStyle='#e8e8f0';x.beginPath();x.moveTo(0,R-6);x.lineTo(6,0);x.lineTo(-6,0);x.fill();x.restore();x.fillStyle='#fff';x.font='700 10px Galmuri11,sans-serif';x.textAlign='center';x.fillText('원블록 방향',cx,cy+R+12);return}
 if(it.hud==='clock'){const ph=(S.t/S.set.day)%1;x.fillStyle='#ffd23f';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.beginPath();x.arc(cx,cy,R-5,0,7);x.clip();x.translate(cx,cy);x.rotate(-ph*Math.PI*2);x.fillStyle='#7ec8ff';x.fillRect(-R,-R,2*R,R);x.fillStyle='#1a1a4a';x.fillRect(-R,0,2*R,R);x.fillStyle='#ffe05a';x.beginPath();x.arc(0,-R*.55,7,0,7);x.fill();x.fillStyle='#e8e8ff';x.beginPath();x.arc(0,R*.55,6,0,7);x.fill();x.restore();x.fillStyle='#fff';x.font='700 10px Galmuri11,sans-serif';x.textAlign='center';x.fillText(skyCol().night?'밤':'낮',cx,cy+R+12);return}
 if(it.hud==='map'){if(!mapCv||performance.now()-mapT>1000){mapT=performance.now();mapCv=mapCv||document.createElement('canvas');mapCv.width=mapCv.height=WX;const m=mapCv.getContext('2d');m.fillStyle='#1c2a4a';m.fillRect(0,0,WX,WZ);for(let X=0;X<WX;X++)for(let Z=0;Z<WZ;Z++){for(let Y=WY-1;Y>=0;Y--){const b=world[idx(X,Y,Z)];if(b){m.fillStyle=bcol(b);m.fillRect(X,Z,1,1);break}}}}
  const S2=128,mx=VW-S2-12,my=(window.__sat||0)+100;x.imageSmoothingEnabled=false;x.fillStyle='#e8dcb8';x.fillRect(mx-6,my-6,S2+12,S2+12);x.drawImage(mapCv,mx,my,S2,S2);const px=mx+PL.x/WX*S2,pz=my+PL.z/WZ*S2;x.translate(px,pz);x.rotate(-PL.yaw+Math.PI);x.fillStyle='#ffffff';x.beginPath();x.moveTo(0,-6);x.lineTo(4,4);x.lineTo(-4,4);x.fill();x.restore();return}x.restore()}
