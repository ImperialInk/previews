(() => {
  const params = new URLSearchParams(location.search);
  const business = params.get("business");
  const town = params.get("town");
  const continuity = document.getElementById("continuity");
  if (continuity && business && town) {
    continuity.textContent = "Your live check for " + business + " in " + town + " is saved. This page is the decision, not another diagnosis.";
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
