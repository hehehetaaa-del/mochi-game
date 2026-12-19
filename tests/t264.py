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
    V=O+".vil"
    A=login(b,'twhost1',844,390);Bp=login(b,'twguest1',844,390);Cp=login(b,'twguest2',844,390)
    A.evaluate(f"{O}.openLobby()");A.wait_for_timeout(800);A.tap('#obNew');A.wait_for_timeout(300);A.tap('#obsGo');A.wait_for_timeout(4000);A.evaluate("closePanel()")
    A.tap('#obSrv');A.wait_for_timeout(2500);A.evaluate("closePanel()")
    for G in (Bp,Cp):
        G.evaluate(f"{O}.openLobby()");G.wait_for_timeout(2000);G.locator('#panel button:has-text(\"참가하기\")').first.tap();G.wait_for_timeout(9000);G.evaluate("closePanel()")
    # 모두 원블록 위 근처 (방장은 멀리)
    A.evaluate(f"(()=>{{const P={V}.PL;P.x=32.5;P.y=33;P.z=32.5;P.vy=0}})()")
    Bp.evaluate(f"(()=>{{const P={V}.PL;P.x=33.5;P.y=34;P.z=40.5;P.vy=0}})()");Cp.evaluate(f"(()=>{{const P={V}.PL;P.x=36.5;P.y=34;P.z=40.5;P.vy=0}})()")
    have=lambda pg,k:pg.evaluate(f"{S}.slots.filter(q=>q&&q.k==='{k}').reduce((a,q)=>a+q.n,0)")
    # 친구 B가 다이아몬드 5개를 던져요 (발판 만들기)
    Bp.evaluate(f"(()=>{{const s={S};for(let x=30;x<40;x++)for(let z=30;z<45;z++){O}.getB&&0;s.slots[3]={{k:'crystal',n:5}}}})()")
    Bp.evaluate(f"(()=>{{const s={S},B={O}.B;s.eb={{m:1,a:[30,32,30],k:'dirt',pid:B.DIRT}};s.slots[4]={{k:'dirt',n:64}};s.slots[5]={{k:'dirt',n:64}};s.ebP=[39,32,44];{V}.ebFinish()}})()");Bp.wait_for_timeout(2500)
    Bp.evaluate(f"(()=>{{const s={S};s.sel=3;const q=s.slots[3];{IC}.snapshot&&0;}})()")
    Bp.evaluate(f"(()=>{{const s={S},P={V}.PL;P.yaw=0;P.pitch=0}})()")
    Bp.keyboard.press('q');Bp.wait_for_timeout(100);Bp.keyboard.press('q');Bp.wait_for_timeout(1500)
    seen=[pg.evaluate(f"{S}.drops.filter(d=>d.k==='crystal'&&d.sh).length") for pg in (A,Cp)]
    ok('던진 다이아몬드가 방장·다른 친구 화면에도 보여요',seen[0]>=1 and seen[1]>=1,seen)
    # C가 그 자리로 가서 줍기
    pos=Cp.evaluate(f"(()=>{{const d={S}.drops.find(d=>d.k==='crystal');return d&&[d.x,d.y,d.z]}})()")
    Cp.evaluate(f"(()=>{{const P={V}.PL;P.x={pos[0]};P.y={pos[1]};P.z={pos[2]};P.vy=0}})()");Cp.wait_for_timeout(2500)
    ok('다른 친구가 주워서 가방에 들어가요',have(Cp,'crystal')>=1,have(Cp,'crystal'))
    A.wait_for_timeout(2000)
    left=[pg.evaluate(f"{S}.drops.filter(d=>d.k==='crystal').length") for pg in (A,Bp,Cp)]
    tot=have(A,'crystal')+have(Bp,'crystal')+have(Cp,'crystal')
    ok('주우면 모두의 화면에서 사라지고, 복사되지 않아요 (5개 그대로)',sum(left)==0 and tot==5,[left,tot,have(Bp,'crystal'),have(Cp,'crystal')])
    ok('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
