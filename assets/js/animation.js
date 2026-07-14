/**
 * Portfolio — Animation Module
 * Initializes AOS and provides GSAP helpers.
 */

import Utils from "./utils.js";

const Animation = (() => {
  "use strict";

  /**
   * Initialize AOS (Animate On Scroll) library.
   */
  const initAOS = () => {
    if (typeof AOS === "undefined") return;

    AOS.init({
      duration: Utils.prefersReducedMotion() ? 0 : 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      disable: Utils.prefersReducedMotion(),
    });
  };

  /**
   * Refresh AOS after dynamic content changes.
   */
  const refreshAOS = () => {
    if (typeof AOS !== "undefined") AOS.refresh();
  };

  /**
   * Fade in elements using GSAP.
   * @param {string|Element|Element[]} targets
   * @param {object} [options]
   */
  const fadeIn = (targets, options = {}) => {
    if (typeof gsap === "undefined" || Utils.prefersReducedMotion()) return;

    gsap.from(targets, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out",
      ...options,
    });
  };

  /**
   * Stagger animate a list of elements.
   * @param {string} selector
   * @param {object} [options]
   */
  const staggerIn = (selector, options = {}) => {
    if (typeof gsap === "undefined" || Utils.prefersReducedMotion()) return;

    gsap.from(selector, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out",
      ...options,
    });
  };

  /**
   * Initialize all animation systems.
   */
  const init = () => {
    initAOS();
  };

  return { init, initAOS, refreshAOS, fadeIn, staggerIn };
})();

export default Animation;
