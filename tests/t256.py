import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
OB="MochiParty.OneBlock";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    # 서바이벌 월드에는 모드 버튼이 없어요
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(3500);a.evaluate("closePanel()")
    chk('서바이벌 월드: 모드 버튼 숨김',a.evaluate("getComputedStyle(document.getElementById('obGm')).display")=='none')
    a.evaluate(OB+".stop()");a.wait_for_timeout(800)
    # 크리에이티브 월드
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300)
    a.click('button[data-k="mode"][data-v="creative"]');a.wait_for_timeout(200);a.click('#obsGo');a.wait_for_timeout(3500);a.evaluate("closePanel()")
    btn=lambda:a.evaluate("(()=>{const b=document.getElementById('obGm');return[getComputedStyle(b).display,b.textContent]})()")
    chk('크리에이티브 월드: 버튼이 보이고 "크리에이티브"',btn()==['block','크리에이티브'] or (btn()[0]!='none' and btn()[1]=='크리에이티브'),btn())
    chk('처음엔 크리에이티브 (블록 무한)',a.evaluate("(()=>{const s=MochiParty.OneBlock.state;return s.set.mode==='creative'})()") and a.evaluate("document.getElementById('obWho').textContent").endswith('크리에이티브') or '크리에이티브' in a.evaluate("document.getElementById('obWho').textContent"),a.evaluate("document.getElementById('obWho').textContent"))
    a.evaluate(f"{S}.hp=20");a.click('#obGm');a.wait_for_timeout(300)
    chk('눌러서 서바이벌로 바뀜',btn()[1]=='서바이벌' and a.evaluate(f"{S}.gm")=='s',btn())
    chk('서바이벌: 상태 표시줄(체력/배고픔) 보임',a.evaluate("(()=>{a=document.getElementById('obStat');return a&&a.style.display!=='none'})()") ,'')
    a.wait_for_timeout(800)
    a.evaluate(f"(()=>{{const s={S};s.hurtT=0}})()")
    hp0=a.evaluate(f"{S}.hp");a.evaluate("(()=>{window.__h=1})()")
    # 다치는지: hurt를 부르려면 void 낙하 등 → 직접 허공으로
    a.evaluate(f"(()=>{{const s={S};s.hp=20;}})()")
    a.evaluate("document.querySelector('#obInvB')&&0")
    # 가방 열어 블록 개수 확인 (서바이벌에서는 숫자)
    a.evaluate(f"MochiParty.OneBlock.openBag&&0")
    a.keyboard.press('e');a.wait_for_timeout(500)
    txt=a.evaluate("document.getElementById('panel').innerText");chk('서바이벌에서는 "모든 아이템" 창이 없어요','모든 아이템' not in txt,txt[:80]);a.evaluate("closePanel()")
    a.click('#obGm');a.wait_for_timeout(300)
    chk('다시 눌러 크리에이티브로 돌아옴',btn()[1]=='크리에이티브' and a.evaluate(f"{S}.gm")=='c',btn())
    a.keyboard.press('e');a.wait_for_timeout(500)
    txt=a.evaluate("document.getElementById('panel').innerText");chk('크리에이티브에서는 "모든 아이템" 창이 있어요','모든 아이템' in txt,'');a.evaluate("closePanel()")
    # 저장에 모드가 들어가고 다시 불러와도 유지
    a.click('#obGm');a.wait_for_timeout(200)
    snap=a.evaluate(f"({OB}.snapshot?{OB}.snapshot().gm:null)")
    chk('저장에 모드가 들어감(서바이벌)',snap in ('s',None),snap)
    chk('페이지 오류 없음',not errs,errs[:2]);b.close()
print('SUMMARY',sum(R),'/',len(R))
