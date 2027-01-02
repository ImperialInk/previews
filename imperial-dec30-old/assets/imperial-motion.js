/* Imperial Ink Consulting — Converting Motion Engine (GSAP + ScrollTrigger + Lenis) */
(function () {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile nav drawer
  const navBtn = document.querySelector('[data-nav-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (navBtn && drawer) {
    navBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      navBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Interactive Google Maps Rank Climb widget (works with or without GSAP)
  function initMapsWidget(root) {
    const rows = Array.from(root.querySelectorAll('[data-map-row]'));
    const youRow = root.querySelector('[data-map-row="you"]');
    const rankLabel = root.querySelector('[data-you-rank]');
    const tagLabel = root.querySelector('[data-you-tag]');
    const meterFill = root.querySelector('[data-meter-fill]');
    const meterText = root.querySelector('[data-meter-text]');
    const phoneRing = root.querySelector('[data-phone-ring]');
    const btns = Array.from(root.querySelectorAll('[data-maps-state]'));
    if (!youRow) return;

    const isDe = document.documentElement.lang === 'de';
    let manualLock = false;

    function setProgress(p) {
      const clamped = Math.max(0, Math.min(1, p));
      const rank = Math.round(16 - clamped * 14); // 16 -> 2
      const inTop3 = rank <= 3;

      if (rankLabel) rankLabel.textContent = '#' + rank;
      if (tagLabel) {
        tagLabel.textContent = inTop3
          ? (isDe ? 'Top 3 · Anrufe' : 'Top 3 · Calls')
          : (isDe ? 'Kaum sichtbar' : 'Rarely seen');
      }
      youRow.classList.toggle('in-top3', inTop3);

      // Reorder visually using CSS order / subtle lift so "Your business" climbs into #2
      if (inTop3) {
        youRow.style.order = '2';
        rows.forEach((r) => {
          const role = r.getAttribute('data-map-row');
          if (role === 'c1') r.style.order = '1';
          if (role === 'c2') r.style.order = '3';
          if (role === 'c3') r.style.order = '4';
        });
      } else {
        youRow.style.order = '4';
        rows.forEach((r) => {
          const role = r.getAttribute('data-map-row');
          if (role === 'c1') r.style.order = '1';
          if (role === 'c2') r.style.order = '2';
          if (role === 'c3') r.style.order = '3';
        });
      }

      const pct = Math.round(6 + clamped * 76);
      if (meterFill) meterFill.style.width = pct + '%';
      if (meterText) {
        meterText.textContent = inTop3
          ? (isDe ? 'Top-3-Anrufzone · ~3 von 4 Klicks' : 'Top-3 call zone · majority of local calls')
          : (isDe ? 'Platz #16 · fast alle Anrufe gehen an Platz 1–3' : 'Rank #16 · almost all calls go to #1–#3');
      }
      if (phoneRing) phoneRing.classList.toggle('active', inTop3);

      btns.forEach((b) => {
        const target = b.getAttribute('data-maps-state');
        b.classList.toggle('active', (target === 'after' && inTop3) || (target === 'before' && !inTop3));
      });
    }

    btns.forEach((b) => {
      b.addEventListener('click', () => {
        manualLock = true;
        setProgress(b.getAttribute('data-maps-state') === 'after' ? 1 : 0);
      });
    });

    // Initial state: if reduced motion, show clear After state; else start at Before and climb on scroll
    setProgress(prefersReduced ? 1 : 0);
    root._setMapsProgress = (p) => { if (!manualLock) setProgress(p); };
  }

  // Interactive AI Search (GEO) typing widget
  function initAiWidget(root) {
    const out = root.querySelector('[data-ai-output]');
    const cite = root.querySelector('[data-ai-cite]');
    const btns = Array.from(root.querySelectorAll('[data-ai-state]'));
    if (!out) return;

    const beforeHtml = root.getAttribute('data-before-html') || '';
    const afterText = root.getAttribute('data-after-text') || '';
    const highlightName = root.getAttribute('data-highlight') || 'Your business';
    let timer = null;

    function formatNamed(str) {
      return str.replace(highlightName, '<strong class="named">' + highlightName + '</strong>');
    }

    function showBefore() {
      if (timer) clearInterval(timer);
      out.innerHTML = beforeHtml;
      if (cite) cite.style.opacity = '0.2';
      btns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-ai-state') === 'before'));
    }

    function showAfter(animate) {
      if (timer) clearInterval(timer);
      btns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-ai-state') === 'after'));
      if (!animate || prefersReduced) {
        out.innerHTML = formatNamed(afterText);
        if (cite) cite.style.opacity = '1';
        return;
      }
      let idx = 0;
      out.textContent = '';
      if (cite) cite.style.opacity = '0.2';
      timer = setInterval(() => {
        idx += 4;
        if (idx >= afterText.length) {
          clearInterval(timer);
          out.innerHTML = formatNamed(afterText);
          if (cite) cite.style.opacity = '1';
        } else {
          out.textContent = afterText.slice(0, idx);
        }
      }, 22);
    }

    btns.forEach((b) => {
      b.addEventListener('click', () => {
        if (b.getAttribute('data-ai-state') === 'before') showBefore();
        else showAfter(true);
      });
    });

    showAfter(false);
    root._playAi = () => showAfter(true);
  }

  // Interactive Mobile Website Before/After Phone widget
  function initPhoneWidget(root) {
    const screen = root.querySelector('[data-phone-screen]');
    const beforeView = root.querySelector('[data-phone-before]');
    const afterView = root.querySelector('[data-phone-after]');
    const btns = Array.from(root.querySelectorAll('[data-phone-state]'));
    if (!screen || !beforeView || !afterView) return;

    let manualLock = false;
    function setState(isAfter) {
      screen.classList.toggle('is-after', isAfter);
      beforeView.style.display = isAfter ? 'none' : 'block';
      afterView.style.display = isAfter ? 'block' : 'none';
      btns.forEach((b) => b.classList.toggle('active', (b.getAttribute('data-phone-state') === 'after') === isAfter));
    }

    btns.forEach((b) => {
      b.addEventListener('click', () => {
        manualLock = true;
        setState(b.getAttribute('data-phone-state') === 'after');
      });
    });

    setState(prefersReduced ? true : false);
    root._setPhoneState = (isAfter) => { if (!manualLock) setState(isAfter); };
  }

  const mapsWidgets = Array.from(document.querySelectorAll('[data-maps-widget]'));
  mapsWidgets.forEach(initMapsWidget);

  const aiWidgets = Array.from(document.querySelectorAll('[data-ai-widget]'));
  aiWidgets.forEach(initAiWidget);

  const phoneWidgets = Array.from(document.querySelectorAll('[data-phone-widget]'));
  phoneWidgets.forEach(initPhoneWidget);

  // Kinetic contrast-shift text
  const kineticBlocks = Array.from(document.querySelectorAll('[data-kinetic]'));
  kineticBlocks.forEach((el) => {
    if (prefersReduced) return;
    const words = Array.from(el.querySelectorAll('.kw'));
    if (words.length) el.classList.add('js-ready');
  });

  // Scroll progress bar (native lightweight fallback + GSAP enhanced)
  const progBar = document.querySelector('.scroll-progress');
  function updateProgressNative() {
    if (!progBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    progBar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, ratio)) + ')';
  }
  window.addEventListener('scroll', updateProgressNative, { passive: true });
  updateProgressNative();

  if (prefersReduced) return;

  // Wire up GSAP + ScrollTrigger + Lenis if available
  function bootMotion() {
    if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Lenis smooth scroll
    if (typeof window.Lenis !== 'undefined') {
      const lenis = new window.Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }

    // 3D Stage perspective straighten on scroll
    document.querySelectorAll('.stage-3d-card').forEach((card) => {
      gsap.fromTo(
        card,
        { rotateX: 8, rotateY: -3, y: 24 },
        {
          rotateX: 0,
          rotateY: 0,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            end: 'top 38%',
            scrub: 0.6,
          },
        }
      );
    });

    // Scroll-scrubbed Google Maps climb (hero widgets start at y=0 so #16 is clean on load and climbs as you scroll)
    mapsWidgets.forEach((w) => {
      const inHero = !!w.closest('.hero');
      ScrollTrigger.create({
        trigger: inHero ? '.hero' : w,
        start: inHero ? 'top top' : 'top 82%',
        end: inHero ? 'bottom 45%' : 'bottom 42%',
        scrub: 0.4,
        onUpdate: (self) => {
          if (w._setMapsProgress) w._setMapsProgress(self.progress);
        },
      });
    });

    // Scroll-triggered AI Search typing stream
    aiWidgets.forEach((w) => {
      let played = false;
      ScrollTrigger.create({
        trigger: w,
        start: 'top 76%',
        onEnter: () => {
          if (!played && w._playAi) {
            played = true;
            w._playAi();
          }
        },
      });
    });

    // Scroll-scrubbed Mobile Phone Before -> After
    phoneWidgets.forEach((w) => {
      const inHero = !!w.closest('.hero');
      ScrollTrigger.create({
        trigger: inHero ? '.hero' : w,
        start: inHero ? 'top top' : 'top 72%',
        end: inHero ? 'bottom 45%' : 'bottom 38%',
        onUpdate: (self) => {
          if (w._setPhoneState) w._setPhoneState(self.progress > 0.25);
        },
      });
    });

    // Milestone rail beam fill
    document.querySelectorAll('[data-rail-fill]').forEach((fill) => {
      gsap.fromTo(
        fill,
        { scaleX: 0.12 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: fill.closest('.milestone-rail') || fill,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 0.5,
          },
        }
      );
    });

    // Kinetic contrast-shift words
    kineticBlocks.forEach((block) => {
      const words = Array.from(block.querySelectorAll('.kw'));
      if (!words.length) return;
      ScrollTrigger.create({
        trigger: block,
        start: 'top 82%',
        end: 'bottom 45%',
        scrub: 0.4,
        onUpdate: (self) => {
          const litCount = Math.round(self.progress * words.length);
          words.forEach((w, i) => w.classList.toggle('lit', i < litCount));
        },
      });
    });

    // Subtle card elevation on scroll (never stuck at opacity 0 — starts at 0.85)
    document.querySelectorAll('.card').forEach((card) => {
      gsap.fromTo(
        card,
        { y: 20, opacity: 0.85 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        }
      );
    });
  }

  if (document.readyState === 'complete') bootMotion();
  else window.addEventListener('load', bootMotion);
})();
