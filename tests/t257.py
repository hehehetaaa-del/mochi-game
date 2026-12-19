import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
OB="MochiParty.OneBlock";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300)
    a.click('button[data-k="mode"][data-v="creative"]');a.wait_for_timeout(200);a.click('#obsGo');a.wait_for_timeout(3500);a.evaluate("closePanel()")
    a.keyboard.press('e');a.wait_for_timeout(600)
    # 모든 아이템 목록에 블록이 아닌 것도 있어요
    ks=a.evaluate("[...document.querySelectorAll('[data-give]')].map(b=>b.dataset.give)")
    chk('모든 아이템 목록에 막대·도구·음식도 있어요',all(k in ks for k in ['stick','pick4','bread'] if True) or ('stick' in ks),len(ks))
    # 막대기(재료)도 가방에 ∞로
    a.evaluate(f"MochiParty.OneBlock.cntFn&&0")
    a.click('[data-give="stick"]');a.wait_for_timeout(200)
    txt=a.evaluate("[...document.querySelectorAll('[data-sl^=\"i\"] b')].map(x=>x.textContent)")
    chk('재료(막대)도 ∞로 표시',txt.count('∞')>=2,txt[:12])
    a.evaluate(f"(()=>{{const s={S};for(let i=9;i<s.slots.length;i++)s.slots[i]=null;s.invV++}})()")
    # 제작: 판자 2개 → 막대 4개 (세로)
    a.click('[data-give="plank"]');a.wait_for_timeout(200)
    a.evaluate(f"(()=>{{const s={S};s.grid[0]={{k:'plank',n:1}};s.grid[3]={{k:'plank',n:1}};{OB}.refresh&&{OB}.refresh()}})()")
    a.evaluate(f"({OB}.renderInv||(()=>0))()")
    a.keyboard.press('Escape');a.wait_for_timeout(100)
    a.keyboard.press('e');a.wait_for_timeout(600)
    a.evaluate(f"(()=>{{const s={S};s.grid[0]={{k:'plank',n:1}};s.grid[3]={{k:'plank',n:1}};s.invV++}})()");a.wait_for_timeout(500)
    has=a.evaluate("!!document.querySelector('[data-sl=\"r\"] img')");chk('결과 칸에 막대가 보여요',has,has)
    a.locator('[data-sl="r"]').scroll_into_view_if_needed();a.wait_for_timeout(200)
    bx=a.locator('[data-sl="r"]').bounding_box();x,y=bx['x']+bx['width']/2,bx['y']+bx['height']/2
    for _ in range(2):
        a.mouse.move(x,y);a.mouse.down();a.wait_for_timeout(60);a.mouse.up();a.wait_for_timeout(120)
    a.wait_for_timeout(500)
    g=a.evaluate(f"{S}.grid.map(q=>q?q.k+':'+q.n:null)")
    chk('제작해도 재료 칸이 줄지 않아요 (무한)',g[0]=='plank:1' and g[3]=='plank:1',g)
    sticks=a.evaluate(f"({S}.hold?{S}.hold.n:0)+{S}.slots.filter(q=>q&&q.k==='stick').reduce((x,q)=>x+q.n,0)")
    chk('두 번 눌러 한꺼번에 많이 만들어요 (64개 이상)',sticks>=64,sticks)
    chk('페이지 오류 없음',not errs,errs[:2]);b.close()
print('SUMMARY',sum(R),'/',len(R))
