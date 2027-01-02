/* Keep the document URL, canonical, direct links, and search landing pages stable. */
(() => {
  const key = 'imperial-ink-language';
  const root = document.documentElement;
  const remember = value => { try { localStorage.setItem(key, value); } catch (_) {} };
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[data-iic-language]');
    if (link) remember(link.dataset.iicLanguage);
  });
  if (root.lang !== 'en' || location.pathname !== '/' || location.search || location.hash) return;
  try {
    if (document.referrer && new URL(document.referrer).origin === location.origin) return;
  } catch (_) {}
  let saved;
  try { saved = localStorage.getItem(key); } catch (_) {}
  if (saved === 'en') return;
  const language = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
  if (saved === 'de-CH' || (!saved && /^de(?:-|$)/.test(language))) location.replace('/de/');
})();
