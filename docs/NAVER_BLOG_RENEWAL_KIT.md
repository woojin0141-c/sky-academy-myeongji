# SKY영수학원 네이버 블로그 (`blog.naver.com/sky_hant`) 수정 · 리뉴얼 실행 키트

> **목적**: 네이버 블로그(`https://blog.naver.com/sky_hant`)와 공식 홈페이지(`https://sky-academy-myeongji.pages.dev`)의 디자인(SKY Blue), 2027년 중등 주 4회 개편·9년 연속 원비 동결 정보, 그리고 상담 유입 동선을 100% 통일해 **네이버 검색·AI 브리핑·플레이스·홈페이지 전환율**을 극대화합니다.

---

## 1. 블로그 기본 정보 · 프로필 소개글 (그대로 복사해 붙여넣기)

- **블로그명**: `명지 SKY영수학원 | 영·수 원장 직강`
- **별명(닉네임)**: `명지 SKY영수학원 한T`
- **프로필 소개글 (공백 포함 150자 이내 최적화)**:
```text
부산 강서구 명지국제신도시 모아진빌딩 8층(맥도날드 옆)
2018년부터 강사 교체 없는 영·수 원장 직강 (초5·6~고3)
2027 중등 주4회+수요일 클리닉 · 9년 연속 원비 동결
☎ 051-714-1339 | 공식홈페이지·1분 맞춤진단 👇
https://sky-academy-myeongji.pages.dev
```

---

## 2. 네이버 블로그 사이드바 위젯 HTML 코드 4종 (복붙용)

> **적용 경로**: 네이버 블로그 `관리` → `꾸미기 설정` → `레이아웃·위젯 설정` → 우측 하단 `위젯 직접등록` → 아래 HTML 코드 1개씩 등록 후 사이드바 상단에 배치하세요.
> (모든 위젯 이미지가 공식 홈페이지 Cloudflare Pages CDN에 `340×176` 고해상도 PNG로 배포되어 즉시 로딩되며, UTM 파라미터로 블로그 유입 상담이 자동 추적됩니다.)

### 위젯 ① 공식 홈페이지 바로가기 (`blog-widget-home.png`)
```html
<a href="https://sky-academy-myeongji.pages.dev/?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=official_home" target="_blank" rel="noopener">
  <img src="https://sky-academy-myeongji.pages.dev/images/blog-widget-home.png" width="170" height="88" alt="SKY영수학원 공식 홈페이지 — 시간표·원비·학교별 내신 전략 바로가기" style="display:block;border:0;border-radius:12px;" />
</a>
```

### 위젯 ② 1분 맞춤 반 추천 · 무료 수준 진단 (`blog-widget-diagnosis.png`)
```html
<a href="https://sky-academy-myeongji.pages.dev/diagnosis?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=diagnosis" target="_blank" rel="noopener">
  <img src="https://sky-academy-myeongji.pages.dev/images/blog-widget-diagnosis.png" width="170" height="88" alt="SKY영수학원 30분 무료 수준진단 · 1분 맞춤 반 추천 바로가기" style="display:block;border:0;border-radius:12px;" />
</a>
```

### 위젯 ③ 정규 시간표 · 9년 연속 동결 원비 (`blog-widget-curriculum.png`)
```html
<a href="https://sky-academy-myeongji.pages.dev/curriculum?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=curriculum" target="_blank" rel="noopener">
  <img src="https://sky-academy-myeongji.pages.dev/images/blog-widget-curriculum.png" width="170" height="88" alt="SKY영수학원 정규 시간표 및 9년 연속 동결 원비 투명 공개" style="display:block;border:0;border-radius:12px;" />
</a>
```

### 위젯 ④ 2027 중등 주 4회 + 수요일 클리닉 개편 안내 (`blog-widget-reform2027.png`)
```html
<a href="https://sky-academy-myeongji.pages.dev/results/2027-middle-school-curriculum-reform?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=reform_2027" target="_blank" rel="noopener">
  <img src="https://sky-academy-myeongji.pages.dev/images/blog-widget-reform2027.png" width="170" height="88" alt="2027년 1월 중등 주 4회 직강 + 수요일 자기주도 노트 클리닉 개편 안내" style="display:block;border:0;border-radius:12px;" />
</a>
```

---

## 3. 블로그 상단 타이틀 배너 & 포스팅 하단 공통 CTA 배너

- **상단 타이틀/커버 이미지 (`1200×360`)**:
  - 이미지 URL: `https://sky-academy-myeongji.pages.dev/images/blog-banner-top.png`
  - 저장소 경로: `public/images/blog-banner-top.png`
  - 적용 경로: 네이버 블로그 `관리` → `꾸미기 설정` → `세부 디자인 설정` → `타이틀` → `직접 등록`에서 업로드
- **모든 포스팅 하단 공통 CTA 이미지 (`860×240`)**:
  - 이미지 URL: `https://sky-academy-myeongji.pages.dev/images/blog-footer-cta.png`
  - 저장소 경로: `public/images/blog-footer-cta.png`
  - 적용 방법: 스마트에디터 ONE 하단에 이미지 삽입 후 링크로 `https://sky-academy-myeongji.pages.dev/#reservation?utm_source=naver_blog&utm_medium=post_footer` 연결

### 포스팅 하단 복붙용 텍스트 서명 블록
```text
━━━━━━━━━━━━━━━━━━━━
📘 명지국제신도시 SKY영수학원 (북부교육지원청 등록 제2609호)
• 2018년 개원 이래 강사 교체 없는 9년째 영·수 원장 직강 (초5·6 예비중~고3)
• 2027 중등 주 4회(월·화·목·금) 직강 + 수요일 자기주도 노트 클리닉 · 9년 연속 원비 동결
• 위치: 부산 강서구 명지국제8로 270, 모아진빌딩 8층 (맥도날드 옆)
• 운영: 월~금 14:00~22:00 / 토 10:00~14:00 (일요일 휴무)
• 직통 상담: 051-714-1339 / 카카오톡 [SKY영수학원 채널]

👉 공식 홈페이지(시간표·원비·학교별 내신 전략):
https://sky-academy-myeongji.pages.dev
👉 1분 맞춤 반 추천 · 30분 무료 수준 진단 예약:
https://sky-academy-myeongji.pages.dev/diagnosis
━━━━━━━━━━━━━━━━━━━━
```

---

## 4. 기존 블로그 글 중 우선 수정이 필요한 핵심 글 목록

| 우선순위 | 기존 블로그 글 | 수정 포인트 |
| --- | --- | --- |
| **1순위 (필수)** | `명지 SKY 영수학원 시간표 안내 (중등·고등)` (`logNo=224279801240`) | 본문에 과거 `주 5일` 안내가 남아 있음 → 상단에 **[2027년 1월 개편 업데이트: 중등 주 4회(월·화·목·금) 직강 + 수요일 자기주도 클리닉 · 원비 9년 연속 동결]** 안내 박스와 공식 홈페이지 시간표(`/curriculum`) 링크 추가 |
| **2순위 (권장)** | `[2027 예비고1] 남고, 경일고 밀착케어반 모집` (`logNo=224451469030`) | 하단에 `blog-footer-cta.png` 배너 + 공식 홈페이지 부산남고/경일고 허브(`/schools/busannam-high`, `/schools/gyeongil-high`) 링크 추가 |
| **3순위 (권장)** | `상담 오시기 전, 이것만 준비해 주세요.` (`logNo=224279378467`) | 하단에 **1분 맞춤 반 진단기**(`/diagnosis`) 링크 추가 → 방문 전 학부모가 미리 진단하고 예약하도록 유도 |
| **4순위 (유지)** | `2027년 중등 수업 개편 안내` (`logNo=224535617396`) & `수요일의 기적 노트 공개` (`logNo=224535616668`) | 상단 대표 공지글(고정) 유지 + 공식 홈페이지 해당 아카이브 링크 상호 연결 |

### `logNo=224279801240` (시간표 안내 글) 상단 추가용 업데이트 문구 (복붙용)
```text
📢 [2027년 1월 중등 수업 개편 안내]
2027년 1월부터 중등부 정규 수업이 '주 4회(월·화·목·금, 영·수 1일 3시간) 원장 직강 + 매주 수요일 가정 자기주도 개념정리·3단계 오답노트 클리닉'으로 업그레이드되었습니다!
※ 2018년 개원 이래 9년 연속 원비 동결 (추가 인상 없음)
👉 최신 학년별 시간표 · 투명한 원비표 한눈에 보기:
https://sky-academy-myeongji.pages.dev/curriculum
```

---

## 5. 네이버 블로그 카테고리 최적화 개편안 (6개 핵심 카테고리)

1. `📌 2027 개편 · 모집 · 시간표` (공지사항, 주 4회 개편, 원비 동결, 신입생 모집)
2. `🏆 성적 향상 · 입시 합격 후기` (부산남고 1등급, 명지·경일중 94.42점, 서울대·공군 항공과학고)
3. `📘 자체 제작 노트 · 수요일 클리닉` (개념정리노트, 3단계 오답노트, 원장 검수 실사)
4. `🏫 명지 학교별 내신 분석` (명지중·경일중·오션중·부산남고·경일고 기출 분석)
5. `📚 초5·6 예비중1 · 중등 · 고등 학습법` (2022 개정 5등급제, 자유학기제 서술형, 영어 5기능)
6. `💬 학원 일상 · 무료 상담 안내` (시험 기간 자습실, 응원 선물, 상담 준비 안내)

---

## 6. 블로그 ↔ 공식 홈페이지 자동 동기화 워크플로우

- 새 블로그 글을 올린 뒤 로컬/CI에서 `npm run sync:blog`를 실행하면 `https://rss.blog.naver.com/sky_hant.xml`에서 미등록 글을 자동 감지합니다.
- 중요한 성과·공지 글은 `src/content/results/*.md`에 추가 후 `main`에 푸시하면:
  1. 홈페이지 아카이브(`/results`) · 메인 필터 그리드 · RSS(`/rss.xml`) · `llms-full.txt` · `/api/academy-facts.json`에 자동 반영됩니다.
  2. GitHub Actions(`.github/workflows/indexnow-ping.yml`)가 Bing·Naver·Yandex IndexNow로 즉시 색인 신호를 발송합니다.
