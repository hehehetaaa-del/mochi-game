import json
from playwright.sync_api import sync_playwright
OB="MochiParty.OneBlock";IC=OB+".ice";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':900,'height':450});errs=[];a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(4000);a.evaluate("closePanel()")
    a.evaluate(f"(()=>{{const P={OB}.PL;P.x=152.5;P.z=152.5;P.y=33.05;P.vy=0}})()");a.wait_for_timeout(2500);a.evaluate("closePanel()")
    print(a.evaluate(f"{S}.dim"))
    a.evaluate(f"(()=>{{const s={S},k=s.mobs.find(m=>m.t==='ice_king');k.hp=1;k.hurt=0;{IC}.hitMob(k,5,0,0,{OB}.MP.me)}})()");a.wait_for_timeout(800)
    a.evaluate(f"(()=>{{const P={OB}.PL;P.x=32.5;P.z=32.5;P.y=21.05;P.vy=0}})()");a.wait_for_timeout(2500)
    print(a.evaluate(f"[{S}.dim,{OB}.PL.x,{OB}.PL.y,{OB}.PL.z,{OB}.getB(152,32,152),{OB}.getB(Math.floor({OB}.PL.x),31,Math.floor({OB}.PL.z))]"))
    a.wait_for_timeout(1500);a.screenshot(path='/tmp/rt5/exit_void.png');print(errs[:3])
    b.close()
