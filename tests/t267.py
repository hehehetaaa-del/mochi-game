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
    walk=lambda sx:a.evaluate(f"(()=>{{const s={S},v={V},W=s.worlds.o;for(let d=3;d<260;d+=.5){{const x=Math.round(200+{sx}*d/Math.SQRT2),z=Math.round(200+{sx}*d/Math.SQRT2);for(let y=0;y<64;y++)if(W[(y*v.OWZ+z)*v.OWX+x])return d}}return -1}})()")
    chk('원블록 → 마을 섬 끝 약 50칸 (한쪽)',45<=walk(1)<=55,walk(1))
    chk('원블록 → 아이스 섬 끝 약 100칸 (정반대쪽)',95<=walk(-1)<=105,walk(-1))
    chk('원블록 자리 (200,32,200)',g(200,32,200)>0,g(200,32,200))
    a.evaluate(f"(()=>{{const P={V}.PL;P.x=200.5;P.y=33;P.z=200.5;P.yaw=Math.PI/4+Math.PI;P.pitch=-.1}})()");a.wait_for_timeout(1500);a.evaluate("document.getElementById('ghOk')?.click();closePanel()");a.wait_for_timeout(800)
    a.screenshot(path='/tmp/rt5/ice_view.png')
    a.evaluate(f"(()=>{{const P={V}.PL;P.yaw=Math.PI/4}})()");a.wait_for_timeout(1000);a.screenshot(path='/tmp/rt5/vil_view.png')
    a.evaluate(OB+".stop()");a.wait_for_timeout(1500)
    # 예전 형식 월드(원블록 32,32 · 560×384 · 마을 173) 만들기
    code=a.evaluate(f"""(()=>{{const L=JSON.parse(localStorage.getItem('mochi_ob_local'));const code=Object.keys(L)[0],d=L[code];const X=560,Z=384,w=new Uint16Array(X*64*Z),I=(x,y,z)=>(y*Z+z)*X+x,B={OB}.B;
      w[I(32,32,32)]=B.GRASS;w[I(40,33,40)]=B.STORE;w[I(173,35,173)]=B.PLAGUE_PORTAL_OFF;w[I(480,32,100)]=B.STONE;
      d.w={V}.packWorld(w);d.sz=[X,64,Z];delete d.org;d.ice=3;d.vil={{q:4}};d.pos=[40.5,34,40.5];d.dim='o';d.spawn=[35,33,35];d.chests={{'40,33,40':[{{k:'crystal',n:7}}]}};L[code]=d;localStorage.setItem('mochi_ob_local',JSON.stringify(L));return code}})()""")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(800);a.click(f'[data-play="{code}"]');a.wait_for_timeout(5000)
    st=a.evaluate(f"(()=>{{const s={S};return{{ice:s.ice,q:s.vil.q,pos:[{V}.PL.x,{V}.PL.z],spawn:s.spawn,ck:Object.keys(s.chests).filter(k=>k.startsWith('208,')),org:{OB}.vil?1:0}}}})()")
    chk('예전 월드: 블록이 새 자리로 옮겨짐 (32→200)',g(200,32,200)>0 and g(208,33,208)==a.evaluate(f"{OB}.B.STORE"),[g(200,32,200),g(208,33,208)])
    chk('상자 속 물건도 같이 옮겨짐',st['ck']==['208,33,208'],st['ck'])
    chk('내 위치 · 침대 자리도 옮겨짐',abs(st['pos'][0]-208.5)<1 and st['spawn']==[203,33,203],st)
    chk('예전 마을은 그대로 (끝낸 퀘스트 q=4)',g(341,35,341)>0 and st['q']==4,[g(341,35,341),st['q']])
    chk('아이스 섬이 반대쪽에 새로 생김 (ice=4)',st['ice']==4 and a.evaluate(f"(()=>{{for(let y=0;y<64;y++)if({S}.worlds.o[(y*{V}.OWZ+80)*{V}.OWX+80])return 1;return 0}})()")==1,st['ice'])
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
