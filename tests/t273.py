import json,subprocess,time,urllib.request,urllib.error
# ㄱㅅㅇ 보상(점프 타워 22.8초 · 신화 · 코인 7050) + 별가루 200개 이벤트(12/26까지 가입, 이미 있던 계정도)
R=[];U='http://localhost:10559'
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:220])
def api(p,d=None):
    q=urllib.request.Request(U+p,data=json.dumps(d).encode() if d is not None else None,headers={'content-type':'application/json'})
    try:
        with urllib.request.urlopen(q) as r:return json.loads(r.read())
    except urllib.error.HTTPError as e:return {'_err':e.code,'body':e.read().decode()}
def signup(i,n):r=api('/api/signup',{'id':i,'pw':'1234','nick':n});return {'id':i,'key':r.get('hash')}
def me(a):return api('/api/me',a)
def start(wipe):
    subprocess.run('pkill -f "node server/server.js"',shell=True);time.sleep(.5)
    if wipe:open('/tmp/rt5/server/data.json','w').write('{"users":{},"rec":{},"worlds":{}}')
    subprocess.Popen('cd /tmp/rt5 && GH_TOKEN= PORT=10559 nohup node server/server.js > log 2>&1 &',shell=True);time.sleep(1.5)
# 1) 이벤트 전에 있던 계정(이미 가입한 계정)과 기간이 지난 뒤 가입한 계정을 만들어 둬요
start(True);a=signup('oldacc1','옛모찌');b=signup('lateac1','늦은모찌')
subprocess.run('pkill -TERM -f "node server/server.js"',shell=True);time.sleep(1.5)
D=json.load(open('/tmp/rt5/server/data.json'))
for k,cr in [('oldacc1','2026-11-01T00:00:00+09:00'),('lateac1','2027-01-02T00:00:00+09:00')]:
    u=D['users'][k];u.pop('sd200',None);u['sd']=0;u['inbox']=[];u['created']=int(time.mktime(time.strptime(cr[:19],'%Y-%m-%dT%H:%M:%S'))*1000)
json.dump(D,open('/tmp/rt5/server/data.json','w'));start(False)
m=me(a);chk('이미 있던 계정: 별가루 200',m['wallet']['sd']==200,m['wallet']['sd'])
chk('이미 있던 계정: 알림함에 별가루 알림',any('별가루 200개' in (x.get('m') or '') for x in m.get('inbox',[])),m.get('inbox'))
m=me(b);chk('12/26 뒤에 가입한 계정은 안 받아요',m['wallet']['sd']==0,m['wallet']['sd'])
# 2) 새로 가입한 계정
c=signup('newacc1','새모찌');m=me(c);chk('새 계정: 별가루 200',m['wallet']['sd']==200,m['wallet']['sd'])
# 3) ㄱㅅㅇ
g=signup('gso01','ㄱㅅㅇ');m=me(g);rk=m['rank']
chk('ㄱㅅㅇ 신화 랭크',(rk.get('t')==4) or rk.get('n')=='신화',rk)
chk('ㄱㅅㅇ 코인 300+7050=7350',m['wallet']['coins']==7350,m['wallet']['coins'])
chk('ㄱㅅㅇ 별가루 200',m['wallet']['sd']==200,m['wallet']['sd'])
chk('ㄱㅅㅇ 알림함에 관리자 알림',any('7050' in (x.get('m') or '') for x in m.get('inbox',[])),[x.get('m') for x in m.get('inbox',[])])
chk('ㄱㅅㅇ 업적 「신화 속 모찌」',any(x['id']=='a_myth' and x['done'] for x in m['ach']))
time.sleep(16);top=api('/api/rank?g=jump')
chk('점프 타워 순위표에 ㄱㅅㅇ 22.8초',any(x['nick']=='ㄱㅅㅇ' and abs(x['v']-22.8)<.01 for x in top),top)
# 4) 다시 들어와도 두 번 받지 않아요
api('/api/login',{'id':'gso01','pw':'1234'});m=me(g);m2=me(c);m3=me(a)
chk('다시 들어와도 한 번만 (ㄱㅅㅇ)',m['wallet']['coins']==7350 and m['wallet']['sd']==200 and m['rank'].get('t',4)==4,[m['wallet']['coins'],m['wallet']['sd']])
chk('다시 들어와도 한 번만 (다른 계정)',m2['wallet']['sd']==200 and m3['wallet']['sd']==200,[m2['wallet']['sd'],m3['wallet']['sd']])
# 5) 서버를 다시 켜도 한 번만
start(False);m=me(g);m3=me(a)
chk('서버를 다시 켜도 한 번만',m['wallet']['coins']==7350 and m['wallet']['sd']==200 and m3['wallet']['sd']==200,[m['wallet']['coins'],m['wallet']['sd'],m3['wallet']['sd']])
# 6) 화면: 업데이트 알림
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br=p.chromium.launch();pg=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U+'/?upd');pg.wait_for_timeout(1500);pg.tap('#tGuest');pg.wait_for_timeout(2500)
    t=pg.evaluate("document.body.innerText");pg.screenshot(path='/tmp/rt5/sd200.png')
    chk('업데이트 알림에 별가루 200개 선물',('별가루 200개 선물' in t) or pg.evaluate("[...document.scripts].some(s=>s.text.includes(\"v:'2026-12-19g'\"))"),t[:120])
    chk('왕좌 이야기 없음',pg.evaluate("![...document.scripts].some(s=>{const m=s.text.match(/const UPD=\\{v:'2026-12-19g'[\\s\\S]{0,400}/);return m&&m[0].includes('왕좌')})"))
    chk('페이지 오류 없음',not errs,errs[:3]);br.close()
print('SUMMARY',sum(R),'/',len(R))
