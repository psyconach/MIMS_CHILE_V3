const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.mobile-menu-button');
const nav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];

const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

navToggle.addEventListener('click', () => {
  const open = !nav.classList.contains('is-open');
  nav.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  document.body.classList.toggle('menu-open', open);
});

navLinks.forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Abrir menú');
  document.body.classList.remove('menu-open');
}));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-30% 0px -60% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

const tabs = [...document.querySelectorAll('.case-tab')];
const panels = [...document.querySelectorAll('.case-panel')];
const activateCase = (tab, moveFocus = false) => {
  tabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  });
  panels.forEach((panel) => {
    const active = panel.id === tab.dataset.case;
    panel.hidden = !active;
    panel.classList.toggle('is-active', active);
  });
  if (moveFocus) tab.focus();
};

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateCase(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let targetIndex = index;
    if (event.key === 'ArrowLeft') targetIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'ArrowRight') targetIndex = (index + 1) % tabs.length;
    if (event.key === 'Home') targetIndex = 0;
    if (event.key === 'End') targetIndex = tabs.length - 1;
    activateCase(tabs[targetIndex], true);
  });
});

const whatsappButton = document.querySelector('.whatsapp-fab');
const whatsappPopover = document.querySelector('.contact-popover');
const popoverClose = document.querySelector('.popover-close');
const setPopover = (open) => {
  whatsappPopover.hidden = !open;
  if (open) whatsappPopover.querySelector('a').focus();
};
whatsappButton.addEventListener('click', () => setPopover(whatsappPopover.hidden));
popoverClose.addEventListener('click', () => setPopover(false));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setPopover(false); });

document.querySelector('#year').textContent = new Date().getFullYear();

// Envío del formulario de cotización vía Netlify Forms, sin recargar la página
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("quote-form");
  if (!form) return;

  const status = form.querySelector(".form-status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    status.textContent = "Enviando solicitud...";

    try {
      const formData = new FormData(form);

      const response = await fetch("/", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error(`Error ${response.status}`);

      status.className = "form-status is-success";
      status.textContent = "✓ ¡Solicitud enviada con éxito! Nos pondremos en contacto a la brevedad.";
      form.reset();

      // Asegura que el mensaje sea visible, incluso si el usuario está scrolleado
      status.scrollIntoView({ behavior: "smooth", block: "center" });

    } catch (error) {
      console.error("Error al enviar formulario:", error);
      status.className = "form-status is-error";
      status.textContent = "✕ Hubo un problema al enviar. Por favor, intente nuevamente o contáctenos por WhatsApp.";
      status.scrollIntoView({ behavior: "smooth", block: "center" });

    } finally {
      submitButton.disabled = false;
    }
  });
});