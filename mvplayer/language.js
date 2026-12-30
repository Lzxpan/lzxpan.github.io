// 2026-12-30 Steve Peng。語言跟隨網址或瀏覽器，不把偏好寫入裝置。沒有腳本時可用頁內連結閱讀四種語言。
function showLanguage() {
  const requested = location.hash.slice(1);
  const locale = navigator.language;
  const fallback = /^ja/i.test(locale) ? 'ja' :
    /^zh/i.test(locale) ? (/Hant|TW|HK|MO/i.test(locale) ? 'zh-Hant' : 'zh-Hans') : 'en';
  const selected = ['zh-Hant', 'zh-Hans', 'en', 'ja'].includes(requested) ? requested : fallback;
  document.documentElement.lang = selected;
  for (const article of document.querySelectorAll('article[lang]')) {
    article.hidden = article.lang !== selected;
    if (!article.hidden) document.title = article.dataset.title;
  }
  for (const link of document.querySelectorAll('a[hreflang]')) {
    if (link.hreflang === selected) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  for (const link of document.querySelectorAll('a[href$=".html"], a[data-local]')) {
    link.dataset.local = '';
    link.hash = selected;
  }
}
showLanguage();
window.addEventListener('hashchange', () => {
  showLanguage();
  window.scrollTo(0, 0);
});
