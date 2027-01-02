/* Step 1 Lead-Magnet — Handles BOTH Above-the-Fold and Bottom Forms */
(() => {
  const forms = Array.from(document.querySelectorAll('[data-town-form]'));
  if (!forms.length) return;

  forms.forEach((form) => {
    const card = form.closest('.lm-form-card');
    const errorEl = form.querySelector('[data-form-error]');
    const submitBtn = form.querySelector('[data-submit-btn]');
    const resultBox = card.querySelector('[data-form-result]');
    const resultTag = card.querySelector('[data-result-tag]');
    const resultTitle = card.querySelector('[data-result-title]');
    const resultBody = card.querySelector('[data-result-body]');
    const resultList = card.querySelector('[data-result-list]');
    const upsellLink = card.querySelector('[data-upsell-link]');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorEl.hidden = true;

      const businessName = form.businessName.value.trim();
      const trade = form.trade.value.trim();
      const town = form.town.value.trim();
      const email = form.email.value.trim();

      if (!businessName || !trade || !town || !email || !email.includes('@')) {
        errorEl.textContent = 'Please enter your business name, trade, town, and a valid email.';
        errorEl.hidden = false;
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Pulling your town...';

      const params = new URLSearchParams({ business: businessName, trade, town });
      const upsellHref = '../upsell/index.html?' + params.toString();

      let payload = null;
      try {
        const res = await fetch('/api/town-check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ businessName, trade, town, email }),
        });
        if (res.ok) payload = await res.json();
      } catch (_) {
        payload = null;
      }

      // Show confirmation in this card
      form.hidden = true;
      resultBox.hidden = false;
      upsellLink.href = upsellHref;
      resultList.innerHTML = '';

      if (payload && payload.mode === 'live' && Array.isArray(payload.mapTopThree)) {
        resultTag.textContent = 'Live scan complete · ' + town;
        resultTitle.textContent = 'Top three on Google Maps for ' + trade + ' in ' + town + ':';
        resultBody.textContent = 'Full ChatGPT shortlist and gap notes have been queued for ' + email + '.';
        payload.mapTopThree.slice(0, 3).forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item.name || String(item);
          resultList.appendChild(li);
        });
      } else {
        resultTag.textContent = 'Request logged · ' + town;
        resultTitle.textContent = 'Your ' + town + ' breakdown is queued.';
        resultBody.textContent =
          'Dominique and August are pulling the neutral Google Maps top three and ChatGPT shortlist for ' +
          businessName + ' (' + trade + ' in ' + town + ') and sending it to ' + email + '.';
      }
    });
  });
})();
