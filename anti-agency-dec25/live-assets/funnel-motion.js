/* Anti-Agency Funnel Motion Graphics — works alongside live-main.js (GSAP) */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]static=1/.test(location.search);

  /* 1. Animated counters (tabular-nums, zero layout shift) */
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length && !reduce && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting || target.dataset.counted) return;
        target.dataset.counted = '1';
        const end = parseFloat(target.dataset.counter || '0');
        const prefix = target.dataset.prefix || '';
        const suffix = target.dataset.suffix || '';
        const dur = 950;
        const start = performance.now();
        const fmt = (v) => prefix + Math.round(v).toLocaleString('en-GB') + suffix;
        const step = (now) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          target.textContent = fmt(end * eased);
          if (t < 1) requestAnimationFrame(step);
          else target.textContent = fmt(end);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.35 });
    counters.forEach((el) => cio.observe(el));
  }

  /* 2. SVG stroke-draw flow animations on scroll */
  const paths = document.querySelectorAll('[data-draw-path]');
  if (paths.length) {
    paths.forEach((p) => {
      const len = p.getTotalLength ? p.getTotalLength() : 260;
      p.style.strokeDasharray = String(len);
      p.style.strokeDashoffset = reduce ? '0' : String(len);
    });
    if (!reduce && 'IntersectionObserver' in window) {
      const pio = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting || target.dataset.drawn) return;
          target.dataset.drawn = '1';
          target.querySelectorAll('[data-draw-path]').forEach((p, i) => {
            p.style.transition = 'stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1) ' + (i * 0.18) + 's';
            p.style.strokeDashoffset = '0';
          });
        });
      }, { threshold: 0.25 });
      document.querySelectorAll('[data-draw-group]').forEach((g) => pio.observe(g));
    }
  }

  /* 3. Price strikethrough draw across £2,000 */
  const strikes = document.querySelectorAll('.fn-price-was');
  if (strikes.length && !reduce) {
    strikes.forEach((el) => {
      el.style.setProperty('--strike', '0');
      const sio = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting || target.dataset.struck) return;
          target.dataset.struck = '1';
          const start = performance.now();
          const anim = (now) => {
            const t = Math.min((now - start) / 650, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            target.style.setProperty('--strike', String(eased));
            if (t < 1) requestAnimationFrame(anim);
          };
          setTimeout(() => requestAnimationFrame(anim), 220);
        });
      }, { threshold: 0.4 });
      sio.observe(el);
    });
  }
})();
