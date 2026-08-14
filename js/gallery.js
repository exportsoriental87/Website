/* gallery.js — renders products, gallery grid, lightbox */
import { products, galleryImages } from './data.js';

/* ── Products ────────────────────────────────────────────── */
export function initProducts() {
  const grid = document.getElementById('products-grid');
  const tabs = document.querySelectorAll('[data-product-filter]');
  if (!grid) return;

  let activeFilter = 'All';

  function render() {
    grid.innerHTML = '';
    const filtered = activeFilter === 'All'
      ? products
      : products.filter(p => p.category === activeFilter);

    filtered.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.dataset.animate = 'scale-in';
      card.dataset.delay = String(Math.min(i * 100, 500));
      card.innerHTML = `
        <div class="product-card-img">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="product-card-overlay">
            <div class="product-card-overlay-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
              </svg>
            </div>
          </div>
          <span class="product-card-category">${p.category}</span>
        </div>
        <div class="product-card-info">
          <h4>${p.name}</h4>
          <p class="product-card-finish">${p.finish} Finish</p>
        </div>`;
      card.addEventListener('click', () => openProductLightbox(i, filtered));
      grid.appendChild(card);
    });

    /* Re-trigger scroll animations for new cards */
    setTimeout(() => {
      grid.querySelectorAll('[data-animate]').forEach(el => {
        el.classList.add('is-visible');
      });
    }, 50);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activeFilter = tab.dataset.productFilter;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      render();
    });
  });

  render();
}

/* ── Product lightbox ────────────────────────────────────── */
function openProductLightbox(index, list) {
  const imgs = list.map(p => ({ src: p.image, caption: p.name + ' — ' + p.finish + ' Finish' }));
  openLightbox(imgs, index);
}

/* ── Factory Gallery ─────────────────────────────────────── */
export function initGallery() {
  const grid = document.getElementById('gallery-grid');
  const tabs = document.querySelectorAll('[data-gallery-filter]');
  if (!grid) return;

  let activeFilter = 'All';

  function render() {
    grid.innerHTML = '';
    const filtered = activeFilter === 'All'
      ? galleryImages
      : galleryImages.filter(g => g.category === activeFilter);

    filtered.forEach((img, i) => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      item.innerHTML = `
        <img src="${img.src}" alt="${img.caption}" loading="lazy">
        <div class="gallery-item-overlay">
          <span class="gallery-item-caption">${img.caption}</span>
        </div>`;
      item.addEventListener('click', () => {
        const allImgs = filtered.map(g => ({ src: g.src, caption: g.caption }));
        openLightbox(allImgs, i);
      });
      grid.appendChild(item);
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activeFilter = tab.dataset.galleryFilter;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      render();
    });
  });

  render();
}

/* ── Lightbox ────────────────────────────────────────────── */
let lightboxItems = [];
let lightboxIndex = 0;

const lightboxEl  = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCap = document.getElementById('lightbox-caption');
const lightboxCtr = document.getElementById('lightbox-counter');

function openLightbox(items, index) {
  lightboxItems = items;
  lightboxIndex = index;
  updateLightbox();
  if (lightboxEl) lightboxEl.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (lightboxEl) lightboxEl.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const item = lightboxItems[lightboxIndex];
  if (!item || !lightboxImg) return;
  lightboxImg.style.opacity = '0';
  lightboxImg.style.transition = 'opacity 0.2s ease';
  setTimeout(() => {
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || '';
    lightboxImg.onload = () => { lightboxImg.style.opacity = '1'; };
    if (lightboxCap) lightboxCap.textContent = item.caption || '';
    if (lightboxCtr) lightboxCtr.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
  }, 150);
}

export function initLightbox() {
  if (!lightboxEl) return;

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  });
  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    updateLightbox();
  });

  lightboxEl.addEventListener('click', e => {
    if (e.target === lightboxEl) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lightboxEl.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      updateLightbox();
    }
    if (e.key === 'ArrowRight') {
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      updateLightbox();
    }
  });

  /* Touch swipe */
  let touchStartX = 0;
  lightboxEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lightboxEl.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) {
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    } else {
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    }
    updateLightbox();
  });
}
