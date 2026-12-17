/**
 * NOVA Store — contact page form validation & submission feedback.
 */
(function () {
  "use strict";

  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("contact-status");
  const submitBtn = form.querySelector('button[type="submit"]');
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    name: {
      validate: (value) => value.trim().length >= 2,
      message: "Please enter your full name.",
    },
    email: {
      validate: (value) => EMAIL_PATTERN.test(value.trim()),
      message: "Please enter a valid email address.",
    },
    subject: {
      validate: (value) => value.trim() !== "",
      message: "Please choose a subject.",
    },
    message: {
      validate: (value) => value.trim().length >= 10,
      message: "Your message should be at least 10 characters.",
    },
  };

  const escapeHtml = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[char])
    );

  function getField(name) {
    return form.elements.namedItem(name);
  }

  function setFieldError(input, message) {
    const wrapper = input.closest(".field");
    if (!wrapper) return;
    const errorEl = wrapper.querySelector(".field__error");

    wrapper.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (errorEl) errorEl.textContent = message || "";
  }

  function validateField(input) {
    const rule = rules[input.name];
    if (!rule) return true;
    const valid = rule.validate(input.value);
    setFieldError(input, valid ? "" : rule.message);
    return valid;
  }

  function setStatus(type, markup) {
    if (!status) return;
    status.classList.remove("form-status--success", "form-status--error");
    status.classList.add("is-visible", `form-status--${type}`);
    status.innerHTML = markup;
  }

  // Inline validation feedback
  Object.keys(rules).forEach((name) => {
    const input = getField(name);
    if (!input) return;

    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("has-error")) {
        validateField(input);
      }
    });
    input.addEventListener("change", () => {
      if (input.closest(".field").classList.contains("has-error")) {
        validateField(input);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    let isValid = true;

    Object.keys(rules).forEach((name) => {
      const input = getField(name);
      if (!input) return;
      if (!validateField(input)) {
        isValid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (!isValid) {
      setStatus(
        "error",
        '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span>Please fix the highlighted fields and try again.</span>'
      );
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = getField("name").value.trim();
    const originalMarkup = submitBtn ? submitBtn.innerHTML : "";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> Sending…';
    }

    // Simulated request — swap for a real endpoint when connecting a backend.
    window.setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalMarkup;
      }

      form.reset();
      Object.keys(rules).forEach((fieldName) => {
        const input = getField(fieldName);
        if (input) setFieldError(input, "");
      });

      setStatus(
        "success",
        `<i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Thanks, ${escapeHtml(name)}! Your message has been received — we&rsquo;ll get back to you within one business day.</span>`
      );
    }, 700);
  });
})();
