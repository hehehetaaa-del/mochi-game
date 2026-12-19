from playwright.sync_api import sync_playwright
OB="MochiParty.OneBlock";S=OB+".state";V=OB+".vil"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390})
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(5000)
    print('relight ms',a.evaluate(f"{V}.ltMs"))
    print('heap MB',a.evaluate("performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6):null"))
    fr=a.evaluate("new Promise(r=>{let n=0,t0=performance.now();function f(){n++;if(performance.now()-t0<3000)requestAnimationFrame(f);else r(n/3)}requestAnimationFrame(f)})")
    print('fps(swiftshader)',fr)
    a.evaluate(OB+".stop()");a.wait_for_timeout(1500)
    print('local len',a.evaluate("localStorage.getItem('mochi_ob_local').length"))
    b.close()
