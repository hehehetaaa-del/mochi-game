def start(p,vp={'width':1200,'height':760},touch=False):
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    c=b.new_context(viewport=vp,has_touch=touch);a=c.new_page();errs=[];a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1200);a.click('#tGuest');a.wait_for_timeout(800)
    a.evaluate("closePanel();try{MochiParty.Tut.end()}catch(e){};localStorage.setItem('mochi_gh_oneblock','1')")
    a.evaluate("MochiParty.OneBlock.openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(2500);a.evaluate("closePanel()")
    return b,a,errs
FLOOR="""(r)=>{const O=MochiParty.OneBlock,D=O.dbg,P=O.PL,S=O.state;const y=Math.floor(P.y)-1;S.base=[Math.floor(P.x),y,Math.floor(P.z)];
 for(let x=-r;x<=r;x++)for(let z=-r;z<=r;z++){D.edit(S.base[0]+x,y,S.base[2]+z,O.B.GRASS);for(let h=1;h<8;h++)D.edit(S.base[0]+x,y+h,S.base[2]+z,0)}
 P.x=S.base[0]+.5;P.z=S.base[2]+.5;P.y=y+1;P.vy=0}"""
# 시간: ph 0.0~1.0 (0.2=정오쯤)
SETT="(ph)=>{const S=MochiParty.OneBlock.state;S.t=ph*S.set.day}"
