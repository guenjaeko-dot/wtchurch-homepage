# 함께걷는교회 홈페이지

- `public/index.html` 홈페이지. `public/` 안의 파일만 홈페이지에 올라갑니다.
- `public/주일스케치/` 주일스케치 사진(`1.jpg`, `2.jpg`)
- `public/qt/` 매일 큐티 화면
- `content/` 큐티 원고와 2027년 365일 본문표

## 큐티 원고 고치기

`content/`의 원고를 고친 뒤 `npm run qt`와 `npm test`를 실행합니다. (Node.js, Python `fonttools`·`brotli`, Playwright 필요)

한 줄 뜻: `@날짜|찬송`, `S` 요약, `B` 배경, `E 절|해설`, `Q` 본문 질문, `A` 삶의 질문, `D` 적용, `P` 기도

성경 본문은 대한성서공회의 사용 허가를 받기 전에는 싣지 않고 링크로만 연결합니다.
글꼴은 고운바탕(SIL OFL, `fonts/OFL.txt`)입니다.
