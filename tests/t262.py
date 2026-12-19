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
    A=login(b,'vilhost1',844,390);Bp=login(b,'vilguest',844,390)
    A.evaluate(f"{O}.openLobby()");A.wait_for_timeout(800);A.tap('#obNew');A.wait_for_timeout(300);A.tap('#obsGo');A.wait_for_timeout(4000);A.evaluate("closePanel()")
    A.tap('#obSrv');A.wait_for_timeout(2500);A.evaluate("closePanel()")
    Bp.evaluate(f"{O}.openLobby()");Bp.wait_for_timeout(2000);Bp.locator('#panel button:has-text(\"참가하기\")').first.tap();Bp.wait_for_timeout(9000);Bp.evaluate("closePanel()")
    for pg in (A,Bp):pg.evaluate(f"(()=>{{const P={V}.PL,v={V};P.x=v.VX+.5;P.y=v.VT+1;P.z=v.VZ+9.5;P.vy=0}})()")
    A.wait_for_timeout(1500)
    Bp.evaluate(f"{V}.acceptQuest()");Bp.wait_for_timeout(500)
    ok('친구는 퀘스트를 받을 수 없어요 (방장만)',Bp.evaluate(f"{S}.vil.q")==0 and '방장이' in toasts(Bp),toasts(Bp)[-50:])
    A.evaluate(f"{V}.acceptQuest();{V}.startWave()");A.wait_for_timeout(5000)
    ok('친구 화면도 q=2 · 역병의 모찌가 보여요',Bp.evaluate(f"{S}.vil.q")==2 and Bp.evaluate(f"[...{O}.MP.mobs.values()].filter(m=>(m.t||m[1])==='plague').length")>=2,[Bp.evaluate(f"{S}.vil.q"),Bp.evaluate(f"[...{O}.MP.mobs.values()].map(m=>m.t||m[1])")])
    ok('친구 화면에도 촌장이 보여요','chief' in Bp.evaluate(f"[...{O}.MP.mobs.values()].map(m=>m.t||m[1])"))
    # 가스 공유
    px=Bp.evaluate(f"[{V}.PL.x,{V}.PL.z]")
    Bp.evaluate(f"{S}.fx={{}}")
    A.evaluate(f"{V}.vfxAdd({{k:'pg',x:{px[0]},z:{px[1]},r:7,t:1.5}})");Bp.wait_for_timeout(600)
    ok('친구 화면에도 가스 범위 표시',Bp.evaluate(f"({S}.vfx||[]).length")>=1)
    Bp.wait_for_timeout(2500)
    ok('친구도 독가스에 맞아요','poison' in Bp.evaluate(f"Object.keys({S}.fx)"),Bp.evaluate(f"JSON.stringify({S}.fx)"))
    A.evaluate(f"(()=>{{const s={S};s.vil.sp=10;for(const m of s.mobs)if(m.t==='plague')m.gone=true}})()");A.wait_for_timeout(7000)
    A.evaluate(f"(()=>{{const k={S}.mobs.find(m=>m.t==='plague_king');if(k){{k.hp=1;k.hurt=0;{IC}.hitMob(k,5,0,0,{O}.MP.me)}}}})()");A.wait_for_timeout(2500)
    Bp.wait_for_timeout(4000)
    g=lambda pg:pg.evaluate(f"{S}.slots.filter(q=>q&&q.k==='golden_carrot').reduce((a,q)=>a+q.n,0)")
    ok('끝나면 둘 다 황금 당근 64개',A.evaluate(f"{S}.vil.q")==4 and Bp.evaluate(f"{S}.vil.q")==4 and g(A)>=64 and g(Bp)>=64,[A.evaluate(f"{S}.vil.q"),Bp.evaluate(f"{S}.vil.q"),g(A),g(Bp)])
    ok('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
