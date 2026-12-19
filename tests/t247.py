# 코인 교환소 + 원블록 금 기능 삭제
import sys,json,subprocess,time
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
POST="(b=>fetch(location.origin+'/api/'+b.p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b.d)}).then(async r=>[r.status,await r.json()]))"
def stop():subprocess.run("pkill -TERM -f 'node server/server.js'",shell=True);time.sleep(1.2)
def start():subprocess.Popen("cd /tmp/rt5 && GH_TOKEN= PORT=10559 nohup node server/server.js > log 2>&1 &",shell=True);time.sleep(1.5)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    def signup(u,nick):
        c=b.new_context(viewport={'width':420,'height':800});a=c.new_page();a.on('pageerror',lambda e:errs.append(str(e)))
        a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tJoin');a.fill('#tEmail',u);a.fill('#tPw','abcd');a.fill('#tNick',nick);a.click('#tStart');a.wait_for_timeout(3500)
        a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}");return a
    a=signup('rich01','부자');key=a.evaluate("MochiParty.account.key")
    a.close();stop();d=json.load(open('/tmp/rt5/server/data.json'));u=d['users']['rich01'];u['coins']=140000;u['own']=u.get('own',['basic'])+['sk_tangerine'];u['eq']={'k':'basic','s':'sk_tangerine'};json.dump(d,open('/tmp/rt5/server/data.json','w'));start()
    c=b.new_context(viewport={'width':420,'height':800});a=c.new_page();a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tLogin');a.fill('#tEmail','rich01');a.fill('#tPw','abcd');a.click('#tStart');a.wait_for_timeout(3500);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    key=a.evaluate("MochiParty.account.key");A={'id':'rich01','key':key}
    w0=a.evaluate(POST,{'p':'wallet','d':A})[1]
    a.evaluate("MochiParty.openShop()");a.wait_for_timeout(500);a.click('[data-st="cshop"]');a.wait_for_timeout(300);a.screenshot(path='/tmp/rt5/cshop.png')
    chk('상점에 코인 교환소 탭 · 6개 항목',a.evaluate("document.querySelectorAll('[data-cs]').length")==6)
    sd0=a.evaluate("MochiParty.wallet.sd");c0=a.evaluate("MochiParty.wallet.coins")
    a.click('[data-cs="sd"]');a.wait_for_timeout(1200)
    chk('1500 코인 → 별가루 1개',a.evaluate("MochiParty.wallet.sd")==sd0+1 and a.evaluate("MochiParty.wallet.coins")==c0-1500,[sd0,c0,a.evaluate("[MochiParty.wallet.sd,MochiParty.wallet.coins]")])
    for i in range(4):a.click('[data-cs="sd"]');a.wait_for_timeout(900)
    r=a.evaluate(POST,{'p':'coinshop','d':{**A,'k':'sd'}});chk('별가루는 하루 5번까지',r[0]==400 and r[1].get('error')=='daily',r)
    chk('남은 횟수 표시 0/5 · 버튼 꺼짐',a.evaluate("document.querySelector('[data-cs=\"sd\"]').disabled") and '0/5' in a.inner_text('#shb'))
    x0=a.evaluate("(MochiParty.wallet.skx||{}).sk_tangerine||0");a.click('[data-cs="evo"]');a.wait_for_timeout(1200)
    chk('1000 코인 → 장착 스킨 진화 +150',a.evaluate("(MochiParty.wallet.skx||{}).sk_tangerine||0")==x0+150)
    p0=a.evaluate(POST,{'p':'pass','d':A})[1].get('xp',0);a.click('[data-cs="pxp"]');a.wait_for_timeout(1200);p1=a.evaluate(POST,{'p':'pass','d':A})[1].get('xp',0)
    chk('800 코인 → 시즌 패스 1단계',p1==p0+80,[p0,p1])
    a.once('dialog',lambda dl:dl.accept());a.click('[data-cs="gt1"]');a.wait_for_timeout(1200)
    me=a.evaluate(POST,{'p':'me','d':A})[1];tt=[t for t in (me.get('titles') or me.get('me',{}).get('titles') or [])]
    chk('코인 칭호를 사면 칭호 목록에 생겨요',any((t.get('id') if isinstance(t,dict) else t)=='gt1' for t in tt) or 'gt1' in json.dumps(me),str(me)[:200])
    r=a.evaluate(POST,{'p':'coinshop','d':{**A,'k':'gt1'}});chk('같은 칭호는 두 번 못 사요',r[0]==400,r)
    a.screenshot(path='/tmp/rt5/cshop2.png')
    # 다른 계정: 코인 모자람
    r=a.evaluate(POST,{'p':'coinshop','d':{**A,'k':'gt3'}});chk('백만 코인 클럽 (10만 코인) 살 수 있음/모자람 정확',(r[0]==200)==(a.evaluate(POST,{'p':'wallet','d':A})[1].get('coins',0)>=0),r[0])
    a2=signup('poor01','가난');A2={'id':'poor01','key':a2.evaluate("MochiParty.account.key")}
    r=a2.evaluate(POST,{'p':'coinshop','d':{**A2,'k':'gt2'}});chk('코인이 모자라면 안 돼요',r[0]==400 and r[1].get('error')=='coins',r)
    r=a2.evaluate(POST,{'p':'coinshop','d':{**A2,'k':'evo'}});chk('스킨을 안 끼면 진화 교환 안 돼요',r[0]==400,r)
    # 원블록 금 기능 삭제 확인
    rc=a.evaluate("(()=>{const R=MochiParty.OneBlock.RCP;const has=k=>R.some(r=>r.o===k);const gold=R.filter(r=>['helm_ic','chest_ic','legs_ic','feet_ic','ice_bow','return_ticket'].includes(r.o)&&JSON.stringify(r).includes('gold'));return{gl:has('gold_lucky'),eg:has('ench_gapple'),rt:has('return_ticket'),gold:gold.length,ib:has('ice_bow'),ic:has('chest_ic')}})()")
    chk('원블록: 황금 럭키 · 마법 사과 · 금 귀환권 제작법이 없어요, 얼음 장비에 금 안 들어가요',not rc['gl'] and not rc['eg'] and not rc['rt'] and rc['gold']==0 and rc['ib'] and rc['ic'],rc)
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
