
document.addEventListener("DOMContentLoaded", () => {
  // Helper shortcuts for cleaner, beginner-friendly code.
  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  // Add a class for a short time, then remove it (great for animations).
  function addTempClass(element, className, duration = 200) {
    if (!element) return;
    element.classList.add(className);
    setTimeout(() => element.classList.remove(className), duration);
  }

  // -----------------------------------------
  // 1) Scroll-based reveal animations
  // -----------------------------------------
  const revealItems = qsa(".reveal");
  if (revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            // Keep it simple: once revealed, keep it visible.
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  // -----------------------------------------
  // 2) Navbar mobile menu animation
  // -----------------------------------------
  const hamburger = qs("#hamburgerBtn") || qs(".hamburger-btn") || qs(".hamburger");
  const mobileMenu = qs(".mobile-menu");

  function openMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add("nav-open", "active");
  }

  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("nav-open", "active");
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", (event) => {
      event.stopPropagation();
      if (mobileMenu.classList.contains("nav-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    qsa("a", mobileMenu).forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (!mobileMenu.contains(event.target) && !hamburger.contains(event.target)) {
        closeMenu();
      }
    });
  }

  // -----------------------------------------
  // 3) Button click animations
  // -----------------------------------------
  document.addEventListener("click", (event) => {
    const targetButton = event.target.closest("button, .btn");
    if (!targetButton) return;

    addTempClass(targetButton, "btn-pressed", 150);

    if (targetButton.id === "pickAgainBtn") {
      addTempClass(targetButton, "wiggle", 400);
    }
  });

  // -----------------------------------------
  // 4) Card hover support for touch devices
  // -----------------------------------------
  if ("ontouchstart" in window) {
    document.addEventListener("touchstart", (event) => {
      const card = event.target.closest(".card");
      if (card) {
        addTempClass(card, "card-focus", 1000);
      }
    });
  }

  // -----------------------------------------
  // 5) Modal open/close animation (Explorer)
  // -----------------------------------------
  const modalOverlay = qs("#modalOverlay") || qs(".modal-overlay");
  const modalClose = qs("#modalClose");

  function openModalAnimation() {
    if (!modalOverlay) return;
    modalOverlay.style.display = "flex";
    modalOverlay.classList.remove("closing");
    modalOverlay.classList.add("open");
  }

  function closeModalAnimation() {
    if (!modalOverlay) return;
    modalOverlay.classList.add("closing");
    setTimeout(() => {
      modalOverlay.classList.remove("open", "closing");
      modalOverlay.style.display = "none";
    }, 200);
  }

  // Expose helper for other scripts (like explorer.js) to reuse.
  window.ReadifyAnimations = {
    openModal: openModalAnimation,
    closeModal: closeModalAnimation
  };

  if (modalOverlay) {
    modalClose?.addEventListener("click", closeModalAnimation);
    modalOverlay.addEventListener("click", (event) => {
      if (event.target === modalOverlay) {
        closeModalAnimation();
      }
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeModalAnimation();
      }
    });
  }

  // -----------------------------------------
  // 6) FAQ accordion animation
  // -----------------------------------------
  const accordionItems = qsa(".accordion-item");
  if (accordionItems.length) {
    accordionItems.forEach((item) => {
      const header = qs(".accordion-header", item);
      const body = qs(".accordion-body", item);

      header?.addEventListener("click", () => {
        accordionItems.forEach((other) => {
          if (other !== item) {
            other.classList.remove("open", "active");
            const otherBody = qs(".accordion-body", other);
            if (otherBody) otherBody.style.maxHeight = null;
          }
        });

        const isOpen = item.classList.toggle("open");
        item.classList.toggle("active", isOpen);
        if (body) {
          body.style.maxHeight = isOpen ? `${body.scrollHeight}px` : null;
        }
      });
    });
  }

  // -----------------------------------------
  // 7) Loader micro-animation for forms
  // -----------------------------------------
  const newsletterBtn = qs("#newsletterBtn");
  const feedbackBtn = qs("#fbSubmit");

  [newsletterBtn, feedbackBtn].forEach((button) => {
    if (!button) return;
    button.addEventListener("click", () => {
      addTempClass(button, "loading", 500);
    });
  });
});