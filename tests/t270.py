import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:200])
with sync_playwright() as p:
    b=p.chromium.launch()
    for vw,name in [((390,844),'세로폰'),((844,390),'가로폰')]:
        a=b.new_page(viewport={'width':vw[0],'height':vw[1]},is_mobile=True,has_touch=True);a.on('pageerror',lambda e:errs.append(str(e)))
        a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.tap('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
        a.evaluate("MochiParty.openSettings()");a.wait_for_timeout(300)
        chk(name+' 설정에 지도 버튼 없음',a.evaluate("!document.getElementById('stMap')&&!/지도/.test(document.querySelector('.stq').innerText)"))
        t=a.evaluate("document.getElementById('stOr').innerText");chk(name+' 화면 방향 버튼',t.startswith('화면 방향'),t)
        seq=[]
        for i in range(3):
            a.tap('#stOr');a.wait_for_timeout(400)
            st=a.evaluate("({o:MochiParty.settings.orient,rot:MochiParty.rot,tr:document.getElementById('app').style.transform,btn:(document.getElementById('stOr')||{}).innerText,saved:JSON.parse(localStorage.getItem('mochi_party')||localStorage.getItem('mochi')||'{}').orient})")
            seq.append(st)
        chk(name+' 자동→가로→세로→자동 순서',[s['o'] for s in seq]==['land','port','auto'],[s['o'] for s in seq])
        land,port=seq[0],seq[1]
        if vw[0]<vw[1]:
            chk(name+' 가로를 고르면 화면이 90도 돌아가요',land['rot'] and 'rotate(90deg)' in land['tr'],land['tr'])
            chk(name+' 세로를 고르면 안 돌아가요',not port['rot'],port['tr'])
        else:
            chk(name+' 세로를 고르면 화면이 90도 돌아가요',port['rot'] and 'rotate(90deg)' in port['tr'],port['tr'])
            chk(name+' 가로를 고르면 안 돌아가요',not land['rot'],land['tr'])
        chk(name+' 버튼 글자가 바뀌어요',[s['btn'] for s in seq]==['화면 방향 · 가로','화면 방향 · 세로','화면 방향 · 자동'],[s['btn'] for s in seq])
        a.tap('#stOr');a.wait_for_timeout(400);a.screenshot(path=f'/tmp/rt5/orient_{"p" if vw[0]<vw[1] else "l"}.png')
        a.reload();a.wait_for_timeout(1500)
        chk(name+' 다시 열어도 방향이 기억돼요',a.evaluate("MochiParty.settings.orient")=='land',a.evaluate("MochiParty.settings.orient"))
        a.close()
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
