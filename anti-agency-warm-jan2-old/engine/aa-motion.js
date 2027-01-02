/* The Anti-Agency: optional motion. Content never depends on this script to be visible. */
(() => {
  const els = Array.from(document.querySelectorAll('.reveal'));
  els.forEach(el => el.classList.add('is-in'));
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        io.unobserve(el);
        if (typeof el.animate === 'function' && entry.boundingClientRect.top > 0) {
          el.animate(
            [{ transform: 'translateY(12px)' }, { transform: 'translateY(0)' }],
            { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          );
        }
      }
    });
  }, { threshold: 0.06 });
  els.forEach(el => io.observe(el));
})();
