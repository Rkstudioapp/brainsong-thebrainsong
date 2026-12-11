/**
 * The Brain Song — Main Interaction Script
 * Handles sticky header elevation, accessible FAQ accordion, footer year, and contact form helper.
 */
(function () {
  "use strict";

  // 1. Keep copyright year up to date
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Sticky header elevation on scroll
  var header = document.getElementById("site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 12) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 3. Accessible FAQ Accordion
  var faqButtons = document.querySelectorAll(".faq-trigger");
  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var expanded = button.getAttribute("aria-expanded") === "true";
      var targetId = button.getAttribute("aria-controls");
      var panel = targetId ? document.getElementById(targetId) : null;

      // Collapse other items for a clean single-open accordion
      faqButtons.forEach(function (otherButton) {
        if (otherButton !== button) {
          otherButton.setAttribute("aria-expanded", "false");
          var otherId = otherButton.getAttribute("aria-controls");
          var otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) {
            otherPanel.hidden = true;
          }
        }
      });

      button.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  // 4. Static Contact Form Guidance (no backend required)
  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var statusBox = document.getElementById("contact-form-status");
      var nameInput = document.getElementById("contact-name");
      var emailInput = document.getElementById("contact-email");
      var messageInput = document.getElementById("contact-message");

      var name = nameInput ? nameInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var message = messageInput ? messageInput.value.trim() : "";

      if (!name || !email || !message) {
        if (statusBox) {
          statusBox.hidden = false;
          statusBox.textContent = "Please complete your name, email address, and message before submitting.";
        }
        return;
      }

      if (statusBox) {
        statusBox.hidden = false;
        statusBox.innerHTML =
          "Thank you, " +
          escapeHtml(name) +
          ". Your inquiry has been prepared. Because this is an informational static site, please also reach ClickBank Order Support at <a href=\"https://www.clkbank.com/\" target=\"_blank\" rel=\"noopener noreferrer\">clkbank.com</a> for billing or refund requests, or email <a href=\"mailto:support@brainsong-thebrainsong.com\">support@brainsong-thebrainsong.com</a>.";
      }
      contactForm.reset();
    });
  }

  function escapeHtml(text) {
    var div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
})();
