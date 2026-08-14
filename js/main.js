/* main.js — navbar, mobile menu, scroll animations, contact form */
import { initProducts, initGallery, initLightbox } from './gallery.js';
import { machines } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initSmoothScroll();
  renderMachines();
  initProducts();
  initGallery();
  initLightbox();
  initContactForm();
});

/* ── Navbar ──────────────────────────────────────────────── */
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Mobile Menu ─────────────────────────────────────────── */
function initMobileMenu() {
  const btn    = document.getElementById('hamburger');
  const menu   = document.getElementById('mobile-menu');
  const links  = menu?.querySelectorAll('a');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  links?.forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ── Scroll Animations ───────────────────────────────────── */
function initScrollAnimations() {
  const els = document.querySelectorAll('[data-animate]');
  if (!els.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => obs.observe(el));
}

/* ── Smooth Scroll ───────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ── Render Machines ─────────────────────────────────────── */
function renderMachines() {
  const grid = document.getElementById('machines-grid');
  if (!grid) return;

  machines.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'machine-card';
    card.dataset.animate = 'fade-up';
    card.dataset.delay = String(Math.min(i * 100, 600));
    card.innerHTML = `
      <div class="machine-card-img-wrap">
        <img src="${m.image}" alt="${m.name}" loading="lazy">
        <span class="machine-card-badge">${m.category}</span>
      </div>
      <div class="machine-card-body">
        <h3>${m.name}</h3>
        <p class="machine-card-tagline">${m.tagline}</p>
        <p>${m.description}</p>
      </div>`;
    grid.appendChild(card);
  });

  /* Trigger observer on newly added elements */
  initScrollAnimations();
}

/* ── Contact Form ────────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = form.querySelector('#cf-name').value.trim();
    const phone   = form.querySelector('#cf-phone').value.trim();
    const message = form.querySelector('#cf-message').value.trim();

    if (!name || !message) {
      showFormStatus('Please fill in your name and message.', 'error');
      return;
    }

    const body = `Name: ${name}\nPhone: ${phone}\n\nMessage:\n${message}`;
    const mailto = `mailto:exportsoriental87@gmail.com?subject=Enquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    showFormStatus('Opening your email client…', 'success');
  });
}

function showFormStatus(msg, type) {
  let el = document.getElementById('form-status');
  if (!el) {
    el = document.createElement('p');
    el.id = 'form-status';
    el.style.cssText = 'font-size:.85rem;margin-top:.75rem;';
    document.getElementById('contact-form')?.appendChild(el);
  }
  el.textContent = msg;
  el.style.color = type === 'error' ? '#e05a5a' : 'var(--gold)';
}
