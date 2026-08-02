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

const form = document.querySelector('#quote-form');
const formStatus = form.querySelector('.form-status');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Solicitud de evaluación - ${data.get('company')}`);
  const body = encodeURIComponent([
    `Nombre: ${data.get('name')}`,
    `Empresa: ${data.get('company')}`,
    `Correo: ${data.get('email')}`,
    `Teléfono: ${data.get('phone')}`,
    `Marca o modelo: ${data.get('model') || 'No indicado'}`,
    `Componente: ${data.get('component') || 'No indicado'}`,
    '',
    data.get('message'),
    '',
    'Nota: adjunte las fotografías manualmente a este correo.'
  ].join('\n'));
  formStatus.textContent = 'Abriremos su aplicación de correo para completar el envío y adjuntar las fotografías.';
  window.location.href = `mailto:dmolivar@mims-chile.com?subject=${subject}&body=${body}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();
