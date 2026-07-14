/**
 * Portfolio — UX Module
 * Scroll progress, back-to-top, page loader, theme flash prevention.
 */

import Utils from "./utils.js";

const UX = (() => {
  "use strict";

  /**
   * Apply stored theme before paint to prevent flash.
   */
  const preventThemeFlash = () => {
    try {
      const stored = localStorage.getItem("portfolio-theme");
      if (!stored) return;
      const theme = JSON.parse(stored);
      if (theme === "light" || theme === "dark") {
        document.documentElement.setAttribute("data-bs-theme", theme);
        document.documentElement.classList.toggle("dark-mode", theme === "dark");
      }
    } catch {
      /* ignore */
    }
  };

  /**
   * Update scroll progress bar width.
   */
  const updateScrollProgress = () => {
    const bar = Utils.$("[data-scroll-progress]");
    if (!bar) return;

    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  };

  /**
   * Toggle back-to-top button visibility.
   */
  const updateBackToTop = () => {
    const btn = Utils.$("[data-back-to-top]");
    if (!btn) return;
    btn.classList.toggle("visible", window.scrollY > 400);
  };

  /**
   * Hide page loader after content ready.
   */
  const hideLoader = () => {
    const loader = Utils.$("[data-page-loader]");
    if (!loader) return;
    loader.classList.add("hidden");
    loader.setAttribute("aria-hidden", "true");
  };

  /**
   * Scroll smoothly to top.
   */
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /**
   * Initialize UX enhancements.
   */
  const init = () => {
    preventThemeFlash();

    const progressHandler = Utils.throttle(() => {
      updateScrollProgress();
      updateBackToTop();
    }, 50);

    window.addEventListener("scroll", progressHandler, { passive: true });
    updateScrollProgress();
    updateBackToTop();

    Utils.on(document, "click", "[data-back-to-top]", (e) => {
      e.preventDefault();
      scrollToTop();
    });

    hideLoader();
  };

  return { init, preventThemeFlash };
})();

export default UX;
