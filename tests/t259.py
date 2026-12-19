import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
OB="MochiParty.OneBlock";S=OB+".state";V=OB+".vil"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(4500)
    a.evaluate(OB+".stop()");a.wait_for_timeout(1500)
    # 예전 형식(224×224, 아이스 섬 152,152)으로 바꿔 넣기
    r=a.evaluate(f"""(()=>{{const L=JSON.parse(localStorage.getItem('mochi_ob_local'));const code=Object.keys(L)[0],d=L[code];const W=224,w=new Uint16Array(W*64*W),I=(x,y,z)=>(y*W+z)*W+x;
      w[I(32,32,32)]=1;w[I(40,33,40)]=6;for(let x=140;x<165;x++)for(let z=140;z<165;z++)w[I(x,32,z)]=3;w[I(150,33,150)]=30;
      d.w={V}.packWorld(w);d.sz=[224,64,224];d.ice=1;d.vil=undefined;d.pos=[152.5,33,152.5];d.chests={{'150,33,150':[]}};L[code]=d;localStorage.setItem('mochi_ob_local',JSON.stringify(L));return code}})()""")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(800);print('DBG',r,a.evaluate("[...document.querySelectorAll('[data-open]')].map(b=>b.dataset.open)"),a.evaluate("localStorage.getItem('mochi_ob_local').length"),errs[:3]);a.click(f'[data-play="{r}"]');a.wait_for_timeout(5000)
    st=a.evaluate(f"""(()=>{{const s={S},g=(x,y,z)=>s.worlds.o[(y*{V}.OWZ+z)*{V}.OWX+x];return{{ice:s.ice,q:s.vil&&s.vil.q,mark:g(40,33,40),one:g(32,32,32),oldIce:g(152,32,152)===3,oldChest:!!s.chests['150,33,150'],pos:[+{V}.PL.x.toFixed(1),+{V}.PL.z.toFixed(1)],dead:s.dead,len:s.worlds.o.length,portal:g(173,35,173)}}}})()""")
    chk('예전 월드: 내가 지은 블록은 그대로',st['mark']==6,st)
    chk('예전 아이스 섬 자리는 치우고 마을이 생겨요',st['ice']==2 and not st['oldChest'] and st['portal']>0,st)
    chk('예전 아이스 섬에 서 있었으면 처음 자리로',abs(st['pos'][0]-32.5)<2 and abs(st['pos'][1]-32.5)<2 and not st['dead'],st['pos'])
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
