import json
from playwright.sync_api import sync_playwright
R=[];errs=[]
def chk(n,ok,i=''):R.append(bool(ok));print('PASS' if ok else 'FAIL',n,json.dumps(i,ensure_ascii=False)[:300])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--autoplay-policy=no-user-gesture-required'])
    a=b.new_page(viewport={'width':900,'height':560});a.on('pageerror',lambda e:errs.append(str(e)))
    a.goto('http://localhost:10559/');a.wait_for_timeout(1500);a.click('#tGuest');a.wait_for_timeout(1200);a.evaluate("try{closePanel();MochiParty.Tut.end()}catch(e){}")
    a.evaluate("""(()=>{window.__ttsLog=[];window.__spoken=[];const T=window.speechSynthesis;if(T){const o=T.speak.bind(T);T.speak=u=>{window.__spoken.push([u.text,+u.rate.toFixed(2),+u.pitch.toFixed(2)]);try{o(u)}catch(e){}}}})()""")
    a.evaluate("(()=>{const R=MochiParty.Rhythm,s=R.SONGS.find(x=>x.id==='star');R.setFull(false);R.setRead(true);R.start(s)})()")
    a.wait_for_timeout(5000)
    chk('안 치면 아무 소리도 안 읽어요 (가만히 5초)',a.evaluate("window.__spoken.filter(x=>x[0].trim()).length")==0,a.evaluate("window.__spoken"))
    # 노트를 시간에 맞춰 직접 치기
    a.evaluate("MochiParty.Rhythm.stop()");a.wait_for_timeout(300)
    a.evaluate("window.__spoken=[];window.__ttsLog=[]")
    a.evaluate("(()=>{const R=MochiParty.Rhythm,s=R.SONGS.find(x=>x.id==='star');R.start(s);window.__auto=setInterval(()=>{const S=R.state;if(!S)return;const t=R.songT();for(const n of S.notes){if(n.j==null&&Math.abs(t-n.t)<.03){R.hit(n.l);break}}},10)})()")
    a.wait_for_timeout(9000)
    lg=a.evaluate("window.__ttsLog");sp=a.evaluate("window.__spoken")
    chk('내가 친 음표의 글자를 읽어요',len(lg)>=4 and all(len(x[0])==1 for x in lg),lg[:6])
    chk('치는 순간에 읽어요 (타이밍 오차 0.1초 안)',all(abs(x[1]-x[2])<.1 for x in lg),[[x[1],x[2]] for x in lg[:6]])
    pit=sorted(set(x[2] for x in sp if x[0].strip()))
    chk('음 높이에 따라 목소리 높낮이가 달라요',len(pit)>=2,pit)
    chk('읽은 글자가 가사 순서와 같아요','반짝반짝' in ''.join(x[0] for x in lg[:6]),''.join(x[0] for x in lg[:10]))
    a.evaluate("clearInterval(window.__auto);MochiParty.Rhythm.stop()")
    chk('페이지 오류 없음',not errs,errs[:2]);b.close()
print('SUMMARY',sum(R),'/',len(R))
