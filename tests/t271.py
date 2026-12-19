import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:200])
with sync_playwright() as p:
    b=p.chromium.launch();a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500)
    a.fill('#tId','mgjtest') if a.query_selector('#tId') else None
    ids=a.evaluate("[...document.querySelectorAll('#title input')].map(i=>i.id)");print(ids)
    a.fill('#'+ids[0],'mgjtest');a.fill('#'+ids[1],'abcd1234');a.keyboard.press('Enter');a.wait_for_timeout(3500)
    me=a.evaluate("(()=>{const m=MochiParty.soc&&MochiParty.soc.me;return m?{lv:m.lv,rank:m.rank,tt:m.tt}:null})()")
    w=a.evaluate("MochiParty.coins!=null?MochiParty.coins:(MochiParty.wallet||null)")
    chk('레벨 11',me and me['lv']==11,me)
    chk('경쟁전 신화 710점',me and me['rank'] and json.dumps(me['rank'],ensure_ascii=False).find('710')>=0,me and me['rank'])
    txt=a.evaluate("document.body.innerText");chk('코인 9760',('9760' in txt) or ('9,760' in txt) or w==9760,w)
    chk('무지개 스킨 입음',a.evaluate("JSON.stringify(MochiParty.settings.eq||MochiParty.eq||{})").find('sk_rainbow')>=0 or 'rainbow' in a.evaluate("JSON.stringify(MochiParty.me||{})"),a.evaluate("JSON.stringify(MochiParty.settings.eq||null)"))
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
