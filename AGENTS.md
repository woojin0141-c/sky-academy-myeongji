# AGENTS.md — SKY영수학원 공식 홈페이지 유지보수 및 GEO/AI-검색 규칙

이 문서는 **SKY영수학원 (명지 국제신도시 영·수 전문학원)** 공식 홈페이지(`https://sky-academy-myeongji.pages.dev`)의 아키텍처, 단일 데이터 관리 원칙, 그리고 **Google · Naver · Bing · ChatGPT · Gemini · Claude · Perplexity · Meta Muse(메타 뮤즈) · Pickle AI(피클 AI)** 등 대형 AI 및 AI 비서 최상위 노출(GEO/AIO/A2A) 영구 규칙을 정의합니다.

## 1. 기술 스택 및 배포 환경
- **프레임워크**: Astro 7 (`output: 'static'`) + Tailwind CSS v4 (`@tailwindcss/vite`)
- **호스팅**: Cloudflare Pages (`npm run build` → `dist/`, 서버리스 `functions/api/inquiry.ts`)
- **디자인 시스템**: 이투스247형 SKY Blue (`#0C79FC` / `#1F6BE0` / `#03285F` / `#F5F8FC` / `#EAF3FF`, `rounded-[24px]` 카드)

## 2. 단일 데이터 관리 원칙
- `src/data/academy.json`: 학원명, 등록번호(`북부교육지원청 등록 제2609호`), 전화(`051-714-1339`), 주소, 운영시간, 2027년 중등 주 4회 개편·원비 동결, 커리큘럼 표, FAQ 단일 소스.
- `src/data/schools.ts`: 명지 지역 학교별 내신 대비 허브 (6개 허브).
- `src/data/guides.ts`: Answer-First 학부모·학생 실전 학습 가이드 (8편).
- `src/content/results/*.md`: 성적·합격·공지 아카이브 (8건, 네이버 블로그 `sky_hant` 원문 URL 연동).

## 3. GEO / AI 비서 최상위 노출 영구 규칙
1. **시맨틱 HTML & 표 유지**: 시간표·월 원비·개편 요강은 절대 이미지로만 대체하지 않고 `<table>` + `<th scope>` 평문 텍스트로 유지합니다.
2. **크롤러 전면 허용 (`public/robots.txt`)**: `Googlebot`, `Bingbot`, `Yeti`, `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `Google-Extended`, `Claude-SearchBot`, `Claude-User`, `ClaudeBot`, `Meta-ExternalAgent`, `Meta-ExternalFetcher`, `meta-webindexer`, `PerplexityBot`, `GrokBot`, `*` 전면 허용을 유지합니다.
3. **HTTP AI 시그널 & 디스커버리 (`public/_headers`)**: `Content-Signal: search=yes, ai-input=yes, ai-train=yes`, `Link` 디스커버리 헤더(`/llms.txt`, `/.well-known/agent-card.json`, `/api/academy-facts.json`, `/api/tuition-schedule.json`, `/sitemap-index.xml`, `/rss.xml`), 및 JSON 엔드포인트 CORS `*`를 유지합니다.
4. **구조화 데이터(JSON-LD)**: `EducationalOrganization` + `LocalBusiness`, `WebSite`, `WebPage` (`SpeakableSpecification` + `dateModified`), `FAQPage`, `HowTo`, `Article`, `Course`, `BreadcrumbList`를 유지합니다.
5. **자동 색인 & 주간 감사**: 배포 시 `.github/workflows/indexnow-ping.yml`이 자동 실행되며, `npm run geo:audit` 및 `npm run indexnow`로 상시 검증합니다.
