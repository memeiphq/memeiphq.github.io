/* MEMEIPHQ · MIHQ HUB v4.8 — theme bootstrap (runs before paint, CSP-safe external file)
   Priority: saved choice (hq_v4_theme, JSON string) → dark (A, default) · light = cream-navy (B). */
(function () {
  'use strict';
  var theme = 'dark';
  try {
    var raw = window.localStorage.getItem('hq_v4_theme');
    if (raw != null) {
      try { raw = JSON.parse(raw); } catch (e) { /* tolerate plain value */ }
      if (raw === 'dark' || raw === 'light') theme = raw;
    }
  } catch (e) { /* private mode or blocked storage */ }
  document.documentElement.setAttribute('data-theme', theme);
})();
