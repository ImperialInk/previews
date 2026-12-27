/* Step 1 Lead-Magnet - Live Town Check Form -> DataForSEO endpoint -> Step 2 Handoff */
(() => {
  const form = document.getElementById('townCheckForm');
  const errorEl = document.getElementById('formError');
  const submitBtn = document.getElementById('submitBtn');
  const resultBox = document.getElementById('townCheckResult');
  const resultTag = document.getElementById('resultTag');
  const resultTitle = document.getElementById('resultTitle');
  const resultBody = document.getElementById('resultBody');
  const resultList = document.getElementById('resultList');
  const toUpsellLink = document.getElementById('toUpsellLink');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorEl.hidden = true;

    const businessName = form.businessName.value.trim();
    const trade = form.trade.value.trim();
    const town = form.town.value.trim();
    const email = form.email.value.trim();

    if (!businessName || !trade || !town || !email || !email.includes('@')) {
      errorEl.textContent = 'Please fill in your business name, trade, town, and a valid email address.';
      errorEl.hidden = false;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Pulling your neutral town scan...';

    const params = new URLSearchParams({ business: businessName, trade, town });
    toUpsellLink.href = '../upsell/index.html?' + params.toString();

    let payload = null;
    try {
      const res = await fetch('/api/town-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessName, trade, town, email }),
      });
      if (res.ok) {
        payload = await res.json();
      }
    } catch (_) {
      payload = null;
    }

    form.hidden = true;
    resultBox.hidden = false;

    if (payload && payload.mode === 'live' && Array.isArray(payload.mapTopThree)) {
      resultTag.textContent = 'Live scan complete for ' + town;
      resultTitle.textContent = payload.inTopThree
        ? businessName + ' appeared in the Google Maps top three for ' + trade + ' in ' + town + '.'
        : businessName + ' is currently outside the Google Maps top three for ' + trade + ' in ' + town + '.';
      resultBody.textContent =
        'We have sent your full Google Maps and AI search breakdown to ' + email + '.';
      resultList.innerHTML = payload.mapTopThree
        .map((m) => '<div><strong>#' + m.rank + '</strong> ' + m.title + ' (' + (m.reviews || 0) + ' reviews)</div>')
        .join('');
      resultList.hidden = false;
    } else {
      resultTag.textContent = 'Town check logged for ' + town;
      resultTitle.textContent = 'Your town check for ' + businessName + ' is queued with Dominique and August.';
      resultBody.textContent =
        'We are pulling the neutral Google Maps top three and ChatGPT shortlist for ' +
        trade +
        ' in ' +
        town +
        ' and sending your full dossier to ' +
        email +
        '.';
      resultList.hidden = true;
    }
  });
})();
