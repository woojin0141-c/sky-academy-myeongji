/**
 * Cloudflare Pages Functions — POST /api/inquiry
 *
 * SKY영수학원 무료 학습 상담 예약 폼 서버리스 접수 엔드포인트
 * - Honeypot(website) 스팸 차단
 * - 필수 항목 및 개인정보 수집·이용 동의 검증
 * - INQUIRY_WEBHOOK_URL (Google Apps Script / Slack / Discord / Make 등) 또는
 *   RESEND_API_KEY (+ INQUIRY_TO_EMAIL) 설정 시 즉시 알림 전송
 * - 환경변수 미설정 시 { ok: false, delivered: false, fallback: true } 반환 →
 *   프런트엔드에서 상담 요약문 복사 / 문자 전송 / 대표전화 폴백 UI 자동 표시
 */

interface InquiryEnv {
  INQUIRY_WEBHOOK_URL?: string;
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
}

interface PagesContext {
  request: Request;
  env: InquiryEnv;
}

interface AttributionInput {
  landingPage?: unknown;
  referrer?: unknown;
  utm_source?: unknown;
  utm_medium?: unknown;
  utm_campaign?: unknown;
  lastViewedContent?: unknown;
}

interface InquiryPayload {
  schoolGrade?: unknown;
  subject?: unknown;
  preferredTime?: unknown;
  discoveryChannel?: unknown;
  name?: unknown;
  phone?: unknown;
  message?: unknown;
  privacyAgreed?: unknown;
  website?: unknown;
  attribution?: AttributionInput;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function cleanStr(value: unknown, maxLength = 500): string {
  return String(value ?? '')
    .replace(/\r/g, '')
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: {
      Allow: 'POST, OPTIONS',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return jsonResponse({ ok: false, delivered: false, error: '잘못된 요청 형식입니다.' }, 400);
  }

  // 1) Honeypot 스팸 필터
  const honeypot = cleanStr(body.website, 200);
  if (honeypot.length > 0) {
    return jsonResponse({ ok: true, delivered: true, filtered: true }, 200);
  }

  // 2) 필수 항목 및 개인정보 동의 검증
  const schoolGrade = cleanStr(body.schoolGrade, 200);
  const subject = cleanStr(body.subject, 100) || '영어 + 수학';
  const preferredTime = cleanStr(body.preferredTime, 120) || '협의';
  const discoveryChannel = cleanStr(body.discoveryChannel, 120) || '미선택';
  const name = cleanStr(body.name, 100);
  const phone = cleanStr(body.phone, 50);
  const message = cleanStr(body.message, 2000) || '-';
  const privacyAgreed = body.privacyAgreed === true;

  const rawAttr =
    body.attribution && typeof body.attribution === 'object' ? body.attribution : {};
  const attribution = {
    referrer: cleanStr(rawAttr.referrer, 400) || '(직접 유입)',
    landingPage: cleanStr(rawAttr.landingPage, 400) || '/',
    lastViewedContent: cleanStr(rawAttr.lastViewedContent, 300) || '(메인 페이지)',
    utm_source: cleanStr(rawAttr.utm_source, 100),
    utm_medium: cleanStr(rawAttr.utm_medium, 100),
    utm_campaign: cleanStr(rawAttr.utm_campaign, 150),
  };

  if (!schoolGrade || !name || !phone) {
    return jsonResponse(
      { ok: false, delivered: false, error: '필수 입력 항목이 누락되었습니다.' },
      400
    );
  }

  if (!privacyAgreed) {
    return jsonResponse(
      { ok: false, delivered: false, error: '개인정보 수집·이용 동의가 필요합니다.' },
      400
    );
  }

  const webhookUrl = cleanStr(env.INQUIRY_WEBHOOK_URL, 1000);
  const resendApiKey = cleanStr(env.RESEND_API_KEY, 300);
  const toEmail = cleanStr(env.INQUIRY_TO_EMAIL, 300);
  const fromEmail =
    cleanStr(env.INQUIRY_FROM_EMAIL, 300) || 'SKY영수학원 홈페이지 <onboarding@resend.dev>';

  if (!webhookUrl && !(resendApiKey && toEmail)) {
    return jsonResponse(
      {
        ok: false,
        delivered: false,
        fallback: true,
        reason: 'NO_NOTIFICATION_CHANNEL_CONFIGURED',
      },
      503
    );
  }

  const submittedAtKst = new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    dateStyle: 'medium',
    timeStyle: 'medium',
  }).format(new Date());

  const plainText = [
    '[SKY영수학원 홈페이지 무료 학습 상담 예약]',
    `• 접수 시각: ${submittedAtKst}`,
    `• 학교·학년: ${schoolGrade}`,
    `• 희망 과목: ${subject}`,
    `• 희망 상담 시간: ${preferredTime}`,
    `• 성함: ${name}`,
    `• 연락처: ${phone}`,
    `• 문의 내용: ${message}`,
    `• 인지 경로: ${discoveryChannel}`,
    `• 직전 열람: ${attribution.lastViewedContent}`,
  ].join('\n');

  const deliveredChannels: string[] = [];

  if (webhookUrl) {
    const webhookPayload = {
      schoolGrade,
      subject,
      preferredTime,
      discoveryChannel,
      name,
      phone,
      message,
      summary: plainText,
      submittedAtKst,
      privacyAgreed,
      attribution,
      text: plainText,
      content: plainText,
    };

    try {
      const webhookRes = await fetch(webhookUrl, {
        method: 'POST',
        redirect: 'follow',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          Accept: 'application/json, text/plain, */*',
        },
        body: JSON.stringify(webhookPayload),
      });

      const finalUrl = String(webhookRes.url || '');
      const redirectedToGoogleLogin =
        finalUrl.includes('accounts.google.com') || finalUrl.includes('ServiceLogin');
      const isSuccessStatus =
        webhookRes.ok || (webhookRes.status >= 300 && webhookRes.status < 400);

      if (isSuccessStatus && !redirectedToGoogleLogin) {
        deliveredChannels.push('webhook');
      }
    } catch {
      // 다음 채널 또는 폴백
    }
  }

  if (resendApiKey && toEmail) {
    const htmlBody = `
      <div style="font-family: Pretendard, -apple-system, sans-serif; color: #181818; max-width: 600px;">
        <h2 style="margin: 0 0 16px; padding-bottom: 12px; border-bottom: 1px solid #181818; font-size: 18px;">
          SKY영수학원 무료 학습 상담 예약
        </h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #6B6A66; width: 120px;">접수 시각</td><td style="padding: 8px 0;">${escapeHtml(submittedAtKst)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B6A66;">학교·학년</td><td style="padding: 8px 0;"><strong>${escapeHtml(schoolGrade)}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #6B6A66;">희망 과목</td><td style="padding: 8px 0;">${escapeHtml(subject)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B6A66;">희망 상담 시간</td><td style="padding: 8px 0;">${escapeHtml(preferredTime)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B6A66;">성함</td><td style="padding: 8px 0;"><strong>${escapeHtml(name)}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #6B6A66;">연락처</td><td style="padding: 8px 0;"><strong>${escapeHtml(phone)}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #6B6A66; vertical-align: top;">문의 내용</td><td style="padding: 8px 0; white-space: pre-wrap;">${escapeHtml(message)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B6A66;">인지 경로</td><td style="padding: 8px 0;">${escapeHtml(discoveryChannel)}</td></tr>
        </table>
      </div>
    `;

    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: toEmail.split(',').map((addr) => addr.trim()).filter(Boolean),
          subject: `[SKY영수학원 상담] ${schoolGrade} (${subject}) - ${name}`,
          text: plainText,
          html: htmlBody,
        }),
      });
      if (resendRes.ok) {
        deliveredChannels.push('resend');
      }
    } catch {
      // 폴백
    }
  }

  if (deliveredChannels.length === 0) {
    return jsonResponse(
      { ok: false, delivered: false, fallback: true, reason: 'DELIVERY_FAILED' },
      502
    );
  }

  return jsonResponse({
    ok: true,
    delivered: true,
    channels: deliveredChannels,
  });
}
