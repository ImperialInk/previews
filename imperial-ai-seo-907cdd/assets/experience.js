'use strict';
// Progressive enhancement of the public programme explanation. No storage,
// tracking, request, booking, pricing calculation or network action is added.
(() => {
  const switcher = document.querySelector('[data-goal-switch]');
  const buttons = [...document.querySelectorAll('[data-programme]')];
  const panels = [...document.querySelectorAll('[data-programme-panel]')];
  const modes = ['local', 'geo'];
  function chooseReview(mode) {
    const choice = document.querySelector('input[name="focus"][value="' + mode + '"]');
    if (choice) choice.checked = true;
  }
  function show(mode, focusButton = false, choose = false) {
    if (!modes.includes(mode)) return;
    buttons.forEach(button => {
      const selected = button.dataset.programme === mode;
      button.setAttribute('aria-pressed', String(selected));
      if (selected && focusButton) button.focus();
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.programmePanel !== mode; });
    if (choose) chooseReview(mode);
  }
  if (switcher && buttons.length === 2 && panels.length === 2) {
    switcher.hidden = false;
    const requested = new URLSearchParams(location.search).get('focus');
    show(modes.includes(requested) ? requested : 'local');
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => show(button.dataset.programme, false, true));
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - index;
        show(buttons[next].dataset.programme, true, true);
      });
    });
  }
  document.querySelectorAll('[data-review-focus]').forEach(link => {
    link.addEventListener('click', () => {
      chooseReview(link.dataset.reviewFocus);
    });
  });

  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !preference.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('craft-in-view'); observer.unobserve(entry.target); }
      });
    }, {threshold: .14});
    document.querySelectorAll('[data-craft-enter]').forEach(section => observer.observe(section));
  }
})();
