/* Step 1 Lead-Magnet — Handles both Above-the-Fold and Last-Section Forms */
(() => {
  const forms = Array.from(document.querySelectorAll('[data-town-form]'));
  forms.forEach((form) => {
    const card = form.closest('.lm-form-card');
    const err = form.querySelector('[data-form-error]');
    const result = card.querySelector('[data-form-result]');
    const resultBody = card.querySelector('[data-result-body]');
    const nextLink = card.querySelector('[data-next-link]');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const business = String(fd.get('business') || '').trim();
      const trade = String(fd.get('trade') || '').trim();
      const town = String(fd.get('town') || '').trim();
      const email = String(fd.get('email') || '').trim();

      if (!business || !trade || !town || !email || !email.includes('@')) {
        err.textContent = 'Please fill in your business name, main trade, town and a valid email address.';
        err.classList.add('is-visible');
        return;
      }

      err.classList.remove('is-visible');
      const params = new URLSearchParams({ business, trade, town, email });
      nextLink.href = '../upsell/?' + params.toString();
      resultBody.textContent = 'Your neutral Google Maps and ChatGPT breakdown for ' + business + ' (' + trade + ' in ' + town + ') is queued for ' + email + '.';
      form.style.display = 'none';
      result.classList.add('is-visible');
    });
  });
})();
