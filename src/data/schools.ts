export interface SchoolHubFaq {
  question: string;
  answer: string;
}

export interface SchoolHubSpecRow {
  category: string;
  strategy: string;
  textbook: string;
}

export interface SchoolHubItem {
  slug: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  schoolGroup: '중등부' | '고등부' | '초5·6 예비중1';
  metaDescription: string;
  answerSummary: string;
  updatedDate: string;
  inquiryGrade: string;
  inquirySubject: string;
  ogImage: string;
  matchKeywords: string[];
  fallbackResultSlugs: string[];
  relatedGuideSlugs: string[];
  keyFacts: { label: string; value: string }[];
  examCharacteristics: string[];
  strategyTable: SchoolHubSpecRow[];
  faqs: SchoolHubFaq[];
}

export const SCHOOL_HUBS: SchoolHubItem[] = [
  {
    slug: 'myeongji-middle',
    eyebrow: 'School Hub 01 · Myeongji Middle School',
    title: '명지중학교 영어·수학 내신 대비 안내',
    shortTitle: '명지중학교 내신 대비',
    schoolGroup: '중등부',
    metaDescription:
      '부산 강서구 명지국제신도시 명지중학교 영어·수학 내신 전문 SKY영수학원. 명지중 전용 분반(중3 4시 수학·5시 보충·6시 영어), 자유학기제 중1 실전 모의평가, 서술형 40% 완벽 대비.',
    answerSummary:
      'SKY영수학원은 명지중학교 학사 일정과 출제 경향에 맞춘 전용 분반과 자체 시험대비 교재를 운영합니다. 자유학기제 중1 시기부터 OMR·서술형 40% 실전 모의평가를 병행하고, 2027년 개편된 주 4회(월·화·목·금, 1일 3시간) 원장 직강 + 수요일 자체 제작 개념정리·3단계 오답노트 클리닉으로 수학 평균 94점대 이상과 고등 선행까지 완성합니다.',
    updatedDate: '2026-12-29',
    inquiryGrade: '중등부 (명지중)',
    inquirySubject: '영어 + 수학',
    ogImage: '/images/hero-classroom.webp',
    matchKeywords: ['명지중'],
    fallbackResultSlugs: [
      'myeongji-gyeongil-m2-math-avg-94',
      'myeongji-m1-final-exam-prep',
      'myeongji-airforce-high-acceptance',
    ],
    relatedGuideSlugs: [
      'free-semester-m1-descriptive-exam',
      'five-step-math-error-note-routine',
      'daily-five-days-director-class',
    ],
    keyFacts: [
      { label: '전용 분반', value: '중3 명지중 전용 시간대 운영 (4시 수학 · 5시 보충 · 6시 영어)' },
      { label: '수업 체제', value: '주 4회(월·화·목·금, 1일 3시간) 직강 + 수요일 자기주도 클리닉' },
      { label: '고등 연계', value: '중3 화·목 합반 고등부 선행 진도 병행' },
      { label: '검증 실적', value: '중2 수학 평균 94.42점 · 공군 항공과학고 합격 배출' },
    ],
    examCharacteristics: [
      '중1 자유학기제 이후 첫 지필평가에서 서술형 비중(약 40%)과 풀이 과정 감점에 대한 철저한 사전 대비가 필요합니다.',
      '교과서 기본 개념은 물론 변형 유형과 조건 해석형 문항까지 안정적으로 풀 수 있도록 수요일 3단계 오답노트 완료 및 목요일 원장 검수 후 다음 단원으로 진급합니다.',
      '중3 시기에는 명지중 전용 시간대로 내신 완성도를 끌어올리면서, 화·목요일 고등부 선행 수업으로 부산남고·경일고 진학을 준비합니다.',
    ],
    strategyTable: [
      {
        category: '중1 (자유학기제 포함)',
        strategy: '학교 시험 일정에 맞춘 자체 모의평가·OMR 마킹·서술형 풀이 쓰기 + 중1 영어 문법 1:1 밀착',
        textbook: '교과서 기반 개념서 + SKY 자체 개념정리·3단계 오답노트',
      },
      {
        category: '중2 (첫 정식 내신)',
        strategy: '월·화·목·금 1일 3시간 직강 + 수요일 자기주도 노트·셀프 주간 테스트 및 원장 검수',
        textbook: '교과서 시험대비교재 + 레벨별 SKY 자체 제작 내신 기출 변형집',
      },
      {
        category: '중3 (내신 + 예비고1)',
        strategy: '명지중 전용 분반(4시 수학·5시 보충·6시 영어) + 화·목 고등 공통수학·영어 선행',
        textbook: '명지중 기출 분석집 + 2022 개정 고등 공통수학 1·2 입문 교재',
      },
    ],
    faqs: [
      {
        question: '명지중 1학년은 자유학기제인데 학원에서 시험 대비를 따로 하나요?',
        answer:
          '네. 자유학기제라 시험을 보지 않는 시기에도 SKY영수학원은 자체 모의고사를 실시해 시간 배분, OMR 마킹, 서술형 논리 전개 훈련을 진행하여 첫 기말고사와 중2 내신에서 흔들리지 않게 준비합니다.',
      },
      {
        question: '명지중 3학년 시간표는 다른 학교와 어떻게 구분되나요?',
        answer:
          '중3은 학교별 진도와 하교 동선을 고려해 명지중(4시 수학 · 5시 보충 · 6시 영어)과 경일중(5시 수학 · 6시 보충 · 7시 영어) 분반으로 운영하며, 화·목요일에는 고등 선행 수업을 함께 진행합니다.',
      },
    ],
  },
  {
    slug: 'gyeongil-middle',
    eyebrow: 'School Hub 02 · Gyeongil Middle School',
    title: '경일중학교 영어·수학 내신 대비 안내',
    shortTitle: '경일중학교 내신 대비',
    schoolGroup: '중등부',
    metaDescription:
      '부산 강서구 명지국제신도시 경일중학교 영어·수학 내신 전문 SKY영수학원. 경일중 전용 분반(중3 5시 수학·6시 보충·7시 영어), 중2 수학 평균 94.42점 달성, 원장 직강 밀착 관리.',
    answerSummary:
      'SKY영수학원은 경일중학교 재원생의 학습 리듬에 맞춘 전용 분반과 2027년 개편된 주 4회(월·화·목·금, 1일 3시간) 원장 직강 + 수요일 자체 제작 개념정리·3단계 오답노트 클리닉을 운영합니다. 2025년 중2 수학 평균 94.42점(신입생 제외 전원 90점 이상)을 기록한 검증된 관리로 경일중 내신 최상위권을 이끕니다.',
    updatedDate: '2026-12-29',
    inquiryGrade: '중등부 (경일중)',
    inquirySubject: '영어 + 수학',
    ogImage: '/images/hero-classroom.webp',
    matchKeywords: ['경일중'],
    fallbackResultSlugs: [
      'myeongji-gyeongil-m2-math-avg-94',
      'myeongji-m1-final-exam-prep',
      'pre-middle-daily-90min-program',
    ],
    relatedGuideSlugs: [
      'five-step-math-error-note-routine',
      'free-semester-m1-descriptive-exam',
      'daily-five-days-director-class',
    ],
    keyFacts: [
      { label: '전용 분반', value: '중3 경일중 전용 시간대 운영 (5시 수학 · 6시 보충 · 7시 영어)' },
      { label: '검증 성적', value: '2025년 중2 수학 평균 94.42점 (신입생 제외 전원 90점+)' },
      { label: '수요일 클리닉', value: '자체 제작 개념정리·3단계 오답노트 작성 및 목요일 원장 검수' },
      { label: '연계 진학', value: '부산남고 · 경일고 내신 1등급 대비 중3 고등 선행 연계' },
    ],
    examCharacteristics: [
      '경일중 영어·수학 내신은 기본 개념의 정확한 이해와 더불어 서술형 감점 요인을 잡는 세밀한 답안 작성이 핵심입니다.',
      '월·화·목·금 1일 3시간 원장 직강과 수요일 자기주도 개념정리·3단계 오답노트를 통해 학생별 취약 유형을 원장이 직접 검수하므로, 모르는 문제를 쌓아두지 않습니다.',
      '시험 기간 주말에는 오전 9시 30분부터 학원 자습실을 개방하여 집중 학습 환경을 제공합니다.',
    ],
    strategyTable: [
      {
        category: '수학 5단계 루틴',
        strategy: '개념 익히기 → 연산 훈련 → 유형별 문제 풀이 → 오답노트 완성 → 심화 응용',
        textbook: '교과서 기반 시험대비교재 + SKY 레벨별 자체 제작 보충 교재',
      },
      {
        category: '영어 5기능 완성',
        strategy: '주 2회 문법 · 주 2회 독해 · 주 1회 듣기/동시통역 + 매일 단어 TEST',
        textbook: '교과서 본문·문법 정밀 분석집 + 서술형 영작 워크북',
      },
      {
        category: '중3 고등 선행',
        strategy: '경일중 내신 A등급 유지 + 화·목 합반 공통수학·고등 영어 선행 완성',
        textbook: '경일중 내신 기출 분석집 + 2022 개정 고등 핵심 입문서',
      },
    ],
    faqs: [
      {
        question: '경일중 학생도 중1부터 바로 다닐 수 있나요?',
        answer:
          '네. 초5·6 예비중1부터 중1·중2·중3까지 모두 수강 가능하며, 특히 경일중 1학년 자유학기제 시기부터 서술형·모의평가 습관을 잡아 중2 첫 시험에서 90점대 이상을 안정적으로 확보하도록 지도합니다.',
      },
      {
        question: '다른 학원과 시간이 겹치면 어떻게 하나요?',
        answer:
          '기본 분반 시간표를 중심으로 하되, 학생의 타 학원 일정에 맞춰 개별 보충 시간과 등원 시간을 탄력적으로 조정해 드립니다. 상담 시 현재 시간표를 함께 말씀해 주세요.',
      },
    ],
  },
  {
    slug: 'busannam-high',
    eyebrow: 'School Hub 03 · Busan Nam High School',
    title: '부산남고등학교 영어·수학 내신·수능 대비 안내',
    shortTitle: '부산남고 내신·수능 대비',
    schoolGroup: '고등부',
    metaDescription:
      '명지국제신도시 부산남고등학교 영어·수학 내신 1등급 전문 SKY영수학원. 2026년 부산남고 1학년 2학기 수학 1등급·서술형 만점 달성, 기출 데이터·부교재 변형 자체 교재 원장 직강.',
    answerSummary:
      'SKY영수학원은 부산남고등학교 기출 데이터와 학교별 부교재·모의고사 변형문제를 직접 분석해 자체 제작 교재로 수업합니다. 고3까지 직접 강의하는 베테랑 수학 원장(한T)과 영어 원장의 밀착 케어로 2026년 부산남고 1학년 수학 1등급 및 서술형 만점 사례를 만들어냈습니다.',
    updatedDate: '2026-12-29',
    inquiryGrade: '고등부 (부산남고)',
    inquirySubject: '영어 + 수학',
    ogImage: '/images/hero-classroom.webp',
    matchKeywords: ['부산남고'],
    fallbackResultSlugs: [
      'busannam-h1-math-grade1-perfect',
      'gyeongil-high-top-university-admissions',
    ],
    relatedGuideSlugs: [
      'busannam-gyeongil-high-grade1-strategy',
      'curriculum-2022-five-grade-system',
      'five-step-math-error-note-routine',
    ],
    keyFacts: [
      { label: '최신 실적', value: '2026년 11월 부산남고1 수학 1등급 & 서술형 만점 달성' },
      { label: '고등 전담', value: '고3까지 직접 강의하는 베테랑 수학 원장(한T) · 영어 원장 직강' },
      { label: '자체 교재', value: '부산남고 기출 분석 + 학교 부교재 + 모의고사 변형 자체 제작' },
      { label: '고1 시간표', value: 'A반(20:00~21:30) · B반(21:30~23:00) 수학 월수금 / 영어 화목토' },
    ],
    examCharacteristics: [
      '부산남고 내신은 학교 부교재와 전국연합학력평가(모의고사) 연계 변형 문항의 난이도가 높아, 단순 암기식 풀이로는 1등급 진입이 어렵습니다.',
      '2022 개정 교육과정과 5등급제 내신 체제에서는 서술형 부분 점수 감점 하나가 등급을 가르기 때문에, 논리적 서술 답안 첨삭이 필수입니다.',
      '예비고1 겨울방학부터 공통수학 1·2 핵심 개념과 심화 유형을 단단히 다져 고1 첫 중간고사부터 1등급 궤도에 오르도록 설계합니다.',
    ],
    strategyTable: [
      {
        category: '예비고1 · 고1',
        strategy: '공통수학 1·2 완전 정복 + 부산남고 기출·부교재 변형문제 + 서술형 1:1 첨삭',
        textbook: '학교 부교재 + 자이스토리 + SKY 부산남고 맞춤 자체 제작 교재',
      },
      {
        category: '고2',
        strategy: '대수·기하 심화 및 5등급제 변별력 문항 집중 클리닉 (주 3회 + 보충)',
        textbook: '부교재 심화 변형 + 모의고사 4점 기출 분석집 + 예상문제',
      },
      {
        category: '고3',
        strategy: '매주 수요일 실전 모의고사 TEST + 내신·수능 파이널 오답 정밀 분석',
        textbook: '평가원·수능 기출 + 연계 변형 실전 모의고사 자체 세트',
      },
    ],
    faqs: [
      {
        question: '부산남고 진학 예정인 예비고1은 언제부터 준비하는 게 좋나요?',
        answer:
          '중3 2학기 기말고사 직후부터 예비고1 반에 합류해 공통수학 1·2와 고등 영어 구문·모의고사 독해를 선행하는 것이 가장 이상적입니다. 현재 실력에 맞춰 A·B반으로 배정해 밀착 케어합니다.',
      },
      {
        question: '부산남고 내신에서 서술형 만점을 받기 위해 어떤 훈련을 하나요?',
        answer:
          '수학 원장이 학생이 직접 손으로 쓴 풀이 과정을 매 시간 점검하며, 채점 기준에 걸리는 비약이나 조건 누락을 즉시 교정하는 1:1 서술형 첨삭을 반복합니다.',
      },
    ],
  },
  {
    slug: 'gyeongil-high',
    eyebrow: 'School Hub 04 · Gyeongil High School',
    title: '경일고등학교 영어·수학 내신·수능 대비 안내',
    shortTitle: '경일고 내신·수능 대비',
    schoolGroup: '고등부',
    metaDescription:
      '명지국제신도시 경일고등학교 영어·수학 내신·대입 전문 SKY영수학원. 경일고 재원생 서울대·한국교원대·이화여대·경북대 합격 배출, 기출 분석·부교재 변형 자체 교재·원장 직강.',
    answerSummary:
      'SKY영수학원은 경일고등학교 내신과 수능을 동시에 겨냥한 맞춤형 커리큘럼으로 서울대·한국교원대·이화여대·경북대 합격생을 배출했습니다. 경일고 기출 데이터와 부교재 변형문제, 매주 수요일 모의고사 TEST, 그리고 원장 직강 1:1 약점 클리닉으로 고1부터 고3 대입까지 끝까지 책임집니다.',
    updatedDate: '2026-12-29',
    inquiryGrade: '고등부 (경일고)',
    inquirySubject: '영어 + 수학',
    ogImage: '/images/study-consultation.webp',
    matchKeywords: ['경일고'],
    fallbackResultSlugs: [
      'gyeongil-high-top-university-admissions',
      'busannam-h1-math-grade1-perfect',
    ],
    relatedGuideSlugs: [
      'busannam-gyeongil-high-grade1-strategy',
      'curriculum-2022-five-grade-system',
      'daily-five-days-director-class',
    ],
    keyFacts: [
      { label: '대입 실적', value: '경일고 재원생 서울대·한국교원대·이화여대·경북대 합격 배출' },
      { label: '기숙사 대응', value: '기숙사 생활 학생을 위한 주말·보충 연계 밀착 관리 노하우' },
      { label: '자체 교재', value: '경일고 기출 데이터 · 학교 부교재 · 자이스토리 · 모의고사 변형' },
      { label: '실전 점검', value: '고3 매주 수요일 실전 모의고사 TEST 및 개별 오답 클리닉' },
    ],
    examCharacteristics: [
      '경일고는 내신 변별력 문항과 수능형 모의고사 사고력을 함께 요구하므로, 학년 초부터 내신과 수능을 분리하지 않는 통합 학습이 유리합니다.',
      '기숙사 생활이나 야간자율학습 일정이 있는 학생도 주말·심야 시간대와 보충 수업을 연계해 학습 흐름이 끊기지 않도록 관리합니다.',
      '고1~고3 전 과정을 동일한 수학·영어 원장이 직강하므로, 학생의 3년 학습 데이터를 바탕으로 흔들림 없는 대입 전략을 유지합니다.',
    ],
    strategyTable: [
      {
        category: '고1 (기반 구축)',
        strategy: '2022 개정 공통수학 1·2 및 고등 영어 어법·독해 핵심 구조 완성',
        textbook: '경일고 부교재 + 기출 분석집 + SKY 자체 예상문제',
      },
      {
        category: '고2 (심화·변별력)',
        strategy: '대수·기하 심화 유형 및 수능형 독해 고난도(빈칸·순서·삽입) 집중 훈련',
        textbook: '자이스토리 + 모의고사 변형문제 + 학교별 자체 프린트',
      },
      {
        category: '고3 (수능·최종 완성)',
        strategy: '매주 수요일 모의고사 실전 TEST + 개인별 오답 취약 단원 집중 클리닉',
        textbook: '평가원 기출 · 실전 모의고사 · 개인별 맞춤 파이널 교재',
      },
    ],
    faqs: [
      {
        question: '경일고 기숙사 생활을 하면서도 수강할 수 있나요?',
        answer:
          '네. 실제로 기숙사 생활을 병행한 경일고 재원생이 주말 특강과 원장 밀착 관리를 통해 서울대·교원대·이화여대·경북대 등에 합격한 사례가 있습니다. 학생 일정에 맞춘 최적의 수강 방식을 상담해 드립니다.',
      },
      {
        question: '고등부 원비는 학년별로 어떻게 되나요?',
        answer:
          '월 원비는 고1(주 3회) 영·수 각 32만 원, 고2(주 3회) 영·수 각 37만 원, 고3(주 2회) 영어 37만 원 / 수학 37만 원 또는 42만 원(선택과목에 따라 상이)이며, 단과 또는 영·수 동시 수강 모두 가능합니다.',
      },
    ],
  },
  {
    slug: 'myeongji-area-schools',
    eyebrow: 'School Hub 05 · Myeongji Regional Schools',
    title: '명호고 · 대저고 · 명지고 · 오션중 내신 대비 안내',
    shortTitle: '명호고·대저고·명지고·오션중',
    schoolGroup: '고등부',
    metaDescription:
      '부산 강서구 명지국제신도시·오션시티 인근 명호고·대저고·명지고·오션중 영어·수학 내신 전문 SKY영수학원. 학교별 부교재 분석, 소수 정예 원장 직강, 1:1 개별 보충.',
    answerSummary:
      'SKY영수학원은 명지중·경일중·부산남고·경일고뿐 아니라 명호고·대저고·명지고·오션중 학생들도 학교별 교과서와 부교재, 시험 범위에 맞춰 1:1 개별 보충과 자체 시험대비 교재로 정밀하게 지도합니다.',
    updatedDate: '2026-12-29',
    inquiryGrade: '중·고등부 (명호고/대저고/명지고/오션중)',
    inquirySubject: '영어 + 수학',
    ogImage: '/images/study-consultation.webp',
    matchKeywords: ['명호고', '대저고', '명지고', '오션중'],
    fallbackResultSlugs: [
      'busannam-h1-math-grade1-perfect',
      'myeongji-gyeongil-m2-math-avg-94',
      'gyeongil-high-top-university-admissions',
    ],
    relatedGuideSlugs: [
      'curriculum-2022-five-grade-system',
      'five-step-math-error-note-routine',
      'daily-five-days-director-class',
    ],
    keyFacts: [
      { label: '대상 학교', value: '명호고 · 대저고 · 명지고 · 오션중 등 강서구·명지 전 학교' },
      { label: '맞춤 관리', value: '단체 개념 진도 + 학교별 시험 범위 1:1 개별 보충 교재' },
      { label: '접근성', value: '명지국제8로 270 모아진빌딩 8층 (맥도날드 옆 중심 상권)' },
      { label: '자습 환경', value: '전용 자습실 운영 · 시험 기간 주말 오전 09:30 개방' },
    ],
    examCharacteristics: [
      '학교마다 교과서 출판사, 부교재, 프린트 비중이 다르기 때문에 내신 기간에는 학교별 시험 범위에 맞춘 개별 보충 교재를 별도 배부합니다.',
      '강사 교체 없이 원장이 직접 모든 학생의 오답노트와 취약 단원을 점검하므로, 소수 인원 학교 학생도 소외되지 않고 밀착 관리를 받습니다.',
      '중등부는 2027년 개편된 주 4회(월·화·목·금, 1일 3시간) 직강 + 수요일 자체 제작 개념정리·3단계 오답노트 클리닉으로 기본기를 완성하고, 고등부는 내신과 모의고사 실전 감각을 균형 있게 끌어올립니다.',
    ],
    strategyTable: [
      {
        category: '오션중 (중등부)',
        strategy: '주 4회(월·화·목·금) 영·수 직강 + 수요일 자기주도 노트 클리닉 · 학교 교과서 맞춤 내신 보충',
        textbook: '교과서 시험대비교재 + SKY 레벨별 자체 교재 · 개념/오답노트',
      },
      {
        category: '명호고·대저고·명지고',
        strategy: '학교별 부교재 분석 + 서술형 감점 방지 첨삭 + 모의고사 변형 집중 훈련',
        textbook: '학교 부교재 + 자이스토리 + 학교별 예상문제 자체 프린트',
      },
    ],
    faqs: [
      {
        question: '명지중·경일중 외 다른 학교 학생도 내신 대비가 꼼꼼하게 되나요?',
        answer:
          '네. 오션중·명호고·대저고·명지고 등 학교별 교과서와 부교재가 다르더라도, 원장 직강 수업과 개별 보충 시간에 학교별 시험 범위와 기출·변형문제를 원장이 직접 점검해 드립니다.',
      },
    ],
  },
  {
    slug: 'pre-middle-elementary',
    eyebrow: 'School Hub 06 · Pre-Middle (Grade 5–6)',
    title: '명지 초5·6 예비중1 영어·수학 완성반 안내',
    shortTitle: '초5·6 예비중1 (명지·신명·명원·명일초)',
    schoolGroup: '초5·6 예비중1',
    metaDescription:
      '부산 강서구 명지초·신명초·명원초·명일초 초5·6 예비중1 영어·수학 전문 SKY영수학원. 주 4회 직강 + 수요일 자기주도 개념정리·3단계 오답노트, 9년 연속 원비 동결(월 영 25만 / 수 25만).',
    answerSummary:
      '초5·6 예비중1 시기는 중학교 진학 후 성적의 판도를 결정하는 골든타임입니다. SKY영수학원은 명지초·신명초·명원초·명일초 학생을 대상으로 주 4회(월·화·목·금, 1일 3시간) 원장 직강 + 수요일 자체 제작 개념정리·3단계 오답노트 클리닉을 통해 문장 형식·시제·연산·방정식 핵심 기본기와 자기주도 학습 습관을 완성합니다.',
    updatedDate: '2026-12-29',
    inquiryGrade: '초5·6 예비중1',
    inquirySubject: '영어 + 수학',
    ogImage: '/images/study-consultation.webp',
    matchKeywords: ['예비중1', '초5', '초6'],
    fallbackResultSlugs: [
      'pre-middle-daily-90min-program',
      'myeongji-m1-final-exam-prep',
      'myeongji-gyeongil-m2-math-avg-94',
    ],
    relatedGuideSlugs: [
      'pre-middle-golden-time-roadmap',
      'five-step-math-error-note-routine',
      'daily-five-days-director-class',
    ],
    keyFacts: [
      { label: '모집 대상', value: '명지초 · 신명초 · 명원초 · 명일초 등 초5·6 예비중1' },
      { label: '수업 체제', value: '주 4회(월·화·목·금, 1일 3시간) 직강 + 수요일 자기주도 클리닉' },
      { label: '핵심 목표', value: '문장 형식·시제·연산·방정식 완성 및 서술형 40% 기초 정착' },
      { label: '월 원비', value: '영어 25만 원 / 수학 25만 원 (9년 연속 동결 · 단과 가능)' },
    ],
    examCharacteristics: [
      '초등 고학년에서 중1로 올라가면 서술형 비중(약 40%)과 문법·방정식 난이도가 급격히 올라가므로, 초5·6 시기에 손으로 직접 푸는 루틴을 만들어 두어야 합니다.',
      '영어는 주 2회 문법, 주 2회 독해(듣기 포함)와 매일 개인별 단어 테스트로 5기능(Reading·Writing·Speaking·Listening·Feeling)을 균형 있게 훈련합니다.',
      '수학은 주 2회 선행 + 주 2회 현행과 자체 제작 개념정리노트·3단계 오답노트로 오답을 끝까지 해결하는 자기주도 학습 태도를 기릅니다.',
    ],
    strategyTable: [
      {
        category: '예비중1 수학',
        strategy: '초등 연산·분수·비례식 구멍 점검 → 중1 정수와 유리수·문자식·방정식 체계적 연결',
        textbook: '개념 기본서 + 연산 집중 워크북 + SKY 자체 개념정리·3단계 오답노트',
      },
      {
        category: '예비중1 영어',
        strategy: '품사·문장 형식·시제 핵심 문법 + 매일 개인별 단어 테스트 + 독해·듣기 균형 훈련',
        textbook: '중등 예비 문법·독해 교재 + SKY 자체 매일 단어 테스트지',
      },
    ],
    faqs: [
      {
        question: '초5·6 학생이 주 4회 직강 + 수요일 자기주도 수업을 부담스러워하지 않을까요?',
        answer:
          '2027년 개편으로 수요일 등원 부담을 줄여 체력과 타 학원 일정을 여유롭게 조율할 수 있습니다. 월·화·목·금 직강과 수요일 자체 제작 개념·오답노트 및 목요일 원장 검수가 결합되어, 집에서 숙제로 씨름하는 스트레스가 줄고 스스로 공부하는 습관이 자연스럽게 자리 잡습니다.',
      },
      {
        question: '초등학생도 원장님이 직접 가르치시나요?',
        answer:
          '네. SKY영수학원은 초5·6 예비중1부터 고3까지 모든 학년을 수학 원장(한T)과 영어 원장이 직접 강의합니다. 중·고등 입시까지 이어지는 긴 안목으로 초등 고학년의 기초를 설계합니다.',
      },
    ],
  },
];
