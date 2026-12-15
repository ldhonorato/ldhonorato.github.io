(() => {
  'use strict';
  const button = document.querySelector('.detection-toggle');
  const objects = document.getElementById('profile-objects');
  if (!button || !objects) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    const active = button.getAttribute('aria-checked') === 'true';
    button.setAttribute('aria-checked', String(!active));
    objects.hidden = active;
  });
})();
