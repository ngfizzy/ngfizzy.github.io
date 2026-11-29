(function () {
  var STORAGE_KEY = 'ngfizzy-theme';
  var root = document.documentElement;
  root.classList.add('js-enabled');
  var toggle = document.querySelector('[data-theme-toggle]');

  try {
    var storedTheme = localStorage.getItem(STORAGE_KEY);

    if (storedTheme === 'light' || storedTheme === 'dark') {
      root.dataset.theme = storedTheme;
    }
  } catch (error) {
    // Storage can be unavailable; the system preference still applies.
  }

  // Chrome on these phones paints the page-length background gradient as black
  // and purple bands (seen on a Galaxy Z Flip7 with One UI 9), so they get a
  // flat background. Only Chromium reports the model, through an async call.
  // Keep this above the toggle's early return so every page gets it.
  var FLAT_BACKGROUND_MODEL_PREFIXES = ['SM-F766'];
  var userAgentData = navigator.userAgentData;

  if (userAgentData && typeof userAgentData.getHighEntropyValues === 'function') {
    userAgentData.getHighEntropyValues(['model']).then(function (hints) {
      var model = hints.model || '';
      var isAffected = FLAT_BACKGROUND_MODEL_PREFIXES.some(function (prefix) {
        return model.indexOf(prefix) === 0;
      });

      if (isAffected) {
        root.classList.add('flat-page-background');
      }
    }).catch(function () {
      // Without the model the page keeps its default background.
    });
  }

  var systemPrefersLight = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: light)')
    : { matches: false };

  if (!toggle) {
    return;
  }

  function activeTheme() {
    if (root.dataset.theme === 'light' || root.dataset.theme === 'dark') {
      return root.dataset.theme;
    }

    return systemPrefersLight.matches ? 'light' : 'dark';
  }

  function describeToggle() {
    var isLight = activeTheme() === 'light';

    toggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    toggle.querySelector('.theme-toggle-icon').textContent = isLight ? '☾' : '☀';
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      // Storage can be unavailable; the choice still applies for this page view.
    }

    describeToggle();
  }

  // Sync the label before wiring listeners so a legacy matchMedia cannot
  // abort this script with a stale label still on the button.
  describeToggle();

  toggle.addEventListener('click', function () {
    applyTheme(activeTheme() === 'light' ? 'dark' : 'light');
  });

  // Without an explicit choice the page follows the system preference live.
  if (typeof systemPrefersLight.addEventListener === 'function') {
    systemPrefersLight.addEventListener('change', function () {
      if (!root.dataset.theme) {
        describeToggle();
      }
    });
  }
})();
