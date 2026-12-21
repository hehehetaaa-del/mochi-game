# 모찌 미니게임 — 작업 안내 (Claude용)

픽셀 아트 광장에서 포탈로 여러 미니게임(원블록, 모찌 카트, 리듬 모찌, 술래잡기 등)에 들어가는 웹 게임이에요.

## 사용자와의 약속
- **답은 한국어로** 해요. 쉬운 말로, 결과는 통과/실패 표로 보여 줘요.
- **모든 답의 끝에 두 링크를 코드 블록으로** 붙여요:
  ```
  https://mochi-g1l3.onrender.com/
  ```
  ```
  https://hehehetaaa-del.github.io/mochi-game/
  ```
  옛 링크(mochi-vjh7, taehui04255750-cloud/mochi)는 알려 주지 않아요.
- 바뀌는 것마다: 고치기 → 로컬에서 Playwright로 테스트 → 이 저장소 main에 올리기(사용자가 매번 배포를 원해요) → 결과 보고.
- 사용자가 자기 실수라고 한 건(예: 제작법이 아닌 조합으로 제작 시도) 고치지 않아요.

## 지켜야 할 규칙
- **관리자는 아이디 `이태희` 하나뿐** (`server/server.js`의 `ADMIN_IDS`).
- 비밀번호는 소금+해시로만 저장. 관리자 응답에도 hash/salt/key를 절대 보내지 않아요.
- **숨겨진 퀘스트(왕좌)** 는 업데이트 알림, 경쟁전 안내, 게임 팁 어디에도 쓰지 않아요.
- 경쟁전 규칙이 바뀌면 `src/comp.js`의 `CHANGES` 배열을 고쳐요.
- 사용자가 보이는 변화가 있으면 `src/setup.js`의 `UPD={v:'날짜+글자',...}` 버전을 올리고 항목을 맨 위에 추가해요 (현재 `2026-12-21a`).
- 새 원블록 아이템은 크리에이티브 「모든 아이템」에 저절로 들어가요 (ITEM에서 만들어요).
- 비밀값(DATA_KEY, DATABASE_URL, GH_TOKEN)은 채팅·저장소에 절대 쓰지 않아요. Render의 Environment에만 있어요.

## 구조
- `src/` — 원본. `cd src && python3 build.py` → `src/index.html` (+ `/tmp/p.js`). `node --check /tmp/p.js`로 문법 확인.
  - build.py가 js 파일들을 정해진 순서로 이어 붙여요. 원블록(`oneblock.js` + `obx_*.js`)은 하나의 IIFE라 같은 범위를 써요.
  - 서버 주소는 `src/head.js`의 `SERVER_URL` (`https://mochi-g1l3.onrender.com`).
- **배포용 `index.html`은 저장소 맨 위에** 있어야 해요. 빌드한 뒤 `cp src/index.html index.html`. (`src/index.html`은 올리지 않아요.)
- `server/server.js` — Node 서버(외부 패키지는 `pg` 하나). 계정·기록·순위·멀티플레이.
- `plaza.webp`, `cave.webp`, `race.webp` — 배경 그림 (맨 위).
- `tests/` — Playwright 테스트 일부 (t245~t279)와 테스트 서버 스크립트.

## 배포
- GitHub Pages: main의 맨 위 `index.html`을 1~2분 뒤 자동 반영.
- Render (서비스 `mochi`, 무료, 싱가포르): 이 저장소 main에 연결돼 있어서 **올리면 자동 배포**. Build `npm install`, Start `node server/server.js`.
- 데이터: Neon(Postgres, `mochi_kv` 표, 10초마다)과 이 저장소의 `data` 브랜치(예비, 20초마다)에 `DATA_KEY`로 암호화·압축해서 저장. **`data` 브랜치는 절대 건드리거나 합치지 않아요.**
- `/health`에서 `store: {neon, github}` 상태를 볼 수 있어요.

## 테스트 방법
1. `cd src && python3 build.py`
2. 테스트 폴더 준비: `/tmp/rt5/server/`를 만들고 `tests/*`를 `/tmp/rt5/`에 복사, 그림 파일도 `/tmp/rt5/`에 복사.
3. `cd tests && bash mk.sh` (서버 주소를 localhost:10559로 바꾼 테스트 페이지 생성)
4. `cd /tmp/rt5 && GH_TOKEN= bash srv.sh` (깨끗한 테스트 서버, **GH_TOKEN은 항상 비워요**)
5. `python3 t270.py` 처럼 실행. 테스트 닉네임은 겹치지 않게, 8글자 이하.
- 렌더/깃허브/jsdelivr는 작업 환경에서 막혀 있어요(403). 실제 계정으로는 테스트하지 않아요.
- 테스트 기계가 느려서(fps 7~15) 시간에 민감한 테스트(t245, t257, t264)는 가끔 실패해요.

## 최근 작업 (2026-12-19)
- 새 계정·새 서버로 이사 (옛 기록은 옛 서버에 남아 있고 새 서버는 처음부터).
- Neon 저장 추가, GitHub Pages 켜기, Render 자동 배포 연결.
- 설정의 「지도」 버튼 → 「화면 방향」(자동→가로→세로) 버튼.
- 친구 기능(친구 버튼·신청·목록, `/api/friend/*`, 음성 채팅 `voice.js`)을 통째로 없앰. 같이 하기·관전·선물·친구 고스트(닉네임)는 그대로.
- `server.js`의 `GRANTS`: 닉네임 `ㅁㄱㅈ`에게 레벨 11·코인 9760·무지개 모찌·경쟁전 신화 710점을 한 번 맞춰 줌.
- `GRANTS`: 닉네임 `ㄱㅅㅇ`에게 경쟁전 신화(0점)·코인 +7050(`addCoins`)을 한 번 줌. `SEED_RECS`로 점프 타워 22.8초 기록.
- `GRANTS`: 닉네임 `ㅎㅇㅇ`에게 경쟁전 마스터 +2600점(`addP`, 이미 마스터면 점수에 더함)·레벨 16·코인 +11000을 한 번 줌.
- `GRANTS`: 아이디 `정성윤`(닉 `정성윤석열`, `id`로 아이디까지 확인) 옛 계정 복구 — 코인 9000·레벨 13·시즌1 패스 무료 줄 끝까지(`passFree`)·과일 모찌 전부·눈꽃·불꽃·무지개(3단계, 장착)·마스터 0점·원블록 7일차(`SEED_RECS`). 복구(`coins`)일 땐 이미 이룬 업적을 코인 없이 달성 처리.
- 관리자(`admFill`)는 모든 스킨(`SK_TIER`, 사진 모찌 빼고)을 저절로 가져요.
- 경쟁전 순위표: `GRANTS`로 랭크를 받은 사람은 판수 0이어도 나와요(`rank.gr`).
- `GRANTS` `gr5`: 닉네임 `ㄱㅅㅇ` 레벨을 딱 11로 바꿈(`lvExact`, 높았으면 내림, 한 번만). (2026-12-21)
- 원블록 **파이어 섬** (`src/obx_fire.js`, 2026-12-21): 원블록에서 약 100칸(`FCX=CX+115,FCZ=CZ-115`). 화산 · 분화구 불꽃 포탈 · 흑요석 금고 5개 · 불씨 광석 · 용암 웅덩이. 섬에 내리면 화산 도깨비 6마리(`S.fgob`), 첫 처치 보상으로 화염 지팡이. 보스 화염 거인은 아이스 보스방(차원 `b`)을 같이 써요(`S.bossK='fire'`, `enterBoss(kind)`, 같이 하기는 `o.bk`로 나눠요). 공격 `fline/fsq/fdot`(bfx 종류 `BFXK`), 운석 자리는 8초 동안 타오르는 바닥. 불붙음 `S.fx.burn`·`setBurn`, 불씨 장비 `*_fr`(2개 불 절반, 4개 화염 저항). 저장 `fire`,`fgob`. 테스트 t278(혼자)·t279(같이 하기).
- 별가루 200개 이벤트(`sd200`, `SD200_END`=2026-12-27 0시 KST 전 가입 계정 모두, 이미 있던 계정 포함, 한 번만).
