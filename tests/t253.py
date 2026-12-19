import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
OB="MochiParty.OneBlock";IC=OB+".ice";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':1000,'height':500});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(4000);a.evaluate("closePanel()")
    # 황금 당근
    f=a.evaluate(f"(()=>{{const s={S};s.food=4;s.slots[1]={{k:'golden_carrot',n:3}};s.sel=1;{OB}.input.tap=true;return 0}})()");a.wait_for_timeout(800)
    f=a.evaluate(f"[{S}.food,{S}.slots[1]&&{S}.slots[1].n]");chk('황금 당근을 먹으면 배고픔 4칸 (8)',f==[12,2],f)
    # 활 당기기
    a.evaluate(f"(()=>{{const s={S},P={OB}.PL;s.slots[2]={{k:'ice_bow',n:1}};s.sel=2;s.arrows=[];P.pitch=0;P.yaw=0}})()")
    a.evaluate(f"{OB}.input.tap=true");a.wait_for_timeout(500)
    t=a.evaluate(f"{S}.arrows.filter(x=>x.own==='p').map(x=>[Math.round(Math.hypot(x.vx,x.vy,x.vz)),Math.round(x.dmg*10)/10])");chk('톡 누르면 약하게 바로 쏴요',len(t)==1 and t[0][0]<20,t)
    a.wait_for_timeout(700);a.evaluate(f"{S}.arrows=[];{OB}.input.mine=true");a.wait_for_timeout(500)
    c=a.evaluate(f"[{S}.bowC,document.getElementById('obBowC').style.display,{S}.arrows.length]");chk('꾹 누르면 당기는 중 (게이지)',c[0]>0 and c[1]=='block' and c[2]==0,c)
    a.wait_for_timeout(1600);a.screenshot(path='/tmp/rt5/bow_full.png');c=a.evaluate(f"[{S}.bowC,document.getElementById('obBowC').className]")
    chk('1초 넘으면 최대',c[0]>=1 and 'full' in c[1],c)
    a.evaluate(f"{OB}.input.mine=false");a.wait_for_timeout(400)
    t=a.evaluate(f"{S}.arrows.filter(x=>x.own==='p').map(x=>[Math.round(Math.hypot(x.vx,x.vz)),Math.round(x.dmg*10)/10,x.crit])");chk('손을 떼면 세게 날아가요 (빠르고 세게)',len(t)==1 and t[0][0]>=30 and t[0][1]>8,t)
    chk('게이지 사라짐',a.evaluate("document.getElementById('obBowC').style.display")=='none')
    # 보스 공격 표시
    a.evaluate(f"{IC}.enterBoss()");a.wait_for_timeout(1500);a.evaluate("closePanel()")
    a.evaluate(f"(()=>{{const s={S},P={OB}.PL;P.yaw=0;P.pitch=-.5;P.y=24;s.bfx=[];{IC}.bfxAdd({{k:'sq',x:32.5,z:22.5,t:1.8,y:21}});{IC}.bfxAdd({{k:'dot',x:28.5,z:24.5,t:1.8,y:21}});{IC}.bfxAdd({{k:'dot',x:36.5,z:25.5,t:1.8,y:21}});{IC}.bfxAdd({{k:'line',x:32.5,z:46,a:Math.PI,t:1.8,y:21}})}})()")
    a.evaluate("document.querySelectorAll('#ghelp,.ghelp').forEach(e=>e.remove())");a.wait_for_timeout(500);a.screenshot(path='/tmp/rt5/tele_new.png')
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
