// Both standalone files include this code. Only the language preference is shared.
const siteLanguageKey = 'second-path-map-language';
function siteLanguage(fallback) {
  const fromLink = new URLSearchParams(window.location.search).get('lang');
  if (fromLink === 'zh' || fromLink === 'en') return fromLink;
  try {
    const saved = localStorage.getItem(siteLanguageKey);
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {}
  return fallback;
}

function rememberLanguage(lang) {
  try { localStorage.setItem(siteLanguageKey, lang); } catch {}
  const url = new URL(window.location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', lang);
    try { window.history.replaceState(null, '', url); } catch {}
  }
}

function showSiteNav(lang) {
  const zh = lang === 'zh';
  const nav = document.querySelector('.site-links');
  nav.setAttribute('aria-label', zh ? '第二路径导航' : 'Second Path tools');
  document.querySelector('#siteLearn').textContent = zh ? '学会学习' : 'Learning to Learn';
  document.querySelector('#siteMaps').textContent = zh ? '数学与英语' : 'Maths & English';
  const {protocol, pathname} = window.location;
  const file = protocol === 'file:';
  const nested = !file && /\/(dist|deliverables)\/[^/]*$/.test(pathname);
  const home = file ? (pathname.endsWith('/deliverables/subject-maps.html') ? '一起长大.html' : 'index.html') : './';
  const link = nav.querySelector('a');
  const target = link.id === 'siteLearn' ? home : 'subject-maps.html';
  // File URLs can have separate storage. Pass only the language when needed.
  let shared = false;
  try {
    const saved = localStorage.getItem(siteLanguageKey);
    shared = !file && (saved === lang || (!saved && lang === 'en'));
  } catch {}
  const suffix = shared ? '' : '?lang=' + lang;
  link.href = (nested ? '../' : '') + target + suffix;
  if (link.id === 'siteLearn') document.querySelector('.brand').href = link.href;
}
