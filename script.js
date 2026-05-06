const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function setYear() {
  const el = qs("[data-year]");
  if (el) el.textContent = String(new Date().getFullYear());
}

function initLoader() {
  const loader = qs("[data-loader]");
  if (!loader) return;

  // Ensure at least a brief premium feel (but don't block too long).
  const minVisibleMs = 450;
  const start = performance.now();

  window.addEventListener("load", () => {
    const elapsed = performance.now() - start;
    const remaining = Math.max(0, minVisibleMs - elapsed);
    window.setTimeout(() => loader.classList.add("is-hidden"), remaining);
  });
}

function initNav() {
  const toggle = qs("[data-nav-toggle]");
  const menu = qs("[data-nav-menu]");
  const header = qs("[data-elevate]");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    const open = !menu.classList.contains("is-open");
    setOpen(open);
  });

  // Close on link click (mobile)
  qsa("a[href^='#']", menu).forEach((a) => {
    a.addEventListener("click", () => setOpen(false));
  });

  // Close on Escape
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  // Header elevation on scroll
  const onScroll = () => {
    const elevated = window.scrollY > 10;
    header?.classList.toggle("is-elevated", elevated);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initRevealOnScroll() {
  const items = qsa(".reveal");
  if (!items.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => io.observe(el));
}

function initToTop() {
  const btn = qs("[data-to-top]");
  if (!btn) return;

  const setVisible = () => {
    btn.classList.toggle("is-visible", window.scrollY > 500);
  };

  window.addEventListener("scroll", setVisible, { passive: true });
  setVisible();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initContactForm() {
  const form = qs("[data-contact-form]");
  const status = qs("[data-form-status]");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Demo behavior (no backend). This keeps it "working" while staying static-only.
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill out all fields.";
      status.style.color = "rgba(255,255,255,0.76)";
      return;
    }

    status.textContent = "Thanks! Your message has been queued. We’ll reach out shortly.";
    status.style.color = "rgba(44,255,155,0.92)";
    form.reset();
  });
}

setYear();
initLoader();
initNav();
initRevealOnScroll();
initToTop();
initContactForm();

