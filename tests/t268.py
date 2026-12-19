from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for vw,nm in [((412,915),'p'),((915,412),'l')]:
        a=b.new_page(viewport={'width':vw[0],'height':vw[1]},is_mobile=True,has_touch=True)
        a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.tap('#tGuest');a.wait_for_timeout(1500);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
        a.evaluate("[...document.querySelectorAll('button')].find(b=>/명예|순위|모험가|플레이어/.test(b.textContent))")
        a.evaluate("MochiParty.openPlayers?MochiParty.openPlayers():0")
        a.wait_for_timeout(800);a.screenshot(path=f'/tmp/rt5/rk_{nm}0.png')
        print(a.evaluate("document.getElementById('rkTabs')?'tabs':'none'"))
        if a.evaluate("!!document.querySelector('[data-rk=\"@kart\"]')"):
            a.evaluate("document.querySelector('[data-rk=\"@kart\"]').click()");a.wait_for_timeout(1200);a.screenshot(path=f'/tmp/rt5/rk_{nm}1.png')
        a.close()
    b.close()
