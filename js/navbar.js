document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const links = document.querySelectorAll(".nav-links a, .mobile-menu a");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
    });
  }

  links.forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileMenu) {
        mobileMenu.classList.remove("active");
      }
    });

    const href = link.getAttribute("href");
    if (href === window.location.pathname.split("/").pop()) {
      link.classList.add("active");
    }
  });
});
