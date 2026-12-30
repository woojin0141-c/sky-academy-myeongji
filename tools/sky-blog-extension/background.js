/**
 * SKY영수학원 블로그 테마 자동 적용기 — Background Service Worker
 * - 공식 홈페이지 CDN(https://sky-academy-myeongji.pages.dev/images/*)에서
 *   모바일 커버, 프로필 아바타, PC 배경, PC 타이틀, 1:1 썸네일, 말풍선 CTA PNG를
 *   안전하게 fetch하여 Data URL(base64)로 content_script에 전달합니다.
 */

const BASE_URL = 'https://sky-academy-myeongji.pages.dev';

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (!msg || msg.type !== 'SKY_FETCH_IMAGE') return false;

  const imagePath = String(msg.path || '');
  const url = imagePath.startsWith('http')
    ? imagePath
    : `${BASE_URL}${imagePath.startsWith('/') ? imagePath : `/${imagePath}`}`;

  fetch(url, { cache: 'no-cache' })
    .then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const contentType = res.headers.get('content-type') || 'image/png';
      const buffer = await res.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      let binary = '';
      const chunkSize = 0x8000;
      for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
      }
      const base64 = btoa(binary);
      sendResponse({
        ok: true,
        dataUrl: `data:${contentType};base64,${base64}`,
        contentType,
        filename: imagePath.split('/').pop() || 'sky-asset.png',
      });
    })
    .catch((err) => {
      sendResponse({ ok: false, error: err?.message || '이미지 로드 실패' });
    });

  return true; // keep message channel open for async response
});
