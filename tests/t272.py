import json
from playwright.sync_api import sync_playwright
# 친구 기능 없애기: 친구 버튼 · 친구 창 · 친구 API · 음성 채팅이 없어지고, 같이 하기 · 선물은 그대로예요
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:200])
with sync_playwright() as p:
    b=p.chromium.launch()
    def signup(u,nick,vw):
        a=b.new_page(viewport={'width':vw[0],'height':vw[1]},is_mobile=True,has_touch=True);a.on('pageerror',lambda e:errs.append(str(e)))
        a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.tap('#tJoin');a.fill('#tEmail',u);a.fill('#tPw','1234');a.fill('#tNick',nick);a.tap('#tStart');a.wait_for_timeout(3000)
        a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}");return a
    a=signup('nofr01','친구없1',(390,844));c=signup('nofr02','친구없2',(844,390))
    for pg,name in [(a,'세로폰'),(c,'가로폰')]:
        chk(name+' 로그인됨',pg.evaluate("!!(MochiParty.account&&MochiParty.account.key)"))
        chk(name+' 친구 버튼 없음',pg.evaluate("!document.getElementById('bFr')&&!document.getElementById('frDot')"))
        chk(name+' 마이크 버튼 없음',pg.evaluate("!document.getElementById('vcPTT')&&!document.getElementById('vcTalk')"))
        chk(name+' 음성·친구 코드 없음',pg.evaluate("!(MochiParty.Voice)"))
        top=pg.evaluate("[...document.querySelectorAll('.nb')].filter(e=>e.offsetParent).map(e=>e.innerText.trim())")
        chk(name+' 위쪽 버튼에 「친구」 없음',('친구' not in top) and len(top)>0,top)
        pg.screenshot(path=f'/tmp/rt5/nofr_{"p" if name=="세로폰" else "l"}.png')
    # 서버의 친구 API는 없어요
    key=a.evaluate("MochiParty.account.key")
    for path in ['/api/friend/list','/api/friend/req']:
        st=a.evaluate("async([p,k])=>{const r=await fetch(p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:'nofr01',key:k,to:'친구없2'})});return r.status}",[path,key])
        chk('서버 '+path+' 없음',st>=400,st)
    # 같이 하기(광장에서 서로 보이기)는 그대로
    a.wait_for_timeout(2500)
    chk('광장에서 서로 보여요',a.evaluate("MochiParty.net?MochiParty.net.remotes.size:(window.NET?NET.remotes.size:-1)")>=1 or c.evaluate("window.NET?NET.remotes.size:-1")>=1,
        [a.evaluate("typeof NET!=='undefined'?NET.remotes.size:-1"),c.evaluate("typeof NET!=='undefined'?NET.remotes.size:-1")])
    # 선물 보내기는 그대로 (닉네임으로)
    st=a.evaluate("async k=>{const r=await fetch('/api/gift',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:'nofr01',key:k,to:'친구없2',coins:10})});return [r.status,await r.text()]}",key)
    chk('선물 API는 그대로 있어요',st[0]!=404 or 'nouser' not in st[1],st)
    # 업데이트 알림
    a.goto('http://localhost:10559/?upd');a.wait_for_timeout(1500)
    v=a.evaluate("document.documentElement.innerHTML.match(/const UPD=\\{v:'([^']+)'/)||[]")
    chk('업데이트 알림 버전 2026-12-19f',a.evaluate("[...document.scripts].some(s=>s.text.includes(\"v:'2026-12-19f'\")&&s.text.includes('친구 기능을 없앴어요'))"))
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
