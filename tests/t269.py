from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();a=b.new_page(viewport={'width':412,'height':915},is_mobile=True,has_touch=True);errs=[];a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.tap('#tJoin');a.fill('#tEmail','vcoff1');a.fill('#tPw','1234');a.fill('#tNick','보이스끝');a.tap('#tStart');a.wait_for_timeout(3000);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate("MochiParty.Voice?MochiParty.Voice.open():G.Voice.open()") if a.evaluate("!!(window.MochiParty&&MochiParty.Voice)") else a.evaluate("document.querySelector('[data-k=friends],#btnFr')?.click()")
    a.wait_for_timeout(1500)
    t=a.evaluate("(document.getElementById('panel')||{}).innerText||''");print('panel:',t[:200].replace('\n',' | '))
    a.evaluate("MochiParty.Voice&&MochiParty.Voice.setOn(true)");a.keyboard.down('v');a.wait_for_timeout(300);a.keyboard.up('v')
    print('ptt display',a.evaluate("getComputedStyle(document.getElementById('vcPTT')).display"),'on',a.evaluate("MochiParty.Voice?MochiParty.Voice.state.on:null"),'errs',errs[:2]);a.screenshot(path='/tmp/rt5/fr.png');b.close()
