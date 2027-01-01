/**
 * SKY영수학원 블로그 테마·모바일 자동 적용기 (Content Script)
 * - m.blog.naver.com (모바일 커버 · 원형 프로필 자동 주입)
 * - admin.blog.naver.com (PC 배경 · 타이틀 · 기본정보 · 사이드바 위젯 6종 자동 주입)
 * - blog.naver.com (스마트에디터 ONE 1:1 썸네일 · 말풍선 CTA 2종 · 서명 자동 주입)
 */

(() => {
  const BASE_URL = 'https://sky-academy-myeongji.pages.dev';
  const MSG_PREFIX = 'SKY_BLOG_EXT_CMD_V1';

  const WIDGETS = [
    {
      name: 'SKY 공식 홈페이지',
      html: `<a href="${BASE_URL}/?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=official_home" target="_blank" rel="noopener"><img src="${BASE_URL}/images/blog-widget-home.png" width="170" height="88" alt="SKY영수학원 공식 홈페이지 바로가기" style="display:block;border:0;border-radius:12px;" /></a>`,
    },
    {
      name: 'SKY 1분 맞춤 진단',
      html: `<a href="${BASE_URL}/diagnosis?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=diagnosis" target="_blank" rel="noopener"><img src="${BASE_URL}/images/blog-widget-diagnosis.png" width="170" height="88" alt="SKY영수학원 1분 맞춤 반 추천 및 무료 수준 진단" style="display:block;border:0;border-radius:12px;" /></a>`,
    },
    {
      name: 'SKY 시간표·원비',
      html: `<a href="${BASE_URL}/curriculum?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=curriculum" target="_blank" rel="noopener"><img src="${BASE_URL}/images/blog-widget-curriculum.png" width="170" height="88" alt="SKY영수학원 정규 시간표 및 9년 연속 동결 원비" style="display:block;border:0;border-radius:12px;" /></a>`,
    },
    {
      name: 'SKY 2027 개편 안내',
      html: `<a href="${BASE_URL}/results/2027-middle-school-curriculum-reform?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=reform_2027" target="_blank" rel="noopener"><img src="${BASE_URL}/images/blog-widget-reform2027.png" width="170" height="88" alt="2027년 1월 SKY영수학원 중등 주 4회 + 수요일 클리닉 개편 안내" style="display:block;border:0;border-radius:12px;" /></a>`,
    },
    {
      name: 'SKY 전화·카톡 상담',
      html: `<a href="${BASE_URL}/#reservation?utm_source=naver_blog&utm_medium=sidebar_widget&utm_campaign=quick_consult" target="_blank" rel="noopener"><img src="${BASE_URL}/images/blog-widget-kakao.png" width="170" height="88" alt="SKY영수학원 직통 전화 051-714-1339 및 무료 상담 예약" style="display:block;border:0;border-radius:12px;" /></a>`,
    },
    {
      name: 'SKY 오시는 길',
      html: `<a href="https://map.naver.com/p/search/%EB%B6%80%EC%82%B0%EA%B4%91%EC%97%AD%EC%8B%9C%20%EA%B0%95%EC%84%9C%EA%B5%AC%20%EB%AA%85%EC%A7%80%EA%B5%AD%EC%A0%9C8%EB%A1%9C%20270%20SKY%EC%98%81%EC%88%98%ED%95%99%EC%9B%90" target="_blank" rel="noopener"><img src="${BASE_URL}/images/blog-widget-location.png" width="170" height="88" alt="명지국제신도시 모아진빌딩 8층 SKY영수학원 네이버 지도 길찾기" style="display:block;border:0;border-radius:12px;" /></a>`,
    },
  ];

  const PROFILE_INFO = {
    blogName: '명지 SKY영수학원 | 영·수 원장 직강',
    nickname: '명지 SKY영수학원 한T',
    intro: `부산 강서구 명지국제신도시 모아진빌딩 8층(맥도날드 옆)\n2018년부터 강사 교체 없는 영·수 원장 직강 (초5·6~고3)\n2027 중등 주4회+수요일 클리닉 · 9년 연속 원비 동결\n☎ 051-714-1339 | 공식홈페이지·1분 맞춤진단 👇\n${BASE_URL}`,
    footerSignature: `━━━━━━━━━━━━━━━━━━━━\n📘 명지국제신도시 SKY영수학원 (북부교육지원청 등록 제2609호)\n• 2018년 개원 이래 강사 교체 없는 9년째 영·수 원장 직강 (초5·6 예비중~고3)\n• 2027 중등 주 4회(월·화·목·금) 직강 + 수요일 자기주도 노트 클리닉 · 9년 연속 원비 동결\n• 위치: 부산광역시 강서구 명지국제8로 270, 모아진빌딩 8층 (맥도날드 옆)\n• 운영: 월~금 14:00 ~ 22:00 / 토요일 10:00 ~ 14:00 / 일요일 휴무\n• 직통 상담: 051-714-1339 / 카카오톡 [SKY영수학원 채널]\n\n👉 공식 홈페이지: ${BASE_URL}\n👉 1분 맞춤 반 진단: ${BASE_URL}/diagnosis\n━━━━━━━━━━━━━━━━━━━━`,
  };

  function dataUrlToFile(dataUrl, filename, mimeType) {
    const arr = dataUrl.split(',');
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) u8arr[n] = bstr.charCodeAt(n);
    return new File([u8arr], filename, { type: mimeType || 'image/png' });
  }

  function injectFileIntoInput(inputEl, file) {
    try {
      const dt = new DataTransfer();
      dt.items.add(file);
      inputEl.files = dt.files;
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
      inputEl.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    } catch {
      return false;
    }
  }

  function findBestFileInput(hint = '') {
    const inputs = Array.from(document.querySelectorAll('input[type="file"]'));
    if (inputs.length === 0) return null;
    if (hint) {
      const lower = hint.toLowerCase();
      const matched = inputs.find((el) => {
        const meta = `${el.id} ${el.name} ${el.className} ${el.getAttribute('aria-label') || ''}`.toLowerCase();
        return meta.includes(lower);
      });
      if (matched) return matched;
    }
    const imageInput = inputs.find((el) => (el.accept || '').includes('image') || !el.accept);
    return imageInput || inputs[0];
  }

  let armedObserver = null;
  let armedTimer = null;

  function clearArmed() {
    if (armedObserver) {
      armedObserver.disconnect();
      armedObserver = null;
    }
    if (armedTimer) {
      clearTimeout(armedTimer);
      armedTimer = null;
    }
  }

  function applyImageInCurrentFrame(payload) {
    const { dataUrl, filename, contentType, hint } = payload;
    const file = dataUrlToFile(dataUrl, filename, contentType);
    const existing = findBestFileInput(hint);
    if (existing && injectFileIntoInput(existing, file)) {
      return { injected: true, immediate: true };
    }

    // Arm observer for 30s so the moment Naver mounts/opens a file input, we auto-inject!
    clearArmed();
    armedObserver = new MutationObserver(() => {
      const target = findBestFileInput(hint);
      if (target && injectFileIntoInput(target, file)) {
        clearArmed();
        window.top.postMessage({ type: `${MSG_PREFIX}_ACK`, message: `✓ ${filename} 자동 업로드 주입 완료! [적용/저장]을 눌러 마무리하세요.` }, '*');
      }
    });
    armedObserver.observe(document.documentElement, { childList: true, subtree: true });
    armedTimer = setTimeout(clearArmed, 30000);
    return { injected: false, armed: true };
  }

  function fillWidgetInCurrentFrame({ name, html }) {
    const textareas = Array.from(document.querySelectorAll('textarea'));
    const codeArea = textareas.find((t) => t.offsetParent !== null) || textareas[0];
    if (!codeArea) return false;

    const textInputs = Array.from(document.querySelectorAll('input[type="text"]')).filter((i) => i.offsetParent !== null);
    if (textInputs[0]) {
      textInputs[0].value = name;
      textInputs[0].dispatchEvent(new Event('input', { bubbles: true }));
      textInputs[0].dispatchEvent(new Event('change', { bubbles: true }));
    }
    codeArea.value = html;
    codeArea.dispatchEvent(new Event('input', { bubbles: true }));
    codeArea.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }

  function fillProfileInCurrentFrame() {
    let filled = 0;
    const inputs = Array.from(document.querySelectorAll('input[type="text"], textarea')).filter((el) => el.offsetParent !== null);
    inputs.forEach((el) => {
      const meta = `${el.id} ${el.name} ${el.placeholder || ''} ${el.getAttribute('aria-label') || ''}`.toLowerCase();
      if (el.tagName === 'TEXTAREA' || meta.includes('intro') || meta.includes('desc') || meta.includes('소개')) {
        el.value = PROFILE_INFO.intro;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
        filled += 1;
      } else if (meta.includes('title') || meta.includes('blogname') || meta.includes('블로그명')) {
        el.value = PROFILE_INFO.blogName;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
        filled += 1;
      } else if (meta.includes('nick') || meta.includes('별명')) {
        el.value = PROFILE_INFO.nickname;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
        filled += 1;
      }
    });
    return filled > 0;
  }

  // Child iframe listener (handles Naver PC admin & SmartEditor iframes!)
  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === `${MSG_PREFIX}_INJECT_IMAGE`) {
      const res = applyImageInCurrentFrame(data.payload);
      if (res.injected) {
        window.top.postMessage({ type: `${MSG_PREFIX}_ACK`, message: `✓ ${data.payload.filename} 자동 주입 완료! 네이버 화면의 [적용/저장]을 눌러주세요.` }, '*');
      }
    } else if (data.type === `${MSG_PREFIX}_FILL_WIDGET`) {
      if (fillWidgetInCurrentFrame(data.payload)) {
        window.top.postMessage({ type: `${MSG_PREFIX}_ACK`, message: `✓ [${data.payload.name}] 위젯 제목·HTML 자동 입력 완료! [다음/등록]을 눌러주세요.` }, '*');
      }
    } else if (data.type === `${MSG_PREFIX}_FILL_PROFILE`) {
      if (fillProfileInCurrentFrame()) {
        window.top.postMessage({ type: `${MSG_PREFIX}_ACK`, message: '✓ 블로그명·별명·소개글 자동 입력 완료! [확인/저장]을 눌러주세요.' }, '*');
      }
    }
  });

  // Only render the floating control panel in the TOP window
  if (window !== window.top) return;
  if (document.getElementById('sky-ext-panel')) return;

  const isMobileHost = location.hostname === 'm.blog.naver.com';
  const isAdminHost = location.hostname === 'admin.blog.naver.com';
  const defaultTab = isMobileHost ? 'mobile' : isAdminHost ? 'pc' : 'editor';

  const panel = document.createElement('div');
  panel.id = 'sky-ext-panel';
  panel.innerHTML = `
    <div class="sky-ext-head" id="sky-ext-head">
      <span class="sky-ext-title">SKY 블로그 자동 적용기</span>
      <button type="button" class="sky-ext-toggle" id="sky-ext-toggle">접기</button>
    </div>
    <div class="sky-ext-body">
      <div class="sky-ext-tabs">
        <button type="button" class="sky-ext-tab ${defaultTab === 'mobile' ? 'is-active' : ''}" data-sky-tab="mobile">📱 모바일</button>
        <button type="button" class="sky-ext-tab ${defaultTab === 'pc' ? 'is-active' : ''}" data-sky-tab="pc">💻 PC·위젯</button>
        <button type="button" class="sky-ext-tab ${defaultTab === 'editor' ? 'is-active' : ''}" data-sky-tab="editor">✍️ 포스팅</button>
      </div>

      <!-- TAB 1: MOBILE -->
      <div class="sky-ext-pane ${defaultTab === 'mobile' ? 'is-active' : ''}" data-sky-pane="mobile">
        <div class="sky-ext-group">
          <div class="sky-ext-group-title">우진 스타일 모바일 커버 · 프로필</div>
          <button type="button" class="sky-ext-btn sky-ext-btn-primary" data-sky-img="/images/blog-mobile-cover.png" data-sky-hint="cover">
            📱 ① 모바일 풀스크린 커버 자동 주입
          </button>
          <button type="button" class="sky-ext-btn sky-ext-btn-navy" data-sky-img="/images/blog-profile-avatar.png" data-sky-hint="profile">
            👤 ② 원형 최적화 프로필 아바타 주입
          </button>
          <button type="button" class="sky-ext-btn sky-ext-btn-soft" id="sky-fill-profile-mob">
            📝 ③ 블로그명 · 소개글 자동 입력
          </button>
        </div>
        <div class="sky-ext-group">
          <div class="sky-ext-group-title">빠른 이동</div>
          <div class="sky-ext-grid2">
            <button type="button" class="sky-ext-btn sky-ext-btn-soft" data-sky-nav="https://m.blog.naver.com/sky_hant">모바일 홈</button>
            <button type="button" class="sky-ext-btn sky-ext-btn-soft" data-sky-nav="https://admin.blog.naver.com/Remocon.naver?blogId=sky_hant">PC 세부디자인</button>
          </div>
        </div>
      </div>

      <!-- TAB 2: PC THEME & WIDGETS -->
      <div class="sky-ext-pane ${defaultTab === 'pc' ? 'is-active' : ''}" data-sky-pane="pc">
        <div class="sky-ext-group">
          <div class="sky-ext-group-title">PC 스킨 배경 · 상단 타이틀 (Remocon)</div>
          <button type="button" class="sky-ext-btn sky-ext-btn-primary" data-sky-img="/images/blog-bg-theme.png" data-sky-hint="bg">
            🖼 ① PC 전체 배경 스킨 자동 주입 (1920×1080)
          </button>
          <button type="button" class="sky-ext-btn sky-ext-btn-navy" data-sky-img="/images/blog-banner-top.png" data-sky-hint="title">
            🏷 ② PC 상단 타이틀 배너 자동 주입 (1200×360)
          </button>
          <button type="button" class="sky-ext-btn sky-ext-btn-soft" id="sky-fill-profile-pc">
            📝 ③ 기본정보(블로그명·소개글) 자동 입력
          </button>
        </div>

        <div class="sky-ext-group">
          <div class="sky-ext-group-title">사이드바 위젯 6종 자동 입력 (위젯 직접등록 창)</div>
          <div class="sky-ext-grid2">
            ${WIDGETS.map((w, idx) => `<button type="button" class="sky-ext-btn sky-ext-btn-soft" data-sky-widget="${idx}">${idx + 1}. ${w.name.replace('SKY ', '')}</button>`).join('')}
          </div>
        </div>

        <div class="sky-ext-group">
          <div class="sky-ext-group-title">PC 관리 바로가기</div>
          <div class="sky-ext-grid2">
            <button type="button" class="sky-ext-btn sky-ext-btn-soft" data-sky-nav="https://admin.blog.naver.com/Remocon.naver?blogId=sky_hant">세부디자인</button>
            <button type="button" class="sky-ext-btn sky-ext-btn-soft" data-sky-nav="https://admin.blog.naver.com/LayoutWidgetConfig.naver?blogId=sky_hant">위젯설정</button>
          </div>
        </div>
      </div>

      <!-- TAB 3: POST EDITOR & MOBILE CTA -->
      <div class="sky-ext-pane ${defaultTab === 'editor' ? 'is-active' : ''}" data-sky-pane="editor">
        <div class="sky-ext-group">
          <div class="sky-ext-group-title">1:1 대표글 썸네일 카드 주입 (스마트에디터)</div>
          <select id="sky-thumb-select" class="sky-ext-select">
            <option value="/images/blog-middle-winter-break-guide.png">📚 중학생 방학 보내는 방법 (1:1)</option>
            <option value="/images/middle-winter-break-guide.png">📘 중학생 방학 보내는 방법 (와이드)</option>
            <option value="/images/blog-notice-winter-break-2027.png">🎉 12.31~1.4 방학 안내 &amp; 2027 새해 인사 (1:1)</option>
            <option value="/images/notice-winter-break-2027.png">🌅 12.31~1.4 방학 안내 &amp; 2027 새해 인사 (와이드)</option>
            <option value="/images/blog-thumb-reform2027.png">① 2027 중등 주4회+수요일 개편</option>
            <option value="/images/blog-thumb-notebooks.png">② 자체 제작 개념·3단계 오답노트</option>
            <option value="/images/blog-thumb-results.png">③ 부산남고 1등급·중2 94.42점</option>
            <option value="/images/blog-thumb-consult.png">④ 무료 수준 진단·시간표/원비</option>
          </select>
          <button type="button" class="sky-ext-btn sky-ext-btn-primary" id="sky-inject-thumb">
            🖼 선택한 대표글 카드 자동 주입
          </button>
        </div>

        <div class="sky-ext-group">
          <div class="sky-ext-group-title">본문 하단 말풍선 CTA 2종 (PC·모바일 100%)</div>
          <button type="button" class="sky-ext-btn sky-ext-btn-navy" data-sky-img="/images/blog-cta-homepage-pill.png" data-sky-hint="image">
            🌐 ① 공식 홈페이지·1분 진단 버튼 주입
          </button>
          <button type="button" class="sky-ext-btn sky-ext-btn-soft" data-sky-img="/images/blog-cta-kakao-pill.png" data-sky-hint="image">
            💬 ② 카카오톡 1:1 상담 말풍선 주입
          </button>
          <button type="button" class="sky-ext-btn sky-ext-btn-green" id="sky-copy-sig">
            📋 ③ 공통 하단 서명 클립보드 복사
          </button>
        </div>

        <button type="button" class="sky-ext-btn sky-ext-btn-soft" data-sky-nav="${BASE_URL}/blog-kit#auto-posts">
          🎨 자동 작성 포스팅 5편 스튜디오 열기 ↗
        </button>
      </div>

      <div class="sky-ext-log" id="sky-ext-log">
        준비 완료! 버튼을 누르면 이미지를 자동 주입하거나 네이버 업로드 창을 감지해 바로 채워드립니다.
      </div>
    </div>
  `;

  document.body.appendChild(panel);

  const logEl = document.getElementById('sky-ext-log');
  const setLog = (msg) => {
    if (logEl) logEl.textContent = msg;
  };

  window.addEventListener('message', (event) => {
    if (event.data && event.data.type === `${MSG_PREFIX}_ACK`) {
      setLog(event.data.message);
    }
  });

  // Collapse toggle
  const toggleBtn = document.getElementById('sky-ext-toggle');
  document.getElementById('sky-ext-head')?.addEventListener('click', () => {
    const collapsed = panel.classList.toggle('is-collapsed');
    if (toggleBtn) toggleBtn.textContent = collapsed ? '열기' : '접기';
  });

  // Tabs
  panel.querySelectorAll('[data-sky-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-sky-tab');
      panel.querySelectorAll('[data-sky-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
      panel.querySelectorAll('[data-sky-pane]').forEach((p) => {
        p.classList.toggle('is-active', p.getAttribute('data-sky-pane') === target);
      });
    });
  });

  // Navigation buttons
  panel.querySelectorAll('[data-sky-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.getAttribute('data-sky-nav');
      if (url) window.open(url, '_blank', 'noopener');
    });
  });

  function broadcastToFrames(type, payload) {
    const iframes = Array.from(document.querySelectorAll('iframe'));
    iframes.forEach((frame) => {
      try {
        frame.contentWindow?.postMessage({ type, payload }, '*');
      } catch {
        // ignore cross-origin restrictions
      }
    });
  }

  function triggerImageInjection(imagePath, hint) {
    setLog(`⏳ ${imagePath.split('/').pop()} 불러오는 중...`);
    chrome.runtime.sendMessage({ type: 'SKY_FETCH_IMAGE', path: imagePath }, (res) => {
      if (!res || !res.ok) {
        setLog(`✗ 이미지 불러오기 실패: ${res?.error || '네트워크 오류'}`);
        return;
      }
      const payload = {
        dataUrl: res.dataUrl,
        filename: res.filename,
        contentType: res.contentType,
        hint,
      };
      const localRes = applyImageInCurrentFrame(payload);
      broadcastToFrames(`${MSG_PREFIX}_INJECT_IMAGE`, payload);
      if (localRes.injected) {
        setLog(`✓ ${res.filename} 자동 주입 완료! 네이버 화면의 [적용/저장] 버튼을 눌러주세요.`);
      } else {
        setLog(`⚡ ${res.filename} 준비됨! 지금 네이버 화면에서 [커버 변경 / 직접 등록 / 사진]을 누르면 자동 업로드됩니다 (30초 대기).`);
      }
    });
  }

  panel.querySelectorAll('[data-sky-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const imgPath = btn.getAttribute('data-sky-img') || '';
      const hint = btn.getAttribute('data-sky-hint') || '';
      triggerImageInjection(imgPath, hint);
    });
  });

  document.getElementById('sky-inject-thumb')?.addEventListener('click', () => {
    const sel = document.getElementById('sky-thumb-select');
    if (sel && 'value' in sel) {
      triggerImageInjection(String(sel.value), 'image');
    }
  });

  // Widget auto-fill
  panel.querySelectorAll('[data-sky-widget]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const idx = parseInt(btn.getAttribute('data-sky-widget') || '0', 10);
      const w = WIDGETS[idx];
      if (!w) return;
      try {
        await navigator.clipboard.writeText(w.html);
      } catch {
        // ignore
      }
      const ok = fillWidgetInCurrentFrame(w);
      broadcastToFrames(`${MSG_PREFIX}_FILL_WIDGET`, w);
      setLog(
        ok
          ? `✓ [${w.name}] 위젯 제목·HTML 자동 입력 + 복사 완료! [다음/등록]을 눌러주세요.`
          : `📋 [${w.name}] HTML 복사 완료! 네이버 [위젯 직접등록] 창을 열고 다시 누르거나 Ctrl+V 하세요.`
      );
    });
  });

  // Profile auto-fill
  const handleFillProfile = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.intro);
    } catch {
      // ignore
    }
    const ok = fillProfileInCurrentFrame();
    broadcastToFrames(`${MSG_PREFIX}_FILL_PROFILE`, {});
    setLog(
      ok
        ? '✓ 블로그명·별명·소개글 자동 입력 완료! [확인/저장]을 눌러주세요.'
        : '📋 소개글이 복사되었습니다! [기본 정보] 페이지에서 다시 누르거나 Ctrl+V 하세요.'
    );
  };
  document.getElementById('sky-fill-profile-mob')?.addEventListener('click', handleFillProfile);
  document.getElementById('sky-fill-profile-pc')?.addEventListener('click', handleFillProfile);

  // Copy footer signature
  document.getElementById('sky-copy-sig')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.footerSignature);
      setLog('✓ 공통 하단 서명이 복사되었습니다! 에디터 맨 아래에 Ctrl+V 하세요.');
    } catch {
      setLog('✗ 클립보드 복사에 실패했습니다.');
    }
  });
})();
