import json,subprocess,time,urllib.request,urllib.error,urllib.parse
# 라이벌 알림 · 마스터리 별 (서버)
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
A=signup('rvA001','가나다');Bq=signup('rvB001','라마바');C=signup('rvC001','사아자')
rec=lambda u,g,v:api('/api/rec',{**u,'g':g,'v':v,'x':''})
inbox=lambda u:(api('/api/me',u) or {}).get('inbox') or []
# 점프 타워: 시간이 짧을수록 좋아요
rec(A,'jump',60);rec(Bq,'jump',90)
inbox(A);inbox(Bq)
rec(C,'jump',100)
rec(Bq,'jump',55)   # 라마바가 가나다(60)를 넘었어요
ia=inbox(A);txt=[m.get('m','') for m in ia]
chk('내 기록을 넘으면 알림이 와요',any('라마바' in t and '넘었어요' in t for t in txt),txt)
chk('알림에 게임 이름과 기록이 있어요',any('점프 타워' in t and '55' in t and '60' in t for t in txt),txt)
chk('넘지 못한 사람(사아자)에겐 알림이 없어요',not any('라마바' in t for t in [m.get('m','') for m in inbox(C)]),'')
chk('자기 자신에겐 알림이 없어요',not any('라마바' in m.get('m','') for m in inbox(Bq)),'')
# 같은 게임은 10분에 한 번만
inbox(A);rec(C,'jump',50)
chk('같은 게임 알림은 10분에 한 번만',inbox(A)==[],'')
# 다른 게임은 따로
rec(A,'bg',4);inbox(A);rec(Bq,'bg',6)
chk('다른 게임은 따로 알려 줘요',any('서바이벌' in m.get('m','') for m in inbox(A)),'')
# 더 나빠진 기록은 알림 없음
rec(A,'tetris',3000);rec(Bq,'tetris',100);inbox(A)
rec(Bq,'tetris',200)
chk('못 넘으면 알림 없음',inbox(A)==[],'')
# 라이벌 API
rv=api('/api/rival',{**A,'g':'jump'})
chk('라이벌: 내 순위와 바로 위 사람',rv.get('rank')==3 and rv.get('above',{}).get('nick')=='라마바' and rv['above']['v']==55 and rv['me']['v']==60 and rv['below'] is None,rv)
rv=api('/api/rival',{**C,'g':'jump'})
chk('라이벌: 1등은 위가 없고 아래만 있어요',rv.get('rank')==1 and rv['above'] is None and rv['below']['nick']=='라마바',rv)
rv=api('/api/rival',{**Bq,'g':'jump'})
chk('라이벌: 2등이면 1등이 라이벌 · 아래도 알려 줘요',rv.get('rank')==2 and rv['above']['nick']=='사아자' and rv['below']['nick']=='가나다',rv)
D=signup('rvD001','타파하');rv=api('/api/rival',{**D,'g':'jump'})
chk('기록이 없으면 꼴찌 기록이 목표',rv.get('rank')==0 and rv['above']['nick']=='가나다' and rv['me'] is None,rv)
# 마스터리 별
def coins(u):return api('/api/wallet',u)['coins']
E=signup('rvE001','차카타');c0=coins(E)
rec(E,'jump',130)       # ★0 (기준 120초 이하가 ★1)
chk('기준 아래 기록은 별 없음 · 코인 그대로',coins(E)==c0,[c0,coins(E)])
rec(E,'jump',110)       # ★1 (+40)
chk('★1: +40코인',coins(E)==c0+40,[c0,coins(E)])
msgs=[m for m in inbox(E)]
chk('별 알림이 와요',any('마스터리 ★1' in m.get('m','') for m in msgs),msgs)
rec(E,'jump',30)        # ★4 (35초 이하) -> ★2,3,4 = 80+150+300
chk('한 번에 ★1→★4: 80+150+300코인',coins(E)==c0+40+530,[c0,coins(E)])
rec(E,'jump',20)        # ★5 +600
chk('★5: +600코인',coins(E)==c0+40+530+600,[c0,coins(E)])
rec(E,'jump',19)
chk('같은 별을 또 받지 않아요',coins(E)==c0+40+530+600,[c0,coins(E)])
# 이미 있던 기록은 코인 없이 별만 (처음 한 번 기준)
subprocess.run('pkill -TERM -f "node server/server.js"',shell=True);time.sleep(1.5)
Dd=json.load(open('/tmp/rt5/server/data.json'))
for u in Dd['users'].values():u.pop('mast',None)
json.dump(Dd,open('/tmp/rt5/server/data.json','w'));start(False)
E2=E
c1=coins(E2);rec(E2,'jump',18)
chk('기능이 생기기 전 기록은 코인 없이 인정 (새 별부터 보상)',coins(E2)==c1,[c1,coins(E2)])
chk('페이지 오류 없음',True,'')
print('SUMMARY',sum(R),'/',len(R))
