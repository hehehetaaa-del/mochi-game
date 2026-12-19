import json,subprocess,time,urllib.request,urllib.error
# 아이디 정성윤 · 닉네임 정성윤석열 계정 복구
R=[];U='http://localhost:10559'
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:240])
def api(p,d=None):
    q=urllib.request.Request(U+urllib.parse.quote(p,safe='/?=&'),data=json.dumps(d).encode() if d is not None else None,headers={'content-type':'application/json'})
    try:
        with urllib.request.urlopen(q) as r:return json.loads(r.read())
    except urllib.error.HTTPError as e:return {'_err':e.code,'body':e.read().decode()}
import urllib.parse
def signup(i,n):r=api('/api/signup',{'id':i,'pw':'1234','nick':n});return {'id':i,'key':r.get('hash')}
def me(a):return api('/api/me',a)
def start(wipe):
    subprocess.run('pkill -f "node server/server.js"',shell=True);time.sleep(.5)
    if wipe:open('/tmp/rt5/server/data.json','w').write('{"users":{},"rec":{},"worlds":{}}')
    subprocess.Popen('cd /tmp/rt5 && GH_TOKEN= PORT=10559 nohup node server/server.js > log 2>&1 &',shell=True);time.sleep(1.5)
# 1) 아이디가 다르면 같은 닉네임이어도 안 받아요
start(True);o=signup('jsy9999','정성윤석열');m=me(o)
chk('다른 아이디는 안 받아요',m['wallet']['coins']==300 and m['lv']<13 and m['rank']['t']==0,[m['wallet']['coins'],m['lv'],m['rank']['t']])
# 2) 진짜 계정
start(True);a=signup('정성윤','정성윤석열');m=me(a);w=m['wallet'];own=w['own']
chk('코인 9000',w['coins']==9000,w['coins'])
chk('레벨 13',m['lv']==13,m['lv'])
chk('경쟁전 마스터',m['rank']['t']==6 and m['rank']['n']=='마스터',m['rank'])
fruit=['sk_tangerine','sk_strawberry','sk_peach','sk_lemon','sk_blueberry','sk_grape','sk_pineapple','sk_watermelon','sk_melon']
chk('과일 모찌 전부',all(k in own for k in fruit),[k for k in fruit if k not in own])
chk('눈꽃 · 불꽃 · 무지개 모찌',all(k in own for k in ['sk_snow','sk_fire','sk_rainbow']))
chk('무지개 모찌 장착',w['eq']['s']=='sk_rainbow',w['eq'])
chk('무지개 모찌 풀강 (3단계 1200)',w['skx'].get('sk_rainbow',0)>=1200,w['skx'])
chk('패스 무료 줄 스킨(구름 · 민트)도 있어요',all(k in own for k in ['sk_cloud','sk_mint']))
ps=api('/api/pass',a)
chk('시즌 패스 30레벨 (끝까지)',ps['lv']==30 and ps['max']==30,[ps['lv'],ps['xp']])
chk('패스 무료 보상 30개 모두 받음 처리',sorted(ps['f'])==list(range(1,31)),ps['f'])
c0=me(a)['wallet']['coins'];cl=api('/api/pass/claim',a);c1=me(a)['wallet']['coins']
chk('받기를 눌러도 코인이 또 들어오지 않아요',c1==c0 and not cl.get('got'),[c0,c1,cl.get('got')])
chk('알림함에 복구 알림',any('복구' in (x.get('m') or '') for x in m.get('inbox',[])),[x.get('m') for x in m.get('inbox',[])])
time.sleep(16);top=api('/api/rank?g=oneblock')
chk('원블록 순위표 7일차',any(x['nick']=='정성윤석열' and x['v']==7 for x in top),top)
api('/api/login',{'id':'정성윤','pw':'1234'});start(False);m=me(a)
chk('다시 들어오거나 서버를 다시 켜도 한 번만',m['wallet']['coins']==9000 and m['lv']==13,[m['wallet']['coins'],m['lv']])
# 3) 관리자 계정은 모든 스킨
ad=signup('이태희','이태희');m=me(ad);own=m['wallet']['own']
ALL=['sk_tangerine','sk_strawberry','sk_peach','sk_lemon','sk_blueberry','sk_grape','sk_pineapple','sk_watermelon','sk_melon','sk_mint','sk_cloud','sk_choco','sk_panda','sk_sakura','sk_galaxy','sk_snow','sk_fire','sk_rainbow','sk_aurora','sk_king']
chk('관리자: 모든 스킨 20개',all(k in own for k in ALL),[k for k in ALL if k not in own])
chk('관리자: 사진 모찌는 그대로 (사진 올리기 필요)','sk_photo' not in own)
nb=signup('normal01','보통모찌');chk('일반 계정은 스킨을 안 받아요',not any(k in me(nb)['wallet']['own'] for k in ALL))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br=p.chromium.launch();pg=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U+'/');pg.wait_for_timeout(1500);pg.tap('#tLogin') if pg.query_selector('#tLogin') else None
    pg.evaluate("()=>{}");pg.wait_for_timeout(300)
    try:
        pg.fill('#tEmail','정성윤');pg.fill('#tPw','1234');pg.tap('#tStart');pg.wait_for_timeout(3000);pg.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    except Exception as e:print('login ui',e)
    pg.wait_for_timeout(1000);pg.screenshot(path='/tmp/rt5/jsy.png')
    chk('화면에서 로그인 · 무지개 모찌 장착',pg.evaluate("(MochiParty.account||{}).nick")=='정성윤석열',pg.evaluate("(MochiParty.account||{}).nick"))
    chk('페이지 오류 없음',not errs,errs[:3]);br.close()
print('SUMMARY',sum(R),'/',len(R))
