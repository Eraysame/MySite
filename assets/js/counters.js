/**
 * Portfolio — Counter Module
 * Wraps CountUp.js for animated statistics.
 */

import Utils from "./utils.js";

const Counters = (() => {
  "use strict";

  const DEFAULT_SELECTOR = "[data-countup]";

  /**
   * Initialize CountUp on elements with data-countup attribute.
   * @param {string} [selector]
   */
  const init = (selector = DEFAULT_SELECTOR) => {
    if (typeof countUp === "undefined" && typeof CountUp === "undefined") return;

    const CountUpClass = typeof CountUp !== "undefined" ? CountUp : countUp.CountUp;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const endVal = parseFloat(el.dataset.countup) || 0;
          const options = {
            duration: Utils.prefersReducedMotion() ? 0 : 2.5,
            separator: ",",
            decimal: ".",
            prefix: el.dataset.prefix || "",
            suffix: el.dataset.suffix || "",
          };

          const counter = new CountUpClass(el, endVal, options);
          if (!counter.error) counter.start();

          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    Utils.$$(selector).forEach((el) => observer.observe(el));
  };

  return { init };
})();

export default Counters;
