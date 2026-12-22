import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':900,'height':500});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1200);a.click('#tGuest');a.wait_for_timeout(800)
    a.evaluate("closePanel();try{MochiParty.Tut.end()}catch(e){}")
    r=a.evaluate("(()=>{const T=MochiParty.Kart.TRACKS;return [T.length,T.slice(9).map(t=>t.id+':'+t.nm)]})()")
    chk('코스가 13개로 늘었어요',r[0]==13,r)
    for tk in (10,11,12):
        a.evaluate(f"MochiParty.Kart.start({tk},null,2)");a.wait_for_timeout(9000)
        r=a.evaluate("(()=>{const K=MochiParty.Kart,S=K.state;return [K.running,S.list.length,Math.max(...S.list.filter(q=>q.bot||q.isBot||!q.me).map(q=>q.s||0)),S.tr&&S.tr.n]})()")
        chk(f'코스 {tk+1}: 시작하고 컴퓨터 카트가 달려요',r[0] and r[1]>=2 and r[2]>100,r)
        if tk==10:a.screenshot(path='/tmp/kart11.png')
        a.evaluate("MochiParty.Kart.stop(true)")
    a.evaluate("MochiParty.Kart.start(12,null,2)");a.wait_for_timeout(2000);a.screenshot(path='/tmp/kart13.png')
    chk('페이지 오류 없음',errs==[],errs)
    b.close()
print('SUMMARY',sum(R),'/',len(R))
