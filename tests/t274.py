import json,subprocess,time,urllib.request,urllib.error
# ㅎㅇㅇ 보상: 경쟁전 마스터 + 2600점 · 레벨 16 · 코인 +11000 (한 번만)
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
# 1) 새로 가입한 ㅎㅇㅇ
start(True);h=signup('hyy01','ㅎㅇㅇ');m=me(h);rk=m['rank']
chk('마스터 랭크',rk.get('t')==6 and rk.get('n')=='마스터',rk)
chk('포인트 2600',rk.get('p')==2600,rk.get('p'))
chk('레벨 16',m['lv']==16,m['lv'])
chk('코인 300+11000=11300',m['wallet']['coins']==11300,m['wallet']['coins'])
chk('업적 「마스터」 달성',any(x['id']=='a_master' and x['done'] for x in m['ach']),[x['id'] for x in m['ach'] if x['done']])
chk('알림함에 관리자 알림',any('11000' in (x.get('m') or '') for x in m.get('inbox',[])),[x.get('m') for x in m.get('inbox',[])])
other=signup('hyy02','다른모찌');mo=me(other)
chk('다른 사람은 안 받아요',mo['rank'].get('t',0)!=6 and mo['lv']<16 and mo['wallet']['coins']<1000,[mo['rank'],mo['lv'],mo['wallet']['coins']])
api('/api/login',{'id':'hyy01','pw':'1234'});m=me(h)
chk('다시 들어와도 한 번만',m['rank']['p']==2600 and m['wallet']['coins']==11300 and m['lv']==16,[m['rank']['p'],m['wallet']['coins'],m['lv']])
start(False);m=me(h)
chk('서버를 다시 켜도 한 번만',m['rank']['p']==2600 and m['wallet']['coins']==11300,[m['rank']['p'],m['wallet']['coins']])
# 2) 이미 마스터 1000점이던 계정이면 1000+2600=3600
subprocess.run('pkill -TERM -f "node server/server.js"',shell=True);time.sleep(1.5)
D=json.load(open('/tmp/rt5/server/data.json'));u=D['users']['hyy01'];u.pop('gr3',None);u['rank']['t']=6;u['rank']['p']=1000;u['coins']=500
json.dump(D,open('/tmp/rt5/server/data.json','w'));start(False);m=me(h)
chk('이미 마스터였다면 점수에 더해요 (1000+2600)',m['rank']['t']==6 and m['rank']['p']==3600,m['rank'])
chk('코인은 더해요 (500+11000)',m['wallet']['coins']==11500,m['wallet']['coins'])
print('SUMMARY',sum(R),'/',len(R))
