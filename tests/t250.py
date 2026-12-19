import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:260])
OB="MochiParty.OneBlock";S=OB+".state"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    a=b.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,device_scale_factor=2);a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate(OB+".openLobby()");a.wait_for_timeout(600);a.click('#obNew');a.wait_for_timeout(300);a.click('#obsGo');a.wait_for_timeout(4000);a.evaluate("closePanel()")
    cnt=lambda k:a.evaluate(f"{S}.slots.filter(s=>s&&s.k==='{k}').map(s=>s.n)")
    a.evaluate(f"(()=>{{const s={S};s.slots=s.slots.map((q,i)=>i<3?q:null)}})()")
    # 럭키 블록에서 같은 도구 여러 번
    a.evaluate(f"(()=>{{const I={OB}.ice;let n=0;for(let i=0;i<400&&n<4;i++){{const t=I.luckyLoot();if(t.startsWith('철 곡괭이'))n++}}}})()")
    c=cnt('pick3');chk('럭키 블록에서 나온 철 곡괭이들이 한 칸에 쌓여요',len(c)==1 and c[0]>=2,c)
    for k in ['boots','wings','magnet_stone']:
        c=cnt(k);chk(f'{k}도 한 칸',len(c)<=1,c)
    # 부서지면 다음 것
    a.evaluate(f"(()=>{{const s={S};const i=s.slots.findIndex(q=>q&&q.k==='pick3');s.sel=i;s.slots[i].d=1;s.set.mode='survival'}})()")
    n0=cnt('pick3')[0]
    a.evaluate(f"(()=>{{for(let i=0;i<1;i++){{{OB}.ice.wearTool()}}}})()")
    # wearTool 직접 접근이 없으면 내구도 0 흉내
    has=True
    if has:
        c=cnt('pick3');chk('하나가 부서지면 개수만 줄고 새 곡괭이로',c and c[0]==n0-1,c)
    # 쓴 도구는 새 것과 안 섞여요
    a.evaluate(f"(()=>{{const s={S};const i=s.slots.findIndex(q=>q&&q.k==='pick3');s.slots[i].d=10;}})()")
    a.evaluate(f"{OB}.ice.luckyLoot&&(()=>{{const I={OB}.ice;for(let i=0;i<400;i++){{if(I.luckyLoot().startsWith('철 곡괭이'))break}}}})()")
    c=cnt('pick3');chk('쓰던 도구와 새 도구는 따로',len(c)==2,c)
    # 갑옷 칸에는 하나만
    a.evaluate(f"(()=>{{const s={S};s.slots[20]={{k:'cloud_boots',n:3,d:{OB}.ITEM.cloud_boots.dur}};if(s.slots[20].d==null)delete s.slots[20].d}})()")
    a.evaluate(f"{OB}.openInv('inv')");a.wait_for_timeout(400)
    a.evaluate(f"{OB}.moveTo('i20','a3')");ar=a.evaluate(f"[{S}.armor[3],{S}.slots[20]]")
    chk('신발 칸에는 1개만 들어가요',ar[0] and ar[0]['n']==1 and ar[1]['n']==2,ar)
    a.evaluate(f"{OB}.moveTo('a3','i20')");ar=a.evaluate(f"[{S}.armor[3],{S}.slots[20]]")
    chk('벗으면 다시 쌓여요',ar[0] is None and ar[1]['n']==3,ar)
    # 땅에 던지고 다시 줍기
    a.screenshot(path='/tmp/rt5/inv_stack.png')
    w=a.evaluate("(()=>{const c=document.querySelector('.mcR .mcinv .mcs').getBoundingClientRect();return Math.round(c.width)})()");chk('가방 칸이 커졌어요 (가로 화면 40 → 53px)',w>=50,w)
    a.evaluate("closePanel()");a.evaluate(f"{OB}.openInv('table')");a.wait_for_timeout(400);a.screenshot(path='/tmp/rt5/inv_table.png')
    chk('페이지 오류 없음',not errs,errs[:3]);b.close()
print('SUMMARY',sum(R),'/',len(R))
