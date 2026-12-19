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
    A=login(b,'ebhost1',844,390);Bp=login(b,'ebguest1',844,390)
    A.evaluate(f"{O}.openLobby()");A.wait_for_timeout(800);A.tap('#obNew');A.wait_for_timeout(300);A.tap('#obsGo');A.wait_for_timeout(4000);A.evaluate("closePanel()")
    A.tap('#obSrv');A.wait_for_timeout(2500);A.evaluate("closePanel()")
    Bp.evaluate(f"{O}.openLobby()");Bp.wait_for_timeout(2000);Bp.locator('#panel button:has-text(\"참가하기\")').first.tap();Bp.wait_for_timeout(9000);Bp.evaluate("closePanel()")
    for pg in (A,Bp):pg.evaluate(f"(()=>{{const P={V}.PL;P.x=32.5;P.y=33;P.z=32.5;P.vy=0}})()")
    def fill(pg,x,z,k):
        pg.evaluate(f"""(()=>{{const s={S},B={O}.B;s.slots[1]={{k:'{k}',n:64}};s.slots[2]={{k:'{k}',n:64}};s.eb={{m:1,a:[{x},40,{z}],k:'{k}',pid:B[{json.dumps(k.upper())}]}};s.ebP=[{x+9},40,{z+9}];{V}.ebFinish()}})()""")
    gb=lambda pg,x,y,z:pg.evaluate(f"{O}.getB({x},{y},{z})")
    cnt=lambda pg,x,z,b:pg.evaluate(f"(()=>{{let n=0;for(let a=0;a<10;a++)for(let c=0;c<10;c++)if({O}.getB({x}+a,40,{z}+c)===({b}))n++;return n}})()")
    seq0=A.evaluate(f"{V}.MP.seq")
    fill(Bp,40,40,'dirt');A.wait_for_timeout(3000)
    D=A.evaluate(f"{O}.B.DIRT")
    ok('친구가 쉬운 건축으로 100칸 → 방장 월드에도 100칸',cnt(A,40,40,D)==100,cnt(A,40,40,D))
    fill(A,60,40,'dirt');Bp.wait_for_timeout(3000)
    ok('방장이 쉬운 건축으로 100칸 → 친구 화면에도 100칸',cnt(Bp,60,40,D)==100,cnt(Bp,60,40,D))
    ok('친구가 월드를 다시 받지 않아요 (한꺼번에 보내기)',not Bp.evaluate(f"!!{S}.reloading"),'')
    # 마을: 친구가 퀘스트 받기 · 버튼
    Bp.evaluate(f"{V}.acceptQuest()");A.wait_for_timeout(2500)
    ok('친구도 촌장 퀘스트를 받을 수 있어요',A.evaluate(f"{S}.vil.q")==1 and Bp.evaluate(f"{S}.vil.q")==1,[A.evaluate(f"{S}.vil.q"),Bp.evaluate(f"{S}.vil.q")])
    Bp.evaluate(f"(()=>{{const P={V}.PL,v={V};P.x=v.BTN[0]+.5;P.y=v.VT+1.05;P.z=v.BTN[2]+.5;P.vy=0}})()");Bp.wait_for_timeout(3000)
    ok('친구가 버튼을 밟아도 시작돼요',A.evaluate(f"{S}.vil.q")==2,A.evaluate(f"{S}.vil.q"))
    ok('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
