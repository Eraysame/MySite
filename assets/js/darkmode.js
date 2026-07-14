/**
 * Portfolio — Dark Mode Module
 * Handles theme toggling with localStorage persistence.
 */

import Utils from "./utils.js";

const DarkMode = (() => {
  "use strict";

  const STORAGE_KEY = "portfolio-theme";
  const TOGGLE_SELECTOR = "[data-theme-toggle]";

  /**
   * Apply theme to the document.
   * @param {"light"|"dark"} theme
   */
  const applyTheme = (theme) => {
    const html = document.documentElement;
    html.setAttribute("data-bs-theme", theme);
    html.classList.toggle("dark-mode", theme === "dark");
    Utils.setStorage(STORAGE_KEY, theme);
    updateToggleState(theme);
  };

  /**
   * Get the user's preferred theme.
   * @returns {"light"|"dark"}
   */
  const getPreferredTheme = () => {
    const stored = Utils.getStorage(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  /**
   * Toggle between light and dark themes.
   */
  const toggle = () => {
    const current = document.documentElement.getAttribute("data-bs-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  };

  /**
   * Update aria-pressed state on toggle buttons.
   * @param {"light"|"dark"} theme
   */
  const updateToggleState = (theme) => {
    Utils.$$(TOGGLE_SELECTOR).forEach((btn) => {
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className =
          theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-fill";
      }
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    });
  };

  /**
   * Initialize dark mode module.
   */
  const init = () => {
    applyTheme(getPreferredTheme());

    Utils.on(document, "click", TOGGLE_SELECTOR, (e) => {
      e.preventDefault();
      toggle();
    });

    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        if (!Utils.getStorage(STORAGE_KEY)) {
          applyTheme(e.matches ? "dark" : "light");
        }
      });
  };

  return { init, toggle, applyTheme, getPreferredTheme };
})();

export default DarkMode;
