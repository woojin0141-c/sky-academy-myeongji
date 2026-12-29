# SKY영수학원 (명지 국제신도시 영·수 전문학원) 공식 홈페이지

부산광역시 강서구 명지국제8로 270, 모아진빌딩 8층(맥도날드 옆)에 위치한 **SKY영수학원**(북부교육지원청 등록 제2609호)의 공식 홈페이지입니다.
기존 **우진토탈하우징**과 동일한 **Astro + Tailwind CSS v4 정적 빌드 + Cloudflare Pages Functions + GEO(AI 검색 최적화)** 표준 아키텍처로 제작되었습니다.

## 주요 구성

- `src/data/academy.json`: 학원명, 전화번호(`051-714-1339`), 주소, 운영시간, 시간표, 월 원비, 대상 학교, FAQ 단일 관리 파일
- `src/data/schools.ts`: 명지중·경일중·부산남고·경일고·명호고/대저고/명지고/오션중·초5·6 예비중1 학교별 내신 대비 허브
- `src/data/guides.ts`: 2022 개정 5등급제 내신, 자유학기제 중1 서술형, 수학 5단계 오답노트, 2027 중등 주 4회 개편 등 학습·입시 실전 가이드 8편
- `src/content/results/*.md`: 성적 향상·합격 성과·2027 개편 안내 Markdown 아카이브 8건 (네이버 블로그 `blog.naver.com/sky_hant` 연동)
- `src/pages/diagnosis.astro`: 1분 맞춤 반 추천 · 학습 진단기 (메인 상담 예약 폼 자동 연동)
- `src/pages/curriculum.astro`: 정규 시간표 · 커리큘럼 · 투명한 원비 전용 페이지
- `src/layouts/BaseLayout.astro`: 공통 레이아웃 및 `EducationalOrganization` / `LocalBusiness` / `FAQPage` / `HowTo` / `SpeakableSpecification` JSON-LD
- `src/pages/llms.txt.ts`, `llms-full.txt.ts`, `api/academy-facts.json.ts`, `api/tuition-schedule.json.ts`, `public/.well-known/agent-card.json`: AI 검색 최적화(GEO/AIO/A2A) 엔드포인트
- `functions/api/inquiry.ts`: Cloudflare Pages Functions 무료 학습 상담 예약 API (Webhook / Resend / 문자·복사 폴백 지원)
- `scripts/sync-blog.mjs`, `scripts/audit-geo.mjs`, `scripts/ping-indexnow.mjs`: 네이버 블로그 RSS 동기화, GEO 14개 항목 자동 감사, IndexNow 자동 색인 스크립트

## 로컬 실행 및 빌드

```bash
npm install
npm run dev
npm run build
npm run geo:audit
npm run sync:test
```

## Cloudflare Pages 배포 및 환경변수 설정

1. GitHub 새 저장소에 `d:\SKY` 프로젝트를 푸시합니다.
2. Cloudflare Pages에서 저장소를 연결하고 아래 설정으로 배포합니다:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. 배포 도메인이 확정되면 `src/data/academy.json`의 `siteUrl`, `public/robots.txt`, `public/.well-known/agent-card.json`의 도메인을 실제 주소로 업데이트하세요.
4. **Settings → Environment variables**에 아래 환경변수를 등록하면 상담 예약 폼(`POST /api/inquiry`)이 즉시 알림 전송됩니다 (미설정 시 문자 전송·복사 폴백 자동 동작):

| 환경변수 이름 | 용도 |
| --- | --- |
| `INQUIRY_WEBHOOK_URL` | Google Apps Script 웹 앱 / Slack / Discord / Make 등 알림 웹훅 URL |
| `RESEND_API_KEY` | Resend 이메일 발송 API 키 (`INQUIRY_TO_EMAIL`과 함께 설정) |
| `INQUIRY_TO_EMAIL` | 상담 알림을 수신할 원장님 이메일 주소 |

## 실제 학원 사진 교체 방법

현재 `public/images/hero-classroom.webp`와 `public/images/study-consultation.webp`에는 학원 분위기에 맞춘 미니멀 스튜디오 참고 이미지가 적용되어 있습니다. 실제 모아진빌딩 8층 강의실·자습실 사진이 준비되면 같은 파일명으로 덮어쓰기만 하면 홈페이지 전체에 즉시 반영됩니다.
