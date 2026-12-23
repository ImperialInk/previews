(() => {
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const track = document.querySelector(".price-track");
  const founders = document.querySelector(".founders");

  function trackProgress(el) {
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const travel = Math.max(1, el.offsetHeight - window.innerHeight);
    return clamp(-rect.top / travel, 0, 1);
  }
  function viewProgress(el) {
    if (!el) return 0.5;
    const rect = el.getBoundingClientRect();
    return clamp((window.innerHeight - rect.top) / Math.max(1, window.innerHeight + rect.height), 0, 1);
  }
  function update() {
    if (reduce) {
      if (track) track.style.setProperty("--pp", "1");
      if (founders) founders.style.setProperty("--fp", "0.5");
      return;
    }
    if (track) track.style.setProperty("--pp", trackProgress(track).toFixed(4));
    if (founders) founders.style.setProperty("--fp", viewProgress(founders).toFixed(4));
  }
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    }
  }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();

  const params = new URLSearchParams(location.search);
  const business = params.get("business");
  const town = params.get("town");
  const continuity = document.getElementById("continuity");
  if (continuity && business && town) {
    continuity.textContent = "You have seen where " + business + " stands in " + town + " on Google and whether AI names you. If you want both fixed before the New Year, the bundle is below.";
  }
  const form = document.getElementById("claim-form");
  const note = document.getElementById("claim-note");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (note) note.hidden = false;
    });
  }
})();
