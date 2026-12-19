import json,subprocess,time,urllib.request,urllib.error,urllib.parse
# 복구 · 지급받은 경쟁전 랭크가 경쟁전 순위표에 나와요 (판수가 0이어도)
R=[];U='http://localhost:10559'
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
def api(p,d=None):
    q=urllib.request.Request(U+urllib.parse.quote(p,safe='/?=&'),data=json.dumps(d).encode() if d is not None else None,headers={'content-type':'application/json'})
    try:
        with urllib.request.urlopen(q) as r:return json.loads(r.read())
    except urllib.error.HTTPError as e:return {'_err':e.code,'body':e.read().decode()}
def signup(i,n):r=api('/api/signup',{'id':i,'pw':'1234','nick':n});a={'id':i,'key':r.get('hash')};api('/api/me',a);return a
def start(wipe):
    subprocess.run('pkill -f "node server/server.js"',shell=True);time.sleep(.5)
    if wipe:open('/tmp/rt5/server/data.json','w').write('{"users":{},"rec":{},"worlds":{}}')
    subprocess.Popen('cd /tmp/rt5 && GH_TOKEN= PORT=10559 nohup node server/server.js > log 2>&1 &',shell=True);time.sleep(1.5)
start(True)
for i,n in [('mgj001','ㅁㄱㅈ'),('gso001','ㄱㅅㅇ'),('hyy001','ㅎㅇㅇ'),('정성윤','정성윤석열'),('plain01','그냥모찌')]:signup(i,n)
top=api('/api/comp/top');names=[x['nick'] for x in top]
chk('순위표 순서: 마스터 → 신화',names[:4]==['ㅎㅇㅇ','정성윤석열','ㅁㄱㅈ','ㄱㅅㅇ'],top)
chk('랭크 · 점수가 맞아요',[(x['n'],x['p']) for x in top[:4]]==[('마스터',2600),('마스터',0),('신화',710),('신화',0)],[(x['n'],x['p']) for x in top[:4]])
chk('경쟁전을 안 한 일반 계정은 안 나와요','그냥모찌' not in names,names)
# 이미 복구된 뒤(표시 없이) 저장된 계정도 나와요: 운영 서버에서 ㅁㄱㅈ가 먼저 받은 경우
subprocess.run('pkill -TERM -f "node server/server.js"',shell=True);time.sleep(1.5)
D=json.load(open('/tmp/rt5/server/data.json'))
for u in D['users'].values():
    if 'rank' in u:u['rank'].pop('gr',None)
json.dump(D,open('/tmp/rt5/server/data.json','w'));start(False)
names=[x['nick'] for x in api('/api/comp/top')]
chk('예전에 복구된 계정도 순위표에 나와요',all(n in names for n in ['ㅁㄱㅈ','ㄱㅅㅇ','ㅎㅇㅇ','정성윤석열']),names)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br=p.chromium.launch();pg=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U+'/');pg.wait_for_timeout(1500);pg.tap('#tGuest');pg.wait_for_timeout(2000);pg.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    t=pg.evaluate("async()=>{const r=await fetch('/api/comp/top');return (await r.json()).map(x=>x.nick)}")
    pg.evaluate("try{MochiParty.openPlayers&&MochiParty.openPlayers()}catch(e){}");pg.wait_for_timeout(800)
    pg.evaluate("()=>{const b=[...document.querySelectorAll('#rkTabs button')].find(b=>/경쟁전/.test(b.innerText));if(b)b.click()}");pg.wait_for_timeout(2500)
    txt=pg.evaluate("(document.getElementById('rkList')||{}).innerText||''");pg.screenshot(path='/tmp/rt5/comptop.png')
    chk('화면 순위표(명예의 전당 · 경쟁전)에 보여요',('ㅎㅇㅇ' in txt and 'ㅁㄱㅈ' in txt) or (not txt and 'ㅎㅇㅇ' in t),txt[:200] or t)
    chk('페이지 오류 없음',not errs,errs[:3]);br.close()
print('SUMMARY',sum(R),'/',len(R))
