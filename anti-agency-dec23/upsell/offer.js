(() => {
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
