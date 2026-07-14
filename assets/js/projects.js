/**
 * Portfolio — Projects Module
 * Filter gallery and optional tilt effect on project cards.
 */

import Utils from "./utils.js";

const Projects = (() => {
  "use strict";

  const GALLERY_SELECTOR = "[data-project-gallery]";
  const FILTER_SELECTOR = "[data-project-filter]";
  const CARD_SELECTOR = ".project-card";
  const EMPTY_SELECTOR = "[data-project-empty]";
  const COUNT_SELECTOR = "[data-project-count]";
  const TILT_SELECTOR = ".project-card[data-tilt]";

  let gallery = null;
  let cards = [];
  let activeFilter = "all";

  /**
   * Get categories from a project card.
   * @param {Element} card
   * @returns {string[]}
   */
  const getCategories = (card) =>
    (card.dataset.categories || "").split(/\s+/).filter(Boolean);

  /**
   * Check if card matches filter.
   * @param {Element} card
   * @param {string} filter
   * @returns {boolean}
   */
  const matchesFilter = (card, filter) => {
    if (filter === "all") return true;
    return getCategories(card).includes(filter);
  };

  /**
   * Update visible project count.
   * @param {number} count
   */
  const updateCount = (count) => {
    const el = Utils.$(COUNT_SELECTOR);
    if (el) {
      el.textContent = `${count} project${count !== 1 ? "s" : ""}`;
    }
  };

  /**
   * Show or hide empty state.
   * @param {boolean} show
   */
  const toggleEmpty = (show) => {
    const el = Utils.$(EMPTY_SELECTOR);
    if (el) el.classList.toggle("visible", show);
  };

  /**
   * Apply filter to gallery cards.
   * @param {string} filter
   */
  const applyFilter = (filter) => {
    activeFilter = filter;
    let visibleCount = 0;

    cards.forEach((card) => {
      const show = matchesFilter(card, filter);

      if (show) {
        card.classList.remove("is-hidden", "is-filtering");
        visibleCount++;
      } else {
        card.classList.add("is-filtering");
        window.setTimeout(() => {
          if (!matchesFilter(card, activeFilter)) {
            card.classList.add("is-hidden");
          }
          card.classList.remove("is-filtering");
        }, 200);
      }
    });

    updateCount(visibleCount);
    toggleEmpty(visibleCount === 0);

    Utils.$$(FILTER_SELECTOR).forEach((btn) => {
      const isActive = btn.dataset.projectFilter === filter;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  };

  /**
   * Bind filter button clicks.
   */
  const bindFilters = () => {
    Utils.on(document, "click", FILTER_SELECTOR, (e, btn) => {
      e.preventDefault();
      applyFilter(btn.dataset.projectFilter);
    });
  };

  /**
   * Subtle tilt effect on mouse move.
   * @param {Element} card
   */
  const bindTilt = (card) => {
    if (Utils.prefersReducedMotion() || window.matchMedia("(max-width: 991px)").matches) {
      return;
    }

    const handleMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    };

    const handleLeave = () => {
      card.style.transform = "";
    };

    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", handleLeave);
  };

  /**
   * Initialize tilt on all eligible cards.
   */
  const initTilt = () => {
    Utils.$$(TILT_SELECTOR).forEach(bindTilt);
  };

  /**
   * Initialize projects module.
   */
  const init = () => {
    gallery = Utils.$(GALLERY_SELECTOR);
    if (!gallery) return;

    cards = [...gallery.querySelectorAll(CARD_SELECTOR)];
    bindFilters();
    initTilt();
    applyFilter("all");
  };

  return { init, applyFilter };
})();

export default Projects;
