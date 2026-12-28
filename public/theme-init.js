// Runs before the page paints so the saved theme does not flash.
(function () {
  var saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch {
    // Storage can be blocked; fall back to the system preference.
  }
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var isValid = saved === 'light' || saved === 'dark';
  document.documentElement.dataset.theme = isValid ? saved : prefersDark ? 'dark' : 'light';
})();
