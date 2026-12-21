import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
OB="MochiParty.OneBlock";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){};localStorage.setItem('mochi_gh_oneblock','1')")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300)
    a.click('button[data-k="mode"][data-v="creative"]');a.wait_for_timeout(200);a.click('#obsGo');a.wait_for_timeout(3500);a.evaluate("closePanel()")
    a.bring_to_front()
    st=lambda:a.evaluate(f"(()=>{{const P={OB}.PL;return [Math.round(P.y*100)/100,!!P.fly,!!P.ground]}})()")
    a.wait_for_function(f"{OB}.PL.ground",timeout=20000);a.wait_for_timeout(500)
    s0=st()
    chk('처음엔 땅에 서 있고 날지 않아요',s0[2] and not s0[1],s0)
    def tap():
        a.keyboard.down(' ');a.wait_for_timeout(120);a.keyboard.up(' ');a.wait_for_timeout(100)
    tap();tap();a.wait_for_timeout(300)
    s1=st();chk('점프 두 번 → 날기 켜짐',s1[1],s1)
    a.keyboard.down(' ');a.wait_for_timeout(1800);a.keyboard.up(' ')
    s2=st();chk('점프를 누르고 있으면 위로 올라가요',s2[0]>s1[0]+3,[s1,s2])
    a.wait_for_timeout(1500);s3=st()
    chk('가만히 있으면 떨어지지 않고 떠 있어요',abs(s3[0]-s2[0])<.6 and s3[1],[s2,s3])
    a.keyboard.down('Shift');a.wait_for_timeout(1200);a.keyboard.up('Shift')
    s4=st();chk('웅크리기를 누르면 아래로 내려가요',s4[0]<s3[0]-2 and s4[1],[s3,s4])
    x0=a.evaluate(f"{OB}.PL.x+':'+{OB}.PL.z");a.keyboard.down('w');a.wait_for_timeout(1500);a.keyboard.up('w')
    x1=a.evaluate(f"{OB}.PL.x+':'+{OB}.PL.z");s5=st()
    d=a.evaluate(f"(()=>{{const a='{x0}'.split(':').map(Number),b='{x1}'.split(':').map(Number);return Math.hypot(a[0]-b[0],a[1]-b[1])}})()")
    chk('날면서 앞으로 가도 안 떨어져요',d>2 and abs(s5[0]-s4[0])<.6,[d,s4,s5])
    # 높이 100칸 위에서도 날 수 있어요
    a.evaluate(f"{OB}.PL.y=105");a.wait_for_timeout(900);s6=st();chk('높이 105칸에서도 떠 있어요',abs(s6[0]-105)<.8 and s6[1],s6)
    # 땅으로 내려오면 날기가 꺼져요
    a.evaluate(f"(()=>{{const P={OB}.PL;P.x=200.5;P.z=200.5;P.y=34.5}})()");a.keyboard.down('Shift');a.wait_for_timeout(2500);a.keyboard.up('Shift');a.wait_for_timeout(500)
    s7=st();chk('땅에 닿으면 날기가 저절로 꺼져요',(not s7[1]) and s7[2],s7)
    # 다시 두 번 눌러 켰다가 두 번 눌러 끄기
    tap();tap();a.wait_for_timeout(300);on=st()[1];a.wait_for_timeout(500);tap();tap();a.wait_for_timeout(300);off=st()[1]
    chk('두 번 눌러 켜고 다시 두 번 눌러 꺼요',on and not off,[on,off])
    # 서바이벌에서는 안 날아요
    a.evaluate(f"{S}.gm='s'");a.wait_for_timeout(300)
    tap();tap();a.wait_for_timeout(300);sv=st()[1]
    chk('서바이벌에서는 안 날아요',not sv,sv)
    # 크리에이티브 → 서바이벌로 바꾸면 날기가 꺼져요
    a.evaluate(f"{S}.gm='c'");a.wait_for_timeout(200);tap();tap();a.wait_for_timeout(300);o1=st()[1]
    a.evaluate(f"{S}.gm='s'");a.wait_for_timeout(500);o2=st()[1]
    chk('서바이벌로 바꾸면 날기가 꺼져요',o1 and not o2,[o1,o2])
    chk('페이지 오류 없음',errs==[],errs)
    b.close()
print('SUMMARY',sum(R),'/',len(R))
