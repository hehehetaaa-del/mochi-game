import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)));a.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'Failed to load' not in m.text else 0)
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){};localStorage.setItem('mochi_gh_oneblock','1')")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300)
    a.click('button[data-k="mode"][data-v="creative"]');a.wait_for_timeout(200);a.click('#obsGo');a.wait_for_timeout(3500);a.evaluate("closePanel()")
    a.wait_for_function(f"{OB}.PL.ground",timeout=20000);a.wait_for_timeout(1500)
    r=a.evaluate(f"(()=>{{const s={S};return [s.i6.l.length,s.i6.rm]}})()")
    chk('새 월드에는 섬 20개가 안 생겨요',r==[0,1],r)
    # 예전 월드 흉내: 큰 섬 20개 + 작은 섬 1개를 만들어 놓고 불러오기
    r=a.evaluate(f"""(()=>{{const O={OB},s={S},ow=s.worlds.o,sd=(function(str){{let h=7;for(const c of String(str))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}})((s.code||'w')+'isl6');
      const l=O.isle6.i6Place(sd);const I=(x,y,z)=>(y*704+z)*704+x;
      const sum=()=>{{let t=0;for(const [cx,cz,R] of [[80,80,60],[315,85,50],[341,341,60],[60,435,40],[440,230,40],[240,445,40],[445,50,40],[52,250,40]])for(let x=cx-R;x<=cx+R;x+=3)for(let z=cz-R;z<=cz+R;z+=3)for(let y=0;y<80;y+=2)if(ow[I(x,y,z)])t+=ow[I(x,y,z)]+x;return t}};
      const before=sum();l.push([300,600,18,34]);
      l.forEach((q,i)=>{{const g=O.isle6.genBig(ow,i,q,sd);s.chests[g.c.join(',')]=[{{k:'isl_a',n:1}}];for(const e of g.ex)s.chests[e.join(',')]=[]}});
      const mid=l.map(q=>ow[I(q[0],q[3]+1,q[1])]!==0);const after=sum();
      s.i6.l=l;s.i6.rm=0;s.i6.g=1;const nch=Object.keys(s.chests).length;
      return [l.length,mid.filter(x=>x).length,before===after,nch]}})()""")
    chk('예전 월드 흉내: 섬 21곳이 만들어졌어요',r[0]==21 and r[1]>=20 and r[2],r)
    a.evaluate(f"{OB}.isle6.ensureIsle6()")
    r=a.evaluate(f"""(()=>{{const O={OB},s={S},ow=s.worlds.o,I=(x,y,z)=>(y*704+z)*704+x;let left=0;for(const [cx,cz,R,T] of [[300,600,18,34]])for(let dx=-R;dx<=R;dx+=2)for(let dz=-R;dz<=R;dz+=2)for(let y=T-20;y<=T+10;y++)if(ow[I(cx+dx,y,cz+dz)])left++;
      return [s.i6.l.length,s.i6.rm,left,Object.keys(s.chests).filter(k=>{{const[x,y,z]=k.split(',').map(Number);return x>=0&&z>=0&&Math.hypot(x-300,z-600)<30&&y>=14&&y<=50}}).length]}})()""")
    chk('불러오면 섬이 지워지고 상자도 없어져요',r[0]==0 and r[1]==1 and r[2]==0 and r[3]==0,r)
    r=a.evaluate(f"(()=>{{const s={S},ow=s.worlds.o,I=(x,y,z)=>(y*704+z)*704+x;let n=0;for(let x=60;x<100;x+=2)for(let z=60;z<100;z+=2)for(let y=10;y<60;y++)if(ow[I(x,y,z)])n++;let t=0;for(const[cx,cz]of[[315,85],[341,341],[440,230]])if(ow[I(cx,32,cz)]||ow[I(cx,31,cz)]||ow[I(cx,34,cz)])t++;return [n>100,t]}})()")
    chk('다른 섬은 그대로예요',r[0] and r[1]>=2,r)
    r=a.evaluate(f"(()=>{{const sn={OB}.ice.snapshot();return [sn.i6.l.length,sn.i6.rm]}})()")
    chk('저장에 지웠다는 표시가 들어가요',r==[0,1],r)
    chk('페이지 오류 없음',errs==[],errs)
    b.close()
print('SUMMARY',sum(R),'/',len(R))
