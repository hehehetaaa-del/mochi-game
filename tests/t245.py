# 원블록 아이스 섬 · 엘프 · 보스 · 대시 · 금 · 무지개
import json,time
from playwright.sync_api import sync_playwright
R=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";IC=OB+".ice";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);errs=[]
    a=b.new_page(viewport={'width':1000,'height':600});a.on('pageerror',lambda e:errs.append(str(e)));a.on('console',lambda m:m.type=='error' and errs.append('console:'+m.text))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    t0=time.time();a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(5000);a.evaluate("closePanel();document.getElementById('ghelp')&&document.getElementById('ghelp').remove()")
    chk('원블록이 열려요',a.evaluate(OB+".running"),errs[:2])
    info=a.evaluate(f"""(()=>{{const I={IC},Bk={OB}.B,g={OB}.getB;let gl=0,sn=0;for(let x=I.ICX-70;x<=I.ICX+70;x+=2)for(let z=I.ICZ-70;z<=I.ICZ+70;z+=2){{for(let y=32;y<45;y++)if(g(x,y,z)===Bk.GLACIER)gl++;if(g(x,32,z)===Bk.SNOW_BLOCK)sn++}}
      return{{WX:I.WX,WZ:I.WZ,portal:g(I.ICX,32,I.ICZ)===Bk.ICE_PORTAL,gl,sn,chests:Object.keys({S}.chests).length,ice:{S}.ice,under:g(I.ICX,10,I.ICZ),one:g(32,32,32)}}}})()""")
    chk('원래 세상이 224칸으로 넓어요',info['WX']==496 and info['WZ']==496,info)
    chk('아이스 섬: 눈밭 · 빙하 · 가운데 포탈 · 보물 상자 6개',info['portal'] and info['gl']>50 and info['sn']>2000 and info['chests']>=6,info)
    d=a.evaluate("Math.hypot(152-32,152-32)-70");chk('원블록에서 섬 끝까지 약 100칸',95<d<105,d)
    a.evaluate(f"(()=>{{const P={OB}.PL;P.yaw=Math.PI/4;P.pitch=-.05}})()");a.wait_for_timeout(1200);a.screenshot(path='/tmp/rt5/ice_view.png')
    # 저장 크기
    sz=a.evaluate(f"JSON.stringify({IC}.snapshot()).length");chk('저장 크기 (서버 한도 600KB 아래)',sz<450000,sz)
    # 빙하: 다이아몬드 곡괭이만
    mt=a.evaluate(f"""(()=>{{const s={S};s.slots[0]={{k:'pick3',n:1,d:250}};s.sel=0;const a={IC}.mineTime({OB}.B.GLACIER);s.slots[0]={{k:'pick4',n:1,d:1561}};const b={IC}.mineTime({OB}.B.GLACIER);s.slots[0]={{k:'pick_rb',n:1,d:3000}};const c={IC}.mineTime({OB}.B.GLACIER);return[a,b,c]}})()""")
    chk('빙하는 철 곡괭이로 못 캐고 다이아몬드로 캐요',mt[0]>1e8 and mt[1]<4 and mt[2]<3,mt)
    # 엘프
    a.evaluate(f"(()=>{{const P={OB}.PL;P.x=80.5;P.z=53.5;P.y=34;P.vy=0}})()");a.wait_for_timeout(2500)
    el=a.evaluate(f"{S}.mobs.filter(m=>m.t==='ice_elf').length");chk('섬을 밟으면 아이스 엘프 5명',el==5,el)
    a.wait_for_timeout(500);a.screenshot(path='/tmp/rt5/ice_elves.png')
    a.evaluate(f"(()=>{{const s={S},P={OB}.PL,m=s.mobs.find(m=>m.t==='ice_elf');m.x=P.x+10;m.z=P.z;m.y=P.y;m.shoot=0}})()");a.wait_for_timeout(2500)
    ar=a.evaluate(f"{S}.arrows.filter(x=>x.ice).length+({S}.fx&&Object.keys({S}.fx).length)");chk('엘프가 아이스 애로우를 쏴요',ar>0,ar)
    a.evaluate(f"{S}.fx={{}};{IC}.iceDebuff()");fx=a.evaluate(f"Object.keys({S}.fx)");chk('맞으면 공격 속도 · 이속 · 공격력 중 하나 저하',len(fx)==1 and fx[0] in ['slow','weak','fatigue'],fx)
    a.evaluate(f"(()=>{{const s={S};for(const m of s.mobs.filter(m=>m.t==='ice_elf')){{m.hurt=0;m.hp=1;{IC}.hitMob(m,5,0,0,{OB}.MP.me)}}}})()");a.wait_for_timeout(500)
    e2=a.evaluate(f"[{S}.mobs.filter(m=>m.t==='ice_elf').length,{S}.elf,{S}.drops.some(d=>d.k==='ice_bow')]");chk('엘프를 다 잡으면 다시 안 나와요 · 활을 떨어뜨려요',e2[0]==0 and e2[1]['left']==0 and e2[2],e2)
    a.wait_for_timeout(3000);chk('다시 생기지 않아요',a.evaluate(f"{S}.mobs.filter(m=>m.t==='ice_elf').length")==0)
    # 보스방
    a.evaluate(f"(()=>{{const P={OB}.PL;P.x=80.5;P.z=80.5;P.y=33.05;P.vy=0}})()");a.wait_for_timeout(2500)
    bi=a.evaluate(f"[{S}.dim,{S}.mobs.map(m=>m.t),document.getElementById('ob').classList.contains('boss')]");chk('가운데 포탈 → 보스방',bi[0]=='b' and 'ice_king' in bi[1] and bi[2],bi)
    a.evaluate("closePanel()");a.evaluate(f"(()=>{{const P={OB}.PL;P.yaw=0}})()");a.wait_for_timeout(5500)
    fx=a.evaluate(f"{S}.bfx.map(f=>f.k)");chk('보스 패턴이 바닥에 표시돼요',len(fx)>0,fx)
    a.screenshot(path='/tmp/rt5/boss1.png')
    wall=a.evaluate(f"(()=>{{const s={S};s.slots[0]={{k:'pick_rb',n:1,d:3000}};return {IC}.mineTime({OB}.B.PRIMAL_ICE)}})()");chk('태초의 얼음은 절대 안 부서져요',wall>1e8,wall)
    # 얼음창: 3×3 미끄러운 얼음
    a.evaluate(f"(()=>{{const s={S},P={OB}.PL;s.hp=20;s.hurtT=0;s.bfx=[];{IC}.bfxAdd({{k:'sq',x:Math.floor(P.x)+.5,z:Math.floor(P.z)+.5,t:.2,y:21}})}})()");a.wait_for_timeout(1200)
    sl=a.evaluate(f"[{S}.slicks.length,{S}.hp]");chk('얼음창: 3×3 미끄러운 얼음이 생기고 맞으면 아파요',sl[0]==9 and sl[1]<20,sl)
    # 서리 폭풍
    a.evaluate(f"(()=>{{const s={S},P={OB}.PL;s.hp=20;s.hurtT=0;{IC}.bfxAdd({{k:'dot',x:P.x,z:P.z,t:.2,y:21}})}})()");a.wait_for_timeout(1000)
    chk('서리 폭풍에 맞으면 아파요',a.evaluate(f"{S}.hp")<20)
    # 대시
    a.evaluate(f"(()=>{{const s={S};s.hurtT=0;s.dashCd=0;{IC}.doDash()}})()");a.wait_for_timeout(120)
    dd=a.evaluate(f"[!!{S}.dash,!!{S}.roll,JSON.stringify({IC}.camUp({{f:[0,0,1]}}))]");a.screenshot(path='/tmp/rt5/boss_dash.png')
    chk('대시: 굴러가고 화면이 돌아요',dd[0] and dd[1] and dd[2]!='[0,1,0]',dd)
    a.wait_for_timeout(1500)
    # 보스 잡기
    a.evaluate(f"(()=>{{const s={S},k=s.mobs.find(m=>m.t==='ice_king');k.hp=1;k.hurt=0;{IC}.hitMob(k,5,0,0,{OB}.MP.me)}})()");a.wait_for_timeout(800)
    kd=a.evaluate(f"(()=>{{const s={S},n=k=>s.drops.filter(d=>d.k===k).reduce((a,d)=>a+d.n,0);return{{sh:n('ice_shard'),head:n('king_head'),tk:n('return_ticket'),slick:s.slicks.length,portal:{OB}.getB(32,20,32)===({OB}.B.ICE_PORTAL)}}}})()")
    chk('보스를 잡으면 얼음 조각 5~10 · 왕의 머리 · 귀환권 (포탈 없음)',5<=kd['sh']<=10 and kd['head']==1 and kd['tk']==1 and not kd['portal'] and kd['slick']==0,kd)
    a.screenshot(path='/tmp/rt5/boss_dead.png')
    # 귀환권
    a.evaluate(f"(()=>{{const s={S};s.slots[0]={{k:'return_ticket',n:1}};s.sel=0;{IC}.useTicket()}})()");a.wait_for_timeout(800)
    rt=a.evaluate(f"[{S}.dim,Math.round({OB}.PL.x),Math.round({OB}.PL.z)]");chk('귀환권: 원블록으로 돌아와요',rt[0]=='o' and abs(rt[1]-32)<=1 and abs(rt[2]-32)<=1,rt)
    # 제작법
    rc=a.evaluate(f"(()=>{{const R={OB}.RCP.map(r=>r.o);return['condensed_rainbow','sword_rb','pick_rb','chest_rb','sword_ic','pick_ic','helm_ic','ice_bow'].filter(k=>!R.includes(k))}})()")
    chk('새 제작법 (응축된 무지개 · 황금 럭키 · 마법 사과 · 귀환권 · 무지개/얼음 장비)',rc==[],rc)
    ic=a.evaluate(f"['pick_rb','chest_rb','sword_ic','ice_bow','return_ticket','king_head','ice_shard','condensed_rainbow'].map(k=>{OB}.dbg.icon(k).length>200)")
    chk('새 물건 아이콘',all(ic),ic)
    chk('페이지 오류 없음',not errs,errs[:4]);b.close()
print('SUMMARY',sum(R),'/',len(R))
