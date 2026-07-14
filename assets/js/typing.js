/**
 * Portfolio — Typing Effect Module
 * Wraps Typed.js for hero text animations.
 */

import Utils from "./utils.js";

const Typing = (() => {
  "use strict";

  const DEFAULT_SELECTOR = "[data-typed]";

  /**
   * Initialize Typed.js on matching elements.
   * @param {string} [selector]
   */
  const init = (selector = DEFAULT_SELECTOR) => {
    if (typeof Typed === "undefined" || Utils.prefersReducedMotion()) return;

    Utils.$$(selector).forEach((el) => {
      const strings = el.dataset.typedStrings
        ? JSON.parse(el.dataset.typedStrings)
        : ["Software Engineer", "Problem Solver", "Creative Developer"];

      new Typed(el, {
        strings,
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: "|",
      });
    });
  };

  /**
   * Destroy all Typed instances.
   */
  const destroy = () => {
    Utils.$$(DEFAULT_SELECTOR).forEach((el) => {
      if (el._typed) el._typed.destroy();
    });
  };

  return { init, destroy };
})();

export default Typing;
