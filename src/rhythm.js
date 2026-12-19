
// =====================================================================
//  보라 포탈 · 리듬 모찌 — 떨어지는 음표를 박자에 맞춰 누르면 노래가 연주돼요!
//  누른 음표의 음이 그대로 소리 나요. 놓치면 그 음은 안 나와요.
//  곡: 저작권이 끝난 옛 노래·민요·클래식만 넣었어요.
// =====================================================================
const Rhythm=(()=>{
// 음표 표기: 음이름+옥타브[:박자]  ·  R:박자 = 쉼표
const SONGS=[
 {id:'star',name:'작은 별',by:'프랑스 민요',lv:1,bpm:100,notes:'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2'},
 {id:'plane',name:'비행기',by:'미국 민요',lv:1,bpm:112,notes:'E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4:2 D4 D4 E4 D4 C4:4'},
 {id:'nabi',name:'나비야',by:'독일 민요',lv:2,bpm:116,notes:'G4 E4 E4:2 F4 D4 D4:2 C4 D4 E4 F4 G4 G4 G4:2 G4 E4 E4 E4 F4 D4 D4 D4 C4 E4 G4 G4 E4 E4 E4:2 D4 D4 D4 D4 D4 E4 F4:2 E4 E4 E4 E4 E4 F4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:3'},
 {id:'bday',name:'생일 축하합니다',by:'힐 자매',lv:2,bpm:96,notes:'G4:.75 G4:.25 A4 G4 C5 B4:2 G4:.75 G4:.25 A4 G4 D5 C5:2 G4:.75 G4:.25 G5 E5 C5 B4 A4:2 F5:.75 F5:.25 E5 C5 D5 C5:3'},
 {id:'joy',name:'환희의 송가',by:'베토벤',lv:3,bpm:120,notes:'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2 D4 D4 E4 C4 D4 E4:.5 F4:.5 E4 C4 D4 E4:.5 F4:.5 E4 D4 C4 D4 G3:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:3'},
 {id:'bell',name:'징글벨',by:'피어폰트',lv:3,bpm:126,notes:'E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4:1.5 F4:.5 F4 E4 E4 E4:.5 E4:.5 E4 D4 D4 E4 D4:2 G4:2 E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4 F4 F4 E4 E4 E4:.5 E4:.5 G4 G4 F4 D4 C4:4',kb:1},
 {id:'bridge',name:'런던 다리',by:'영국 민요',lv:1,bpm:112,notes:'G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4 E4 F4:2 E4 F4 G4:2 G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4:2 G4:2 E4 C4:3'},
 {id:'jacques',name:'아침 종 (프레르 자크)',by:'프랑스 민요',lv:1,bpm:116,notes:'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 G3 C4:2 C4 G3 C4:3'},
 {id:'row',name:'노를 저어라',by:'미국 민요',lv:1,bpm:100,notes:'C4:1.5 C4:1.5 C4 D4:.5 E4:1.5 E4 D4:.5 E4 F4:.5 G4:3 C5:.5 C5:.5 C5:.5 G4:.5 G4:.5 G4:.5 E4:.5 E4:.5 E4:.5 C4:.5 C4:.5 C4:.5 G4 F4:.5 E4 D4:.5 C4:3'},
 {id:'farm',name:'시골 농장 (올드 맥도널드)',by:'미국 민요',lv:2,bpm:120,notes:'G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 D4 G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 D4:.5 D4:.5 G4 G4 G4 D4:.5 D4:.5 G4 G4 G4:2 G4:.5 G4:.5 G4 G4:.5 G4:.5 G4 G4:.5 G4:.5 G4:.5 G4:.5 G4 G4 G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:4'},
 {id:'happy',name:'손뼉을 쳐요',by:'미국 민요',lv:2,bpm:120,notes:'G4:.5 G4:.5 C5 C5 C5:.5 C5:.5 C5:.5 C5:.5 B4:.5 C5:.5 D5:2 R:2 G4:.5 G4:.5 D5 D5 D5:.5 D5:.5 D5:.5 D5:.5 C5:.5 D5:.5 E5:2 R:2 E5:.5 E5:.5 F5 F5 F5 F5 D5 D5 E5:.5 E5:.5 E5 E5 E5 C5 C5 D5:.5 D5:.5 D5 D5 C5:.5 B4:.5 A4 B4 C5:3'},
 {id:'spider',name:'거미가 줄을 타고',by:'미국 민요',lv:2,bpm:110,notes:'G3:.5 C4 C4:.5 C4 D4:.5 E4:1.5 E4 D4:.5 C4 D4:.5 E4 C4:.5 C4:3 E4:1.5 E4 F4:.5 G4:1.5 G4:1.5 F4 E4:.5 F4 G4:.5 E4:3 C4:1.5 C4 D4:.5 E4:1.5 E4:1.5 D4 C4:.5 D4 E4:.5 C4:1.5 G3:1 G3:.5 C4 C4:.5 C4 D4:.5 E4:1.5 E4 D4:.5 C4 D4:.5 E4 C4:.5 C4:3'},
 {id:'clem',name:'클레멘타인',by:'미국 민요',lv:2,bpm:110,notes:'C4:.75 C4:.25 C4 G3 E4:.75 E4:.25 E4 C4 C4:.75 E4:.25 G4:1.5 G4:.5 F4 E4 D4:3 D4:.75 E4:.25 F4 F4 E4:.75 D4:.25 E4 C4 C4:.75 E4:.25 D4:1.5 G3:.5 B3 D4 C4:3'},
 {id:'susanna',name:'오 수재너',by:'포스터',lv:3,bpm:120,notes:'C4:.5 D4:.5 E4 G4 G4:1.5 A4:.5 G4 E4 C4:1.5 D4:.5 E4 E4 D4 C4 D4:3 C4:.5 D4:.5 E4 G4 G4:1.5 A4:.5 G4 E4 C4:1.5 D4:.5 E4 E4 D4 D4 C4:3 R:1 F4:2 A4:2 A4:2 G4 G4 E4 C4 D4:3 C4:.5 D4:.5 E4 G4 G4:1.5 A4:.5 G4 E4 C4:1.5 D4:.5 E4 E4 D4 D4 C4:4'},
 {id:'lullaby',name:'자장가',by:'브람스',lv:3,bpm:96,notes:'E4:.5 E4:.5 G4:2 E4:.5 E4:.5 G4:2 E4:.5 G4:.5 C5 B4:1.5 A4:.5 A4 G4 D4:.5 E4:.5 F4 D4 D4:.5 E4:.5 F4:2 D4:.5 F4:.5 B4 A4 G4 B4 C5:2 C4:.5 C4:.5 C5:2 A4:.5 F4:.5 G4:2 E4:.5 C4:.5 F4 G4 A4 G4:2 C4:.5 C4:.5 C5:2 A4:.5 F4:.5 G4:2 E4:.5 C4:.5 F4 E4 D4 C4:3'},
 {id:'silent',name:'고요한 밤',by:'그루버',lv:3,bpm:88,notes:'G4:1.5 A4:.5 G4 E4:3 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3 A4:2 A4 C5:1.5 B4:.5 A4 G4:1.5 A4:.5 G4 E4:3 A4:2 A4 C5:1.5 B4:.5 A4 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 F5:1.5 D5:.5 B4 C5:3 E5:3 C5 G4 E4 G4:1.5 F4:.5 D4 C4:4'},
 {id:'canon',name:'캐논',by:'파헬벨',lv:2,bpm:96,g:'classic',notes:'F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2 D5:2 C#5:2 B4:2 A4:2 G4:2 F#4:2 G4:2 E4:2 D4 F#4 A4 G4 F#4 D4 F#4 E4 D4 B3 D4 A4 G4 B4 A4 G4 F#4 D4 E4 C#5 D5 F#5 A5 A4 B4 G4 A4 F#4 D4 D5 D5:1.5 C#5:.5 D5:3'},
 {id:'green',name:'그린슬리브스',by:'영국 옛 노래',lv:2,bpm:132,g:'classic',notes:'A4 C5:2 D5 E5:1.5 F5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:2 A4 A4:1.5 G#4:.5 A4 B4:2 G#4 E4:2 A4 C5:2 D5 E5:1.5 F5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:1.5 B4:.5 A4 G#4:1.5 F#4:.5 G#4 A4:3 G5:3 G5:1.5 F#5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:2 A4 A4:1.5 G#4:.5 A4 B4:2 G#4 E4:3 G5:3 G5:1.5 F#5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:1.5 B4:.5 A4 G#4:1.5 F#4:.5 G#4 A4:3'},
 {id:'grace',name:'어메이징 그레이스',by:'미국 옛 노래',lv:2,bpm:96,g:'classic',notes:'G3 C4:2 E4:.5 C4:.5 E4:2 D4 C4:2 A3 G3:2 G3 C4:2 E4:.5 C4:.5 E4:2 D4 G4:3 R:1 E4 G4:1.5 E4:.5 G4:.5 E4:.5 C4:2 G3 A3:1.5 C4:.5 C4:.5 A3:.5 G3:2 G3 C4:2 E4:.5 C4:.5 E4:2 D4 C4:3'},
 {id:'swanee',name:'스와니 강',by:'포스터',lv:2,bpm:100,g:'classic',notes:'E4:1.5 D4:.5 C4 E4 D4 C4 C5 A4 C5:2 G4:2 E4 C4 D4:3 R:1 E4:1.5 D4:.5 C4 E4 D4 C4 C5 A4 C5:2 G4:2 E4 D4:.5 D4:.5 C4:3 R:1'},
 {id:'cucaracha',name:'라 쿠카라차',by:'멕시코 민요',lv:3,bpm:120,g:'classic',notes:'G4:.5 G4:.5 G4:.5 C5:1.5 E5:2 G4:.5 G4:.5 G4:.5 C5:1.5 E5:2 C5 C5:.5 B4:.5 B4 A4:.5 A4:.5 G4:3 R:1 G4:.5 G4:.5 G4:.5 B4:1.5 D5:2 G4:.5 G4:.5 G4:.5 B4:1.5 D5:2 G5 A5:.5 G5:.5 F5:.5 E5:.5 D5:.5 E5:.5 C5:3'},
 {id:'tell',name:'윌리엄 텔 서곡',by:'로시니',lv:3,bpm:132,g:'classic',notes:'G4:.5 G4:.5 G4 G4:.5 G4:.5 G4 G4:.5 G4:.5 C5 D5 E5:2 G4:.5 G4:.5 G4 G4:.5 G4:.5 C5 E5:.5 E5:.5 D5 B4 G4:2 G4:.5 G4:.5 G4 G4:.5 G4:.5 G4 G4:.5 G4:.5 C5 D5 E5:2 C5:.5 E5:.5 G5:2 F5:.5 D5:.5 B4 C5:3'},
 {id:'cancan',name:'캉캉',by:'오펜바흐',lv:4,bpm:140,g:'classic',notes:'C4:2 D4:.5 F4:.5 E4:.5 D4:.5 G4 G4 G4:.5 A4:.5 E4:.5 F4:.5 D4 D4 D4:.5 F4:.5 E4:.5 D4:.5 C4:.5 C5:.5 B4:.5 A4:.5 G4:.5 F4:.5 E4:.5 D4:.5 C4:2 D4:.5 F4:.5 E4:.5 D4:.5 G4 G4 G4:.5 A4:.5 E4:.5 F4:.5 D4 D4 D4:.5 F4:.5 E4:.5 D4:.5 C4:.5 G4:.5 D4:.5 E4:.5 C4:2'},
 {id:'turk',name:'터키 행진곡',by:'모차르트',lv:4,bpm:132,notes:'B4:.5 A4:.5 G#4:.5 A4:.5 C5:2 D5:.5 C5:.5 B4:.5 C5:.5 E5:2 F5:.5 E5:.5 D#5:.5 E5:.5 B5:.5 A5:.5 G#5:.5 A5:.5 B5:.5 A5:.5 G#5:.5 A5:.5 C6:2 A5 C6 B5:.5 A5:.5 G5:.5 A5:.5 B5:.5 A5:.5 G5:.5 A5:.5 B5:.5 A5:.5 G5:.5 F#5:.5 E5:2 B4:.5 A4:.5 G#4:.5 A4:.5 C5:2 D5:.5 C5:.5 B4:.5 C5:.5 E5:2 F5:.5 E5:.5 D#5:.5 E5:.5 B5:.5 A5:.5 G#5:.5 A5:.5 B5:.5 A5:.5 G#5:.5 A5:.5 C6:2 A5:.5 B5:.5 C6 B5 A5 G#5 A5 E5 F5 D5 C5:2 B4:.5 C5:.5 B4 A4:3'},
 {id:'mountain',name:'산속 마왕의 궁전에서',by:'그리그',lv:4,bpm:150,notes:'A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4 D#4:.5 B3:.5 D#4 D4:.5 A#3:.5 D4 A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 A4:.5 G4:.5 E4:.5 C4:.5 E4:.5 G4:2 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5 D#5:.5 B4:.5 D#5 D5:.5 A#4:.5 D5 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:.5 A5:.5 G5:.5 E5:.5 C5:.5 E5:.5 G5:2 A3:.25 B3:.25 C4:.25 D4:.25 E4:.25 C4:.25 E4:.5 D#4:.25 B3:.25 D#4:.5 D4:.25 A#3:.25 D4:.5 A3:.25 B3:.25 C4:.25 D4:.25 E4:.25 C4:.25 E4:.25 A4:.25 G4:.25 E4:.25 C4:.25 E4:.25 G4:.5 A4:.25 B4:.25 C5:.25 D5:.25 E5:.25 C5:.25 E5:.5 D#5:.25 B4:.25 D#5:.5 D5:.25 A#4:.25 D5:.5 A4:.25 B4:.25 C5:.25 D5:.25 E5:.25 C5:.25 E5:.25 A5:.25 G5:.25 E5:.25 C5:.25 E5:.25 A5:2'},
 {id:'bee',name:'왕벌의 비행',by:'림스키코르사코프',lv:4,bpm:150,notes:'E5:.5 D#5:.5 D5:.5 C#5:.5 D5:.5 C#5:.5 C5:.5 B4:.5 C5:.5 C#5:.5 D5:.5 C#5:.5 D5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 D#5:.5 D5:.5 C#5:.5 D5:.5 C#5:.5 C5:.5 B4:.5 C5:.5 C#5:.5 D5:.5 C#5:.5 D5:.5 D#5:.5 E5:.5 D#5:.5 A5:.5 G#5:.5 G5:.5 F#5:.5 G5:.5 F#5:.5 F5:.5 E5:.5 F5:.5 F#5:.5 G5:.5 F#5:.5 G5:.5 G#5:.5 A5:.5 G#5:.5 A5:.5 G#5:.5 G5:.5 F#5:.5 G5:.5 F#5:.5 F5:.5 E5:.5 F5:.5 F#5:.5 G5:.5 F#5:.5 G5:.5 G#5:.5 A5:.5 G#5:.5 E5:.5 D#5:.5 D5:.5 C#5:.5 D5:.5 C#5:.5 C5:.5 B4:.5 C5:.5 C#5:.5 D5:.5 C#5:.5 C5:.5 B4:.5 A#4:.5 A4:.5 E5:2'},
 {id:'elise',name:'엘리제를 위하여',by:'베토벤',lv:4,bpm:230,kb:3,notes:'E5 D#5 E5 D#5 E5 B4 D5 C5 A4:2 R:1 C4 E4 A4 B4:2 R:1 E4 G#4 B4 C5:2 R:1 E4 E5 D#5 E5 D#5 E5 B4 D5 C5 A4:2 R:1 C4 E4 A4 B4:2 R:1 E4 C5 B4 A4:4'}];
const LYRICS={"star": ["반짝반짝 모찌별/하늘 높이 빛나요/말랑말랑 웃으며/밤새도록 놀아요/반짝반짝 모찌별/우리 모두 빛나요", "달님 곁에 모찌별/꿈나라로 가는 길/구름 넘어 폴짝 뛰/별똥별도 따라와/반짝반짝 모찌별/내일 밤에 또 만나"], "plane": ["높이 높이 모찌가/날아요/하늘로/구름 사이 슝슝슝/잘 다녀와요", "빙글 빙글 모찌가/돌아요/바람에/하늘 높이 동동동/집으로 와요"], "bridge": ["모찌 다리 건너요/건너요/건너요/모찌 다리 건너요/모두 함께", "말랑 다리 흔들려/흔들려/흔들려/말랑 다리 흔들려/꽉 잡아요"], "jacques": ["모찌 모찌/모찌 모찌/일어나/일어나/아침 종이 울려/해님 벌써 떴어/딩 동 댕/딩 동 댕", "말랑 말랑/말랑 말랑/세수해/양치해/맛있는 아침밥/냠냠 먹고 가자/딩 동 댕/딩 동 댕"], "row": ["노를 저어라/강물 따라가/즐겁게 즐겁게 즐겁게 즐겁게/꿈같은 여행", "모찌 배 타고/둥실 떠가요/말랑말랑 말랑말랑 말랑말랑/물결 위에서"], "nabi": ["모찌야 모찌야/이리 와서 놀자요/말랑모찌 쫀득모찌/같이 뛰어 놀아요/꽃잎 위에 동동동/햇님 보고 웃어요/모찌야 모찌야/함께 춤추자", "토끼야 토끼야/깡충깡충 뛰어라/하얀토끼 분홍토끼/모찌랑도 놀아요/풀밭 위로 달려가/구름 보며 쉬어요/토끼야 모찌야/함께 놀아요"], "bday": ["생일 축하해요/생일 축하해요/사랑하는 모찌의/생일 축하해요", "오늘은 좋은 날/케이크 촛불 후/다 함께 노래해요/생일 축하해요"], "farm": ["모찌 할아버지는/이아이아오/그 농장엔 강아지가/이아이아오/여기도 멍멍/저기도 멍멍/여기 멍 저기 멍/모두 다 멍멍멍/모찌 할아버지는/이아이아오", "모찌 할아버지는/이아이아오/그 농장엔 고양이가/이아이아오/여기도 야옹/저기도 야옹/여기 옹 저기 옹/모두 다 야옹옹/모찌 할아버지는/이아이아오"], "happy": ["기쁠 때는 다 같이 손뼉을 쳐/기쁠 때는 다 같이 손뼉을 쳐/기쁠 때는 모두 함께/웃으면서 손뼉을/기쁠 때는 손뼉을 쳐요", "기쁠 때는 다 같이 발을 굴러/기쁠 때는 다 같이 발을 굴러/기쁠 때는 모두 함께/웃으면서 쿵쿵쿵/기쁠 때는 발을 굴러요"], "spider": ["거미가 줄 타고/높이높이 올라가/비가 오면/주르륵 미끄럼/해가 나면/비가 다 말라요/꼬마 거미 다시 또/높이높이 올라가", "모찌가 줄 타고/말랑말랑 올라가/바람 불면/흔들흔들 흔들/바람 자면/다시 쭉쭉 가요/꼬마 모찌 꼭대기/도착했어요 야호"], "clem": ["파란 바다/모래밭에/작은 집이 있었네/모찌 하나 살았는데/매일매일 웃었네", "파도 소리/자장자장/모찌 꿈을 꾸어요/별님 달님 함께 놀자/모두 좋은 꿈꿔요"], "susanna": ["말랑 모찌 친구 찾아 아주 멀리 왔어요/가방 안에 떡 한 조각 꼭꼭 챙겨 왔어요/오 모찌야 울지 마요/나는 너를 만나려고 아주 멀리 왔어요", "비가 와도 눈이 와도 쉬지 않고 왔어요/산을 넘고 강을 건너 폴짝폴짝 왔어요/오 모찌야 웃어 봐요/이제 우리 함께 모여 실컷 놀아 볼까요"], "lullaby": ["잘 자라 모찌야/포근한 이불 속에/달님이 살며시 와/자장자장 노래해/잘 자라 잘 자라/좋은 꿈 꾸어라/잘 자라 잘 자라/내일 또 만나자", "별님도 잠들고/바람도 쉬어 가요/말랑말랑 베개에/볼을 대고 코 자요/잘 자라 잘 자라/고운 꿈 꾸어라/잘 자라 잘 자라/아침에 만나자"], "silent": ["조용한 밤/별빛 가득/다 잠든/깊은 밤/작은 창가에 촛불 하나/따뜻하게 우리를 비춰/평화로운 이 밤에/포근히 잠들어요", "하얀 눈이/소복소복/쌓인 밤/고운 밤/모찌들 모여 노래해요/작은 소원을 빌어 봐요/행복한 꿈속으로/모두 함께 가 봐요"], "bell": ["딸랑랑/딸랑랑/썰매 타고 가/하얀 눈길 위를 신나게/달려가 보아요/딸랑랑/딸랑랑/모찌랑 함께/말랑말랑 볼이 빨개진/즐거운 겨울", "쿵짝짝/쿵짝짝/눈사람 짓자/동글동글 눈을 굴려서/코도 달아 주자/쿵짝짝/쿵짝짝/모자도 씌워/까만 눈에 당근 코 달고/멋쟁이 친구"], "joy": ["기쁜 노래 함께 불러 손을 잡고 노래해/높은 하늘 넓은 바다 모두 함께 웃어요/슬픈 날도 힘든 날도 함께라면 다 이겨 내요/기쁜 노래 함께 불러 온 세상에 퍼져라", "모찌 친구 모두 모여 둥글게 춤을 춰요/말랑말랑 쫀득쫀득 웃음꽃이 피어요/오늘처럼 내일도 함께 기쁜 노래 불러 봐요/기쁜 노래 함께 불러 온 세상에 퍼져라"]};
const CLASSIC=["joy", "elise", "canon", "green", "grace", "swanee", "cucaracha", "tell", "cancan", "turk", "mountain", "bee"];
SONGS.forEach(s=>{s.g=CLASSIC.includes(s.id)?'classic':'kids';if(LYRICS[s.id])s.ly=LYRICS[s.id]});SONGS.sort((a,b)=>a.lv-b.lv);
// ---- 모찌 오리지널 곡 (펑크·팝·K팝 스타일) : 코드 진행 위에 멜로디를 만들어요 ----
const SCALE=[0,2,4,5,7,9,11];
const GEN={
 punk:{prog:[[0,3,4,3],[0,4,5,3],[0,0,3,4],[0,5,3,4]],rh:[[1,1,1,1],[.5,.5,1,1,1],[1,.5,.5,1,1],[1,1,.5,.5,1],[2,1,1],[1,1,2]],key:[64,62,67,65,64]},
 pop:{prog:[[0,4,5,3],[5,3,0,4],[0,5,3,4],[3,4,0,5]],rh:[[1,1,1,1],[1.5,.5,1,1],[1,1,1.5,.5],[.5,1,.5,1,1],[2,1,1],[1,.5,.5,2],[1.5,1.5,1]],key:[60,62,65,60,64]},
 kpop:{prog:[[5,3,0,4],[3,4,2,5],[5,4,3,4],[5,3,4,0]],rh:[[.5,.5,1,.5,.5,1],[1,.5,.5,1,1],[.5,.5,.5,.5,2],[1.5,.5,1,1],[1,1,.5,.5,1],[.75,.75,.5,1,1]],key:[57,60,62,59,61]}};
const ORIG=[
 ['punk','모찌 펑크 폭주',184],['punk','빨간 운동화',176],['punk','시끄러운 차고',190],['punk','점프 점프 점프',170],['punk','새벽 스케이트',180],
 ['pop','여름 바닷가',104],['pop','별빛 라디오',112],['pop','너에게 가는 길',98],['pop','솜사탕 구름',116],['pop','반짝 하이파이브',108],
 ['kpop','말랑 하트',124],['kpop','네온 모찌',128],['kpop','판다 댄스',120],['kpop','두근두근 신호등',126],['kpop','달빛 런웨이',122]];
ORIG.forEach(([g,name,bpm],i)=>false&&SONGS.push({id:'o'+i,name,by:'모찌 오리지널',g,bpm,lv:g==='kpop'?3:g==='punk'?3:2,gen:i*7919+13}));
function compose(song){const G2=GEN[song.g];let sd=song.gen;const r=()=>{sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const pick=a=>a[Math.floor(r()*a.length)];const prog=pick(G2.prog),key=G2.key[Math.floor(r()*G2.key.length)];
 let prev=4;const bar=(deg,lo,hi,end,rest)=>{const rh=end?[1,1,2]:pick(G2.rh),out=[];let b=0;
  rh.forEach((len,i)=>{let p;const strong=Math.abs(b-Math.round(b))<.01&&Math.round(b)%2===0;
   if(end&&i===rh.length-1){const c=[0,7,14].filter(x=>x>=lo-1&&x<=hi+1);p=c.reduce((a,x)=>Math.abs(x-prev)<Math.abs(a-prev)?x:a,c[0]??7)}
   else if(strong||i===0){const tones=[];for(let o=-7;o<=14;o+=7)for(const k of [0,2,4]){const v=deg+k+o;if(v>=lo&&v<=hi)tones.push(v)}tones.sort((a,b)=>Math.abs(a-prev)-Math.abs(b-prev));p=tones[r()<.7?0:Math.min(1,tones.length-1)]??prev}
   else{const st=pick([-1,-1,1,1,0,2,-2]);p=Math.max(lo,Math.min(hi,prev+st))}
   out.push({len,p,rest:rest&&i===rh.length-1&&!end&&r()<.35});prev=p;b+=len});return out};
 const bars=[],chords=[];const add=(bs)=>{for(const x of bs){bars.push(x.notes);chords.push(x.deg)}};
 const mk=(i,lo,hi,end,rest)=>{const deg=prog[i%4];return{deg,notes:bar(deg,lo,hi,end,rest)}};
 const v1=mk(0,0,7,0,1),v2=mk(1,0,7,0,1),v3=mk(2,0,7,0,1),v4=mk(3,0,7,0,1),v7=mk(2,0,7,0,1),v8=mk(3,0,7,0,0);
 const c1=mk(0,3,10),c2=mk(1,3,10),c3=mk(2,3,10),c4=mk(3,3,10),c7=mk(2,3,10),c8={deg:prog[3],notes:bar(prog[3],3,10,1)};
 const verse=[v1,v2,v3,v4,v1,v2,v7,v8],chorus=[c1,c2,c3,c4,c1,c2,c7,c8];add(verse);add(chorus);add(chorus);
 const sp=60/song.bpm,notes=[];let beat=0;const midi=i=>key+12*Math.floor(i/7)+SCALE[((i%7)+7)%7];
 for(const bn of bars){for(const n of bn){if(!n.rest)notes.push({b:beat,f:440*Math.pow(2,(midi(n.p)-69)/12),len:n.len*sp});beat+=n.len}}
 return{raw:notes.map(n=>({...n,b:n.b})),beats:beat,sp,chords,key}}
const LANE_COL=['#ff7ab0','#6ab8ff','#ffd23f','#5be07a'];
const JUDGE=[['퍼펙트',.08,100,1,'#fff36b'],['그레이트',.14,70,.7,'#7ad7ff'],['굿',.21,40,.4,'#b8f0a6']];
const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function freqOf(n){const m=/^([A-G])(#|b)?(\d)$/.exec(n);if(!m)return 0;const midi=12*(+m[3]+1)+SEMI[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return 440*Math.pow(2,(midi-69)/12)}
let spd=1;
function parse(song,full){const sp=60/(song.bpm*spd);let b=0,raw=[],chords=null,key=60;
 if(song.gen!=null){const c=compose(song);raw=c.raw;b=c.beats;chords=c.chords;key=c.key}
 else for(const tok of song.notes.trim().split(/\s+/)){const [n,d]=tok.split(':');const len=d?+d:1;if(n!=='R')raw.push({b,f:freqOf(n),len:len*sp});b+=len}
 const ps=[...new Set(raw.map(r=>Math.round(r.f)))].sort((a,b)=>a-b);
 const lane=f=>Math.min(3,Math.floor(ps.indexOf(Math.round(f))*4/ps.length));
 const ly=song.ly||[],reps=full?Math.max(2,ly.length):1,gap=b%4?4-b%4+4:4,notes=[],lines=[];let off=0;
 for(let r=0;r<reps;r++){const sy=ly[r]?sylls(ly[r]):null,base=lines.length;if(sy)for(let i=0;i<sy.n;i++)lines.push([]);
  raw.forEach((n,i)=>{const o={t:(n.b+off)*sp,f:n.f,len:n.len,l:lane(n.f),j:null,v:r};if(sy&&sy.list[i]){const q=sy.list[i];o.sy=q.c;o.spc=q.sp;o.li=base+q.li;lines[o.li].push(notes.length)}notes.push(o)});
  off+=b+(r<reps-1?gap:0)}
 return{beats:off,sp,chords,key,notes,lines,reps}}
function sylls(str){const list=[];const ls=str.split('/');ls.forEach((l,li)=>{for(const c of l.trim()){if(c===' '){if(list.length)list[list.length-1].sp=1;continue}list.push({c,li,sp:0})}});return{list,n:ls.length}}

const DIFF={easy:['쉬움',10],mid:['보통',7],hard:['어려움',3]};let diff='easy',tab='kids',selI=0,full=false,voice=false,readLy=true;
// ---- 가사 읽어 주기: 줄이 시작될 때 기기 목소리(한국어)로 그 줄을 읽어요 ----
const TTS=window.speechSynthesis||null;let koV=null;function koVoice(){if(!TTS)return null;if(koV)return koV;const vs=TTS.getVoices()||[];koV=vs.find(v=>/^ko/i.test(v.lang))||null;return koV}
try{if(TTS)TTS.onvoiceschanged=()=>{koV=null;koVoice()}}catch(e){}
function lineText(li){const ids=S.lines[li]||[];return ids.map(i=>S.notes[i].sy+(S.notes[i].spc?' ':'')).join('').trim()}
// 가사 읽기: 내가 맞힌 음표의 가사 한 글자를 그 순간에 읽어요 (음 높이 · 길이에 맞춰서). 못 맞히면 안 읽어요
function sayNote(n){if(!readLy||!TTS||!n||!n.sy)return;const u=new SpeechSynthesisUtterance(n.sy);u.lang='ko-KR';const v=koVoice();if(v)u.voice=v;
 u.rate=Math.max(1,Math.min(2.6,.32/Math.max(.08,n.len||.3)));u.pitch=Math.max(.5,Math.min(2,Math.pow(n.f/392,.9)));u.volume=1;try{TTS.cancel();TTS.speak(u)}catch(e){}if(window.__ttsLog)window.__ttsLog.push([n.sy,+songT().toFixed(2),+n.t.toFixed(2)])}
function ttsStop(){try{TTS&&TTS.cancel()}catch(e){}}
let cv,cx,VWr=0,VHr=0,dpr=1,running=false,raf=0,S=null,ac=null,master=null,speed='mid';
const now=()=>performance.now()/1000;
const songT=()=>now()-S.t0;
// ---------------- 소리 ----------------
function audio(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.55;master.connect(ac.destination)}if(ac.state==='suspended')ac.resume()}catch(e){ac=null}return ac}
function tone(f,dur,at,vs){if(!ac||!f)return;const t=ac.currentTime+(at||0),d=Math.max(.14,Math.min(.6,dur*.9));vs=vs==null?1:vs;
 for(const [type,mul,vol0] of [['square',1,.11],['triangle',.5,.16]]){const vol=vol0*vs;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f*mul;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.setValueAtTime(vol*.8,t+d*.6);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}}
// ---------------- 노래하는 목소리 (가사 한 글자를 그 음 높이로 불러요) ----------------
// 한글 글자를 첫소리·모음·받침으로 나눠서, 모음은 목소리 울림(포먼트)으로, 자음은 짧은 바람 소리로 흉내 내요
const VOW={a:[800,1200,2500],e:[500,1850,2550],eo:[620,1050,2450],o:[450,800,2450],u:[330,820,2300],eu:[360,1400,2450],i:[290,2250,2950]};
const JUNG=[['a'],['e'],['i','a'],['i','e'],['eo'],['e'],['i','eo'],['i','e'],['o'],['o','a'],['o','e'],['o','e'],['i','o'],['u'],['u','eo'],['u','e'],['u','i'],['i','u'],['eu'],['eu','i'],['i']];
let vbus=null;function voiceBus(){if(vbus)return vbus;const cp=ac.createDynamicsCompressor();cp.threshold.value=-34;cp.knee.value=8;cp.ratio.value=10;cp.attack.value=.004;cp.release.value=.12;const mk=ac.createGain();mk.gain.value=2.4;cp.connect(mk);mk.connect(master);return vbus=cp}
function sing(ch,f,dur,at){if(!ac||!f)return;const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171){tone(f,dur,at);return}
 const cho=Math.floor(c/588),jung=Math.floor((c%588)/28),jong=c%28,t=(ac.currentTime+(at||0)),d=Math.max(.22,Math.min(.75,dur*.95));
 while(f>880)f/=2;while(f<180)f*=2;
 const noise=(t0,len,type,fq,v)=>{const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;fl.type=type;fl.frequency.value=fq;fl.Q.value=1.2;g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.001,t0+len);s.connect(fl);fl.connect(g);g.connect(master);s.start(t0);s.stop(t0+len+.01)};
 let on=t;const plos={0:1600,1:1600,15:1700,3:3000,4:3000,16:3200,7:900,8:900,17:1000};
 if(plos[cho]!=null){noise(t,.03,'bandpass',plos[cho],cho===15||cho===16||cho===17?.22:.14);on=t+.025}
 else if(cho===9||cho===10){noise(t,.09,'highpass',5000,.18);on=t+.07}
 else if(cho===12||cho===13||cho===14){noise(t,.06,'bandpass',3200,.18);on=t+.045}
 else if(cho===18){noise(t,.06,'bandpass',1500,.12);on=t+.04}
 const [v0,v1]=JUNG[jung],A=VOW[v0],Bv=VOW[v1||v0],end=on+d;
 const src=ac.createOscillator(),vib=ac.createOscillator(),vg=ac.createGain(),out=ac.createGain();src.type='sawtooth';src.frequency.setValueAtTime(f,on);
 vib.frequency.value=5.6;vg.gain.setValueAtTime(0,on);vg.gain.linearRampToValueAtTime(f*.012,on+.25);vib.connect(vg);vg.connect(src.frequency);
 const nasal=cho===2||cho===6,start=nasal?[260,1000,2300]:A;
 [0,1,2].forEach(k=>{const bp=ac.createBiquadFilter(),g=ac.createGain();bp.type='bandpass';bp.Q.value=[5,7,9][k];bp.frequency.setValueAtTime(start[k],on);
  if(nasal)bp.frequency.linearRampToValueAtTime(A[k],on+.06);if(v1)bp.frequency.linearRampToValueAtTime(Bv[k],on+.09);
  if(jong===4||jong===16||jong===21)bp.frequency.setTargetAtTime([260,1000,2300][k],end-.08,.03);
  g.gain.value=[1,.6,.35][k];src.connect(bp);bp.connect(g);g.connect(out)});
 {const lp=ac.createBiquadFilter(),g=ac.createGain();lp.type='lowpass';lp.frequency.value=1400;g.gain.value=.12;src.connect(lp);lp.connect(g);g.connect(out)}
 const vol=.55;out.gain.setValueAtTime(0,on);out.gain.linearRampToValueAtTime(vol,on+(nasal?.05:.03));out.gain.setValueAtTime(vol*.85,end-.07);out.gain.linearRampToValueAtTime(0,end);out.connect(voiceBus());
 src.start(on);vib.start(on);src.stop(end+.02);vib.stop(end+.02)}
function kick(at,v){if(!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g);g.connect(master);o.start(t);o.stop(t+.16)}
let noiseBuf=null;
function snare(at,v){if(!ac)return;hat(at,0);const t=ac.currentTime+at,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;f.type='bandpass';f.frequency.value=1800;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);s.connect(f);f.connect(g);g.connect(master);s.start(t)}
function bass(f,at,d){if(!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
function hat(at,v){if(!ac)return;if(!noiseBuf){noiseBuf=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const t=ac.currentTime+at,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;f.type='highpass';f.frequency.value=7000;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.04);s.connect(f);f.connect(g);g.connect(master);s.start(t)}
function buzz(){if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(160,t);o.frequency.linearRampToValueAtTime(90,t+.18);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(master);o.start(t);o.stop(t+.21)}
function tick(){if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=220;g.gain.setValueAtTime(.03,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(g);g.connect(master);o.start(t);o.stop(t+.06)}

// ---------------- 진행 ----------------
const travel=()=>speed==='fast'?1.05:speed==='slow'?2:1.5;
function newState(song){const p=parse(song,full);return{song,...p,t0:now()+(4*p.sp)+.6,score:0,combo:0,maxCombo:0,cnt:[0,0,0,0],acc:0,judged:0,nh:-8,fx:[],press:[0,0,0,0],jump:[0,0,0,0],my:{l:1.5,f:1.5,k:1,sq:0},flash:null,wrong:0,wmax:(G.comp&&G.comp.is('rhythm'))?G.comp.lives:DIFF[diff][1],over:false,done:false,end:p.beats*p.sp+1.6}}
function judge(n,k){n.j=k;S.judged++;if(k<3){const J=JUDGE[k];S.combo++;S.maxCombo=Math.max(S.maxCombo,S.combo);S.score+=Math.round(J[2]*(1+Math.min(1,Math.floor(S.combo/10)*.1)));S.acc+=J[3];S.cnt[k]++;S.flash={s:J[0],c:J[4],t:0,l:n.l}}
 else{S.combo=0;S.cnt[3]++;S.flash={s:'미스',c:'#ff6a6a',t:0,l:n.l}}}
function hit(l){if(!running||!S||S.done)return;audio();S.press[l]=.12;{const m=S.my;m.f=m.f+(m.l-m.f)*Math.min(1,m.k);m.l=l;m.k=0}const t=songT();let best=null;
 for(const n of S.notes){if(n.j!=null||n.l!==l)continue;const d=Math.abs(t-n.t);if(d<=JUDGE[2][1]&&(!best||d<Math.abs(t-best.t)))best=n;if(n.t>t+.2)break}
 if(!best){if(t>-.2){S.wrong++;S.combo=0;S.flash={s:'오답!',c:'#ff4a4a',t:0,l};S.shake=.25;buzz();if(S.wrong>=S.wmax){S.over=true;S.done=true;setTimeout(results,700)}}return}
 const d=Math.abs(t-best.t),k=d<=JUDGE[0][1]?0:d<=JUDGE[1][1]?1:2;judge(best,k);sayNote(best);if(voice&&best.sy){if(!noiseBuf)hat(0,0);sing(best.sy,best.f,best.len);tone(best.f*2,best.len*.5,0,.25)}else tone(best.f,best.len);S.jump[l]=.3;
 S.fx.push({k:'burst',l,t:0,c:LANE_COL[l]});if(best.sy)S.fx.push({k:'sy',l,t:0,s:best.sy})}
function drums(beat,at){const g=S.song.g,on=beat%1===0,b4=((beat%4)+4)%4;
 if(beat<0){if(on)kick(at,.22);return}
 const bf=S.chords?440*Math.pow(2,(S.key-24+SCALE[S.chords[Math.floor(beat/4)%S.chords.length]%7]+(S.chords[Math.floor(beat/4)%S.chords.length]>=7?12:0)-69)/12):0;
 if(g==='classic'){const kb=S.song.kb||1;if(on){if(beat%kb===0)kick(at,.16);else hat(at,.04)}else if(kb===1&&S.sp>.4)hat(at,.03);return}
 if(g==='punk'){hat(at,.03);if(b4===0||b4===2||b4===2.5)kick(at,.2);if(b4===1||b4===3)snare(at,.16);bass(bf,at,S.sp*.45);return}
 if(g==='pop'){hat(at,.025);if(b4===0||b4===2.5)kick(at,.2);if(b4===1||b4===3)snare(at,.13);if(on||b4===1.5)bass(bf,at,S.sp*.8);return}
 if(g==='kpop'){if(on)kick(at,.22);else hat(at,.05);if(b4===1||b4===3)snare(at,.15);bass(on?bf:bf*2,at,S.sp*.4)}}
function step(dt){const t=songT();if(S.shake)S.shake=Math.max(0,S.shake-dt);if(S.over){ttsStop();return}
 for(let i=0;i<4;i++){S.press[i]=Math.max(0,S.press[i]-dt);S.jump[i]=Math.max(0,S.jump[i]-dt)}{const m=S.my;if(m.k<1){m.k=Math.min(1,m.k+dt/MYJ);if(m.k>=1){m.sq=.18;S.fx.push({k:'st',l:m.l,t:0})}}m.sq=Math.max(0,m.sq-dt)}
 for(const f of S.fx)f.t+=dt;S.fx=S.fx.filter(f=>f.t<(f.k==='sy'?.7:.4));if(S.flash){S.flash.t+=dt;if(S.flash.t>.6)S.flash=null}
 for(const n of S.notes){if(n.j==null&&t>n.t+JUDGE[2][1])judge(n,3);if(n.t>t)break}
 // 박자 (북·심벌) 미리 예약
 while(S.nh*S.sp/2<t+.12&&S.nh/2<S.beats){const beat=S.nh/2,at=Math.max(0,beat*S.sp-t);drums(beat,at);S.nh++}
 if(!S.done&&t>S.end){S.done=true;setTimeout(results,300)}}

// ---------------- 그리기 ----------------
function resize(){VWr=G.rot?innerHeight:innerWidth;VHr=G.rot?innerWidth:innerHeight;dpr=G.dpr(2);cv.width=Math.round(VWr*dpr);cv.height=Math.round(VHr*dpr);cv.style.width=VWr+'px';cv.style.height=VHr+'px'}
function px(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function geo(){const LW=Math.min(VWr*.94,440),left=(VWr-LW)/2,lw=(LW-18)/4,hitY=VHr-8-(window.__sb||0)-84-16,side=VWr>VHr*1.25,top=side?34:Math.min(170,VHr*.28);return{LW,left,lw,hitY,side,top}}
function txt(s,x,y,size,c,al){cx.textAlign=al||'center';cx.font=`700 ${size}px Galmuri11,system-ui,sans-serif`;cx.lineWidth=Math.max(3,size/6);cx.strokeStyle='#1a1030';cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
function draw(){const g=geo(),t=songT(),W=VWr,H=VHr;const sh=S.shake?Math.round(Math.sin(t*90)*6*S.shake/.25):0;cx.setTransform(dpr,0,0,dpr,sh*dpr,0);cx.imageSmoothingEnabled=false;
 // 배경 (보라 무대)
 const band=8;for(let y=0;y<H;y+=band){const k=y/H;px(`rgb(${40+k*30|0},${20+k*10|0},${70+k*30|0})`,0,y,W,band)}
 const bp=t/S.sp,pulse=t>-99?Math.pow(1-((bp%1)+1)%1,3):0;
 for(let i=0;i<14;i++){const x=(i*97+40)%W,y=(i*53)%(g.top+60)+6,on=(Math.floor(bp)+i)%3===0;px(on?'#fff6b0':'#8a6bd8',x,y,on?3:2,on?3:2)}
 // 스포트라이트
 cx.fillStyle=`rgba(255,240,180,${.05+pulse*.07})`;cx.beginPath();cx.moveTo(W*.5-20,0);cx.lineTo(W*.5+20,0);cx.lineTo(W*.5+110,g.side?H*.8:g.top);cx.lineTo(W*.5-110,g.side?H*.8:g.top);cx.fill();
 // 레인
 const y0=g.side?0:g.top;px('rgba(10,6,24,.55)',g.left-6,y0,g.LW+12,H-y0);
 for(let i=0;i<4;i++){const x=g.left+i*(g.lw+6);px(S.press[i]>0?hexA(LANE_COL[i],.22):'rgba(255,255,255,.05)',x,y0,g.lw,H-y0);px(hexA(LANE_COL[i],.25),x,y0,2,H-y0)}
 px('#ffffff',g.left-6,g.hitY-2,g.LW+12,4);px(hexA('#ffffff',.25+pulse*.3),g.left-6,g.hitY-6,g.LW+12,12);
 drawMe(g,t,bp);
 // 음표
 const tv=travel(),sy=y0-20;
 for(const n of S.notes){if(n.j!=null&&n.j<3)continue;const dtn=n.t-t;if(dtn>tv)break;if(dtn<-.3)continue;
  const y=g.hitY-(dtn/tv)*(g.hitY-sy),x=g.left+n.l*(g.lw+6),c=LANE_COL[n.l],a=n.j===3?.35:1;cx.globalAlpha=a;
  px(shadeC(c),x+3,y-9,g.lw-6,20);px(c,x+3,y-11,g.lw-6,18);px('#ffffff',x+8,y-8,g.lw-22,4);
  // 작은 음표 모양
  const mx=x+g.lw/2;px('#1a1030',mx-5,y-3,7,6);px('#1a1030',mx+1,y-12,2,10);px('#1a1030',mx+1,y-12,6,2);cx.globalAlpha=1}
 for(const f of S.fx){if(f.k==='st'){const x=g.left+f.l*(g.lw+6)+g.lw/2,a=Math.max(0,1-f.t/.3);cx.fillStyle=hexA('#ffffff',a*.9);for(let k=0;k<6;k++){const dx=(k-2.5)*(8+f.t*60);cx.fillRect(Math.round(x+dx-2),Math.round(g.hitY-3-Math.abs(dx)*.15-f.t*20),4,3)}continue}if(f.k==='sy'){const x=g.left+f.l*(g.lw+6)+g.lw/2;cx.globalAlpha=Math.max(0,1-f.t/.7);txt(f.s,x,g.hitY-24-f.t*50,22,'#ffffff');cx.globalAlpha=1;continue}const x=g.left+f.l*(g.lw+6)+g.lw/2,r=10+f.t*90,a=1-f.t/.4;cx.fillStyle=hexA(f.c,a*.8);for(let k=0;k<8;k++){const an=k/8*Math.PI*2;cx.fillRect(Math.round(x+Math.cos(an)*r-3),Math.round(g.hitY+Math.sin(an)*r*.5-3),6,6)}}
 // 모찌 무대
 const keep=ctx;ctx=cx;try{
  const spots=g.side?[[g.left/2-46,H*.84,1.1,'#ffb3c4',0],[W-g.left/2,H*.62,1.5,'#a9d4ff',1],[W-g.left/2+40,H*.84,1.1,'#b8f0a6',2],[W-g.left/2-44,H*.88,1,'#fff4e2',3]]
   :[[W/2-80,g.top-14,1.05,'#ffb3c4',0],[W/2+80,g.top-14,1.05,'#a9d4ff',1],[W/2-140,g.top-8,.95,'#b8f0a6',2],[W/2+140,g.top-8,.95,'#fff4e2',3]];
  spots.forEach(([x,y,sc,col,li],i)=>{if(x<-20||x>W+20)return;const j=li<0?Math.max(...S.jump):S.jump[li]||0;const hop=Math.abs(Math.sin(bp*Math.PI+i))*5*sc+j*40*sc;
   px('rgba(0,0,0,.25)',x-12*sc,y-2,24*sc,5);drawMochi(x,y-hop,{skin:li<0?P.skin:null,ph:li<0?(P.look&&P.look.ph):'',acc:li<0?P.acc:null,body:col,look:li<0?(P.look||{hat:'sprout'}):{},dx:Math.sin(bp*Math.PI*.5+i)*.8,dy:.2,t:t,walk:false,scale:sc})})}finally{ctx=keep}
 if(!g.side)px('#6b4bb8',0,g.top-6,W,4);
 drawLyrics(g,t,y0);
 // 판정 · 콤보
 if(S.flash){const a=1-S.flash.t/.6;cx.globalAlpha=Math.max(0,a);txt(S.flash.s,g.left+g.LW/2,g.hitY-60-S.flash.t*20,24,S.flash.c);cx.globalAlpha=1}
 if(S.combo>=3)txt(`${S.combo} 콤보`,g.left+g.LW/2,g.hitY-96,18+Math.min(10,S.combo/5),'#ffe08a');
 const sat=window.__sat||0;
 txt(String(S.score).padStart(6,'0'),12,28+sat,20,'#fff','left');txt(`${S.song.name}`,12,48+sat,12,'#d9c8ff','left');
 const prog=Math.max(0,Math.min(1,t/(S.beats*S.sp)));px('rgba(0,0,0,.4)',12,56+sat,120,6);px('#c69cff',12,56+sat,120*prog,6);
 {const x0=12,y0=78+sat;txt((G.comp&&G.comp.is("rhythm"))?"경쟁전 · 생명":`${DIFF[diff][0]} · 오답`,x0,y0,11,'#d9c8ff','left');for(let i=0;i<S.wmax;i++){const c=i<S.wmax-S.wrong?'#ff5a7a':'#4a3a6a';const x=x0+i*13,y=y0+6;px(c,x+1,y,4,3);px(c,x+6,y,4,3);px(c,x,y+2,11,4);px(c,x+2,y+6,7,2);px(c,x+4,y+8,3,2)}}
 if(S.over)txt('게임 오버',W/2,H*.45,46,'#ff6a6a');
 if(t<0){const n=Math.ceil(-t/S.sp);G.VS.tick(S,-t,n,[{name:G.settings.nick||'모찌',me:true}]);txt(n<=3?String(n):'준비',W/2,H*.45,56,'#ffe08a')}
 else if(t<S.sp*1.2)txt('시작!',W/2,H*.45,46,'#7dff8a')}
// 내 모찌: 누른 건반으로 뛰어가서 콩! 하고 밟아요
const MYJ=.13;
function drawMe(g,t,bp){const m=S.my,k=m.k,e=k<1?1-Math.pow(1-k,2):1,L=m.f+(m.l-m.f)*e,x=g.left+L*(g.lw+6)+g.lw/2;
 const sc=Math.max(.75,Math.min(1.15,g.lw/78)),hop=k<1?Math.sin(k*Math.PI)*(22+Math.abs(m.l-m.f)*10):Math.abs(Math.sin(bp*Math.PI))*2,sq=m.sq>0?m.sq/.18:0;
 const y=g.hitY-1;const keep=ctx;ctx=cx;try{px('rgba(0,0,0,.3)',x-11*sc,y-2,22*sc,4);cx.save();cx.translate(x,y);cx.scale(1+sq*.25,1-sq*.22);cx.translate(-x,-y);
  drawMochi(x,y-hop,{skin:P.skin,ph:P.look&&P.look.ph,acc:P.acc,body:P.body||'#fff4e2',look:P.look||{hat:'sprout'},dx:k<1?Math.sign(m.l-m.f)*.9:0,dy:k<1?-.3:.3,t,walk:false,scale:sc});cx.restore()}finally{ctx=keep}}
function drawLyrics(g,t,y0){if(!S.lines||!S.lines.length)return;let cur=null;for(const n of S.notes){if(n.li!=null&&n.t>t-.35&&n.j!=null&&n.j<3)continue;if(n.li!=null&&n.t>t-.35){cur=n.li;break}}
 if(cur==null){for(let i=S.notes.length-1;i>=0;i--)if(S.notes[i].li!=null){cur=S.notes[i].li;break}}if(cur==null)return;
 const fs=g.lw<70?16:19,by=y0+(g.side?18:14),bw=g.LW+12;px('rgba(12,6,28,.82)',g.left-6,by,bw,fs*2+22);
 const line=(li,y,size,dim)=>{const ids=S.lines[li];if(!ids)return;cx.font=`700 ${size}px Galmuri11,system-ui,sans-serif`;cx.textAlign='left';
  const parts=ids.map(i=>{const n=S.notes[i];return{n,s:n.sy+(n.spc?' ':'')}});const w=parts.reduce((a,p)=>a+cx.measureText(p.s).width,0);let x=g.left+g.LW/2-w/2;
  for(const p of parts){const n=p.n;cx.fillStyle=dim?'rgba(220,210,255,.45)':n.j==null?'rgba(255,255,255,.6)':n.j<3?'#ffe08a':'#ff8a8a';cx.lineWidth=3;cx.strokeStyle='#120a24';cx.strokeText(p.s,x,y);cx.fillText(p.s,x,y);x+=cx.measureText(p.s).width}};
 const v=S.notes[S.lines[cur][0]].v;if(S.reps>1){cx.font='700 10px Galmuri11,system-ui,sans-serif';cx.fillStyle='#c69cff';cx.textAlign='left';cx.fillText(`${v+1}절`,g.left,by+12)}
 line(cur,by+fs+4,fs,false);line(cur+1,by+fs*2+12,Math.round(fs*.75),true)}
function shadeC(c){return typeof shade==='function'?shade(c,-50):'#333'}

// ---------------- 결과 · 기록 ----------------
const bestKey=id=>'mochi_rm_'+id+(diff==='easy'?'':'_'+diff)+(full?'_full':'');
function best(id){try{return +localStorage.getItem(bestKey(id))||0}catch(e){return 0}}
function rankOf(a){return a>=.95?'S':a>=.85?'A':a>=.7?'B':a>=.5?'C':'D'}
function results(){if(!running)return;const n=S.notes.length,acc=n?S.acc/n:0,rk=rankOf(acc),b=best(S.song.id);let extra='';if((G.comp&&G.comp.is('rhythm'))){if(!S.over&&G.rec)G.rec('rhythm',S.score,S.song.name);G.comp.report('rhythm',{ok:!S.over,spd,full,acc:Math.round(acc*100),song:S.song.name});return}if(!S.over&&G.rec)G.rec('rhythm',S.score,S.song.name);if(!S.over&&G.earn)G.earn('rhythm',1,1,S.cnt[3]===0&&S.wrong===0?1:0);
 if(!S.over&&S.score>b){try{localStorage.setItem(bestKey(S.song.id),String(S.score))}catch(e){}extra=`<p class="txt" style="color:#ffd23f">${b?'새 기록!':'첫 기록이에요!'}</p>`}else extra=`<p class="txt">최고 점수 ${b}</p>`;
 if(!S.over&&S.cnt[3]===0&&S.wrong===0)extra+=`<p class="txt" style="color:#7dff8a">풀 콤보! 노래를 끝까지 다 연주했어요</p>`;
 if(S.over)extra=`<p class="txt" style="color:#ff7a7a">오답 ${S.wmax}개! 게임 오버 (${DIFF[diff][0]})</p>`+extra.replace(/새 기록!|첫 기록이에요!/,m=>m);
 openPanel('rmres',S.over?'게임 오버':'리듬 모찌 결과',`<p class="txt" style="font-size:40px;text-align:center;color:${S.over?'#ff7a7a':'#ffd23f'};margin:4px 0">${S.over?'실패':rk}</p>${extra}
  <div class="rcres"><div class="q"><b>점수</b><span style="float:right">${S.score}</span></div><div class="q"><b>정확도</b><span style="float:right">${Math.round(acc*100)}%</span></div><div class="q"><b>최대 콤보</b><span style="float:right">${S.maxCombo}</span></div>
  <div class="q">퍼펙트 ${S.cnt[0]} · 그레이트 ${S.cnt[1]} · 굿 ${S.cnt[2]} · 미스 ${S.cnt[3]} · 오답 ${S.wrong}</div></div>
  <div class="btns"><button class="pb main" id="rmAgain">다시 하기</button><button class="pb" id="rmList">다른 노래</button><button class="pb" id="rmBack">광장으로</button></div>`,
  p=>{const song=S.song;p.querySelector('#rmAgain').onclick=()=>{closePanel();start(song)};p.querySelector('#rmList').onclick=()=>{closePanel();stop(true);openLobby()};p.querySelector('#rmBack').onclick=()=>{closePanel();stop()}})}

// ---------------- 노래 고르기 ----------------
const TABS=[['kids','동요·민요'],['classic','명곡·클래식']];
function openLobby(){if(typeof closePanel==='function'&&panelKind)closePanel();running=false;cancelAnimationFrame(raf);
 $('app').classList.add('inrhythm');$('rhythm').style.display='block';$('rhythm').classList.add('sel');G.scene='rhythm';selOpenT=performance.now();renderSel()}
let selOpenT=0;const selOk=()=>performance.now()-selOpenT>450;
function renderSel(){const el=$('rmSel'),star=n=>'★'.repeat(n)+'☆'.repeat(4-n),list=SONGS.map((s,i)=>[s,i]).filter(([s])=>s.g===tab);
 if(!list.some(([,i])=>i===selI))selI=list[0][1];
 el.innerHTML=`<div class="rmhd"><b>리듬 모찌 · 노래 고르기</b><button class="nb glass" id="rmSelX">나가기</button></div>
${TABS.length<2?'':`<div class="rmrow">${TABS.map(([k,l])=>`<button class="rmb${tab===k?' on':''}" data-t="${k}">${l}</button>`).join('')}</div>`}
 <div class="rmsongs">${list.map(([s,i])=>{const b=best(s.id);return`<button class="rmsong${i===selI?' on':''}" data-i="${i}"><b>${esc(s.name)}</b><small>${esc(s.by)} · ${star(s.lv)}${s.ly?' · 가사':''}${b?` · 최고 ${b}`:''}</small></button>`}).join('')}</div>
 <div class="rmopt"><span>난이도</span>${Object.entries(DIFF).map(([k,[l,n]])=>`<button class="rmb${diff===k?' on':''}" data-d="${k}">${l}<small>오답 ${n}개</small></button>`).join('')}</div>
 <div class="rmopt"><span>길이</span><button class="rmb${!full?' on':''}" data-f="0">짧게<small>1절</small></button><button class="rmb${full?' on':''}" data-f="1">완곡<small>끝까지</small></button><button class="rmb${readLy?' on':''}" data-rd="${readLy?0:1}">${readLy?'가사 읽기 켜짐':'가사 읽기 꺼짐'}<small>가사를 읽어 줘요</small></button><button class="rmb${voice?' on':''}" data-v="${voice?0:1}">${voice?'노래 부르기 켜짐':'노래 부르기 꺼짐'}<small>가사를 음으로</small></button></div>
 <div class="rmopt"><span>속도</span>${[['slow','느리게'],['mid','보통'],['fast','빠르게']].map(([k,l])=>`<button class="rmb${speed===k?' on':''}" data-s="${k}">${l}</button>`).join('')}</div>
 <button class="rmgo" id="rmGo">▶ ${esc(SONGS[selI].name)} 시작</button>`;
 el.querySelector('#rmSelX').onclick=()=>selOk()&&stop();
 el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{if(!selOk())return;tab=b.dataset.t;renderSel()});
 el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(!selOk())return;selI=+b.dataset.i;audio();preview(SONGS[selI]);renderSel()});
 el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{if(!selOk())return;full=b.dataset.f==='1';renderSel()});
 el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(!selOk())return;diff=b.dataset.d;renderSel()});
 el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(!selOk())return;speed=b.dataset.s;renderSel()});
 el.querySelectorAll('[data-rd]').forEach(b=>b.onclick=()=>{readLy=b.dataset.rd==='1';renderSel();if(readLy&&TTS){try{TTS.cancel();const u=new SpeechSynthesisUtterance('가사를 읽어 줄게요');u.lang='ko-KR';const v=koVoice();if(v)u.voice=v;TTS.speak(u)}catch(e){}}});
 el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{if(!selOk())return;voice=b.dataset.v==='1';renderSel();if(voice){audio();if(!noiseBuf)hat(0,0);sing('라',523,.4)}});
 el.querySelector('#rmGo').onclick=()=>{if(!selOk())return;audio();start(SONGS[selI])}}
function preview(song){if(!ac)return;const p=parse(song);for(const n of p.notes.slice(0,8))tone(n.f,n.len,n.t)}

// ---------------- 시작 · 끝 ----------------
function loop(){if(!running)return;try{step(Math.min(.05,1/60));draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)}
let lastF=0;function loopT(ts){if(!running)return;const dt=Math.min(.05,(ts-(lastF||ts))/1000);lastF=ts;try{step(dt);draw()}catch(e){console.error(e)}raf=requestAnimationFrame(loopT)}
function start(song){cv=$('rmCv');cx=cv.getContext('2d');audio();if(readLy&&TTS){try{TTS.cancel();const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='ko-KR';TTS.speak(u)}catch(e){}}// 아이폰: 누를 때 한 번 깨워야 나중에 읽어요
 if(running)cancelAnimationFrame(raf);S=newState(song);
 $('app').classList.add('inrhythm');$('rhythm').style.display='block';$('rhythm').classList.remove('sel');resize();G.scene='rhythm';running=true;lastF=0;raf=requestAnimationFrame(loopT)}
function stop(toLobby){running=false;cancelAnimationFrame(raf);ttsStop();if(toLobby)return;
 $('rhythm').classList.remove('sel');$('rhythm').style.display='none';$('app').classList.remove('inrhythm');G.scene='plaza';const p=PLAZA.portals.find(q=>q.game==='rhythm')||PLAZA.spawn;G.placeAt(p);P.dir={x:0,y:1};G.fade=1;toast('광장으로 돌아왔어요')}
addEventListener('resize',()=>{if(running)setTimeout(resize,60)});
$('rmPrev').onclick=()=>{if(!running)return;openLobby()};
$('rmExit').onclick=()=>showDialog('리듬 모찌 나가기','광장으로 돌아갈까요?',[{label:'계속 하기'},{label:'나가기',main:true,fn:()=>stop()}]);
document.querySelectorAll('#rmPads button').forEach(b=>{const l=+b.dataset.l;b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('on');hit(l)});for(const ev of ['pointerup','pointercancel','pointerleave'])b.addEventListener(ev,()=>b.classList.remove('on'))});
const KEYS={d:0,f:1,j:2,k:3,arrowleft:0,arrowdown:1,arrowup:2,arrowright:3};
addEventListener('keydown',e=>{if(!running||e.repeat)return;const l=KEYS[e.key.toLowerCase()];if(l==null)return;e.preventDefault();const b=document.querySelector(`#rmPads [data-l="${l}"]`);b&&b.classList.add('on');hit(l)});
addEventListener('keyup',e=>{const l=KEYS[e.key.toLowerCase()];if(l==null)return;const b=document.querySelector(`#rmPads [data-l="${l}"]`);b&&b.classList.remove('on')});
return{get readLy(){return readLy},get state(){return S},songT,setRead(v){readLy=!!v},sing:(c,f,d)=>{audio();if(!noiseBuf)hat(0,0);sing(c,f,d||.4)},get voice(){return voice},start,stop,openLobby,hit,SONGS,setFull(v){full=v},setSpd(v){spd=v||1},get full(){return full},setDiff(d){diff=d},parse,get state(){return S},get running(){return running},get t(){return S?songT():0}}})();
G.Rhythm=Rhythm;
G.on('enterGame',id=>{if(id==='rhythm')Rhythm.openLobby()});
