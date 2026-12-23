import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){};localStorage.setItem('mochi_gh_oneblock','1')")
    for mode,empty in (('creative',True),):
        a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300)
        a.click(f'button[data-k="mode"][data-v="{mode}"]');a.wait_for_timeout(200);a.click('#obsGo');a.wait_for_timeout(3500);a.evaluate("closePanel()")
        a.wait_for_function(f"{OB}.PL.ground",timeout=20000)
        r=a.evaluate(f"{S}.slots.filter(q=>q&&q.k!=='tip_book').length")
        chk(f'{mode} 시작 가방',(r==0)==empty,r)
        a.evaluate("try{document.getElementById('obExit')&&document.getElementById('obExit').click()}catch(e){}");a.wait_for_timeout(500)
        a.reload();a.wait_for_timeout(1500)
        try:
            a.click('#tGuest',timeout=3000);a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){};localStorage.setItem('mochi_gh_oneblock','1')")
        except Exception:pass
    chk('페이지 오류 없음',not errs,errs[:2])
print('SUMMARY',sum(R),'/',len(R))
