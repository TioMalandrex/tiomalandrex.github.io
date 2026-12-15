const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Typewriter (decorative; the full text is in a .sr-only span) ---- */
function typeWriter(elementID, text) {
  const el = document.getElementById(elementID);
  if (!el) return;
  if (reduceMotion) {
    el.textContent = text;
    return;
  }
  let i = 0;
  (function write() {
    if (i < text.length) {
      el.textContent += text.charAt(i++);
      setTimeout(write, 40);
    }
  })();
}

/* ---- Mobile menu ---- */
function initMobileMenu() {
  const header = document.querySelector(".site-header");
  const button = document.getElementById("menuButton");
  if (!header || !button) return;

  function setOpen(open) {
    header.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  button.addEventListener("click", () => setOpen(!header.classList.contains("menu-open")));

  document.querySelectorAll("#site-nav a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("menu-open")) {
      setOpen(false);
      button.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (header.classList.contains("menu-open") && !header.contains(e.target)) setOpen(false);
  });
}

/* ---- Header border on scroll ---- */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = () => header.classList.toggle("scrolled", window.scrollY > 8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---- Highlight the nav link of the section on screen ---- */
function initActiveNav() {
  if (!("IntersectionObserver" in window)) return;
  const links = new Map();
  document.querySelectorAll('#site-nav a[href^="#"]').forEach((a) => {
    links.set(a.getAttribute("href").slice(1), a);
  });
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.remove("active"));
        const link = links.get(entry.target.id);
        if (link) link.classList.add("active");
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  links.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

/* ---- Scroll reveal ---- */
function initReveal() {
  const targets = document.querySelectorAll(".reveal, .reveal-stagger");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
          if (entry.target.classList.contains("reveal-stagger")) {
            setTimeout(() => entry.target.classList.add("done"), 1000);
          }
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  targets.forEach((el) => observer.observe(el));
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  typeWriter("type-name", "Infraestrutura • Automação • Observabilidade");
  initMobileMenu();
  initHeaderScroll();
  initActiveNav();
  initReveal();
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
});
