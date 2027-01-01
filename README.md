# 함께걷는교회 홈페이지

- `public/index.html` 홈페이지. `public/` 안의 파일만 홈페이지에 올라갑니다.
- `public/주일스케치/` 주일스케치 사진(`1.jpg`, `2.jpg`)
- `public/qt/` 매일 큐티 화면
- `public/qt/q1.js`~`q4.js` 분기별 원고(`npm run qt`가 만듭니다). 화면은 여는 날의 분기만 불러옵니다.
- `content/` 큐티 원고와 2027년 365일 본문표

## 큐티 원고 고치기

`content/`의 원고를 고친 뒤 `npm run qt`와 `npm test`를 실행합니다. (Node.js, Python `fonttools`·`brotli`, Playwright 필요)

- `content/helper.txt` 소제목(`H`, 해설 단락 순서대로)과 묵상 도우미(`W 절 낱말|풀이`)
- `public/qt/bible/` 성경 본문(개역한글판). `scripts/bible-han.py`로 만듭니다.

한 줄 뜻: `@날짜|찬송`, `S` 요약, `B` 배경, `C` 배경 설명 글, `F` 본문 이해 글, `E 절|해설`, `Q` 본문 질문, `A` 삶의 질문, `L` 적용 글, `D` 오늘 할 일, `P` 기도. `C`, `F`, `L`은 셋을 함께 씁니다.

화면에 싣는 본문은 저작재산권 보호기간이 끝난 개역한글판(1961)입니다. 개역개정과 공동번역은 대한성서공회의 사용 허가를 받기 전에는 싣지 않고 링크로만 연결합니다.
글꼴은 고운바탕(SIL OFL, `fonts/OFL.txt`)입니다.
