/**
 * Initialize interactive behavior for the portfolio.
 * Functions:
 *  - initPortfolio()
 *  - handleContactSubmit()
 */

function initPortfolio() {
  // populate year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setupNav();
  setupProjectFilters();
  setupContactForm();
  enableSmoothScroll();
}

function setupNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
  // close mobile nav on link click
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('show')));
}

function setupProjectFilters() {
  const grid = document.getElementById('projects-grid');
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  if (!grid || buttons.length === 0) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      filterProjects(grid, filter);
    });
  });
}

function filterProjects(grid, filter) {
  const cards = Array.from(grid.querySelectorAll('.project-card'));
  cards.forEach(card => {
    const type = card.dataset.type || 'all';
    if (filter === 'all' || filter === type) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

function setupContactForm() {
  const form = document.getElementById('contact-form');
  const msg = document.getElementById('form-msg');
  if (!form || !msg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')?.toString().trim();
    const email = data.get('email')?.toString().trim();
    const message = data.get('message')?.toString().trim();

    if (!name || !email || !message) {
      msg.textContent = 'Please complete all fields.';
      return;
    }

    // Simulate sending
    msg.textContent = 'Sending…';
    setTimeout(() => {
      msg.textContent = 'Thank you! Your message was sent!!!.';
      form.reset();
    }, 900);
  });
}

function enableSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initPortfolio);