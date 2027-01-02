/* Step 2 Upsell — Zero Forms, Direct Claim/Pass Decision + URL Personalization */
(() => {
  const params = new URLSearchParams(window.location.search);
  const business = params.get('business') || '';
  const trade = params.get('trade') || '';
  const town = params.get('town') || '';

  const greeting = document.getElementById('upGreeting');
  const claimCopy = document.getElementById('upClaimCopy');
  const mailLink = document.getElementById('upMailLink');

  if (business && town) {
    if (greeting) greeting.textContent = 'Step 2 of 2 · Your free breakdown for ' + business + ' (' + town + ') is queued.';
    if (claimCopy) claimCopy.textContent = 'We only take one ' + (trade || 'trades') + ' business in ' + town + '. Click below to confirm ' + town + ' is open for ' + business + ' at the £850 New Year bundle rate.';
    if (mailLink) {
      const subj = encodeURIComponent('New Year Bundle £850 - ' + business + ' (' + town + ')');
      const body = encodeURIComponent('Hi Dominique, I want to check if ' + town + ' is open for ' + business + ' (' + (trade || 'trade') + ') on the £850 New Year bundle.');
      mailLink.href = 'mailto:contact@imperialinkconsulting.com?subject=' + subj + '&body=' + body;
    }
  }

  const claimBtn = document.getElementById('upClaimBtn');
  const passBtn = document.getElementById('upPassBtn');
  const claimPanel = document.getElementById('upClaimPanel');
  const passPanel = document.getElementById('upPassPanel');

  if (claimBtn && claimPanel) {
    claimBtn.addEventListener('click', () => {
      passPanel && passPanel.classList.remove('is-visible');
      claimPanel.classList.add('is-visible');
      claimPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (passBtn && passPanel) {
    passBtn.addEventListener('click', () => {
      claimPanel && claimPanel.classList.remove('is-visible');
      passPanel.classList.add('is-visible');
    });
  }
})();
