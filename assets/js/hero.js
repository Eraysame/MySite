/**
 * Portfolio — Hero Module
 * GSAP entrance animations for hero section.
 */

import Utils from "./utils.js";

const Hero = (() => {
  "use strict";

  /**
   * Animate hero content on page load.
   */
  const animateEntrance = () => {
    if (typeof gsap === "undefined" || Utils.prefersReducedMotion()) {
      Utils.$$(".hero-animate, .hero-visual-animate").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.to(".hero-greeting", { opacity: 1, y: 0, duration: 0.6 })
      .to(".hero-name", { opacity: 1, y: 0, duration: 0.7 }, "-=0.3")
      .to(".hero-role", { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
      .to(".hero-desc", { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
      .to(".hero-cta", { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")
      .to(".hero-social", { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")
      .to(
        ".hero-visual-animate",
        { opacity: 1, x: 0, duration: 0.8 },
        "-=0.6"
      )
      .to(".hero-scroll", { opacity: 1, duration: 0.5 }, "-=0.3");

    gsap.from(".hero-shape", {
      opacity: 0,
      scale: 0.8,
      duration: 1.2,
      stagger: 0.2,
      ease: "power2.out",
    });
  };

  /**
   * Initialize hero module.
   */
  const init = () => {
    if (!Utils.$("#hero")) return;
    animateEntrance();
  };

  return { init, animateEntrance };
})();

export default Hero;
