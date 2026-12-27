/* Page 3 VSL - Interactive Chapter Index + Single-Step-at-a-Time 4-Step Qualification Wizard */
(() => {
  // 1. Briefing Stage Chapter Controls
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

  chapBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectChapter(idx));
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => selectChapter(chapIdx + 1));
  }

  // 2. Single-Step-at-a-Time 4-Step Qualification Wizard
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

  if (!form || !steps.length) return;
  let currentStep = 1;

  function renderStep() {
    errEl.hidden = true;
    steps.forEach((el) => {
      el.hidden = Number(el.getAttribute('data-wiz-step')) !== currentStep;
    });
    stepLabel.textContent = 'Question ' + currentStep + ' of ' + steps.length;
    wizProgress.style.width = (currentStep / steps.length) * 100 + '%';
    backBtn.hidden = currentStep === 1;
    nextBtn.hidden = currentStep === steps.length;
    submitBtn.hidden = currentStep !== steps.length;
  }

  function validateStep(step) {
    if (step === 1) {
      if (!form.trade.value.trim() || !form.town.value.trim()) {
        errEl.textContent = 'Please enter both your main trade and target town.';
        errEl.hidden = false;
        return false;
      }
    }
    if (step === 2 && !form.currentSpend.value) {
      errEl.textContent = 'Please pick the option that best matches how you get enquiries now.';
      errEl.hidden = false;
      return false;
    }
    if (step === 3 && !form.teamSize.value) {
      errEl.textContent = 'Please select your current team size.';
      errEl.hidden = false;
      return false;
    }
    if (step === 4) {
      if (!form.name.value.trim() || !form.business.value.trim() || !form.email.value.includes('@')) {
        errEl.textContent = 'Please enter your name, business name, and a valid email address.';
        errEl.hidden = false;
        return false;
      }
    }
    return true;
  }

  nextBtn.addEventListener('click', () => {
    if (!validateStep(currentStep)) return;
    currentStep = Math.min(steps.length, currentStep + 1);
    renderStep();
  });

  backBtn.addEventListener('click', () => {
    currentStep = Math.max(1, currentStep - 1);
    renderStep();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateStep(4)) return;
    form.hidden = true;
    document.querySelector('.vsl-wizard__bar').hidden = true;
    doneBox.hidden = false;
    doneText.textContent =
      'Thank you, ' +
      form.name.value.trim() +
      '. Dominique and August will review ' +
      form.business.value.trim() +
      ' for ' +
      form.trade.value.trim() +
      ' in ' +
      form.town.value.trim() +
      ' and send your call times to ' +
      form.email.value.trim() +
      '.';
  });

  renderStep();
})();
