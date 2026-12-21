(function () {
  try {
    var THEME_KEY = 'portfolio-theme-override';
    var MOTION_KEY = 'portfolio-motion-override';

    var savedTheme = localStorage.getItem(THEME_KEY);
    var theme =
      savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark';

    document.documentElement.dataset.theme = theme;
    var meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#f8fafc' : '#060911');
    }

    var savedMotion = localStorage.getItem(MOTION_KEY);
    var motion =
      savedMotion === 'reduced' || savedMotion === 'normal'
        ? savedMotion
        : window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'reduced'
          : 'normal';

    document.documentElement.dataset.motion = motion;

    // Clean up legacy auto-persisted keys from pre-override versions so OS preferences apply cleanly.
    if (localStorage.getItem('portfolio-theme') !== null) {
      localStorage.removeItem('portfolio-theme');
    }
    if (localStorage.getItem('portfolio-motion') !== null) {
      localStorage.removeItem('portfolio-motion');
    }
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
