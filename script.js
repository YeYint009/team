// Hamburger menu toggle functionality

document.addEventListener("DOMContentLoaded", () => {
  const toggleButton = document.querySelector(".-w-toggle-button");
  const nav = document.querySelector("nav, .-w-sp-nav");
  const mask = document.querySelector(".-w-mask");
  const header = document.getElementById("-w-header");

  function openMenu() {
    if (toggleButton) toggleButton.classList.add("active");
    if (nav) nav.classList.add("active");
    if (mask) mask.classList.add("active");
    if (header) header.style.background = "#1c1b1a";
  }

  function closeMenu() {
    if (toggleButton) toggleButton.classList.remove("active");
    if (nav) nav.classList.remove("active");
    if (mask) mask.classList.remove("active");
    if (header) header.style.background = "";
  }

  if (toggleButton && nav && header) {
    toggleButton.addEventListener("click", () => {
      const isOpen = toggleButton.classList.contains("active");
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (mask) mask.addEventListener("click", closeMenu);

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }
});
