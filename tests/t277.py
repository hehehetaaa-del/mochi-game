import json,subprocess,time,urllib.request,urllib.error,urllib.parse
# ㄱㅅㅇ 레벨을 딱 11로 바꿔요 (한 번만)
R=[];U='http://localhost:10559'
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:220])
def api(p,d=None):
    q=urllib.request.Request(U+urllib.parse.quote(p,safe='/?=&'),data=json.dumps(d).encode() if d is not None else None,headers={'content-type':'application/json'})
    try:
        with urllib.request.urlopen(q) as r:return json.loads(r.read())
    except urllib.error.HTTPError as e:return {'_err':e.code,'body':e.read().decode()}
def signup(i,n):r=api('/api/signup',{'id':i,'pw':'1234','nick':n});return {'id':i,'key':r.get('hash')}
me=lambda a:api('/api/me',a)
def start(wipe):
    subprocess.run('pkill -f "node server/server.js"',shell=True);time.sleep(.5)
    if wipe:open('/tmp/rt5/server/data.json','w').write('{"users":{},"rec":{},"worlds":{}}')
    subprocess.Popen('cd /tmp/rt5 && GH_TOKEN= PORT=10559 nohup node server/server.js > log 2>&1 &',shell=True);time.sleep(1.5)
def xp_for(lv):return sum(100+(L-1)*40 for L in range(1,lv))
def set_user(id,**kw):
    subprocess.run('pkill -TERM -f "node server/server.js"',shell=True);time.sleep(1.5)
    D=json.load(open('/tmp/rt5/server/data.json'));u=D['users'][id]
    for k,v in kw.items():
        if v is None:u.pop(k,None)
        else:u[k]=v
    json.dump(D,open('/tmp/rt5/server/data.json','w'));start(False)
# 1) 새로 가입하면 레벨 11
start(True);g=signup('gso01','ㄱㅅㅇ');m=me(g)
chk('새 계정: 레벨 11',m['lv']==11,m['lv'])
chk('알림함에 레벨 알림',any('레벨을 11로' in (x.get('m') or '') for x in m.get('inbox',[])),[x.get('m') for x in m.get('inbox',[])])
chk('앞서 준 신화 랭크는 그대로',m['rank']['t']==4,m['rank'])
# 2) 이미 레벨 16이던 계정 → 11로 내려요
set_user('gso01',xp=xp_for(16)+50,gr5=None);m=me(g)
chk('레벨 16이던 계정 → 11',m['lv']==11,m['lv'])
# 3) 레벨 5이던 계정 → 11로 올려요
set_user('gso01',xp=xp_for(5),gr5=None);m=me(g)
chk('레벨 5이던 계정 → 11',m['lv']==11,m['lv'])
# 4) 한 번만: 그 뒤 레벨이 올라도 다시 내리지 않아요
set_user('gso01',xp=xp_for(12)+10);m=me(g);api('/api/login',{'id':'gso01','pw':'1234'});start(False);m=me(g)
chk('한 번만 (그 뒤 오른 레벨 12는 그대로)',m['lv']==12,m['lv'])
o=signup('other01','다른모찌');chk('다른 사람은 그대로',me(o)['lv']==1)
print('SUMMARY',sum(R),'/',len(R))
