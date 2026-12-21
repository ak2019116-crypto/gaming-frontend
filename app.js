(function () {
  const splashScreen = document.getElementById('splash-screen');
  const loginScreen = document.getElementById('login-screen');
  const progressBar = document.getElementById('splash-progress-bar');
  const progressFill = document.getElementById('splash-progress-fill');
  const statusText = document.getElementById('splash-status');

  const LOGO_HOLD_MS = 2000;
  const LOAD_DURATION_MS = 1400;

  function setProgress(percent, label) {
    const clamped = Math.max(0, Math.min(100, Math.round(percent)));
    progressFill.style.width = `${clamped}%`;
    progressBar.setAttribute('aria-valuenow', String(clamped));
    statusText.textContent = `${label} ${clamped}%`;
  }

  function showLoginPlaceholder() {
    splashScreen.classList.remove('active');
    splashScreen.hidden = true;
    loginScreen.hidden = false;
    loginScreen.classList.add('active');
  }

  function startLoadingBar() {
    const start = performance.now();
    setProgress(5, 'Loading table...');

    function tick(now) {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / LOAD_DURATION_MS) * 100);
      setProgress(pct, pct < 100 ? 'Loading table...' : 'Ready');

      if (elapsed < LOAD_DURATION_MS) {
        requestAnimationFrame(tick);
      } else {
        window.setTimeout(showLoginPlaceholder, 200);
      }
    }

    requestAnimationFrame(tick);
  }

  setProgress(0, 'Showing logo...');
  window.setTimeout(startLoadingBar, LOGO_HOLD_MS);
})();
