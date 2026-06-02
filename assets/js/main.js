(() => {
  const html = document.documentElement;
  html.classList.remove("no-js");
  html.classList.add("js");

  const header = document.querySelector("[data-header]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const menuUse = navToggle?.querySelector("use");

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  const closeMenu = () => {
    if (!header || !navToggle || !navMenu || !menuUse) return;
    document.body.classList.remove("nav-open");
    header.classList.remove("menu-open");
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    menuUse.setAttribute("href", "assets/img/icons.svg#icon-menu");
  };

  if (navToggle && navMenu && menuUse) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      document.body.classList.toggle("nav-open", isOpen);
      header?.classList.toggle("menu-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuUse.setAttribute("href", isOpen ? "assets/img/icons.svg#icon-x" : "assets/img/icons.svg#icon-menu");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  window.addEventListener("scroll", setHeaderState, { passive: true });
  setHeaderState();

  document.querySelectorAll("[data-stagger]").forEach((group) => {
    group.querySelectorAll(".reveal").forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${Math.min(index * 45, 180)}ms`);
    });
  });

  const revealHashTarget = () => {
    if (!window.location.hash) return;
    const target = document.querySelector(window.location.hash);
    if (!target) return;
    target.classList.add("is-visible");
    target.closest("section")?.querySelectorAll(".reveal").forEach((item) => {
      item.classList.add("is-visible");
    });
    window.setTimeout(() => {
      target.scrollIntoView({ block: "start" });
    }, 80);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
  } else {
    document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
  }

  revealHashTarget();
  window.addEventListener("load", revealHashTarget);
  window.addEventListener("hashchange", revealHashTarget);

  document.querySelectorAll("[data-mailto-form]").forEach((form) => {
    const status = form.querySelector("[data-form-status]");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const service = String(formData.get("service") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !email || !message) {
        if (status) status.textContent = "Please complete your name, email and project details.";
        return;
      }

      const recipient = form.getAttribute("data-mailto") || "Alaniz@lrenovationservices.co.uk";
      const subject = encodeURIComponent(`Website quote request from ${name}`);
      const body = encodeURIComponent([
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Service: ${service || "Not selected"}`,
        "",
        "Project details:",
        message
      ].join("\n"));

      if (status) status.textContent = "Opening your email app with the quote request.";
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  });
})();
