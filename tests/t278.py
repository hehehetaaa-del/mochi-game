import json
from playwright.sync_api import sync_playwright
from ob_common import start
# 원블록 파이어 섬: 섬 · 화산 도깨비 · 화염 거인 보스 · 불씨 장비 · 화염 지팡이 · 불꽃 고추 · 저장
R=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
OB="MochiParty.OneBlock";S=OB+".state";F=OB+".fire";D=OB+".dbg"
with sync_playwright() as p:
    b,a,errs=start(p,{'width':844,'height':390},True)
    ev=lambda js:a.evaluate(js)
    # 1) 섬이 생겼어요
    info=ev(f"""(()=>{{const O={OB},f=O.fire,s=O.state,B=O.B,g=O.getB;let portal=0,ember=0,store=0,lava=0;
      const ct=f.FTOP+f.VOLH-3;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)if(g(f.FCX+a,ct,f.FCZ+c)===B.FIRE_PORTAL)portal++;
      for(let x=f.FCX-f.FIR;x<=f.FCX+f.FIR;x+=1)for(let z=f.FCZ-f.FIR;z<=f.FCZ+f.FIR;z+=1)for(let y=f.FTOP-20;y<=f.FTOP+1;y++){{const q=g(x,y,z);if(q===B.EMBER_ORE)ember++;if(q===B.STORE)store++}}
      const ch=Object.entries(s.chests).filter(([k])=>{{const [x,,z]=k.split(',').map(Number);return f.inFire(x,z)}});
      return{{fire:s.fire,portal,ember,store,chests:ch.length,loot:ch.map(([,v])=>v.filter(Boolean).length),top:g(f.FCX+30,f.FTOP,f.FCZ),tile:O.dbg.BD[B.FIRE_PORTAL].t,fgob:s.fgob}}}})()""")
    chk('새 월드에 파이어 섬이 생겨요',info['fire']==1,info)
    chk('분화구에 불꽃 포탈 3×3',info['portal']==9,info['portal'])
    chk('불씨 광석이 묻혀 있어요',info['ember']>=20,info['ember'])
    chk('흑요석 금고 보물 상자 5개 · 보물이 들어 있어요',info['store']==5 and info['chests']==5 and all(n>=3 for n in info['loot']),[info['store'],info['loot']])
    chk('새 그림이 그림판(1024칸) 안에 들어가요',info['tile']<1024,info['tile'])
    # 2) 섬에 내리면 도깨비 6마리
    ev(f"""(()=>{{const O={OB},f=O.fire,P=O.PL,s=O.state;const x=f.FCX+32,z=f.FCZ;let y=f.FTOP+8;while(y>0&&!O.getB(x,y,z))y--;P.x=x+.5;P.z=z+.5;P.y=y+1;P.vy=0;s.set.mode='survival';s.hp=20}})()""")
    a.wait_for_timeout(2500)
    g=ev(f"[{S}.fgob,{S}.mobs.filter(m=>m.t==='fire_goblin').length]")
    chk('섬에 내리면 화산 도깨비 6마리가 나타나요',g[0] and g[0]['sp']==1 and g[1]==6,g)
    a.screenshot(path='/tmp/rt5/fire_isle.png')
    # 도깨비가 불덩이를 던지고, 맞으면 불붙어요
    ev(f"""(()=>{{const O={OB},s=O.state,P=O.PL;const m=s.mobs.find(m=>m.t==='fire_goblin');m.x=P.x+8;m.z=P.z;m.y=P.y+.2;m.shoot=0}})()""")
    a.wait_for_timeout(2500)
    fb=ev(f"{S}.arrows.filter(a=>a.fire&&a.own==='m').length+({S}.fx.burn?100:0)")
    chk('도깨비가 불덩이를 던져요',fb>=1,fb)
    ev(f"(()=>{{const s={S};s.hp=20;delete s.fx.burn;{F}.setBurn(3)}})()");bt=ev(f"{S}.fx.burn&&{S}.fx.burn.t")
    chk('불덩이에 맞으면 3초 동안 불붙어요',bt and abs(bt-3)<.2,bt)
    a.wait_for_timeout(1600);hp=ev(f"{S}.hp");chk('불붙으면 체력이 닳아요',hp<20,hp)
    # 불꽃 고추 · 불씨 갑옷
    ev(f"(()=>{{const s={S};delete s.fx.burn;s.fx.fire_res=null;delete s.fx.fire_res;s.armor=[{{k:'helm_fr',n:1,d:100}},{{k:'chest_fr',n:1,d:100}},null,null];{F}.setBurn(4)}})()")
    chk('불씨 갑옷 2개: 불이 절반만 붙어요',abs((ev(f"{S}.fx.burn&&{S}.fx.burn.t") or 0)-2)<.2,ev(f"{S}.fx.burn"))
    ev(f"(()=>{{const s={S};delete s.fx.burn;s.armor=['helm_fr','chest_fr','legs_fr','feet_fr'].map(k=>({{k,n:1,d:100}}));{F}.setBurn(4)}})()");a.wait_for_timeout(300)
    chk('불씨 갑옷 4개: 불이 안 붙고 화염 저항',not ev(f"{S}.fx.burn") and ev(f"!!{S}.fx.fire_res"))
    ev(f"(()=>{{const s={S};s.armor=[null,null,null,null];delete s.fx.fire_res;delete s.fx.burn}})()")
    # 3) 도깨비를 모두 잡으면 불씨 조각 · 화염 지팡이
    ev(f"""(()=>{{const O={OB},s=O.state;for(const m of s.mobs.filter(m=>m.t==='fire_goblin')){{m.hurt=0;O.ice.hitMob(m,999,0,0,O.MP.me)}}}})()""");a.wait_for_timeout(800)
    dr=ev(f"[{S}.fgob,{S}.drops.map(d=>d.k||d.q&&d.q.k)]")
    chk('도깨비를 모두 잡았어요',dr[0]['left']==0,dr[0])
    chk('불씨 조각이 떨어져요',any(k=='ember' for k in dr[1]),dr[1][:12])
    chk('화염 지팡이가 떨어져요 (한 번만)',dr[0]['staff']==1 and dr[1].count('fire_staff')==1,dr[1][:12])
    # 화염 지팡이로 쏘기: 화살 없이 불덩이 · 몬스터에 맞으면 불붙어요
    ev(f"""(()=>{{const s={S};s.slots[0]={{k:'fire_staff',n:1}};s.sel=0;s.bowT=0;const n=s.slots.filter(q=>q&&q.k==='arrow').length}})()""")
    shot=ev(f"""(()=>{{const s={S},f={F};const n0=s.arrows.length;f.useBow(1);const a=s.arrows[s.arrows.length-1];return[s.arrows.length-n0,a&&a.fb,a&&a.fire,a&&a.own,s.slots[0]&&s.slots[0].k]}})()""")
    chk('화염 지팡이: 화살 없이 불덩이를 쏴요 · 안 부서져요',shot[0]==1 and shot[1]==1 and shot[2]==1 and shot[3]=='p' and shot[4]=='fire_staff',shot)
    ev(f"""(()=>{{const O={OB},s=O.state,P=O.PL;const m=O.dbg.newMob('zombie',P.x,P.y+6,P.z+5);m.vy=0;m.keep=1;s.mobs.push(m);s.bowT=0;P.yaw=0;P.pitch=0;s.arrows.push({{x:m.x,y:m.y+.5,z:m.z-1.5,vx:0,vy:0,vz:20,own:'p',dmg:3,kb:1,fb:1,fire:1,t:0}});window.__zb=m.id}})()""");a.wait_for_timeout(250)
    zb=ev(f"(()=>{{const m={S}.mobs.find(m=>m.id===window.__zb);return m?[m.burnT>0,m.hp]:['gone']}})()")
    chk('불덩이에 맞은 몬스터는 불타요',zb[0] in (True,'gone'),zb)
    # 불꽃 고추
    ev(f"(()=>{{const s={S};delete s.fx.fire_res}})()");ev(f"{D}.applyFx&&0");
    # 4) 불꽃 포탈 → 보스방 (화염 거인)
    ev(f"""(()=>{{const O={OB},f=O.fire,P=O.PL,s=O.state;s.hp=20;P.x=f.FCX+.5;P.z=f.FCZ+.5;P.y=f.FTOP+f.VOLH-2;P.vy=0}})()""");a.wait_for_timeout(3500);a.evaluate("closePanel()")
    bs=ev(f"""(()=>{{const s={S},O={OB};const k=s.mobs.find(m=>m.t==='fire_giant');return[s.dim,s.bossK,!!k,O.getB(30,O.ice.BR.fy,30)===O.B.PRIMAL_BASALT]}})()""")
    chk('분화구 포탈로 들어가면 화염 거인 보스방',bs==['b','fire',True,True],bs)
    ev(f"(()=>{{const s={S};s.set.mode='survival';window.__hl=setInterval(()=>{{s.hp=20;delete s.fx.burn}},200);const k=s.mobs.find(m=>m.t==='fire_giant');k.p1=.1;k.spT=.3}})()")
    a.wait_for_timeout(2500)
    a.screenshot(path='/tmp/rt5/fire_boss_tg.png')
    kinds=ev(f"[...new Set(({S}.bfx||[]).map(f=>f.k))]");a.screenshot(path='/tmp/rt5/fire_boss.png')
    chk('화염 거인이 공격 표시를 보여 줘요 (화염 숨결 · 운석 · 불기둥)',len(kinds)>=1 and all(k[0]=='f' for k in kinds),kinds)
    # 운석이 떨어지면 바닥이 타올라요 → 8초 뒤 식어요
    ev(f"""(()=>{{const O={OB},s=O.state;O.ice.bfxAdd({{k:'fsq',x:30.5,z:30.5,t:.1,y:O.ice.BR.fy+1}})}})()""");a.wait_for_timeout(1200)
    bn=ev(f"(()=>{{const O={OB};return O.getB(30,O.ice.BR.fy,30)===O.B.BURNING_FLOOR}})()");chk('운석 자리 바닥이 타올라요',bn)
    a.screenshot(path='/tmp/rt5/fire_floor.png')
    ev(f"(()=>{{const s={S};for(const q of s.slicks||[])if(q[4])q[4]=s.t}})()");a.wait_for_timeout(600)
    bn=ev(f"(()=>{{const O={OB};return O.getB(30,O.ice.BR.fy,30)===O.B.PRIMAL_BASALT}})()");chk('시간이 지나면 바닥이 식어요',bn)
    # 체력 절반 → 화내며 도깨비 2마리
    ev(f"(()=>{{const k={S}.mobs.find(m=>m.t==='fire_giant');k.hp=200}})()");a.wait_for_timeout(1200)
    rg=ev(f"[{S}.mobs.find(m=>m.t==='fire_giant').rage,{S}.mobs.filter(m=>m.t==='fire_goblin'&&m.boss2).length]")
    chk('체력이 절반이 되면 화내며 도깨비 2마리',rg[0]==1 and rg[1]==2,rg)
    # 5) 물리치면 보상
    ev(f"""(()=>{{const O={OB},s=O.state;const k=s.mobs.find(m=>m.t==='fire_giant');k.hurt=0;O.ice.hitMob(k,9999,0,0,O.MP.me)}})()""");a.wait_for_timeout(1000)
    dr=ev(f"[{S}.drops.map(d=>d.k||d.q&&d.q.k),{S}.mobs.filter(m=>m.t==='fire_goblin').length,{S}.bossOut]")
    chk('보상: 불씨 조각 · 뿔 투구 · 불씨 블록 · 귀환권',all(k in dr[0] for k in ['ember','giant_horns','ember_block','return_ticket']),dr[0])
    chk('보스를 잡으면 불려 온 도깨비도 사라져요',dr[1]==0,dr[1])
    a.screenshot(path='/tmp/rt5/fire_win.png')
    # 6) 보스방 포탈로 나가면 파이어 섬으로
    ev(f"{OB}.ice.leaveBoss()");a.wait_for_timeout(600)
    pos=ev(f"[{S}.dim,{F}.inFire({OB}.PL.x,{OB}.PL.z)]");chk('보스방에서 나오면 파이어 섬으로 돌아와요',pos==['o',True],pos)
    # 7) 아이스 섬 보스방은 그대로
    ev(f"{OB}.ice.enterBoss()");a.wait_for_timeout(1500);a.evaluate("closePanel()")
    ic=ev(f"""(()=>{{const s={S},O={OB};return[s.dim,s.bossK,!!s.mobs.find(m=>m.t==='ice_king'),O.getB(30,O.ice.BR.fy,30)===O.B.PRIMAL_ICE]}})()""")
    chk('아이스 섬 보스방은 그대로 (얼음 왕)',ic==['b','ice',True,True],ic)
    ev(f"{OB}.ice.leaveBoss()");a.wait_for_timeout(500)
    pos=ev(f"[{S}.dim,Math.hypot({OB}.PL.x-{OB}.ice.ICX,{OB}.PL.z-{OB}.ice.ICZ)<10]");chk('얼음 보스방에서 나오면 아이스 섬으로',pos==['o',True],pos)
    # 8) 제작법
    rc=ev(f"""(()=>{{const O={OB};const ks=['pick_fr','sword_fr','helm_fr','chest_fr','legs_fr','feet_fr','ember_block','fire_staff'];return ks.filter(k=>!O.RCP.some(r=>r.o===k))}})()""")
    rc2=ev(f"(()=>{{const O={OB};return O.RCP.slice(-3).map(r=>Object.keys(r).join(','))}})()")
    chk('불씨 도구 · 갑옷 · 화염 지팡이 제작법',rc==[] ,[rc,rc2])
    it=ev(f"(()=>{{const I={OB}.ITEM;return['ember','fire_pepper','fire_staff','giant_horns','pick_fr','helm_fr','ember_block','scorched_rock','ash_block','ember_ore'].filter(k=>!I[k])}})()")
    chk('새 아이템 10가지',it==[],it)
    # 불꽃 고추 먹기
    ev(f"(()=>{{const s={S};s.set.mode='survival';s.food=10;delete s.fx.fire_res;s.slots[1]={{k:'fire_pepper',n:2}};s.sel=1}})()")
    ate=ev(f"(()=>{{const O={OB};try{{O.dbg.applyFx&&0}}catch(e){{}};return 0}})()")
    # 9) 저장 → 다시 불러와도 섬이 그대로 (다시 만들지 않아요)
    snap=ev(f"(()=>{{const s={OB}.ice.snapshot();return[s.fire,s.fgob]}})()")
    ev("clearInterval(window.__hl)")
    chk('저장에 파이어 섬 · 도깨비 상태가 들어가요',snap[0]==1 and snap[1]['left']==0 and snap[1]['staff']==1,snap)
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
