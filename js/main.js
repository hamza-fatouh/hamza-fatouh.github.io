const themeToggle = document.querySelector(".theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function currentTheme() {
  return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme, persist) {
  root.setAttribute("data-theme", theme);
  if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#0b1220" : "#1e4fd8");
  if (themeToggle) {
    const next = theme === "dark" ? "light" : "dark";
    themeToggle.setAttribute("aria-label", next === "dark" ? "Switch to dark mode" : "Switch to light mode");
  }
  if (persist) {
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      /* Storage can be unavailable; the page still switches for this visit. */
    }
  }
}

applyTheme(currentTheme(), false);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
  });
}

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
  let stored = null;
  try {
    stored = localStorage.getItem("theme");
  } catch (error) {
    stored = null;
  }
  if (stored === "light" || stored === "dark") return;
  applyTheme(event.matches ? "dark" : "light", false);
});

function markLoaded(image) {
  image.classList.add("is-loaded");
}

document.querySelectorAll("img").forEach((image) => {
  if (image.complete) {
    markLoaded(image);
    return;
  }
  if (!reduceMotion) image.classList.add("img-fade");
  image.addEventListener("load", () => markLoaded(image), { once: true });
  image.addEventListener("error", () => markLoaded(image), { once: true });
});

document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const image = gallery.querySelector("[data-gallery-image]");
  const buttons = gallery.querySelectorAll("[data-gallery-src]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const src = button.getAttribute("data-gallery-src");
      const alt = button.getAttribute("data-gallery-alt") || "";
      if (!image || !src) return;
      image.classList.remove("is-loaded");
      if (!reduceMotion) image.classList.add("img-fade");
      image.setAttribute("src", src);
      image.setAttribute("alt", alt);
      if (image.complete) markLoaded(image);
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

if (!reduceMotion) {
  const groups = [
    ".section-head",
    ".grid-3 .card",
    ".case",
    ".steps .step",
    ".about-grid",
    ".stack",
    ".timeline .time-item",
    ".faq details",
    ".table-wrap",
    ".badges",
    ".contact-panel",
  ];

  groups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index, 4) * 70}ms`;
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  groups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element) => observer.observe(element));
  });
}
