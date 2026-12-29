import type { APIRoute } from 'astro';
import academy from '../../data/academy.json';

export const prerender = true;

export const GET: APIRoute = () => {
  const baseUrl = academy.siteUrl.replace(/\/+$/, '');
  const payload = {
    schemaVersion: '1.0',
    updatedAt: new Date().toISOString().slice(0, 10),
    currency: 'KRW',
    provider: {
      name: academy.fullName,
      registrationNumber: academy.registrationNumber,
      foundingDate: academy.foundingDate,
      phone: academy.phone,
      phoneInternational: academy.phoneInternational,
      kakaoChannel: academy.social.kakaoChannel.handle,
      address: academy.address.full,
      hours: academy.hours.summary,
      naverBlog: academy.social.naverBlog.url,
      reservationEndpoint: `${baseUrl}/api/inquiry`,
      reservationPage: `${baseUrl}/#reservation`,
      diagnosisPage: `${baseUrl}/diagnosis`,
      curriculumPage: `${baseUrl}/curriculum`,
    },
    reform2027MiddleSchool: academy.reform2027,
    tuitionPolicy: {
      freezeYears: 9,
      note: '2018년 개원 이래 9년 연속 원비 인상 없이 2027년에도 기존 원비 그대로 동결 (영어·수학 단과 또는 동시 수강 선택 가능)',
    },
    programs: [
      {
        division: '초5·6 예비중1',
        daysPerWeek: 4,
        schedule: '월·화·목·금 (16:00~20:00 중 배정, 영·수 1일 3시간) + 수요일 가정 자기주도 학습',
        mathMonthlyKrw: 250000,
        englishMonthlyKrw: 250000,
        bothMonthlyKrw: 500000,
        features: ['수학 주 2회 선행 + 주 2회 현행', '영어 주 2회 문법 + 주 2회 독해(듣기 포함) + 매일 단어 테스트', '자체 제작 개념정리노트·3단계 오답노트 배부'],
      },
      {
        division: '중등부 (중1~중3)',
        daysPerWeek: 4,
        schedule: '월·화·목·금 (영·수 1일 3시간, 기존과 동일) + 수요일 가정 자기주도 학습(개념정리·오답노트·셀프 주간 테스트)',
        mathMonthlyKrw: 250000,
        englishMonthlyKrw: 250000,
        bothMonthlyKrw: 500000,
        features: ['중1 문법 1:1 밀착(현행+선행 동시)', '중1 자유학기제 자체 모의평가·서술형 40% 대비', '중3 명지중·경일중 전용 분반 + 화·목 고등 선행', '내신 기간 학교별·출판사별 수업'],
      },
      {
        division: '고등 1학년 (A·B반)',
        daysPerWeek: 3,
        schedule: '주 3회 · 수학 월·수·금 / 영어 화·목·토 (A반 20:00~21:30 · B반 21:30~23:00 · 토 12:30~14:00)',
        mathMonthlyKrw: 320000,
        englishMonthlyKrw: 320000,
        bothMonthlyKrw: 640000,
        features: ['2022 개정 공통수학 1·2 완성', '부산남고·경일고 기출 및 학교 부교재 변형 자체 제작 교재', '고3까지 직강하는 베테랑 수학·영어 원장 1:1 서술형 첨삭'],
      },
      {
        division: '고등 2학년',
        daysPerWeek: 3,
        schedule: '주 3회 · 수학 화·목 20:00~21:30·금 21:30~23:00 / 영어 월·수·금 20:00~21:30 (+α 보충)',
        mathMonthlyKrw: 370000,
        englishMonthlyKrw: 370000,
        bothMonthlyKrw: 740000,
        features: ['대수·기하 심화 및 5등급제 내신 변별력 문항 집중 클리닉', '자이스토리·모의고사 변형문제 자체 프린트'],
      },
      {
        division: '고등 3학년',
        daysPerWeek: 2,
        schedule: '주 2회 · 수학 화·목 21:30~23:00 / 영어 월·금 21:30~23:00 (주말반) / 수요일 모의고사 TEST',
        mathMonthlyKrw: 370000,
        mathMonthlyMaxKrw: 420000,
        mathTuitionNote: '선택과목에 따라 37만 원 또는 42만 원',
        englishMonthlyKrw: 370000,
        bothMonthlyMinKrw: 740000,
        bothMonthlyMaxKrw: 790000,
        features: ['매주 수요일 실전 모의고사 TEST', '평가원 기출 및 개인별 취약 단원 파이널 클리닉'],
      },
    ],
    freeConsultation: {
      cost: 0,
      durationMinutes: '30-40',
      requiredMaterials: '준비물 없음 (학교·학년·대략 성적·학습 고민만 공유)',
      saturdayMorningAvailable: true,
      bookingPhone: academy.phone,
      bookingUrl: `${baseUrl}/#reservation`,
      bookingApiEndpoint: `${baseUrl}/api/inquiry`,
    },
  };

  return new Response(`${JSON.stringify(payload, null, 2)}\n`, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
