"use strict";

const menuToggle = document.querySelector("#nav-toggle");
const primaryNav = document.querySelector("#primary-nav");
const applicationForm = document.querySelector("#application-form");
const programSelect = document.querySelector("#program-select");
const formMessage = document.querySelector("#form-message");

function setMenuOpen(isOpen) {
  if (!menuToggle || !primaryNav) return;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  primaryNav.classList.toggle("is-open", isOpen);
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.querySelectorAll("[data-select-track]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!programSelect) return;
    const requestedTrack = button.dataset.selectTrack;
    const matchingOption = [...programSelect.options].find((option) => option.value === requestedTrack || option.textContent.trim() === requestedTrack);
    if (matchingOption) programSelect.value = matchingOption.value;
    document.querySelector("#apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => programSelect.focus({ preventScroll: true }), 450);
  });
});

applicationForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!applicationForm.reportValidity()) return;

  const submitButton = applicationForm.querySelector(".form-submit");
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "Sending enquiry…";
  }

  if (formMessage) formMessage.textContent = "Sending your enquiry securely…";

  try {
    const response = await fetch(applicationForm.action, {
      method: "POST",
      body: new FormData(applicationForm),
      headers: { Accept: "application/json" },
    });
    const result = await response.json();

    if (!response.ok || result.success === false || result.success === "false") {
      throw new Error("The form service did not accept the enquiry.");
    }

    if (formMessage) {
      formMessage.textContent = "Thank you. Your course enquiry has been submitted. FEZAACHEDEMY will contact you soon.";
    }
    applicationForm.reset();
  } catch (error) {
    if (formMessage) {
      formMessage.textContent = "We couldn't send your enquiry. Please email feza.academy1@gmail.com or message us on WhatsApp.";
    }
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send course enquiry <span aria-hidden="true">→</span>';
    }
  }
});

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});
