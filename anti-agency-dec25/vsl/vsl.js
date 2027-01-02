/* Direct-Sales VSL — Honest Chapter Switcher + Town Availability Check */
(() => {
  const chapters = [
    {
      title: '01. Why your own phone hides the three competitors taking your calls',
      desc: 'When you search your trade from your own phone, Google personalises the map to your location and history. We pull your town from a neutral UK search so you see the exact three names homeowners actually ring.'
    },
    {
      title: '02. How Google Maps and ChatGPT pick who to recommend',
      desc: 'Google Maps weighs primary categories, service relevance, reviews and consistent UK citations. ChatGPT cross-checks your site, directories and real proof before naming a shortlist. We align both at the same time.'
    },
    {
      title: '03. What we build for £850 flat with no tie-in contract running in the background',
      desc: 'Instead of paying £800+ a month for slow agency tweaks, you get the full Google Local SEO and AI Search (GEO) build in one flat New Year package, backed by our plain promise: top three on Google Maps in your town, or you do not pay.'
    }
  ];

  const btns = Array.from(document.querySelectorAll('.vsl-chap-btn'));
  const titleEl = document.getElementById('vslChapterTitle');
  const descEl = document.getElementById('vslChapterDesc');

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-chap') || 0);
      btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
      if (chapters[idx]) {
        if (titleEl) titleEl.textContent = chapters[idx].title;
        if (descEl) descEl.textContent = chapters[idx].desc;
      }
    });
  });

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
