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
  function write() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(write, 45);
    }
  }
  write();
}

/* ---- Mobile menu ---- */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const button = document.getElementById("menuButton");
  if (!toggle || !button) return;

  function setOpen(open) {
    toggle.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  button.addEventListener("click", () => setOpen(!toggle.classList.contains("open")));

  document.querySelectorAll("#menu-content a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.classList.contains("open")) {
      setOpen(false);
      button.focus();
    }
  });
}

/* ---- Sticky header shadow ---- */
const desktopHeader = document.getElementById("desktop");
if (desktopHeader) {
  window.addEventListener("scroll", () => {
    desktopHeader.classList.toggle("scrolled", window.scrollY > 10);
  }, { passive: true });
}

/* ---- Scroll reveal (IntersectionObserver) ---- */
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
        }
      });
    },
    // Trigger when at least 12% of the element is visible and 40px past viewport edge
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  targets.forEach((el) => observer.observe(el));
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  typeWriter("type-name", "INFRAESTRUTURA • AUTOMAÇÃO • OBSERVABILIDADE");
  initMobileMenu();
  initReveal();
});
