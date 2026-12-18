/* Shared motion core for the v5 directions: Lenis smooth scroll + GSAP ScrollTrigger.
   Respects prefers-reduced-motion: no smooth scroll, no scrubbed motion, everything shown in its final state. */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]static=1/.test(location.search);
  const fine = window.matchMedia('(pointer: fine)').matches;
  const AA = (window.AA = { reduce, fine, lenis: null });
  document.documentElement.classList.add(reduce ? 'is-reduced' : 'is-motion');

  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  if (!reduce) {
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    AA.lenis = window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) =>
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -10 }); }
      })
    );
  }

  /* Line-by-line masked headline reveal: [data-split] */
  AA.splitLines = function (el) {
    if (!window.SplitText) return null;
    return SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'ln' });
  };

  AA.init = function () {
    document.fonts.ready.then(() => {
      document.querySelectorAll('[data-split]').forEach((el) => {
        if (reduce) return;
        const s = AA.splitLines(el);
        if (!s) return;
        const onLoad = el.hasAttribute('data-split-load');
        gsap.from(s.lines, {
          yPercent: 110, duration: 1.25, ease: 'expo.out', stagger: 0.09,
          delay: onLoad ? +(el.dataset.delay || 0.15) : 0,
          scrollTrigger: onLoad ? null : { trigger: el, start: 'top 85%' }
        });
      });

      /* Fade-up for small copy: [data-fade] */
      document.querySelectorAll('[data-fade]').forEach((el) => {
        if (reduce) return;
        const onLoad = el.hasAttribute('data-fade-load');
        gsap.from(el, {
          y: 28, autoAlpha: 0, duration: 1.1, ease: 'power3.out', delay: onLoad ? +(el.dataset.delay || 0.5) : 0,
          scrollTrigger: onLoad ? null : { trigger: el, start: 'top 88%' }
        });
      });

      /* Image reveal through a mask: [data-reveal] (clip-path opens, inner image settles from 1.25 scale) */
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        if (reduce) return;
        const img = el.querySelector('img, video');
        const dir = el.dataset.reveal || 'up';
        const from = { up: 'inset(100% 0% 0% 0%)', left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)', center: 'inset(18% 18% 18% 18%)' }[dir];
        const onLoad = el.hasAttribute('data-reveal-load');
        const tl = gsap.timeline({ scrollTrigger: onLoad ? null : { trigger: el, start: 'top 82%' }, delay: onLoad ? +(el.dataset.delay || 0.2) : 0 });
        tl.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' });
        if (img) tl.from(img, { scale: 1.3, duration: 2.0, ease: 'expo.out' }, 0.1);
      });

      /* Scroll-linked parallax: [data-parallax="-12"] (percent of own height) */
      document.querySelectorAll('[data-parallax]').forEach((el) => {
        if (reduce) return;
        const amt = parseFloat(el.dataset.parallax || '-10');
        gsap.fromTo(el, { yPercent: -amt / 2 }, { yPercent: amt / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });

      /* Marquee: [data-marquee] > .track (content duplicated in markup) */
      document.querySelectorAll('[data-marquee]').forEach((m) => {
        const track = m.querySelector('.track');
        if (!track || reduce) return;
        const speed = parseFloat(m.dataset.marquee || '40');
        const tween = gsap.to(track, { xPercent: -50, ease: 'none', duration: speed, repeat: -1 });
        if (AA.lenis) AA.lenis.on('scroll', ({ velocity }) => { tween.timeScale(1 + Math.min(Math.abs(velocity) / 12, 4)); });
      });

      ScrollTrigger.refresh();
      document.documentElement.classList.add('is-ready');
    });
  };

  /* Custom cursor: a dot that follows, grows into a label over [data-cursor] */
  AA.cursor = function (opts = {}) {
    if (!fine || reduce) return;
    const c = document.createElement('div');
    c.className = 'cursor';
    c.innerHTML = '<span class="cursor-label"></span>';
    document.body.appendChild(c);
    const label = c.querySelector('.cursor-label');
    const xTo = gsap.quickTo(c, 'x', { duration: 0.45, ease: 'power3' });
    const yTo = gsap.quickTo(c, 'y', { duration: 0.45, ease: 'power3' });
    window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); c.classList.add('on'); });
    document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
      el.addEventListener('pointerenter', () => { c.classList.add('grow'); label.textContent = el.dataset.cursor || ''; c.classList.toggle('has-label', !!el.dataset.cursor); });
      el.addEventListener('pointerleave', () => { c.classList.remove('grow', 'has-label'); label.textContent = ''; });
    });
  };

  /* Magnetic buttons: [data-magnetic] */
  AA.magnetic = function () {
    if (!fine || reduce) return;
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1,0.4)' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1,0.4)' });
      el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.4); });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  };
})();
