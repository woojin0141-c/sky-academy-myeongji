import academy from './academy.json';

const baseUrl = academy.siteUrl.replace(/\/+$/, '');

export interface BlogThemeColor {
  name: string;
  usage: string;
  hex: string;
}

export interface BlogAssetItem {
  id: string;
  group: 'theme' | 'widget' | 'mobile';
  title: string;
  size: string;
  path: string;
  usage: string;
  targetUrl?: string;
  widgetHtml?: string;
}

export interface AutoBlogPost {
  id: string;
  badge: string;
  category: string;
  title: string;
  recommendedImages: string[];
  hashtags: string;
  body: string;
}

export const BLOG_PROFILE_COPY = {
  blogName: '명지 SKY영수학원 | 영·수 원장 직강',
  nickname: '명지 SKY영수학원 한T',
  intro: `부산 강서구 명지국제신도시 모아진빌딩 8층(맥도날드 옆)
2018년부터 강사 교체 없는 영·수 원장 직강 (초5·6~고3)
2027 중등 주4회+수요일 클리닉 · 9년 연속 원비 동결
☎ ${academy.phone} | 공식홈페이지·1분 맞춤진단 👇
${baseUrl}`,
  footerSignature: `━━━━━━━━━━━━━━━━━━━━
📘 명지국제신도시 SKY영수학원 (${academy.registrationNumber})
• 2018년 개원 이래 강사 교체 없는 9년째 영·수 원장 직강 (초5·6 예비중~고3)
• 2027 중등 주 4회(월·화·목·금) 직강 + 수요일 자기주도 노트 클리닉 · 9년 연속 원비 동결
• 위치: ${academy.address.full} (맥도날드 옆)
• 운영: ${academy.hours.summary}
• 직통 상담: ${academy.phone} / 카카오톡 [${academy.social.kakaoChannel.handle}]

👉 공식 홈페이지 (시간표 · 원비 · 학교별 내신 전략):
${baseUrl}
👉 1분 맞춤 반 추천 · 30분 무료 수준 진단 예약:
${baseUrl}/diagnosis
━━━━━━━━━━━━━━━━━━━━`,
};

export const BLOG_THEME_COLORS: BlogThemeColor[] = [
  { name: 'SKY Blue (메인 강조)', usage: '버튼 · 링크 · 위젯 테두리 · 강조 제목', hex: '#0C79FC' },
  { name: 'SKY Royal (서브 블루)', usage: '그라데이션 · 배너 포인트 · 소제목', hex: '#1F6BE0' },
  { name: 'SKY Navy (신뢰 네이비)', usage: '제목 텍스트 · 메뉴바 · 상단 포인트', hex: '#03285F' },
  { name: 'SKY Tint (연하늘 배경)', usage: '타이틀 영역 · 인용 박스 · 구분 강조', hex: '#EAF3FF' },
  { name: 'SKY Ice (스킨 전체 배경)', usage: '블로그 외곽 스킨 단색 배경 추천', hex: '#EEF6FF' },
  { name: 'SKY Border (구분선)', usage: '위젯 테두리 · 카테고리 구분선', hex: '#DCE6F2' },
];

export const BLOG_ASSETS: BlogAssetItem[] = [
  // Mobile Woojin-Style Assets (8)
  {
    id: 'mobile-cover',
    group: 'mobile',
    title: '모바일 풀스크린 커버 (안전영역 적용)',
    size: '750 × 1040 (375×520 비율)',
    path: '/images/blog-mobile-cover.png',
    usage: '네이버 블로그 앱 → 내 블로그 → 커버 변경 (하단 56% 다크 스크림으로 흰 글씨·프로필·이웃추가 버튼 완벽 가독성)',
  },
  {
    id: 'profile-avatar',
    group: 'mobile',
    title: '원형 최적화 프로필 아바타',
    size: '400 × 400 (모바일 50px 원형 대응)',
    path: '/images/blog-profile-avatar.png',
    usage: '블로그 앱·PC 프로필 사진 등록 (흰 배경 + 굵은 SKY 마크로 작은 원형에서도 선명)',
  },
  {
    id: 'thumb-winter-break-2027',
    group: 'mobile',
    title: '신규 공지 1:1 카드 · 겨울방학(12.31~1.4) & 2027 새해 인사',
    size: '1000 × 1000 (1:1 정사각)',
    path: '/images/blog-notice-winter-break-2027.png',
    usage: '2026~2027 학원 방학 휴원 안내 & 새해 인사 포스팅 대표 이미지(첫 사진)로 삽입',
  },
  {
    id: 'thumb-middle-winter-guide',
    group: 'mobile',
    title: '신규 칼럼 1:1 카드 · 중학생이 방학을 보내는 방법',
    size: '1000 × 1000 (1:1 정사각)',
    path: '/images/blog-middle-winter-break-guide.png',
    usage: '중학생 방학 학습법(자기주도 시간표·성과도·과학/사회 인강) 포스팅 대표 이미지로 삽입',
  },
  {
    id: 'thumb-reform2027',
    group: 'mobile',
    title: '대표글 1:1 카드 ① 2027 중등 개편',
    size: '800 × 800 (1:1 정사각)',
    path: '/images/blog-thumb-reform2027.png',
    usage: '2027 개편 공지글 대표 이미지(첫 사진)로 삽입 → 모바일 대표글 캐러셀에 깔끔하게 노출',
  },
  {
    id: 'thumb-notebooks',
    group: 'mobile',
    title: '대표글 1:1 카드 ② 자체 제작 노트 실사',
    size: '800 × 800 (1:1 정사각)',
    path: '/images/blog-thumb-notebooks.png',
    usage: '수요일 자기주도 개념·오답노트 포스팅 대표 이미지로 삽입',
  },
  {
    id: 'thumb-results',
    group: 'mobile',
    title: '대표글 1:1 카드 ③ 부산남고 1등급·중2 94.42점',
    size: '800 × 800 (1:1 정사각)',
    path: '/images/blog-thumb-results.png',
    usage: '성적 향상·합격 후기 포스팅 대표 이미지로 삽입',
  },
  {
    id: 'thumb-consult',
    group: 'mobile',
    title: '대표글 1:1 카드 ④ 무료 수준 진단·시간표',
    size: '800 × 800 (1:1 정사각)',
    path: '/images/blog-thumb-consult.png',
    usage: '무료 상담 안내·시간표 공지글 대표 이미지로 삽입',
  },
  {
    id: 'cta-homepage-pill',
    group: 'mobile',
    title: '본문 하단 버튼 ① 공식 홈페이지·1분 진단',
    size: '1000 × 161 (335×54 비율)',
    path: '/images/blog-cta-homepage-pill.png',
    usage: '포스팅 하단에 삽입 후 링크(https://sky-academy-myeongji.pages.dev/diagnosis) 연결 — PC·모바일 100% 클릭',
    targetUrl: `${baseUrl}/diagnosis?utm_source=naver_blog&utm_medium=mobile_post_pill`,
  },
  {
    id: 'cta-kakao-pill',
    group: 'mobile',
    title: '본문 하단 버튼 ② 카카오톡 1:1 상담 (말풍선형)',
    size: '1000 × 161 (네이버 톡톡 동일 비율)',
    path: '/images/blog-cta-kakao-pill.png',
    usage: '네이버 톡톡 버튼 바로 아래에 삽입 후 상담 예약 링크 연결 — 우진토탈하우징 스타일 완성',
    targetUrl: `${baseUrl}/#reservation?utm_source=naver_blog&utm_medium=mobile_kakao_pill`,
  },
  // PC Theme & Banner Assets (3)
  {
    id: 'bg-theme',
    group: 'theme',
    title: 'PC 블로그 전체 배경 스킨',
    size: '1920 × 1080',
    path: '/images/blog-bg-theme.png',
    usage: 'PC 관리 → 꾸미기 설정 → 세부 디자인 설정 → 스킨 배경 → 직접 등록 (반복 안 함 / 상단 고정)',
  },
  {
    id: 'banner-top',
    group: 'theme',
    title: 'PC 상단 타이틀 배너',
    size: '1200 × 360',
    path: '/images/blog-banner-top.png',
    usage: 'PC 관리 → 꾸미기 설정 → 세부 디자인 설정 → 타이틀 → 직접 등록 (높이 300~360px)',
  },
  {
    id: 'footer-cta',
    group: 'theme',
    title: 'PC·모바일 겸용 하단 와이드 CTA 배너',
    size: '860 × 240',
    path: '/images/blog-footer-cta.png',
    usage: '포스팅 하단 안내 배너로 삽입 후 예약 링크 연결',
    targetUrl: `${baseUrl}/#reservation?utm_source=naver_blog&utm_medium=post_footer`,
  },
  // Sidebar Widgets (6)
  {
    id: 'widget-home',
    group: 'widget',
    title: '위젯 ① 공식 홈페이지 바로가기',
    size: '340 × 176 (표시 170×88)',
    path: '/images/blog-widget-home.png',
    usage: '레이아웃·위젯 설정 → 위젯 직접등록 → 사이드바 최상단 배치',
    targetUrl: `${baseUrl}/?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=official_home`,
    widgetHtml: `<a href="${baseUrl}/?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=official_home" target="_blank" rel="noopener"><img src="${baseUrl}/images/blog-widget-home.png" width="170" height="88" alt="SKY영수학원 공식 홈페이지 바로가기" style="display:block;border:0;border-radius:12px;" /></a>`,
  },
  {
    id: 'widget-diagnosis',
    group: 'widget',
    title: '위젯 ② 1분 맞춤 반 추천 · 무료 진단',
    size: '340 × 176 (표시 170×88)',
    path: '/images/blog-widget-diagnosis.png',
    usage: '레이아웃·위젯 설정 → 위젯 직접등록 → 위젯 ① 바로 아래 배치',
    targetUrl: `${baseUrl}/diagnosis?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=diagnosis`,
    widgetHtml: `<a href="${baseUrl}/diagnosis?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=diagnosis" target="_blank" rel="noopener"><img src="${baseUrl}/images/blog-widget-diagnosis.png" width="170" height="88" alt="SKY영수학원 1분 맞춤 반 추천 및 무료 수준 진단" style="display:block;border:0;border-radius:12px;" /></a>`,
  },
  {
    id: 'widget-curriculum',
    group: 'widget',
    title: '위젯 ③ 정규 시간표 · 9년 동결 원비',
    size: '340 × 176 (표시 170×88)',
    path: '/images/blog-widget-curriculum.png',
    usage: '레이아웃·위젯 설정 → 위젯 직접등록 → 학부모 조회수 최상위 위젯',
    targetUrl: `${baseUrl}/curriculum?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=curriculum`,
    widgetHtml: `<a href="${baseUrl}/curriculum?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=curriculum" target="_blank" rel="noopener"><img src="${baseUrl}/images/blog-widget-curriculum.png" width="170" height="88" alt="SKY영수학원 정규 시간표 및 9년 연속 동결 원비" style="display:block;border:0;border-radius:12px;" /></a>`,
  },
  {
    id: 'widget-reform2027',
    group: 'widget',
    title: '위젯 ④ 2027 중등 주4회+수요일 클리닉',
    size: '340 × 176 (표시 170×88)',
    path: '/images/blog-widget-reform2027.png',
    usage: '레이아웃·위젯 설정 → 위젯 직접등록 → 2027 개편 핵심 홍보용',
    targetUrl: `${baseUrl}/results/2027-middle-school-curriculum-reform?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=reform_2027`,
    widgetHtml: `<a href="${baseUrl}/results/2027-middle-school-curriculum-reform?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=reform_2027" target="_blank" rel="noopener"><img src="${baseUrl}/images/blog-widget-reform2027.png" width="170" height="88" alt="2027년 1월 SKY영수학원 중등 주 4회 + 수요일 클리닉 개편 안내" style="display:block;border:0;border-radius:12px;" /></a>`,
  },
  {
    id: 'widget-kakao',
    group: 'widget',
    title: '위젯 ⑤ 전화 · 카카오톡 1:1 상담',
    size: '340 × 176 (표시 170×88)',
    path: '/images/blog-widget-kakao.png',
    usage: '레이아웃·위젯 설정 → 위젯 직접등록 → 상담 예약 섹션 바로 연결',
    targetUrl: `${baseUrl}/#reservation?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=quick_consult`,
    widgetHtml: `<a href="${baseUrl}/#reservation?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=quick_consult" target="_blank" rel="noopener"><img src="${baseUrl}/images/blog-widget-kakao.png" width="170" height="88" alt="SKY영수학원 직통 전화 051-714-1339 및 무료 상담 예약" style="display:block;border:0;border-radius:12px;" /></a>`,
  },
  {
    id: 'widget-location',
    group: 'widget',
    title: '위젯 ⑥ 오시는 길 · 네이버 지도',
    size: '340 × 176 (표시 170×88)',
    path: '/images/blog-widget-location.png',
    usage: '레이아웃·위젯 설정 → 위젯 직접등록 → 네이버 지도 길찾기 즉시 연결',
    targetUrl: academy.address.naverMapUrl,
    widgetHtml: `<a href="${academy.address.naverMapUrl}" target="_blank" rel="noopener"><img src="${baseUrl}/images/blog-widget-location.png" width="170" height="88" alt="명지국제신도시 모아진빌딩 8층 SKY영수학원 네이버 지도 길찾기" style="display:block;border:0;border-radius:12px;" /></a>`,
  },
];

export const BLOG_AUTO_POSTS: AutoBlogPost[] = [
  {
    id: 'post-00-middle-break-method',
    badge: '중등 방학 학습법',
    category: '📚 초5·6 예비중1 · 중등 · 고등 학습법',
    title: '중학생이 방학을 보내는 가장 확실한 방법! 자기주도 시간표 작성·성과도 파악 & 과학·사회 인강 루틴',
    recommendedImages: [
      '/images/blog-middle-winter-break-guide.png',
      '/images/middle-winter-break-guide.png',
      '/images/notebook-covers.webp',
      '/images/error-note-inside.webp',
      '/images/blog-cta-homepage-pill.png',
      '/images/blog-cta-kakao-pill.png',
    ],
    hashtags: '#명지영수학원 #명지국제신도시수학학원 #명지국제신도시영어학원 #중학생방학계획 #중학생겨울방학 #자기주도학습 #방학시간표 #중등인강추천 #명지중 #경일중 #SKY영수학원',
    body: `안녕하세요, 부산 강서구 명지국제신도시 모아진빌딩 8층(맥도날드 옆) SKY영수학원입니다!

방학이 시작되면 많은 학부모님들과 학생들이 "이번 방학에는 꼭 계획적으로 보내자!" 다짐하지만, 막상 일주일만 지나면 밤낮이 바뀌고 흐지부지되기 쉽습니다.
명지중·경일중·오션중 재원생들을 2018년부터 직접 지도하며 확인한 **가장 현실적이고 효과가 큰 중학생 방학 루틴 2가지**를 정리해 드립니다!

━━━━━━━━━━━━━━━━━━━━
1. 규칙적인 시간표 작성 (자기주도 작성과 성과도 파악)
━━━━━━━━━━━━━━━━━━━━

가장 중요한 핵심은 **부모님이 짜주는 시간표가 아니라, 학생 스스로 지킬 수 있는 시간표를 만드는 것**입니다.

① 기상·취침 시간 먼저 고정하기
방학이라도 오전 9시 이전 기상, 밤 11시 30분 이전 취침처럼 기본 생활 리듬이 무너지지 않게 먼저 잡아주세요.

② 실천 가능한 '70% 분량'으로 계획하기
처음부터 하루 8시간 공부를 잡으면 3일 만에 지칩니다.
• 오전 10:00~12:00: 자기주도 학습 (숙제 · 단어 암기 · 수학 오답)
• 오후 14:00~16:00: 서브과목 인강 시청 (과학·사회 1강)
• 오후 16:00~20:00: SKY영수학원 영·수 원장 직강 (월·화·목·금)
• 밤 21:30~21:40: 하루 성과도 파악 (10분)

③ 매일 밤 5분 '성과도 파악' 루틴
하루를 마무리할 때 시간표 옆에 ○(완료) / △(일부 완료) / ×(미실행)를 직접 표시하고, 못 지킨 날에는 이유를 한 줄로 적어봅니다.
매주 일요일 저녁, 일주일 실행률이 **80% 이상**인지 확인해 보면 스스로 시간을 관리하는 힘이 눈에 띄게 자랍니다!

━━━━━━━━━━━━━━━━━━━━
2. 인강 시청 (과학 · 사회 같은 서브과목)
━━━━━━━━━━━━━━━━━━━━

방학 동안 모든 과목을 학원으로 채우면 체력이 바닥나고, 진짜 내 공부를 할 시간이 사라집니다.
• 영어·수학: 원장 직강으로 개념·유형·서술형까지 흔들리지 않게 중심 잡기
• 과학·사회·역사(서브과목): **방학 중 인강 하루 1강(30~40분)**으로 가볍게 예습하기

[인강 시청 시 꼭 지켜야 할 1가지 원칙]
그냥 영상만 눈으로 보면 며칠 뒤 기억에 남지 않습니다.
강의가 끝나자마자 공책을 덮고 **"오늘 배운 핵심 용어 3개 + 중요한 원리 2줄 = 총 5줄 요약"**을 자기 손으로 적어보세요! 새 학기 시험 기간에 부담이 절반 이하로 줄어듭니다.

━━━━━━━━━━━━━━━━━━━━
3. SKY영수학원 실제 자기주도 개념·3단계 오답노트
━━━━━━━━━━━━━━━━━━━━

※ 아래 사진은 전 재원생에게 자체 제작해 배부하는 실제 노트이며, 학생 이름 등 개인정보는 안전하게 비식별(블러) 처리했습니다.
(사진 첨부: notebook-covers.webp, error-note-inside.webp)

2027년 1월부터 SKY영수학원 중등부는 **주 4회(월·화·목·금) 원장 직강 + 수요일 가정 자기주도 노트 클리닉** 체제로 운영되며, 목요일 등원 시 원장님이 노트를 한 권 한 권 직접 검수·사인합니다.

👉 홈페이지에서 방학 학습법 표 & 상세 내용 보기:
${baseUrl}/results/middle-school-winter-break-study-guide

${BLOG_PROFILE_COPY.footerSignature}

북부교육지원청 등록 2609호`,
  },
  {
    id: 'post-0-newyear-break-2027',
    badge: '신규 방학·새해 공지',
    category: '📌 2027 개편 · 모집 · 시간표',
    title: '[공지] 명지 SKY영수학원 겨울방학 휴원 안내 (12월 31일 ~ 1월 4일) & 2027년 새해 복 많이 받으세요!',
    recommendedImages: [
      '/images/blog-notice-winter-break-2027.png',
      '/images/notice-winter-break-2027.png',
      '/images/blog-cta-homepage-pill.png',
      '/images/blog-cta-kakao-pill.png',
    ],
    hashtags: '#명지영수학원 #명지국제신도시수학학원 #명지국제신도시영어학원 #SKY영수학원 #학원겨울방학 #2027새해인사 #새해복많이받으세요 #명지중학원 #경일중학원 #부산남고학원',
    body: `안녕하세요, 부산 강서구 명지국제신도시 SKY영수학원 수학 원장(한T) · 영어 원장입니다.

어느덧 2026년 한 해가 저물고 희망찬 2027년 새해가 밝아오고 있습니다.
올 한 해도 SKY영수학원을 믿고 소중한 아이들의 공부를 맡겨주신 학부모님, 그리고 매일 성실하게 책상 앞을 지켜준 우리 학생 여러분께 진심으로 깊이 감사드립니다.

다가오는 2027년 새해, 가정에 건강과 평안, 그리고 웃음꽃이 가득하시길 기원합니다.
새해 복 많이 받으세요! 🌅✨

■ SKY영수학원 겨울방학(휴원) 및 정상 개강 일정

• 학원 방학(휴원) 기간: 2026년 12월 31일(목) ~ 2027년 1월 4일(월) (5일간)
• 정상 수업 개강일: 2027년 1월 5일(화) 정상 등원

방학 5일 동안 전체 수업 및 자습실은 잠시 쉬어갑니다.
지난 학기와 시험 기간 동안 열심히 달려온 우리 아이들이 가족과 함께 따뜻한 연말연시를 보내며 푹 재충전할 수 있도록 응원해 주세요.

■ 1월 5일(화)부터 2027년 새 체제로 힘차게 시작합니다!

1. 중등부 주 4회(월·화·목·금, 1일 3시간) 원장 직강 + 매주 수요일 가정 자기주도 노트 클리닉 본격 시행!
- 1월 6일(수)부터 SKY 자체 제작 '개념정리노트' & '3단계 오답노트' 클리닉이 시작되며, 목요일 등원 시 원장님이 직접 검수·사인합니다.

2. 2018년 개원 이래 '9년 연속 원비 동결'
- 2027년에도 추가 인상 없이 기존 원비 그대로 동결하여(초5·6/중등 영·수 각 25만 원) 정직하고 투명하게 운영하겠습니다.

■ 방학 기간 중 상담·입학 문의 안내

휴원 기간(12.31 ~ 1.4)에도 겨울방학 예비중1(초5·6)·중등·고등 무료 수준 진단 상담 예약은 24시간 열려 있습니다.
아래 공식 홈페이지 예약 또는 카카오톡 [SKY영수학원 채널]로 남겨주시면 1월 5일(화)부터 순차적으로 연락드리겠습니다.

👉 방학 공지 & 2027 개편 안내 전문 보기:
${baseUrl}/results/2027-new-year-winter-break-notice

1월 5일(화), 밝고 건강한 모습으로 모아진빌딩 8층 강의실에서 반갑게 만나겠습니다.
다시 한 번 2027년 새해 복 많이 받으세요! 🙇‍♂️🙇‍♀️

${BLOG_PROFILE_COPY.footerSignature}

북부교육지원청 등록 2609호`,
  },
  {
    id: 'post-1-reform2027',
    badge: '고정 공지 추천',
    category: '📌 2027 개편 · 모집 · 시간표',
    title: '[2027년 1월 개편] 명지 SKY영수학원 중등 주 4회 직강 + 수요일 자기주도 클리닉 & 9년 연속 원비 동결 총정리',
    recommendedImages: ['/images/notice-2027-reform.webp', '/images/notebook-covers.webp', '/images/error-note-inside.webp', '/images/blog-footer-cta.png'],
    hashtags: '#명지영수학원 #명지국제신도시수학학원 #명지국제신도시영어학원 #SKY영수학원 #명지중내신 #경일중내신 #2027중등개편 #원비동결 #자기주도오답노트',
    body: `안녕하세요, 부산 강서구 명지국제신도시 모아진빌딩 8층(맥도날드 옆)에서 2018년 개원 이래 강사 교체 없이 영·수 원장 직강을 이어가고 있는 SKY영수학원입니다.

학부모님과 학생들의 성원에 힘입어 명지국제신도시에서 어느덧 9년째를 맞이했습니다. 그동안 명지 최초로 고수해 온 '중등 주 5회 수업'의 장점은 살리면서, 아이들의 체력 부담과 타 학원 일정 겹침을 해소하고 진짜 실력을 끌어올리기 위해 **2027년 1월부터 중등부 수업 체제를 한 단계 업그레이드**합니다.

■ 2027년 1월 중등 개편 핵심 3가지

1. 정규 수업: 주 4회 (월·화·목·금 / 영·수 1일 3시간, 기존과 동일)
- 수학: 주 2회 선행 + 주 2회 현행, 레벨별 개별 부교재, 내신 기간 학교별·출판사별 맞춤 수업
- 영어: 주 2회 문법 + 주 2회 독해(듣기 포함), 매일 개인별 단어 테스트, 단원별 이해 테스트
- 특히 중1 영어 문법은 학생별 기초 편차가 크므로 **1:1 밀착 수업으로 현행과 선행을 동시에** 지도합니다.

2. 매주 수요일: 가정 자기주도 클리닉 ('수요일의 기적')
수요일에 등원하지 않는 대신, 전 재원생에게 배부하는 SKY 자체 제작 2종 노트로 자기주도 학습을 완결합니다.
- 자체 제작 '중등 수학 자기주도 개념정리노트'
- 자체 제작 '3단계 오답노트' (① 틀린 이유 분석 → ② 모눈 칸 바른 풀이 전개 → ③ 6문항 마무리 체크)
- 셀프 주간 테스트 수행 후 **목요일 등원 시 원장님이 한 권 한 권 직접 검수·피드백·사인**합니다.

3. 2018년 개원 이래 '9년 연속 원비 동결'
물가와 인건비 상승 속에서도 학부모님의 교육비 부담을 덜어드리고자 **2027년에도 추가 인상 없이 기존 원비를 그대로 동결**합니다.
- 초5·6 예비중1 / 중등부 (주 4회): 영어 월 25만 원 / 수학 월 25만 원 (단과·동시 수강 선택 가능)
- 고등 1학년 (주 3회): 영어 32만 원 / 수학 32만 원
- 고등 2학년 (주 3회): 영어 37만 원 / 수학 37만 원
- 고등 3학년 (주 2회): 영어 37만 원 / 수학 37만 원 또는 42만 원 (선택과목에 따라 상이)

우리 아이에게 꼭 맞는 반과 시간표가 궁금하시다면 아래 공식 홈페이지 '1분 맞춤 반 진단기'를 이용해 보시거나 편하게 전화 주세요. (30분 무료 학습 수준 진단 상담 · 준비물 없음)

${BLOG_PROFILE_COPY.footerSignature}`,
  },
  {
    id: 'post-2-pre-middle',
    badge: '신입생 모집',
    category: '📚 초5·6 예비중1 · 중등 · 고등 학습법',
    title: '[초5·6 예비중1 모집] 명지초·신명초·명원초·명일초 학부모님이 지금 확인해야 할 중1 서술형 40% 대비 로드맵',
    recommendedImages: ['/images/hero-classroom.webp', '/images/notebook-covers.webp', '/images/blog-footer-cta.png'],
    hashtags: '#명지예비중1 #명지초학원 #신명초학원 #명원초학원 #명일초학원 #명지영수학원 #초등고학년수학 #예비중1영어 #SKY영수학원',
    body: `안녕하세요, 명지국제신도시 SKY영수학원입니다.
명지초·신명초·명원초·명일초 초5·6 학부모님들과 상담을 나누다 보면 가장 많이 하시는 걱정이 바로 "초등학교 때는 수학·영어를 잘했는데, 중학교 가서 서술형과 문법에서 무너지지 않을까요?"입니다.

실제로 명지중·경일중·오션중 내신에서는 **서술형 비중이 약 40%**에 달하며, 중1 자유학기제 이후 첫 지필평가에서 '풀이 과정을 논리적으로 쓰지 못해 부분 감점'을 당하는 사례가 매우 많습니다.

■ 초5·6 예비중1 골든타임, 이것만은 꼭 잡아야 합니다

1. 수학: 눈으로 푸는 습관 → '자기 손으로 끝까지 쓰는 습관'
- 초등 연산·분수·비례식의 미세한 구멍을 먼저 메운 뒤, 중1 정수와 유리수·문자식·방정식으로 자연스럽게 연결합니다.
- SKY 자체 제작 개념정리노트와 3단계 오답노트로 틀린 이유를 스스로 적고 다시 풀어내는 힘을 초등 고학년 때부터 길러줍니다.

2. 영어: 감으로 해석하는 영어 → '문장 형식·시제·매일 단어 루틴'
- 주 2회 문법 + 주 2회 독해(듣기 포함) + 매일 개인별 맞춤 단어 테스트로 Reading·Writing·Speaking·Listening·Feeling 5기능을 균형 있게 완성합니다.

3. 초5·6도 예외 없이 '고3까지 직강하는 영·수 원장 직접 지도'
- 2018년 개원 이래 강사 교체 없이 수학 원장(한T)과 영어 원장이 예비중1부터 고3 입시까지 긴 안목으로 직접 지도합니다.
- 2027년 개편된 주 4회(월·화·목·금) 직강 + 수요일 자기주도 노트 클리닉으로 체력 부담 없이 바른 공부 습관을 정착시킬 수 있습니다. (월 영어 25만 원 / 수학 25만 원 · 9년 연속 동결)

👉 명지 초5·6 예비중1 상세 커리큘럼 보기:
${baseUrl}/schools/pre-middle-elementary

${BLOG_PROFILE_COPY.footerSignature}`,
  },
  {
    id: 'post-3-middle-score',
    badge: '성과 · 노하우',
    category: '🏫 명지 학교별 내신 분석',
    title: '[명지중·경일중 내신 전략] 중2 수학 평균 94.42점의 비결, 수요일 자체 제작 개념·3단계 오답노트 실사 공개',
    recommendedImages: ['/images/error-note-inside.webp', '/images/notebook-covers.webp', '/images/blog-footer-cta.png'],
    hashtags: '#명지중수학학원 #경일중수학학원 #명지중영어학원 #경일중영어학원 #명지국제신도시학원 #중등수학오답노트 #SKY영수학원',
    body: `안녕하세요, 명지국제신도시 SKY영수학원 수학 원장 한T입니다.
"자기 손으로 풀지 않으면 아는 것이 아니다!" — SKY영수학원이 2018년부터 지켜온 가장 중요한 교육 원칙입니다.

2025년 중2 수학 내신에서 SKY영수학원 재원생(명지중·경일중, 신입생 제외 전원 90점 이상)이 **전체 평균 94.42점**을 기록할 수 있었던 비결은 거창한 요령이 아니라, 틀린 문제를 끝까지 자기 것으로 만드는 **정밀 오답 관리 시스템**에 있습니다.

■ SKY 자체 제작 '3단계 수학 오답노트'는 무엇이 다른가요?

단순히 오답 문제를 베끼고 해설지를 옮겨 적는 오답노트는 성적이 오르지 않습니다. SKY영수학원이 전 재원생에게 자체 제작해 배부하는 3단계 오답노트는 다음과 같이 구성됩니다.

- 1단계 [틀린 이유 분석]: 개념 부족인지, 조건 해석 실수인지, 부호·계산 실수인지 학생 스스로 원인을 진단합니다.
- 2단계 [모눈 칸 바른 풀이 전개]: 서술형 40% 대비를 위해 식의 흐름과 논리 전개를 모눈 칸에 깔끔하게 써 내려갑니다.
- 3단계 [6문항 마무리 체크 & 목요일 원장 검수]: 매주 수요일 가정에서 완성한 노트를 목요일 등원 시 원장님이 직접 한 권 한 권 확인·피드백·사인합니다.

■ 명지중 · 경일중 학교별 전용 분반 운영
- 중3은 학교별 진도와 하교 동선을 고려해 **명지중 전용 분반(4시 수학·5시 보충·6시 영어)**과 **경일중 전용 분반(5시 수학·6시 보충·7시 영어)**으로 세밀하게 운영하며, 화·목요일 고등부 선행으로 부산남고·경일고 진학까지 완벽하게 연계합니다.
- 시험 기간 주말에는 오전 09:30부터 전용 자습실을 개방해 막히는 문제를 즉시 해결합니다.

👉 명지중·경일중 학교별 내신 전략 자세히 보기:
- 명지중 내신 허브: ${baseUrl}/schools/myeongji-middle
- 경일중 내신 허브: ${baseUrl}/schools/gyeongil-middle

${BLOG_PROFILE_COPY.footerSignature}`,
  },
  {
    id: 'post-4-high-grade1',
    badge: '고등 1등급',
    category: '🏆 성적 향상 · 입시 합격 후기',
    title: '[부산남고·경일고 내신 1등급] 2022 개정 5등급제 내신, 서술형 만점과 학교별 부교재 변형 전략',
    recommendedImages: ['/images/hero-classroom.webp', '/images/study-consultation.webp', '/images/blog-footer-cta.png'],
    hashtags: '#부산남고수학학원 #경일고수학학원 #명지국제신도시고등학원 #부산남고내신 #경일고내신 #5등급제내신 #공통수학 #SKY영수학원',
    body: `안녕하세요, 명지국제신도시 SKY영수학원입니다.
2022 개정 교육과정(공통수학 1·2, 대수, 기하 등)과 고교 5등급제 내신 체제가 본격화되면서, 부산남고·경일고·명호고·대저고·명지고 학부모님들의 고민이 깊어지고 있습니다.

5등급제에서는 1등급(상위 10%)을 안정적으로 지키기 위해 **서술형 부분 감점 차단**과 **학교 부교재·모의고사 연계 변형 문항 대응**이 절대적으로 중요합니다.

■ 부산남고 1학년 수학 1등급 · 서술형 전 문항 만점의 핵심 전략

지난 2학기 중간고사에서 부산남고 1학년 재원생이 **서술형 전 문항 만점과 함께 수학 1등급**을 달성했습니다. 또한 경일고 재원생들 역시 서울대·한국교원대·이화여대·경북대 등 주요 대학 합격으로 실력을 증명해 왔습니다.

SKY영수학원 고등부가 강한 이유 3가지:
1. **고3까지 직접 강의하는 영·수 원장 직강**: 2018년부터 강사 교체 없이 학생의 풀이 습관과 약점을 입시 끝까지 책임집니다.
2. **학교별 기출·부교재 변형 자체 제작 교재**: 부산남고·경일고 등 학교별 부교재, 자이스토리, 모의고사 기출을 분석한 자체 변형 문제집으로 실전 감각을 끌어올립니다.
3. **고1 A·B반 체계 & 고3 매주 수요일 모의고사 TEST**: 학교 일정과 수준에 맞춰 고1 A반(20:00~21:30)·B반(21:30~23:00)을 운영하며, 고3은 매주 수요일 실전 모의고사 TEST로 수능과 내신을 동시에 완성합니다.

👉 고등부 학교별 상세 내신 전략 보기:
- 부산남고 내신 허브: ${baseUrl}/schools/busannam-high
- 경일고 내신 허브: ${baseUrl}/schools/gyeongil-high

${BLOG_PROFILE_COPY.footerSignature}`,
  },
  {
    id: 'post-5-consultation',
    badge: '상담 · 시간표',
    category: '💬 학원 일상 · 무료 상담 안내',
    title: '[무료 학습 진단 안내] 준비물 없이 30분! 명지 SKY영수학원 학년별 시간표·투명 원비 및 1분 맞춤 반 찾기',
    recommendedImages: ['/images/study-consultation.webp', '/images/blog-banner-top.png', '/images/blog-footer-cta.png'],
    hashtags: '#명지영수학원상담 #명지국제신도시학원추천 #SKY영수학원시간표 #SKY영수학원원비 #무료학습진단 #명지모아진빌딩',
    body: `안녕하세요, 명지국제신도시 SKY영수학원입니다.
처음 학원 상담을 예약하실 때 "성적표를 꼭 챙겨가야 하나요?", "원비와 시간표를 먼저 알 수 있을까요?"라고 물어보시는 학부모님들이 많습니다.

SKY영수학원은 **모든 정규 시간표와 9년 연속 동결된 월 원비를 공식 홈페이지에 100% 투명하게 공개**하고 있으며, 30~40분 무료 학습 수준 진단 상담은 **별도 준비물 없이** 가볍게 방문하시면 됩니다.

■ 30~40분 무료 학습 수준 진단 타임라인
1. 학생·학부모 이야기 듣기 (10분): 학교·학년, 최근 학습 고민, 타 학원 일정 확인
2. 명지 학교별 기출 분석 공유 (5분): 명지중·경일중·부산남고·경일고 출제 경향 안내
3. 현재 학습 수준 객관 진단 (10분): 개념 구멍, 서술형 풀이 습관, 영어 문법·독해 밸런스 점검
4. 1:1 맞춤 반 배정 및 로드맵 설계 (10분): 단기 내신·중장기 진도 및 시간표 조율

■ 방문 전 '1분 맞춤 반 추천 진단기'를 먼저 활용해 보세요!
공식 홈페이지에서 학년·학교·희망 과목·학습 고민 4가지만 클릭하시면, 추천 반·정규 시간표·예상 월 원비를 즉시 확인하고 무료 상담 예약으로 바로 연결하실 수 있습니다.

- 1분 맞춤 반 추천 진단기: ${baseUrl}/diagnosis
- 전체 시간표 · 투명한 월 원비표: ${baseUrl}/curriculum
- 토요일 오전 상담(10:00~14:00)도 사전 예약(051-714-1339) 시 원활하게 진행됩니다.

${BLOG_PROFILE_COPY.footerSignature}`,
  },
];
