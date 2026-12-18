// DG Services — interactions du site
(() => {
  const WHATSAPP = "243816323651";
  const EMAIL = "dgservices96@gmail.com";

  // Année du pied de page
  document.getElementById("year").textContent = new Date().getFullYear();

  // En-tête : ombre au défilement
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Menu mobile
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Lien actif selon la section visible
  const links = [...nav.querySelectorAll('a[href^="#"]:not(.btn)')];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  // Apparition au défilement
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); reveal.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    reveal.observe(el);
  });

  // Formulaire : envoi par WhatsApp ou e-mail (pas de serveur requis)
  const form = document.getElementById("contactForm");
  const error = document.getElementById("formError");
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const channel = ev.submitter?.dataset.channel || "whatsapp";
    const data = Object.fromEntries(new FormData(form));
    const required = ["nom", "tel", "message"];
    let ok = true;
    required.forEach((name) => {
      const field = form.elements[name];
      const valid = field.value.trim() !== "";
      field.classList.toggle("is-invalid", !valid);
      if (!valid) ok = false;
    });
    error.hidden = ok;
    if (!ok) return;

    const text =
      `Bonjour DG Services,\n\n` +
      `Nom : ${data.nom}\nTéléphone : ${data.tel}\nService : ${data.service}\n\n${data.message}`;

    if (channel === "email") {
      const subject = `Demande de devis — ${data.service}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  });
})();
