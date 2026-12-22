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
    r=a.evaluate(f"(()=>{{const s={S},O={OB},l=s.i6.l;let ok=0,sh=0,bad=[];l.forEach((q,i)=>{{const k=q[0]+','+(q[3]+1)+','+q[1],c=s.chests[k];if(O.getB(q[0],q[3]+1,q[1])&&c)ok++;if(c&&c.some(x=>x.k===(i<10?'isl_a':'isl_b')))sh++;if(q[0]-q[2]<0||q[1]-q[2]<0||q[0]+q[2]>=496||q[1]+q[2]>=496)bad.push(i)}});let ov=0;for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++)if(Math.hypot(l[i][0]-l[j][0],l[i][1]-l[j][1])<l[i][2]+l[j][2])ov++;return [l.length,ok,sh,bad.length,ov]}})()")
    chk('작은 섬 20개 · 상자 · 조각 · 겹침 없음',r==[20,20,20,0,0],r)
    r=a.evaluate(f"(()=>{{const O={OB},l={S}.i6.l;const far=[ [O.ice?0:0] ];let hit=0;for(const q of l){{for(const c of [[80,80,73],[315,85,60],[341,341,75],[60,435,52],[440,230,50],[240,445,48],[445,50,44],[52,250,46]])if(Math.hypot(q[0]-c[0],q[1]-c[1])<q[2]+c[2])hit++}}return hit}})()")
    chk('기존 섬과 안 겹쳐요',r==0,r)
    # 상자 열면 조각 세기
    r=a.evaluate(f"(()=>{{const O={OB},l={S}.i6.l;for(let i=0;i<3;i++)O.isle6.i6Chest(l[i][0]+','+(l[i][3]+1)+','+l[i][1]);return {S}.i6.got.slice(0,4)}})()")
    chk('상자를 열면 기록돼요',r==[1,1,1,0],r)
    # 보스 소환 (서바이벌)
    def tp(i):
        a.evaluate(f"(()=>{{const O={OB},q={S}.i6.l[{i}],P=O.PL;P.x=q[0]+.5;P.z=q[1]+6.5;P.y=q[3]+1.05;P.vy=0}})()");a.wait_for_timeout(800)
    tp(0)
    a.evaluate(f"(()=>{{const s={S};s.gm='s';s.hp=500;s.slots=[];s.slots[0]={{k:'isl_a',n:9}};s.sel=0}})()")
    a.evaluate(f"{OB}.isle6.useShard(0)");a.wait_for_timeout(500)
    r=a.evaluate(f"{S}.mobs.filter(m=>m.t==='sky_titan').length")
    chk('조각 9개로는 안 나와요',r==0,r)
    a.evaluate(f"(()=>{{const s={S};s.slots[0]={{k:'isl_a',n:10}};s.sel=0;s.i6.got.fill(0)}})()")
    a.evaluate(f"{OB}.isle6.useShard(0)");a.wait_for_timeout(800)
    r=a.evaluate(f"(()=>{{const m={S}.mobs.find(m=>m.t==='sky_titan');return m&&[m.hp,m.lv]}})()")
    chk('조각 10개로 하늘 거인(체력 1500)',r==[1500,1],r)
    for _ in range(24):
        a.wait_for_timeout(500);r=a.evaluate(f"(()=>{{const s={S};s.hp=500;return s.arrows.filter(x=>x.zap>=1).length}})()")
        if r>0:break
    chk('하늘 거인이 공격해요',r>0,r)
    a.evaluate(f"(()=>{{const O={OB},s={S};s.armor=[];s.gm='c';s.drops=[];const m=s.mobs.find(m=>m.t==='sky_titan');m.hp=1;O.dbg.hitMob(m,50,0,0,O.MP.me)}})()");a.wait_for_timeout(1000)
    r=a.evaluate(f"(()=>{{const s={S};return [s.drops.map(d=>d.k),s.i6.dn]}})()")
    chk('이기면 거인의 검 + 한 번만',('titan_blade' in r[0]) and r[1]==[1,0],r)
    a.evaluate(f"(()=>{{const s={S};s.gm='s';s.slots[0]={{k:'isl_a',n:10}};s.sel=0}})()");a.evaluate(f"{OB}.isle6.useShard(0)")
    r=a.evaluate(f"{S}.mobs.filter(m=>m.t==='sky_titan'&&!m.gone).length")
    chk('이긴 보스는 다시 안 나와요',r==0,r)
    # 공허 군주
    tp(10)
    a.evaluate(f"(()=>{{const s={S};s.gm='s';s.hp=500;s.slots[0]={{k:'isl_b',n:10}};s.sel=0}})()")
    a.evaluate(f"{OB}.isle6.useShard(1)");a.wait_for_timeout(800)
    r=a.evaluate(f"(()=>{{const m={S}.mobs.find(m=>m.t==='void_lord');return m&&[m.hp,m.lv]}})()")
    chk('공허 조각 10개로 공허 군주(체력 2400)',r==[2400,2],r)
    a.evaluate(f"(()=>{{const O={OB},s={S};s.armor=[];s.gm='c';s.drops=[];const m=s.mobs.find(m=>m.t==='void_lord');m.hp=1;O.dbg.hitMob(m,50,0,0,O.MP.me)}})()");a.wait_for_timeout(1000)
    r=a.evaluate(f"(()=>{{const s={S};return [s.drops.map(d=>d.k),s.i6.dn]}})()")
    chk('공허의 검 + 두 번째 보스 완료',('void_blade' in r[0]) and r[1]==[1,1],r)
    # 잃어버린 조각
    r=a.evaluate(f"(()=>{{const s={S};s.gm='s';s.slots=[];s.drops=[];s.i6.dn=[0,0];s.i6.got.fill(0);for(let i=0;i<4;i++)s.i6.got[i]=1;s.i6T=0;s.i6.lost=1;return 1}})()");a.wait_for_timeout(4500)
    r=a.evaluate(f"{S}.drops.filter(d=>d.k==='isl_a').reduce((x,d)=>x+(d.n||1),0)")
    chk('잃어버린 조각을 돌려줘요(4개)',r==4,r)
    # 저장/불러오기
    r=a.evaluate(f"(()=>{{const sn={OB}.ice.snapshot();return [sn.i6&&sn.i6.l.length,sn.i6&&sn.i6.dn]}})()")
    chk('저장에 작은 섬 정보',r[0]==20,r)
    # 렌더 (화면 확인)
    tp(4);a.wait_for_timeout(1500);a.evaluate(f"(()=>{{const s={S};s.gm='c'}})()")
    a.screenshot(path='/tmp/i6.png')
    chk('페이지 오류 없음',errs==[],errs)
    b.close()
print('SUMMARY',sum(R),'/',len(R))
