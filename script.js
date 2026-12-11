const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll(
    ".hero-section .text, .hero-section .headshot, .skills-section h2, .skills-section > .text, " +
      ".skill-stack, .section-heading, .project-card, .certificate-card, " +
      ".contact-section > h2, .contact-section .group, .footer-inner, .footer-bottom"
  );

  if (revealTargets.length) {
    document.documentElement.classList.add("js");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealTargets.forEach((target) => {
      target.classList.add("reveal-item");
      revealObserver.observe(target);
    });
  }
}

const certificateDialog = document.querySelector(".certificate-dialog");
const certificateDialogImage = document.querySelector(".certificate-dialog-image");
const certificateDialogTitle = document.querySelector("#certificate-dialog-title");
const certificateDialogCaption = document.querySelector(".certificate-dialog-caption");
const closeCertificateDialog = document.querySelector(".certificate-dialog-close");
let activeCertificatePreview;

if (
  certificateDialog instanceof HTMLDialogElement &&
  certificateDialogImage instanceof HTMLImageElement &&
  certificateDialogTitle instanceof HTMLElement &&
  certificateDialogCaption instanceof HTMLElement &&
  closeCertificateDialog instanceof HTMLButtonElement
) {
  document.querySelectorAll(".certificate-preview").forEach((preview) => {
    preview.addEventListener("click", () => {
      const card = preview.closest(".certificate-card");
      const image = preview.querySelector("img");
      const title = card?.querySelector("h3");
      const caption = card?.querySelector(".certificate-card-content > p");

      if (!(image instanceof HTMLImageElement) || !title || !caption) {
        return;
      }

      certificateDialogImage.src = image.currentSrc || image.src;
      certificateDialogImage.alt = image.alt;
      certificateDialogTitle.textContent = title.textContent;
      certificateDialogCaption.textContent = caption.textContent;
      activeCertificatePreview = preview;
      certificateDialog.showModal();
    });
  });

  closeCertificateDialog.addEventListener("click", () => certificateDialog.close());

  certificateDialog.addEventListener("click", (event) => {
    if (event.target === certificateDialog) {
      certificateDialog.close();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && certificateDialog.open) {
      certificateDialog.close();
    }
  });

  certificateDialog.addEventListener("close", () => {
    activeCertificatePreview?.focus();
  });
}