/**
 * Portfolio — Contact Form Module
 * Client-side validation with success/error feedback.
 */

import Utils from "./utils.js";

const Contact = (() => {
  "use strict";

  const FORM_SELECTOR = "[data-contact-form]";
  const SUCCESS_SELECTOR = "[data-form-success]";
  const ERROR_SELECTOR = "[data-form-error]";

  const rules = {
    name: (v) => v.trim().length >= 2 || "Name must be at least 2 characters.",
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ||
      "Please enter a valid email address.",
    subject: (v) => v.trim().length >= 3 || "Subject must be at least 3 characters.",
    message: (v) =>
      v.trim().length >= 10 || "Message must be at least 10 characters.",
  };

  /**
   * Show field-level error.
   * @param {HTMLInputElement|HTMLTextAreaElement} field
   * @param {string} message
   */
  const showFieldError = (field, message) => {
    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");
    const errorEl = field.parentElement.querySelector(".form-error");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add("visible");
      errorEl.id = `${field.id}-error`;
      field.setAttribute("aria-describedby", errorEl.id);
    }
  };

  /**
   * Clear field error.
   * @param {HTMLInputElement|HTMLTextAreaElement} field
   */
  const clearFieldError = (field) => {
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
    const errorEl = field.parentElement.querySelector(".form-error");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("visible");
    }
  };

  /**
   * Validate a single field.
   * @param {HTMLInputElement|HTMLTextAreaElement} field
   * @returns {boolean}
   */
  const validateField = (field) => {
    const rule = rules[field.name];
    if (!rule) return true;

    const result = rule(field.value);
    if (result === true) {
      clearFieldError(field);
      return true;
    }

    showFieldError(field, result);
    return false;
  };

  /**
   * Show form-level alert.
   * @param {"success"|"error"} type
   * @param {HTMLElement} form
   */
  const showAlert = (type, form) => {
    const successEl = form.querySelector(SUCCESS_SELECTOR);
    const errorEl = form.querySelector(ERROR_SELECTOR);

    if (type === "success") {
      successEl?.classList.add("visible");
      errorEl?.classList.remove("visible");
    } else {
      errorEl?.classList.add("visible");
      successEl?.classList.remove("visible");
    }
  };

  /**
   * Hide all form alerts.
   * @param {HTMLElement} form
   */
  const hideAlerts = (form) => {
    form.querySelector(SUCCESS_SELECTOR)?.classList.remove("visible");
    form.querySelector(ERROR_SELECTOR)?.classList.remove("visible");
  };

  /**
   * Escape and sanitize string inputs against XSS script injection.
   * @param {string} str
   * @returns {string}
   */
  const sanitize = (str) => {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;");
  };

  /**
   * Handle form submission.
   * @param {Event} e
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    hideAlerts(form);

    // Anti-spam Honeypot Check
    if (form._honey && form._honey.value) {
      showAlert("success", form);
      form.reset();
      return;
    }

    const fields = [...form.querySelectorAll("input, textarea")].filter(
      (f) => f.name && rules[f.name]
    );

    let isValid = true;
    fields.forEach((field) => {
      if (!validateField(field)) isValid = false;
    });

    if (!isValid) {
      showAlert("error", form);
      const firstInvalid = form.querySelector(".is-invalid");
      firstInvalid?.focus();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnHTML = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending... <i class="bi bi-arrow-repeat animate-spin"></i>';
    }

    try {
      const formData = {
        name: sanitize(form.name ? form.name.value : ""),
        email: sanitize(form.email ? form.email.value : ""),
        subject: sanitize(form.subject ? form.subject.value : "New Portfolio Contact Submission"),
        message: sanitize(form.message ? form.message.value : ""),
        _template: "table"
      };

      const response = await fetch("https://formsubmit.co/ajax/Cabdiqani.dev@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        showAlert("success", form);
        form.reset();
        fields.forEach(clearFieldError);
        const successEl = form.querySelector(SUCCESS_SELECTOR);
        successEl?.focus();
      } else {
        showAlert("error", form);
      }
    } catch (err) {
      showAlert("error", form);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    }
  };

  /**
   * Bind form events.
   * @param {HTMLFormElement} form
   */
  const bindForm = (form) => {
    form.addEventListener("submit", handleSubmit);

    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid")) validateField(field);
      });
    });
  };

  /**
   * Initialize contact module.
   */
  const init = () => {
    const form = Utils.$(FORM_SELECTOR);
    if (form) bindForm(form);
  };

  return { init };
})();

export default Contact;
