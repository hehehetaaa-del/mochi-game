
// ================= 붉은 가루 회로 (레드스톤) · 피스톤 · 발사기 · 투입기 · 호퍼 · 관찰자 · 햇빛 감지기 · 레일과 광산 수레 · 보트 =================
const FD=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0],[0,1,0],[0,-1,0]],OPP=[2,3,0,1,5,4],FACEOF=[4,0,5,1,2,3];
const boxF=(q,f)=>f<4?rotB(q,f):f===4?[q[0],q[2],q[1],q[3],q[5],q[4]]:[q[0],1-q[5],q[1],q[3],1-q[2],q[4]];
const rsK=(x,y,z)=>x+','+y+','+z;
const T_STONE=3;
const tRS={dust:tl(PT.dust('#ff2a2a')),stick:tl(PT.flat('#8a5a2b')),on:tl(PT.flat('#ff3a2a')),off:tl(PT.flat('#5a1a1a')),
 rep:tl((px,py)=>(px===7||px===8)&&py>2&&py<13?'#c81010':(py===3&&px>4&&px<11)||(py===4&&px>5&&px<10)?'#c81010':'#a8a8b0'),
 lampOn:tl((px,py,P)=>(px+py)%4===0?'#ffe08a':P.pick(['#ffc84a','#ffb830','#ffd860'])),lampOff:tl((px,py,P)=>(px+py)%4===0?'#6a3a1a':P.pick(['#8a5a2a','#7a4a20'])),
 pFace:tl(PT.plank('#c08a50')),pSticky:tl((px,py,P)=>px>2&&px<13&&py>2&&py<13?P.pick(['#6ad850','#5fc84a']):PT.plank('#c08a50')(px,py,P)),pSide:tl((px,py,P)=>py<4?PT.plank('#c08a50')(px,py,P):PT.cobble('#8d93a0')(px,py,P)),
 pBack:tl((px,py,P)=>(px>5&&px<10&&py>5&&py<10)?'#5a5a62':PT.cobble('#8d93a0')(px,py,P)),pIn:tl((px,py,P)=>(px>5&&px<10&&py>5&&py<10)?'#c08a50':PT.cobble('#8d93a0')(px,py,P)),
 dispF:tl((px,py,P)=>(px>4&&px<11&&py>4&&py<11)?((px-7.5)**2+(py-7.5)**2<5?'#1a1a1a':'#5a5a62'):PT.cobble('#8d93a0')(px,py,P)),dropF:tl((px,py,P)=>(px>5&&px<10&&py>6&&py<9)?'#1a1a1a':PT.cobble('#8d93a0')(px,py,P)),
 cob:tl(PT.cobble('#8d93a0')),hop:tl((px,py)=>(px<2||px>13||py<2||py>13)?'#4a4a52':(px+py)%5===0?'#3a3a42':'#5a5a62'),
 obsF:tl((px,py)=>(py>4&&py<11&&(px===4||px===11||(px>4&&px<11&&(py===5||py===10))))?'#1a1a1a':(px>5&&px<10&&py>5&&py<10)?'#8a8a92':'#5a5a62'),obsB:tl((px,py)=>(px>5&&px<10&&py>5&&py<10)?'#c81010':'#5a5a62'),obsS:tl((px,py)=>py%4===0?'#3a3a42':'#6a6a72'),
 day:tl((px,py)=>(px%5===0||py%5===0)?'#c08a50':'#b8d8ff'),railZ:tl((px,py)=>(px===3||px===12)?'#9a9aa2':(py%4===1)?'#8a5a2b':null),railX:tl((px,py)=>(py===3||py===12)?'#9a9aa2':(px%4===1)?'#8a5a2b':null),
 prailZ:tl((px,py)=>(px===3||px===12)?'#ffd23f':(py%4===1)?'#8a5a2b':(px>6&&px<9)?'#c81010':null),prailX:tl((px,py)=>(py===3||py===12)?'#ffd23f':(px%4===1)?'#8a5a2b':(py>6&&py<9)?'#c81010':null)};
const RSMAT=(t,s,b,h)=>({t,s:s??t,b:b??t,h:h??1.5});
const RS={};
RS.dust=defShape('rs_dust','붉은 가루','dust',RSMAT(tRS.dust,tRS.dust,tRS.dust,.05),{pass:1,x:{rs:1,rsc:1,d:'redstone'}});delete ITEM.rs_dust;ITEM.redstone.b=RS.dust;for(let i=RS.dust;i<RS.dust+1;i++)BD[i].d='redstone';
RS.torch=defShape('rs_torch','붉은 횃불','rtorch',RSMAT(tRS.on,tRS.stick,tRS.stick,.05),{pass:1,x:{rs:1,rsc:1}});
RS.rep=defShape('repeater','반복기','repeater',RSMAT(tRS.rep,tRS.cob,tRS.cob,.05),{n:4,x:{rs:1,rsc:1}});
RS.lamp=ITEM.redstone_lamp.b;Object.assign(BD[RS.lamp],{shape:'lamp',rs:1,rsc:1});
RS.rblock=ITEM.redstone_block.b;BD[RS.rblock].rsc=1;
for(const k of ['lever','stone_button','wood_button','stone_plate','wood_plate'])for(let i=0;i<2;i++)BD[ITEM[k].b+i].rsc=1;
for(const k of Object.keys(ITEM))if(/_door$|_gate$|trapdoor$/.test(k)){const d=BD[ITEM[k].b];const n=d.shape==='door'?16:d.shape==='gate'?4:2;for(let i=0;i<n;i++)BD[ITEM[k].b+i].rsc=1}
for(const k of ['tnt','note_block'])BD[ITEM[k].b].rsc=1;
RS.piston=defShape('piston','피스톤','piston',RSMAT(tRS.pFace,tRS.pSide,tRS.pBack),{n:12,tool:'pick',x:{rs:1,rsc:1}});
RS.sticky=defShape('sticky_piston','끈끈이 피스톤','piston',RSMAT(tRS.pSticky,tRS.pSide,tRS.pBack),{n:12,tool:'pick',x:{rs:1,rsc:1,sticky:1}});
RS.head=defShape('piston_head','피스톤 머리','phead',RSMAT(tRS.pFace,tRS.pFace,tRS.pFace),{n:12,tool:'pick',x:{rs:1,d:null}});delete ITEM.piston_head;
RS.disp=defShape('dispenser','발사기','disp',RSMAT(tRS.dispF,tRS.cob,tRS.cob,3.5),{n:6,tool:'pick',need:1,x:{rs:1,rsc:1}});
RS.drop=defShape('dropper','투입기','disp',RSMAT(tRS.dropF,tRS.cob,tRS.cob,3.5),{n:6,tool:'pick',need:1,x:{rs:1,rsc:1,dropper:1}});
RS.hop=defShape('hopper','호퍼','hopper',RSMAT(tRS.hop,tRS.hop,tRS.hop,3),{n:5,tool:'pick',need:1,x:{rs:1,rsc:1}});
RS.obs=defShape('observer','관찰자','observer',RSMAT(tRS.obsF,tRS.obsS,tRS.obsB,3.5),{n:6,tool:'pick',need:1,x:{rs:1,rsc:1}});
RS.day=defShape('daylight','햇빛 감지기','daylight',RSMAT(tRS.day,tl(PT.plank('#c08a50')),tl(PT.plank('#c08a50')),.2),{tool:'axe',x:{rs:1,rsc:1}});
RS.rail=defShape('rail','레일','rail',RSMAT(tRS.railZ,tRS.railZ,tRS.railZ,.7),{pass:1,tool:'pick',x:{rs:1}});
RS.prail=defShape('powered_rail','전동 레일','rail',RSMAT(tRS.prailZ,tRS.prailZ,tRS.prailZ,.7),{pass:1,tool:'pick',x:{rs:1,rsc:1,pw:1}});
IT('minecart','광산 수레','#8a8a92',{ent:'cart'});IT('boat','보트','#a0703c',{ent:'boat'});
for(const [k] of [['piston'],['sticky_piston'],['dispenser'],['dropper'],['hopper'],['observer'],['repeater']])FUEL[k]=0;for(const k of ['piston','sticky_piston','dispenser','dropper','hopper','observer','repeater'])delete FUEL[k];
R('rs_torch_i',1,['R','S'],{R:'redstone',S:'stick'});RCP[RCP.length-1].o='rs_torch';
R('repeater',1,['TRT','SSS'],{T:'rs_torch',R:'redstone',S:'stone'});R('piston',1,['PPP','CIC','CRC'],{P:'planks4',C:'cobble',I:'iron',R:'redstone'});R('sticky_piston',1,['S','P'],{S:'slimeball',P:'piston'});
R('dispenser',1,['CCC','CBC','CRC'],{C:'cobble',B:'bow',R:'redstone'});R('dropper',1,['CCC','C.C','CRC'],{C:'cobble',R:'redstone'});R('hopper',1,['I.I','ICI','.I.'],{I:'iron',C:'store'});
R('observer',1,['CCC','RRQ','CCC'],{C:'cobble',R:'redstone',Q:'quartz'});R('daylight',1,['GGG','QQQ','WWW'],{G:'glass',Q:'quartz',W:'wslab'});R('rail',16,['I.I','ISI','I.I'],{I:'iron',S:'stick'});R('powered_rail',6,['G.G','GSG','GRG'],{G:'gold',S:'stick',R:'redstone'});
R('minecart',1,['I.I','III'],{I:'iron'});R('boat',1,['P.P','PPP'],{P:'planks4'});
for(const r of RCP)if(!r.size)prepR(r);
// ---------- 모양 ----------
const isRail=b=>BD[b]&&BD[b].shape==='rail';
function railAxis(x,y,z){const ax=isRail(getB(x+1,y,z))||isRail(getB(x-1,y,z)),az=isRail(getB(x,y,z+1))||isRail(getB(x,y,z-1));return ax&&!az?'x':'z'}
function rsBoxes(b,d,x,y,z,col){const st=d.st|0;switch(d.shape){
 case 'dust':return[[0,0,0,1,.0625,1]];case 'rail':return[[0,0,0,1,.0625,1]];
 case 'rtorch':return col?[]:[[.4375,0,.4375,.5625,.6,.5625]];
 case 'repeater':case 'comparator':return[[0,0,0,1,.125,1]];
 case 'daylight':return[[0,0,0,1,.375,1]];
 case 'hopper':return col?FULL:[[0,.625,0,1,1,1],[.25,.25,.25,.75,.625,.75],st===0?[.375,0,.375,.625,.25,.625]:boxF([.375,.25,.75,.625,.5,1],st-1)];
 case 'piston':return st&1?[boxF([0,0,0,1,1,.75],st>>1)]:FULL;
 case 'phead':{const f=st%6;return col?[boxF([0,0,.75,1,1,1],f)]:[boxF([0,0,.75,1,1,1],f),boxF([.375,.375,-.25,.625,.625,.75],f)]}
 case 'lamp':case 'disp':case 'observer':return FULL}return null}
function rsEmit(v,b,d,x,y,z){const k=rsK(x,y,z),st=d.st|0;
 if(d.shape==='dust'){const L=(S.rsDust&&S.rsDust[k])|0;emitBox(v,x,y,z,[0,0,0,1,.0625,1],d,false,f=>f!==2,.35+.75*L/15);return true}
 if(d.shape==='rail'){const ax=railAxis(x,y,z),t=d.pw?(ax==='x'?tRS.prailX:tRS.prailZ):(ax==='x'?tRS.railX:tRS.railZ),on=d.pw&&S.rsCon&&S.rsCon[k];emitBox(v,x,y,z,[0,0,0,1,.0625,1],{...d,t,s:t,b:t},false,f=>f!==2,on?1.25:null);return true}
 if(d.shape==='rtorch'){const on=!(S.rsOff&&S.rsOff[k]);emitBox(v,x,y,z,[.4375,0,.4375,.5625,.55,.5625],{...d,t:tRS.stick,s:tRS.stick,b:tRS.stick},false,null);emitBox(v,x,y,z,[.40,.55,.40,.6,.72,.6],{...d,t:on?tRS.on:tRS.off,s:on?tRS.on:tRS.off,b:on?tRS.on:tRS.off},on,null);return true}
 if(d.shape==='repeater'||d.shape==='comparator'){const on=d.shape==='comparator'?(S.rsCmp&&S.rsCmp[k]>0):S.rsRep&&S.rsRep[k];emitBox(v,x,y,z,[0,0,0,1,.125,1],d,false,null);const tt=on?tRS.on:tRS.off,dd={...d,t:tt,s:tt,b:tt};emitBox(v,x,y,z,rotB([.4375,.125,.6,.5625,.4,.75],st),dd,on,null);emitBox(v,x,y,z,rotB([.4375,.125,.25,.5625,.4,.4],st),dd,on,null);return true}
 if(d.shape==='lamp'){const on=S.rsCon&&S.rsCon[k],t=on?tRS.lampOn:tRS.lampOff;emitBox(v,x,y,z,[0,0,0,1,1,1],{...d,t,s:t,b:t},on,f=>{const n=FACES[f][0];return opq(getB(x+n[0],y+n[1],z+n[2]))});return true}
 if(d.shape==='piston'){const f=st>>1,ext=st&1,faces=new Array(6).fill(d.s);faces[FACEOF[f]]=ext?tRS.pIn:d.t;faces[FACEOF[OPP[f]]]=d.b;emitBox(v,x,y,z,ext?boxF([0,0,0,1,1,.75],f):[0,0,0,1,1,1],{...d,faces},false,null);return true}
 if(d.shape==='phead'){const f=st%6,sticky=st>=6,faces=new Array(6).fill(tRS.pFace);faces[FACEOF[f]]=sticky?tRS.pSticky:tRS.pFace;emitBox(v,x,y,z,boxF([0,0,.75,1,1,1],f),{...d,faces},false,null);emitBox(v,x,y,z,boxF([.375,.375,-.25,.625,.625,.75],f),{...d,t:tRS.pFace,s:tRS.pFace,b:tRS.pFace},false,null);return true}
 if(d.shape==='disp'||d.shape==='observer'){const f=st,faces=new Array(6).fill(d.s);faces[FACEOF[f]]=d.t;faces[FACEOF[OPP[f]]]=d.shape==='observer'?(S.rsObs&&S.rsObs[k]>0?tRS.on:d.b):d.s;if(d.shape==='disp'){faces[2]=f>=4&&f===4?d.t:tRS.cob}emitBox(v,x,y,z,[0,0,0,1,1,1],{...d,faces},false,f2=>{const n=FACES[f2][0];return opq(getB(x+n[0],y+n[1],z+n[2]))});return true}
 return false}
// ---------- 놓는 방향 ----------
function rsPlaceId(it,tg){const d=BD[it.b];if(!d||!d.rs)return null;const look=PL.pitch<-.8?4:PL.pitch>.8?5:(faceIdx()+2)%4;
 if(d.shape==='piston')return it.b+look*2;if(d.shape==='disp'||d.shape==='observer')return it.b+look;if(d.shape==='repeater'||d.shape==='comparator')return it.b+faceIdx();
 if(d.shape==='hopper'){const n=tg.block.n;if(n[1]!==0)return it.b;const f=DIRS.findIndex(q=>q[0]===-n[0]&&q[1]===-n[2]);return it.b+1+f}return null}
// ---------- 회로 계산 ----------
function rsDirty(dl){if(!S)return;S.rsT=Math.min(S.rsT??9,dl??0)}
function rsMark(x,y,z,b){if(!S.rsSet)S.rsSet={};const k=rsK(x,y,z);if(BD[b]&&BD[b].rsc)S.rsSet[k]=1;else if(S.rsSet[k]){delete S.rsSet[k];if(S.rsCon)delete S.rsCon[k]}
 for(let i=0;i<6;i++){const [a,c,e]=FD[i],X=x+a,Y=y+c,Z=z+e,nb=getB(X,Y,Z),d=BD[nb];if(d&&d.shape==='observer'&&OPP[d.st]===i){S.rsObs[rsK(X,Y,Z)]=.15;rsDirty()}}
 if(BD[b]&&(BD[b].rsc||BD[b].rs))rsDirty();else for(let i=0;i<6;i++){const [a,c,e]=FD[i];if(S.rsSet[rsK(x+a,y+c,z+e)]){rsDirty();break}}}
const solidAt=(x,y,z)=>opq(getB(x,y,z));
function rsCompute(){const comps=[];for(const k of Object.keys(S.rsSet)){const [x,y,z]=k.split(',').map(Number),b=getB(x,y,z),d=BD[b];if(!d||!d.rsc){delete S.rsSet[k];continue}comps.push([x,y,z,b,d,k])}
 const emit=new Set(),tEmit=new Set(),strong=new Set(),weak=new Set(),front=new Map();S.rsCmp=S.rsCmp||{};let changed=false;
 for(const [x,y,z,b,d,k] of comps){const sh=d.shape,st=d.st|0;
  if((sh==='lever'||sh==='button'||sh==='plate')&&st){emit.add(k);strong.add(rsK(x,y-1,z))}
  else if(b===RS.rblock)emit.add(k);
  else if(sh==='rtorch'&&!S.rsOff[k]){tEmit.add(k);strong.add(rsK(x,y+1,z))}
  else if(sh==='comparator'&&S.rsCmp[k]>0){const [a,,c]=FD[st];front.set(rsK(x+a,y,z+c),S.rsCmp[k]);if(solidAt(x+a,y,z+c))strong.add(rsK(x+a,y,z+c))}
  else if(sh==='repeater'&&S.rsRep[k]){const [a,,c]=FD[st];front.set(rsK(x+a,y,z+c),15);if(solidAt(x+a,y,z+c))strong.add(rsK(x+a,y,z+c))}
  else if(sh==='observer'&&S.rsObs[k]>0){const [a,c,e]=FD[OPP[st]];front.set(rsK(x+a,y+c,z+e),15);if(solidAt(x+a,y+c,z+e))strong.add(rsK(x+a,y+c,z+e))}
  else if(sh==='daylight'&&!skyCol().night)emit.add(k)}
 for(const k of [...strong]){const [x,y,z]=k.split(',').map(Number);if(!solidAt(x,y,z))strong.delete(k)}
 const near=(x,y,z,fn)=>{for(let i=0;i<6;i++){const [a,c,e]=FD[i];if(fn(rsK(x+a,y+c,z+e),i))return true}return false};
 const dust={},q=[];for(const [x,y,z,b,d,k] of comps)if(d.shape==='dust'){const src=near(x,y,z,(n,i)=>emit.has(n)||tEmit.has(n)||strong.has(n)),L0=src?15:(front.get(k)|0);if(L0){dust[k]=L0;q.push([x,y,z,L0])}}
 while(q.length){const [x,y,z,L]=q.shift();if(L<=1)continue;for(const [a,c] of DIRS)for(const dy of [0,1,-1]){const X=x+a,Y=y+dy,Z=z+c,nb=getB(X,Y,Z);if(!BD[nb]||BD[nb].shape!=='dust')continue;if(dy===1&&solidAt(x,y+1,z))continue;if(dy===-1&&solidAt(X,y,Z))continue;const k2=rsK(X,Y,Z);if((dust[k2]|0)>=L-1)continue;dust[k2]=L-1;q.push([X,Y,Z,L-1])}}
 const isC=(X,Y,Z)=>{const d=BD[getB(X,Y,Z)];return d&&(d.shape==='dust'||(d.rsc&&d.shape!=='door'&&d.shape!=='gate'&&d.shape!=='trapdoor'))};
 for(const [k,L] of Object.entries(dust))if(L>0){const [x,y,z]=k.split(',').map(Number);if(solidAt(x,y-1,z))weak.add(rsK(x,y-1,z));
  const con=DIRS.map(([a,c])=>isC(x+a,y,z+c));for(let i=0;i<4;i++){const [a,c]=DIRS[i];if(!solidAt(x+a,y,z+c))continue;if(con[(i+1)%4]||con[(i+3)%4])continue;weak.add(rsK(x+a,y,z+c))}}
 const blockPow=k=>strong.has(k)||weak.has(k);
 const powered=(x,y,z,k)=>front.has(k)||near(x,y,z,(n,i)=>emit.has(n)||(tEmit.has(n)&&i!==4)||(dust[n]|0)>0||blockPow(n));
 // 붉은 횃불과 반복기는 조금 늦게 바뀌어요
 const nOff={},nRep={},nCmp={};for(const [x,y,z,b,d,k] of comps){if(d.shape==='rtorch'){const below=rsK(x,y-1,z);nOff[k]=blockPow(below)||emit.has(below)?1:0}
  if(d.shape==='repeater'){const [a,,c]=FD[OPP[d.st]],X=x+a,Z=z+c,bk=rsK(X,y,Z);nRep[k]=(emit.has(bk)||tEmit.has(bk)||(dust[bk]|0)>0||blockPow(bk)||front.has(k))?1:0}
  if(d.shape==='comparator'){const [a,,c]=FD[OPP[d.st]],X=x+a,Z=z+c,bk=rsK(X,y,Z),cl=cmpLevel(X,y,Z);nCmp[k]=cl>=0?cl:(emit.has(bk)||tEmit.has(bk)||blockPow(bk))?15:(dust[bk]|0)||(front.get(k)|0)}}
 const dirtyC=new Set(),mk=k=>{const [x,,z]=k.split(',').map(Number);dirtyC.add(Math.floor(x/CS)+','+Math.floor(z/CS))};
 for(const [k,v] of Object.entries(nOff))if((S.rsOff[k]|0)!==v){S.rsOff[k]=v;changed=true;mk(k)}for(const [k,v] of Object.entries(nRep))if((S.rsRep[k]|0)!==v){S.rsRep[k]=v;changed=true;mk(k)}for(const [k,v] of Object.entries(nCmp))if((S.rsCmp[k]|0)!==v){S.rsCmp[k]=v;changed=true;mk(k)}
 const old=S.rsDust||{};for(const k of new Set([...Object.keys(old),...Object.keys(dust)]))if((old[k]|0)!==(dust[k]|0))mk(k);S.rsDust=dust;
 // 받는 쪽: 문 · 다락문 · 울타리 문 · 램프 · TNT · 소리 블록 · 피스톤 · 발사기 · 호퍼 · 전동 레일
 for(const [x,y,z,b,d,k] of comps){const sh=d.shape;if(['dust','rtorch','repeater','comparator','lever','button','plate','observer','daylight'].includes(sh)||b===RS.rblock)continue;
  let p=powered(x,y,z,k)?1:0;if(sh==='door'&&(d.st&1))continue;if(sh==='door'&&!p&&powered(x,y+1,z,rsK(x,y+1,z)))p=1;const prev=S.rsCon[k]|0;if(p===prev)continue;S.rsCon[k]=p;
  if(sh==='door'){const want=p?2:0;if((d.st&2)!==want){ed(x,y,z,d.base+((d.st&~2)|want));const u=getB(x,y+1,z);if(BD[u]&&BD[u].shape==='door')ed(x,y+1,z,d.base+((d.st&~2)|want|1))}}
  else if(sh==='trapdoor'||sh==='gate'){if((d.st&1)!==p)ed(x,y,z,d.base+((d.st&~1)|p))}
  else if(b===B.TNT){if(p)primeTNT(x,y,z)}else if(b===B.NOTE_BLOCK){if(p)playNote(x,y,z)}
  else if(sh==='lamp'||sh==='rail'){mk(k);if(sh==='lamp'){LT.dirty=true;LT.bb=null}}else if(sh==='piston')pistonMove(x,y,z,d,p);else if(sh==='disp'){if(p)dispFire(x,y,z,d)}}
 for(const c of dirtyC){const [cx,cz]=c.split(',').map(Number);for(const ch of chunks)if(Math.abs(ch.cx-cx)<=1&&Math.abs(ch.cz-cz)<=1)ch.dirty=true}
 if(changed)rsDirty(.1)}
// ---------- 피스톤 ----------
const IMMOVE=()=>new Set([B.OBSIDIAN,B.BEDROCK,B.ENDER_CHEST,B.ENCHANT,B.STORE,B.FURNACE,B.JUKEBOX,B.CHEST,B.LUCKY]);
function movable(b){const d=BD[b];if(!d)return false;if(IMMOVE().has(b)||d.shape==='brew'||d.shape==='phead'||d.shape==='disp'||d.shape==='hopper')return false;if(d.shape==='piston'&&(d.st&1))return false;return true}
const breaks=b=>soft(b)||(BD[b]&&(BD[b].shape==='door'||BD[b].shape==='ladder'||BD[b].shape==='rtorch'||BD[b].shape==='dust'||BD[b].shape==='rail'||BD[b].shape==='panel'||BD[b].shape==='sign'));
function pistonMove(x,y,z,d,ext){const f=d.st>>1,isExt=d.st&1,[dx,dy,dz]=FD[f],sticky=!!d.sticky;
 if(ext&&!isExt){const line=[];let X=x+dx,Y=y+dy,Z=z+dz;for(let i=0;;i++){if(!inW(X,Y,Z))return;const b=getB(X,Y,Z);if(!b||FLUID.has(b))break;if(breaks(b)){line.push([X,Y,Z,b,1]);break}if(!movable(b)||i>=12)return;line.push([X,Y,Z,b,0]);X+=dx;Y+=dy;Z+=dz}
  for(let i=line.length-1;i>=0;i--){const [a,b2,c,bt,br]=line[i];if(br){const dk=BD[bt].d;if(dk&&ITEM[dk])dropAt(dk,1,a,b2,c);ed(a,b2,c,0);continue}ed(a+dx,b2+dy,c+dz,bt);ed(a,b2,c,0)}
  ed(x+dx,y+dy,z+dz,RS.head+f+(sticky?6:0));ed(x,y,z,d.base+f*2+1);
  for(const [a,b2,c] of [[x+dx,y+dy,z+dz],...line.map(l=>[l[0]+dx,l[1]+dy,l[2]+dz])])if(PL.x+HW>a&&PL.x-HW<a+1&&PL.z+HW>c&&PL.z-HW<c+1&&PL.y+PH>b2&&PL.y<b2+1){PL.x+=dx;PL.y+=dy;PL.z+=dz;if(dy>0)PL.vy=Math.max(PL.vy,2)}
  for(const m of mobList())for(const [a,b2,c] of [[x+dx,y+dy,z+dz],...line.map(l=>[l[0]+dx,l[1]+dy,l[2]+dz])])if(Math.floor(m.x)===a&&Math.floor(m.z)===c&&Math.floor(m.y)===b2){m.x+=dx;m.y+=dy;m.z+=dz}}
 else if(!ext&&isExt){const hx=x+dx,hy=y+dy,hz=z+dz;if(BD[getB(hx,hy,hz)]&&BD[getB(hx,hy,hz)].shape==='phead')ed(hx,hy,hz,0);ed(x,y,z,d.base+f*2);
  if(sticky){const fx=hx+dx,fy=hy+dy,fz=hz+dz,b=getB(fx,fy,fz);if(b&&movable(b)&&!breaks(b)&&!FLUID.has(b)){ed(hx,hy,hz,b);ed(fx,fy,fz,0)}}}}
// ---------- 상자 같은 것 (보관 상자 · 발사기 · 투입기 · 호퍼 · 화로) ----------
const invSize=b=>{const d=BD[b];if(b===B.STORE||b===B.SHULKER_BOX)return 27;if(d&&d.shape==='disp')return 9;if(d&&d.shape==='hopper')return 5;return 0};
const invOf=(x,y,z)=>{const b=getB(x,y,z),n=invSize(b);if(!n)return null;const k=rsK(x,y,z);return S.chests[k]||(S.chests[k]=new Array(n).fill(null))};
function insertInv(x,y,z,q,fromAbove){const b=getB(x,y,z);if(b===B.FURNACE){const F=S.furn[rsK(x,y,z)]||(S.furn[rsK(x,y,z)]={i:null,f:null,o:null,burn:0,bmax:0,prog:0});const slot=fromAbove?'i':'f';if(slot==='i'&&!SMELT[q.k])return false;if(slot==='f'&&!FUEL[q.k])return false;const cur=F[slot];if(!cur){F[slot]={...q,n:1};return true}if(cur.k===q.k&&stackable(q.k)&&cur.n<STACK){cur.n++;return true}return false}
 const inv=invOf(x,y,z);if(!inv)return false;if(stackable(q.k))for(const s of inv)if(s&&s.k===q.k&&s.n<STACK){s.n++;return true}const i=inv.findIndex(s=>!s);if(i<0)return false;inv[i]={...q,n:1};return true}
function extractInv(x,y,z){const b=getB(x,y,z);if(b===B.FURNACE){const F=S.furn[rsK(x,y,z)];if(F&&F.o){const q={k:F.o.k,n:1};F.o.n--;if(F.o.n<=0)F.o=null;return q}return null}
 const inv=invOf(x,y,z);if(!inv)return null;const i=inv.findIndex(Boolean);if(i<0)return null;const s=inv[i],q={k:s.k,n:1,...(s.d!=null?{d:s.d}:{}),...(s.e?{e:s.e}:{})};s.n--;if(s.n<=0)inv[i]=null;return q}
function dispFire(x,y,z,d){const k=rsK(x,y,z),inv=invOf(x,y,z);if(!inv)return;const idx=inv.map((q,i)=>q?i:-1).filter(i=>i>=0);if(!idx.length){S.fl.push({x:x+.5,y:y+1.2,z:z+.5,text:'딸깍',col:'#cfe3ff',t:0});return}
 const i=idx[Math.floor(Math.random()*idx.length)],q=inv[i],[dx,dy,dz]=FD[d.st],F=[x+dx,y+dy,z+dz],it=ITEM[q.k],take=()=>{q.n--;if(q.n<=0)inv[i]=null;S.invV++};const ox=x+.5+dx*.7,oy=y+.5+dy*.7,oz=z+.5+dz*.7;
 if(!d.dropper){
  if(q.k==='arrow'){take();shootArrow({x:ox,y:oy,z:oz,vx:dx*24,vy:dy*24+1.5,vz:dz*24,own:'p',dmg:6,kb:1,pick:true});return}
  if(it.thr){take();shootArrow({x:ox,y:oy,z:oz,vx:dx*16,vy:dy*16+2,vz:dz*16,own:'p',dmg:0,kb:.4,pick:false,thr:q.k});return}
  if(q.k==='water_bucket'||q.k==='lava_bucket'){const c=getB(...F);if(soft(c)){fluidSet(...F,q.k==='water_bucket'?B.WATER:B.LAVA);flowQ(...F,.1);inv[i]={k:'bucket',n:1}}return}
  if(q.k==='bucket'){const c=getB(...F);if(BD[c]&&BD[c].fluid&&BD[c].lv===0){ed(...F,0);flowQ(...F);take();const o={k:isW(c)?'water_bucket':'lava_bucket',n:1};if(!insertInv(x,y,z,o))spawnDrop(o.k,1,ox,oy,oz,0,1,0)}return}
  if(q.k==='bone_meal'){const c=getB(...F);if(SAP_TYPE(c)){take();if(Math.random()<.45)growTreeT(...F,SAP_TYPE(c))}else if(BD[c]&&BD[c].crop){take();cropGrow(...F,c,true)}return}
  if(q.k==='tnt'){take();S.tnt.push({x:F[0]+.5,y:F[1],z:F[2]+.5,t:3.5,vy:2});return}
  if(q.k==='flint_steel'){if(getB(...F)===B.TNT)primeTNT(...F);return}}
 else{const c=getB(...F);if(invSize(c)||c===B.FURNACE){if(insertInv(...F,q,dy<0)){take()}return}}
 take();spawnDrop(q.k,1,ox,oy,oz,dx*3,dy*3+1.5,dz*3,q.d,.6,q.e)}
function hopperStep(){for(const k of Object.keys(S.rsSet||{})){const [x,y,z]=k.split(',').map(Number),b=getB(x,y,z),d=BD[b];if(!d||d.shape!=='hopper'||S.rsCon[k])continue;const inv=invOf(x,y,z);
  if(inv.some(s=>!s)||inv.some(s=>s&&stackable(s.k)&&s.n<STACK)){const q=extractInv(x,y+1,z);if(q){if(!insertInv(x,y,z,q))insertInv(x,y+1,z,q,true)}else for(const dr of S.drops){if(dr.gone)continue;if(Math.floor(dr.x)===x&&Math.floor(dr.z)===z&&dr.y>=y+.5&&dr.y<y+1.8){const one={k:dr.k,n:1,...(dr.d!=null?{d:dr.d}:{}),...(dr.e?{e:dr.e}:{})};if(insertInv(x,y,z,one)){dr.n--;if(dr.n<=0)dr.gone=true}break}}}
  const st=d.st|0,[dx,dy,dz]=st===0?[0,-1,0]:[DIRS[st-1][0],0,DIRS[st-1][1]],tb=getB(x+dx,y+dy,z+dz);if(!(invSize(tb)||tb===B.FURNACE))continue;const i=inv.findIndex(Boolean);if(i<0)continue;const s=inv[i],one={k:s.k,n:1,...(s.d!=null?{d:s.d}:{}),...(s.e?{e:s.e}:{})};if(insertInv(x+dx,y+dy,z+dz,one,st===0)){s.n--;if(s.n<=0)inv[i]=null;S.invV++;if(Object.keys(S.rsCmp||{}).length)rsDirty()}}}
function rsStep(dt){if(MP.on&&!MP.host)return;if(!S.rsSet)return;for(const k of Object.keys(S.rsObs)){if((S.rsObs[k]-=dt)<=0){delete S.rsObs[k];rsDirty()}}
 if(S.rsT!=null){S.rsT-=dt;if(S.rsT<=0){S.rsT=null;rsCompute()}}
 S.hopT=(S.hopT||0)-dt;if(S.hopT<=0){S.hopT=.4;hopperStep()}S.dayT=(S.dayT||0)-dt;if(S.dayT<=0){S.dayT=2;const n=skyCol().night;if(n!==S.dayN){S.dayN=n;rsDirty()}}}
// ---------- 광산 수레 · 보트 ----------
const CART_MESH=v=>{const bx=G.Vox.box,c='#8a8a92',d='#5a5a62';bx(v,-.45,.1,-.6,.45,.18,.6,d);bx(v,-.45,.18,-.6,-.38,.6,.6,c);bx(v,.38,.18,-.6,.45,.6,.6,c);bx(v,-.45,.18,-.6,.45,.6,-.53,c);bx(v,-.45,.18,.53,.45,.6,.6,c);for(const [a,b2] of [[-.4,-.4],[.32,-.4],[-.4,.32],[.32,.32]])bx(v,a,0,b2,a+.08,.16,b2+.08,'#2a2a30')};
const BOAT_MESH=v=>{const bx=G.Vox.box,c='#a0703c',d='#7a5228';bx(v,-.55,0,-.8,.55,.12,.8,d);bx(v,-.55,.12,-.8,-.45,.45,.8,c);bx(v,.45,.12,-.8,.55,.45,.8,c);bx(v,-.55,.12,-.8,.55,.45,-.7,c);bx(v,-.55,.12,.7,.55,.45,.8,c);bx(v,-.5,.3,-.1,.5,.36,.1,d)};
function placeEnt(k,tg,cam){const it=ITEM[k];if(it.ent==='cart'){if(!tg||!tg.block||!isRail(getB(tg.block.x,tg.block.y,tg.block.z))){toast('광산 수레는 레일 위에 놓아요');return}const b=tg.block;if(MP.on&&!MP.host)eqReq('add','cart',b.x+.5,b.y,b.z+.5,railAxis(b.x,b.y,b.z));else S.ents.push({id:++S.entId,t:'cart',x:b.x+.5,y:b.y,z:b.z+.5,v:0,ax:railAxis(b.x,b.y,b.z),dir:1,yaw:0});takeInv(k,1,S.sel);return}
 const h=rayF(cam.eye,aimDir(cam),8);if(!h||!isW(h.b)){toast('보트는 물 위에 놓아요');return}if(MP.on&&!MP.host)eqReq('add','boat',h.x+.5,h.y+fluidH(h.b,h.x,h.y,h.z),h.z+.5,'z');else S.ents.push({id:++S.entId,t:'boat',x:h.x+.5,y:h.y+fluidH(h.b,h.x,h.y,h.z),z:h.z+.5,vx:0,vz:0,yaw:PL.yaw});takeInv(k,1,S.sel)}
function entHit(cam){const d=aimDir(cam),e=cam.eye;let best=null,bt=99;for(const E of S.ents||[]){const c=[E.x-e[0],E.y+.3-e[1],E.z-e[2]],t=c[0]*d[0]+c[1]*d[1]+c[2]*d[2];if(t<0)continue;if(Math.hypot(c[0]-t*d[0],c[1]-t*d[1],c[2]-t*d[2])>.75)continue;if(Math.hypot(E.x-PL.x,E.z-PL.z)>4)continue;if(t<bt){bt=t;best=E}}return best}
function entStep(dt){for(const E of S.ents){if(!E.id)E.id=++S.entId;if(E.t==='crystal')continue;if(E.remote&&S.ride!==E){const k=Math.min(1,dt*10);E.x+=(E.tx-E.x)*k;E.y+=(E.ty-E.y)*k;E.z+=(E.tz-E.z)*k;continue}if(E.rt>0){E.rt-=dt;continue}if(E.t==='cart'){const X=Math.floor(E.x),Y=Math.floor(E.y),Z=Math.floor(E.z),here=getB(X,Y,Z);
   if(!isRail(here)){E.vy=(E.vy||0)-20*dt;E.y+=E.vy*dt;if(solidB(getB(X,Math.floor(E.y),Z))){E.y=Math.floor(E.y)+1;E.vy=0}if(E.y<-10)E.gone=true;E.v*=Math.exp(-3*dt);continue}
   E.vy=0;E.y=Y;const hd=BD[here];if(hd.pw){if(S.rsCon[rsK(X,Y,Z)])E.v=Math.max(E.v,7)*1;else E.v*=Math.exp(-6*dt)}else E.v*=Math.exp(-.35*dt);
   const s=E.v*E.dir*dt;if(E.ax==='x')E.x+=s;else E.z+=s;E.yaw=E.ax==='x'?Math.PI/2:0;
   const nX=Math.floor(E.x),nZ=Math.floor(E.z);if(nX!==X||nZ!==Z){if(!isRail(getB(nX,Y,nZ))){const alt=E.ax==='x'?[[0,1],[0,-1]]:[[1,0],[-1,0]];const turn=alt.find(([a,c])=>isRail(getB(X+a,Y,Z+c)));
     if(turn){E.x=X+.5;E.z=Z+.5;E.ax=E.ax==='x'?'z':'x';E.dir=E.ax==='x'?Math.sign(turn[0]):Math.sign(turn[1])}else{E.x=X+.5;E.z=Z+.5;E.v=0}}}}
  else{const X=Math.floor(E.x),Z=Math.floor(E.z);let wy=null;for(let Y=Math.floor(E.y)+1;Y>=Math.floor(E.y)-1;Y--){const b=getB(X,Y,Z);if(isW(b)){wy=Y+fluidH(b,X,Y,Z);break}}
   if(wy!=null){E.y+=(wy-E.y)*Math.min(1,dt*6);E.vx*=Math.exp(-1.2*dt);E.vz*=Math.exp(-1.2*dt)}else{E.vx*=Math.exp(-6*dt);E.vz*=Math.exp(-6*dt);if(!solidB(getB(X,Math.floor(E.y-.05),Z)))E.y-=dt*6}
   const nx=E.x+E.vx*dt,nz=E.z+E.vz*dt;if(!solidB(getB(Math.floor(nx),Math.floor(E.y+.2),Math.floor(E.z))))E.x=nx;else E.vx=0;if(!solidB(getB(Math.floor(E.x),Math.floor(E.y+.2),Math.floor(nz))))E.z=nz;else E.vz=0;if(E.y<-10)E.gone=true}}
 S.ents=S.ents.filter(E=>!E.gone);if(S.ride&&S.ride.gone)S.ride=null}
function rideStep(dt,mx,mz){const E=S.ride;if(!E)return false;const f=[Math.sin(PL.yaw),Math.cos(PL.yaw)],R=[-Math.cos(PL.yaw),Math.sin(PL.yaw)],wx=R[0]*mx+f[0]*mz,wz=R[1]*mx+f[1]*mz;
 if(E.t==='cart'){const along=E.ax==='x'?wx:wz;if(Math.abs(along)>.2){if(E.v<.3)E.dir=Math.sign(along);E.v=Math.min(8,E.v+Math.abs(along)*6*dt*(Math.sign(along)===E.dir?1:-1))}}
 else{E.vx+=wx*8*dt;E.vz+=wz*8*dt;const sp=Math.hypot(E.vx,E.vz);if(sp>5.5){E.vx*=5.5/sp;E.vz*=5.5/sp}if(sp>.3)E.yaw=Math.atan2(E.vx,E.vz)}
 Object.assign(PL,{x:E.x,y:E.y+(E.t==='cart'?.2:.15),z:E.z,vy:0,ground:true});PL.peak=PL.y;PL.walkT=0;return true}
function dismount(){const E0=S.ride;S.ride=null;if(!E0)return;const E=E0.t==='horse'?E0.mob:E0;if(E0.t==='horse')E.ridden=0;for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=E.x+a,Z=E.z+c;if(!boxHit(X,E.y+.6,Z)){Object.assign(PL,{x:X,y:E.y+.6,z:Z});return}}PL.y=E.y+1.2}
