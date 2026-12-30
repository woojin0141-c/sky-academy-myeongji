const DEFAULT_ID = 'sky_hant';
const input = document.getElementById('blog-id');
const statusEl = document.getElementById('status');

function getBlogId() {
  return (input?.value || DEFAULT_ID).trim() || DEFAULT_ID;
}

chrome.storage.local.get(['skyBlogId'], (res) => {
  if (input) input.value = res.skyBlogId || DEFAULT_ID;
});

document.getElementById('save-id')?.addEventListener('click', () => {
  const id = getBlogId();
  chrome.storage.local.set({ skyBlogId: id }, () => {
    if (statusEl) statusEl.textContent = `저장 완료: ${id} ✓`;
  });
});

function openUrl(url) {
  chrome.tabs.create({ url });
}

document.getElementById('open-mobile')?.addEventListener('click', () => {
  openUrl(`https://m.blog.naver.com/${getBlogId()}`);
});
document.getElementById('open-remocon')?.addEventListener('click', () => {
  openUrl(`https://admin.blog.naver.com/Remocon.naver?blogId=${getBlogId()}`);
});
document.getElementById('open-widget')?.addEventListener('click', () => {
  openUrl(`https://admin.blog.naver.com/LayoutWidgetConfig.naver?blogId=${getBlogId()}`);
});
document.getElementById('open-info')?.addEventListener('click', () => {
  openUrl(`https://admin.blog.naver.com/BlogInfo.naver?blogId=${getBlogId()}`);
});
document.getElementById('open-kit')?.addEventListener('click', () => {
  openUrl('https://sky-academy-myeongji.pages.dev/blog-kit');
});
