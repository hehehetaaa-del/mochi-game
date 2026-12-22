import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':900,'height':500});a.on('pageerror',lambda e:errs.append(str(e)));a.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'TUNNEL' not in m.text and 'Failed to load' not in m.text else 0)
    a.goto('http://localhost:10559/');a.wait_for_timeout(1200);a.click('#tGuest');a.wait_for_timeout(800)
    a.evaluate("closePanel();try{MochiParty.Tut.end()}catch(e){}")
    # 열린 광장 맵
    a.evaluate("MochiParty.Tag.start(4,null,0)");a.wait_for_timeout(1500)
    r=a.evaluate("(()=>{const T=MochiParty.Tag;return [T.map,T.MAPS.length,T.state.list.length]})()")
    chk('초원 광장 맵으로 시작해요',r==[0,2,4],r)
    a.evaluate("MochiParty.Tag.stop(true)")
    # 얼음 연못
    a.evaluate("MochiParty.Tag.start(4,null,1)");a.wait_for_timeout(1500)
    r=a.evaluate("(()=>{const T=MochiParty.Tag,S=T.state,m=T.MAPS[1];const sp=[[3,1],[36,24],[36,1],[3,24],[20,12],[20,24]].map(([x,y])=>T.blockedAt(x*32+16,y*32+16));return [T.map,S.list.length,sp.some(x=>x),m.join('').split('I').length-1]})()")
    chk('얼음 연못 맵: 시작 자리가 모두 비어 있어요',r[0]==1 and r[2]==False and r[3]>200,r)
    a.screenshot(path='/tmp/tag2.png')
    # 얼음 위에서 미끄러짐: 같은 입력 후 손을 떼면 얼음이 땅보다 오래 밀려요
    a.wait_for_timeout(4500)
    r=a.evaluate("""(()=>{const T=MochiParty.Tag,S=T.state;const me=S.me;S.it='b1';const run=(x,y)=>{me.x=x;me.y=y;me.vx=me.vy=0;for(let i=0;i<30;i++)T.moveQ(me,1,0,1/60);const v0=me.vx;for(let i=0;i<20;i++)T.moveQ(me,0,0,1/60);return [v0,me.vx]};
      const ice=run(20*32,12*32),grass=run(10*32,1.5*32);return [ice,grass]})()""")
    chk('얼음 위에서는 손을 떼도 미끄러져요',r[0][1]>r[1][1]*3+1,r)
    # 방패
    r=a.evaluate("""(()=>{const T=MochiParty.Tag,S=T.state,me=S.me;S.it='b1';S.t=1;S.st=Date.now()-3000;me.shCd=0;const before=(S.imm[me.id]||0);T.doShield();const g=(Date.now()-S.st)/1000;return [S.imm[me.id]>g,me.shCd]})()""")
    chk('방패를 쓰면 잠깐 잡히지 않고, 8초 기다려야 해요',r[0] and r[1]>7,r)
    r=a.evaluate("""(()=>{const T=MochiParty.Tag,S=T.state,me=S.me;S.it=me.id;const imm0=S.imm[me.id]||0;me.shCd=0;T.doShield();return [S.imm[me.id]||0]==[imm0]+''||(S.imm[me.id]||0)===imm0})()""")
    chk('술래는 방패를 못 써요',r,r)
    a.wait_for_timeout(15000)
    r=a.evaluate("(()=>{const S=MochiParty.Tag.state;return [S.list.map(q=>Math.round(q.tt||0)),S.it]})()")
    chk('한 판이 잘 굴러가요 (술래가 계속 바뀌어요)',sum(r[0])>3,r)
    a.evaluate("MochiParty.Tag.stop(true)")
    chk('페이지 오류 없음',errs==[],errs)
    b.close()
print('SUMMARY',sum(R),'/',len(R))
