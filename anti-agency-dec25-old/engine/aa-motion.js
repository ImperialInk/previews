/* The Anti-Agency · Shared Scroll-Driven 3D Engine (Desktop + Mobile) */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scenes = Array.from(document.querySelectorAll('[data-scene]'));
  const depthEls = Array.from(document.querySelectorAll('[data-depth]'));
  const chapterSections = Array.from(document.querySelectorAll('[data-chapter]'));
  const railNum = document.querySelector('[data-rail-num]');
  const root = document.documentElement;

  const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));

  function update() {
    const vh = window.innerHeight || 800;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    root.style.setProperty('--page-p', clamp(scrollY / maxScroll).toFixed(4));

    if (!prefersReduced) {
      for (const el of scenes) {
        const rect = el.getBoundingClientRect();
        const travel = Math.max(1, rect.height - vh);
        const p = clamp(-rect.top / travel, 0, 1);
        const enter = clamp((vh - rect.top) / (vh * 0.9), 0, 1);
        const exit = clamp((p - 0.72) / 0.28, 0, 1);
        el.style.setProperty('--p', p.toFixed(4));
        el.style.setProperty('--enter', enter.toFixed(4));
        el.style.setProperty('--exit', exit.toFixed(4));

        // Optional step activation inside exploded scenes
        const steps = el.querySelectorAll('[data-step-index]');
        if (steps.length) {
          const activeIdx = Math.min(steps.length - 1, Math.floor(p * steps.length * 1.08));
          steps.forEach((st) => {
            const idx = Number(st.getAttribute('data-step-index'));
            st.classList.toggle('is-active', idx === activeIdx);
            st.classList.toggle('is-past', idx < activeIdx);
          });
        }
      }

      for (const el of depthEls) {
        const rect = el.getBoundingClientRect();
        const vIn = clamp((vh * 0.94 - rect.top) / (vh * 0.42), 0, 1);
        el.style.setProperty('--v-in', vIn.toFixed(4));
      }
    }

    // Update chapter rail
    if (railNum && chapterSections.length) {
      let current = 1;
      for (let i = 0; i < chapterSections.length; i++) {
        const r = chapterSections[i].getBoundingClientRect();
        if (r.top <= vh * 0.45) current = i + 1;
      }
      const total = String(chapterSections.length).padStart(2, '0');
      railNum.textContent = String(current).padStart(2, '0') + ' / ' + total;
    }
  }

  let ticking = false;
  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();

  // Mobile Nav Drawer
  const menuBtn = document.querySelector('[data-menu-btn]');
  const drawer = document.querySelector('[data-drawer]');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      drawer.classList.toggle('is-open', !open);
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        drawer.classList.remove('is-open');
      });
    });
  }

  // FAQ Accordion with visible +/- toggles
  document.querySelectorAll('[data-faq-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });
})();
