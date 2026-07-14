/**
 * Portfolio — Utility Functions
 * Shared helpers used across modules.
 */

const Utils = (() => {
  "use strict";

  /**
   * Safely query a single DOM element.
   * @param {string} selector
   * @param {ParentNode} [context=document]
   * @returns {Element|null}
   */
  const $ = (selector, context = document) => context.querySelector(selector);

  /**
   * Safely query multiple DOM elements.
   * @param {string} selector
   * @param {ParentNode} [context=document]
   * @returns {Element[]}
   */
  const $$ = (selector, context = document) => [
    ...context.querySelectorAll(selector),
  ];

  /**
   * Debounce a function call.
   * @param {Function} fn
   * @param {number} delay
   * @returns {Function}
   */
  const debounce = (fn, delay = 300) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  };

  /**
   * Throttle a function call.
   * @param {Function} fn
   * @param {number} limit
   * @returns {Function}
   */
  const throttle = (fn, limit = 300) => {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        fn(...args);
        inThrottle = true;
        setTimeout(() => {
          inThrottle = false;
        }, limit);
      }
    };
  };

  /**
   * Check if user prefers reduced motion.
   * @returns {boolean}
   */
  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /**
   * Get a value from localStorage with fallback.
   * @param {string} key
   * @param {*} fallback
   * @returns {*}
   */
  const getStorage = (key, fallback = null) => {
    try {
      const value = localStorage.getItem(key);
      return value !== null ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  };

  /**
   * Set a value in localStorage.
   * @param {string} key
   * @param {*} value
   */
  const setStorage = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable */
    }
  };

  /**
   * Add an event listener with optional delegation.
   * @param {Element|Document} target
   * @param {string} event
   * @param {string|Function} handlerOrSelector
   * @param {Function} [handler]
   */
  const on = (target, event, handlerOrSelector, handler) => {
    if (typeof handlerOrSelector === "function") {
      target.addEventListener(event, handlerOrSelector);
    } else {
      target.addEventListener(event, (e) => {
        const match = e.target.closest(handlerOrSelector);
        if (match) handler(e, match);
      });
    }
  };

  /**
   * Wait for DOM to be ready.
   * @param {Function} callback
   */
  const ready = (callback) => {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  };

  return {
    $,
    $$,
    debounce,
    throttle,
    prefersReducedMotion,
    getStorage,
    setStorage,
    on,
    ready,
  };
})();

export default Utils;
