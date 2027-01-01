document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const image = gallery.querySelector("[data-gallery-image]");
  const buttons = gallery.querySelectorAll("[data-gallery-src]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const src = button.getAttribute("data-gallery-src");
      const alt = button.getAttribute("data-gallery-alt") || "";
      if (!image || !src) return;
      image.setAttribute("src", src);
      image.setAttribute("alt", alt);
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    });
  });
});

const menuBtn = document.querySelector(".menu-btn");
const mobileNav = document.querySelector(".mobile-nav");

if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}
