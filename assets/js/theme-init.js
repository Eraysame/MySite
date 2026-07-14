/**
 * Portfolio — Theme Init (inline-safe)
 * Apply stored theme before paint. Must only allow light|dark.
 */
(function () {
  "use strict";
  try {
    var raw = localStorage.getItem("portfolio-theme");
    if (!raw) return;
    var theme = JSON.parse(raw);
    if (theme !== "light" && theme !== "dark") return;
    document.documentElement.setAttribute("data-bs-theme", theme);
    document.documentElement.classList.toggle("dark-mode", theme === "dark");
  } catch {
    /* ignore corrupted storage */
  }
})();
