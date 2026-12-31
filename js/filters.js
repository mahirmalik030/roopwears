/**
 * ==========================================================================
 * ROOP WEARS — PRODUCT FILTERING & SORTING ENGINE (filters.js)
 * Real-time multi-facet filtering, sorting, price range, and chips
 * ==========================================================================
 */

let activeFilters = {
  categories: [],
  subcategories: [],
  sizes: [],
  colors: [],
  styles: [],
  search: '',
  minPrice: 0,
  maxPrice: 15000,
  inStockOnly: false,
  sort: 'featured'
};

// Initialize filters
function initShopFilters(initialCategory = null) {
  if (initialCategory && initialCategory !== 'All') {
    activeFilters.categories = [initialCategory];
    // Check corresponding box if exists
    const cb = document.querySelector(`input[name="category"][value="${initialCategory}"]`);
    if (cb) cb.checked = true;
  }

  // Setup event listeners for checkboxes
  document.querySelectorAll('input[name="category"]').forEach(el => {
    el.addEventListener('change', (e) => {
      toggleArrayFilter('categories', e.target.value, e.target.checked);
      applyFilters();
    });
  });

  document.querySelectorAll('input[name="subcategory"]').forEach(el => {
    el.addEventListener('change', (e) => {
      toggleArrayFilter('subcategories', e.target.value, e.target.checked);
      applyFilters();
    });
  });

  document.querySelectorAll('input[name="style"]').forEach(el => {
    el.addEventListener('change', (e) => {
      toggleArrayFilter('styles', e.target.value, e.target.checked);
      applyFilters();
    });
  });

  document.querySelectorAll('.size-chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const size = btn.getAttribute('data-size');
      btn.classList.toggle('active');
      toggleArrayFilter('sizes', size, btn.classList.contains('active'));
      applyFilters();
    });
  });

  document.querySelectorAll('.color-swatch-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const color = btn.getAttribute('data-color');
      btn.classList.toggle('active');
      toggleArrayFilter('colors', color, btn.classList.contains('active'));
      applyFilters();
    });
  });

  const stockCb = document.getElementById('filter-in-stock');
  if (stockCb) {
    stockCb.addEventListener('change', (e) => {
      activeFilters.inStockOnly = e.target.checked;
      applyFilters();
    });
  }

  // Price range inputs
  const minPriceInput = document.getElementById('price-min');
  const maxPriceInput = document.getElementById('price-max');
  if (minPriceInput && maxPriceInput) {
    minPriceInput.addEventListener('input', (e) => {
      activeFilters.minPrice = Number(e.target.value) || 0;
      applyFilters();
    });
    maxPriceInput.addEventListener('input', (e) => {
      activeFilters.maxPrice = Number(e.target.value) || 15000;
      applyFilters();
    });
  }

  // Sort dropdown
  const sortSelect = document.getElementById('sort-products-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      activeFilters.sort = e.target.value;
      applyFilters();
    });
  }

  // Clear all button
  const clearBtn = document.getElementById('clear-filters-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', resetAllFilters);
  }

  // Initial apply
  applyFilters();
}

function toggleArrayFilter(field, value, isAdd) {
  if (isAdd) {
    if (!activeFilters[field].includes(value)) {
      activeFilters[field].push(value);
    }
  } else {
    activeFilters[field] = activeFilters[field].filter(v => v !== value);
  }
}

function resetAllFilters() {
  activeFilters = {
    categories: [],
    subcategories: [],
    sizes: [],
    colors: [],
    styles: [],
    search: '',
    minPrice: 0,
    maxPrice: 15000,
    inStockOnly: false,
    sort: 'featured'
  };

  // Reset inputs
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.querySelectorAll('.size-chip-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.color-swatch-filter-btn').forEach(b => b.classList.remove('active'));
  
  const minPriceInput = document.getElementById('price-min');
  const maxPriceInput = document.getElementById('price-max');
  if (minPriceInput) minPriceInput.value = 0;
  if (maxPriceInput) maxPriceInput.value = 15000;

  const sortSelect = document.getElementById('sort-products-select');
  if (sortSelect) sortSelect.value = 'featured';

  applyFilters();
}

function applyFilters() {
  let products = getAllProducts();

  // 1. Filter by category
  if (activeFilters.categories.length > 0) {
    products = products.filter(p => activeFilters.categories.includes(p.category));
  }

  // 2. Filter by subcategory
  if (activeFilters.subcategories.length > 0) {
    products = products.filter(p => activeFilters.subcategories.includes(p.subcategory));
  }

  // 3. Filter by size
  if (activeFilters.sizes.length > 0) {
    products = products.filter(p => 
      p.sizes.some(s => activeFilters.sizes.includes(s))
    );
  }

  // 4. Filter by color
  if (activeFilters.colors.length > 0) {
    products = products.filter(p => 
      p.colors.some(c => activeFilters.colors.includes(c.name))
    );
  }

  // 5. Filter by style
  if (activeFilters.styles.length > 0) {
    products = products.filter(p => activeFilters.styles.includes(p.style));
  }

  // 5b. Filter by keyword query (e.g. ?q=Embroidered, ?q=Silk, ?q=Velvet)
  if (activeFilters.search) {
    const q = activeFilters.search.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q) ||
      p.style.toLowerCase().includes(q)
    );
  }

  // 6. Filter by price
  products = products.filter(p => p.price >= activeFilters.minPrice && p.price <= activeFilters.maxPrice);

  // 7. Filter in stock
  if (activeFilters.inStockOnly) {
    products = products.filter(p => p.inStock);
  }

  // 8. Sorting
  switch (activeFilters.sort) {
    case 'newest':
      products.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
      break;
    case 'price-low':
      products.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      products.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      products.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'rating':
      products.sort((a, b) => b.rating - a.rating);
      break;
    case 'featured':
    default:
      products.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
      break;
  }

  renderProductGrid(products);
  renderActiveFilterChips();
  updateResultCount(products.length);
}

function renderProductGrid(products) {
  const grid = document.getElementById('shop-product-grid');
  const emptyState = document.getElementById('shop-empty-state');
  if (!grid) return;

  if (products.length === 0) {
    grid.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';
  grid.innerHTML = products.map(p => createProductCardHTML(p)).join('');
}

function renderActiveFilterChips() {
  const container = document.getElementById('active-chips-container');
  if (!container) return;

  let chipsHTML = '';

  activeFilters.categories.forEach(cat => {
    chipsHTML += createChipHTML(cat, () => {
      activeFilters.categories = activeFilters.categories.filter(c => c !== cat);
      const cb = document.querySelector(`input[name="category"][value="${cat}"]`);
      if (cb) cb.checked = false;
      applyFilters();
    });
  });

  activeFilters.subcategories.forEach(sub => {
    chipsHTML += createChipHTML(sub, () => {
      activeFilters.subcategories = activeFilters.subcategories.filter(s => s !== sub);
      const cb = document.querySelector(`input[name="subcategory"][value="${sub}"]`);
      if (cb) cb.checked = false;
      applyFilters();
    });
  });

  activeFilters.styles.forEach(style => {
    chipsHTML += createChipHTML(style, () => {
      activeFilters.styles = activeFilters.styles.filter(s => s !== style);
      const cb = document.querySelector(`input[name="style"][value="${style}"]`);
      if (cb) cb.checked = false;
      applyFilters();
    });
  });

  if (activeFilters.search) {
    const searchLabel = activeFilters.search;
    chipsHTML += createChipHTML(searchLabel, () => {
      activeFilters.search = '';
      applyFilters();
    });
  }

  activeFilters.sizes.forEach(sz => {
    chipsHTML += createChipHTML(`Size: ${sz}`, () => {
      activeFilters.sizes = activeFilters.sizes.filter(s => s !== sz);
      const btn = document.querySelector(`.size-chip-btn[data-size="${sz}"]`);
      if (btn) btn.classList.remove('active');
      applyFilters();
    });
  });

  activeFilters.colors.forEach(col => {
    chipsHTML += createChipHTML(`Color: ${col}`, () => {
      activeFilters.colors = activeFilters.colors.filter(c => c !== col);
      const btn = document.querySelector(`.color-swatch-filter-btn[data-color="${col}"]`);
      if (btn) btn.classList.remove('active');
      applyFilters();
    });
  });

  if (activeFilters.minPrice > 0 || activeFilters.maxPrice < 15000) {
    chipsHTML += createChipHTML(`PKR ${activeFilters.minPrice} - ${activeFilters.maxPrice}`, () => {
      activeFilters.minPrice = 0;
      activeFilters.maxPrice = 15000;
      const minInput = document.getElementById('price-min');
      const maxInput = document.getElementById('price-max');
      if (minInput) minInput.value = 0;
      if (maxInput) maxInput.value = 15000;
      applyFilters();
    });
  }

  container.innerHTML = chipsHTML;
}

function createChipHTML(label, onClick) {
  const id = 'chip_' + Math.random().toString(36).substr(2, 9);
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', onClick);
  }, 0);

  return `
    <span class="filter-chip">
      ${label}
      <span class="filter-chip-remove" id="${id}">&times;</span>
    </span>
  `;
}

function updateResultCount(count) {
  const countEl = document.getElementById('product-count-label');
  if (countEl) {
    countEl.textContent = `Showing ${count} ${count === 1 ? 'product' : 'products'}`;
  }
}

// Mobile Filter Drawer Toggle
function toggleFilterDrawer(open) {
  const sidebar = document.querySelector('.shop-sidebar');
  const backdrop = document.getElementById('filter-drawer-backdrop');
  if (!sidebar) return;

  if (open) {
    sidebar.classList.add('mobile-open');
    if (backdrop) backdrop.classList.add('active');
    document.body.classList.add('modal-open');
  } else {
    sidebar.classList.remove('mobile-open');
    if (backdrop) backdrop.classList.remove('active');
    document.body.classList.remove('modal-open');
  }
}
