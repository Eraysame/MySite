/**
 * Portfolio — Skills Module
 * Initializes Bootstrap tooltips on skill badges.
 */

import Utils from "./utils.js";

const Skills = (() => {
  "use strict";

  const TOOLTIP_SELECTOR = "[data-skill-tooltip]";

  /**
   * Initialize tooltips on skill badges.
   */
  const init = () => {
    if (typeof bootstrap === "undefined") return;

    Utils.$$(TOOLTIP_SELECTOR).forEach((el) => {
      new bootstrap.Tooltip(el, {
        trigger: "hover focus",
        placement: "top",
        delay: { show: 200, hide: 100 },
      });
    });
  };

  /**
   * Destroy all skill tooltips.
   */
  const destroy = () => {
    if (typeof bootstrap === "undefined") return;

    Utils.$$(TOOLTIP_SELECTOR).forEach((el) => {
      const instance = bootstrap.Tooltip.getInstance(el);
      if (instance) instance.dispose();
    });
  };

  return { init, destroy };
})();

export default Skills;
