import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)));a.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'Failed to load' not in m.text else 0)
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){};localStorage.setItem('mochi_gh_oneblock','1')")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300)
    a.click('button[data-k="mode"][data-v="creative"]');a.wait_for_timeout(200);a.click('#obsGo');a.wait_for_timeout(3500);a.evaluate("closePanel()")
    a.wait_for_function(f"{OB}.PL.ground",timeout=20000)
    a.wait_for_timeout(2500)
    # 포탈 밟기 → 이동 메뉴
    def stand(x,y,z):
        a.evaluate(f"(()=>{{const P={OB}.PL;P.x={x}+.5;P.z={z}+.5;P.y={y}+1.02;P.vy=0;{S}.gm='c'}})()")
    # 섬에 가 보면 도장 + 포탈
    a.wait_for_timeout(3000)
    for id in ['ice','fire','vil','sd','st','jg','oc','dk']:
        a.evaluate(f"(()=>{{const O={OB},q=O.isle5.DEXI.find(q=>q.id==='{id}'),P=O.PL;const x=Math.floor(q.cx())+14,z=Math.floor(q.cz())+14;let y=100;while(y>0&&!O.getB(x,y,z))y--;P.x=x+.5;P.z=z+.5;P.y=y+1;P.vy=0}})()")
        a.wait_for_timeout(2600)
    hub=a.evaluate(f"{S}.ptl.hub")
    chk('본섬에 포탈이 생기고 도감 버튼이 있어요',hub and a.evaluate("!!document.getElementById('obDex')"),hub)
    r=a.evaluate(f"(()=>{{const s={S},d=s.dex;return [Object.keys(d.v).length,Object.keys(s.ptl).sort().join()]}})()")
    chk('여덟 섬에 가면 도장 8개',r[0]==8,r)
    chk('섬마다 포탈이 생겨요(본섬 포함 9개)',len(r[1].split(','))==9,r)
    r=a.evaluate(f"(()=>{{const O={OB},p=O.isle5.ptl.hub;return [O.getB(p[0],p[1],p[2]),O.getB(p[0]+2,p[1],p[2]),O.getB(p[0]+2,p[1]+3,p[2]+2)]}})()")
    chk('포탈 모양(가운데 다이아 · 돌벽돌 · 기둥 빛)',r[0]>0 and r[1]>0 and r[2]>0 and r[0]!=r[1],r)
    # 이동 메뉴
    stand(hub[0],hub[1],hub[2]);a.wait_for_timeout(900)
    r=a.evaluate(f"(()=>{{const k=document.getElementById('panel').dataset.k;return [k,[...document.querySelectorAll('#panel [data-g]')].length]}})()")
    chk('포탈을 밟으면 이동 메뉴(8곳)',r[0]=='obtravel' and r[1]==8,r)
    a.evaluate(f"{OB}.isle5.ptlGo('dk')");a.wait_for_timeout(500)
    r=a.evaluate(f"(()=>{{const q={OB}.isle5.DEXI.find(q=>q.id==='dk'),P={OB}.PL;return [Math.hypot(P.x-q.cx(),P.z-q.cz()),{S}.ptlCd]}})()")
    chk('달빛 섬으로 이동해요',r[0]<45 and r[1]>0,r)
    a.wait_for_timeout(2500)
    r=a.evaluate("document.getElementById('panel').style.display")
    chk('도착하자마자 메뉴가 다시 열리지 않아요',r=='none',r)
    # 도감
    a.evaluate(f"{OB}.isle5.openDex()");a.wait_for_timeout(300)
    r=a.evaluate("document.getElementById('panel').innerText")
    chk('도감 창에 섬 이름이 보여요',all(n in r for n in ['아이스 섬','파이어 섬','곡식 마을','사막 섬','번개 섬','정글 섬','산호 섬','달빛 섬']),r[:80])
    a.evaluate("closePanel()")
    r=a.evaluate(f"(()=>{{const s={S};s.drops=[];const d={OB}.isle5.dexS();{OB}.isle5.dexBoss('treant');const k=Object.keys(s.chests).filter(k=>{{const[x,,z]=k.split(',').map(Number);return Math.hypot(x-240,z-445)<54}});for(const c of k.slice(0,3)){OB}.isle5.dexChest(c);return [k.length,d.b.jg,(d.c.jg||[]).length,d.r.jg]}})()")
    chk('정글 섬 상자가 3개 이상 있어요',r[0]>=3,r)
    chk('보스 · 상자 도장을 모으면 섬 도감이 완성돼요',r[1]==1 and r[2]==3 and r[3]==1,r)
    r=a.evaluate(f"{S}.drops.map(d=>d.k).sort().join()")
    chk('완성 보상(에메랄드 · 경험치 병)',('emerald' in r) and ('xp_bottle' in r),r)
    # 모든 섬 완성 → 훈장
    a.evaluate(f"(()=>{{const s={S},d={OB}.isle5.dexS();s.slots=s.slots.map(()=>({{k:'dirt',n:64}}));s.drops=[];for(const q of {OB}.isle5.DEXI){{d.v[q.id]=1;d.b[q.id]=1;d.c[q.id]=['1,1,1','2,2,2','3,3,3']}}}})()");a.wait_for_timeout(1200)
    r=a.evaluate(f"{S}.drops.map(d=>d.k)")
    chk('여덟 섬을 모두 채우면 탐험가 훈장',('dex_medal' in r),r)
    r=a.evaluate(f"(()=>{{const sn={OB}.ice.snapshot();return [!!sn.ptl,!!sn.dex,sn.ch]}})()")
    chk('저장에 포탈 · 도감이 들어가요',r[0] and r[1],r)
    # 도전 모드
    r=a.evaluate(f"(()=>{{const O={OB},s={S},P=O.PL;s.gm='s';s.hp=500;s.chal=2;s.fragDone=1;s.mobs=[];O.dbg&&0;const L=O.isle2.ISL.sd;let x=L.cx-12,z=L.cz+30,y=100;while(y>0&&!O.getB(x,y,z))y--;P.x=x+.5;P.z=z+.5;P.y=y+1;P.vy=0;s.slots[0]={{k:'star_core',n:1}};s.sel=0;s.i2.sd.sp=1;s.i2.sd.left=0;return 1}})()")
    a.wait_for_timeout(1200)
    a.evaluate(f"{OB}.isle3.useCore()");a.wait_for_timeout(800)
    r=a.evaluate(f"(()=>{{const m={S}.mobs.find(m=>m.t==='prism_lord');return m&&[m.hp,m.lv]}})()")
    chk('도전 3단계는 체력이 더 많아요(900→1620)',r and r[0]==1620 and r[1]==2,r)
    r=a.evaluate(f"(()=>{{const O={OB},s={S};s.drops=[];s.armor=[];s.gm='c';const m=s.mobs.find(m=>m.t==='prism_lord');m.hp=1;O.dbg.hitMob(m,50,0,0,O.MP.me);return 1}})()")
    a.wait_for_timeout(1000)
    r=a.evaluate(f"(()=>{{const s={S};return [s.drops.map(d=>d.k),s.chal]}})()")
    chk('다시 이기면 프리즘 파편(왕관은 처음 한 번만)',('prism_shard' in r[0]) and ('star_crown' not in r[0]) and r[1]==3,r)
    r=a.evaluate(f"(()=>{{const O={OB},rc=O.RCP||[];return 0}})()")
    r=a.evaluate(f"(()=>{{const O={OB},s={S};s.gm='s';s.slots=[];s.slots[0]={{k:'prism_shard',n:3}};s.slots[1]={{k:'emerald',n:1}};return 1}})()")
    chk('페이지 오류 없음',errs==[],errs)
    b.close()
print('SUMMARY',sum(R),'/',len(R))
