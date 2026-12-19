# 경쟁전 강등
import json,urllib.request,subprocess,time
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
def post(p,d):
    rq=urllib.request.Request('http://localhost:10559/api/'+p,data=json.dumps(d).encode(),headers={'Content-Type':'application/json'})
    try:r=urllib.request.urlopen(rq);return r.status,json.loads(r.read())
    except urllib.error.HTTPError as e:return e.code,json.loads(e.read() or '{}')
def stop():subprocess.run("pkill -TERM -f 'node server/server.js'",shell=True);time.sleep(1.2)
def start():subprocess.Popen("cd /tmp/rt5 && GH_TOKEN= PORT=10559 nohup node server/server.js > log 2>&1 &",shell=True);time.sleep(1.5)
def setrank(u,t,pp):
    stop();d=json.load(open('/tmp/rt5/server/data.json'));r=d['users'][u].setdefault('rank',{});r.update({'t':t,'p':pp,'best':max(t,r.get('best',0))});d['users'][u]['cm']=None;json.dump(d,open('/tmp/rt5/server/data.json','w'));start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader'])
    def login(u,nick):
        a=b.new_context(viewport={'width':420,'height':860}).new_page();a.on('pageerror',lambda e:errs.append(u+':'+str(e)))
        a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tJoin');a.fill('#tEmail',u);a.fill('#tPw','abcd');a.fill('#tNick',nick);a.click('#tStart');a.wait_for_timeout(3500)
        a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}");a.wait_for_timeout(500);return a
    A=login('demote1','강등이');key=A.evaluate("MochiParty.account.key");Ad=login('이태희','태희')
    def cmd(v):
        Ad.evaluate(f"MochiParty.soc.chatCommand('/경쟁전 포인트 강등이 {v}')");Ad.wait_for_timeout(1000)
        return post('me',{'id':'demote1','key':key})[1]['rank']
    def nid(): return Ad.evaluate("document.body.innerText.match(/강등이님 경쟁전 포인트[^\\n]*/)?.[0]||''")
    setrank('demote1',2,1);r=cmd(-5);chk('골드 1에서 −5 → 실버 296',r['t']==1 and r['p']==296,r)
    setrank('demote1',2,1);r=cmd(-450);chk('골드 1에서 −450 → 실버도 넘어 브론즈 (1−450+300+100=−49 → 브론즈 0)',r['t']==0 and r['p']==0,r)
    setrank('demote1',7,30);r=cmd(-50);chk('명령어: 프로 30에서 −50 → 마스터 4980',r['t']==6 and r['p']==4980,r)
    setrank('demote1',3,10);r=cmd(-30);chk('다이아 10에서 −30 → 골드 480',r['t']==2 and r['p']==480,r)
    setrank('demote1',0,10);r=cmd(-30);chk('브론즈는 0에서 멈춰요',r['t']==0 and r['p']==0,r)
    setrank('demote1',1,290);r=cmd(20);chk('올리기는 그대로 (실버 290 +20 → 골드 10)',r['t']==2 and r['p']==10,r)
    # 게임에서 지면 강등
    setrank('demote1',2,5);c,s=post('comp/start',{'id':'demote1','key':key})
    c,e=post('comp/end',{'id':'demote1','key':key,'mid':s.get('mid'),'res':[{'quit':1},{'quit':1}]})
    chk('게임에서 져서 0 아래로 → 실버로 강등 (결과에 down 표시)',e.get('down') and e['rank']['t']==1,{'total':e.get('total'),'rank':e.get('rank'),'down':e.get('down')})
    setrank('demote1',7,5);c,s=post('comp/start',{'id':'demote1','key':key})
    c,e=post('comp/end',{'id':'demote1','key':key,'mid':s.get('mid'),'res':[{'quit':1},{'quit':1}]})
    chk('프로는 게임으로는 0에서 멈춰요',e['rank']['t']==7 and e['rank']['p']==0,e.get('rank'))
    # 결과 화면 강등 표시
    A.evaluate("MochiParty.Comp.guide&&MochiParty.Comp.guide()");A.wait_for_timeout(500);g=A.evaluate("document.getElementById('panel').innerText")
    chk('경쟁전 안내에 강등 규칙','강등' in g,'')
    src=open('/home/claude/party/comp.js').read();chk('결과 화면 강등 문구',"강등됐어요" in src)
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
