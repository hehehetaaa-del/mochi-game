// =====================================================================
//  수정 동굴 · 모찌 단어 릴레이 — 키워드가 나오면 차례대로 그 키워드의 단어를 채팅으로 말해요!
//  5초 안에 못 말하면 펑! 탈락 · 이미 나온 단어는 안 돼요 · 마지막까지 남은 사람이 우승
//  혼자(컴퓨터 4명) · 2~8명 방 · 경쟁전에는 없어요
// =====================================================================
const Word=(()=>{
const TURN_T=5,READY_T=4,GRACE=.6;
const W=s=>s.split(' ');
const KW={
 '과일':W('사과 배 바나나 딸기 포도 수박 참외 복숭아 귤 오렌지 레몬 라임 키위 망고 파인애플 체리 자두 살구 감 곶감 홍시 단감 석류 무화과 블루베리 라즈베리 블랙베리 산딸기 크랜베리 아보카도 코코넛 멜론 메론 파파야 용과 리치 람부탄 두리안 한라봉 천혜향 레드향 유자 자몽 매실 앵두 오디 대추 모과 머루 다래 샤인머스캣 청포도 거봉 망고스틴 패션후르츠 구아바 금귤 낑깡 토마토 방울토마토 황도 백도 천도복숭아 탱자 대봉 아로니아'),
 '동물':W('강아지 개 고양이 토끼 사자 호랑이 코끼리 기린 원숭이 고릴라 침팬지 곰 판다 북극곰 반달가슴곰 여우 늑대 사슴 노루 고라니 다람쥐 청설모 햄스터 쥐 생쥐 소 젖소 황소 말 조랑말 돼지 멧돼지 양 염소 닭 병아리 오리 거위 펭귄 독수리 매 부엉이 올빼미 참새 비둘기 까치 까마귀 앵무새 공작 타조 플라밍고 홍학 하마 코뿔소 얼룩말 캥거루 코알라 나무늘보 너구리 수달 고슴도치 두더지 박쥐 낙타 하이에나 치타 표범 재규어 퓨마 악어 거북이 거북 뱀 도마뱀 개구리 두꺼비 카멜레온 이구아나 고래 돌고래 상어 물개 바다표범 바다사자 미어캣 알파카 라마 스컹크 개미핥기 백조 학 두루미 갈매기 제비 꿩 칠면조 송아지 망아지 오소리 족제비 들소 버팔로 순록 기러기 딱따구리 벌새 팬더 레서판다 사막여우 코요테 오랑우탄 비버 페럿 친칠라 기니피그 물소 야크 사향소 들쥐 나비 벌 개미 잠자리 무당벌레 메뚜기 사마귀 거미 달팽이 지렁이'),
 '음식':W('김치 김밥 라면 떡볶이 비빔밥 불고기 갈비 삼겹살 치킨 피자 햄버거 스파게티 파스타 짜장면 자장면 짬뽕 탕수육 만두 순대 어묵 오뎅 튀김 냉면 칼국수 국수 우동 돈가스 돈까스 카레 초밥 스시 회 김치찌개 된장찌개 순두부찌개 부대찌개 떡국 미역국 삼계탕 감자탕 설렁탕 곰탕 갈비탕 잡채 볶음밥 김치볶음밥 오므라이스 주먹밥 샌드위치 토스트 핫도그 샐러드 스테이크 족발 보쌈 닭갈비 찜닭 쌀국수 타코 부리또 감자튀김 계란말이 계란찜 계란후라이 달걀말이 부침개 파전 김치전 떡 송편 비빔국수 쫄면 라볶이 짜파게티 마라탕 양꼬치 훠궈 덮밥 규동 라자냐 리조또 그라탕 수프 죽 누룽지 소시지 베이컨 햄 밥 빵 케이크 도넛 쿠키 아이스크림 팥빙수 빙수 호떡 붕어빵 와플 팬케이크 마카롱 젤리 초콜릿 사탕 과자 떡꼬치 닭강정 양념치킨 후라이드치킨 순살치킨 생선구이 고등어구이 육회 곱창 막창 제육볶음 오징어볶음 낙지볶음 콩나물국 북엇국 해장국 순댓국 수제비 잔치국수 물냉면 비빔냉면 짜글이 카츠 텐동 나베 돈부리'),
 '나라':W('한국 대한민국 북한 일본 중국 미국 캐나다 멕시코 브라질 아르헨티나 칠레 페루 콜롬비아 베네수엘라 우루과이 파라과이 볼리비아 에콰도르 영국 프랑스 독일 이탈리아 스페인 포르투갈 네덜란드 벨기에 스위스 오스트리아 스웨덴 노르웨이 덴마크 핀란드 아이슬란드 러시아 우크라이나 폴란드 체코 헝가리 그리스 튀르키예 터키 이집트 남아공 남아프리카공화국 케냐 나이지리아 모로코 알제리 튀니지 에티오피아 가나 카메룬 세네갈 인도 파키스탄 태국 베트남 필리핀 인도네시아 말레이시아 싱가포르 몽골 호주 오스트레일리아 뉴질랜드 사우디아라비아 사우디 이란 이라크 이스라엘 요르단 카타르 쿠웨이트 아랍에미리트 대만 캄보디아 라오스 미얀마 네팔 부탄 방글라데시 스리랑카 쿠바 자메이카 아일랜드 우즈베키스탄 카자흐스탄 루마니아 불가리아 세르비아 크로아티아 슬로바키아 슬로베니아 룩셈부르크 모나코 바티칸 몰타 키프로스 파나마 코스타리카 과테말라 온두라스 아이티 피지 브루나이 동티모르 마다가스카르 탄자니아 우간다 르완다 짐바브웨 잠비아 앙골라 콩고 수단 리비아 시리아 레바논 오만 예멘 바레인 아프가니스탄 조지아 아르메니아 아제르바이잔 벨라루스 리투아니아 라트비아 에스토니아'),
 '색깔':W('빨강 빨간색 빨강색 주황 주황색 노랑 노란색 노랑색 초록 초록색 녹색 파랑 파란색 파랑색 남색 보라 보라색 분홍 분홍색 핑크 핑크색 하양 흰색 하얀색 검정 검정색 검은색 까만색 회색 잿빛 갈색 밤색 베이지 베이지색 금색 황금색 은색 하늘색 연두 연두색 청록 청록색 민트 민트색 자주 자주색 살구색 카키 카키색 와인색 크림색 레몬색 형광색 연보라 진보라 연분홍 진분홍 다홍 다홍색 주홍 주홍색 군청색 코랄 아이보리 버건디 네이비 올리브색 청색 적색 황색 흑색 백색 자색 감색 고동색 벽돌색 겨자색 하양색 투명색 무지개색 에메랄드 에메랄드색 라벤더색 피치색 초코색 바다색 풀색 눈색'),
 '탈것':W('자동차 차 버스 택시 트럭 기차 지하철 전철 KTX 케이티엑스 고속열차 비행기 헬리콥터 헬기 배 요트 보트 잠수함 자전거 오토바이 킥보드 스쿠터 유모차 마차 썰매 로켓 우주선 열기구 케이블카 모노레일 트랙터 굴착기 포클레인 포크레인 덤프트럭 레미콘 지게차 구급차 앰뷸런스 소방차 경찰차 순찰차 견인차 캠핑카 리무진 행글라이더 패러글라이더 제트스키 카누 카약 뗏목 여객선 유람선 화물선 고속버스 마을버스 시내버스 전동킥보드 세그웨이 인력거 스케이트보드 인라인 롤러스케이트 트램 전차 탱크 장갑차 경운기 불도저 크레인 레커차 스포츠카 오픈카 승용차 택배차 우주왕복선 드론 글라이더 전투기 여객기 수상스키 바이크 외발자전거 삼륜차 버기카 카트 골프카트 낙타 말'),
 '직업':W('의사 간호사 약사 경찰 경찰관 소방관 선생님 교사 교수 요리사 셰프 가수 배우 화가 작가 소설가 시인 기자 아나운서 판사 검사 변호사 군인 조종사 파일럿 승무원 운전기사 택시기사 버스기사 농부 어부 목수 미용사 디자이너 프로그래머 개발자 과학자 연구원 우주비행사 건축가 회사원 은행원 공무원 대통령 사장 점원 제빵사 바리스타 수의사 치과의사 한의사 운동선수 축구선수 야구선수 농구선수 유튜버 크리에이터 마술사 사진작가 사진사 피아니스트 댄서 무용가 모델 성우 만화가 웹툰작가 엔지니어 정비사 택배기사 집배원 우체부 경비원 청소부 환경미화원 사육사 조련사 탐정 통역사 번역가 상담사 코치 감독 PD 피디 아이돌 가이드 비서 회계사 세무사 외교관 국회의원 시장 소방대원 해녀 광부 어부 제과사 플로리스트 네일아티스트 메이크업아티스트 헤어디자이너 영양사 물리치료사 사서 큐레이터 게이머 프로게이머 성악가 지휘자 작곡가 연주자 개그맨 코미디언 MC 엠씨 스튜어디스 선장 항해사 기관사 경호원 보안관 대장장이 도예가 조각가 일러스트레이터 애니메이터 요가강사 트레이너 심판'),
 '운동':W('축구 야구 농구 배구 탁구 테니스 배드민턴 골프 수영 볼링 당구 스키 스노보드 스케이트 피겨 피겨스케이팅 쇼트트랙 스피드스케이팅 아이스하키 하키 필드하키 럭비 미식축구 핸드볼 태권도 유도 검도 합기도 주짓수 레슬링 복싱 권투 킥복싱 씨름 마라톤 달리기 육상 줄넘기 체조 리듬체조 기계체조 요가 필라테스 등산 클라이밍 암벽등반 사이클 승마 펜싱 양궁 사격 서핑 컬링 봅슬레이 스켈레톤 루지 피구 발야구 족구 스쿼시 크리켓 수구 다이빙 역도 줄다리기 피클볼 풋살 소프트볼 비치발리볼 카누 조정 요트 트라이애슬론 철인3종 높이뛰기 멀리뛰기 장대높이뛰기 허들 원반던지기 창던지기 투포환 경보 이어달리기 계주 스노클링 스쿠버다이빙 패러글라이딩 번지점프 스카이다이빙 인라인스케이트 스케이트보드 줄타기 훌라후프 배구 세팍타크로 크로스핏 헬스 에어로빅 줌바 댄스 발레 팔씨름 공기놀이 제기차기 줄넘기'),
 '채소':W('당근 오이 감자 고구마 양파 대파 파 쪽파 마늘 배추 양배추 무 시금치 상추 깻잎 고추 청양고추 피망 파프리카 브로콜리 콜리플라워 가지 호박 애호박 단호박 늙은호박 버섯 표고버섯 느타리버섯 팽이버섯 새송이버섯 송이버섯 양송이 콩나물 숙주 숙주나물 옥수수 토마토 셀러리 샐러리 아스파라거스 미나리 쑥갓 부추 생강 연근 우엉 도라지 더덕 콩 완두콩 강낭콩 비트 케일 양상추 청경채 열무 순무 고사리 냉이 달래 쑥 두릅 취나물 시래기 우거지 브로컬리 비타민 로메인 루꼴라 바질 고수 파슬리 마 토란 죽순 오크라 아티초크 래디시 적양파 알배추 얼갈이 갓 근대 아욱 참나물 곰취 콩잎 호박잎 고구마줄기 풋고추 꽈리고추 오이고추 방울양배추 미니양배추 콜라비 돌나물 머위'),
 '학용품':W('연필 지우개 볼펜 샤프 샤프심 자 가위 풀 딱풀 공책 노트 필통 크레파스 크레용 색연필 사인펜 물감 붓 팔레트 스케치북 가방 책가방 책 교과서 칠판 분필 책상 의자 테이프 셀로판테이프 스카치테이프 스테이플러 호치키스 클립 형광펜 수첩 계산기 컴퍼스 각도기 삼각자 실내화 리코더 단소 줄넘기 사물함 명찰 일기장 연필깎이 포스트잇 매직 마커 네임펜 도화지 색종이 찰흙 지구본 파일 클리어파일 바인더 화이트 수정테이프 수정액 칼 커터칼 연습장 알림장 받아쓰기공책 그림일기 메모지 압정 자석 돋보기 줄자 실 바늘 크레파스 파스텔 수채화물감 포스터물감 아크릴물감 물통 앞치마 토시 실로폰 탬버린 캐스터네츠 연필꽂이 책받침 도시락 물병 신발주머니'),
 '몸':W('머리 머리카락 얼굴 눈 코 입 귀 눈썹 속눈썹 이마 볼 뺨 턱 입술 이 치아 이빨 혀 목 어깨 팔 팔꿈치 손 손가락 손톱 손목 손바닥 손등 엄지 검지 중지 약지 새끼손가락 가슴 배 배꼽 등 허리 엉덩이 다리 무릎 발 발가락 발톱 발목 발바닥 발뒤꿈치 뒤꿈치 허벅지 종아리 정강이 심장 폐 허파 위 간 콩팥 신장 장 대장 소장 뼈 피부 근육 뇌 콧구멍 보조개 눈동자 눈꺼풀 잇몸 턱수염 수염 겨드랑이 옆구리 갈비뼈 척추 두개골 쇄골 관절 혈관 피 혈액 땀 침 콧물 눈물 주먹 정수리 뒤통수 관자놀이 인중 콧등 귓불 목젖 명치 팔뚝 손금 지문'),
 '악기':W('피아노 기타 바이올린 첼로 비올라 콘트라베이스 더블베이스 하프 플루트 클라리넷 오보에 바순 색소폰 트럼펫 트롬본 호른 튜바 드럼 북 장구 꽹과리 징 가야금 거문고 해금 대금 소금 피리 단소 리코더 하모니카 실로폰 마림바 비브라폰 글로켄슈필 탬버린 캐스터네츠 트라이앵글 심벌즈 심벌 우쿨렐레 오카리나 아코디언 오르간 파이프오르간 신시사이저 키보드 베이스 베이스기타 일렉기타 통기타 칼림바 소고 젬베 봉고 콩가 마라카스 카혼 팀파니 큰북 작은북 실로폰 멜로디언 멜로디혼 나발 태평소 아쟁 비파 생황 편종 편경 목탁 백파이프 반도네온 만돌린 밴조 시타르 디저리두 핸드벨 차임벨 윈드차임 피콜로 코넷 유포니움 하프시코드 쳄발로 첼레스타 휘슬 호루라기'),
 '꽃':W('장미 해바라기 튤립 벚꽃 개나리 진달래 철쭉 무궁화 국화 백합 카네이션 코스모스 민들레 나팔꽃 안개꽃 라벤더 수국 연꽃 동백꽃 동백 매화 목련 봉숭아 봉선화 채송화 할미꽃 제비꽃 데이지 프리지아 프리지어 히아신스 수선화 아네모네 작약 모란 난초 난 팬지 아이리스 붓꽃 맨드라미 백일홍 금잔화 메리골드 라일락 아카시아 물망초 패랭이꽃 은방울꽃 접시꽃 분꽃 꽃잔디 유채꽃 유채 매발톱 금낭화 상사화 꽃무릇 능소화 배롱나무꽃 치자꽃 자스민 재스민 거베라 리시안셔스 칼라 스타티스 달리아 다알리아 글라디올러스 양귀비 엉겅퀴 클로버꽃 토끼풀 군자란 선인장꽃 베고니아 제라늄 피튜니아 페튜니아 시클라멘 포인세티아 아마릴리스 카라 수련 부용 해당화 찔레꽃 산수유 생강나무꽃 복숭아꽃 배꽃 사과꽃 살구꽃 앵초 노루귀 바람꽃 은방울 금계국 루피너스 알리움 스위트피 마거리트 캐모마일 로즈마리'),
 '바다 생물':W('고래 돌고래 상어 문어 오징어 낙지 쭈꾸미 주꾸미 꽃게 게 대게 킹크랩 새우 랍스터 랍스타 바닷가재 조개 굴 전복 소라 멍게 해삼 성게 불가사리 해파리 바다거북 거북이 물개 바다표범 바다사자 해마 가오리 참치 연어 고등어 꽁치 갈치 명태 동태 대구 광어 넙치 우럭 도미 참돔 복어 정어리 멸치 장어 붕장어 갯장어 미역 다시마 김 파래 톳 산호 말미잘 흰동가리 니모 범고래 향유고래 혹등고래 흰수염고래 대왕고래 귀상어 백상아리 고래상어 청새치 개복치 홍합 바지락 가리비 꼬막 키조개 소라게 집게 따개비 갯지렁이 해달 듀공 매너티 바다코끼리 펭귄 날치 아귀 삼치 방어 전갱이 학꽁치 쥐치 볼락 농어 숭어 전어 꼴뚜기 한치 갑오징어 대왕오징어 크릴 플랑크톤 바다뱀 곰치 쏠비감펭 쏨뱅이 망둥이 해초 미더덕 개불 우뭇가사리')};
const KEYS=Object.keys(KW);
const norm=s=>String(s||'').normalize('NFC').replace(/[\s.!?~,'"·]/g,'').toLowerCase();
const SET={};for(const k of KEYS)SET[k]=new Set(KW[k].map(norm));
const BODY=['#ffd9e8','#d9f0ff','#e8ffd9','#fff0c8','#eadcff','#ffe0c8','#d0fff4','#ffe6f7'];
const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f<>&"']/g,'').trim().slice(0,16);
let ac=null;const snd=(f,d,type)=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(40,f*.7),t+(d||.1));g.gain.setValueAtTime(.05*((G.settings.sv==null?100:G.settings.sv)/100),t);g.gain.exponentialRampToValueAtTime(.001,t+(d||.1));o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+(d||.1)+.02)}catch(e){}};
const now=()=>performance.now()/1000;
let running=false,S=null,raf=0,last=0,cv,cx,VW=0,VH=0,resShown=false,R=null,lastSig='',area={x:0,y:0,w:0,h:0},tickN=-1,fx=[];
const MP={seq:0,act:{},seen:{},sendT:0};
const me=()=>R?R.me:'me';
const nameOf=id=>S&&S.nm[id]||'모찌';
const isBot=id=>/^b\d$/.test(id);
const alive=()=>S.ord.filter(id=>!S.out.includes(id));
function sys(t){S.log.push(['',t,'sys',++S.cn]);S.log=S.log.slice(-40)}
// ---------------- 방장 진행 ----------------
function newGame(ids,names,looks,rng){const kw=KEYS[Math.floor(rng()*KEYS.length)];const st=Math.floor(rng()*ids.length);
 return{ord:[...ids.slice(st),...ids.slice(0,st)],nm:names,look:looks,kw,used:[],out:[],cur:null,ph:'wait',t:READY_T,log:[],cn:0,win:null,q:0,turns:0,bot:null,bad:null,boom:null,done:false}}
function pickKw(){const left=KEYS.filter(k=>k!==S.kw);S.kw=left[Math.floor(Math.random()*left.length)];S.used=[];sys(`새 키워드는 "${S.kw}"!`);S.kwT=now()}
function nextTurn(from){const al=alive();if(al.length<=1){S.win=al[0]||null;S.ph='end';S.t=0;S.cur=null;sys(S.win?`${nameOf(S.win)}님 우승!`:'끝!');snd(880,.4);MP.sendT=0;return}
 const i=S.ord.indexOf(from);let k=i;do{k=(k+1)%S.ord.length}while(S.out.includes(S.ord[k]));S.cur=S.ord[k];S.t=TURN_T;S.bot=null;S.turns++;MP.sendT=0;
 const left=KW[S.kw].filter(w=>!S.used.some(u=>norm(u[1])===norm(w))).length;if(left<8)pickKw()}
function say(id,text){if(S.ph!=='play'||S.cur!==id)return;const w=clean(text),n=norm(w);if(!n)return;
 if(!SET[S.kw].has(n)){S.bad=[id,w,'no',++S.cn];sys(`✗ ${nameOf(id)}: ${w} (키워드에 없는 단어)`);snd(200,.12,'square');MP.sendT=0;return}
 if(S.used.some(u=>norm(u[1])===n)){S.bad=[id,w,'dup',++S.cn];sys(`✗ ${nameOf(id)}: ${w} (이미 나왔어요)`);snd(200,.12,'square');MP.sendT=0;return}
 S.used.push([id,w]);S.log.push([id,w,'',++S.cn]);S.log=S.log.slice(-40);snd(700+Math.min(10,S.used.length)*30,.08);nextTurn(id)}
function boom(id){if(S.out.includes(id))return;S.out.push(id);S.boom=[id,++S.cn];sys(`💥 ${nameOf(id)}님 시간 초과! 탈락`);snd(90,.5,'sawtooth');if(G.vib&&id===me())G.vib([80,40,80]);nextTurn(id)}
function hostStep(dt){if(S.ph==='end')return;S.t-=dt;
 if(S.ph==='wait'){if(S.t<=0){S.ph='play';S.cur=S.ord[0];S.t=TURN_T;S.turns=1;sys(`키워드는 "${S.kw}"! ${nameOf(S.cur)}님부터 시작해요`);snd(660,.2);MP.sendT=0}return}
 const id=S.cur;
 if(isBot(id)){if(!S.bot){const fail=Math.random()<Math.min(.45,.03+S.turns*.012);S.bot={at:TURN_T-(fail?99:1.2+Math.random()*2.8),fail}}
  if(!S.bot.fail&&S.t<=S.bot.at){const pool=KW[S.kw].filter(w=>!S.used.some(u=>norm(u[1])===norm(w)));say(id,pool[Math.floor(Math.random()*pool.length)]);return}}
 const remote=R&&R.on&&id!==me()&&!isBot(id);if(S.t<=(remote?-GRACE:0))boom(id)}
// ---------------- 온라인 ----------------
function snap(){return{h:1,q:++S.q,ph:S.ph,t:Math.round(S.t*10)/10,or:S.ord,nm:S.nm,lk:S.look,kw:S.kw,us:S.used.slice(-60),out:S.out,cu:S.cur,lg:S.log.slice(-16),wn:S.win,bd:S.bad,bm:S.boom}}
function applySnap(a){if(!(a.q>(S.lq||0)))return;S.lq=a.q;const arr=v=>Array.isArray(v)?v:[],obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
 const kw=KW[a.kw]?a.kw:S.kw;if(kw!==S.kw)S.kwT=now();
 Object.assign(S,{ph:['wait','play','end'].includes(a.ph)?a.ph:'wait',t:+a.t||0,ord:arr(a.or).map(String).slice(0,8),kw,cur:a.cu?String(a.cu):null,win:a.wn?String(a.wn):null,
  used:arr(a.us).filter(Array.isArray).map(u=>[String(u[0]),clean(u[1])]),out:arr(a.out).map(String),bad:Array.isArray(a.bd)?[String(a.bd[0]),clean(a.bd[1]),String(a.bd[2]),a.bd[3]|0]:null,boom:Array.isArray(a.bm)?[String(a.bm[0]),a.bm[1]|0]:null});
 const nm=obj(a.nm);S.nm={};for(const k of S.ord)S.nm[k]=cleanNick(nm[k])||'모찌';const lk=obj(a.lk);S.look={};for(const k of S.ord){const l=obj(lk[k]);S.look[k]={sk:okSkin(l.sk),ac:okAcc(l.ac),b:/^#[0-9a-f]{6}$/i.test(l.b)?l.b:'#fff4e2'}}
 S.log=arr(a.lg).filter(Array.isArray).map(c=>[String(c[0]||''),String(c[1]||'').replace(/[\u0000-\u001f<>&]/g,'').slice(0,60),c[2]==='sys'?'sys':'',c[3]|0])}
function peer(p){const s=p.presence||{},a=s.wd;if(!a)return;
 if(R.host){const id=p.peer;if(!S.ord.includes(id))return;S.nm[id]=cleanNick(s.n)||'모찌';S.look[id]={sk:okSkin(s.sk),ac:okAcc(s.ac),b:'#fff4e2'};
  const seen=MP.seen[id]||(MP.seen[id]={}),v=a.w;if(Array.isArray(v)&&v[0]!==seen.w){seen.w=v[0];say(id,v[1])}}
 else if(p.peer===R.hostPeer&&a.h)applySnap(a)}
function left(id){if(R.host){if(!S.ord.includes(id)||S.out.includes(id))return;sys(`${nameOf(id)}님이 나갔어요`);const wasCur=S.cur===id;S.out.push(id);if(S.ph==='play'&&wasCur)nextTurn(id);else if(alive().length<=1&&S.ph!=='end')nextTurn(id);MP.sendT=0}
 else if(id===R.hostPeer&&S.ph!=='end')showDialog('단어 릴레이가 끝났어요','방장이 나갔어요.',[{label:'동굴로 돌아가기',main:true,fn:()=>stop()}])}
function act(v){if(!R.on||R.host){say(me(),v);return}MP.seq++;MP.act.w=[MP.seq,v];MP.sendT=0}
function netTick(dt){if(!R.on)return;MP.sendT-=dt;if(MP.sendT>0)return;MP.sendT=R.host?.2:.25;R.send({wd:R.host?snap():{...MP.act}})}
// ---------------- 그리기 ----------------
function seats(){const n=S.ord.length,cxp=area.x+area.w/2,cyp=area.y+area.h*.56,rx=Math.min(area.w*.4,260),ry=Math.min(area.h*.3,130);
 return S.ord.map((id,i)=>{const a=Math.PI/2+i/n*Math.PI*2;return{id,x:cxp+Math.cos(a)*rx,y:cyp+Math.sin(a)*ry+18}})}
function bubble(x,y,s,col,tc){cx.font='700 13px Galmuri11,system-ui,sans-serif';const w=Math.min(170,cx.measureText(s).width+18),h=24;let bx=Math.max(area.x+4,Math.min(area.x+area.w-w-4,x-w/2));
 cx.fillStyle=col||'#ffffff';rrect(cx,bx,y-h,w,h,8);cx.fill();cx.beginPath();cx.moveTo(x-5,y-1);cx.lineTo(x+5,y-1);cx.lineTo(x,y+6);cx.fill();
 cx.fillStyle=tc||'#24203a';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(s,bx+w/2,y-h/2)}
function draw(){const d=G.dpr(2);cx.setTransform(d,0,0,d,0,0);const t=now();
 const bg=cx.createLinearGradient(0,0,0,VH);bg.addColorStop(0,'#14223f');bg.addColorStop(1,'#2a1f55');cx.fillStyle=bg;cx.fillRect(0,0,VW,VH);
 for(let i=0;i<14;i++){const x=(i*137.5)%VW,y=(i*71)%Math.max(60,VH*.35),s=4+(i%3)*2;cx.fillStyle=`rgba(${140+i*6},${190+i*3},255,${.25+.15*Math.sin(t*1.5+i)})`;cx.beginPath();cx.moveTo(x,y-s*2);cx.lineTo(x+s,y);cx.lineTo(x,y+s*2);cx.lineTo(x-s,y);cx.fill()}
 const tcx=area.x+area.w/2,tcy=area.y+area.h*.56+6;
 // 가운데: 폭탄 + 남은 시간
 const ph=S.ph,frac=ph==='play'?Math.max(0,Math.min(1,S.t/TURN_T)):1,urgent=ph==='play'&&S.t<2,sh=urgent?Math.sin(t*50)*2:0,R0=Math.min(40,area.h*.1);
 cx.fillStyle='#24243a';cx.beginPath();cx.arc(tcx+sh,tcy,R0,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.18)';cx.beginPath();cx.arc(tcx+sh-R0*.35,tcy-R0*.35,R0*.25,0,7);cx.fill();
 cx.strokeStyle='#8a6a3a';cx.lineWidth=4;cx.beginPath();cx.moveTo(tcx+sh+R0*.5,tcy-R0*.8);cx.quadraticCurveTo(tcx+sh+R0*.9,tcy-R0*1.4,tcx+sh+R0*1.1,tcy-R0*1.2);cx.stroke();
 if(ph==='play'){cx.fillStyle=Math.floor(t*12)%2?'#ffd23f':'#ff6a3a';cx.beginPath();cx.arc(tcx+sh+R0*1.1,tcy-R0*1.2,5+Math.random()*3,0,7);cx.fill();
  cx.strokeStyle=urgent?'#ff4d5e':'#7dff8a';cx.lineWidth=6;cx.beginPath();cx.arc(tcx+sh,tcy,R0+8,-Math.PI/2,-Math.PI/2+Math.PI*2*frac);cx.stroke();
  gtxt(cx,String(Math.max(0,Math.ceil(S.t))),tcx+sh,tcy+2,R0*.9,urgent?'#ff8a8a':'#ffffff')}
 // 키워드 카드
 const kwPop=S.kwT&&t-S.kwT<1.2?1+(1.2-(t-S.kwT))*.3:1;cx.fillStyle='rgba(8,6,24,.6)';rrect(cx,tcx-90,tcy-R0-74,180,46,12);cx.fill();
 gtxt(cx,'키워드',tcx,tcy-R0-62,10,'#bfe8ff');gtxt(cx,S.kw||'?',tcx,tcy-R0-42,Math.round(20*kwPop),'#ffe08a');
 const mid=me(),st=seats(),lastW={};for(const u of S.used)lastW[u[0]]=u[1];
 const keep=ctx;ctx=cx;try{for(const q of [...st].sort((a,b)=>a.y-b.y)){const L=S.look[q.id]||{},isMe=q.id===mid,dead=S.out.includes(q.id),cur=q.id===S.cur&&ph==='play';
   if(cur){cx.strokeStyle='#ffd23f';cx.lineWidth=3;cx.beginPath();cx.ellipse(q.x,q.y,26,9,0,0,Math.PI*2);cx.stroke()}
   const bob=cur?Math.abs(Math.sin(t*8))*3:0;cx.globalAlpha=dead?.35:1;
   drawMochi(q.x,q.y-bob,{ev:isMe?P.ev|0:G.plEv(q.id),body:isMe?P.body:L.b||'#fff4e2',look:isMe?P.look:{hat:'sprout'},skin:isMe?P.skin:L.sk,ph:isMe?(P.look&&P.look.ph):G.plPh(q.id),acc:isMe?P.acc:L.ac,dx:0,dy:.6,t,scale:1.35});cx.globalAlpha=1;
   gtxt(cx,nameOf(q.id)+(isMe?' (나)':''),q.x,q.y+14,12,dead?'#8888aa':isMe?'#ffe08a':'#ffffff');
   if(dead)gtxt(cx,'💥 탈락',q.x,q.y-50,13,'#ff8a8a');
   else if(ph==='end'&&q.id===S.win)gtxt(cx,'👑 우승!',q.x,q.y-50,15,'#ffd23f');
   else if(S.bad&&S.bad[0]===q.id&&t-(fx.badT||0)<1.6&&cur)bubble(q.x,q.y-46,`${S.bad[1]} ✗`,'#ffb3b3','#7a1020');
   else if(cur)gtxt(cx,'말하는 중…',q.x,q.y-52,12,'#ffd23f');
   else if(lastW[q.id])bubble(q.x,q.y-46,lastW[q.id])}}finally{ctx=keep}
 for(const f of fx)if(f.k==='boom'){const a=(t-f.t);if(a<.8){cx.globalAlpha=1-a/.8;cx.fillStyle='#ffb13a';cx.beginPath();cx.arc(f.x,f.y,20+a*90,0,7);cx.fill();cx.globalAlpha=1}}
 // 위쪽 안내
 const sat=window.__sat||0,top=8+sat,hw=Math.min(area.w-(area.w<520?110:16),330);cx.fillStyle='rgba(8,6,24,.55)';rrect(cx,area.x+8,top,hw,48,10);cx.fill();
 const al=S.ord.filter(id=>!S.out.includes(id)).length;
 gtxt(cx,ph==='wait'?'곧 시작해요':ph==='end'?(S.win===mid?'우승!':'끝!'):S.cur===mid?'내 차례! 5초 안에 말해요':`${nameOf(S.cur)}님 차례`,area.x+18,top+15,13,ph==='play'&&S.cur===mid?'#ff9af0':'#ffe08a','left');
 gtxt(cx,ph==='wait'?`${Math.max(0,Math.ceil(S.t))}초 뒤 시작 · 키워드 "${S.kw}"`:`남은 사람 ${al}명 · 나온 단어 ${S.used.length}개`,area.x+18,top+34,11,'#ffffff','left');
 if(ph==='wait'){cx.fillStyle='rgba(8,6,24,.7)';cx.fillRect(area.x,area.y,area.w,area.h);gtxt(cx,'키워드',area.x+area.w/2,area.y+area.h/2-40,14,'#bfe8ff');gtxt(cx,S.kw||'',area.x+area.w/2,area.y+area.h/2,40,'#ffe08a');
  gtxt(cx,'차례가 오면 이 키워드에 맞는 단어를 채팅으로 써요!',area.x+area.w/2,area.y+area.h/2+42,12,'#ffffff');gtxt(cx,'5초 안에 못 쓰면 탈락 · 이미 나온 단어는 안 돼요',area.x+area.w/2,area.y+area.h/2+62,11,'#cfc8ff')}}
// ---------------- 옆 칸 ----------------
function ui(){const ph=S.ph,mid=me();
 // 효과: 새로 탈락 · 틀린 단어
 if(S.boom&&S.boom[1]!==fx.boomN){fx.boomN=S.boom[1];const q=seats().find(s=>s.id===S.boom[0]);if(q)fx.push({k:'boom',x:q.x,y:q.y-14,t:now()});fx.splice(0,Math.max(0,fx.length-4))}
 if(S.bad&&S.bad[3]!==fx.badN){fx.badN=S.bad[3];fx.badT=now();if(S.bad[0]===mid){toast(S.bad[2]==='dup'?`"${S.bad[1]}"은(는) 이미 나왔어요!`:`"${S.bad[1]}"은(는) "${S.kw}"에 없어요!`);const f=$('wdForm');f.classList.remove('bad');void f.offsetWidth;f.classList.add('bad')}}
 // 내 차례 소리
 const myTurn=ph==='play'&&S.cur===mid;if(myTurn&&tickN!==S.turns){tickN=S.turns;snd(990,.12);if(!G.rot)try{$('wdIn').focus({preventScroll:true})}catch(e){}}
 if(myTurn&&S.t<3&&Math.ceil(S.t)!==fx.tk){fx.tk=Math.ceil(S.t);snd(1200,.05,'square')}
 const sig=JSON.stringify([ph,S.cur,S.used.length,S.out,S.log.length&&S.log[S.log.length-1][3],S.kw,S.win,S.nm]);if(sig===lastSig)return;lastSig=sig;
 const lg=$('wdLog');lg.innerHTML=S.log.map(c=>c[2]==='sys'?`<div class="lrs">${esc(c[1])}</div>`:`<div class="lrc"><b>${esc(nameOf(c[0]))}</b> ${esc(c[1])}</div>`).join('')||'<div class="lrs">곧 시작해요</div>';lg.scrollTop=lg.scrollHeight;
 const inp=$('wdIn'),out=S.out.includes(mid)||!S.ord.includes(mid);inp.placeholder=ph==='end'?'끝났어요':out?'탈락했어요 · 구경 중':myTurn?`"${S.kw}" 단어를 써요!`:'차례를 기다려요 (미리 써 둬도 돼요)';
 $('wdForm').classList.toggle('my',myTurn);$('wdAct').innerHTML=ph==='play'?`<p class="lrq">${myTurn?'⏰ 내 차례! 엔터를 눌러 보내요':`키워드: <b>${esc(S.kw)}</b>`}</p>`:''}
function layout(){VW=G.rot?innerHeight:innerWidth;VH=G.rot?innerWidth:innerHeight;const d=G.dpr(2);cv.width=Math.round(VW*d);cv.height=Math.round(VH*d);cv.style.width=VW+'px';cv.style.height=VH+'px';
 const land=VW>VH*1.1,el=$('wordg');el.classList.toggle('land',land);
 if(land){const sw=Math.min(340,Math.max(250,VW*.38));area={x:0,y:0,w:VW-sw,h:VH}}else{const sh=Math.round(VH*.4);area={x:0,y:0,w:VW,h:VH-sh}}}
// ---------------- 결과 ----------------
function results(){if(resShown||!running)return;resShown=true;const mid=me();
 const order=[...(S.win?[S.win]:[]),...S.ord.filter(id=>id!==S.win&&!S.out.includes(id)),...[...S.out].reverse()];const said={};for(const u of S.used)said[u[0]]=(said[u[0]]||0)+1;
 resultsPanel('wdres','모찌 단어 릴레이',order.map(id=>({name:nameOf(id),me:id===mid,v:`${said[id]||0}개 말함`})),order.indexOf(mid),R.on?null:()=>{stop(true);start(null)},()=>stop(),'word')}
// ---------------- 시작 · 끝 ----------------
function loop(){if(!running)return;const n=performance.now(),dt=Math.min(.25,(n-last)/1000);last=n;try{if(!R.on||R.host)hostStep(dt);else S.t=Math.max(-1,S.t-dt);netTick(dt);draw();ui();
 if(S.ph==='end'&&!S.done){S.done=true;setTimeout(results,2800)}}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
function start(mp){cv=$('wdCv');cx=cv.getContext('2d');resShown=false;lastSig='';tickN=-1;fx.length=0;Object.assign(MP,{seq:0,act:{},seen:{},sendT:0});
 const sd=mp?mp.sd||1:(Math.random()*1e9)|0,rng=seedRng(sd^0x3d1f),ids=mp?mp.mem.slice():['me','b0','b1','b2','b3'],nm={},lk={};
 ids.forEach((id,i)=>{const isMe=mp?id===mp.me:id==='me';nm[id]=isMe?(G.settings.nick||'모찌'):mp?'모찌':BOTNAMES[(i-1)%BOTNAMES.length];lk[id]={sk:isMe?P.skin||null:null,ac:isMe?P.acc||null:null,b:isMe?'#fff4e2':BODY[i%BODY.length]}});
 R=mpRoom(mp,peer,left);S=newGame(ids,nm,lk,rng);S.kwT=now();$('wdIn').value='';
 $('app').classList.add('ing2','inwd');$('wordg').style.display='block';layout();G.scene='word';running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(restart){R&&R.leave();running=false;cancelAnimationFrame(raf);try{document.activeElement&&document.activeElement.blur()}catch(e){}if(restart)return;$('wordg').style.display='none';$('app').classList.remove('ing2','inwd');backToCave(3)}
const LB=makeLobby({key:'wdq',title:'모찌 단어 릴레이',min:2,max:8,solo:'혼자 (컴퓨터 4명)',desc:`<p class="txt">키워드가 나와요! (예: <b>과일</b>)<br>차례가 오면 그 키워드에 맞는 단어를 <b>채팅으로 써요</b> (예: 사과, 바나나…)<br><b>5초 안에</b> 못 쓰면 💥 탈락! 이미 나온 단어는 안 되고, 틀리면 시간 안에 다시 쓰면 돼요.<br>마지막까지 남은 사람이 우승이에요.</p>`,start});
function send(){if(!running)return;const inp=$('wdIn'),v=inp.value.trim();if(!v)return;
 if(S.ph!=='play'||S.cur!==me()){toast(S.out.includes(me())?'탈락해서 구경 중이에요':'아직 내 차례가 아니에요');return}inp.value='';act(v)}
$('wdForm').addEventListener('submit',e=>{e.preventDefault();send()});
// 한글 입력 중 엔터: 글자가 다 들어간 다음에 보내요 (엔터 두 번 안 눌러도 돼요)
$('wdIn').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.keyCode!==13)return;e.preventDefault();e.stopPropagation();if(e.isComposing||e.keyCode===229)setTimeout(send,40);else send()});
$('wdExit').onclick=()=>showDialog('모찌 단어 릴레이 나가기','동굴로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
addEventListener('resize',()=>{if(running)setTimeout(layout,60)});
return{start,stop,open:LB.open,say:v=>act(v),get state(){return S},get running(){return running},KW,SET,norm}})();
G.Word=Word;
