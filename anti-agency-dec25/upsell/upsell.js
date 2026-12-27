/* Step 2 Upsell - Personalize from Step 1 URL params + Clean Claim/Pass states */
(() => {
  const params = new URLSearchParams(window.location.search);
  const business = params.get('business');
  const town = params.get('town');

  const greeting = document.getElementById('upGreeting');
  const upBusiness = document.getElementById('upBusiness');
  if (business && town && greeting) {
    greeting.textContent =
      'Step 2 of 2 · Your free town check for ' + business + ' in ' + town + ' is logged';
  }
  if (business && upBusiness) {
    upBusiness.value = town ? business + ', ' + town : business;
  }

  const form = document.getElementById('upsellClaimForm');
  const errEl = document.getElementById('upError');
  const claimBox = document.getElementById('claimBox');
  const claimConfirm = document.getElementById('claimConfirm');
  const claimConfirmText = document.getElementById('claimConfirmText');
  const passConfirm = document.getElementById('passConfirm');
  const passBtn = document.getElementById('passBtn');
  const heroPassLink = document.getElementById('heroPassLink');

  function showPass() {
    if (claimBox) claimBox.hidden = true;
    if (claimConfirm) claimConfirm.hidden = true;
    if (passConfirm) {
      passConfirm.hidden = false;
      passConfirm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  if (passBtn) passBtn.addEventListener('click', showPass);
  if (heroPassLink) {
    heroPassLink.addEventListener('click', (e) => {
      e.preventDefault();
      showPass();
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errEl.hidden = true;
      const name = form.name.value.trim();
      const biz = form.business.value.trim();
      const email = form.email.value.trim();

      if (!name || !biz || !email || !email.includes('@')) {
        errEl.textContent = 'Please enter your name, business and town, and a valid email address.';
        errEl.hidden = false;
        return;
      }

      claimBox.hidden = true;
      claimConfirm.hidden = false;
      claimConfirmText.textContent =
        'Thank you, ' +
        name +
        '. Dominique and August have logged the £850 New Year build for ' +
        biz +
        ' and will send your onboarding details to ' +
        email +
        '.';
    });
  }
})();
