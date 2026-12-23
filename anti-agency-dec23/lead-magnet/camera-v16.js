/* ==========================================================================
   THE ANTI-AGENCY — SCROLL-DRIVEN 3D CAMERA ENGINE (v16 / Funnel v14)
   Drives real 3D camera push-in, isometric layer explosion, parallax depth,
   and chapter indicator purely from scroll position. Zero cursor-following.
   ========================================================================== */
(() => {
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

  const root = document.documentElement;
  const heroTrack = document.querySelector(".hero-track");
  const explodeTrack = document.querySelector(".explode-track");
  const dannysTrack = document.querySelector(".dannys-track");
  const foundersSection = document.querySelector(".founders-section");
  const stepRows = Array.from(document.querySelectorAll(".step-row"));
  const chapterNum = document.getElementById("chapterNum");
  const stages = Array.from(document.querySelectorAll("[data-chapter]"));

  function trackProgress(el) {
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const travel = Math.max(1, el.offsetHeight - window.innerHeight);
    return clamp(-rect.top / travel, 0, 1);
  }

  function viewProgress(el) {
    if (!el) return 0.5;
    const rect = el.getBoundingClientRect();
    const total = window.innerHeight + rect.height;
    return clamp((window.innerHeight - rect.top) / Math.max(1, total), 0, 1);
  }

  function update() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const sp = clamp(window.scrollY / maxScroll, 0, 1);
    root.style.setProperty("--scroll-p", sp.toFixed(4));

    if (heroTrack) {
      const hp = trackProgress(heroTrack);
      heroTrack.style.setProperty("--hp", hp.toFixed(4));
    }

    if (explodeTrack) {
      const ep = trackProgress(explodeTrack);
      explodeTrack.style.setProperty("--ep", ep.toFixed(4));
      if (stepRows.length > 0) {
        const idx = Math.min(stepRows.length - 1, Math.floor(ep * stepRows.length + 0.15));
        stepRows.forEach((row, i) => row.classList.toggle("is-active", i === idx));
      }
    }

    if (dannysTrack) {
      const dp = trackProgress(dannysTrack);
      dannysTrack.style.setProperty("--dp", dp.toFixed(4));
    }

    if (foundersSection) {
      const fp = viewProgress(foundersSection);
      foundersSection.style.setProperty("--fp", fp.toFixed(4));
    }

    if (chapterNum && stages.length > 0) {
      let current = 1;
      const mid = window.innerHeight * 0.42;
      stages.forEach((st, i) => {
        const r = st.getBoundingClientRect();
        if (r.top <= mid) current = i + 1;
      });
      const pad = (n) => String(n).padStart(2, "0");
      chapterNum.textContent = pad(current) + " / " + pad(stages.length);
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

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();

  // Simple non-destructive form feedback for Lead Magnet mockup
  const form = document.querySelector(".ed-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector("button[type='submit']");
      if (btn) {
        btn.textContent = "Check requested — we will send your live walkthrough";
      }
    });
  }
})();
