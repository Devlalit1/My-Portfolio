const year = document.querySelector("#year");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const themeToggle = document.querySelector(".theme-toggle");
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (year) {
  year.textContent = new Date().getFullYear();
}

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);

  if (themeToggle) {
    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.querySelector(".theme-toggle-label").textContent = isDark
      ? "Light Mode"
      : "Dark Mode";
  }
};

const savedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";

    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
}

const setActiveLink = () => {
  const triggerPoint = window.scrollY + window.innerHeight * 0.3;

  let currentId = "";

  sections.forEach((section) => {
    if (triggerPoint >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("is-active", isActive);
  });
};

setActiveLink();
window.addEventListener("scroll", setActiveLink, { passive: true });
