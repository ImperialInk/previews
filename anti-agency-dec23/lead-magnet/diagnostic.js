(() => {
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const track = document.querySelector(".check-track");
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
      if (track) track.style.setProperty("--cp", "1");
      if (founders) founders.style.setProperty("--fp", "0.5");
      return;
    }
    if (track) track.style.setProperty("--cp", trackProgress(track).toFixed(4));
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

  const form = document.getElementById("check-form");
  const reveal = document.getElementById("reveal");
  const error = document.getElementById("form-error");
  if (!form || !reveal) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const business = String(data.get("business") || "").trim();
    const town = String(data.get("town") || "").trim();
    const trade = String(data.get("trade") || "").trim();
    const firstName = String(data.get("firstName") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (!business || !town || !trade || !firstName || !email) {
      error.hidden = false;
      error.textContent = "Please fill in the business, town, trade, first name and email.";
      return;
    }
    error.hidden = true;
    document.getElementById("reveal-title").textContent =
      "Here is where " + business + " stands in " + town + " right now.";
    document.getElementById("reveal-sub").textContent =
      "Sample preview for \"" + trade + " in " + town + "\". This demo cannot run the live rank service, so it does not invent a live position.";
    document.getElementById("maps-read").textContent =
      "Sample Google Maps screen for a UK town. On a live check, buyers in " + town + " would see the businesses above " + business + " first.";
    document.getElementById("ai-read").textContent =
      "Sample ChatGPT screen for a UK trade search. On a live check, this shows whether AI names " + business + " or names other businesses in " + town + ".";
    const params = new URLSearchParams({ business, town, trade });
    document.getElementById("to-upsell").href = "../upsell/?" + params.toString();
    reveal.hidden = false;
    reveal.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
