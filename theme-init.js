/* MEMEIPHQ · MIHQ HUB v4 — theme bootstrap (runs before paint, CSP-safe external file)
   Priority: saved choice (hq_v4_theme, JSON string) → prefers-color-scheme → light. */
(function () {
  'use strict';
  var theme = 'light';
  try {
    var raw = window.localStorage.getItem('hq_v4_theme');
    if (raw != null) {
      try { raw = JSON.parse(raw); } catch (e) { /* tolerate plain value */ }
      if (raw === 'dark' || raw === 'light') theme = raw;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme = 'dark';
    }
  } catch (e) { /* private mode or blocked storage */ }
  document.documentElement.setAttribute('data-theme', theme);
})();
