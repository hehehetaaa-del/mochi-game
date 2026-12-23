import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)));a.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'Failed to load' not in m.text else 0)
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){};localStorage.setItem('mochi_gh_oneblock','1')")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300)
    a.click('button[data-k="mode"][data-v="creative"]');a.wait_for_timeout(200);a.click('#obsGo');a.wait_for_timeout(3500);a.evaluate("closePanel()")
    a.wait_for_function(f"{OB}.PL.ground",timeout=20000);a.wait_for_timeout(1500)
    a.evaluate(f"(()=>{{const s={S};s.gm='s';s.tipGiven=0;s.slots.fill(null)}})()");a.wait_for_timeout(1200)
    r=a.evaluate(f"(()=>{{const s={S};return [s.tipGiven,s.slots.filter(q=>q&&q.k==='tip_book').length]}})()")
    a.evaluate(f"{S}.gm='c'")
    chk('시작하면 팁 책을 한 권 줘요',r==[1,1],r)
    a.evaluate(f"(()=>{{const s={S};const i=s.slots.findIndex(q=>q&&q.k==='tip_book');s.sel=i}})()")
    a.evaluate(f"{OB}.tips.openTips()");a.wait_for_timeout(300)
    r=a.evaluate("document.getElementById('panel').innerText")
    chk('팁 책 첫 쪽(시작 팁)',('시작 팁' in r) and ('제작대' in r),r[:60])
    for t,words in [('w',['돌 칼','철 칼','다이아몬드 칼','별빛 검']),('a',['철 세트','다이아몬드 세트','가죽 세트']),('m',['화로','마법 책상','모루'])]:
        h=a.evaluate(f"{OB}.tips.tipHTML('{t}')")
        chk('팁 책 '+t+' 쪽 내용',all(w in h for w in words),[w for w in words if w not in h])
    a.evaluate(f"{OB}.tips.openTips('w')");a.wait_for_timeout(200)
    a.click('#panel [data-t="a"]');a.wait_for_timeout(300)
    r=a.evaluate("document.getElementById('panel').innerText")
    chk('쪽 버튼이 눌려요',('방어구' in r) and ('만드는 법' in r),r[:40])
    a.evaluate("closePanel()")
    # 모루
    def anv(x,y):
        return a.evaluate(f"(()=>{{const s={S};s.anv=[{x},{y}];s.invV++;const R={OB}.tips.anvilResult();return R&&[R.q.k,JSON.stringify(R.q.e||null),R.cost,!!R.sw]}})()")
    r=anv("{k:'sword3',n:1,d:100}","{k:'ebook',n:1,e:{sharp:2}}")
    chk('장비 + 마법 책(왼쪽 장비)',r and r[0]=='sword3' and 'sharp' in r[1],r)
    r=anv("{k:'ebook',n:1,e:{sharp:2}}","{k:'sword3',n:1,d:100}")
    chk('마법 책 + 장비(책이 왼쪽)',r and r[0]=='sword3' and 'sharp' in r[1] and r[3],r)
    r=anv("{k:'ebook',n:1,e:{sharp:2}}","{k:'ebook',n:1,e:{unb:1}}")
    chk('책 + 책 (다른 마법이 합쳐져요)',r and r[0]=='ebook' and 'sharp' in r[1] and 'unb' in r[1],r)
    r=anv("{k:'ebook',n:1,e:{sharp:2}}","{k:'ebook',n:1,e:{sharp:2}}")
    chk('같은 마법 책 둘 → 한 단계 위',r and '"sharp":3' in r[1],r)
    r=anv("{k:'chest_iron',n:1,d:50,e:{prot:1}}","{k:'ebook',n:1,e:{prot:3,sharp:2}}")
    chk('갑옷에는 맞는 마법만 붙어요',r and '"prot":3' in r[1] and 'sharp' not in r[1],r)
    r=anv("{k:'sword3',n:1,d:100}","{k:'ebook',n:1,e:{prot:2}}")
    chk('못 붙이는 마법이면 결과가 없어요',r is None,r)
    # 받기
    r=a.evaluate(f"(()=>{{const s={S};s.gm='c';s.slots=[];s.anv=[{{k:'ebook',n:2,e:{{sharp:2}}}},{{k:'sword3',n:1,d:100}}];s.invV++;{OB}.tips.takeAnvil();return [s.anv[0]&&s.anv[0].n,s.anv[1],s.slots.filter(Boolean).map(q=>q.k+JSON.stringify(q.e||0))]}})()")
    chk('책이 왼쪽일 때 받으면 장비는 사라지고 책 한 권만 줄어요',r[0]==1 and r[1] is None and True,r)
    chk('페이지 오류 없음',errs==[],errs)
    b.close()
print('SUMMARY',sum(R),'/',len(R))
