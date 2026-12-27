/* Direct-Sales VSL (£850 New Year Bundle) — Chapter Preview + 4-Step Qualification Wizard */
(() => {
  const chapBtns = Array.from(document.querySelectorAll('.vsl-chap'));
  const activeLabel = document.getElementById('vslActiveChapter');
  const progressFill = document.getElementById('vslProgressFill');
  const playBtn = document.getElementById('vslPlayBtn');
  let chapIdx = 0;

  function selectChapter(idx) {
    chapIdx = idx % chapBtns.length;
    chapBtns.forEach((b, i) => b.classList.toggle('is-active', i === chapIdx));
    const current = chapBtns[chapIdx];
    if (current && activeLabel && progressFill) {
      activeLabel.textContent = current.getAttribute('data-label') || '';
      progressFill.style.width = (current.getAttribute('data-pct') || '25') + '%';
    }
  }

  chapBtns.forEach((btn, idx) => btn.addEventListener('click', () => selectChapter(idx)));
  if (playBtn) playBtn.addEventListener('click', () => selectChapter(chapIdx + 1));

  // 4-step qualification wizard
  const form = document.getElementById('vslQualifyForm');
  const steps = Array.from(document.querySelectorAll('[data-wiz-step]'));
  const stepLabel = document.getElementById('wizStepLabel');
  const wizProgress = document.getElementById('wizProgress');
  const errEl = document.getElementById('wizError');
  const backBtn = document.getElementById('wizBack');
  const nextBtn = document.getElementById('wizNext');
  const submitBtn = document.getElementById('wizSubmit');
  const doneBox = document.getElementById('wizDone');
  const doneText = document.getElementById('wizDoneText');
  let stepIdx = 0;

  function renderStep() {
    steps.forEach((s, i) => { s.hidden = i !== stepIdx; });
    stepLabel.textContent = 'Question ' + (stepIdx + 1) + ' of ' + steps.length;
    wizProgress.style.width = ((stepIdx + 1) / steps.length) * 100 + '%';
    backBtn.hidden = stepIdx === 0;
    nextBtn.hidden = stepIdx === steps.length - 1;
    submitBtn.hidden = stepIdx !== steps.length - 1;
    errEl.hidden = true;
  }

  function validateStep() {
    const inputs = Array.from(steps[stepIdx].querySelectorAll('input[required]'));
    for (const inp of inputs) {
      const val = inp.value.trim();
      if (!val || (inp.type === 'email' && !val.includes('@'))) {
        errEl.textContent = 'Please complete this field before continuing.';
        errEl.hidden = false;
        inp.focus();
        return false;
      }
    }
    return true;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (!validateStep()) return;
      stepIdx = Math.min(stepIdx + 1, steps.length - 1);
      renderStep();
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      stepIdx = Math.max(stepIdx - 1, 0);
      renderStep();
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateStep()) return;
      const trade = form.trade.value.trim();
      const town = form.town.value.trim();
      const biz = form.business.value.trim();
      const phone = form.phone.value.trim();
      const email = form.email.value.trim();

      form.hidden = true;
      doneBox.hidden = false;
      doneText.textContent =
        'Dominique and August are checking if ' + trade + ' in ' + town +
        ' is open for the £850 New Year bundle and will reach out to ' +
        biz + ' (' + phone + ' / ' + email + ').';
    });
  }

  renderStep();
})();
