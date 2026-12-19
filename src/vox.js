
// =====================================================================
//  3D 블록 모찌 — 성벽 방어 · 원블록에서 같이 쓰는 입체 모찌 모델 (단위: 블록 1칸 = 1)
// =====================================================================
const Vox=(()=>{
const rgb=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
// 상자 하나 → 삼각형 12개 [x,y,z,r,g,b]
function box(v,x0,y0,z0,x1,y1,z1,hex){const [r,g,b]=typeof hex==='string'?rgb(hex):hex,F=(k,a,b2,c,d)=>{for(const p of [a,b2,c,a,c,d])v.push(p[0],p[1],p[2],r*k,g*k,b*k)};
 F(1,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);F(.5,[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
 F(.82,[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]);F(.74,[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[x0,y0,z0]);
 F(.92,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);F(.66,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0])}
// 모찌: 앞(얼굴)은 +Z 쪽, 발바닥 y=0, 키 약 1
// 매끈한 모양 (타원체) — 빛을 미리 칠해서 둥글게 보여요
const L0=(()=>{const l=[.35,.8,.5],n=Math.hypot(...l);return l.map(x=>x/n)})();
function ell(v,cx,cy,cz,rx,ry,rz,col,o){o=o||{};const seg=o.seg||16,rings=o.rings||12,rot=o.rot||0,rotX=o.rotX||0,rotY=o.rotY||0,flat=o.flat,colAt=typeof col==='function'?col:null,base=colAt?null:(typeof col==='string'?rgb(col):col);
 const P=(a,b)=>{const th=a/seg*Math.PI*2,ph=b/rings*Math.PI,sx=Math.sin(ph)*Math.cos(th),sy=Math.cos(ph),sz=Math.sin(ph)*Math.sin(th);let x=sx*rx,y=sy*ry,z=sz*rz,nx=sx/rx,ny=sy/ry,nz=sz/rz;
  if(rotX){const c=Math.cos(rotX),sn=Math.sin(rotX),y2=y*c-z*sn,z2=y*sn+z*c,ny2=ny*c-nz*sn,nz2=ny*sn+nz*c;y=y2;z=z2;ny=ny2;nz=nz2}
  if(rot){const c=Math.cos(rot),sn=Math.sin(rot),x2=x*c-y*sn,y2=x*sn+y*c,nx2=nx*c-ny*sn,ny2=nx*sn+ny*c;x=x2;y=y2;nx=nx2;ny=ny2}
  if(rotY){const c=Math.cos(rotY),sn=Math.sin(rotY),x2=x*c+z*sn,z2=-x*sn+z*c,nx2=nx*c+nz*sn,nz2=-nx*sn+nz*c;x=x2;z=z2;nx=nx2;nz=nz2}
  let X=cx+x,Y=cy+y,Z=cz+z;if(flat!=null&&Y<flat){Y=flat+(Y-flat)*.15;ny=-1;nx*=.2;nz*=.2}const nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
  const c=colAt?colAt(X,Y,Z,nx,ny,nz):base,d=Math.max(0,nx*L0[0]+ny*L0[1]+nz*L0[2]),rim=Math.pow(1-Math.abs(nz*.6+ny*.2),3)*.08,k=.62+.42*d+rim,spec=o.gloss?Math.pow(Math.max(0,d),24)*o.gloss:0;
  return[X,Y,Z,Math.min(1,c[0]*k+spec),Math.min(1,c[1]*k+spec),Math.min(1,c[2]*k+spec)]};
 for(let b=0;b<rings;b++)for(let a=0;a<seg;a++){const p1=P(a,b),p2=P(a+1,b),p3=P(a+1,b+1),p4=P(a,b+1);for(const q of [p1,p2,p3,p1,p3,p4])v.push(...q)}}
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const hash3=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
// 스킨: 몸 색과 무늬, 머리 장식
const SK3={
 sk_strawberry:{c:'#ff5d7a',pat:(c,X,Y,Z)=>hash3(Math.floor(X*14),Math.floor(Y*14),Math.floor(Z*14))>.9?rgb('#ffe27a'):c,top:'leaf3',tc:'#3fb54a'},
 sk_pineapple:{c:'#ffc93c',pat:(c,X,Y,Z)=>{const u=Math.atan2(Z,X)*3,v=Y*9;return(Math.abs(Math.sin(u+v))<.18||Math.abs(Math.sin(u-v))<.18)?mix(c,rgb('#b8860b'),.6):c},top:'crown',tc:'#3f9a3a'},
 sk_tangerine:{c:'#ff9a2a',pat:(c,X,Y,Z)=>hash3(Math.floor(X*20),Math.floor(Y*20),Math.floor(Z*20))>.85?mix(c,rgb('#e07010'),.5):c,top:'leaf1',tc:'#3fae4a'},
 sk_grape:{c:'#9a5ad8',pat:null,top:'grapes',tc:'#7a3ab8'},
 sk_watermelon:{c:'#ff5a6a',pat:(c,X,Y,Z)=>Y<.12?rgb('#3f9a3a'):Y<.17?rgb('#e8ffe0'):(hash3(Math.floor(X*12),Math.floor(Y*12),Math.floor(Z*12))>.93?rgb('#2a1a1a'):c),top:'none'},
 sk_peach:{c:'#ffb59a',pat:(c,X,Y,Z)=>mix(c,rgb('#ff7a8a'),Math.max(0,Math.min(1,(Y-.25)*1.6))),top:'leaf1',tc:'#5fbf4a'},
 sk_blueberry:{c:'#4a6ad8',pat:null,top:'star',tc:'#2a3a8a'},
 sk_melon:{c:'#bfe88a',pat:(c,X,Y,Z)=>{const u=Math.atan2(Z,X)*5,v=Y*12;return(Math.abs(Math.sin(u*1.7+Math.sin(v)))<.08||Math.abs(Math.sin(v*1.3+Math.cos(u)))<.08)?rgb('#f4fbe8'):c},top:'stem',tc:'#6a8a3a'},
 sk_choco:{c:'#8a5a3a',pat:(c,X,Y,Z)=>Y>.5+Math.sin(X*14)*.05+Math.cos(Z*12)*.04?rgb('#4a2a18'):c,top:'sprinkle',tc:'#ff9ab0'},
 sk_sakura:{c:'#ffd0de',pat:(c,X,Y,Z)=>mix(c,rgb('#fff4f8'),Math.max(0,Math.min(1,(.5-Y)*2))),top:'flower',tc:'#ff7aa8'},
 sk_lemon:{c:'#ffe14a',pat:(c,X,Y,Z)=>hash3(Math.floor(X*20),Math.floor(Y*20),Math.floor(Z*20))>.88?mix(c,rgb('#e6c400'),.5):c,top:'leaf1',tc:'#3fae4a'},
 sk_mint:{c:'#8fe3c8',pat:(c,X,Y,Z)=>hash3(Math.floor(X*12),Math.floor(Y*12),Math.floor(Z*12))>.88?rgb('#4a2a18'):c,top:'none'},
 sk_cloud:{c:'#eef4ff',pat:(c,X,Y,Z)=>mix(c,rgb('#b8ccff'),Math.max(0,Math.min(1,(.25-Y)*2))),top:'puff',tc:'#ffffff'},
 sk_panda:{c:'#f7f7f2',pat:(c,X,Y,Z)=>(Z>.15&&Y>.28&&Y<.5&&Math.abs(Math.abs(X)-.13)<.075)?rgb('#2a2a2a'):c,top:'ears',tc:'#222222'},
 sk_galaxy:{c:'#2b2466',pat:(c,X,Y,Z)=>hash3(Math.floor(X*30),Math.floor(Y*30),Math.floor(Z*30))>.94?[1,1,1]:mix(c,rgb('#a050ff'),Math.max(0,Math.sin(X*6+Y*4)*.4)),top:'star',tc:'#ffe27a'},
 sk_fire:{c:'#ff6a2a',pat:(c,X,Y,Z)=>mix(rgb('#ffd24a'),rgb('#ff3a1a'),Math.max(0,Math.min(1,Y*1.4))),top:'flame',tc:'#ff3d1a'},
 sk_snow:{c:'#e8f6ff',pat:(c,X,Y,Z)=>((Math.floor(X*13)+Math.floor(Y*11)+Math.floor(Z*7))%9===0?rgb('#ffffff'):mix(c,rgb('#9fd4ff'),Math.max(0,Math.min(1,(.2-Y)*1.6)))),top:'puff',tc:'#ffffff'},
 sk_aurora:{c:'#6ad8c8',pat:(c,X,Y,Z)=>rgb(['#2a2f6a','#4fb8ff','#5fffc8','#c77dff'][Math.max(0,Math.min(3,Math.floor((Y+Math.sin(X*6)*.08+.1)*5)))]),top:'none'},
 sk_rainbow:{c:'#ff9ad0',pat:(c,X,Y,Z)=>rgb(['#9a5ad8','#4f8dff','#5fd36a','#ffe14a','#ff9a2a','#ff4d5e'][Math.max(0,Math.min(5,Math.floor((Y+.05)*8)))]),top:'none'},
 sk_photo:{c:'#ffffff',pat:null,top:'none'},
 sk_king:{c:'#ffd23f',pat:(c,X,Y,Z)=>Y<-.05&&Y>-.2?mix(c,rgb('#c22a3a'),.85):c,top:'kcrown',tc:'#ffb300'}};
function mochi(body,opt){opt=opt||{};const v=[],SK=SK3[opt.skin]||null,bc=rgb(SK?SK.c:body),pat=SK&&SK.pat;
 const bodyCol=(X,Y,Z)=>{const t=Math.max(0,Math.min(1,(Y-.05)/.6));let c=mix(mix(bc,[1,1,1],.12),bc,1-t*.6);return pat?pat(c,X,Y,Z):c};
 // 몸: 납작하고 둥근 떡
 ell(v,0,.34,0,.47,.36,.42,bodyCol,{flat:.02,seg:22,rings:16,gloss:.18});
 // 발
 const dk=mix(bc,[0,0,0],.25);for(const s of [-1,1])ell(v,s*.17,.05,.12,.1,.055,.12,dk,{seg:10,rings:6});
 // 눈 · 반짝이 · 볼 · 입
 // 몸 표면 위에 정확히 붙여요 (안으로 파묻혀 찌그러져 보이지 않게)
 const onFace=(x,y,rx,ry,rz,col,o,out)=>{const BX=.47,BY=.36,BZ=.42,CY=.34,q=1-(x/BX)**2-((y-CY)/BY)**2,zs=BZ*Math.sqrt(Math.max(.02,q));let nx=x/BX**2,ny=(y-CY)/BY**2,nz=zs/BZ**2;const nl=Math.hypot(nx,ny,nz);nx/=nl;ny/=nl;nz/=nl;const d=out??rz*.35;
  ell(v,x+nx*d,y+ny*d,zs+nz*d,rx,ry,rz,col,{...(o||{}),rotY:Math.atan2(nx,nz),rotX:-Math.asin(Math.max(-1,Math.min(1,ny)))})};
 for(const s of [-1,1]){onFace(s*.15,.41,.055,.075,.03,'#22243a',{seg:14,rings:8});onFace(s*.15-.017,.44,.018,.022,.012,'#ffffff',{seg:8,rings:5},.026);onFace(s*.265,.3,.065,.034,.018,'#ff8fae',{seg:12,rings:6})}
 onFace(0,.315,.042,.02,.014,'#7a3a3a',{seg:12,rings:5});
 const AC=opt.acc||'',headAc=/^ac_(headset|wizard|cat|horn)$/.test(AC);
 const top=headAc?'none':SK?SK.top:(opt.hat||'sprout'),tc=SK?SK.tc:'#5fd36a';
 if(top==='sprout'){ell(v,0,.76,0,.025,.09,.025,'#3fae4a',{seg:8,rings:5});ell(v,-.12,.86,0,.13,.035,.07,'#5fd36a',{rot:.4,seg:12,rings:6});ell(v,.12,.87,0,.13,.035,.07,'#6fe07a',{rot:-.4,seg:12,rings:6})}
 else if(top==='leaf3'){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;ell(v,Math.cos(a)*.12,.7,Math.sin(a)*.12,.12,.025,.06,tc,{rot:Math.cos(a)*.3,seg:10,rings:5})}ell(v,0,.76,0,.025,.06,.025,'#2e7d2a',{seg:8,rings:4})}
 else if(top==='leaf1'){ell(v,0,.73,0,.02,.06,.02,'#6b4423',{seg:6,rings:4});ell(v,.1,.78,0,.12,.03,.06,tc,{rot:-.35,seg:12,rings:6})}
 else if(top==='crown'){for(let i=0;i<7;i++){const a=i/7*Math.PI*2;ell(v,Math.cos(a)*.06,.82,Math.sin(a)*.06,.04,.16,.025,tc,{rot:Math.cos(a)*-.5,rotX:Math.sin(a)*.5,seg:8,rings:6})}}
 else if(top==='grapes'){for(let i=0;i<6;i++){const a=i/6*Math.PI*2;ell(v,Math.cos(a)*.1,.75+(i%2)*.04,Math.sin(a)*.1,.075,.075,.075,'#7a3ab8',{seg:10,rings:7,gloss:.3})}ell(v,0,.86,0,.08,.08,.08,'#8a4ac8',{seg:10,rings:7,gloss:.3});ell(v,.08,.95,0,.1,.025,.05,'#3fae4a',{rot:-.3,seg:10,rings:5})}
 else if(top==='star'){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;ell(v,Math.cos(a)*.07,.72,Math.sin(a)*.07,.06,.02,.03,tc,{seg:8,rings:4})}}
 else if(top==='stem'){ell(v,0,.75,0,.03,.07,.03,tc,{seg:8,rings:5})}
 else if(top==='sprinkle'){for(let i=0;i<14;i++){const a=i*2.4,r=.08+(i%4)*.06;ell(v,Math.cos(a)*r,.69-r*.35,Math.sin(a)*r,.03,.012,.012,['#ff9ab0','#7ec8ff','#ffe08a','#9af07a'][i%4],{rot:a,seg:6,rings:4})}}
 else if(top==='flower'){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;ell(v,Math.cos(a)*.08,.72,Math.sin(a)*.08,.07,.02,.045,tc,{rot:0,seg:10,rings:5})}ell(v,0,.735,0,.035,.02,.035,'#ffe08a',{seg:8,rings:4})}
 else if(top==='kcrown'){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;ell(v,Math.cos(a)*.13,.8,Math.sin(a)*.13,.045,.13,.045,tc,{seg:8,rings:6,gloss:.6});ell(v,Math.cos(a)*.13,.93,Math.sin(a)*.13,.035,.035,.035,['#ff4d5e','#3d8bff','#3fd07a','#b05aff','#ff9a2a'][i],{seg:8,rings:6,gloss:.8})}ell(v,0,.74,0,.17,.05,.17,tc,{seg:16,rings:6,gloss:.5})}
 else if(top==='ears'){for(const sd of [-1,1])ell(v,sd*.22,.66,0,.09,.09,.06,tc,{seg:10,rings:6})}
 else if(top==='puff'){for(const [a,b,r] of [[-.08,.7,.08],[0,.75,.1],[.09,.7,.08]])ell(v,a,b,0,r,r*.8,r,tc,{seg:10,rings:6})}
 else if(top==='flame'){ell(v,0,.78,0,.12,.16,.12,tc,{seg:10,rings:6});ell(v,0,.84,0,.08,.14,.08,'#ffb02e',{seg:10,rings:6});ell(v,0,.9,0,.04,.09,.04,'#fff3a0',{seg:8,rings:5})}
 else if(top==='beret'){const c=opt.c1||'#ff3d8b';ell(v,0,.72,0,.34,.07,.3,c,{seg:16,rings:8});ell(v,0,.8,0,.03,.04,.03,c,{seg:6,rings:4})}
 // 액세서리
 if(AC==='ac_ribbon'){ell(v,.08,.72,0,.1,.06,.03,'#ff6fa8',{rot:.5,seg:10,rings:6});ell(v,.24,.72,0,.1,.06,.03,'#ff6fa8',{rot:-.5,seg:10,rings:6});ell(v,.16,.72,0,.035,.035,.035,'#e0407e',{seg:8,rings:5})}
 else if(AC==='ac_glasses'){for(const sd of [-1,1]){onFace(sd*.15,.41,.075,.075,.006,'#d8eeff',{seg:14,rings:4,gloss:.6},.02);for(let i=0;i<28;i++){const a=i/28*Math.PI*2;onFace(sd*.15+Math.cos(a)*.082,.41+Math.sin(a)*.082,.02,.02,.012,'#3a2a30',{seg:6,rings:4},.03)}}onFace(0,.42,.03,.012,.01,'#3a2a30',{seg:6,rings:3},.045)}
 else if(AC==='ac_flower'){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;ell(v,-.26+Math.cos(a)*.05,.6+Math.sin(a)*.05,.22,.04,.04,.02,'#ffd23f',{seg:8,rings:4})}ell(v,-.26,.6,.235,.025,.025,.015,'#ff9a2a',{seg:8,rings:4})}
 else if(AC==='ac_headset'){for(let i=0;i<=10;i++){const a=Math.PI*(.12+.76*i/10);ell(v,-Math.cos(a)*.44,.38+Math.sin(a)*.38,0,.035,.035,.04,'#3a3a48',{seg:6,rings:4})}for(const sd of [-1,1])ell(v,sd*.46,.38,0,.06,.11,.1,'#ff4d5e',{seg:12,rings:6,gloss:.4})}
 else if(AC==='ac_wizard'){ell(v,0,.68,0,.42,.04,.42,'#4a2490',{seg:18,rings:5});for(let i=0;i<6;i++){const k=i/6;ell(v,.04*k,.74+k*.42,0,.26*(1-k)+.03,.06,.26*(1-k)+.03,'#6a3ac8',{seg:14,rings:5})}ell(v,.1,.9,.12,.03,.03,.03,'#ffd23f',{seg:6,rings:4,gloss:.7});ell(v,-.08,1,.08,.025,.025,.025,'#ffd23f',{seg:6,rings:4,gloss:.7})}
 else if(AC==='ac_cat'){for(const sd of [-1,1]){ell(v,sd*.22,.72,0,.09,.14,.05,'#4a3a3a',{rot:sd*-.35,seg:10,rings:6});ell(v,sd*.22,.71,.03,.05,.09,.03,'#ff9ab0',{rot:sd*-.35,seg:10,rings:6})}}
 else if(AC==='ac_star'){for(const sd of [-1,1])for(let i=0;i<5;i++){const a=-Math.PI/2+i/5*Math.PI*2;onFace(sd*.15+Math.cos(a)*.05,.41-Math.sin(a)*.05,.045,.03,.012,'#ff4dc4',{rot:a,seg:8,rings:3},.04)}}
 else if(AC==='ac_bowtie'){ell(v,-.07,.1,.36,.07,.045,.03,'#e0364a',{seg:10,rings:5});ell(v,.07,.1,.36,.07,.045,.03,'#e0364a',{seg:10,rings:5});ell(v,0,.1,.38,.03,.03,.03,'#a8202e',{seg:8,rings:4})}
 else if(AC==='ac_halo'){for(let i=0;i<16;i++){const a=i/16*Math.PI*2;ell(v,Math.cos(a)*.22,1.02,Math.sin(a)*.22,.04,.025,.04,'#ffe27a',{seg:6,rings:4,gloss:.8})}}
 else if(AC==='ac_horn'){for(const sd of [-1,1]){ell(v,sd*.16,.73,0,.05,.07,.05,'#d03a3a',{seg:8,rings:5});ell(v,sd*.2,.82,0,.03,.06,.03,'#d03a3a',{rot:sd*-.4,seg:8,rings:5})}}
 return new Float32Array(v)}
// 셰이더 (안개 포함)
const VS='attribute vec3 p;attribute vec3 c;uniform mat4 m;uniform mat4 w;uniform vec3 cam;uniform vec3 tint;uniform float ta,lm;varying vec3 vc;varying float vd;void main(){vec4 q=w*vec4(p,1.);gl_Position=m*q;vc=mix(c,tint,ta)*lm;vd=distance(q.xyz,cam);}';
const FS='precision mediump float;varying vec3 vc;varying float vd;uniform vec3 fc;uniform float fn,ff;void main(){gl_FragColor=vec4(mix(vc,fc,clamp((vd-fn)/(ff-fn),0.,1.)),1.);}';
const progs=new WeakMap(),bufs=new WeakMap();
function prog(gl){let P=progs.get(gl);if(P)return P;const sh=(s,t)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};const p=gl.createProgram();gl.attachShader(p,sh(VS,gl.VERTEX_SHADER));gl.attachShader(p,sh(FS,gl.FRAGMENT_SHADER));gl.linkProgram(p);
 P={p,ap:gl.getAttribLocation(p,'p'),ac:gl.getAttribLocation(p,'c'),m:gl.getUniformLocation(p,'m'),w:gl.getUniformLocation(p,'w'),cam:gl.getUniformLocation(p,'cam'),fc:gl.getUniformLocation(p,'fc'),fn:gl.getUniformLocation(p,'fn'),ff:gl.getUniformLocation(p,'ff'),tint:gl.getUniformLocation(p,'tint'),ta:gl.getUniformLocation(p,'ta'),lm:gl.getUniformLocation(p,'lm')};progs.set(gl,P);gl.useProgram(p);gl.uniform1f(P.lm,1);return P}
function mesh(gl,key,make){let M=bufs.get(gl);if(!M){M={};bufs.set(gl,M)}if(M[key])return M[key];const d=make(),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return M[key]={b,n:d.length/6}}
// 이동·회전(y축)·크기·위아래 늘이기
function model(x,y,z,yaw,s,sq){const c=Math.cos(yaw)*s,n=Math.sin(yaw)*s,sy=s*(sq||1),sx=sq?1/Math.sqrt(sq):1;return[c*sx,0,-n*sx,0,0,sy,0,0,n*sx,0,c*sx,0,x,y,z,1]}
// 여러 모찌를 한 번에 그려요: list=[{x,y,z,yaw,body,hat,sq,tint}]
function drawMochis(gl,mvp,cam,fog,list){if(!list.length)return;const P=prog(gl),cul=gl.isEnabled(gl.CULL_FACE);gl.disable(gl.CULL_FACE);gl.useProgram(P.p);gl.uniformMatrix4fv(P.m,false,mvp);gl.uniform3fv(P.cam,cam);gl.uniform3fv(P.fc,fog[0]);gl.uniform1f(P.fn,fog[1]);gl.uniform1f(P.ff,fog[2]);
 gl.enableVertexAttribArray(P.ap);gl.enableVertexAttribArray(P.ac);
 for(const o of list){const M=mesh(gl,(o.body||'#fff4e2')+'|'+(o.hat||'sprout')+'|'+(o.c1||'')+'|'+(o.skin||'')+'|'+(o.acc||''),()=>mochi(o.body||'#fff4e2',o));gl.bindBuffer(gl.ARRAY_BUFFER,M.b);gl.vertexAttribPointer(P.ap,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(P.ac,3,gl.FLOAT,false,24,12);
  gl.uniformMatrix4fv(P.w,false,model(o.x,o.y,o.z,o.yaw||0,o.s||1,o.sq));gl.uniform3fv(P.tint,o.tint?o.tint.slice(0,3):[0,0,0]);gl.uniform1f(P.ta,o.tint?o.tint[3]:0);gl.uniform1f(P.lm,o.lit??1);gl.drawArrays(gl.TRIANGLES,0,M.n)}
 gl.uniform1f(P.lm,1);gl.disableVertexAttribArray(P.ap);gl.disableVertexAttribArray(P.ac);if(cul)gl.enable(gl.CULL_FACE)}
// 아무 블록 모형 그리기: list=[{key,make,x,y,z,yaw,s,tint}]
function drawMeshes(gl,mvp,cam,fog,list){if(!list.length)return;const P=prog(gl),cul=gl.isEnabled(gl.CULL_FACE);gl.disable(gl.CULL_FACE);gl.useProgram(P.p);gl.uniformMatrix4fv(P.m,false,mvp);gl.uniform3fv(P.cam,cam);gl.uniform3fv(P.fc,fog[0]);gl.uniform1f(P.fn,fog[1]);gl.uniform1f(P.ff,fog[2]);
 gl.enableVertexAttribArray(P.ap);gl.enableVertexAttribArray(P.ac);
 for(const o of list){const M=mesh(gl,o.key,()=>{const v=[];o.make(v);return new Float32Array(v)});gl.bindBuffer(gl.ARRAY_BUFFER,M.b);gl.vertexAttribPointer(P.ap,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(P.ac,3,gl.FLOAT,false,24,12);
  gl.uniformMatrix4fv(P.w,false,model(o.x,o.y,o.z,o.yaw||0,o.s||1,o.sq));gl.uniform3fv(P.tint,o.tint?o.tint.slice(0,3):[0,0,0]);gl.uniform1f(P.ta,o.tint?o.tint[3]:0);gl.uniform1f(P.lm,o.lit??1);gl.drawArrays(gl.TRIANGLES,0,M.n)}
 gl.uniform1f(P.lm,1);gl.disableVertexAttribArray(P.ap);gl.disableVertexAttribArray(P.ac);if(cul)gl.enable(gl.CULL_FACE)}
return{box,ell,SK3,mochi,prog,mesh,model,drawMochis,drawMeshes,rgb}})();
G.Vox=Vox;
