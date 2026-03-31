document.addEventListener('DOMContentLoaded', function () {
  const body = document.body;
  const toggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  function applyTheme(theme) {
    if (theme === 'light') {
      body.classList.add('light-theme');
      toggle.setAttribute('aria-pressed', 'true');
    } else {
      body.classList.remove('light-theme');
      toggle.setAttribute('aria-pressed', 'false');
    }
    localStorage.setItem('theme', theme);
  }

  const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  toggle.addEventListener('click', function () {
    const nextTheme = body.classList.contains('light-theme') ? 'dark' : 'light';
    applyTheme(nextTheme);
  });
});