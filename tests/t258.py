import json,time
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state";V=OB+".vil"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'jsdelivr' not in m.text and 'ERR_TUNNEL' not in m.text and '403' not in m.text else None)
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300)
    t0=time.time();a.click('#obsGo');a.wait_for_timeout(5000);a.evaluate("closePanel()")
    info=a.evaluate(f"""(()=>{{const s={S},v={V},g=(x,y,z)=>MochiParty.OneBlock.getB?MochiParty.OneBlock.getB(x,y,z):null;return{{ice:s.ice,q:s.vil&&s.vil.q,len:s.worlds.o.length,chief:s.mobs.filter(m=>m.t==='chief').length,chests:Object.keys(s.chests).length}}}})()""")
    chk('새 월드에 마을이 생겨요 (ice=2, 퀘스트 0)',info['ice']==2 and info['q']==0,info)
    sz=a.evaluate(f"{V}.packWorld().length");chk('저장 크기 (60만 이하)',sz<600000,sz)
    # 마을로 순간이동
    a.evaluate(f"(()=>{{const P={V}.PL,v={V};P.x=v.VX+.5;P.y=v.VT+1;P.z=v.VZ-17.5;P.vy=0}})()");a.wait_for_timeout(1500)
    ch=a.evaluate(f"{S}.mobs.filter(m=>m.t==='chief').map(m=>[+m.x.toFixed(1),+m.y.toFixed(1),+m.z.toFixed(1)])")
    chk('촌장이 집 앞에 있어요',len(ch)==1,ch)
    a.screenshot(path='/tmp/rt5/v_chief.png')
    # 말 걸기
    a.evaluate(f"{V}.talkChief()");a.wait_for_timeout(300)
    lines=[]
    for i in range(4):
        lines.append(a.evaluate("document.getElementById('panel').innerText"))
        btn=a.locator('#panel .btns button').first;btn.click();a.wait_for_timeout(300)
    chk('촌장 대사 4개 + 퀘스트',('곡식이 풍부한' in lines[0]) and ('역병의 모찌들이' in lines[1]) and ('다 죽었네' in lines[2]) and ('황금 당근 64개' in lines[3]),[l[:40] for l in lines])
    chk('퀘스트를 받으면 q=1',a.evaluate(f"{S}.vil.q")==1)
    # 버튼 밟기
    a.evaluate(f"(()=>{{const P={V}.PL,v={V};P.x=v.BTN[0]+.5;P.y=v.VT+1.05;P.z=v.BTN[2]+.5;P.vy=0}})()");a.wait_for_timeout(1200)
    chk('버튼을 밟으면 포탈이 열리고 시작 (q=2)',a.evaluate(f"{S}.vil.q")==2)
    a.evaluate(f"(()=>{{const P={V}.PL,v={V};P.x=v.VX+.5;P.y=v.VT+1;P.z=v.VZ+9.5}})()")
    a.wait_for_timeout(9000)
    n=a.evaluate(f"{S}.mobs.filter(m=>m.t==='plague').length");chk('역병의 모찌 10마리가 나와요',a.evaluate(f"{S}.vil.sp")==10 and n>=8,[n,a.evaluate(f"{S}.vil.sp")])
    a.screenshot(path='/tmp/rt5/v_wave.png')
    hp=a.evaluate(f"(()=>{{const m={S}.mobs.find(m=>m.t==='plague');return m&&m.hp}})()");chk('체력 40 (좀비의 2배)',hp==40,hp)
    # 독: 맞으면 독 2초
    a.evaluate(f"{S}.fx={{}};{S}.hp=20;{S}.hurtT=0;{S}.mobAtk=0")
    a.evaluate(f"(()=>{{const s={S},P={V}.PL;const m=s.mobs.find(m=>m.t==='plague');m.x=P.x;m.z=P.z+.5;m.y=P.y}})()");a.wait_for_timeout(500)
    fx=a.evaluate(f"JSON.stringify({S}.fx)");chk('역병의 모찌에게 맞으면 독',('poison' in fx),fx)
    # 모두 처치
    a.evaluate(f"(()=>{{const s={S};for(const m of s.mobs)if(m.t==='plague')m.gone=true}})()");a.wait_for_timeout(1500)
    chk('다 잡으면 역병의 왕 단계 (q=3)',a.evaluate(f"{S}.vil.q")==3)
    a.wait_for_timeout(3000)
    k=a.evaluate(f"(()=>{{const m={S}.mobs.find(m=>m.t==='plague_king');return m&&[m.hp,+m.x.toFixed(1),+m.z.toFixed(1)]}})()");chk('역병의 왕이 포탈에서 나와요 (체력 180)',k and k[0]==180,k)
    a.screenshot(path='/tmp/rt5/v_boss.png')
    # 패턴 시험: 독가스 · 멀미 가스
    a.evaluate(f"{S}.fx={{}};{S}.hp=20")
    a.evaluate(f"(()=>{{const P={V}.PL;{V}.vfxAdd({{k:'pg',x:P.x,z:P.z,r:7,t:1}})}})()");a.wait_for_timeout(400);a.screenshot(path='/tmp/rt5/v_gas_tg.png');a.wait_for_timeout(900)
    fx=a.evaluate(f"(()=>{{const e={S}.fx.poison;return e&&+e.t.toFixed(1)}})()");chk('독가스: 10초 독',fx and fx>8.5,fx)
    a.screenshot(path='/tmp/rt5/v_gas.png')
    a.evaluate(f"(()=>{{const P={V}.PL;{V}.vfxAdd({{k:'ng',x:P.x,z:P.z,r:5,t:2}})}})()");a.wait_for_timeout(2300)
    nz=a.evaluate(f"(()=>{{const e={S}.fx.nausea;return e&&+e.t.toFixed(1)}})()");tr=a.evaluate("document.getElementById('obGl').style.transform")
    chk('멀미 가스: 5초 멀미 + 화면 울렁',nz and nz>4 and 'skew' in tr,[nz,tr])
    a.screenshot(path='/tmp/rt5/v_nausea.png')
    hp2=a.evaluate(f"{S}.hp")
    # 소환 패턴: 스킬 타이머 여러 번 돌려 보기
    a.evaluate(f"(()=>{{const k={S}.mobs.find(m=>m.t==='plague_king');k.spT=0}})()");a.wait_for_timeout(600)
    # 왕 처치
    a.evaluate(f"(()=>{{const k={S}.mobs.find(m=>m.t==='plague_king');k.hp=1;k.hurt=0;MochiParty.OneBlock.ice.hitMob(k,5,0,0,'x')}})()");a.wait_for_timeout(1500)
    st=a.evaluate(f"(()=>{{const s={S};return{{q:s.vil.q,gc:s.slots.filter(q=>q&&q.k==='golden_carrot').reduce((a,q)=>a+q.n,0),drops:s.drops.filter(d=>d.k==='golden_carrot'||d.k==='plague_crown').map(d=>d.k+':'+d.n)}}}})()")
    chk('왕을 잡으면 끝 (q=4) + 황금 당근 64개',st['q']==4 and (st['gc']>=64 or any('golden_carrot:' in d for d in st['drops'])),st)
    chk('역병의 왕관을 떨어뜨려요',any('plague_crown' in d for d in st['drops']),st['drops'])
    wheat=a.evaluate(f"(()=>{{const v={V},s={S};let n=0;const [x0,z0]=v.VPLOTS[0];return n}})()")
    a.evaluate(f"(()=>{{const P={V}.PL,v={V};P.x=v.VX+16.5;P.y=v.VT+2;P.z=v.VZ+10.5}})()");a.wait_for_timeout(1200);a.screenshot(path='/tmp/rt5/v_farm.png')
    # 촌장 감사
    a.evaluate(f"{V}.talkChief()");a.wait_for_timeout(300);t=a.evaluate("document.getElementById('panel').innerText");chk('촌장이 고마워해요','고맙네' in t,t[:40]);a.evaluate("closePanel()")
    lt=a.evaluate("MochiParty.OneBlock.ltMs?MochiParty.OneBlock.ltMs():null")
    # 시작 자리에서 바라본 모습
    a.evaluate(f"(()=>{{const P={V}.PL;P.x=32.5;P.y=33;P.z=32.5;P.yaw=Math.PI/4;P.pitch=-.15}})()");a.wait_for_timeout(1500);a.screenshot(path='/tmp/rt5/v_start.png')
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
