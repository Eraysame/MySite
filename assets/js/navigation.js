/**
 * Portfolio — Navigation Module
 * Sticky navbar, glass effect, mobile menu, active links, smooth scroll.
 */

import Utils from "./utils.js";

const Navigation = (() => {
  "use strict";

  const NAVBAR_SELECTOR = "#navbar";
  const TOGGLE_SELECTOR = "[data-nav-toggle]";
  const COLLAPSE_SELECTOR = "[data-nav-collapse]";
  const LINK_SELECTOR = ".navbar-p-link";
  const SCROLL_OFFSET = 80;

  let navbar = null;
  let collapse = null;
  let toggle = null;

  /**
   * Apply glass effect when page is scrolled.
   */
  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  };

  /**
   * Mark the active nav link based on current page.
   */
  const setActiveLink = () => {
    const currentPage =
      window.location.pathname.split("/").pop() || "index.html";

    Utils.$$(LINK_SELECTOR).forEach((link) => {
      const href = link.getAttribute("href");
      const linkPage = href.split("/").pop();

      const isActive =
        linkPage === currentPage ||
        (currentPage === "" && linkPage === "index.html") ||
        (currentPage === "index.html" && (linkPage === "" || linkPage === "index.html"));

      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  /**
   * Open the mobile navigation menu.
   */
  const openMenu = () => {
    if (!collapse || !toggle) return;
    collapse.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
    const icon = toggle.querySelector("i");
    if (icon) icon.className = "bi bi-x-lg";
  };

  /**
   * Close the mobile navigation menu.
   */
  const closeMenu = () => {
    if (!collapse || !toggle) return;
    collapse.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
    const icon = toggle.querySelector("i");
    if (icon) icon.className = "bi bi-list";
  };

  /**
   * Toggle mobile menu open/closed.
   */
  const toggleMenu = () => {
    if (!collapse || !toggle) return;

    if (collapse.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  /**
   * Smooth scroll to anchor with navbar offset.
   * @param {Event} e
   * @param {HTMLAnchorElement} link
   */
  const smoothScrollTo = (e, link) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    closeMenu();

    const top =
      target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;

    window.scrollTo({ top, behavior: "smooth" });
  };

  /**
   * Bind all navigation event listeners.
   */
  const bindEvents = () => {
    window.addEventListener("scroll", Utils.throttle(handleScroll, 100), {
      passive: true,
    });

    Utils.on(document, "click", TOGGLE_SELECTOR, (e) => {
      e.preventDefault();
      toggleMenu();
    });

    Utils.on(document, "click", LINK_SELECTOR, (e, link) => {
      smoothScrollTo(e, link);

      if (!link.getAttribute("href").startsWith("#")) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", Utils.debounce(() => {
      if (window.innerWidth >= 992) closeMenu();
    }, 200));
  };

  /**
   * Initialize navigation module.
   */
  const init = () => {
    navbar = Utils.$(NAVBAR_SELECTOR);
    collapse = Utils.$(COLLAPSE_SELECTOR);
    toggle = Utils.$(TOGGLE_SELECTOR);

    if (!navbar) return;

    handleScroll();
    setActiveLink();
    bindEvents();
  };

  return { init, closeMenu, setActiveLink };
})();

export default Navigation;
