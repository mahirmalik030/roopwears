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
  initFloatingWhatsApp();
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

  // Sync the main mobile drawer Menu tab across subpages to match desktop 1:1
  const menuPane = document.getElementById('drawer-pane-menu');
  if (menuPane && !menuPane.querySelector('.drawer-sub-item')) {
    menuPane.innerHTML = `
      <ul class="drawer-menu-list">
        <li class="drawer-menu-item"><a href="index.html" class="drawer-menu-link">Home</a></li>
        <li class="drawer-menu-item">
          <a href="shop.html" class="drawer-menu-link drawer-accordion-btn">
            Shop <span class="drawer-acc-icon">+</span>
          </a>
          <ul class="drawer-submenu">
            <li class="drawer-sub-item">
              <a href="#" class="drawer-submenu-link drawer-accordion-btn">
                Eastern Wear <span class="drawer-acc-icon">+</span>
              </a>
              <ul class="drawer-submenu">
                <li><a href="eastern-wear.html?sub=Ready%20to%20Wear">Ready to Wear</a></li>
                <li><a href="shop.html?q=2-Piece">Solids (2pc)</a></li>
                <li><a href="shop.html?q=Printed">Printed</a></li>
                <li><a href="shop.html?q=Silk">Silk (3pc)</a></li>
                <li><a href="shop.html?q=Luxury">Luxury Pret</a></li>
                <li><a href="shop.html?q=Velvet">Velvet</a></li>
              </ul>
            </li>
            <li class="drawer-sub-item">
              <a href="#" class="drawer-submenu-link drawer-accordion-btn">
                Co-ords <span class="drawer-acc-icon">+</span>
              </a>
              <ul class="drawer-submenu">
                <li><a href="co-ords.html">Solids</a></li>
                <li><a href="co-ords.html">Long</a></li>
                <li><a href="co-ords.html">Short</a></li>
              </ul>
            </li>
            <li class="drawer-sub-item">
              <a href="#" class="drawer-submenu-link drawer-accordion-btn">
                Western Wear <span class="drawer-acc-icon">+</span>
              </a>
              <ul class="drawer-submenu">
                <li><a href="eastern-wear.html?sub=Kurtis">Short Kurtis</a></li>
                <li><a href="western-wear.html?sub=Shirts">Button Down Shirts</a></li>
                <li><a href="western-wear.html?sub=Dresses">Dresses</a></li>
              </ul>
            </li>
            <li class="drawer-sub-item">
              <a href="#" class="drawer-submenu-link drawer-accordion-btn">
                Special Curations <span class="drawer-acc-icon">+</span>
              </a>
              <ul class="drawer-submenu">
                <li><a href="new-arrivals.html">New Arrivals</a></li>
                <li><a href="exclusive.html">ROOP Exclusive</a></li>
                <li><a href="customized-outfits.html">Custom Outfits</a></li>
                <li><a href="sale.html" style="color: var(--color-burgundy);">Sale & Clearance</a></li>
              </ul>
            </li>
          </ul>
        </li>
        <li class="drawer-menu-item">
          <a href="collections.html" class="drawer-menu-link drawer-accordion-btn">
            Collections <span class="drawer-acc-icon">+</span>
          </a>
          <ul class="drawer-submenu">
            <li class="drawer-sub-item">
              <a href="#" class="drawer-submenu-link drawer-accordion-btn">
                The Edits <span class="drawer-acc-icon">+</span>
              </a>
              <ul class="drawer-submenu">
                <li><a href="collections.html#everyday">Everyday Edit</a></li>
                <li><a href="collections.html#western">The Western Collection</a></li>
                <li><a href="collections.html#coords">Co-ord Essentials</a></li>
                <li><a href="collections.html#minimal">Minimal Lookbook</a></li>
              </ul>
            </li>
            <li class="drawer-sub-item">
              <a href="#" class="drawer-submenu-link drawer-accordion-btn">
                Occasion Wear <span class="drawer-acc-icon">+</span>
              </a>
              <ul class="drawer-submenu">
                <li><a href="exclusive.html">ROOP Exclusive</a></li>
                <li><a href="eastern-wear.html?sub=Formals">Festive & Velvet</a></li>
                <li><a href="customized-outfits.html">Pinterest Lookbook</a></li>
                <li><a href="western-wear.html?sub=Dresses">Evening Silhouettes</a></li>
              </ul>
            </li>
            <li class="drawer-sub-item">
              <a href="#" class="drawer-submenu-link drawer-accordion-btn">
                By Lifestyle <span class="drawer-acc-icon">+</span>
              </a>
              <ul class="drawer-submenu">
                <li><a href="shop.html?style=Casual">University Casuals</a></li>
                <li><a href="shop.html?style=Formal">Workwear & Office</a></li>
                <li><a href="shop.html?style=Modest">Modest Silhouettes</a></li>
                <li><a href="shop.html?style=Party%20Wear">Festive Dinners</a></li>
              </ul>
            </li>
            <li class="drawer-sub-item">
              <a href="#" class="drawer-submenu-link drawer-accordion-btn">
                Client Favorites <span class="drawer-acc-icon">+</span>
              </a>
              <ul class="drawer-submenu">
                <li><a href="shop.html?sort=rating">Top Rated Styles</a></li>
                <li><a href="shop.html?sort=featured">Best Sellers</a></li>
                <li><a href="reviews.html">Client Reviews</a></li>
              </ul>
            </li>
            <li class="drawer-sub-item">
              <a href="#" class="drawer-submenu-link drawer-accordion-btn">
                Tailoring <span class="drawer-acc-icon">+</span>
              </a>
              <ul class="drawer-submenu">
                <li><a href="customized-outfits.html">Custom Outfits</a></li>
                <li><a href="size-guide.html">Size Guide</a></li>
                <li><a href="contact.html">Bespoke Inquiry</a></li>
              </ul>
            </li>
          </ul>
        </li>
        <li class="drawer-menu-item"><a href="about.html" class="drawer-menu-link">About Us</a></li>
        <li class="drawer-menu-item"><a href="contact.html" class="drawer-menu-link">Contact</a></li>
      </ul>
    `;
  }

  // Ensure the Categories tab pane exists on subpages that omit it
  if (drawer && !document.getElementById('drawer-pane-categories')) {
    const categoriesPane = document.createElement('div');
    categoriesPane.className = 'drawer-tab-pane';
    categoriesPane.id = 'drawer-pane-categories';
    categoriesPane.innerHTML = `
      <ul class="drawer-menu-list">
        <li class="drawer-menu-item"><a href="eastern-wear.html?sub=Ready%20to%20Wear" class="drawer-menu-link">Ready to Wear</a></li>
        <li class="drawer-menu-item"><a href="shop.html?q=Embroidered" class="drawer-menu-link">Embroidered</a></li>
        <li class="drawer-menu-item"><a href="shop.html?q=Printed" class="drawer-menu-link">Printed</a></li>
        <li class="drawer-menu-item"><a href="shop.html?q=Silk" class="drawer-menu-link">Silk</a></li>
        <li class="drawer-menu-item"><a href="eastern-wear.html?sub=Kurtis" class="drawer-menu-link">Kurtis</a></li>
        <li class="drawer-menu-item"><a href="shop.html?q=Velvet" class="drawer-menu-link">Velvet</a></li>
        <li class="drawer-menu-item"><a href="shop.html?q=Luxury" class="drawer-menu-link">Luxury Pret</a></li>
        <li class="drawer-menu-item"><a href="co-ords.html" class="drawer-menu-link">Co-Ord Sets</a></li>
        <li class="drawer-menu-item"><a href="shop.html?q=Summer" class="drawer-menu-link">Summer</a></li>
        <li class="drawer-menu-item"><a href="shop.html?q=Winter" class="drawer-menu-link">Winter</a></li>
        <li class="drawer-menu-item">
          <a href="#" class="drawer-menu-link drawer-accordion-btn">
            Western Wear <span class="drawer-acc-icon">+</span>
          </a>
          <ul class="drawer-submenu">
            <li><a href="western-wear.html?sub=Shirts">Shirts & Tops</a></li>
            <li><a href="western-wear.html?sub=Trousers">Trousers</a></li>
            <li><a href="western-wear.html?sub=Dresses">Dresses</a></li>
            <li><a href="western-wear.html?sub=Blazers">Blazers</a></li>
          </ul>
        </li>
        <li class="drawer-menu-item">
          <a href="#" class="drawer-menu-link drawer-accordion-btn">
            Eastern Wear <span class="drawer-acc-icon">+</span>
          </a>
          <ul class="drawer-submenu">
            <li><a href="eastern-wear.html?sub=Ready%20to%20Wear">Ready to Wear</a></li>
            <li><a href="eastern-wear.html?sub=Unstitched">Unstitched</a></li>
            <li><a href="eastern-wear.html?sub=Kurtis">Kurtis</a></li>
            <li><a href="eastern-wear.html?sub=Silk">Silk & Velvet</a></li>
          </ul>
        </li>
        <li class="drawer-menu-item">
          <a href="#" class="drawer-menu-link drawer-accordion-btn">
            Co-ords <span class="drawer-acc-icon">+</span>
          </a>
          <ul class="drawer-submenu">
            <li><a href="co-ords.html">Linen Matching Sets</a></li>
            <li><a href="co-ords.html">Ribbed Knit Sets</a></li>
            <li><a href="co-ords.html">Satin Two-Pieces</a></li>
          </ul>
        </li>
        <li class="drawer-menu-item"><a href="customized-outfits.html" class="drawer-menu-link">Custom Tailoring</a></li>
      </ul>
    `;
    const menuPane = document.getElementById('drawer-pane-menu');
    if (menuPane && menuPane.parentNode) {
      menuPane.parentNode.insertBefore(categoriesPane, menuPane.nextSibling);
    }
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

  // Drawer Accordions (+/- indicators, supports nested submenus)
  document.querySelectorAll('.drawer-accordion-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = btn.parentElement;
      const submenu = parent ? parent.querySelector(':scope > .drawer-submenu') : null;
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
   FLOATING WHATSAPP SHORTCUT (SITE-WIDE, MATCHES FLOATING INSTAGRAM)
   -------------------------------------------------------------------------- */
function initFloatingWhatsApp() {
  if (document.querySelector('.floating-whatsapp')) return;

  const whatsappLink = document.createElement('a');
  whatsappLink.href = 'https://wa.me/923364466424';
  whatsappLink.target = '_blank';
  whatsappLink.rel = 'noopener noreferrer';
  whatsappLink.className = 'floating-instagram floating-whatsapp';
  whatsappLink.setAttribute('aria-label', 'Chat on WhatsApp');
  whatsappLink.innerHTML = `
    <div class="floating-instagram-icon">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29z"></path>
      </svg>
    </div>
    <span class="floating-instagram-text">Chat on WhatsApp</span>
  `;

  const instagramBtn = document.querySelector('.floating-instagram');
  if (instagramBtn && instagramBtn.parentNode) {
    instagramBtn.parentNode.insertBefore(whatsappLink, instagramBtn);
  } else {
    document.body.appendChild(whatsappLink);
  }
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
