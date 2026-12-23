/* ==========================================================================
   THE ANTI-AGENCY — SCROLL-DRIVEN 3D CAMERA ENGINE
   Camera push-in, path teardown, shop portal, founder depth. Scroll only.
   ========================================================================== */
(() => {
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const root = document.documentElement;
  const heroTrack = document.querySelector(".hero-track");
  const explodeTrack = document.querySelector(".explode-track");
  const dannysTrack = document.querySelector(".dannys-track");
  const foundersSection = document.querySelector(".founders-section");
  const stepRows = Array.from(document.querySelectorAll(".step-row"));
  const pathLayers = Array.from(document.querySelectorAll(".explode-layer--path"));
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

  function setLit(progress) {
    if (!pathLayers.length) return;
    const idx = Math.min(pathLayers.length - 1, Math.floor(progress * pathLayers.length + 0.12));
    pathLayers.forEach((layer, i) => layer.classList.toggle("is-lit", i === idx));
    if (stepRows.length > 0) {
      stepRows.forEach((row, i) => row.classList.toggle("is-active", i === idx));
    }
  }

  function update() {
    if (reduce) {
      root.style.setProperty("--scroll-p", "0");
      if (heroTrack) heroTrack.style.setProperty("--hp", "0");
      if (explodeTrack) {
        explodeTrack.style.setProperty("--ep", "0.72");
        setLit(0.72);
      }
      if (dannysTrack) dannysTrack.style.setProperty("--dp", "1");
      if (foundersSection) foundersSection.style.setProperty("--fp", "0.5");
      return;
    }

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const sp = clamp(window.scrollY / maxScroll, 0, 1);
    root.style.setProperty("--scroll-p", sp.toFixed(4));

    if (heroTrack) {
      heroTrack.style.setProperty("--hp", trackProgress(heroTrack).toFixed(4));
    }

    if (explodeTrack) {
      const ep = trackProgress(explodeTrack);
      explodeTrack.style.setProperty("--ep", ep.toFixed(4));
      setLit(ep);
    }

    if (dannysTrack) {
      dannysTrack.style.setProperty("--dp", trackProgress(dannysTrack).toFixed(4));
    }

    if (foundersSection) {
      foundersSection.style.setProperty("--fp", viewProgress(foundersSection).toFixed(4));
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
})();
