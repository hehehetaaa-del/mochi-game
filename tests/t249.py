import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
OB="MochiParty.OneBlock";IC=OB+".ice";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':900,'height':560});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(5000);a.evaluate("closePanel()")
    a.evaluate(f"{IC}.enterBoss()");a.wait_for_timeout(1500);a.evaluate("closePanel()")
    p0=a.evaluate(f"[{OB}.PL.x,{OB}.PL.z]")
    a.evaluate(f"(()=>{{const s={S};s.dashCd=0;{IC}.doDash()}})()")
    ups=[]
    for i in range(6):a.wait_for_timeout(60);ups.append(a.evaluate(f"JSON.stringify({IC}.camUp({{f:[0,0,1]}}))"))
    p1=a.evaluate(f"[{OB}.PL.x,{OB}.PL.z]")
    chk('대시는 그대로 (옆으로 이동)',abs(p1[0]-p0[0])+abs(p1[1]-p0[1])>1,[p0,p1])
    chk('대시해도 화면이 안 돌아요',all(u=='[0,1,0]' for u in ups),ups)
    a.screenshot(path='/tmp/rt5/dash_noroll.png')
    t=a.evaluate(f"(()=>{{let c=0;for(let i=0;i<300;i++){{if({IC}.luckyLoot().includes('황금 당근'))c++}}return c}})()")
    inv=a.evaluate(f"(()=>{{const s={S};return [...s.slots,...(s.inv||[])].filter(Boolean).filter(x=>x.k==='golden_carrot').reduce((a,x)=>a+x.n,0)}})()")
    chk('럭키 블록에서 황금 당근이 나와요 (300번 중)',t>20 and inv>0,[t,inv])
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
