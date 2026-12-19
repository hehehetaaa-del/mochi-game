import re
base=open('base.css').read()
EXTRA=r'''<style>
/* 모찌 광장: 배경 그림 + 픽셀 캐릭터 */
#title .logo{font-size:40px}
.mcs{position:relative;aspect-ratio:1;min-width:0;background:#8b8b9c;box-shadow:inset 2px 2px 0 #5a5a6c,inset -2px -2px 0 #c6c6d4;display:flex;align-items:center;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
.mcs img{width:68%;height:68%;image-rendering:pixelated;pointer-events:none}.mcs b{position:absolute;right:3px;bottom:1px;font-size:11px;color:#fff;text-shadow:1px 1px 0 #2a2838,-1px 0 0 #2a2838;pointer-events:none}
.mcs.pk{box-shadow:0 0 0 3px #ffe08a,inset 2px 2px 0 #5a5a6c}.mcs.sel{background:#a8a8ba}.mcs.big{width:56px;height:56px;flex:0 0 56px}
.mcinv{display:grid;grid-template-columns:repeat(9,1fr);gap:3px;margin-top:8px}
#panel[data-k=obinv]{width:min(860px,98%);max-height:96%;padding:10px 12px 12px!important}#panel[data-k=obinv] .ph{margin-bottom:6px;padding-bottom:6px}
#panel[data-k=obinv] .mcs img{width:72%;height:72%}#panel[data-k=obinv] .mcs b{font-size:13px}
#app:not(.port) #panel[data-k=obinv] .mcwrap{display:flex;gap:12px;align-items:flex-start}#app:not(.port) #panel[data-k=obinv] .mcL{flex:0 0 auto;max-width:44%;min-width:0;zoom:.8}#app:not(.port) #panel[data-k=obinv] .mcR{flex:1 1 0;min-width:0}
#app:not(.port) #panel[data-k=obinv] .mcR>.mcinv:first-child{margin-top:0}#app.port #panel[data-k=obinv]{width:99%;padding:8px 6px 10px!important}#app.port #panel[data-k=obinv] .mcinv{gap:2px}.mcinv.hot{margin-top:6px;padding-top:6px;border-top:2px dashed #4a5078}
.mccraft,.mcfur{display:flex;align-items:center;justify-content:center;gap:14px;padding:8px;background:#c6c6d4;box-shadow:inset 2px 2px 0 #fff,inset -2px -2px 0 #77778a}
.mcgrid{display:grid;gap:3px}.mcgrid.g2{grid-template-columns:repeat(2,46px)}.mcgrid.g3{grid-template-columns:repeat(3,42px)}
.mcarrow{position:relative;width:38px;height:12px;background:#77778a}.mcarrow::after{content:'';position:absolute;right:-10px;top:-6px;border:12px solid transparent;border-left:12px solid #77778a;border-right:0}.mcarrow i{position:absolute;left:0;top:0;bottom:0;background:#fff}
.mccol{display:flex;flex-direction:column;align-items:center;gap:4px}.mccol .mcs{width:46px}.mcfire{position:relative;width:16px;height:18px;background:#5a5a6c}.mcfire i{position:absolute;left:0;right:0;bottom:0;background:#ff9a2e}
.mchelp{font-size:11.5px;opacity:.8;margin:5px 0 0;line-height:1.45}.mcbar{display:flex;gap:6px;margin-top:6px;align-items:stretch;flex-wrap:wrap}.mcbar .pb{min-height:36px;padding:4px 10px;font-size:12px}
.mctrash{flex:1;min-width:110px;display:flex;align-items:center;justify-content:center;font-size:12px;border:2px dashed #ff8a8a;color:#ffb0b0;padding:4px}
.mcbook{display:grid;grid-template-columns:1fr 1fr;gap:5px}.mcr{display:flex;align-items:center;gap:6px;padding:5px 6px;background:rgba(255,255,255,.05);border:2px solid #2e3350;color:#cfd6e6;text-align:left;font:inherit;font-size:12px;cursor:pointer}
.mcr.ok{border-color:#5fd36a;color:#fff}.mcr img{width:24px;height:24px;image-rendering:pixelated}.mcr span{flex:1;min-width:0}.mcr small{display:block;font-size:10px;opacity:.75}
.mcpat{display:flex;flex-direction:column;gap:1px;font-style:normal}.mcpat u{display:flex;gap:1px;text-decoration:none}.mcpat s{width:6px;height:6px;outline:1px solid rgba(255,255,255,.15)}
#mcGhost{display:flex;align-items:center;justify-content:center;position:fixed;width:40px;height:40px;image-rendering:pixelated;pointer-events:none;z-index:999;filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))}#mcGhost img{width:40px;height:40px;image-rendering:pixelated}#mcGhost b{position:absolute;right:-2px;bottom:-4px;font-size:13px;color:#fff;text-shadow:1px 1px 0 #2a2838,-1px 0 0 #2a2838}
#mcGauge{position:fixed;z-index:1000;transform:translate(-50%,-150%);width:136px;padding:5px 7px 6px;background:rgba(16,14,34,.92);border:2px solid #ffe08a;color:#fff;pointer-events:none;font-size:12px;text-align:center;display:none}#mcGauge i{display:block;height:8px;background:linear-gradient(90deg,#5fd36a,#ffe08a);margin-bottom:4px;box-shadow:0 0 0 1px #0d0b18;max-width:100%}#mcGauge b{font-weight:700}
.mcs.dist{box-shadow:0 0 0 3px #5fd36a,inset 2px 2px 0 #5a5a6c}.mcs.ghc{background:#a85a5a}.mcs img.gh{opacity:.5;filter:grayscale(.3)}
.mchold{flex:2;min-width:180px;display:flex;align-items:center;gap:8px;padding:4px 8px;background:#2a2848;border:2px solid #ffe08a;cursor:pointer}.mchold img{width:30px;height:30px;image-rendering:pixelated}.mchold span{display:flex;flex-direction:column;font-size:12px;line-height:1.25}.mchold small{font-size:10px;opacity:.75}
.mcbkb{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 5px;background:#7a8a6a;border:0;box-shadow:inset 2px 2px 0 #a8c090,inset -2px -2px 0 #4a5a3a;color:#fff;font:inherit;font-size:10px;cursor:pointer}.mcbkb i{display:block;width:22px;height:18px;background:linear-gradient(90deg,#2e7d2a 0 20%,#4aa845 20% 85%,#e8e0c8 85%);box-shadow:0 0 0 2px #1f4a1c}.mcbkb.on{background:#4aa845;box-shadow:inset 2px 2px 0 #7dd36a,inset -2px -2px 0 #2e6a24}
.mcbk{margin-top:6px;padding:6px;background:#c6c6d4;box-shadow:inset 2px 2px 0 #fff,inset -2px -2px 0 #77778a;color:#2a2838}.mcbk .mchelp{color:#2a2838}.mcbkh{display:flex;gap:5px}.mcbkh .tin{flex:1;min-width:0}.mcbkh .pb{min-height:32px;padding:3px 8px;font-size:12px}
.mcbkl{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:3px;max-height:168px;overflow:auto;padding:2px}.mcrb{position:relative;aspect-ratio:1;border:0;padding:0;background:#8b8b9c;box-shadow:inset 2px 2px 0 #5a5a6c,inset -2px -2px 0 #c6c6d4;cursor:pointer;display:flex;align-items:center;justify-content:center}.mcrb img{width:70%;height:70%;image-rendering:pixelated;pointer-events:none}.mcrb b{position:absolute;right:2px;bottom:0;font-size:10px;color:#fff;text-shadow:1px 1px 0 #2a2838;pointer-events:none}
.mcrb.ok{background:#6fae5a;box-shadow:inset 2px 2px 0 #4a7a3a,inset -2px -2px 0 #a8e090}.mcrb.no{background:#b07070;box-shadow:inset 2px 2px 0 #7a4a4a,inset -2px -2px 0 #d8a0a0}.mcrb.no img{opacity:.6}.mcrb.big{opacity:.55}.mcrb.on{outline:3px solid #ffe08a;outline-offset:-1px}.mcsel{font-size:12px;margin:5px 0 0}
.mctip{position:sticky;top:0;z-index:3;text-align:center;font-size:12px;color:#ffe08a;opacity:0;transition:opacity .3s;height:0;overflow:visible}
.obslots{display:grid;grid-template-columns:repeat(9,1fr);gap:3px}.obslots.hot{padding-top:4px;border-top:2px dashed #4a5078}
.obs{position:relative;aspect-ratio:1;min-width:0;padding:0;border:0;background:#8b8b9c;box-shadow:inset 2px 2px 0 #5a5a6c,inset -2px -2px 0 #b9b9c8;display:flex;align-items:center;justify-content:center;cursor:pointer}
.obs img{width:66%;height:66%;image-rendering:pixelated;pointer-events:none}.obs b{position:absolute;right:2px;bottom:0;font-size:11px;color:#fff;text-shadow:1px 1px 0 #2a2838,-1px 0 0 #2a2838;pointer-events:none}
.obs.sel{background:#a3a3b4}.obs.pk{box-shadow:0 0 0 3px #ffe08a,inset 2px 2px 0 #5a5a6c;z-index:1}
.dur{position:absolute;left:10%;bottom:3px;height:3px;pointer-events:none}#obInv .hs .dur{bottom:4px}
.obpick{display:flex;align-items:center;gap:6px;margin-top:6px;min-height:36px;flex-wrap:wrap}.obpick b{flex:1;font-size:12.5px;color:#ffe08a}.obpick .pb{min-height:32px;padding:3px 9px;font-size:12px}.obpick small{opacity:.75;font-size:12px}
.snr{padding:7px 8px;margin:5px 0;background:rgba(255,255,255,.04);border:2px solid #2e3350}.snr.on{border-color:#4a5078}.snh{display:flex;align-items:center;gap:8px}.snh b{flex:1;font-size:13px}.snh .pb{min-height:30px;padding:3px 9px;font-size:11.5px}
.sns{display:flex;align-items:center;gap:8px;margin-top:5px}.sns input{flex:1;accent-color:#f3c969}.sns input:disabled{opacity:.35}.sns span{width:44px;text-align:right;color:#ffe08a;font-weight:700;font-size:13px}
#obInv{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(8px + var(--sb));display:flex;gap:0;padding:3px;background:#1c1a2e;box-shadow:0 0 0 2px #0d0b18,inset 0 0 0 2px #4a4766;z-index:2}
#obInv .hs{position:relative;width:46px;height:46px;padding:0;border:0;margin:0;background:#8b8b9c;box-shadow:inset 2px 2px 0 #5a5a6c,inset -2px -2px 0 #b9b9c8;display:flex;align-items:center;justify-content:center;cursor:pointer;touch-action:none}
#obInv .hs+.hs{margin-left:2px}
#obInv .hs img{width:30px;height:30px;image-rendering:pixelated;pointer-events:none}
#obInv .hs b{position:absolute;right:3px;bottom:1px;font-size:12px;color:#fff;text-shadow:1px 1px 0 #2a2838,-1px 0 0 #2a2838,0 -1px 0 #2a2838;pointer-events:none}
#obInv .hs.on{box-shadow:0 0 0 3px #fff,0 0 0 5px #2a2838,inset 2px 2px 0 #5a5a6c;z-index:1;background:#a3a3b4}
#obInv .hn{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);margin-bottom:8px;font-size:12.5px;color:#fff;white-space:nowrap;text-shadow:1px 1px 0 #2a2838,-1px 0 0 #2a2838,0 -1px 0 #2a2838,1px 0 0 #2a2838;pointer-events:none}
.port #obInv{bottom:calc(192px + var(--sb))}
.port #obInv .hs{width:38px;height:38px}.port #obInv .hs img{width:26px;height:26px}

/* 모찌 서바이벌 */
#bgz{position:absolute;inset:0;z-index:15;display:none;background:#a9bfd4;touch-action:none;overflow:hidden}
#bgGl,#bgOv{position:absolute;left:0;top:0}#bgGl{touch-action:none}#bgOv{pointer-events:none}
.inbg #hud,.inbg #topb,.inbg #netBar,.inbg #chatLog,.inbg #acts,.inbg #hint,.inbg #menuDrop,.inbg #bg,.inbg #c,.inbg #ov,.inbg #chatForm,.inbg #miniWrap,.inbg #bTalk{display:none!important}
.inbg #joy{z-index:18}
#bgz .bgtr{position:absolute;left:calc(10px + var(--sl));top:calc(10px + var(--st));display:flex;gap:6px;z-index:3}
#bgBtns{position:absolute;right:calc(12px + var(--sr));bottom:calc(14px + var(--sb));width:250px;height:230px;z-index:3;pointer-events:none}
#bgBtns button{position:absolute;pointer-events:auto;border:2px solid rgba(255,255,255,.55);background:rgba(20,24,30,.45);color:#fff;border-radius:50%;font:700 12px Galmuri11,system-ui,sans-serif;touch-action:none;-webkit-tap-highlight-color:transparent;backdrop-filter:blur(2px)}
#bgBtns button.on{background:rgba(255,210,63,.55);border-color:#ffd23f}
#bgFire{right:0;bottom:30px;width:92px;height:92px;font-size:15px!important;background:rgba(200,40,30,.45)!important}
#bgAds{right:104px;bottom:96px;width:58px;height:58px}#bgRel{right:96px;bottom:22px;width:52px;height:52px}#bgJump{right:6px;bottom:136px;width:54px;height:54px}
#bgCrouch{right:68px;bottom:166px;width:52px;height:52px}#bgHeal{right:170px;bottom:30px;width:52px;height:52px}#bgNade{right:168px;bottom:96px;width:50px;height:50px}
#bgDrop{position:absolute;right:calc(30px + var(--sr));bottom:calc(60px + var(--sb));padding:18px 26px;border-radius:16px;border:2px solid #ffd23f;background:rgba(255,190,40,.85);color:#2a1a00;font:800 17px Galmuri11,system-ui;z-index:4;display:none}
#bgz[data-st="plane"] #bgDrop,#bgz[data-st="fall"] #bgDrop{display:block}
#bgz[data-st="plane"] #bgBtns,#bgz[data-st="fall"] #bgBtns,#bgz[data-st="chute"] #bgBtns,#bgz[data-st="dead"] #bgBtns,#bgz[data-st="plane"] #bgSlots,#bgz[data-st="dead"] #bgSlots{display:none}
#bgPr{position:absolute;left:50%;transform:translateX(-50%);top:calc(40px + var(--st));display:none;gap:4px;z-index:3;flex-wrap:wrap;justify-content:center;max-width:min(560px,64vw)}#bgz.prac #bgPr{display:flex}#bgPr .nb{font-size:11px;padding:5px 8px}#bgz.short #bgPr{top:calc(34px + var(--st));transform:translateX(-50%) scale(.85);transform-origin:top center}
#bgSlots{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(48px + var(--sb));display:flex;gap:4px;z-index:3}
#bgSlots button{min-width:62px;padding:4px 6px;border-radius:8px;border:1.5px solid rgba(255,255,255,.35);background:rgba(15,18,24,.55);color:#fff;font:700 11px Galmuri11,system-ui;display:flex;flex-direction:column;align-items:center;gap:1px}
#bgSlots button small{font:600 10px system-ui;opacity:.85}#bgSlots button.on{border-color:#ffd23f;background:rgba(80,64,10,.7)}#bgSlots button.off{opacity:.45}
#bgPick{position:absolute;right:calc(270px + var(--sr));bottom:calc(110px + var(--sb));display:flex;flex-direction:column;gap:5px;z-index:3}
#bgPick button{padding:8px 12px;border-radius:9px;border:1.5px solid rgba(255,230,140,.7);background:rgba(30,26,10,.7);color:#ffe9a8;font:700 12px Galmuri11,system-ui;text-align:left}
#bgHealC{position:absolute;right:calc(240px + var(--sr));bottom:calc(30px + var(--sb));display:none;flex-direction:column;gap:5px;z-index:4}
#bgHealC button{padding:7px 12px;border-radius:9px;border:1.5px solid rgba(140,255,160,.6);background:rgba(10,30,14,.78);color:#c9ffd2;font:700 12px Galmuri11,system-ui;display:flex;flex-direction:column;align-items:flex-start}#bgHealC button.off{opacity:.4}#bgHealC small{font:600 10px system-ui;opacity:.8}
.port #bgBtns{transform:scale(.86);transform-origin:right bottom}#bgz.short #bgBtns{transform:scale(.74);transform-origin:right bottom}#bgz.short #bgPick{bottom:calc(150px + var(--sb));right:calc(200px + var(--sr))}#bgz.short #bgSlots{bottom:calc(40px + var(--sb))}#bgz.short #bgSlots button{min-width:54px;padding:3px 4px}.port #bgPick{right:calc(12px + var(--sr));bottom:calc(270px + var(--sb))}.port #bgSlots{bottom:calc(250px + var(--sb))}
#ob{position:absolute;inset:0;z-index:15;display:none;background:#8fcdf5;touch-action:none}
#obGl,#obOv{position:absolute;left:0;top:0}#obGl{image-rendering:pixelated;touch-action:none}#obOv{pointer-events:none}
.inob #hud,.inob #topb,.inob #netBar,.inob #chatLog,.inob #acts,.inob #hint,.inob #menuDrop,.inob #bg,.inob #c,.inob #ov,.inob #chatForm,.inob #miniWrap,.inob #bTalk{display:none!important}
.inob #joy{z-index:18}.port.inob #gTools{top:calc(204px + var(--st))}
#obCard{position:absolute;left:calc(10px + var(--sl));top:calc(10px + var(--st));padding:8px 11px;z-index:2;display:flex;flex-direction:column;gap:2px;max-width:220px}
#obCard b{color:#ffe08a;font-size:16px}#obCard span{font-size:11.5px;color:#cfe3ff}#obCard small{font-size:10.5px;color:#fff;opacity:.85}
#obJump{right:0;bottom:0;width:88px;height:88px;--fill:linear-gradient(#5fd16a 0 50%,#3a9a44 50%)}
#obRun{right:12px;bottom:100px;width:64px;height:64px;--fill:linear-gradient(#ffb03a 0 50%,#d9822b 50%)}#obRun.on,#obSneak.on{box-shadow:0 0 0 3px #fff,0 0 0 5px #2a2838}
#obEB{right:100px;bottom:100px;width:64px;height:64px;--fill:linear-gradient(#b48aff 0 50%,#8a5ad8 50%)}#obEB.on{--fill:linear-gradient(#ffe08a 0 50%,#ffb03a 50%)}#obEB.arm{--fill:linear-gradient(#ff9ab0 0 50%,#ff5d7a 50%)}#obEB b{font-size:10.5px;color:#fff;text-shadow:1px 1px 0 #000;line-height:1}
#obDash{display:none;right:12px;bottom:176px;width:72px;height:72px;--fill:linear-gradient(#8fe4ff 0 50%,#3fa8e8 50%)}#ob.boss #obDash{display:block}#obTalk{display:none;position:absolute;left:50%;bottom:112px;transform:translateX(-50%);z-index:6;font-size:15px;padding:10px 18px;border:2px solid #ffe08a;color:#fff6d8;animation:obTalkB 1s ease-in-out infinite alternate}@keyframes obTalkB{to{transform:translateX(-50%) translateY(-4px)}}#obBowC{position:absolute;left:50%;top:calc(50% + 26px);transform:translateX(-50%);width:120px;height:10px;background:rgba(0,0,0,.55);border:2px solid #fff;z-index:6;pointer-events:none;display:none}#obBowC i{display:block;height:100%;width:0;background:#9fe7ff}#obBowC.full i{background:#ffe14a}#obBowC b{position:absolute;left:50%;top:13px;transform:translateX(-50%);white-space:nowrap;font-size:11px;color:#fff;text-shadow:1px 1px 0 #000}#obDash.cd{filter:grayscale(.7) brightness(.8)}#obDash span{font-size:14px}
#obSneak{right:100px;bottom:12px;width:64px;height:64px;--fill:linear-gradient(#8a8ab8 0 50%,#5a5a88 50%)}#obSneak span{font-size:12px}
#obStat{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(66px + var(--sb));width:440px;max-width:96vw;z-index:2;pointer-events:none;display:flex;flex-direction:column;gap:2px}
.port #obStat{bottom:calc(240px + var(--sb));width:362px}
#obStat .strow{display:flex;justify-content:space-between}#obStat .strow span{display:flex;gap:1px}#obStat .rev{flex-direction:row-reverse}
#obStat img{width:16px;height:16px;image-rendering:pixelated}.port #obStat img{width:14px;height:14px}#obStat img.jit{transform:translateY(-2px)}
#obStat .xpb{position:relative;height:6px;background:#1c1a2e;box-shadow:0 0 0 2px #0d0b18;margin-top:2px}#obStat .xpb i{position:absolute;left:0;top:0;bottom:0;background:#7dff3a}
#obStat .xpb b{position:absolute;left:50%;top:-15px;transform:translateX(-50%);font-size:13px;color:#7dff3a;text-shadow:1px 1px 0 #0d0b18,-1px 0 0 #0d0b18,0 -1px 0 #0d0b18,1px 0 0 #0d0b18}
#obDead{position:absolute;inset:0;z-index:20;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(140,10,20,.55);text-align:center;padding:20px}
#obDead h2{margin:0;font-size:30px;color:#fff;text-shadow:3px 3px 0 #3a0a10}#obDead p{margin:0;color:#fff;font-size:15px}#obDead small{color:#ffd6dc;font-size:12px;max-width:320px}#obDead .pb{min-width:200px}
.mcarm{display:flex;flex-direction:column;gap:2px;margin-right:14px;align-items:center}.mcarm small{font-size:10.5px;color:#cfe3ff;margin-top:2px}
.mcs em{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:10px;color:rgba(255,255,255,.45);pointer-events:none}
.mcinv.chest{margin-bottom:4px}#obInv .hn{margin-bottom:56px}
.mcs.ench::before,#obInv .hs.ench::before{content:'';position:absolute;inset:3px;background:linear-gradient(115deg,transparent 30%,rgba(199,125,255,.55) 45%,rgba(111,243,255,.4) 55%,transparent 70%);background-size:300% 100%;animation:ensh 2.2s linear infinite;pointer-events:none;z-index:1}
@keyframes ensh{from{background-position:100% 0}to{background-position:-200% 0}}
.mcench{display:flex;gap:12px;align-items:flex-start}.mcench .mccol small{font-size:11px;color:#6ff3ff}.mcops{flex:1;display:flex;flex-direction:column;gap:5px;min-width:0}
.mcop{display:flex;align-items:center;gap:8px;padding:6px 8px;background:#3a2f4a;border:2px solid #1a1626;color:#9a8fb0;text-align:left;font:inherit;cursor:pointer}.mcop.ok{background:#5a3f7a;color:#fff}
.mcop b{min-width:24px;font-size:15px;color:#7dff3a;text-align:center}.mcop span{display:flex;flex-direction:column;font-size:13px}.mcop small{font-size:10.5px;opacity:.8}
.mccats{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}.mccats .pb{min-height:30px;padding:3px 8px;font-size:12px}#gChat{display:none;position:absolute;left:calc(8px + var(--sl));top:44%;width:40px;height:40px;z-index:61;align-items:center;justify-content:center;background:rgba(16,14,34,.72);color:#fff;border:0;box-shadow:0 0 0 2px #0d0b18;cursor:pointer;padding:0}
#gChat svg{width:22px;height:22px}#app.ingame #gChat{display:flex!important}#app.ingame.pnl #gChat,#app.ingame.pnl #chatLog{display:none!important}
#app.ingame #chatLog{display:flex!important;left:calc(56px + var(--sl))!important;top:calc(44% - 4px);bottom:auto!important;width:min(300px,52%);z-index:60}
#app.ingame #chatForm{z-index:80;top:calc(8px + var(--st,0px));bottom:auto}#app.ingame #chatForm.on{display:flex!important}
.mcall{display:grid;grid-template-columns:repeat(auto-fill,minmax(36px,1fr));gap:2px;max-height:240px;overflow:auto;margin:4px 0}.mcall .mcs{padding:0;border:0;cursor:pointer}.mcall img{width:24px;height:24px;image-rendering:pixelated}
.mcbrew{display:flex;gap:16px;justify-content:center;align-items:flex-start}.mcrow{display:flex;gap:4px}.mcrow .mcs,.mcbrew .mccol>.mcs{width:44px}.mcarrow.down{width:12px;height:30px;position:relative;background:#5a5a6c;margin:4px auto}.mcarrow.down i{position:absolute;left:0;right:0;top:0;background:#fff}.mcbrew small{font-size:11px;color:#ffd23f}
.mcplus{font-size:22px;color:#fff;margin:0 4px}.mccraft>.mcs{width:46px}.mccraft>.mcs.big{width:58px}.mcench .mccol small{display:block}.mcarm .mcs{width:40px}
.obgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px}.obit{display:flex;align-items:center;gap:5px;background:rgba(255,255,255,.05);padding:4px 6px;font-size:12px}
.obit img,.obrec img{width:22px;height:22px;image-rendering:pixelated}.obit b{margin-left:auto;color:#ffe08a}
.obrec{display:grid;grid-template-columns:1fr 1fr;gap:6px}.obrec .pb{justify-content:flex-start;gap:6px;min-height:44px;padding:4px 8px;text-align:left}.obrec small{display:block;font-size:10.5px;opacity:.8}
.obw{display:flex;align-items:center;gap:8px;padding:7px;margin:5px 0;background:rgba(255,255,255,.05);border:2px solid #2e3350}.obw>div:first-child{flex:1;min-width:0;display:flex;flex-direction:column}.obw small{font-size:11px;opacity:.8}
.obwb{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}.obw .pb{min-height:34px;padding:4px 9px;font-size:12px}
.obopt{display:flex;gap:6px;flex-wrap:wrap}.obopt .pb{flex:1;flex-direction:column;min-height:44px}.obopt small{font-size:10.5px;opacity:.85}

.hcoin{font-size:11px;color:#ffe08a;margin-top:3px;font-weight:700}
#kart{position:absolute;inset:0;z-index:15;display:none;background:#4f9a3a;touch-action:none;user-select:none;-webkit-user-select:none}
#ktGl{position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges;touch-action:none}
#ktCv{position:absolute;left:0;top:0;touch-action:none}
#ktL,#ktR{display:none!important}.inkart #joy{z-index:18}
.inkart #hud,.inkart #topb,.inkart #netBar,.inkart #chatLog,.inkart #acts,.inkart #hint,.inkart #menuDrop,.inkart #bg,.inkart #c,.inkart #ov,.inkart #chatForm,.inkart #miniWrap,.inkart #bTalk{display:none!important}
#ktExit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
#ktSel{position:absolute;right:calc(82px + var(--sr));top:calc(10px + var(--st));z-index:2}
.kb{position:absolute;z-index:3;border:3px solid #14162c;background:linear-gradient(#4a5078 0 50%,#363b5c 50%);color:#fff;font:700 15px Galmuri11,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 4px 0 #14162c;touch-action:none;-webkit-tap-highlight-color:transparent;padding:0}
.kb:active,.kb.on{transform:translateY(3px);box-shadow:0 1px 0 #14162c;filter:brightness(1.25)}
.kb span{pointer-events:none}.kb b{pointer-events:none;font-size:12px;color:#ffe08a}
#ktL{left:calc(12px + var(--sl));bottom:calc(18px + var(--sb));width:82px;height:82px;font-size:28px}
#ktR{left:calc(104px + var(--sl));bottom:calc(18px + var(--sb));width:82px;height:82px;font-size:28px}
#ktBoost{right:calc(12px + var(--sr));bottom:calc(18px + var(--sb));width:86px;height:86px;background:linear-gradient(#ff9a3c 0 50%,#e0701a 50%)}
#ktBoost.cool{opacity:.5}
#ktDrift{right:calc(108px + var(--sr));bottom:calc(18px + var(--sb));width:92px;height:82px;background:linear-gradient(#5ad1ff 0 50%,#2a9ad0 50%)}
#ktBrake{right:calc(12px + var(--sr));bottom:calc(116px + var(--sb));width:86px;height:44px;font-size:12px;background:linear-gradient(#7a7f99 0 50%,#5c6079 50%)}
.kttracks{display:grid;grid-template-columns:1fr 1fr;gap:6px}.kttracks .pb{flex-direction:column;align-items:flex-start;min-height:52px;padding:6px 10px}.kttracks small{font-size:11px;opacity:.85}
.shlist{display:flex;flex-direction:column;gap:6px;margin:6px 0}.shit{display:flex;align-items:center;gap:8px;padding:6px;background:rgba(255,255,255,.05);border:2px solid #2e3350}
.shit.eq{border-color:#f3c969;background:rgba(243,201,105,.1)}.shit img{width:64px;height:44px;image-rendering:pixelated;background:#2a2f4a;flex:0 0 64px}
.shtx{flex:1;min-width:0;display:flex;flex-direction:column}.shtx small{font-size:11px;opacity:.8}.shit .pb{flex:0 0 auto;min-height:34px;padding:4px 10px;font-size:12px}.sheq{font-size:12px;color:#ffe08a;padding:0 8px}
#gTools{position:absolute;display:none;right:calc(10px + var(--sr));top:calc(58px + var(--st));z-index:26}
.port.in3d #gTools{top:calc(156px + var(--st))}
.rktabs{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 6px;align-items:center}.rktabs .pb{flex:0 0 auto;min-height:30px;padding:4px 8px;font-size:11px}
.rkrow .rkn{width:34px;flex:0 0 34px;color:#ffe08a}.rkrow span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rkrow span small{color:#a7b0ca}.rkrow .rkv{color:#ffe08a!important;font-weight:700}.rkrow.me{background:rgba(243,201,105,.14)}
#bg{position:absolute;left:0;top:0;image-rendering:pixelated;image-rendering:crisp-edges}
#c{background:transparent}
#hud{width:auto!important;min-width:150px;max-width:220px;padding:9px 12px!important;display:block}
#hud .nm{gap:12px}#hud .gold{font-size:11px;color:#a7d8ff}
#netBar,.port #netBar{left:calc(10px + var(--sl));right:auto;transform:none;top:calc(64px + var(--st))}
#acts{width:200px!important;height:120px!important}
#bDash{right:0!important;bottom:0!important;width:84px!important;height:84px!important;font-size:12px!important}
#bDash img.px{width:30px;height:30px}
#bTalk{right:96px!important;bottom:8px!important;width:72px!important;height:72px!important;font-size:13px!important;--fill:linear-gradient(#e7b348 0 50%,#b98420 50%)!important;--ring:#ffe9a6!important}
#vcPTT{--lv:0;position:fixed;z-index:60;left:calc(10px + var(--sl,0px));top:calc(50% + 34px);width:64px;height:64px;border-radius:50%;border:3px solid #fff;background:radial-gradient(circle,#ff8fb0 0,#d94a7a 70%);color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:0;box-shadow:0 4px 0 rgba(0,0,0,.35);touch-action:none;user-select:none;-webkit-user-select:none;font:700 9px Galmuri11,system-ui,sans-serif;padding:0}
#vcPTT span{font-size:22px;line-height:1}#vcPTT small{font-size:8px;white-space:nowrap}
#vcPTT.on{background:radial-gradient(circle,#7dff8a 0,#2ea84a 70%);transform:scale(1.08);box-shadow:0 0 0 calc(var(--lv)*14px) rgba(125,255,138,.35),0 2px 0 rgba(0,0,0,.35)}
#vcTalk{position:fixed;z-index:60;left:50%;transform:translateX(-50%);top:calc(112px + var(--st,0px));display:none;background:rgba(20,24,48,.85);color:#c8ffd0;font:700 12px Galmuri11,system-ui,sans-serif;padding:5px 12px;border-radius:12px;pointer-events:none}
#bFr{position:relative}#bFr b{position:absolute;top:-5px;right:-5px;min-width:16px;height:16px;border-radius:8px;background:#ff4a6a;color:#fff;font-size:10px;line-height:16px;text-align:center;padding:0 3px}#bFr b:empty{display:none}#bFr.vcOn span::after{content:' 🎤'}
.vcst{font-size:11px;margin-top:4px;color:#ffe08a}
.vcbox{display:flex;align-items:center;justify-content:space-between;gap:10px;background:rgba(255,255,255,.06);border-radius:12px;padding:10px 12px;margin-bottom:8px}.vcbox small{opacity:.8;font-size:11px}
.frrow{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;background:rgba(255,255,255,.05);border-radius:10px;padding:8px 10px;margin:6px 0}.frrow small{opacity:.8;font-size:11px}.frbt{display:flex;gap:6px;margin-left:auto}.frbt .pb{padding:6px 10px;font-size:12px}
.frd{display:inline-block;width:8px;height:8px;border-radius:50%;background:#777;margin-right:6px}.frd.on{background:#4cd964}
#bTalk span{font-size:13px!important;color:#2a1c04;text-shadow:none!important}
.port #bTalk{right:96px!important;bottom:8px!important}
.port #chatLog{bottom:calc(196px + var(--sb))!important}
#chatLog{left:calc(196px + var(--sl))!important}
/* 모찌 점프 타워 */
#jump{position:absolute;inset:0;z-index:15;display:none;background:#8fd0ff;touch-action:none}
#jtCv{position:absolute;left:0;top:0;image-rendering:pixelated;touch-action:none}
.injump #hud,.injump #topb,.injump #netBar,.injump #chatLog,.injump #acts,.injump #hint,.injump #menuDrop,.injump #bg,.injump #c,.injump #ov,.injump #chatForm,.injump #miniWrap{display:none!important}
.injump #joy{z-index:18}
#jtExit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
#jtJump{right:0;bottom:0;width:104px;height:104px;--fill:linear-gradient(#5be07a 0 50%,#2fae52 50%)}
#jtJump span{font-size:15px!important}
/* 타임 스톱 */
#timestop{position:absolute;inset:0;z-index:15;display:none;background:#0a2c3a;touch-action:none}
#tsCv{position:absolute;left:0;top:0;touch-action:none}
.ints #hud,.ints #topb,.ints #netBar,.ints #chatLog,.ints #acts,.ints #hint,.ints #menuDrop,.ints #bg,.ints #c,.ints #ov,.ints #chatForm,.ints #miniWrap,.ints #joy{display:none!important}
#tsExit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
#tsBtn{position:absolute;right:calc(18px + var(--sr));bottom:calc(22px + var(--sb));width:124px;height:124px;border-radius:50%;border:0;color:#fff;font:700 22px Galmuri11,system-ui,sans-serif;touch-action:none;z-index:2;background:#2fbf8a;box-shadow:inset 0 -9px 0 #1f8a62,0 5px 0 rgba(0,0,0,.35);transition:background .12s}
#tsBtn.stop{background:#ff4d5e;box-shadow:inset 0 -9px 0 #c22a3a,0 5px 0 rgba(0,0,0,.35)}
#tsBtn.off{background:#5a6b78;box-shadow:inset 0 -9px 0 #3e4b55,0 5px 0 rgba(0,0,0,.35);opacity:.8}
#tsBtn:active{transform:translateY(3px)}
#app.port #tsBtn{right:50%;margin-right:-62px;bottom:calc(30px + var(--sb))}
/* 레벨 · 수첩 · 공지 · 이벤트 · 이모티콘 */
#hud .hxp{height:5px;background:rgba(255,255,255,.18);border-radius:3px;margin-top:5px;overflow:hidden;display:none}#hud .hxp i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7dff8a,#ffd23f);border-radius:3px;transition:width .4s}
#notice{position:absolute;left:50%;top:calc(10px + var(--st));transform:translate(-50%,-140%);z-index:60;max-width:min(560px,86%);padding:10px 16px!important;display:flex;gap:10px;align-items:center;font:600 14px Galmuri11,system-ui,sans-serif;color:#fff;border:2px solid #ffd23f!important;transition:transform .35s;cursor:pointer}
#notice.on{transform:translate(-50%,0)}#notice b{color:#ffd23f;white-space:nowrap}#notice span{word-break:keep-all}
#evBar{position:absolute;left:50%;transform:translateX(-50%);top:calc(64px + var(--st));z-index:30;padding:5px 12px!important;font:700 12px Galmuri11,system-ui,sans-serif;color:#ffe08a;display:none;white-space:nowrap}#evBar.on{display:block}
#app.ingame #evBar{top:auto;bottom:calc(8px + var(--sb))}
#evBig{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%) scale(.6);opacity:0;z-index:61;pointer-events:none;text-align:center;transition:all .35s;font-family:Galmuri11,system-ui,sans-serif}
#evBig.on{opacity:1;transform:translate(-50%,-50%) scale(1)}#evBig b{display:block;font-size:30px;color:#ffe08a;text-shadow:0 3px 0 #6a3a00,0 0 18px rgba(255,200,60,.7)}#evBig span{display:block;font-size:15px;color:#fff;text-shadow:0 2px 0 #000;margin-top:6px}
#emoPop{position:absolute;left:calc(10px + var(--sl));top:calc(106px + var(--st));z-index:40;display:none;padding:10px!important;width:min(320px,80vw)}#emoPop.on{display:block}
#emoPop .eh{font:700 12px Galmuri11,system-ui,sans-serif;color:#ffe08a;margin:4px 0}#emoPop .eg{display:flex;flex-wrap:wrap;gap:6px}#emoPop .eg .pb{padding:6px 10px;font-size:12px}#emoPop .ef{font-size:11px;opacity:.75;margin-top:8px;color:#fff}
.bkbar{height:9px;background:rgba(255,255,255,.15);border-radius:5px;overflow:hidden;margin:4px 0}.bkbar i{display:block;height:100%;border-radius:5px}
.bkme{display:flex;gap:12px;align-items:center}.bkme canvas{width:96px;height:96px;flex:none;background:rgba(255,255,255,.06);border-radius:14px}.bkme>div{flex:1}
.bkst{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.bkst div{background:rgba(255,255,255,.08);border-radius:10px;padding:8px;text-align:center}.bkst b{display:block;font-size:17px;color:#ffe08a}.bkst small{font-size:11px;opacity:.8}
.bkq{display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.07);border-radius:12px;padding:9px 11px;margin:6px 0}.bkq>div{flex:1}.bkq small{display:block;font-size:11px;opacity:.8}.bkq.done{opacity:.7}.bkq .ok{color:#7dff8a;font-weight:700;font-size:12px;white-space:nowrap}
/* 설정 · 안내 · 서버 깨우기 */
.strow{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.08)}.strow>span{width:104px;flex:none;font-weight:700;color:#ffe08a;font-size:13px}.strow>div{flex:1;display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.strow input[type=range]{flex:1;min-width:120px;accent-color:#ffd23f}.strow b{width:30px;text-align:right;font-size:13px}.stseg{display:flex;gap:6px}.stseg .pb{padding:6px 12px;font-size:12px}.stn{display:block;width:100%;font-size:11px;opacity:.7}.gmg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.gmg .pb{min-height:40px;padding:4px 4px;font-size:12px;text-align:center;justify-content:center}.gmn{font-size:11px;opacity:.75;margin:8px 0 0}.stq{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin:0 0 4px}.stq .pb{padding:4px 2px;font-size:12px;min-height:38px}#panel .stgrid .stseg .pb{min-height:32px;padding:3px 10px}.stq .pb{text-align:center;justify-content:center;white-space:nowrap}.stgrid .strow{padding:3px 0}.stgrid .strow>span{width:70px}.stgrid .pb{white-space:nowrap}.stgrid input[type=range]{min-width:80px}
#wake{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(20px + var(--sb));z-index:80;display:none;align-items:center;gap:10px;padding:10px 16px!important;color:#fff;font:600 13px Galmuri11,system-ui,sans-serif}#wake.on{display:flex}.rkrow .rkdel{flex:0 0 auto;min-height:28px;padding:2px 8px;font-size:11px;margin-left:6px}.mpbox{width:100%;margin:6px 0 2px;border:2px solid #0d0b18;box-shadow:0 0 0 2px #4a5078}.mpbox canvas{display:block}.mpleg{font-size:11.5px;opacity:.85;margin:4px 0}.mpleg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin:0 3px 0 6px;vertical-align:-1px;box-shadow:0 0 0 1.5px #0d0b18}.mpq{display:flex;align-items:center;gap:8px;cursor:pointer;padding:8px 10px;margin:5px 0;background:rgba(255,255,255,.06);border:1px solid var(--edge,#4a5078);border-radius:10px}.mpq span{flex:1;min-width:0}.mpq small{opacity:.8;margin-left:4px}.mpq .mpw{display:block;margin:2px 0 0;color:#bfe3ff}.mpq.on{box-shadow:inset 0 0 0 2px #ffe08a}.mpq .pb{flex:0 0 auto;min-height:32px;padding:2px 10px;font-size:12px}#ghelp{position:absolute;left:50%;top:calc(58px + var(--st,0px));transform:translateX(-50%);z-index:26;width:min(92%,420px);padding:12px 14px!important;color:#fff;display:none;font-size:13px}#ghelp.on{display:block}#ghelp b{color:#ffe08a;font-size:14px}#ghelp p{white-space:pre-line;margin:6px 0 8px;line-height:1.5}#ghelp div{display:flex;align-items:center;gap:8px}#ghelp .pb{min-height:34px;padding:4px 14px}#ghelp small{font-size:11px;opacity:.7}#wake span{display:flex;flex-direction:column;gap:3px}#wake small{font-weight:400;font-size:12px;color:#ffe08a;max-width:300px}
#wake i{width:16px;height:16px;border:3px solid rgba(255,255,255,.25);border-top-color:#ffd23f;border-radius:50%;animation:wk 1s linear infinite}@keyframes wk{to{transform:rotate(360deg)}}
#tut{position:absolute;inset:0;z-index:70;display:none;pointer-events:none}#tut.on{display:block}#tut.hide{display:none}
#tutRing{position:absolute;display:none;border:3px solid #ffd23f;border-radius:16px;box-shadow:0 0 0 9999px rgba(10,8,30,.45),0 0 18px rgba(255,210,63,.8);animation:tr 1.2s ease-in-out infinite}@keyframes tr{50%{transform:scale(1.06)}}
#tutBox{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(360px,86%);pointer-events:auto;padding:16px 18px!important;color:#fff;font-family:Galmuri11,system-ui,sans-serif}#tutBox.low{top:auto;bottom:calc(18px + var(--sb));transform:translateX(-50%)}
#tutBox .btns{display:flex!important;flex-direction:row!important;gap:8px;margin:0}#tutBox .btns .pb{flex:1;padding:8px 10px;font-size:13px;width:auto;min-height:0}
#tutBox small{opacity:.7;font-size:11px}#tutBox b{display:block;font-size:18px;color:#ffe08a;margin:4px 0 8px}#tutBox p{white-space:pre-line;font-size:13px;line-height:1.5;margin:0 0 10px;word-break:keep-all}
/* 수정 동굴 게임 */
.g2box{position:absolute;inset:0;z-index:15;display:none;background:#120c2e;touch-action:none}.g2box canvas{position:absolute;left:0;top:0;touch-action:none}
.g2exit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
.ing2 #hud,.ing2 #topb,.ing2 #netBar,.ing2 #acts,.ing2 #hint,.ing2 #menuDrop,.ing2 #bg,.ing2 #c,.ing2 #ov,.ing2 #miniWrap,.ing2 #joy,.ing2 #emoPop{display:none!important}
#mgRun{position:absolute;z-index:2;right:calc(20px + var(--sr));bottom:calc(24px + var(--sb));width:124px;height:124px;border:0;border-radius:50%;background:#4cc96a;color:#fff;font:700 20px Galmuri11,system-ui,sans-serif;box-shadow:inset 0 -8px 0 #2e9a48,0 5px 0 rgba(0,0,0,.35);touch-action:none;user-select:none;-webkit-user-select:none}
#mgRun.on{transform:translateY(4px);box-shadow:inset 0 -4px 0 #2e9a48,0 1px 0 rgba(0,0,0,.35)}#mgRun.stop{background:#ff5a5a;box-shadow:inset 0 -8px 0 #c22a3a,0 5px 0 rgba(0,0,0,.35)}
.wlA{position:absolute;z-index:2;bottom:calc(24px + var(--sb));width:76px;height:76px;border:0;border-radius:18px;background:rgba(120,100,200,.85);color:#fff;font:700 26px system-ui;box-shadow:inset 0 -6px 0 rgba(0,0,0,.25),0 4px 0 rgba(0,0,0,.35);touch-action:none}
#wlL{left:calc(16px + var(--sl))}#wlR{left:calc(102px + var(--sl))}
#ttLB,#ttRB{position:absolute;z-index:2;bottom:calc(16px + var(--sb));display:flex;gap:8px;align-items:flex-end}#ttLB{left:calc(12px + var(--sl))}#ttRB{right:calc(12px + var(--sr))}
.ttB{width:58px;height:58px;border:0;border-radius:16px;background:rgba(40,30,80,.88);color:#fff;font:700 22px Galmuri11,system-ui,sans-serif;box-shadow:inset 0 -5px 0 rgba(0,0,0,.3);touch-action:none;user-select:none;-webkit-user-select:none}.ttB:active{background:#5fe0ff;color:#14162c}.ttB.sm{font-size:12px}.ttB.big{width:66px;height:66px;background:rgba(95,224,255,.35)}
@media (max-width:440px){.ttB{width:50px;height:54px;font-size:19px}.ttB.big{width:58px;height:58px}#ttLB,#ttRB{gap:6px}}
.intt #hud,.intt #topb,.intt #netBar,.intt #chatLog,.intt #acts,.intt #hint,.intt #menuDrop,.intt #chatForm,.intt #miniWrap,.intt #joy{display:none!important}
#wlBtns{position:absolute;z-index:2;right:calc(14px + var(--sr));bottom:calc(18px + var(--sb));display:grid;grid-template-columns:repeat(2,74px);gap:8px}
#wlBtns button{height:62px;border:0;border-radius:16px;background:rgba(40,30,80,.88);color:#fff;font:700 12px Galmuri11,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:inset 0 -5px 0 rgba(0,0,0,.3);touch-action:none}
#wlBtns button i{display:block;background:#fff4e2;border-radius:50%}#wlBtns button.on{background:#ffd23f;color:#3a2a10}#wlBtns button.on i{background:#fff}
#duAtk,#duPar{position:absolute;z-index:2;border:0;border-radius:50%;color:#fff;font:700 18px Galmuri11,system-ui,sans-serif;touch-action:none;overflow:hidden}
#duAtk{right:calc(20px + var(--sr));bottom:calc(24px + var(--sb));width:110px;height:110px;background:#ff4d5e;box-shadow:inset 0 -8px 0 #c22a3a,0 5px 0 rgba(0,0,0,.35)}
#duAtk::after{content:'';position:absolute;left:0;right:0;bottom:0;height:var(--cd,0%);background:rgba(0,0,0,.45)}#duAtk span,#duPar span{position:relative;z-index:1}
#duPar{right:calc(142px + var(--sr));bottom:calc(30px + var(--sb));width:80px;height:80px;background:#3d8bff;box-shadow:inset 0 -6px 0 #2350b8,0 4px 0 rgba(0,0,0,.35);font-size:15px}
#duPar.on{background:#9ad7ff}#duAtk.off,#duPar.off{filter:grayscale(.6) brightness(.8)}
.g2b{position:absolute;z-index:2;border:0;border-radius:50%;color:#fff;font:700 17px Galmuri11,system-ui,sans-serif;touch-action:none;display:none}
#hsAtk{right:calc(20px + var(--sr));bottom:calc(24px + var(--sb));width:110px;height:110px;background:#ff4d5e;box-shadow:inset 0 -8px 0 #c22a3a,0 5px 0 rgba(0,0,0,.35)}
#hsTf{right:calc(20px + var(--sr));bottom:calc(24px + var(--sb));width:104px;height:104px;background:#ffb02e;box-shadow:inset 0 -8px 0 #c97a10,0 5px 0 rgba(0,0,0,.35)}
#hsUn{right:calc(136px + var(--sr));bottom:calc(30px + var(--sb));width:76px;height:76px;background:#6a7a9a;box-shadow:inset 0 -6px 0 #4a5a78,0 4px 0 rgba(0,0,0,.35);font-size:14px}
#hsAtk.off{filter:grayscale(.6) brightness(.8)}#hideg .specbar{display:none}#gSpec{z-index:60;display:none}#app.gspec #tgDash,#app.gspec #tgTrap,#app.gspec #blThrow,#app.gspec #duAtk,#app.gspec #duPar{display:none!important}
.duw{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.duwb{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 6px;border-radius:12px;border:2px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#fff;font-family:Galmuri11,system-ui,sans-serif;cursor:pointer}
.duwb.on{border-color:#ffe08a;background:rgba(255,224,138,.18)}.duwb img{width:48px;height:48px}.duwb b{font-size:16px;color:#ffe08a}.duwb small{font-size:10.5px;opacity:.85;text-align:center;line-height:1.35}
.rksub{flex-basis:100%;display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 2px;padding:8px;border-radius:12px;background:rgba(255,210,63,.1);border:1px solid rgba(255,210,63,.35)}.rksub .pb{padding:6px 10px;font-size:12px}
/* 관전 */
.specbar{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(14px + var(--sb));z-index:5;display:none;gap:8px;align-items:center;padding:8px 12px!important;color:#ffe08a;font:700 13px Galmuri11,system-ui,sans-serif}
#kart.spec .kb,#kart.spec #ktSel{display:none!important}#jump.spec .rcbtns{display:none!important}#jump.spec #jtSpec{display:flex}
#ktItem{right:calc(108px + var(--sr));bottom:calc(108px + var(--sb));width:92px;height:50px;background:linear-gradient(#c69cff 0 50%,#8f5fe0 50%)}#ktItem.empty{opacity:.5}#ktItem span{font-size:12px}
/* 모찌 라이어 */
.inlr #chatLog,.inlr #chatForm,#app.inlr.ingame #gChat,#app.inlr #gChat{display:none!important}.inlr #gTools{right:auto;left:calc(10px + var(--sl,0px));top:calc(66px + var(--st))}
#liarg{background:#1d1440}
#lrSide{position:absolute;left:calc(8px + var(--sl,0px));right:calc(8px + var(--sr));bottom:calc(8px + var(--sb));height:calc(44% - 14px);z-index:2;display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:12px;color:#fff;font-family:Galmuri11,system-ui,sans-serif}
#liarg.land #lrSide{left:auto;top:calc(56px + var(--st));height:auto;width:min(340px,max(250px,38vw));box-sizing:border-box}
#lrLog{flex:1;min-height:0;overflow-y:auto;font-size:12px;line-height:1.5}#lrHints{flex:none;max-height:42%;overflow-y:auto;font-size:12px;line-height:1.45;border-bottom:1px solid rgba(255,255,255,.15);padding-bottom:4px}#lrHints:empty{display:none}
.lrr{color:#ffe08a;font-weight:700;margin-top:4px}.lrh{background:rgba(255,255,255,.08);border-radius:6px;padding:2px 6px;margin:2px 0}.lrh b{color:#bfe8ff}
.lrc b{color:#d9f0ff}.lrc{opacity:.95}.lrs{color:#cfc8ff;font-size:11px;margin:2px 0}
#lrAct:empty{display:none}.lrq{margin:0 0 4px;font-size:12px;color:#ffe08a}.lrbtns{display:flex;flex-wrap:wrap;gap:6px}.lrbtns .pb{padding:7px 10px;font-size:13px}
#lrForm{display:none;gap:6px}#lrIn{flex:1;min-width:0;font-size:16px;padding:8px;border-radius:6px;border:0}
/* 모찌 단어 릴레이 */
.inwd #chatLog,.inwd #chatForm,#app.inwd.ingame #gChat,#app.inwd #gChat{display:none!important}.inwd #gTools{right:auto;left:calc(10px + var(--sl,0px));top:calc(66px + var(--st))}
#wordg{background:#14223f}
#wdSide{position:absolute;left:calc(8px + var(--sl,0px));right:calc(8px + var(--sr));bottom:calc(8px + var(--sb));height:calc(40% - 14px);z-index:2;display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:12px;color:#fff;font-family:Galmuri11,system-ui,sans-serif}
#wordg.land #wdSide{left:auto;top:calc(56px + var(--st));height:auto;width:min(340px,max(250px,38vw));box-sizing:border-box}
#wdLog{flex:1;min-height:0;overflow-y:auto;font-size:13px;line-height:1.5}#wdAct:empty{display:none}
#wdForm{display:flex;gap:6px;border-radius:8px;transition:box-shadow .2s}#wdIn{flex:1;min-width:0;font-size:16px;padding:9px;border-radius:6px;border:0}
.cpthr{margin:8px 0;padding:10px 12px;border-radius:12px;font-family:Galmuri11,system-ui,sans-serif}.cpthr b{display:block;font-size:14px;margin-bottom:4px}.cpthr small{font-size:12px;line-height:1.5;display:block}.cpthr.keep{background:linear-gradient(135deg,#5a4210,#8a6a1a);border:2px solid #ffd23f;color:#fff6d0}.cpthr.take{background:linear-gradient(135deg,#3a1030,#5a1a3a);border:2px solid #ff6a9a;color:#ffe0ec}
#wdForm.my{box-shadow:0 0 0 3px #ffd23f}#wdForm.bad{animation:wdShake .35s}@keyframes wdShake{0%,100%{transform:none}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
/* 물풍선 전쟁 */
#push{position:absolute;inset:0;z-index:15;display:none;background:#163e78;touch-action:none}
.inpush #hud,.inpush #topb,.inpush #netBar,.inpush #chatLog,.inpush #acts,.inpush #hint,.inpush #menuDrop,.inpush #bg,.inpush #c,.inpush #ov,.inpush #chatForm,.inpush #miniWrap{display:none!important}
.inpush #joy{z-index:18}
#puExit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
#puDash{--cd:100%;position:absolute;right:calc(16px + var(--sr));bottom:calc(20px + var(--sb));width:104px;height:104px;border-radius:50%;border:0;background:conic-gradient(#ff8a3d var(--cd),#7a4a2a 0);color:#fff;font:700 18px Galmuri11,system-ui,sans-serif;box-shadow:inset 0 -8px 0 rgba(0,0,0,.25),0 4px 0 rgba(0,0,0,.35);touch-action:none;z-index:2}
#puDash.cool{opacity:.8}#puDash:active{transform:translateY(3px)}
#balloon{position:absolute;inset:0;z-index:15;display:none;background:#2c5a26;touch-action:none}
#blCv{position:absolute;left:0;top:0;touch-action:none}
.inballoon #hud,.inballoon #topb,.inballoon #netBar,.inballoon #chatLog,.inballoon #acts,.inballoon #hint,.inballoon #menuDrop,.inballoon #bg,.inballoon #c,.inballoon #ov,.inballoon #chatForm,.inballoon #miniWrap{display:none!important}
.inballoon #joy{z-index:18}
#blExit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
#blThrow{position:absolute;right:calc(16px + var(--sr));bottom:calc(20px + var(--sb));width:104px;height:104px;border-radius:50%;border:0;background:#3d8bff;color:#fff;font:700 16px Galmuri11,system-ui,sans-serif;box-shadow:inset 0 -8px 0 #2a64b0,0 4px 0 rgba(0,0,0,.35);touch-action:none;z-index:2}
#blThrow:active{transform:translateY(3px)}
/* 그림 맞히기 */
#draw{position:absolute;inset:0;z-index:15;display:none;flex-direction:column;align-items:center;gap:6px;padding:calc(54px + var(--st)) calc(8px + var(--sr)) calc(8px + var(--sb)) calc(8px + var(--sl,0px));background:#2b2f4a;color:#fff;overflow:hidden;font-family:Galmuri11,system-ui,sans-serif}
.indraw #hud,.indraw #topb,.indraw #netBar,.indraw #chatLog,.indraw #acts,.indraw #hint,.indraw #menuDrop,.indraw #bg,.indraw #c,.indraw #ov,.indraw #chatForm,.indraw #miniWrap,.indraw #joy{display:none!important}
#dwExit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
#dwTop{position:absolute;top:calc(10px + var(--st));left:calc(10px + var(--sl,0px));right:calc(100px + var(--sr));display:flex;gap:10px;align-items:center;height:38px;background:rgba(10,14,30,.85);border-radius:8px;padding:0 10px;font-size:13px}
.dww{flex:1;text-align:center;font-size:16px;color:#ffe08a;letter-spacing:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dwt{color:#7dff8a;min-width:34px}.dwr{opacity:.7;font-size:11px}
#dwMain{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;flex:1;min-height:0}
#draw.land #dwMain{flex-direction:row;align-items:stretch;justify-content:center}
#dwBoardWrap{position:relative;flex:none}
#dwCv{display:block;image-rendering:pixelated;border:3px solid #1a1d33;border-radius:4px;background:#fff;touch-action:none;box-sizing:content-box}
#dwChoose{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:rgba(20,22,44,.88);border-radius:4px}#dwChoose .pb{min-width:150px;justify-content:center}
.dwcustom{display:flex;gap:6px;margin-top:6px;align-items:center}#dwCustomIn{width:170px;padding:8px 10px;font:inherit;font-size:13px;background:#fff8e6;color:#2a1c04;border:2px solid #2a2342;border-radius:4px;outline:none}
#dwSide{display:flex;flex-direction:column;gap:6px;width:100%;max-width:440px;flex:1;min-height:0}
#draw.land #dwSide{width:230px;flex:none}
#dwPlayers{display:flex;flex-wrap:wrap;gap:4px}
.dwp{background:#3a3f66;border-radius:6px;padding:3px 7px;font-size:12px}.dwp b{margin-left:6px;color:#ffe08a}.dwp.dr{background:#7a5ad0}.dwp.ok{background:#2f8f55}
#dwChat{flex:1;min-height:40px;overflow:hidden;background:rgba(0,0,0,.25);border-radius:6px;padding:4px 8px;font-size:12px;display:flex;flex-direction:column;justify-content:flex-end;gap:2px}
#dwChat .ok{color:#7dff8a}#dwChat .sys{color:#c9b8ff}
#dwGuess{display:none;gap:6px}#dwIn{flex:1;min-width:0;font-size:16px;padding:8px;border-radius:6px;border:0}
#dwTools{display:none;flex-wrap:wrap;gap:4px;justify-content:center;max-width:470px}
#draw.land #dwTools{max-width:none;justify-content:flex-start}#draw.land .dwc{width:26px;height:26px}#draw.land .dwb{height:28px;padding:0 6px}
.dwc{width:30px;height:30px;border:2px solid #1a1d33;border-radius:4px}.dwc.on{outline:3px solid #ffe08a;outline-offset:1px}
.dwb.dwdone{background:#2fae52}
.dwb{height:30px;padding:0 8px;border:0;border-radius:4px;background:#3a3f66;color:#fff;font:700 12px Galmuri11,system-ui,sans-serif}.dwb.on{background:#c69cff;color:#24113f}
/* 모찌 컬링 */
#curl{position:absolute;inset:0;z-index:15;display:none;background:#1d2a44;touch-action:none}
#ulCv{position:absolute;left:0;top:0;touch-action:none}
.incurl #hud,.incurl #topb,.incurl #netBar,.incurl #chatLog,.incurl #acts,.incurl #hint,.incurl #menuDrop,.incurl #bg,.incurl #c,.incurl #ov,.incurl #chatForm,.incurl #miniWrap,.incurl #joy{display:none!important}
#ulExit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
.ulb{position:absolute;z-index:2;display:none;align-items:center;justify-content:center;border:0;border-radius:10px;color:#fff;font:700 14px Galmuri11,system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:inset 0 -6px 0 rgba(0,0,0,.3),0 3px 0 rgba(0,0,0,.35)}
.ulb:active{transform:translateY(3px)}
#ulL,#ulR{bottom:calc(14px + var(--sb));width:70px;height:70px;background:#3a4a7a;font-size:22px}
#ulL{left:calc(14px + var(--sl,0px))}#ulR{left:calc(92px + var(--sl,0px))}
#ulSpin{right:calc(132px + var(--sr));bottom:calc(14px + var(--sb));width:84px;height:56px;background:#7a5ad0;font-size:12px}
#ulMain{right:calc(14px + var(--sr));bottom:calc(14px + var(--sb));width:108px;height:108px;border-radius:50%;background:#ff9a3c;font-size:14px;text-align:center;line-height:1.3}
#ulMain.sweep{background:#5aa9ff}
@media (max-width:400px){#ulSpin{right:calc(14px + var(--sr));bottom:calc(132px + var(--sb));width:108px}}
/* 리듬 모찌 */
#rhythm{position:absolute;inset:0;z-index:15;display:none;background:#2a1446;touch-action:none}
#rmCv{position:absolute;left:0;top:0;image-rendering:pixelated;touch-action:none}
.inrhythm #hud,.inrhythm #topb,.inrhythm #netBar,.inrhythm #chatLog,.inrhythm #acts,.inrhythm #hint,.inrhythm #menuDrop,.inrhythm #bg,.inrhythm #c,.inrhythm #ov,.inrhythm #chatForm,.inrhythm #miniWrap,.inrhythm #joy{display:none!important}
#rmExit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
#rmPrev{position:absolute;right:calc(96px + var(--sr));top:calc(10px + var(--st));z-index:2}.sel #rmPrev{display:none}
#rmPads{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(8px + var(--sb));width:min(94%,440px);height:84px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;z-index:2}
#rmPads button{border:0;border-radius:6px;touch-action:none;box-shadow:inset 0 -8px 0 rgba(0,0,0,.3),inset 0 0 0 3px rgba(255,255,255,.25);opacity:.85;transition:transform .05s}
#rmPads button:nth-child(1){background:#ff7ab0}#rmPads button:nth-child(2){background:#6ab8ff}#rmPads button:nth-child(3){background:#ffd23f}#rmPads button:nth-child(4){background:#5be07a}
#rmPads button.on{transform:translateY(4px);box-shadow:inset 0 -3px 0 rgba(0,0,0,.3),inset 0 0 0 3px #fff;opacity:1}
.sel #rmPads,.sel #rmExit,.sel #rmCv{display:none}#rmSel{display:none}
.sel #rmSel{display:flex;flex-direction:column;gap:8px;position:absolute;inset:0;padding:calc(10px + var(--st)) calc(12px + var(--sr)) calc(10px + var(--sb)) calc(12px + var(--sl,0px));background:linear-gradient(#2a1446,#4a2a7a);color:#fff;overflow:hidden}
.rmhd{display:flex;align-items:center;justify-content:space-between;font-size:16px}
.rmrow{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.rmb{border:0;border-radius:6px;padding:8px 4px;background:#3a2560;color:#e8dcff;font:700 13px Galmuri11,system-ui,sans-serif;box-shadow:inset 0 -4px 0 rgba(0,0,0,.3);display:flex;flex-direction:column;align-items:center;gap:1px}
.rmb small{font-size:10px;opacity:.75}.rmb.on{background:#c69cff;color:#24113f}
.rmsongs{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;align-content:start}
.rmsongs .rmsong{border:0;border-radius:6px;background:#21143a;color:#fff;box-shadow:inset 0 0 0 2px #5a3f8a;font:700 14px Galmuri11,system-ui,sans-serif}
.rmsongs .rmsong.on{box-shadow:inset 0 0 0 3px #ffd23f;background:#3a2560}
.rmopt{display:grid;grid-template-columns:52px repeat(3,1fr);gap:6px;align-items:center;font-size:12px}
.rmgo{border:0;border-radius:8px;padding:12px;background:#ffd23f;color:#2a1c04;font:700 17px Galmuri11,system-ui,sans-serif;box-shadow:inset 0 -6px 0 #c9981d}
.port .rmsongs{grid-template-columns:1fr 1fr}
body:not(.x) .land-only{}
.rmspd{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}.rmspd .pb{display:flex;justify-content:center;text-align:center;padding:8px 0;min-width:0}
.rmlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}
.rmsong{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:10px 12px;min-width:0;text-align:left}.rmsong small{opacity:.75;font-size:11px}
#jtItem{right:112px;bottom:10px;width:72px;height:72px;--fill:linear-gradient(#c69cff 0 50%,#8f5fe0 50%)}#jtItem span{font-size:11px!important}#jtItem.empty{opacity:.55}
/* 모찌 술래잡기 */
#tag{position:absolute;inset:0;z-index:15;display:none;background:#3c6e2a;touch-action:none}
#tgCv{position:absolute;left:0;top:0;image-rendering:pixelated;touch-action:none}
.intag #hud,.intag #topb,.intag #netBar,.intag #chatLog,.intag #acts,.intag #hint,.intag #menuDrop,.intag #bg,.intag #c,.intag #ov,.intag #chatForm,.intag #miniWrap{display:none!important}
.intag #joy{z-index:18}
#tgExit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
#tgDash{right:0;bottom:0;width:88px;height:88px;--fill:linear-gradient(#ffb02e 0 50%,#d9811a 50%)}
#tgDash span,#tgTrap span{font-size:13px!important}#tgDash.cool,#tgTrap.cool{opacity:.55}
#tgDash.club{--fill:linear-gradient(#ff5a6a 0 50%,#c9303f 50%)}
#tgTrap{display:none;right:96px;bottom:6px;width:66px;height:66px;--fill:linear-gradient(#8a929e 0 50%,#5d6470 50%)}
/* 모찌 레이스 */
#race{position:absolute;inset:0;z-index:15;display:none;background:#5a9a2c;touch-action:none}
#rcCv{position:absolute;left:0;top:0;image-rendering:pixelated;touch-action:none}
.inrace #hud,.inrace #topb,.inrace #netBar,.inrace #chatLog,.inrace #acts,.inrace #hint,.inrace #menuDrop,.inrace #bg,.inrace #c,.inrace #ov,.inrace #chatForm,.inrace #miniWrap{display:none!important}
.inrace #joy{z-index:18}
#rcExit{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));z-index:2}
.rcbtns{position:absolute;right:calc(14px + var(--sr));bottom:calc(16px + var(--sb));width:96px;height:96px;z-index:2}
#rcDash{right:0;bottom:0;width:88px;height:88px;--fill:linear-gradient(#ffb02e 0 50%,#d9811a 50%)}
#rcDash span{font-size:13px!important}#rcDash.cool{opacity:.55}
.rcres .q{min-height:auto}
/* 3D 성벽 방어 */
#c3{position:absolute;inset:0;z-index:15;display:none;background:#8fcdf5;touch-action:none}
#c3gl,#c3ov{position:absolute;left:0;top:0}#c3gl{image-rendering:pixelated;touch-action:none}#c3ov{pointer-events:none}
.in3d #hud,.in3d #topb,.in3d #netBar,.in3d #chatLog,.in3d #acts,.in3d #hint,.in3d #menuDrop,.in3d #bg,.in3d #c,.in3d #ov,.in3d #chatForm{display:none!important}
.in3d #joy{z-index:18}
#c3Timer{margin-left:8px;opacity:.85}
#c3Card{position:absolute;left:calc(10px + var(--sl));top:calc(10px + var(--st));width:230px;padding:9px 11px;z-index:2}
#c3Card .row b{color:#ffe08a;font-size:14px}#c3Card .row span{font-size:12px;color:#cfe3ff}
#c3Skip{width:100%;margin-top:8px;min-height:38px!important;padding:4px!important;font-size:13px!important}
.c3tr{position:absolute;right:calc(10px + var(--sr));top:calc(10px + var(--st));display:flex;gap:6px;z-index:2}
#c3Shop.hot{background:#4a3f1c!important;color:#ffe08a;animation:tpulse 1.2s steps(2) infinite}
#c3Info{position:absolute;left:calc(10px + var(--sl));top:calc(112px + var(--st));font-size:10.5px;white-space:pre-line;line-height:1.45;color:#fff;text-shadow:1px 1px 0 #000;z-index:2}
.c3btns{position:absolute;right:calc(14px + var(--sr));bottom:calc(16px + var(--sb));width:96px;height:96px;z-index:2}
.c3btns .cb span{font-size:12px!important;line-height:1.2}
#c3Jump{right:0;bottom:0;width:88px;height:88px;--fill:linear-gradient(#3d8bff 0 50%,#2556b8 50%)}
#c3Inv{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(8px + var(--sb));display:flex;gap:0;padding:3px;background:#1c1a2e;box-shadow:0 0 0 2px #0d0b18,inset 0 0 0 2px #4a4766;z-index:2}
#c3Inv .hs{position:relative;width:46px;height:46px;padding:0;border:0;margin:0;background:#8b8b9c;box-shadow:inset 2px 2px 0 #5a5a6c,inset -2px -2px 0 #b9b9c8;display:flex;align-items:center;justify-content:center;cursor:pointer;touch-action:none}
#c3Inv .hs+.hs{margin-left:2px}
#c3Inv .hs img{width:30px;height:30px;image-rendering:pixelated;pointer-events:none}
#c3Inv .hs b{position:absolute;right:3px;bottom:1px;font-size:12px;color:#fff;text-shadow:1px 1px 0 #2a2838,-1px 0 0 #2a2838,0 -1px 0 #2a2838;pointer-events:none}
#c3Inv .hs.on{box-shadow:0 0 0 3px #fff,0 0 0 5px #2a2838,inset 2px 2px 0 #5a5a6c;z-index:1;background:#a3a3b4}
#c3Inv .hn{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);margin-bottom:8px;font-size:12.5px;color:#fff;white-space:nowrap;text-shadow:1px 1px 0 #2a2838,-1px 0 0 #2a2838,0 -1px 0 #2a2838,1px 0 0 #2a2838;pointer-events:none}
.port #c3Inv{bottom:calc(192px + var(--sb))}
.port #c3Inv .hs{width:42px;height:42px}
.c3pp{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:12px}.c3pp .pb{padding:12px 0;min-width:0;justify-content:center;text-align:center}
.port .c3tr{flex-direction:column;align-items:flex-end}
@media (max-height:440px){#c3Card{width:205px;padding:7px 9px}#c3Info{top:calc(104px + var(--st))}}
.phed{display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;margin:6px 0}.phed canvas{border-radius:10px;background:#111}.phpv{display:flex;flex-direction:column;align-items:center;gap:2px}.phpv canvas{background:transparent}.phz{display:flex;gap:8px;align-items:center;justify-content:center;margin:4px 0}.phz input{flex:1;max-width:240px}
#vsOv{position:absolute;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;overflow:hidden;animation:vsIn .25s ease-out;touch-action:none}
#vsOv.out{opacity:0;transition:opacity .3s}
@keyframes vsIn{from{opacity:0}to{opacity:1}}
.vsbg{position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.035) 0 26px,transparent 26px 52px),radial-gradient(circle at 50% 45%,#3a2a78,#140c30 75%)}
.vsrow{position:relative;display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;padding-top:26px;margin-bottom:24px}
.vsc{position:relative;border-radius:6px;border:3px solid rgba(255,255,255,.85);box-shadow:0 6px 0 rgba(0,0,0,.45),0 0 0 2px #0a0818;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;transform:skewX(-4deg);animation:vsCard .45s cubic-bezier(.2,1.4,.4,1) both;overflow:visible}
@keyframes vsCard{from{transform:translateY(40px) skewX(-4deg) scale(.7);opacity:0}to{transform:skewX(-4deg);opacity:1}}
.vsc.me{border-color:#ffd23f;box-shadow:0 6px 0 rgba(0,0,0,.45),0 0 0 2px #0a0818,0 0 18px #ffd23f}
.vsc.rn{background:linear-gradient(180deg,#3c4a7a,#1c2346)}
.vsc.r0{background:linear-gradient(180deg,#e9a46a,#a0622a 60%,#5a2c0c)}
.vsc.r1{background:linear-gradient(180deg,#f4f7fb,#a3adbb 55%,#59616e)}
.vsc.r2{background:linear-gradient(180deg,#fff3a8,#e6b400 50%,#8a6200)}
.vsc.r3{background:linear-gradient(160deg,#c8f8ff,#2fb8e6 45%,#123f8a)}
.vsc.r4{background:linear-gradient(160deg,#f0b8ff,#9a3ad8 50%,#2c0c58);animation:vsCard .45s cubic-bezier(.2,1.4,.4,1) both,vsGlowP 2s ease-in-out infinite}
.vsc.r5{background:linear-gradient(0deg,#ffe066,#ff7a1a 40%,#c41e10 75%,#5a0804);background-size:100% 160%;animation:vsCard .45s cubic-bezier(.2,1.4,.4,1) both,vsFire 1.2s ease-in-out infinite alternate}
.vsc.r6{background:linear-gradient(180deg,#ff4d6d,#8a0a28 60%,#2a0410);border-color:#ffd23f}
.vsc.r7{background:linear-gradient(120deg,#ff5a7a,#ffd23f,#5be07a,#6ab8ff,#c77dff,#ff5a7a);background-size:300% 300%;border-color:#ffd23f;animation:vsCard .45s cubic-bezier(.2,1.4,.4,1) both,vsRain 3s linear infinite}
@keyframes vsGlowP{50%{box-shadow:0 6px 0 rgba(0,0,0,.45),0 0 0 2px #0a0818,0 0 22px #c77dff}}
@keyframes vsFire{to{background-position:0 100%}}
@keyframes vsRain{to{background-position:300% 0}}
.vsc::after{content:'';position:absolute;inset:0;border-radius:3px;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.35) 45%,transparent 60%);background-size:250% 100%;animation:vsShine 2.6s linear infinite;pointer-events:none}
.vsc.rn::after,.vsc.r0::after{display:none}
@keyframes vsShine{from{background-position:150% 0}to{background-position:-100% 0}}
.vsem{position:absolute;left:50%;transform:translateX(-50%) skewX(4deg);z-index:2;pointer-events:none}
.vsrk{position:absolute;top:14%;left:0;right:0;text-align:center;font:800 11px Galmuri11,system-ui,sans-serif;color:#fff;text-shadow:0 1px 0 #000,0 0 4px rgba(0,0,0,.6);transform:skewX(4deg);z-index:1}
.vsmo{image-rendering:pixelated;animation:vsBob 1.1s ease-in-out infinite;margin-bottom:-4px;transform:skewX(4deg)}
@keyframes vsBob{50%{transform:translateY(-5px) skewX(4deg)}}
.vsbar{width:100%;background:#0b0a14;border-top:2px solid rgba(255,255,255,.25);display:flex;align-items:center;gap:4px;padding:5px 5px 6px;box-sizing:border-box;position:relative;z-index:1}
.vstx{flex:1;min-width:0;display:flex;flex-direction:column;transform:skewX(4deg)}
.vsnm{font:800 13px Galmuri11,system-ui,sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vsc.me .vsnm{color:#ffd23f}
.vstt{font:700 10px Galmuri11,system-ui,sans-serif;color:#ffe08a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.9}
.vslv{flex:none;width:28px;height:30px;border-radius:5px;background:linear-gradient(180deg,#ffe066,#e69a00);border:2px solid #fff3c4;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;color:#3a2200;transform:skewX(4deg)}
.vslv small{font:700 8px Galmuri11,system-ui,sans-serif}.vslv b{font:800 12px Galmuri11,system-ui,sans-serif}
.vsvs{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%) rotate(-8deg);font:900 54px Galmuri11,system-ui,sans-serif;color:#fff;text-shadow:4px 4px 0 #000,-2px -2px 0 #000,0 0 18px #ff5a7a;pointer-events:none;animation:vsPop .5s .3s both}
@keyframes vsPop{from{transform:translate(-50%,-50%) scale(3) rotate(-8deg);opacity:0}}
.vscd{position:absolute;right:calc(14px + var(--sr,0px));bottom:calc(10px + var(--sb,0px));display:flex;align-items:flex-end;gap:6px;color:#fff;font:800 14px Galmuri11,system-ui,sans-serif;text-align:right;text-shadow:2px 2px 0 #000}
.vscd b{font:900 64px/0.9 Galmuri11,system-ui,sans-serif;text-shadow:4px 4px 0 #000;display:inline-block}
.vscd b.pop{animation:vsNum .35s ease-out}
@keyframes vsNum{from{transform:scale(1.8)}}
.vstip{position:absolute;left:12px;bottom:calc(12px + var(--sb,0px));font:700 11px Galmuri11,system-ui,sans-serif;color:rgba(255,255,255,.55)}
.tier{display:inline-block;font:800 9px Galmuri11,system-ui,sans-serif;padding:1px 5px;border-radius:4px;vertical-align:middle;color:#10121e}
.tier.t0{background:#b8c4d4}.tier.t1{background:#4fa8ff;color:#fff}.tier.t2{background:linear-gradient(90deg,#c46aff,#8a3ad8);color:#fff}.tier.t3{background:linear-gradient(90deg,#ffe066,#ffb020,#ff7a1a);background-size:200% 100%;animation:tierL 2s linear infinite}
.tier.lim{background:#ff4d6d;color:#fff}
@keyframes tierL{to{background-position:200% 0}}
.shit.lock img{filter:grayscale(.85) brightness(.7)}.shit.lock b{opacity:.85}
.shhow{flex:none;max-width:120px;font:700 10px Galmuri11,system-ui,sans-serif;color:#bfe6ff;text-align:right;line-height:1.35}
.skev{font:700 10px Galmuri11,system-ui,sans-serif;color:#e8d0ff;margin-top:3px}.skbar{height:5px;background:rgba(0,0,0,.4);border-radius:3px;margin-top:3px;overflow:hidden}.skbar i{display:block;height:100%;background:linear-gradient(90deg,#c46aff,#ffd23f)}
.pshd{display:flex;justify-content:space-between;align-items:center;background:linear-gradient(90deg,#2a4a8a,#5a3a9a);border-radius:8px;padding:8px 10px;border:2px solid #9fd4ff}
.pshd b{font:800 16px Galmuri11,system-ui,sans-serif;color:#fff;display:block}.pshd small{font:700 11px Galmuri11,system-ui,sans-serif;color:#cfe6ff}
.pslv{font:800 13px Galmuri11,system-ui,sans-serif;color:#ffe08a;text-align:right}.pslv b{display:inline;font-size:26px}
.psxp{position:relative;height:16px;background:#14162c;border-radius:8px;margin:6px 0;overflow:hidden;border:2px solid #2e3350}.psxp i{display:block;height:100%;background:linear-gradient(90deg,#5fd3ff,#c46aff)}
.psxp span{position:absolute;inset:0;text-align:center;font:700 10px/12px Galmuri11,system-ui,sans-serif;color:#fff;text-shadow:0 1px 0 #000}
.pssd{font:700 12px Galmuri11,system-ui,sans-serif;color:#dfeaff;margin-bottom:6px}.pssd b{color:#bfe6ff}.pssd small{opacity:.75;font-size:10px}
.pslist{display:flex;flex-direction:column;gap:4px;margin:6px 0}
.psrow{display:grid;grid-template-columns:30px 1fr 1fr;gap:4px;align-items:stretch;opacity:.6}.psrow.on{opacity:1}.psrow.nx{opacity:.9}
.psrow.ph2{opacity:1;font:700 11px Galmuri11,system-ui,sans-serif;color:#cfd6ff;text-align:center}
.psl{display:flex;align-items:center;justify-content:center;font:800 13px Galmuri11,system-ui,sans-serif;color:#ffe08a;background:#14162c;border-radius:6px}
.psrow.nx .psl{outline:2px solid #ffd23f}
.pscell{position:relative;background:rgba(255,255,255,.06);border:2px solid #2e3350;border-radius:6px;padding:3px}.pscell.pr{background:rgba(196,106,255,.12);border-color:#5a3a9a}
.psrow.on .pscell:not(.got){border-color:#ffd23f}.pscell.got{opacity:.55}
.pscell em{position:absolute;right:3px;top:2px;font:700 9px Galmuri11,system-ui,sans-serif;color:#7fe07f;font-style:normal}.pscell em.lkm{color:#fff}
.psrw{display:flex;align-items:center;gap:4px;min-width:0}.psrw img{width:30px;height:30px;image-rendering:pixelated;flex:none}.psrw.lk{filter:saturate(.5)}
.psrw b{display:block;font:700 10.5px Galmuri11,system-ui,sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.psrw small{font:700 9px Galmuri11,system-ui,sans-serif;color:#cfd6ff}.psrw>div{min-width:0}
.psic{flex:none;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font:900 18px Galmuri11,system-ui,sans-serif;font-style:normal;background:rgba(0,0,0,.25);border-radius:6px}
.psprem{font:800 11px Galmuri11,system-ui,sans-serif;padding:6px 10px;border-radius:6px;background:linear-gradient(90deg,#c46aff,#ffd23f);color:#20102e}
#celCv{position:absolute;inset:0;width:100%;height:100%;z-index:80;pointer-events:none}
.vsc.sk2{box-shadow:0 6px 0 rgba(0,0,0,.45),0 0 0 2px #0a0818,0 0 0 5px #c46aff,0 0 22px #c46aff}
.vsc.sk3{box-shadow:0 6px 0 rgba(0,0,0,.45),0 0 0 2px #0a0818,0 0 0 5px #ffd23f,0 0 28px #ffb020;animation:vsCard .45s cubic-bezier(.2,1.4,.4,1) both,vsSkL 1.4s ease-in-out infinite}
@keyframes vsSkL{50%{box-shadow:0 6px 0 rgba(0,0,0,.45),0 0 0 2px #0a0818,0 0 0 5px #fff6c0,0 0 40px #ffd23f}}
.vssk{position:absolute;top:26%;left:0;right:0;text-align:center;font:800 9px Galmuri11,system-ui,sans-serif;color:#fff6c0;text-shadow:0 1px 0 #000;transform:skewX(4deg);z-index:1}
.vsc.sk2 .vssk{color:#f0c8ff}
.bktop{font:700 13px Galmuri11,system-ui,sans-serif;color:#fff;margin:6px 0}.bktop b{color:#ffd23f;font-size:18px}.bktop small{display:block;font-size:10px;opacity:.8;margin-top:3px}
.bkdet{background:rgba(255,255,255,.06);border:2px solid #2e3350;border-radius:8px;padding:8px;margin:6px 0;display:flex;flex-direction:column;gap:3px}
.bkdet.t1{border-color:#4fa8ff}.bkdet.t2{border-color:#c46aff}.bkdet.t3{border-color:#ffb020;box-shadow:0 0 12px rgba(255,176,32,.4)}
.bkdet b{font:800 14px Galmuri11,system-ui,sans-serif;color:#fff}.bkdet small{font:700 11px Galmuri11,system-ui,sans-serif;color:#cfd6ff}.bkdet .bkok{color:#7fe07f}.bkdet .bkno{color:#bfe6ff}
.bkst{display:flex;justify-content:center;gap:8px}.bkst div{display:flex;flex-direction:column;align-items:center;opacity:.55}.bkst div.on{opacity:1}.bkst img{width:64px;height:64px;image-rendering:pixelated;background:rgba(0,0,0,.25);border-radius:8px}
.bksec{margin:8px 0}.bkh{font:800 12px Galmuri11,system-ui,sans-serif;color:#fff;margin-bottom:4px}.bkh small{font-size:10px;color:#ffe08a;margin-left:4px}
.bkgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:4px}
.bkc{display:flex;flex-direction:column;align-items:center;background:rgba(0,0,0,.25);border:2px solid #2e3350;border-radius:6px;padding:2px;cursor:pointer;color:#fff}
.bkc img{width:52px;height:52px;image-rendering:pixelated;filter:brightness(0) opacity(.35)}.bkc.on img{filter:none}.bkc small{font:700 9px Galmuri11,system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.bkc:not(.on) small{opacity:.5}.bkc.sel{border-color:#ffd23f}
.cpb{position:relative;overflow:hidden}.cpb.r1,.cpb.r2,.cpb.r3,.cpb.r4,.cpb.r5,.cpb.r6,.cpb.r7{border-radius:5px}
.cpb.r1::after,.cpb.r2::after,.cpb.r3::after,.cpb.r4::after,.cpb.r5::after,.cpb.r6::after,.cpb.r7::after{content:'';position:absolute;top:0;bottom:0;width:30%;left:-40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent);animation:cpShine 2.4s linear infinite}
@keyframes cpShine{to{left:120%}}
.cpb.r1{background:linear-gradient(180deg,#e9eef6,#a3adbb 55%,#7d8794)!important;color:#fff!important;text-shadow:0 1px 0 #5a6270}
.cpb.r2{background:linear-gradient(180deg,#fff3a8,#e6b400 55%,#a87a00)!important;color:#fff8d0!important;text-shadow:0 1px 0 #7a5600;box-shadow:0 0 6px rgba(255,210,60,.8)}
.cpb.r2::before{content:'★ ';color:#fffbe0}
.cpb.r3{background:linear-gradient(135deg,#bff6ff,#2fb8e6 50%,#1460b0)!important;color:#fff!important;box-shadow:0 0 8px rgba(90,220,255,.9),inset 0 0 0 1px rgba(255,255,255,.7);text-shadow:0 1px 0 #0a3a70}
.cpb.r3::before{content:'◆ ';color:#e8fbff}
.cpb.r4{background:linear-gradient(135deg,#f0b8ff,#9a3ad8 50%,#4a1680)!important;color:#fff!important;animation:cpAura 1.8s ease-in-out infinite;text-shadow:0 1px 0 #2a0850}
.cpb.r4::before{content:'✦ ';color:#ffe6ff}
@keyframes cpAura{0%,100%{box-shadow:0 0 6px rgba(190,90,255,.6)}50%{box-shadow:0 0 16px rgba(220,120,255,1)}}
.cpb.r5{background:linear-gradient(0deg,#ffe066,#ff7a1a 45%,#c41e10)!important;background-size:100% 200%!important;color:#fff!important;animation:cpFire .8s ease-in-out infinite alternate;text-shadow:0 0 3px #7a0a00,0 1px 0 #5a0000}
.cpb.r5::before{content:'🔥';margin-right:2px}
@keyframes cpFire{from{box-shadow:0 0 8px rgba(255,110,30,.8),0 -2px 8px rgba(255,200,60,.5)}to{box-shadow:0 0 16px rgba(255,80,20,1),0 -4px 12px rgba(255,220,80,.8)}}
.cpb.r6{background:linear-gradient(180deg,#ff4d6d,#8a0a28 60%,#3a0412)!important;color:#ffe8a0!important;border:1.5px solid #ffd23f;box-shadow:0 0 12px rgba(255,40,80,.9);text-shadow:0 1px 0 #000}
.cpb.r6::before{content:'♛ ';color:#ffd23f}
.cpb.r7{background:linear-gradient(90deg,#ff4d5e,#ff9a2a,#ffe14a,#5fd36a,#4f8dff,#9a5ad8,#ff4d5e)!important;background-size:300% 100%!important;color:#fff!important;border:1.5px solid #ffd23f;animation:cpRain 3s linear infinite,cpGlow 1.6s ease-in-out infinite;text-shadow:0 0 3px #000,0 1px 0 #000}
.cpb.r7::before{content:'♛ ';color:#ffd23f}
@keyframes cpRain{to{background-position:300% 0}}@keyframes cpGlow{0%,100%{box-shadow:0 0 8px #fff,0 0 14px #ff6ad5}50%{box-shadow:0 0 14px #fff,0 0 24px #6ad5ff}}
.cppromo{text-align:center;margin:2px 0 8px;padding:8px;border-radius:10px;background:linear-gradient(90deg,#ff3d5a,#ffb02e,#ff3d5a);background-size:200% 100%;animation:cpRain 2s linear infinite;color:#fff;font-weight:900;font-size:22px;letter-spacing:4px;text-shadow:0 2px 0 #7a0010;box-shadow:0 0 18px rgba(255,80,60,.8)}.cppromo small{display:block;font-size:12px;letter-spacing:0;font-weight:700;opacity:.95}
.cpb{display:inline-block;padding:1px 6px;border-radius:4px;font-weight:800;font-size:11px;line-height:16px;vertical-align:middle}.cpb.big{font-size:15px;padding:6px 10px;line-height:20px}
.cpme{display:flex;gap:10px;align-items:center;margin:4px 0 8px}.cpbar{height:9px;background:rgba(255,255,255,.15);border-radius:5px;overflow:hidden;margin-top:4px}.cpbar i{display:block;height:100%;background:linear-gradient(90deg,#7dff8a,#ffd23f)}.cpsm{font-size:12px;opacity:.9;margin:3px 0}.cpup{text-align:center;padding:6px 0}
</style>'''
EXTRA=EXTRA.replace('</style>',open('refine.css').read()+'</style>')
HTML=r'''<div id="app" class="intitle">
<canvas id="bg"></canvas><canvas id="c"></canvas><canvas id="ov"></canvas>
<div id="hud" class="glass"><div class="nm"><span id="hNick">모찌</span><span class="gold" id="hPlace">모찌 광장</span></div><div class="hcoin" id="hCoin">코인 0</div><div class="hxp"><i id="hXp"></i></div></div>
<div id="topb"><button class="ib glass" id="bMenu" aria-label="메뉴"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>
<div id="menuDrop"></div>
<div id="netBar"><button class="nb glass" id="bOnline"><i></i><span id="onTxt">연결 중…</span></button><button class="nb glass" id="bChat" aria-label="채팅"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg><span>채팅</span></button><button class="nb glass" id="bBook"><span>수첩</span></button><button class="nb glass" id="bFr"><span>친구</span><b id="frDot"></b></button><button class="nb glass" id="bEmo"><span>이모티콘</span></button></div>
<div id="notice" class="glass"></div><div id="evBar" class="glass"></div><div id="evBig"></div><div id="emoPop" class="glass"></div>
<div id="wake" class="glass"><i></i><span>서버를 깨우는 중이에요… 처음엔 30초~1분 걸릴 수 있어요<small></small></span></div>
<div id="tut"><div id="tutRing"></div><div id="tutBox" class="glass"><small id="tutN"></small><b id="tutT"></b><p id="tutP"></p><div class="btns"><button class="pb" id="tutSkip">안내 끝내기</button><button class="pb main" id="tutNext">다음</button></div></div></div>
<div id="chatLog"></div><button id="gChat" aria-label="채팅"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg></button>
<form id="chatForm" class="glass" autocomplete="off"><input id="chatIn" class="tin" maxlength="80" placeholder="메시지를 입력하세요" enterkeyhint="send"><button class="pb main" type="submit">보내기</button></form>
<div id="joy"><div id="knob"></div></div>
<div id="acts">
  <button class="cb" id="bTalk"><span>입장</span></button>
  <button class="cb" id="bDash"><svg viewBox="0 0 24 24"><path d="M3 7h11M1 12h15M4 17h10" stroke="#bff6ff" stroke-width="2.6" stroke-linecap="round"/><path d="M15 5l6 7-6 7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg><span>대시</span></button>
</div>
<div id="hint" class="glass">이동 WASD·방향키 · 대시 Shift · 들어가기 Space/E · 채팅 Enter · 메뉴 Esc</div>
<div id="toast"></div>
<button id="vcPTT" aria-label="누르고 말하기" style="display:none!important"><span>🎤</span><small>누르고 말하기</small></button><div id="vcTalk"></div>
<div id="c3"><canvas id="c3gl"></canvas><canvas id="c3ov"></canvas>
  <div id="c3Card" class="glass"><div class="row"><b id="c3Wave">첫 웨이브 준비</b><span id="c3Timer"></span></div><div class="bar"><i id="c3Core" class="hp" style="width:100%"></i><span id="c3CoreT"></span></div><button class="pb main" id="c3Skip">바로 시작 ▶</button></div>
  <div id="c3Info"></div>
  <div class="c3tr"><button class="nb glass" id="c3View">1인칭</button><button class="nb glass" id="c3Shop">상점</button><button class="nb glass" id="c3Exit">나가기</button></div>
  <div id="c3Inv"></div>
  <div class="c3btns"><button class="cb" id="c3Jump"><span>점프</span></button></div>
</div>
<div id="bgz"><canvas id="bgGl"></canvas><canvas id="bgOv"></canvas><div class="bgtr"><button class="nb glass" id="bgExit">나가기</button><button class="nb glass" id="bgMapB">지도</button></div><div id="bgSlots"></div><div id="bgPr"></div><div id="bgPick"></div><div id="bgHealC"></div><div id="bgBtns"><button id="bgFire">발사</button><button id="bgAds">조준</button><button id="bgRel">장전</button><button id="bgJump">점프</button><button id="bgCrouch">앉기</button><button id="bgHeal">회복</button><button id="bgNade">수류탄</button></div><button id="bgDrop">뛰어내리기</button></div>
<div id="ob"><canvas id="obGl"></canvas><canvas id="obOv"></canvas>
  <div id="obCard" class="glass"><b id="obDay">1일째</b><span id="obPh"></span><small id="obWho"></small></div>
  <div class="c3tr obtr"><button class="nb glass" id="obView">1인칭</button><button class="nb glass" id="obGm" style="display:none">크리에이티브</button><button class="nb glass" id="obBag">가방</button><button class="nb glass" id="obSrv">서버 열기</button><button class="nb glass" id="obExit">나가기</button></div>
  <div id="obInv"></div>
  <div id="obStat"></div>
  <div class="c3btns obbtns"><button class="cb" id="obJump"><span>점프</span></button><button class="cb" id="obRun"><span>달리기</span></button><button class="cb" id="obSneak"><span>웅크리기</span></button><button class="cb" id="obEB"><span>건축</span><b id="obEBm">끔</b></button><button class="cb" id="obDash"><span>대시</span></button></div>
  <div id="obDead"><h2>쓰러졌어요!</h2><p id="obDeadWhy"></p><small id="obDeadInfo"></small><button class="pb main" id="obReborn">다시 태어나기</button><button class="pb" id="obDeadExit">광장으로</button></div>
</div>
<div id="kart"><canvas id="ktGl"></canvas><canvas id="ktCv"></canvas>
  <button class="nb glass" id="ktExit">나가기</button><button class="nb glass" id="ktSel">◀ 코스 선택</button>
  <button class="kb" id="ktL"><span>◀</span></button><button class="kb" id="ktR"><span>▶</span></button>
  <button class="kb" id="ktBrake"><span>브레이크</span></button><button class="kb" id="ktDrift"><span>드리프트</span></button><button class="kb" id="ktBoost"><span>부스터</span><b>0</b></button><button class="kb" id="ktItem"><span>아이템</span></button>
  <div id="ktSpec" class="glass specbar"><span id="ktSpecN">관전 중</span><button class="pb" id="ktSpecNext">다른 사람 ▶</button><button class="pb" id="ktSpecOut">나가기</button></div>
</div>
<div id="race"><canvas id="rcCv"></canvas>
  <button class="nb glass" id="rcExit">나가기</button>
  <div class="rcbtns"><button class="cb" id="rcDash"><span>대시</span></button></div>
</div>
<div id="tag"><canvas id="tgCv"></canvas>
  <button class="nb glass" id="tgExit">나가기</button>
  <div class="rcbtns"><button class="cb" id="tgDash"><span>대시</span></button><button class="cb" id="tgTrap"><span>덫</span></button></div>
</div>
<div id="jump"><canvas id="jtCv"></canvas>
  <button class="nb glass" id="jtExit">나가기</button>
  <div class="rcbtns" style="width:110px;height:110px"><button class="cb" id="jtJump"><span>점프</span></button><button class="cb" id="jtItem"><span>아이템</span></button></div>
  <div id="jtSpec" class="glass specbar"><span>관전 중</span><button class="pb" id="jtSpecNext">다른 사람 ▶</button></div>
</div>
<div id="hideg" class="g2box"><canvas id="hkCv"></canvas><canvas id="hkUi"></canvas><button class="nb glass g2exit" id="hkExit">나가기</button><button id="hsUn" class="g2b"><span>해제</span></button><button id="hsTf" class="g2b"><span>변신</span></button><button id="hsAtk" class="g2b"><span>칼</span></button>
  <div id="hsSpec" class="glass specbar"><span id="hsSpecN">관전 중</span><button class="pb" id="hsSpecNext">다른 사람 ▶</button></div></div>
<div id="wordg" class="g2box"><canvas id="wdCv"></canvas><button class="nb glass g2exit" id="wdExit">나가기</button>
  <div id="wdSide" class="glass"><div id="wdLog"></div><div id="wdAct"></div><form id="wdForm" autocomplete="off"><input id="wdIn" maxlength="16" placeholder="단어" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="pb main" type="submit">보내기</button></form></div></div>
<div id="tetrisg" class="g2box"><canvas id="ttCv"></canvas><button class="nb glass g2exit" id="ttExit">나가기</button><div id="ttLB"><button class="ttB" id="ttL">◀</button><button class="ttB" id="ttR">▶</button><button class="ttB" id="ttD">▼</button></div><div id="ttRB"><button class="ttB sm" id="ttHold">보관</button><button class="ttB" id="ttRot">⟳</button><button class="ttB big" id="ttDrop">⤓</button></div></div>
<div id="wallg" class="g2box"><canvas id="wlCv"></canvas><button class="nb glass g2exit" id="wlExit">나가기</button><button class="wlA" id="wlL">◀</button><button class="wlA" id="wlR">▶</button><div id="wlBtns"><button data-sh="tall"><i style="width:14px;height:30px"></i>길쭉</button><button data-sh="round" class="on"><i style="width:24px;height:22px"></i>동글</button><button data-sh="flat"><i style="width:36px;height:12px"></i>납작</button><button data-sh="tiny"><i style="width:12px;height:11px"></i>꼬마</button></div></div>
<div id="duel" class="g2box"><canvas id="duCv"></canvas><button class="nb glass g2exit" id="duExit">나가기</button><button id="duPar"><span>막기</span></button><button id="duAtk"><span>공격</span></button></div>
<div id="timestop"><canvas id="tsCv"></canvas><button class="nb glass" id="tsExit">나가기</button><button id="tsBtn"><span>시작</span></button></div>
<div id="balloon"><canvas id="blCv"></canvas><button class="nb glass" id="blExit">나가기</button><button id="blThrow"><span>던지기</span></button></div>
<div id="curl"><canvas id="ulCv"></canvas>
  <button class="nb glass" id="ulExit">나가기</button>
  <button class="ulb" id="ulL"><span>◀</span></button><button class="ulb" id="ulR"><span>▶</span></button>
  <button class="ulb" id="ulSpin"><span>회전 없음</span></button><button class="ulb" id="ulMain"><span>꾹 눌러 던지기</span></button>
</div>
<div id="rhythm"><canvas id="rmCv"></canvas>
  <button class="nb glass" id="rmPrev">◀ 이전</button><button class="nb glass" id="rmExit">나가기</button>
  <div id="rmSel"></div>
  <div id="rmPads"><button data-l="0"></button><button data-l="1"></button><button data-l="2"></button><button data-l="3"></button></div>
</div>
<div id="panel"></div>
<button class="nb glass" id="gTools" type="button">메뉴</button>
<div id="title">
  <div class="tcard glass">
    <h1 class="logo"><span>모찌</span> 미니게임</h1>
    <p class="sub">친구와 함께하는 모찌 광장</p>
    <canvas id="tparade" width="160" height="44"></canvas>
    <div id="tStatus" class="tstat">로그인 확인 중…</div>
    <div id="tLogin" class="tsign" hidden>
      <input id="tEmail" class="tin" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="16" placeholder="아이디 (한글 2~10자 · 영문·숫자 4~16자)">
      <input id="tPw" class="tin" type="password" autocomplete="current-password" placeholder="비밀번호 (4자 이상)">
      <div class="tnote" style="color:#a7b0ca;margin:8px 0 0">비밀번호를 잊으면 찾을 수 없으니 꼭 기억해 두세요</div>
    </div>
    <div id="tSign" class="tsign" hidden>
      <div class="tnote">게임에서 보일 닉네임을 정해 주세요.</div>
      <input id="tNick" class="tin" maxlength="10" placeholder="닉네임 (2~10자)">
    </div>
    <button class="pb main tbig" id="tStart" disabled>게임 시작하기</button>
    <button class="pb tguest" id="tJoin" hidden>회원가입</button>
    <button class="pb tguest" id="tGuest" hidden>게스트로 시작</button>
    <button class="tlink" id="tOut" type="button" hidden>다른 계정으로 로그인</button>
    <div class="tfoot">Enter 키로도 시작할 수 있어요</div>
  </div>
</div>
</div>'''
head=open('head.js').read();lib=open('lib.js').read();main=open('main.js').read()+open('vox.js').read()+open('music.js').read()+open('kart.js').read()+open('tag.js').read()+open('jump.js').read()+open('rhythm.js').read()+open('balloon.js').read()+open('lobby.js').read()+open('duel.js').read()+open('wall.js').read()+open('comp.js').read()+open('vs.js').read()+open('pass.js').read()+open('tetris.js').read()+open('hide.js').read()+open('word.js').read()+open('bg1.js').read()+open('bg2.js').read()+open('bg3.js').read()+open('bg4.js').read()+open('bgai.js').read()+open('bgpr.js').read()+open('bg5.js').read()+open('bg7.js').read()+open('bg6.js').read()+open('social.js').read()+open('voice.js').read()+open('setup.js').read()+open('oneblock.js').read().replace('/*@OBX_DATA@*/',open('obx_data.js').read()).replace('/*@OBX_LOGIC@*/',open('obx_logic.js').read()+open('obx_more.js').read()+open('obx_red.js').read()+open('obx_world.js').read()+open('obx_ice.js').read()+open('obx_vil.js').read())
# convert static svg icons to pixel at start
main+="\ndocument.querySelectorAll('#topb svg,#bDash svg,#netBar svg').forEach(e=>{e.outerHTML=pxIcon(e.outerHTML,e.closest('#bDash')?18:16)});\n"
import hashlib as _h
BID=_h.sha1((head+lib+main+HTML).encode()).hexdigest()[:12]
doc=f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="theme-color" content="#151a2b">
<title>모찌 미니게임</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css">
{base}
{EXTRA}
</head>
<body>
{HTML}
<script>window.__build="{BID}";</script>
<script>
{{
{head}
{lib}
{main}
}}
</script>
</body>
</html>
'''
open('index.html','w').write(doc)
import re as _r
open('/tmp/p.js','w').write(_r.search(r'<script>\n(\{.*)</script>',doc,_r.S).group(1))
print('built',len(doc))
