import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state";V=OB+".vil"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(5000)
    g=lambda x,y,z:a.evaluate(f"{S}.worlds.o[({y}*{V}.OWZ+{z})*{V}.OWX+{x}]")
    # 시작 자리에서 섬 끝까지 거리: 대각선으로 걸어가며 처음 블록이 나오는 곳
    gap=a.evaluate(f"(()=>{{const s={S},v={V},W=s.worlds.o;for(let d=3;d<200;d+=.5){{const x=Math.round(32+d/Math.SQRT2),z=Math.round(32+d/Math.SQRT2);if(W[(32*v.OWZ+z)*v.OWX+x])return d}}return -1}})()")
    chk('시작 자리 → 마을 섬 끝 약 50칸',45<=gap<=55,gap)
    chk('마을 가운데 포탈',g(173,35,173)>0 and a.evaluate(f"{V}.VX")==173,g(173,35,173))
    # 예전(214) 마을 월드로 꾸미기
    a.evaluate(f"(()=>{{const s={S},v={V},W=s.worlds.o,I=(x,y,z)=>(y*v.OWZ+z)*v.OWX+x;W[I(214,40,214)]=6;W[I(40,33,40)]=6;s.ice=2;s.vil.q=4;const P=v.PL;P.x=214.5;P.y=41;P.z=214.5}})()")
    a.evaluate(OB+".stop()");a.wait_for_timeout(1500)
    code=a.evaluate("Object.keys(JSON.parse(localStorage.getItem('mochi_ob_local')))[0]")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(800);a.click(f'[data-play="{code}"]');a.wait_for_timeout(5000)
    st=a.evaluate(f"(()=>{{const s={S};return{{ice:s.ice,q:s.vil.q,pos:[{V}.PL.x|0,{V}.PL.z|0]}}}})()")
    chk('예전 마을 자리를 치우고 새 자리로',g(214,40,214)==0 and g(40,33,40)==6 and g(173,35,173)>0 and st['ice']==3,[g(214,40,214),g(40,33,40),st])
    chk('끝낸 퀘스트는 그대로 (q=4) · 처음 자리로',st['q']==4 and abs(st['pos'][0]-32)<2,st)
    a.wait_for_timeout(800)
    w=a.evaluate(f"(()=>{{const v={V},[x0,z0]=v.VPLOTS[0];return {O}.getB?0:0}})()") if False else None
    wh=a.evaluate(f"(()=>{{const s={S},v={V},W=s.worlds.o,[x0,z0]=v.VPLOTS[0];return W[((v.VT+1)*v.OWZ+z0+1)*v.OWX+x0+1]}})()".replace('{O}',OB))
    chk('끝낸 마을은 밭이 살아 있어요',wh==a.evaluate(f"{OB}.B.WHEAT3"),wh)
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
