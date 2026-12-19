'use strict';
// =====================================================================
//  모찌 파티 — 친구와 함께하는 협동 미니게임 모음 (단일 HTML 파일)
//
//  [미니게임 추가 방법]
//  아래 GAMES 에 항목 하나를 추가하면 광장에 문이 생기고, 대기실·준비·결과·보상·
//  온라인 동기화(방장이 진행)가 자동으로 붙어요. 필요한 함수:
//    arena   : 경기장 크기/색
//    start(st,X)      : 판 시작 (방장만 실행)
//    update(st,dt,X)  : 매 프레임 진행 (방장만 실행) — X.players, X.end(win,msg), X.fx(), X.banner()
//    draw(st,R)       : 그리기 (모든 사람)
//    hud(st)          : 위쪽 상태 글자
//    reward(st)       : 끝났을 때 받는 코인
//  콘솔에서 window.MochiParty 로 접근할 수 있어요.
// =====================================================================
// ===== 독립 웹사이트용 서버 설정 (Firebase) — 설정값을 넣으면 웹사이트에서 온라인이 켜져요 =====
const FIREBASE_CONFIG=/*FIREBASE_CONFIG*/null/*END*/;
// ===== Render 서버 주소 — 예: 'https://mochi.onrender.com' (Render 주소로 열면 비워 둬도 자동으로 연결돼요) =====
const SERVER_URL=/*SERVER_URL*/'https://mochi-g1l3.onrender.com'/*END*/;
const CFG={PX:2,TILE:32,SPEED:190,DASH_MUL:3.2,DASH_TIME:.16,DASH_CD:1,CHAR_SCALE:1.35,SAVE_KEY:'mochi_party_v1',
 LATEST_URL:'https://claude.ai/artifact/C7pFCTdzAfhk9dvhq3UYYK'};
const TILE=CFG.TILE;
const G={labels:[],systems:[],ev:{},paused:false,fade:0,scene:'plaza',started:false,settings:{orient:'auto',nick:''}};
// 화질: 낮음이면 화면을 덜 세밀하게 그려서 가벼워요
G.dpr=m=>G.settings&&G.settings.gq==='low'?1:Math.min(devicePixelRatio||1,m||2);
// 진동 (지원하는 폰에서만)
G.vib=ms=>{try{if(G.settings.vib!==0&&navigator.vibrate)navigator.vibrate(ms)}catch(e){}};
// 효과음 크기: 모든 소리 장치에 볼륨 조절기를 붙여요 (배경 음악은 따로)
(()=>{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const list=[];
 function Wrapped(...a){const c=new AC(...a);try{const real=c.destination,g=c.createGain();g.gain.value=G.sfxVol();g.connect(real);Object.defineProperty(c,'destination',{get:()=>g});Object.defineProperty(c,'realDestination',{get:()=>real});list.push(g)}catch(e){}return c}
 Wrapped.prototype=AC.prototype;window.AudioContext=Wrapped;if(window.webkitAudioContext)window.webkitAudioContext=Wrapped;
 G.sfxVol=()=>{const v=G.settings&&G.settings.sv;return v==null?1:Math.max(0,Math.min(1,v/100))};G.applySfx=()=>{for(const g of list)g.gain.value=G.sfxVol()}})();
G.soc={me:null,withDance:(c,i,t,x,y,d)=>d(),draw(){},drawFloats(){},emoDraw(){},chatCommand(){},openBook(){}};
G.on=(n,f)=>(G.ev[n]=G.ev[n]||[]).push(f);
G.emit=(n,...a)=>(G.ev[n]||[]).forEach(f=>{try{f(...a)}catch(e){console.error(e)}});
window.MochiParty=G;
const $=id=>document.getElementById(id);
let atkHeld=false;
