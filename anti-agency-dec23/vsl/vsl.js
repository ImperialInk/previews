(() => {
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const track = document.querySelector(".stage-track");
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
      if (track) track.style.setProperty("--vp", "0.7");
      if (founders) founders.style.setProperty("--fp", "0.5");
      return;
    }
    if (track) track.style.setProperty("--vp", trackProgress(track).toFixed(4));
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

  const form = document.getElementById("qualify-form");
  if (!form) return;
  const steps = Array.from(form.querySelectorAll(".step"));
  const error = document.getElementById("form-error");
  let current = 1;

  function show(step) {
    current = step;
    steps.forEach((el) => {
      const on = Number(el.dataset.step) === step;
      el.hidden = !on;
      el.classList.toggle("is-on", on);
    });
  }

  function valid(step) {
    const panel = form.querySelector('[data-step="' + step + '"]');
    const required = Array.from(panel.querySelectorAll("input[required]"));
    if (required.some((input) => !String(input.value || "").trim())) return false;
    if (step === 3) {
      return Boolean(form.querySelector('input[name="work"]:checked') && form.querySelector('input[name="exclusion"]:checked'));
    }
    return true;
  }

  form.addEventListener("click", (event) => {
    const next = event.target.closest("[data-next]");
    const back = event.target.closest("[data-back]");
    if (next) {
      if (!valid(current)) {
        error.hidden = false;
        error.textContent = "Please complete this step before continuing.";
        return;
      }
      error.hidden = true;
      show(Math.min(4, current + 1));
    }
    if (back) {
      error.hidden = true;
      show(Math.max(1, current - 1));
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!valid(4)) {
      error.hidden = false;
      error.textContent = "Please add your name, email and phone.";
      return;
    }
    const exclusion = form.querySelector('input[name="exclusion"]:checked');
    const result = document.getElementById("result");
    const title = document.getElementById("result-title");
    const copy = document.getElementById("result-copy");
    result.hidden = false;
    if (exclusion && exclusion.value !== "none") {
      title.textContent = "We will not book a call.";
      copy.textContent = "A call would waste your time, so this preview stops here.";
      return;
    }
    title.textContent = "You qualify for the free 20-minute review.";
    copy.textContent = "This preview does not open a live booking. On the live page, Dominique or August would record a personal check before the call.";
  });
})();
