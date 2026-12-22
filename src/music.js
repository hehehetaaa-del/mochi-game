
// =====================================================================
//  배경 음악 — 맵·게임마다 직접 만든 8비트 음악 (파일 없이 브라우저 소리로 연주)
//  새 맵을 만들면 SONGS에 곡을 하나 더하고 want()에 연결하면 돼요.
// =====================================================================
const Music=(()=>{
// 한 마디 = 8칸(8분음표). '-' 앞 음 늘이기, '.' 쉼. 드럼: k 킥, s 스네어, h 하이햇
const SONGS={
 comp:{n:'경쟁전',bpm:132,lw:'square',bw:'triangle',lv:.4,echo:1,lead:'C5 - G4 - C5 - E5 - | D5 - - - B4 - G4 - | C5 - E5 - G5 - E5 - | F5 - - - D5 - - - | E5 - C5 - A4 - C5 - | D5 - B4 - G4 - B4 - | C5 - E5 - D5 - B4 - | C5 - - - G5 - - -',bass:'C2 - C3 - C2 - C3 - | G1 - G2 - G1 - G2 - | A1 - A2 - A1 - A2 - | F1 - F2 - G1 - G2 - | C2 - C3 - A1 - A2 - | G1 - G2 - G1 - G2 - | F1 - F2 - G1 - G2 - | C2 - C3 - C2 - - -',drum:'k . s . k k s h'},
 bg:{n:'모찌 서바이벌',bpm:92,lw:'sawtooth',bw:'square',lv:.42,echo:1,lead:'D4 - - - F4 - E4 D4 | A4 - - - G4 - F4 - | D4 - - - F4 - G4 A4 | A#4 - - - A4 - - - | D5 - - - C5 - A#4 A4 | G4 - - - F4 - E4 - | D4 - F4 - A4 - G4 F4 | D4 - - - - - - -',bass:'D2 - D2 - D2 - D2 - | F2 - F2 - F2 - F2 - | D2 - D2 - D2 - D2 - | A#1 - A#1 - A1 - A1 - | D2 - D2 - D2 - D2 - | G1 - G1 - A1 - A1 - | D2 - D2 - C2 - C2 - | D2 - - - D2 - - -',drum:'k . s . k k s .'},
 nether:{bpm:96,lw:'sawtooth',bw:'square',lv:.75,echo:1,lead:'E4 - - - D#4 - E4 - | G4 - - - F#4 - - - | E4 - - - B3 - - - | C4 - D4 - B3 - - - | E4 - - - D#4 - E4 - | A4 - - - G4 - F#4 - | E4 - D#4 - C4 - B3 - | E4 - - - - - - -',bass:'E2 - - - E2 - - - | E2 - - - D2 - - - | C2 - - - C2 - - - | B1 - - - B1 - - - | E2 - - - E2 - - - | A1 - - - A1 - - - | C2 - - - B1 - - - | E2 - - - - - - -',drum:'k . . h s . h . k . k h s . h .'},
 end:{bpm:70,lw:'sine',bw:'triangle',lv:.8,echo:1,lead:'B4 - - - - - F#4 - | D5 - - - C#5 - - - | B4 - - - A4 - - - | F#4 - - - - - - - | G4 - - - - - D5 - | C#5 - - - B4 - - - | A4 - F#4 - E4 - - - | F#4 - - - - - - -',bass:'B1 - - - - - - - | B1 - - - - - - - | G1 - - - - - - - | F#1 - - - - - - - | E1 - - - - - - - | G1 - - - - - - - | A1 - - - - - - - | B1 - - - - - - -',drum:''},
 plaza:{n:'모찌 광장',bpm:120,lw:'square',bw:'triangle',lv:.5,
  lead:'E5 . G5 . C6 . B5 A5 | G5 . E5 . D5 . C5 . | D5 . E5 F5 G5 . A5 . | G5 - - - . . . . | E5 . G5 . C6 . D6 C6 | B5 . A5 . G5 . E5 . | F5 . E5 . D5 . B4 . | C5 - - - . . . .',
  bass:'C3 . G3 . C3 . G3 . | A2 . E3 . A2 . E3 . | F2 . C3 . F2 . C3 . | G2 . D3 . G2 . B2 . | C3 . G3 . C3 . G3 . | E3 . B2 . E3 . B2 . | F2 . C3 . G2 . D3 . | C3 . G2 . C3 - - .',drum:'k . h . s . h h'},
 cave:{n:'수정 동굴',bpm:88,lw:'triangle',bw:'sine',lv:.6,echo:1,
  lead:'A4 - - C5 E5 - - - | D5 - C5 - B4 - - - | A4 - - E5 G5 - F5 E5 | E5 - - - . . . . | F4 - - A4 C5 - - - | B4 - A4 - G#4 - - - | A4 - C5 - E5 - D5 C5 | A4 - - - . . . .',
  bass:'A2 - - - E2 - - - | D2 - - - G2 - - - | A2 - - - C3 - - - | E2 - - - - - - - | F2 - - - C3 - - - | E2 - - - E2 - - - | A2 - - - D2 - - - | A2 - - - - - - -',drum:'k . . . . . h .'},
 castle:{n:'슬라임 성벽 방어',bpm:128,lw:'square',bw:'triangle',lv:.45,
  lead:'D5 . D5 E5 F5 . A5 . | G5 . F5 E5 D5 . . . | C5 . C5 D5 E5 . G5 . | F5 . E5 D5 C#5 . . . | D5 . F5 . A5 . D6 . | C6 . A5 . Bb5 . G5 . | A5 . F5 . E5 . C#5 . | D5 - - - . . . .',
  bass:'D3 D3 A2 A2 D3 D3 A2 A2 | Bb2 Bb2 F2 F2 Bb2 Bb2 F2 F2 | C3 C3 G2 G2 C3 C3 G2 G2 | A2 A2 E2 E2 A2 A2 A2 . | D3 D3 A2 A2 D3 D3 A2 A2 | F2 F2 C3 C3 G2 G2 D3 D3 | A2 A2 E2 E2 A2 A2 C#3 C#3 | D3 - - - . . . .',drum:'k . s . k k s .'},
 tag:{n:'모찌 술래잡기',bpm:150,lw:'square',bw:'triangle',lv:.42,
  lead:'F5 A5 C6 A5 F5 . C5 . | D5 F5 A5 F5 D5 . A4 . | Bb4 D5 F5 D5 C5 E5 G5 E5 | F5 . A5 . F5 . . . | C6 . A5 . Bb5 . G5 . | A5 . F5 . G5 . E5 . | F5 G5 A5 Bb5 C6 . A5 . | F5 - - - . . . .',
  bass:'F2 . C3 . F2 . C3 . | D2 . A2 . D2 . A2 . | Bb2 . F2 . C3 . G2 . | F2 . C3 . F2 . . . | F2 . C3 . G2 . C3 . | D2 . A2 . C3 . G2 . | Bb2 . C3 . C3 . E2 . | F2 - - - . . . .',drum:'k h s h k k s h'},
 jump:{n:'모찌 점프 타워',bpm:140,lw:'square',bw:'triangle',lv:.42,
  lead:'G4 B4 D5 G5 D5 B4 G4 . | A4 C5 E5 A5 E5 C5 A4 . | B4 D5 F#5 B5 F#5 D5 B4 . | C5 E5 G5 C6 G5 E5 C5 . | D5 . G5 . B5 . A5 G5 | E5 . G5 . A5 . . . | C5 . E5 . F#5 . A5 . | G5 - - - . . . .',
  bass:'G2 . . . G2 . D3 . | A2 . . . A2 . E3 . | B2 . . . B2 . F#2 . | C3 . . . C3 . G2 . | G2 . D3 . G2 . D3 . | C3 . G2 . C3 . G2 . | A2 . E2 . D3 . D3 . | G2 - - - . . . .',drum:'k . h . s . h .'},
 kart0:{n:'카트 · 모찌 마을 서킷',bpm:152,lw:'square',bw:'triangle',lv:.42,
  lead:'C5 . E5 G5 . E5 G5 A5 | G5 . E5 C5 . D5 E5 . | F5 . A5 C6 . A5 G5 F5 | E5 . D5 C5 D5 - - . | C5 . E5 G5 . E5 G5 C6 | B5 . G5 E5 . G5 A5 . | F5 . E5 D5 . E5 F5 G5 | C5 - - - . . G4 .',
  bass:'C3 C3 G2 C3 . C3 G2 C3 | A2 A2 E2 A2 . A2 E2 A2 | F2 F2 C3 F2 . F2 C3 F2 | G2 G2 D3 G2 . G2 D3 G2 | C3 C3 G2 C3 . C3 G2 C3 | E3 E3 B2 E3 . E3 B2 E3 | F2 F2 C3 F2 G2 G2 D3 G2 | C3 - - - . . G2 .',drum:'k h s h k k s h'},
 kart1:{n:'카트 · 사막 협곡',bpm:140,lw:'sawtooth',bw:'triangle',lv:.3,
  lead:'E5 . F5 . G#5 . A5 . | G#5 . F5 . E5 - - . | E5 . F5 . G#5 . B5 . | A5 . G#5 F5 E5 - - . | C6 . B5 . A5 . G#5 . | A5 . G#5 . F5 . E5 . | D5 . E5 . F5 . G#5 . | E5 - - - . . . .',
  bass:'E2 . E2 E3 E2 . E2 E3 | F2 . F2 F3 E2 . E2 E3 | E2 . E2 E3 E2 . E2 E3 | D2 . D2 D3 E2 . E2 E3 | A2 . A2 A3 A2 . A2 A3 | F2 . F2 F3 E2 . E2 E3 | D2 . D2 D3 F2 . F2 F3 | E2 - - - . . . .',drum:'k . s k . k s .'},
 kart2:{n:'카트 · 얼음 수정 고개',bpm:128,lw:'sine',bw:'triangle',lv:.6,echo:1,
  lead:'E6 . C#6 . A5 . C#6 . | E6 . F#6 . E6 - - . | D6 . B5 . G#5 . B5 . | E6 . D6 . C#6 - - . | A5 . C#6 . E6 . A6 . | G#6 . E6 . F#6 - - . | D6 . C#6 . B5 . G#5 . | A5 - - - . . . .',
  bass:'A2 . E3 . A2 . E3 . | F#2 . C#3 . F#2 . C#3 . | E2 . B2 . E2 . B2 . | A2 . E3 . A2 . E3 . | A2 . E3 . A2 . E3 . | C#3 . G#2 . F#2 . C#3 . | D3 . A2 . E2 . B2 . | A2 - - - . . . .',drum:'k . h . s . h .'},
 kart4:{n:'카트 · 벚꽃 강변 길',bpm:138,lw:'triangle',bw:'triangle',lv:.6,
  lead:'A5 . C#6 . E6 . C#6 A5 | B5 . A5 . F#5 - - . | D5 . F#5 . A5 . B5 A5 | E5 - - - . . E5 . | A5 . C#6 . E6 . F#6 E6 | D6 . C#6 . B5 . A5 . | F#5 . A5 . B5 . G#5 . | A5 - - - . . . .',
  bass:'A2 . E3 . A2 . E3 . | F#2 . C#3 . F#2 . C#3 . | D2 . A2 . D2 . A2 . | E2 . B2 . E2 . B2 . | A2 . E3 . A2 . E3 . | D2 . A2 . D2 . A2 . | B1 . F#2 . E2 . B2 . | A2 - - - . . . .',drum:'k h s h k h s h'},
 kart5:{n:'카트 · 사탕 나라',bpm:150,lw:'square',bw:'square',lv:.36,
  lead:'C6 . G5 . E5 . G5 . | A5 C6 . A5 G5 - - . | F5 . A5 . C6 . A5 . | G5 E5 . C5 D5 - - . | C6 . G5 . E5 . G5 . | A5 C6 . D6 E6 - - . | D6 . C6 . B5 . G5 . | C6 - - - . . . .',
  bass:'C3 . G2 . C3 . G2 . | F2 . C3 . F2 . C3 . | F2 . C3 . F2 . C3 . | G2 . D3 . G2 . D3 . | C3 . G2 . C3 . G2 . | A2 . E3 . A2 . E3 . | G2 . D3 . G2 . D3 . | C3 - - - . . . .',drum:'k . s . k k s .'},
 kart6:{n:'카트 · 한밤 네온 시티',bpm:156,lw:'sawtooth',bw:'square',lv:.3,echo:1,
  lead:'E5 . E5 B5 . E5 A5 . | G5 . F#5 . D5 . E5 . | E5 . E5 B5 . E5 C6 . | B5 . A5 . G5 . F#5 . | C6 . B5 . A5 . G5 . | A5 . G5 . F#5 . D5 . | E5 . G5 . B5 . D6 . | E6 - - - . . . .',
  bass:'E2 E2 E3 E2 E2 E3 E2 E3 | C2 C2 C3 C2 D2 D2 D3 D2 | E2 E2 E3 E2 E2 E3 E2 E3 | C2 C2 C3 C2 B1 B1 B2 B1 | A1 A1 A2 A1 A1 A2 A1 A2 | C2 C2 C3 C2 D2 D2 D3 D2 | E2 E2 E3 E2 G2 G2 G3 G2 | E2 - - - . . . .',drum:'k h s h k h s s'},
 kart7:{n:'카트 · 야자수 해안 도로',bpm:120,lw:'triangle',bw:'sine',lv:.62,
  lead:'G5 . . E5 G5 . A5 . | G5 . E5 . D5 - - . | C5 . . E5 G5 . C6 . | B5 . A5 . G5 - - . | A5 . . F5 A5 . C6 . | B5 . G5 . E5 - - . | F5 . A5 . G5 . D5 . | C5 - - - . . . .',
  bass:'C3 . . G2 C3 . . G2 | A2 . . E2 A2 . . E2 | F2 . . C3 F2 . . C3 | G2 . . D3 G2 . . D3 | F2 . . C3 F2 . . C3 | E2 . . B2 A2 . . E2 | D2 . . A2 G2 . . D3 | C3 - - - . . . .',drum:'k . h k s . h .'},
 kart8:{n:'카트 · 단풍 숲 고개',bpm:132,lw:'square',bw:'triangle',lv:.4,
  lead:'D5 . F5 . A5 . G5 F5 | E5 . C5 . D5 - - . | F5 . A5 . C6 . Bb5 A5 | G5 . E5 . F5 - - . | D6 . C6 . A5 . F5 . | G5 . A5 . Bb5 . G5 . | A5 . F5 . E5 . C#5 . | D5 - - - . . . .',
  bass:'D2 . A2 . D3 . A2 . | C2 . G2 . C3 . G2 . | F2 . C3 . F3 . C3 . | C2 . G2 . F2 . C3 . | Bb1 . F2 . Bb2 . F2 . | G1 . D2 . G2 . D2 . | A1 . E2 . A2 . E2 . | D2 - - - . . . .',drum:'k h s h k k s h'},
 kart9:{n:'카트 · 별빛 우주 정거장',bpm:144,lw:'sine',bw:'sawtooth',lv:.5,echo:1,
  lead:'B5 . F#5 . D5 . F#5 . | G5 . F#5 . E5 . . . | A5 . E5 . C#5 . E5 . | F#5 . E5 . D5 . . . | B5 . D6 . F#6 . E6 . | D6 . C#6 . B5 . A5 . | G5 . A5 . B5 . C#6 . | B5 - - - . . . .',
  bass:'B1 B2 B1 B2 B1 B2 B1 B2 | G1 G2 G1 G2 G1 G2 G1 G2 | A1 A2 A1 A2 A1 A2 A1 A2 | F#1 F#2 F#1 F#2 F#1 F#2 F#1 F#2 | B1 B2 B1 B2 B1 B2 B1 B2 | G1 G2 G1 G2 A1 A2 A1 A2 | E2 E3 E2 E3 F#2 F#3 F#2 F#3 | B1 - - - . . . .',drum:'k . h . s . h h'},
 kart10:{n:'카트 · 정글 유적 순환로',bpm:136,lw:'triangle',bw:'triangle',lv:.55,
  lead:'E5 . G5 . A5 . G5 . | E5 . D5 . C5 . . . | D5 . F5 . G5 . A5 . | G5 . F5 . E5 . . . | A5 . C6 . B5 . A5 . | G5 . E5 . G5 . A5 . | D5 . E5 . F5 . G5 . | E5 - - - . . . .',
  bass:'A1 A2 A1 A2 A1 A2 A1 A2 | C2 C3 C2 C3 C2 C3 C2 C3 | D2 D3 D2 D3 D2 D3 D2 D3 | E2 E3 E2 E3 E2 E3 E2 E3 | F2 F3 F2 F3 F2 F3 F2 F3 | C2 C3 C2 C3 C2 C3 C2 C3 | D2 D3 D2 D3 E2 E3 E2 E3 | A1 - - - . . . .',drum:'k . h . s . h h'},
 kart11:{n:'카트 · 산호 바다 순환 도로',bpm:126,lw:'sine',bw:'triangle',lv:.62,echo:1,
  lead:'C5 . E5 . G5 . E5 . | D5 . F5 . A5 . F5 . | E5 . G5 . B5 . G5 . | A5 . G5 . E5 . . . | C6 . B5 . A5 . G5 . | F5 . E5 . D5 . E5 . | F5 . A5 . G5 . E5 . | C5 - - - . . . .',
  bass:'C2 C3 C2 C3 C2 C3 C2 C3 | D2 D3 D2 D3 D2 D3 D2 D3 | E2 E3 E2 E3 E2 E3 E2 E3 | A1 A2 A1 A2 A1 A2 A1 A2 | F2 F3 F2 F3 F2 F3 F2 F3 | D2 D3 D2 D3 D2 D3 D2 D3 | F2 F3 F2 F3 G2 G3 G2 G3 | C2 - - - . . . .',drum:'k . . h s . . h'},
 kart12:{n:'카트 · 달빛 오로라 고원',bpm:118,lw:'sine',bw:'sine',lv:.55,echo:1,
  lead:'A5 . . E5 . . C6 . | B5 . . G5 . . E6 . | D6 . C6 . B5 . A5 . | G5 - - - E5 . . . | A5 . . C6 . . E6 . | D6 . . B5 . . G5 . | C6 . B5 . A5 . G5 . | A5 - - - . . . .',
  bass:'A1 - A2 - A1 - A2 - | G1 - G2 - G1 - G2 - | F1 - F2 - F1 - F2 - | E1 - E2 - E1 - E2 - | A1 - A2 - A1 - A2 - | D2 - D3 - D2 - D3 - | F1 - F2 - E1 - E2 - | A1 - - - . . . .',drum:'k . . . s . . .'},
 kart3:{n:'카트 · 용암 성 탈출',bpm:164,lw:'square',bw:'sawtooth',lv:.38,
  lead:'D5 D5 . D5 F5 . D5 . | C5 C5 . C5 E5 . C5 . | Bb4 Bb4 . Bb4 D5 . Bb4 . | A4 . C#5 . E5 . A5 . | D6 . C6 . A5 . F5 . | G5 . F5 . E5 . C5 . | D5 . F5 . A5 . C#6 . | D6 - - - . . . .',
  bass:'D2 D3 D2 D3 D2 D3 D2 D3 | C2 C3 C2 C3 C2 C3 C2 C3 | Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 | A1 A2 A1 A2 A1 A2 A1 A2 | D2 D3 D2 D3 D2 D3 D2 D3 | G2 G3 G2 G3 C2 C3 C2 C3 | A1 A2 A1 A2 A1 A2 A1 A2 | D2 - - - . . . .',drum:'k h s h k h s s'},
 curl:{n:'모찌 컬링',bpm:100,lw:'triangle',bw:'sine',lv:.6,
  lead:'F5 - - D5 Bb4 - - . | C5 - D5 - Eb5 - - . | D5 - - Bb4 G4 - - . | A4 - Bb4 - C5 - - . | F5 - - G5 F5 - D5 . | Eb5 - F5 - G5 - - . | F5 - Eb5 - D5 - C5 . | Bb4 - - - . . . .',
  bass:'Bb2 - - - F2 - - - | Eb2 - - - F2 - - - | G2 - - - D2 - - - | F2 - - - F2 - - - | Bb2 - - - D3 - - - | Eb2 - - - C2 - - - | F2 - - - F2 - - - | Bb2 - - - . . . .',drum:'k . . . s . . .'},
 duel:{n:'모찌 결투',bpm:152,lw:'sawtooth',bw:'square',lv:.3,
  lead:'E5 . E5 G5 . E5 D5 . | E5 . B4 . D5 . E5 . | G5 . G5 A5 . G5 F#5 . | G5 . D5 . F#5 . G5 . | A5 . G5 . F#5 . E5 . | D5 . E5 . F#5 . B5 . | A5 . G5 . F#5 . D5 . | E5 - - - . . . .',
  bass:'E2 E2 E3 E2 E2 E3 E2 E3 | E2 E2 E3 E2 D2 D3 D2 D3 | G1 G1 G2 G1 G1 G2 G1 G2 | D2 D2 D3 D2 B1 B2 B1 B2 | A1 A1 A2 A1 A1 A2 A1 A2 | D2 D2 D3 D2 D2 D3 D2 D3 | C2 C2 C3 C2 D2 D3 D2 D3 | E2 - - - . . . .',drum:'k h s h k k s h'},
 liar:{n:'모찌 라이어 · 수상한 탁자',bpm:96,lw:'triangle',bw:'sine',lv:.5,
  lead:'D5 . F5 . A5 - G5 . | F5 . E5 . D5 - - . | C#5 . E5 . G5 - F5 . | E5 - - - . . . . | D5 . F5 . A5 . D6 . | C6 . A5 . F5 . D5 . | Bb4 . D5 . E5 . C#5 . | D5 - - - . . . .',
  bass:'D2 . A2 . D2 . A2 . | D2 . A2 . D2 . A2 . | A1 . E2 . A1 . E2 . | A1 . C#2 . E2 . A1 . | D2 . A2 . D2 . A2 . | F2 . C3 . F2 . C3 . | Bb1 . F2 . A1 . E2 . | D2 - - - . . . .',drum:'k . h . s . h .'},
 hide:{n:'모찌 숨바꼭질',bpm:118,lw:'triangle',bw:'square',lv:.45,
  lead:'E5 . . G5 . . E5 . | D#5 . . F#5 . . D#5 . | E5 . G5 . B5 . A5 G5 | F#5 - - - . . . . | C6 . . A5 . . C6 . | B5 . . G5 . . B5 . | A5 . F#5 . D#5 . B4 . | E5 - - - . . . .',
  bass:'E2 . B2 . E2 . B2 . | B1 . F#2 . B1 . F#2 . | E2 . B2 . G2 . B2 . | B1 . D#2 . F#2 . B1 . | A1 . E2 . A1 . E2 . | E2 . B2 . E2 . B2 . | B1 . F#2 . B1 . D#2 . | E2 - - - . . . .',drum:'k . h k s . h .'},
 timestop:{n:'타임 스톱',bpm:116,lw:'square',bw:'triangle',lv:.42,
  lead:'E5 . B4 . E5 . B4 . | F#5 . E5 . D#5 . B4 . | C#5 . E5 . A5 . G#5 . | F#5 - - - . . . . | E5 . G#5 . B5 . G#5 . | A5 . F#5 . D#5 . B4 . | C#5 . D#5 . E5 . F#5 . | E5 - - - . . . .',
  bass:'E2 . E3 . E2 . E3 . | B1 . B2 . B1 . B2 . | A1 . A2 . A1 . A2 . | B1 . B2 . B1 . B2 . | E2 . E3 . E2 . E3 . | B1 . B2 . B1 . B2 . | A1 . A2 . B1 . B2 . | E2 - - - . . . .',drum:'k h h h s h h h'},
 balloon:{n:'물풍선 전쟁',bpm:128,lw:'square',bw:'triangle',lv:.42,
  lead:'G5 . E5 . C5 E5 G5 . | A5 . G5 . E5 . . . | F5 . D5 . B4 D5 F5 . | G5 . F5 . D5 . . . | E5 . G5 . C6 . G5 . | A5 . C6 . D6 . C6 . | B5 . G5 . A5 . F5 . | C6 - - - . . . .',
  bass:'C3 . E3 . G2 . E3 . | F2 . A2 . C3 . A2 . | G2 . B2 . D3 . B2 . | G2 . B2 . G2 . . . | C3 . E3 . G2 . E3 . | F2 . A2 . F2 . A2 . | G2 . B2 . G2 . B2 . | C3 - - - . . . .',drum:'k . s . k . s h'},
 draw:{n:'그림 맞히기',bpm:92,lw:'triangle',bw:'sine',lv:.6,
  lead:'A5 - G5 - F5 - . . | E5 - F5 - G5 - - . | D5 - E5 - F5 - . . | C5 - - - . . . . | A5 - C6 - Bb5 - A5 . | G5 - - E5 F5 - . . | D5 - F5 - E5 - C5 . | F5 - - - . . . .',
  bass:'F2 - - - A2 - - - | Bb2 - - - C3 - - - | D2 - - - F2 - - - | C2 - - - C2 - - - | F2 - - - A2 - - - | C3 - - - A2 - - - | Bb2 - - - C3 - - - | F2 - - - . . . .',drum:'k . h . s . h .'},
 oneblock:{n:'원블록 · 낮',bpm:104,lw:'triangle',bw:'triangle',lv:.55,
  lead:'D5 - G5 - B5 - A5 G5 | A5 - - - E5 - - . | C5 - E5 - G5 - F#5 E5 | D5 - - - . . . . | G5 - B5 - D6 - C6 B5 | C6 - - - G5 - - . | A5 - G5 - F#5 - E5 F#5 | G5 - - - . . . .',
  bass:'G2 - D3 - G2 - D3 - | C3 - G2 - C3 - G2 - | A2 - E3 - A2 - E3 - | D3 - A2 - D3 - A2 - | E2 - B2 - E2 - B2 - | C3 - G2 - C3 - G2 - | D3 - A2 - D3 - C3 - | G2 - - - . . . .',drum:'k . h . s . h .'},
 obnight:{n:'원블록 · 밤',bpm:76,lw:'sine',bw:'sine',lv:.7,echo:1,
  lead:'E5 - - - G5 - - - | F#5 - - - D5 - - - | E5 - - - B4 - - - | C5 - - - B4 - - - | E5 - - - G5 - A5 - | B5 - - - A5 - - - | G5 - - - F#5 - D5 - | E5 - - - - - - -',
  bass:'E2 - - - - - - - | D2 - - - - - - - | C2 - - - - - - - | B1 - - - - - - - | E2 - - - - - - - | G2 - - - - - - - | C2 - - - D2 - - - | E2 - - - - - - -',drum:''}};
// 어느 곡을 틀지: 장면 → 곡 (리듬 모찌는 노래 게임이라 배경 음악을 끄고, 그 밖의 새 맵은 광장 곡)
function want(){if(!G.started)return'plaza';const s=G.scene;
 if(s==='plaza')return typeof panelKind==='string'&&/^comp/.test(panelKind)?'comp':G.mapId==='cave'?'cave':'plaza';
 if(s==='rhythm')return null;
 if(s==='bg'){const ph=G.BG&&G.BG.phase;return ph==='plane'||ph==='end'||ph==='fall'||ph==='chute'?'bg':null}
 if(s==='kart'){const st=G.Kart&&G.Kart.state;return'kart'+((st&&st.tk)|0)}
 if(s==='oneblock'){const st=G.OneBlock&&G.OneBlock.state;if(st&&st.disc&&SONGS[st.disc])return st.disc;if(st&&st.dim==='n')return'nether';if(st&&st.dim==='e')return'end';if(st&&st.set){const ph=(st.t/st.set.day)%1;if(ph>.47&&ph<.93)return'obnight'}return'oneblock'}
 return SONGS[s]?s:'plaza'}
// ---------------- 연주기 ----------------
const NOTE={C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11};
const freq=t=>{const m=/^([A-G][#b]?)(\d)$/.exec(t);if(!m)return 0;return 440*Math.pow(2,(NOTE[m[1]]+(+m[2]+1)*12-69)/12)};
function parse(str){const toks=str.replace(/\|/g,' ').trim().split(/\s+/),out=[];for(let i=0;i<toks.length;i++){const t=toks[i];if(t==='-'||t==='.')continue;let len=1;while(toks[i+len]==='-')len++;out.push({i,len,f:freq(t)})}return{ev:out,n:toks.length}}
const cache={};const song=k=>cache[k]||(cache[k]={...SONGS[k],L:parse(SONGS[k].lead),Bs:parse(SONGS[k].bass)});
let ac=null,master=null,noiseBuf=null,cur=null,step=0,nextT=0,timer=0,on=true;
function ensure(){if(ac)return true;try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0;master.connect(ac.realDestination||ac.destination);
 noiseBuf=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return true}catch(e){return false}}
function tone(f,t,dur,type,vol,echo){if(!f)return;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.connect(g);g.connect(master);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.setValueAtTime(vol*.8,t+Math.max(.02,dur*.6));g.gain.linearRampToValueAtTime(0,t+dur);o.start(t);o.stop(t+dur+.02);
 if(echo){const o2=ac.createOscillator(),g2=ac.createGain();o2.type=type;o2.frequency.setValueAtTime(f,t);o2.connect(g2);g2.connect(master);const e=t+.22;g2.gain.setValueAtTime(0,e);g2.gain.linearRampToValueAtTime(vol*.3,e+.01);g2.gain.linearRampToValueAtTime(0,e+dur);o2.start(e);o2.stop(e+dur+.02)}}
function drum(k,t){if(k==='k'){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);o.connect(g);g.connect(master);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.start(t);o.stop(t+.16)}
 else{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;f.type=k==='h'?'highpass':'bandpass';f.frequency.value=k==='h'?7000:1800;s.connect(f);f.connect(g);g.connect(master);const L=k==='h'?.04:.11;g.gain.setValueAtTime(k==='h'?.12:.25,t);g.gain.exponentialRampToValueAtTime(.001,t+L);s.start(t);s.stop(t+L+.01)}}
function tick(){if(!ac||!cur)return;const S=song(cur),sp=60/S.bpm/2;while(nextT<ac.currentTime+.2){const t=nextT;
  for(const e of S.L.ev)if(e.i===step%S.L.n)tone(e.f,t,e.len*sp*.95,S.lw,.12*S.lv,S.echo);
  for(const e of S.Bs.ev)if(e.i===step%S.Bs.n)tone(e.f,t,e.len*sp*.9,S.bw,.16*S.lv);
  if(S.drum){const ds=S.drum.split(' ');const d=ds[step%ds.length];if(d&&d!=='.')drum(d,t)}
  step++;nextT+=sp}}
function play(k){if(k===cur)return;cur=k;if(!ac)return;const t=ac.currentTime;master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(0,t+.25);
 setTimeout(()=>{if(cur!==k)return;step=0;nextT=ac.currentTime+.05;if(k&&on){master.gain.setValueAtTime(0,ac.currentTime);master.gain.linearRampToValueAtTime(.55*mvol(),ac.currentTime+.5)}},280)}
function mvol(){const v=G.settings.mv;return v==null?1:Math.max(0,Math.min(1,v/100))}
function setVol(){if(ac&&cur&&on){const t=ac.currentTime;master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(.55*mvol(),t)}}
function loop(){if(!ac)return;const w=on?want():null;if(w!==cur)play(w);tick()}
function unlock(){if(!on)return;if(!ensure())return;if(ac.state==='suspended')ac.resume().catch(()=>{});if(!timer)timer=setInterval(loop,50)}
addEventListener('pointerdown',unlock,true);addEventListener('keydown',unlock,true);
function setOn(v){on=!!v;G.settings.music=on?1:0;try{save(true)}catch(e){}if(!on){if(ac){master.gain.cancelScheduledValues(ac.currentTime);master.gain.setValueAtTime(0,ac.currentTime)}cur=null}else unlock();toast(on?'배경 음악 켜짐':'배경 음악 꺼짐')}
setTimeout(()=>{on=G.settings.music!==0},0);
function beep(f,dur,type){if(!ensure())return;if(ac.state==='suspended')ac.resume().catch(()=>{});const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,t);o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+(dur||.5));o.start(t);o.stop(t+(dur||.5)+.05)}
return{setOn,setVol,get on(){return on},toggle(){setOn(!on)},SONGS,get playing(){return cur},want,beep}})();
G.Music=Music;
