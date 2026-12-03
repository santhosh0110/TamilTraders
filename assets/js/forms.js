/**
 * TAMIL TRADERS — Wholesale & Contact Form Validation and Pre-fill Handling
 */
(function () {
  "use strict";

  function prefillProductSelect() {
    const select = document.getElementById("enquiry-variety");
    if (!select) return;

    const params = new URLSearchParams(window.location.search);
    const productParam = params.get("product");
    if (!productParam) return;

    const options = Array.from(select.options);
    const match = options.find(
      (opt) => opt.value.toLowerCase() === productParam.toLowerCase()
    );
    if (match) {
      select.value = match.value;
    }
  }

  function handleForm(formId, feedbackId, refPrefix) {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const formData = new FormData(form);
      const name = String(formData.get("name") || "Valued Partner").trim();
      const variety = String(formData.get("variety") || "").trim();
      const volume = String(formData.get("volume") || "").trim();
      const refCode = `${refPrefix}-${Math.floor(100000 + Math.random() * 900000)}`;

      let details = `Thank you, <strong>${escapeHtml(name)}</strong>. Your enquiry (Ref: <strong>${refCode}</strong>) has been logged.`;
      if (variety) {
        details += ` Our trade desk will share lot availability and dispatch pricing for <strong>${escapeHtml(variety)}</strong>`;
        if (volume) details += ` (${escapeHtml(volume)})`;
        details += ` within 4 business hours.`;
      } else {
        details += ` Our team will respond within one business day.`;
      }

      feedback.innerHTML = details;
      feedback.classList.add("is-visible");
      form.reset();
      feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    prefillProductSelect();
    handleForm("wholesale-form", "wholesale-feedback", "TT-WHS");
    handleForm("contact-form", "contact-feedback", "TT-CON");
  });
})();

