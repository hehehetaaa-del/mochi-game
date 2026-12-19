import json
from playwright.sync_api import sync_playwright
R=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);errs=[]
    a=b.new_page(viewport={'width':420,'height':800});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    # 왕좌 연출
    a.evaluate("MochiParty.Comp.throneReveal({role:'keep',s:3},null)");a.wait_for_timeout(1600)
    v=a.evaluate("(()=>{const e=document.getElementById('thrRev');return e?{t:e.innerText.slice(0,120),btn:!!e.querySelector('button')}:null})()")
    a.screenshot(path='/tmp/rt5/throne.png');chk('히든 퀘스트 공개 연출이 떠요',v and v['btn'],v)
    a.evaluate("document.querySelector('#thrRev button').click()");a.wait_for_timeout(900);chk('버튼으로 닫혀요',a.evaluate("!document.getElementById('thrRev')"))
    a.evaluate("MochiParty.Comp.throneReveal({role:'take',s:3,top:'모찌왕',topP:1234},null)");a.wait_for_timeout(2200);a.screenshot(path='/tmp/rt5/throne2.png')
    chk('탈환 공개 연출',a.evaluate("!!document.getElementById('thrRev')"));a.evaluate("document.querySelector('#thrRev button').click()");a.wait_for_timeout(800)
    # 게임 팁
    a.evaluate("MochiParty.G.showHelp?MochiParty.G.showHelp():showHelp()") if False else None
    a.evaluate("MochiParty.showHelp()");a.wait_for_timeout(400);a.screenshot(path="/tmp/rt5/help.png");a.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.includes('게임 팁')).click()");a.wait_for_timeout(500)
    t=a.evaluate("(()=>{const e=document.getElementById('panel');return{tabs:e.querySelectorAll('[data-gt]').length,txt:e.innerText.slice(0,200)}})()")
    chk('게임 팁 화면',t['tabs']>=12,t);a.screenshot(path='/tmp/rt5/tips.png')
    a.evaluate("document.querySelector('#panel [data-gt=\"oneblock\"]').click()");a.wait_for_timeout(300)
    ob=a.evaluate("document.getElementById('panel').innerText");chk('원블록 팁에 아이스 섬 · 대시',('아이스' in ob and '대시' in ob),ob[:200])
    chk('팁에 히든 퀘스트 안 나와요',a.evaluate("(()=>{let s='';for(const b of document.querySelectorAll('#panel [data-gt]')){b.click();s+=document.getElementById('panel').innerText}return /왕좌|히든/.test(s)})()")==False)
    a.evaluate("document.querySelector('#panel [data-close]').click()")
    # 옛 64칸 저장 옮기기
    r=a.evaluate(f"""(()=>{{const d={OB}.dbg,w=new Uint16Array(64*64*64);w[(32*64+32)*64+32]=1;w[(40*64+10)*64+50]=7;const b=d.packWorld(w);return b}})()""")
    m=a.evaluate(f"""((b)=>{{const d={OB}.dbg;const W=d.unpackWorld(b,64*64*64);return[W[(32*64+32)*64+32],W[(40*64+10)*64+50]]}})""" ,) if False else None
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
