# 보스방 하나 · 같이 싸우기 · 처치 뒤 포탈 없음
import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def ok(n,c,i=''):R.append(bool(c));print('PASS' if c else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
O="MochiParty.OneBlock";IC=O+".ice";S=O+".state"
def login(b,u,vw,vh):
    c=b.new_context(viewport={'width':vw,'height':vh},has_touch=True,is_mobile=True);a=c.new_page();a.on('pageerror',lambda e:errs.append(u+str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1800);a.tap('#tJoin');a.fill('#tEmail',u);a.fill('#tPw','abcd');a.fill('#tNick',u[:8]);a.tap('#tStart');a.wait_for_timeout(2000)
    a.evaluate("localStorage.setItem('mochi_gh_oneblock','1')");a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}");return a
def toasts(pg):return pg.evaluate("[...document.querySelectorAll('.toast,#toast')].map(e=>e.textContent).join('|')")
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    A=login(b,'bosshost1',844,390);Bp=login(b,'bossguest',844,390)
    A.evaluate(f"{O}.openLobby()");A.wait_for_timeout(800);A.tap('#obNew');A.wait_for_timeout(300);A.tap('#obsGo');A.wait_for_timeout(3500);A.evaluate("closePanel()")
    A.tap('#obSrv');A.wait_for_timeout(2500);A.evaluate("closePanel()")
    Bp.evaluate(f"{O}.openLobby()");Bp.wait_for_timeout(2000);Bp.locator('#panel button:has-text(\"참가하기\")').first.tap();Bp.wait_for_timeout(9000);Bp.evaluate("closePanel()")
    # 친구가 먼저 포탈
    Bp.evaluate(f"{IC}.enterBoss()");Bp.wait_for_timeout(400)
    ok('방장이 안 들어갔으면 친구는 못 들어가요',Bp.evaluate(f"{S}.dim")=='o' and '방장이 먼저' in toasts(Bp),toasts(Bp)[-60:])
    A.evaluate(f"{IC}.enterBoss()");A.wait_for_timeout(2500);A.evaluate("closePanel()")
    Bp.wait_for_timeout(2500);Bp.evaluate(f"{IC}.enterBoss()");Bp.wait_for_timeout(2500);Bp.evaluate("closePanel()")
    st=[A.evaluate(f"[{S}.dim,{S}.mobs.filter(m=>m.t==='ice_king').length]"),Bp.evaluate(f"[{S}.dim,{O}.dbg.mobList?{O}.dbg.mobList().length:-1,{O}.MP.mdim]")]
    ok('같은 보스방 하나에 둘이 같이 (왕은 한 명)',st[0]==['b',1] and st[1][0]=='b' and st[1][2]=='b',st)
    # 방장이 다시 포탈을 타도 새 방이 안 생겨요
    A.evaluate(f"(()=>{{const s={S},k=s.mobs.find(m=>m.t==='ice_king');k.hp=100}})()");A.evaluate(f"{IC}.enterBoss()");A.wait_for_timeout(300)
    ok('이미 보스방에 있으면 방을 새로 만들지 않아요',A.evaluate(f"{S}.mobs.find(m=>m.t==='ice_king').hp")==100)
    Bp.wait_for_timeout(1500);Bp.screenshot(path='/tmp/rt5/boss_mp_guest.png')
    seen=Bp.evaluate(f"[...{O}.MP.mobs.values()].map(m=>m.t||m[1])")
    ok('친구 화면에도 왕이 보여요',len(seen)>=1,seen)
    # 처치
    A.evaluate(f"(()=>{{const s={S},k=s.mobs.find(m=>m.t==='ice_king');k.hp=1;k.hurt=0;{IC}.hitMob(k,5,0,0,{O}.MP.me)}})()");A.wait_for_timeout(1000)
    r=A.evaluate(f"(()=>{{const s={S};return{{tk:s.drops.filter(d=>d.k==='return_ticket').reduce((a,d)=>a+d.n,0),floor:{O}.getB(32,20,32),portal:{O}.B.ICE_PORTAL}}}})()")
    ok('처치 뒤 가운데 포탈이 안 생기고 바닥 그대로',r['floor']!=r['portal'] and r['floor']!=0,r)
    ok('귀환권이 사람 수만큼 (2장)',r['tk']==2,r)
    A.evaluate(f"(()=>{{const P={O}.PL;P.x=32.5;P.z=32.5;P.y=21.05;P.vy=0}})()");A.wait_for_timeout(2000)
    ok('가운데에 서도 공허로 안 떨어져요',A.evaluate(f"[{S}.dim,{O}.PL.y>20]")==['b',True],A.evaluate(f"[{S}.dim,{O}.PL.y]"))
    # 방장이 나가면 친구도 섬으로
    A.evaluate(f"(()=>{{const s={S};s.slots[0]={{k:'return_ticket',n:1}};s.sel=0;{IC}.useTicket()}})()");Bp.bring_to_front();Bp.wait_for_timeout(5500);print(Bp.evaluate(f"[{O}.MP.mdim,{S}.bxT,{S}.dim]"),A.evaluate(f"{S}.dim"))
    ok('방장이 나가면 친구도 섬으로 돌아와요',Bp.evaluate(f"{S}.dim")=='o',Bp.evaluate(f"{S}.dim"))
    ok('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
