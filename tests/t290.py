import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
BOT="""(()=>{const R=MochiParty.Run,S=R.state,K=R.K;let n=0;const log=[];S.hearts=99;
 while(!S.over&&n<60*400){n++;const p=S.p,L=S.L;
  const solid=(x,y)=>L.solids.some(s=>x>s.x0&&x<s.x1&&y>=s.y0&&y<s.y1);
  const top=x=>{let t=-9;for(const s of L.solids)if(x>s.x0&&x<s.x1&&s.y1>t&&s.y1<=p.y+1.2)t=s.y1;return t};
  let jump=false;
  const ahead=d=>p.x+d;
  if(p.ground){
   const gap=top(ahead(1.6))<p.y-1.2;if(gap&&!L.springs.some(s=>Math.abs(s.x-ahead(1.6))<2))jump=true;
   if(solid(ahead(.9),p.y+.3))jump=true;
   if(top(ahead(.7))<p.y-1.2)jump=true;
   for(const m of L.enemies)if(!m.dead&&m.x>p.x&&m.x-p.x<(m.t==='spike'?3.4:2.6)&&Math.abs(m.y-p.y)<1)jump=true;
   for(const k of L.spikes)if(k.x0-p.x<2.8&&k.x1>p.x-.3)jump=true;
  }
  K.r=1;K.run=1;K.l=0;
  if(jump&&!K.j){K.jp=1}K.j=jump||(!p.ground&&p.vy>0&&!!S.jumping)?1:0;
  R.step(1/60);
  if(S.p.y<-8)break}
 return {over:S.over,win:S.win,x:S.p.x,hearts:S.hearts,coins:S.coins,time:S.time,n}})()"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)));a.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'Failed to load' not in m.text else 0)
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate("MochiParty.Run.open()");a.wait_for_timeout(300)
    r=a.evaluate("document.getElementById('panel').innerText")
    chk('로비 안내가 떠요',('골인 문' in r) and ('시작' in r),r[:50])
    a.evaluate("closePanel();MochiParty.Run.start()");a.wait_for_timeout(2300)
    r=a.evaluate("(()=>{const S=MochiParty.Run.state;return [MochiParty.Run.running,S.t>0,Math.round(S.p.y*10)/10,S.p.ground]})()")
    chk('시작하고 땅에 서 있어요',r[0] and r[1] and r[3] and r[2]==0,r)
    a.screenshot(path='/tmp/run1.png')
    # 점프
    r=a.evaluate("(()=>{const R=MochiParty.Run,S=R.state,K=R.K;K.jp=1;K.j=1;let max=0;for(let i=0;i<40;i++){R.step(1/60);max=Math.max(max,S.p.y)}K.j=0;for(let i=0;i<80;i++)R.step(1/60);return [max,S.p.ground,S.p.y]})()")
    chk('점프하면 2~3칸 올라가고 다시 착지',2.2<r[0]<3.2 and r[1],r)
    # 오른쪽으로 걷기
    r=a.evaluate("(()=>{const R=MochiParty.Run,S=R.state,K=R.K,x0=S.p.x;K.r=1;for(let i=0;i<60;i++)R.step(1/60);K.r=0;return S.p.x-x0})()")
    chk('오른쪽으로 달려요',r>3,r)
    # 코인
    r=a.evaluate("(()=>{const R=MochiParty.Run,S=R.state,k=S.L.coins[0],c0=S.coins;S.p.x=k.x;S.p.y=k.y;S.p.vy=0;R.step(1/60);return [S.coins-c0,k.got]})()")
    chk('코인을 먹어요',r[0]==1 and r[1]==1,r)
    # 톡톡이 밟기
    r=a.evaluate("(()=>{const R=MochiParty.Run,S=R.state,m=S.L.enemies.find(m=>m.t==='blob'),s0=S.stomps,h0=S.hearts;S.p.x=m.x;S.p.y=m.y+.95;S.p.vy=-5;R.step(1/60);return [S.stomps-s0,m.dead>0,S.hearts-h0,S.p.vy>5]})()")
    chk('톡톡이를 위에서 밟으면 쓰러져요',r[0]==1 and r[1] and r[2]==0 and r[3],r)
    # 가시공 아픔
    r=a.evaluate("(()=>{const R=MochiParty.Run,S=R.state,m=S.L.enemies.find(m=>m.t==='spike'),h0=S.hearts;S.inv=0;S.p.x=m.x;S.p.y=m.y+.9;S.p.vy=-5;R.step(1/60);return [S.hearts-h0,m.dead]})()")
    chk('가시공은 밟으면 체력이 줄어요',r[0]==-1 and not r[1],r)
    # 가시
    r=a.evaluate("(()=>{const R=MochiParty.Run,S=R.state,k=S.L.spikes[0],h0=S.hearts;S.inv=0;S.p.x=(k.x0+k.x1)/2;S.p.y=0;S.p.vy=0;R.step(1/60);return S.hearts-h0})()")
    chk('가시에 닿으면 체력이 줄어요',r==-1,r)
    # 구덩이
    r=a.evaluate("(()=>{const R=MochiParty.Run,S=R.state;S.inv=0;S.hearts=3;S.over=false;S.cp={x:1,y:0};S.p.x=29.5;S.p.y=0;S.p.vy=0;S.p.vx=0;const h0=S.hearts;for(let i=0;i<120;i++)R.step(1/60);return [S.hearts-h0,S.p.x,S.p.y]})()")
    chk('구덩이에 떨어지면 체력 -1 · 체크포인트에서 다시',r[0]==-1 and r[1]<3,r)
    # 스프링
    r=a.evaluate("(()=>{const R=MochiParty.Run,S=R.state,sp=S.L.springs[0];S.over=false;S.hearts=3;S.inv=5;S.p.x=sp.x;S.p.y=sp.y+.3;S.p.vy=-3;S.p.vx=0;let max=0;for(let i=0;i<60;i++){R.step(1/60);max=Math.max(max,S.p.y)}return max})()")
    chk('스프링을 밟으면 높이 올라가요',r>6,r)
    # 체크포인트
    r=a.evaluate("(()=>{const R=MochiParty.Run,S=R.state,q=S.L.cps[0];S.over=false;q.on=0;S.p.x=q.x+.2;S.p.y=0;R.step(1/60);return [q.on,S.cp.x]})()")
    chk('체크포인트가 켜져요',r[0]==1 and r[1]>60,r)
    chk('페이지 오류 없음(여기까지)',errs==[],errs)
    a.evaluate("MochiParty.Run.stop()")
    # 봇으로 끝까지
    a.evaluate("MochiParty.Run.start()");a.wait_for_timeout(2300)
    r=a.evaluate(BOT)
    chk('봇이 골인까지 갈 수 있어요(코스가 깰 수 있어요)',r['win'] and r['hearts']>=1,r)
    a.wait_for_timeout(1500)
    r=a.evaluate("[document.getElementById('panel').innerText.slice(0,40),MochiParty.Run.state.win]")
    chk('골인하면 결과 창이 떠요',('골인' in r[0]) and r[1],r)
    a.screenshot(path='/tmp/run2.png')
    chk('페이지 오류 없음',errs==[],errs)
    b.close()
print('SUMMARY',sum(R),'/',len(R))
