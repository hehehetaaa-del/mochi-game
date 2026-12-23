import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state";D=OB+".dbg"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){};localStorage.setItem('mochi_gh_oneblock','1')")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300)
    a.click('button[data-k="mode"][data-v="creative"]');a.wait_for_timeout(200);a.click('#obsGo');a.wait_for_timeout(3500);a.evaluate("closePanel()")
    a.wait_for_function(f"{OB}.PL.ground",timeout=20000)
    r=a.evaluate(f"(()=>{{const O={OB},bad=[];for(const k of ['fire','sd','st','jg','oc','dk'])if(!O.ITEM['frag_'+k])bad.push(k);for(const k of ['star_core','star_crown','star_blade'])if(!O.ITEM[k])bad.push(k);const rc=O.RCP.find(r=>r.o==='star_core');return [bad,!!rc,rc&&Object.values(rc.key).sort().join()]}})()")
    chk('새 아이템 · 별 핵 제작법(조각 6개)',r[0]==[] and r[1] and r[2]=='frag_dk,frag_fire,frag_jg,frag_oc,frag_sd,frag_st',r)
    # 보스를 잡으면 별조각
    r=a.evaluate(f"(()=>{{const O={OB},s={S};s.drops=[];s.frag={{}};const P=O.PL;const m=O.dbg.newMob('treant',P.x+3,P.y,P.z);m.hp=1;s.mobs.push(m);O.dbg.hitMob(m,50,0,0,O.MP.me);return 1}})()")
    a.wait_for_timeout(1000)
    r=a.evaluate(f"(()=>{{const s={S};return [s.drops.map(d=>d.k),s.frag]}})()")
    chk('나무왕을 잡으면 숲의 별조각',r[0].count('frag_jg')==1 and r[1].get('jg')==1,r)
    # 이미 보스를 잡은 예전 월드: 별조각을 챙겨 줘요
    r=a.evaluate(f"(()=>{{const s={S};s.slots=s.slots.map(()=>({{k:'dirt',n:64}}));s.drops=[];s.frag={{}};s.i2.sd.boss=1;s.i3.dk.boss=1;s.i3.jg.boss=0;s.fragT=0;return 1}})()")
    a.wait_for_timeout(4500)
    r=a.evaluate(f"(()=>{{const s={S};return [s.drops.map(d=>d.k).sort(),s.frag]}})()")
    chk('이미 잡은 보스의 별조각을 한 번씩 챙겨 줘요',r[0]==['frag_dk','frag_sd'],r)
    r=a.evaluate(f"(()=>{{const s={S};s.fragT=0;return 1}})()");a.wait_for_timeout(4500)
    r=a.evaluate(f"(()=>{{const s={S};return s.drops.map(d=>d.k).sort()}})()")
    chk('같은 조각이 계속 늘어나지 않아요',r==['frag_dk','frag_sd'],r)
    # 별 핵으로 소환
    a.evaluate(f"(()=>{{const O={OB},P=O.PL;const L=O.isle2.ISL.sd;{S}.i2.sd.sp=1;{S}.i2.sd.left=0;let x=L.cx-12,z=L.cz+30,y=60;while(y>0&&!O.getB(x,y,z))y--;P.x=x+.5;P.z=z+.5;P.y=y+1;P.vy=0;{S}.gm='s';{S}.hp=500;{S}.mobs=[];{S}.i3.dk.boss=0;{S}.i2.sd.boss=1}})()")
    a.wait_for_timeout(1200)
    a.evaluate(f"{OB}.isle3.useCore()");a.wait_for_timeout(1200)
    r=a.evaluate(f"(()=>{{const s={S},m=s.mobs.find(m=>m.t==='prism_lord');return [!!m,m&&m.hp]}})()")
    chk('별 핵을 쓰면 프리즘 군주가 나타나요',r[0] and r[1]==900,r)
    a.evaluate(f"{OB}.isle3.useCore()");a.wait_for_timeout(300)
    r=a.evaluate(f"{S}.mobs.filter(m=>m.t==='prism_lord').length")
    chk('이미 있으면 하나 더 안 나와요',r==1,r)
    r=[0]
    for _ in range(30):
        a.wait_for_timeout(500);r=a.evaluate(f"(()=>{{const s={S};s.hp=500;return [s.arrows.filter(x=>x.zap>=1).length,s.mobs.find(m=>m.t==='prism_lord').ph]}})()")
        if r[0]>0:break
    chk('프리즘 군주가 화살로 공격해요',r[0]>0,r)
    r=a.evaluate(f"(()=>{{const s={S},m=s.mobs.find(m=>m.t==='prism_lord');m.hp=500;return 1}})()");a.wait_for_timeout(1500)
    r=a.evaluate(f"(()=>{{const m={S}.mobs.find(m=>m.t==='prism_lord');return [m.ph,m.rage||0]}})()")
    chk('체력이 줄면 공격 빛깔이 바뀌어요',r[0]>=2,r)
    a.evaluate(f"(()=>{{const m={S}.mobs.find(m=>m.t==='prism_lord');m.hp=200}})()");a.wait_for_timeout(1500)
    r=a.evaluate(f"(()=>{{const m={S}.mobs.find(m=>m.t==='prism_lord');return [m.ph,m.rage||0]}})()")
    chk('체력 30% 아래에서 폭주해요',r[1]==1 and r[0]>=3,r)
    r=a.evaluate(f"(()=>{{const O={OB},s={S};s.armor=[];s.gm='c';s.drops=[];const m=s.mobs.find(m=>m.t==='prism_lord');m.hp=1;O.dbg.hitMob(m,50,0,0,O.MP.me);return 1}})()")
    a.wait_for_timeout(1000)
    r=a.evaluate(f"(()=>{{const s={S};return [s.drops.map(d=>d.k),s.fragDone]}})()")
    chk('물리치면 별빛 왕관 · 별빛 검',all(k in r[0] for k in ['star_crown','star_blade','emerald']) and r[1]==1,r)
    r=a.evaluate(f"(()=>{{const sn={OB}.ice.snapshot();return [sn.frag,sn.fd]}})()")
    chk('저장에 별조각 · 처치 상태가 들어가요',r[1]==1 and isinstance(r[0],dict),r)
    chk('페이지 오류 없음',errs==[],errs)
    b.close()
print('SUMMARY',sum(R),'/',len(R))
