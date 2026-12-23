// =====================================================================
//  원블록: 모찌 팁 책 (시작할 때 한 번 줘요) · 모루 고치기
// =====================================================================
IT('tip_book','모찌 팁 책','#ffcf5a');SL('tip_book',1,['book']);
for(const r of RCP)if(!r.h)prepR(r);
ITEM.tip_book.spr=x=>{x.fillStyle='#7a4a10';x.fillRect(2,1,12,14);x.fillStyle='#ffcf5a';x.fillRect(3,2,10,12);x.fillStyle='#fff4c8';x.fillRect(12,3,1,10);x.fillStyle='#7a4a10';x.fillRect(5,5,6,1);x.fillRect(5,7,6,1);x.fillRect(5,9,4,1);return true};
const TIP_MAT={plank:'판자',stone:'돌',iron:'철',crystal:'다이아몬드',gold:'금',leather:'가죽'};
function tipHTML(t){const H=s=>`<h4 style="margin:6px 0 2px;color:#7a4a10">${s}</h4>`,P=s=>`<p style="margin:2px 0">${s}</p>`;
 if(t==='w'){let s=H('칼 (한 번에 주는 피해)');
  TIERS.forEach(([tn,,,dur,mat],i)=>{const it=ITEM['sword'+(i+1)];s+=P(`<b>${tn} 칼</b> · 피해 ${it.dmg} · 내구도 ${dur} · 재료 ${TIP_MAT[mat]||mat} 2개 + 막대기 1개`)});
  s+=P('모양은 위에서부터 「재료·재료·막대기」를 세로로 놓아요');
  s+=H('도끼 · 곡괭이')+P(`도끼는 피해 ${TIERS.map((_,i)=>i+3).join('·')} (나무→다이아몬드). 칼보다 약하지만 나무도 잘 캐요.`);
  s+=H('활과 방패')+P('활은 화살을 쏴요 (멀리서 안전하게). 방패는 손에 들고 막으면 피해를 줄여요. 마법 「힘」이 있으면 화살이 더 세요.');
  s+=H('보스에게서 얻는 무기')+P('★ 별빛 검 (피해 14) — 여섯 섬 보스의 별조각을 모아 별 핵을 만들고 프리즘 군주를 물리치면 받아요.')+P('화염 지팡이 — 파이어 섬 도깨비를 처음 물리치면 받아요.');
  s+=H('어떤 무기가 좋을까요?')+P('초반엔 돌 칼, 철을 구하면 철 칼, 다이아몬드를 찾으면 다이아몬드 칼이에요. 마법 책상에서 「날카로움」을 붙이면 훨씬 세져요.');return s}
 if(t==='a'){let s=H('방어구 (방어 점수)');
  const tot=m=>ARM_P.reduce((a,[p])=>a+ITEM[p+'_'+m].def,0);
  for(const [m,mn] of [['leather','가죽'],['gold','금'],['iron','철'],['crystal','다이아몬드']])s+=P(`<b>${mn} 세트</b> · 네 개를 다 입으면 방어 ${tot(m)} · 내구도 ${ITEM['chest_'+m].dur}(갑옷)`);
  s+=H('만드는 법')+P(`재료 개수: ${ARM_P.map(([,pn,need])=>pn+' '+need[0]).join(' · ')}`);
  s+=P('투구·갑옷·바지·신발을 제작대에서 각각 만들고, 가방에서 들고 누르면 입어요.');
  s+=H('좋은 순서')+P('가죽(토끼·소) → 철(화로에 철 광석) → 다이아몬드. 금은 약하지만 마법이 잘 붙어요.');
  s+=H('섬 보스 갑옷')+P('섬 보스의 재료로 만든 갑옷(태양석·번개·불씨·정글·산호·달빛)은 같은 갑옷 4개를 입으면 그 섬의 공격을 막아 줘요. 2개면 절반만 막아요.');
  s+=P('★ 별빛 왕관 — 프리즘 군주를 이기면 받는 머리 방어구예요.');return s}
 if(t==='m'){let s=H('재료 얻는 법');
  s+=P('나무 → 판자·막대기 → 나무 곡괭이로 돌 → 돌 곡괭이로 철 광석 → 화로에서 구워 철 → 철 곡괭이로 다이아몬드.');
  s+=P('철 광석은 그냥 두면 안 돼요! 화로(돌 8개)에 땔감과 함께 넣어 구워요.');
  s+=H('마법')+P('마법 책상(책장을 둘레에 놓을수록 센 마법) · 낚시로 마법 책도 나와요.')
  +P('모루: 왼쪽에 장비, 가운데에 「같은 장비」나 「마법이 걸린 책」 · 책+책 · 재료(판자·돌·철·금·다이아몬드·가죽)로 고쳐요. 경험치 레벨을 써요.');
  s+=H('마법 종류')+P(Object.values(ENCH).map(e=>e.n+(e.max>1?' ~'+ROMAN[e.max]:'')).join(' · '));return s}
 let s=H('시작 팁');
 s+=P('1. 먼저 블록을 부숴 나무를 얻고 제작대를 만들어요.')+P('2. 곡괭이를 만들고 돌 → 철 순서로 올라가요.')+P('3. 밤에는 몬스터가 나와요. 칼과 갑옷을 준비해요.')+P('4. 배고프면 달릴 수 없어요. 닭·소·농사로 먹을 걸 모아요.');
 s+=H('섬 모험')+P('섬마다 보스가 있어요. 보스를 잡으면 별조각이 나와요 → 여섯 개를 모아 별 핵 → 프리즘 군주!')+P('「도감」 버튼으로 가 본 섬을 볼 수 있어요. 섬에 생기는 돌벽돌 포탈을 밟으면 가 본 섬으로 빨리 갈 수 있어요.');
 s+=H('이것도 알아 두세요')+P('웅크리기로 벽 끝에서 안 떨어져요 · 크리에이티브는 점프 두 번으로 날 수 있어요 · 팁 책을 잃어버리면 책 한 권으로 다시 만들 수 있어요.');return s}
function openTips(tab){const T=tab||'s',tabs=[['s','시작'],['w','무기'],['a','방어구'],['m','재료·마법']];
 openPanel('obtip','모찌 팁 책',`<div class="btns" style="flex-wrap:wrap">${tabs.map(([k,n])=>`<button class="pb${k===T?' on':''}" data-t="${k}">${n}</button>`).join('')}</div><div style="font-size:13px;line-height:1.5;max-height:55vh;overflow:auto">${tipHTML(T)}</div>`,()=>{for(const b of panel.querySelectorAll('[data-t]'))b.onclick=()=>openTips(b.dataset.t)})}
function tipTick(){if(!S||S.tipGiven||S.dead||S.dim!=='o')return;S.tipGiven=1;if(!S.slots.some(q=>q&&q.k==='tip_book')){addInv('tip_book',1);toast('📖 모찌 팁 책을 받았어요! 손에 들고 누르면 열려요')}}
