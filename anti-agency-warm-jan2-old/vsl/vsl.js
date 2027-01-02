/* Direct-Sales VSL — Honest Chapter Switcher + Town Availability Check */
(() => {
  const form = document.getElementById('vslForm');
  const err = document.getElementById('vslErr');
  const res = document.getElementById('vslResult');
  const resBody = document.getElementById('vslResultBody');
  const mailLink = document.getElementById('vslMailLink');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const business = String(fd.get('business') || '').trim();
      const trade = String(fd.get('trade') || '').trim();
      const town = String(fd.get('town') || '').trim();
      const email = String(fd.get('email') || '').trim();

      if (!business || !trade || !town || !email || !email.includes('@')) {
        err.textContent = 'Please fill in your business name, main trade, town and email.';
        err.classList.add('is-visible');
        return;
      }

      err.classList.remove('is-visible');
      resBody.textContent = 'We are checking whether ' + town + ' is open for ' + business + ' (' + trade + ') on the £850 New Year bundle and will reply to ' + email + '.';
      const subj = encodeURIComponent('£850 New Year Bundle Availability - ' + business + ' (' + town + ')');
      const body = encodeURIComponent('Hi Dominique, please check if ' + town + ' is open for ' + business + ' (' + trade + ').');
      mailLink.href = 'mailto:contact@imperialinkconsulting.com?subject=' + subj + '&body=' + body;
      form.style.display = 'none';
      res.classList.add('is-visible');
    });
  }
})();
