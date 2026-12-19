import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(4000);a.evaluate("closePanel()")
    a.keyboard.press('e');a.wait_for_timeout(500)
    def craft(items):
        a.evaluate(f"(()=>{{const s={S};s.grid=new Array(9).fill(null);{json.dumps(items)}.forEach((k,i)=>s.grid[i]={{k,n:1}});s.invV++}})()");a.wait_for_timeout(400)
        a.keyboard.press('Escape');a.wait_for_timeout(100)
        return a.evaluate(f"(()=>{{const s={S};const i=new Image();return document.querySelector('[data-sl=\"r\"] img')?document.querySelector('[data-sl=\"r\"] img').src.length:0}})()")
    res={}
    for name,items,out in [('신속',['potion_water','sugar'],'potion_speed'),('치유',['potion_water','glistering_melon'],'potion_heal'),('신속 길게',['potion_speed','redstone'],'potion_speed_long'),('던지는 독',['potion_poison','gunpowder'],'splash_poison'),('물병',['glass_bottle','water_bucket'],'potion_water')]:
        a.evaluate("closePanel()");a.keyboard.press('e');a.wait_for_timeout(500)
        a.evaluate(f"(()=>{{const s={S};s.grid=new Array(9).fill(null);{json.dumps(items)}.forEach((k,i)=>s.grid[i]={{k,n:1}});s.invV++}})()");a.wait_for_timeout(500)
        has=a.evaluate("!!document.querySelector('[data-sl=\"r\"] img')")
        a.evaluate(f"(()=>{{const s={S};for(let i=9;i<s.slots.length;i++)s.slots[i]=null}})()")
        bx=a.locator('[data-sl="r"]').bounding_box();
        if bx:
            a.mouse.move(bx['x']+bx['width']/2,bx['y']+bx['height']/2);a.mouse.down();a.wait_for_timeout(60);a.mouse.up();a.wait_for_timeout(400)
        got=a.evaluate(f"(()=>{{const s={S};const h=s.hold;return h?h.k:null}})()")
        chk(f'제작대 물약: {name}',has and got==out,[has,got])
        a.evaluate(f"{S}.hold=null")
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
