/* The Anti-Agency — Weighted Scroll Reveal & Motion Engine (design.md D6) */
(() => {
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!els.length) return;

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -40px 0px', threshold: 0.06 });

  els.forEach(el => io.observe(el));

  // Failsafe so no element stays hidden if jumped past on fast scroll
  window.addEventListener('scroll', () => {
    const vh = window.innerHeight || 900;
    els.forEach(el => {
      if (!el.classList.contains('is-in')) {
        const r = el.getBoundingClientRect();
        if (r.top < vh + 60) el.classList.add('is-in');
      }
    });
  }, { passive: true });
})();
