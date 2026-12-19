import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state";V=OB+".vil"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(5000)
    for _ in range(2):a.evaluate("document.getElementById('ghOk')?.click();closePanel()");a.wait_for_timeout(300)
    vis=lambda:a.evaluate("(()=>{const b=document.getElementById('obTalk');return b?getComputedStyle(b).display:'none'})()")
    chk('멀리 있으면 대화 버튼 없음',vis()=='none',vis())
    a.evaluate(f"(()=>{{const P={V}.PL,v={V};P.x=v.CHIEF_AT[0]+1.6;P.y=v.VT+1;P.z=v.CHIEF_AT[2]+2.6;P.vy=0;P.yaw=Math.PI+.45;P.pitch=-.12}})()");a.wait_for_timeout(1500)
    chk('촌장 가까이 가면 「촌장과 대화」 버튼',vis()=='block',vis())
    a.click('#obView');a.evaluate(f"(()=>{{const P={V}.PL,v={V};P.x=v.CHIEF_AT[0];P.y=v.VT+1;P.z=v.CHIEF_AT[2]+2.4;P.yaw=Math.PI;P.pitch=-.05}})()");a.wait_for_timeout(1200);a.screenshot(path='/tmp/rt5/chief_mochi.png')
    a.click('#obTalk',force=True);a.wait_for_timeout(400)
    t=a.evaluate("document.getElementById('panel').innerText");chk('버튼을 누르면 촌장 대화가 시작돼요','곡식이 풍부한' in t,t[:40])
    chk('몬스터 목록에는 촌장이 없어요 (각자 화면에 그려요)',a.evaluate(f"{S}.mobs.filter(m=>m.t==='chief').length")==0)
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
