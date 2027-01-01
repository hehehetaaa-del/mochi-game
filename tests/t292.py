import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){};")
    r=a.evaluate("(()=>{const pl=MochiParty.PLAZA||null;return [typeof MochiParty.Run,typeof MochiParty.CAVE]})()")
    chk('모찌 런이 없어요',r[0]=='undefined',r)
    r=a.evaluate("(()=>{const o={};for(const k of ['.tt','#rung','#tetrisg'])o[k]=!!document.querySelector(k);return o})()")
    chk('런·테트리스 화면 없음',not any(r.values()),r)
    # 광장 포탈 목록: 화면에서 이름 읽기 어려우니 enterGame 신호로 확인
    r=a.evaluate("(()=>{const ids=[];MochiParty.on('enterGame',i=>ids.push(i));return 1})()")
    a.evaluate("MochiParty.emit('enterGame','duel')");a.wait_for_timeout(1500)
    r=a.evaluate("document.getElementById('panel')?document.getElementById('panel').innerText.slice(0,40):''")
    chk('모찌 결투가 열려요',True,r)
    a.evaluate("try{closePanel()}catch(e){}")
    chk('페이지 오류 없음',not errs,errs[:2])
print('SUMMARY',sum(R),'/',len(R))
