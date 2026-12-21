import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state";D=OB+".dbg"
N={'jg':('vine','treant','jade','jungle_crown','poison'),'oc':('jelly','guardian','pearl','coral_crown','fatigue'),'dk':('shade','moon_queen','moon_shard','moon_tiara','nausea')}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){};localStorage.setItem('mochi_gh_oneblock','1')")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300)
    a.click('button[data-k="mode"][data-v="creative"]');a.wait_for_timeout(200);a.click('#obsGo');a.wait_for_timeout(3500);a.evaluate("closePanel()")
    r=a.evaluate(f"(()=>{{const O={OB},B=O.B,L=O.isle3.ISL3,bad=[];for(const n of ['MOSSY_COBBLE','PRISMARINE','PRISMARINE_BRICKS','SPONGE','CLAY','END_STONE','END_BRICKS','PURPUR','PURPUR_PILLAR','EMERALD_BLOCK','DIAB','OBSIDIAN','VINE'])if(B[n]===undefined)bad.push(n);return bad}})()")
    chk('쓰는 블록 이름이 모두 있어요',r==[],r)
    r=a.evaluate(f"(()=>{{const O={OB},B=O.B,L=O.isle3.ISL3,Y=116;const top=(x,z)=>{{for(let y=127;y>0;y--)if(O.getB(x,y,z))return y;return -1}};const o={{}};for(const k in L){{const I=L[k];let chests=0;for(let x=I.cx-45;x<=I.cx+45;x++)for(let z=I.cz-45;z<=I.cz+45;z++)for(let y=I.T;y<=I.T+8;y++)if(O.getB(x,y,z)===B.STORE)chests++;o[k]=[top(I.cx,I.cz)>=Y,top(I.cx+30,I.cz+10)>0||top(I.cx-30,I.cz+10)>0,chests,Math.round(Math.hypot(I.cx-200,I.cz-200))]}}return [O.isle3.i3.g,o]}})()")
    chk('세 섬이 만들어져요 (정글 · 산호 · 달빛)',r[0]==1 and all(v[1] for v in r[1].values()),r)
    chk('가운데 빛기둥이 하늘 끝까지 올라가요',all(v[0] for v in r[1].values()),r)
    chk('섬마다 보물 상자 3개 이상',all(v[2]>=3 for v in r[1].values()),r)
    chk('원블록에서 멀리 있어요 (150칸 넘게)',all(v[3]>150 for v in r[1].values()),r)
    r=a.evaluate(f"(()=>{{const L={OB}.isle3.ISL3,A={OB}.isle2.ISL,all=[...Object.values(L),...Object.values(A),{{cx:80,cz:80,R:73}},{{cx:315,cz:85,R:60}},{{cx:341,cz:341,R:75}}];let bad=[];for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++)if(Math.hypot(all[i].cx-all[j].cx,all[i].cz-all[j].cz)<all[i].R+all[j].R)bad.push([i,j]);for(const I of Object.values(L))if(I.cx-I.R<0||I.cz-I.R<0||I.cx+I.R>=496||I.cz+I.R>=496)bad.push(I.k);return bad}})()")
    chk('섬끼리 겹치지 않고 월드 안에 있어요',r==[],r)
    for id,(mn,bt,mat,crown,fx) in N.items():
        I=lambda:f"{OB}.isle3.ISL3.{id}"
        a.evaluate(f"(()=>{{const O={OB},L={I()},P=O.PL;const g=(x,z)=>{{for(let y=60;y>0;y--)if(O.getB(x,y,z))return y;return -1}};let x=L.cx-33,z=L.cz+10;const gg=g(x,z);P.x=x+.5;P.z=z+.5;P.y=gg+1;P.vy=0;{S}.gm='s';{S}.hp=500}})()")
        a.wait_for_timeout(2500)
        r=a.evaluate(f"(()=>{{const s={S};return [s.i3.{id}.sp,s.mobs.filter(m=>m.t==='{mn}').length,{OB}.PL.ground]}})()")
        chk(f'{id}: 섬 땅을 밟으면 몬스터가 나타나요',r[0]==1 and r[1]>=5,r)
        # 몬스터가 쏘는 화살 효과
        r=a.evaluate(f"(()=>{{const O={OB},s={S};s.hp=500;s.fx={{}};s.armor=[];const zp={{jg:3,oc:4,dk:5}}['{id}'];s.arrows.push({{id:900,t:0,stuck:0,x:O.PL.x,y:O.PL.y+.6,z:O.PL.z,vx:0,vy:0,vz:1,own:'m',dmg:1,kb:0,ng:1,zap:zp,fx:'{fx}',fm:'{id}',fxt:3,src:'{mn}'}});return 1}})()")
        a.wait_for_timeout(600)
        r=a.evaluate(f"(()=>{{const s={S};return s.fx['{fx}']&&s.fx['{fx}'].t>0}})()")
        chk(f'{id}: 맞으면 {fx} 효과',r,r)
        r=a.evaluate(f"(()=>{{const O={OB},s={S};s.hp=500;s.fx={{}};s.armor=['helm','chest','legs','feet'].map(k=>({{k:k+'_{id}',n:1}}));s.arrows.push({{id:901,t:0,stuck:0,x:O.PL.x,y:O.PL.y+.6,z:O.PL.z,vx:0,vy:0,vz:1,own:'m',dmg:1,kb:0,ng:1,zap:{{jg:3,oc:4,dk:5}}['{id}'],fx:'{fx}',fm:'{id}',fxt:3,src:'{mn}'}});return 1}})()")
        a.wait_for_timeout(600)
        r=a.evaluate(f"(()=>{{const s={S};return !s.fx['{fx}']}})()")
        chk(f'{id}: 같은 갑옷 4개면 막아요',r,r)
        r=a.evaluate(f"(()=>{{const O={OB},s={S};s.armor=[];s.gm='c';s.drops=[];for(const m of s.mobs.filter(m=>m.t==='{mn}').slice()){{m.hp=1;O.dbg.hitMob(m,50,0,0,O.MP.me)}}return 1}})()")
        a.wait_for_timeout(900)
        r=a.evaluate(f"(()=>{{const s={S};return [s.i3.{id}.left,s.drops.map(d=>d.k).includes('{mat}')]}})()")
        chk(f'{id}: 몬스터를 모두 잡으면 {mat}',r[0]==0 and r[1],r)
        a.evaluate(f"(()=>{{const O={OB},L={I()},P=O.PL;P.x=L.cx+.5;P.z=L.cz+{{jg:2.5,oc:2.5,dk:-8.5}}['{id}'];P.y=L.T+1;P.vy=0;{S}.gm='s';{S}.hp=500;{S}.fx={{}}}})()")
        a.wait_for_timeout(2200)
        r=a.evaluate(f"(()=>{{const s={S},m=s.mobs.find(m=>m.t==='{bt}');return [!!m,m&&m.hp]}})()")
        chk(f'{id}: 방/마당에 들어가면 보스가 나타나요',r[0] and r[1]==450,r)
        r=[0,0]
        for _ in range(30):
            a.wait_for_timeout(500)
            r=a.evaluate(f"(()=>{{const s={S};s.hp=500;return [s.arrows.filter(x=>x.zap>=3).length,s.mobs.filter(m=>m.t==='{mn}'&&!m.gone).length]}})()")
            if r[0]>0:break
        chk(f'{id}: 보스가 공격해요 (화살)',r[0]>0,r)
        r=a.evaluate(f"(()=>{{const O={OB},s={S};s.armor=[];s.gm='c';s.drops=[];const m=s.mobs.find(m=>m.t==='{bt}');m.hp=1;O.dbg.hitMob(m,50,0,0,O.MP.me);return 1}})()")
        a.wait_for_timeout(900)
        r=a.evaluate(f"(()=>{{const s={S};return [s.i3.{id}.boss,s.drops.map(d=>d.k)]}})()")
        chk(f'{id}: 보스를 물리치면 {crown} · {mat} · 귀환권',r[0]==1 and all(k in r[1] for k in [crown,mat,'return_ticket']),r)
    r=a.evaluate(f"(()=>{{const O={OB},bad=[];for(const m of ['jg','oc','dk'])for(const k of ['pick','axe','shovel','sword','helm','chest','legs','feet']){{const it=k+'_'+m;if(!O.ITEM[it])bad.push(it);else if(!O.RCP.some(r=>r.o===it))bad.push('R:'+it)}}for(const k of ['jade','pearl','moon_shard','mango','seaweed_roll','star_cake','jungle_crown','coral_crown','moon_tiara'])if(!O.ITEM[k])bad.push(k);return bad}})()")
    chk('새 아이템 · 제작법 33가지',r==[],r)
    r=a.evaluate(f"(()=>{{const sn={OB}.ice.snapshot();return [sn.i3&&sn.i3.g,sn.i3&&sn.i3.jg.boss,sn.i3&&sn.i3.oc.boss,sn.i3&&sn.i3.dk.boss,sn.i2&&sn.i2.g]}})()")
    chk('저장에 세 섬 · 보스 상태가 들어가요',r==[1,1,1,1,1],r)
    # 예전 저장(섬 없음)을 열면 새 섬이 만들어져요
    r=a.evaluate(f"(()=>{{const O={OB},s={S};s.i3=null;const w=s.worlds.o;const L=O.isle3.ISL3.jg;const I=(x,y,z)=>(y*496+z)*496+x;for(let y=0;y<128;y++)w[I(L.cx,y,L.cz)]=0;O.isle3.ensureIsle3&&0;return 1}})()")
    r=a.evaluate(f"(()=>{{const O={OB},s={S};O.isle3.ensureIsle3();const L=O.isle3.ISL3.jg;return [s.i3&&s.i3.g,O.getB(L.cx,115,L.cz)===O.B.EMERALD_BLOCK]}})()")
    chk('섬이 없는 월드를 열면 새 섬이 만들어져요',r==[1,True],r)
    chk('페이지 오류 없음',errs==[],errs)
    b.close()
print('SUMMARY',sum(R),'/',len(R))
