/**
 * ==========================================================================
 * ROOP WEARS — GLOBAL APPLICATION LOGIC (main.js)
 * Announcement slider, header, mobile drawer, search, modals, toasts, forms
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initAnnouncementBar();
  initStickyHeader();
  initMobileDrawer();
  initSearchOverlay();
  initScrollToTop();
  initNewsletterForms();
  initEscapeKeyHandler();
});

/* --------------------------------------------------------------------------
   ANNOUNCEMENT BAR ROTATOR
   -------------------------------------------------------------------------- */
function initAnnouncementBar() {
  const slides = document.querySelectorAll('.announcement-slide');
  if (slides.length <= 1) return;

  let currentIndex = 0;
  setInterval(() => {
    slides[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add('active');
  }, 4000);
}

/* --------------------------------------------------------------------------
   STICKY HEADER SCROLL LISTENER
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close-btn');

  if (hamburgerBtn && drawer) {
    hamburgerBtn.addEventListener('click', openMobileDrawer);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMobileDrawer);
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeMobileDrawer);
  }

  // Drawer Tabs (Menu vs Categories)
  const tabs = document.querySelectorAll('.drawer-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPane = tab.getAttribute('data-tab');
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      document.querySelectorAll('.drawer-tab-pane').forEach(p => {
        p.classList.remove('active');
      });
      const activePane = document.getElementById(`drawer-pane-${targetPane}`);
      if (activePane) activePane.classList.add('active');
    });
  });

  // Drawer Accordions (+/- indicators)
  document.querySelectorAll('.drawer-accordion-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = btn.closest('.drawer-menu-item');
      const submenu = parent.querySelector('.drawer-submenu');
      const icon = btn.querySelector('.drawer-acc-icon');

      if (submenu) {
        const isOpen = submenu.classList.contains('open');
        submenu.classList.toggle('open', !isOpen);
        if (icon) icon.textContent = isOpen ? '+' : '−';
      }
    });
  });
}

function openMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (drawer) drawer.classList.add('active');
  if (backdrop) backdrop.classList.add('active');
  document.body.classList.add('menu-open');
}

function closeMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (drawer) drawer.classList.remove('active');
  if (backdrop) backdrop.classList.remove('active');
  document.body.classList.remove('menu-open');
}

/* --------------------------------------------------------------------------
   SEARCH OVERLAY & LIVE SEARCH
   -------------------------------------------------------------------------- */
function initSearchOverlay() {
  const toggleBtns = document.querySelectorAll('.search-toggle-btn');
  const modal = document.getElementById('search-modal');
  const closeBtn = document.getElementById('search-close-btn');
  const searchInput = document.getElementById('site-search-input');
  const clearBtn = document.getElementById('search-clear-btn');
  const resultsContainer = document.getElementById('search-results-list');
  const tagButtons = document.querySelectorAll('.search-tag-btn');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openSearchModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeSearchModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeSearchModal();
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      if (resultsContainer) resultsContainer.innerHTML = '';
      searchInput.focus();
    });
  }

  // Instant tags fill
  tagButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const term = btn.textContent.trim();
      if (searchInput) {
        searchInput.value = term;
        performLiveSearch(term);
      }
    });
  });

  // Live input filter
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim();
      performLiveSearch(query);
    });
  }
}

function openSearchModal() {
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('site-search-input');
  if (modal) {
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    setTimeout(() => {
      if (input) input.focus();
    }, 100);
  }
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }
}

function performLiveSearch(query) {
  const container = document.getElementById('search-results-list');
  if (!container) return;

  if (!query || query.length < 2) {
    container.innerHTML = '';
    return;
  }

  const q = query.toLowerCase();
  const matches = getAllProducts().filter(p => 
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.subcategory.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.style.toLowerCase().includes(q)
  ).slice(0, 6);

  if (matches.length === 0) {
    container.innerHTML = `
      <div style="grid-column: span 2; padding: 24px; text-align: center; color: var(--color-taupe);">
        No styles found matching "${query}". Try searching "linen", "co-ord", "blazer", or "lawn".
      </div>
    `;
    return;
  }

  container.innerHTML = matches.map(p => `
    <a href="product.html?id=${p.id}" class="search-result-item" onclick="closeSearchModal()">
      <img src="${p.images[0]}" alt="${p.name}" class="search-result-thumb">
      <div>
        <h5 class="search-result-title">${p.name}</h5>
        <div class="search-result-price">${formatPricePKR(p.price)}</div>
        <small style="font-size: 0.72rem; color: var(--color-taupe);">${p.category}</small>
      </div>
    </a>
  `).join('');
}

/* --------------------------------------------------------------------------
   QUICK VIEW MODAL
   -------------------------------------------------------------------------- */
let quickViewProduct = null;
let quickViewSelectedSize = null;

function openQuickView(productId, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  quickViewProduct = getProductById(productId);
  if (!quickViewProduct) return;

  const modal = document.getElementById('quick-view-modal');
  if (!modal) return;

  quickViewSelectedSize = quickViewProduct.sizes[0] || 'Standard';

  document.getElementById('qv-img').src = quickViewProduct.images[0];
  document.getElementById('qv-title').textContent = quickViewProduct.name;
  document.getElementById('qv-category').textContent = `${quickViewProduct.category} / ${quickViewProduct.subcategory}`;
  document.getElementById('qv-price').textContent = formatPricePKR(quickViewProduct.price);
  document.getElementById('qv-desc').textContent = quickViewProduct.description;
  document.getElementById('qv-view-detail-btn').href = `product.html?id=${quickViewProduct.id}`;

  // Sizes
  const sizesContainer = document.getElementById('qv-sizes');
  if (sizesContainer) {
    sizesContainer.innerHTML = quickViewProduct.sizes.map((sz, idx) => `
      <button class="pdetail-size-btn ${idx === 0 ? 'selected' : ''}" onclick="selectQuickViewSize('${sz}', this)">
        ${sz}
      </button>
    `).join('');
  }

  modal.classList.add('active');
  document.body.classList.add('modal-open');
}

function selectQuickViewSize(sz, btn) {
  quickViewSelectedSize = sz;
  document.querySelectorAll('#qv-sizes .pdetail-size-btn').forEach(b => b.classList.remove('selected'));
  if (btn) btn.classList.add('selected');
}

function addQuickViewToCart() {}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }
}

/* --------------------------------------------------------------------------
   TOAST NOTIFICATION COMPONENT
   -------------------------------------------------------------------------- */
function showToast(message, actionUrl = null, actionText = null) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';

  let actionHTML = '';
  if (actionUrl && actionText) {
    actionHTML = `<a href="${actionUrl}" class="toast-link">${actionText}</a>`;
  }

  toast.innerHTML = `
    <span>${message}</span>
    ${actionHTML}
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* --------------------------------------------------------------------------
   SCROLL TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initScrollToTop() {
  const btn = document.getElementById('scroll-top-btn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   NEWSLETTER SUBSCRIPTION FORMS
   -------------------------------------------------------------------------- */
function initNewsletterForms() {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      const status = form.parentElement.querySelector('.newsletter-status');

      if (!input || !input.value || !validateEmail(input.value)) {
        if (status) {
          status.textContent = 'Please enter a valid email address.';
          status.className = 'newsletter-status error';
        }
        return;
      }

      if (status) {
        status.textContent = 'Thank you for subscribing to ROOP WEARS updates! (Frontend demonstration)';
        status.className = 'newsletter-status success';
        input.value = '';
      }
    });
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* --------------------------------------------------------------------------
   ESCAPE KEY LISTENER
   -------------------------------------------------------------------------- */
function initEscapeKeyHandler() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileDrawer();
      closeSearchModal();
      closeQuickView();
      if (typeof closeLightbox === 'function') closeLightbox();
      if (typeof closeSizeGuideModal === 'function') closeSizeGuideModal();
      if (typeof closeCheckoutDemo === 'function') closeCheckoutDemo();
    }
  });
}
