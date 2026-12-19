# 관전: 술래잡기 · 물풍선 · 결투
import json,sys
from playwright.sync_api import sync_playwright
R=[];errs=[]
def ok(n,c,i=''):R.append(bool(c));print('PASS' if c else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
def login(b,u):
    c=b.new_context(viewport={'width':844,'height':390});a=c.new_page();a.on('pageerror',lambda e:errs.append(u+':'+str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1800);a.click('#tJoin');a.fill('#tEmail',u);a.fill('#tPw','abcd');a.fill('#tNick',u[:3]+u[-1]+u[-4:-1]);a.click('#tStart');a.wait_for_timeout(2500)
    a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}");return a
GAMES=[('tag','Tag','openLobby','술래잡기'),('balloon','Balloon','openLobby','물풍선 전쟁'),('duel','Duel','open','모찌 결투')]
with sync_playwright() as p:
    b=p.chromium.launch()
    only=sys.argv[1:] 
    for gi,(g,obj,op,nm) in enumerate(GAMES):
        if only and g not in only:continue
        A=login(b,f'sp{g}h');B=login(b,f'sp{g}g');C=login(b,f'sp{g}c')
        A.evaluate(f"MochiParty.{obj}.{op}()");A.wait_for_timeout(500);A.click('[data-n="2"]');A.wait_for_timeout(1200)
        B.evaluate(f"MochiParty.{obj}.{op}()");B.wait_for_timeout(1500);B.screenshot(path=f'/tmp/rt5/spB_{g}.png');A.screenshot(path=f'/tmp/rt5/spA_{g}.png');B.click('[data-j]',timeout=5000);A.wait_for_timeout(5000)
        ok(f'{nm}: 둘이 게임 시작',A.evaluate(f"MochiParty.{obj}.running") and B.evaluate(f"MochiParty.{obj}.running"))
        A.wait_for_timeout(2500)
        C.evaluate("MochiParty.Spectate.open()");C.wait_for_timeout(600);t=C.inner_text('#panel')
        ok(f'{nm}: 관전 목록에 보여요',nm in t,t[:160])
        C.evaluate("(()=>{const b=document.querySelector('[data-sp]');if(b)b.click()})()");C.wait_for_timeout(7000)
        st=C.evaluate(f"(()=>{{const S=MochiParty.{obj}.state;return{{run:MochiParty.{obj}.running,spec:S.spec,n:S.list.length,me:S.me&&S.me.name,bar:document.getElementById('gSpecN')&&document.getElementById('gSpecN').textContent}}}})()")
        ok(f'{nm}: 관전자는 게임에 안 나오고 두 사람을 봐요',st['run'] and st['spec'] and st['n']==2 and st['me'] and st['me'] in st['bar'],st)
        nA=A.evaluate(f"MochiParty.{obj}.state.list.length");ok(f'{nm}: 하는 사람 화면에 관전자가 안 생겨요',nA==2,nA)
        C.screenshot(path=f'/tmp/rt5/spec_{g}.png')
        m0=st['me'];C.click('#gSpecNext');C.wait_for_timeout(400);m1=C.evaluate(f"MochiParty.{obj}.state.me.name");ok(f'{nm}: 다른 사람 ▶',m1!=m0,[m0,m1])
        hid=C.evaluate("[...document.querySelectorAll('#tgDash,#tgTrap,#blThrow,#duAtk,#duPar')].filter(e=>e.offsetParent).length");ok(f'{nm}: 관전 중엔 조작 버튼 숨김',hid==0,hid)
        C.click('#gSpecOut');C.wait_for_timeout(800);ok(f'{nm}: 나가기',not C.evaluate(f"MochiParty.{obj}.running") and C.evaluate("getComputedStyle(document.getElementById('gSpec')).display")=='none')
        for x in (A,B):x.evaluate(f"MochiParty.{obj}.stop()")
        for x in (A,B,C):x.context.close()
    ok('페이지 오류 없음',not errs,errs[:4]);b.close()
print('SUMMARY',sum(R),'/',len(R))
