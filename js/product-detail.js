/**
 * ==========================================================================
 * ROOP WEARS — PRODUCT DETAIL PAGE CONTROLLER (product-detail.js)
 * Manages gallery, zoom lightbox, size/color selection, accordion, and recommendations
 * ==========================================================================
 */

let currentProduct = null;
let currentImageIndex = 0;
let selectedSize = null;
let selectedColor = null;
let quantity = 1;

function initProductDetailPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id') || 'rw-001';
  currentProduct = getProductById(productId);

  if (!currentProduct) {
    currentProduct = getAllProducts()[0];
  }

  // Populate UI
  renderProductDetails();
  renderRelatedProducts();
  setupImageZoom();
}

function renderProductDetails() {
  const p = currentProduct;

  // Title, SKU, Price
  document.title = `${p.name} — ROOP WEARS`;
  const titleEl = document.getElementById('pdetail-title');
  if (titleEl) titleEl.textContent = p.name;

  const skuEl = document.getElementById('pdetail-sku');
  if (skuEl) skuEl.textContent = `SKU: ${p.sku}`;

  const categoryTag = document.getElementById('pdetail-category-tag');
  if (categoryTag) categoryTag.textContent = `${p.category} / ${p.subcategory}`;

  const breadcrumbName = document.getElementById('breadcrumb-product-name');
  if (breadcrumbName) breadcrumbName.textContent = p.name;

  const breadcrumbCat = document.getElementById('breadcrumb-category');
  if (breadcrumbCat) {
    breadcrumbCat.textContent = p.category;
    breadcrumbCat.href = p.category.toLowerCase().includes('western') ? 'western-wear.html' : 'eastern-wear.html';
  }

  // Price
  const priceContainer = document.getElementById('pdetail-price-container');
  if (priceContainer) {
    if (p.isSale && p.originalPrice) {
      priceContainer.innerHTML = `
        <span class="pdetail-price sale">${formatPricePKR(p.price)}</span>
        <span class="pdetail-orig-price">${formatPricePKR(p.originalPrice)}</span>
      `;
    } else {
      priceContainer.innerHTML = `<span class="pdetail-price">${formatPricePKR(p.price)}</span>`;
    }
  }

  // Gallery Thumbnails
  const thumbsContainer = document.getElementById('pdetail-thumbs-container');
  if (thumbsContainer) {
    thumbsContainer.innerHTML = p.images.map((img, idx) => `
      <div class="pdetail-thumb ${idx === 0 ? 'active' : ''}" onclick="switchGalleryImage(${idx})">
        <img src="${img}" alt="${p.name} angle ${idx + 1}">
      </div>
    `).join('');
  }

  // Main Image
  const mainImg = document.getElementById('pdetail-main-img');
  if (mainImg) {
    mainImg.src = p.images[0];
    mainImg.alt = p.name;
  }

  // Colors
  const colorsContainer = document.getElementById('pdetail-colors-container');
  const selectedColorLabel = document.getElementById('selected-color-name');
  if (colorsContainer && p.colors) {
    selectedColor = p.colors[0].name;
    if (selectedColorLabel) selectedColorLabel.textContent = selectedColor;

    colorsContainer.innerHTML = p.colors.map((c, idx) => `
      <button class="color-swatch-filter-btn ${idx === 0 ? 'active' : ''}" 
              data-color="${c.name}" 
              title="${c.name}"
              onclick="selectColor('${c.name}', this)">
        <span class="color-swatch-circle" style="background-color: ${c.hex};"></span>
        <span class="color-swatch-name">${c.name}</span>
      </button>
    `).join('');
  }

  // Sizes
  const sizesContainer = document.getElementById('pdetail-sizes-container');
  if (sizesContainer && p.sizes) {
    selectedSize = null; // Require explicit selection
    sizesContainer.innerHTML = p.sizes.map(sz => `
      <button class="pdetail-size-btn" onclick="selectSize('${sz}', this)">
        ${sz}
      </button>
    `).join('');
  }

  // Specs & Accordion Tabs
  const descEl = document.getElementById('pdetail-description');
  if (descEl) descEl.textContent = p.description;

  const matEl = document.getElementById('pdetail-material');
  if (matEl) matEl.textContent = p.material;

  const fitEl = document.getElementById('pdetail-fit');
  if (fitEl) fitEl.textContent = p.fit;

  const careEl = document.getElementById('pdetail-care');
  if (careEl) careEl.textContent = p.care;

}

function switchGalleryImage(index) {
  if (!currentProduct || !currentProduct.images[index]) return;
  currentImageIndex = index;

  const mainImg = document.getElementById('pdetail-main-img');
  if (mainImg) {
    mainImg.src = currentProduct.images[index];
  }

  document.querySelectorAll('.pdetail-thumb').forEach((thumb, idx) => {
    thumb.classList.toggle('active', idx === index);
  });
}

function nextGalleryImage() {
  if (!currentProduct) return;
  const nextIdx = (currentImageIndex + 1) % currentProduct.images.length;
  switchGalleryImage(nextIdx);
}

function prevGalleryImage() {
  if (!currentProduct) return;
  const prevIdx = (currentImageIndex - 1 + currentProduct.images.length) % currentProduct.images.length;
  switchGalleryImage(prevIdx);
}

function selectSize(size, el) {
  selectedSize = size;
  document.querySelectorAll('.pdetail-size-btn').forEach(btn => btn.classList.remove('selected'));
  if (el) el.classList.add('selected');

  const errorEl = document.getElementById('size-error-msg');
  if (errorEl) errorEl.style.display = 'none';

  const label = document.getElementById('selected-size-label');
  if (label) label.textContent = `: ${size}`;
}

function selectColor(color, el) {
  selectedColor = color;
  document.querySelectorAll('#pdetail-colors-container .color-swatch-filter-btn').forEach(btn => btn.classList.remove('active'));
  if (el) el.classList.add('active');

  const selectedColorLabel = document.getElementById('selected-color-name');
  if (selectedColorLabel) selectedColorLabel.textContent = color;
}

// Obsolete cart/wishlist handlers safely neutralized for catalog showcase
function changeQuantity() {}
function handleAddToCartFromDetail() {}
function handleDetailWishlistToggle() {}
function updateDetailWishlistButton() {}

// Lightbox / Image Zoom
function setupImageZoom() {
  const wrap = document.querySelector('.pdetail-main-img-wrap');
  const img = document.getElementById('pdetail-main-img');
  if (!wrap || !img) return;

  wrap.addEventListener('click', () => {
    openLightbox(img.src);
  });
}

function openLightbox(src) {
  const lightbox = document.getElementById('image-lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  if (lightbox && lightboxImg) {
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.classList.add('modal-open');
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('image-lightbox-modal');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.classList.remove('modal-open');
  }
}

// Size Guide Modal
function openSizeGuideModal() {
  const modal = document.getElementById('size-guide-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.classList.add('modal-open');
  }
}

function closeSizeGuideModal() {
  const modal = document.getElementById('size-guide-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }
}

// Render "You May Also Like" Related Products
function renderRelatedProducts() {
  const container = document.getElementById('related-products-grid');
  if (!container || !currentProduct) return;

  const related = getAllProducts()
    .filter(p => p.id !== currentProduct.id && (p.category === currentProduct.category || p.style === currentProduct.style))
    .slice(0, 4);

  container.innerHTML = related.map(p => createProductCardHTML(p)).join('');
}

// Accordion toggle helper
function toggleAccordion(trigger) {
  const content = trigger.nextElementSibling;
  const icon = trigger.querySelector('.accordion-icon');
  if (!content) return;

  const isOpen = content.classList.contains('open');
  if (isOpen) {
    content.classList.remove('open');
    if (icon) icon.textContent = '+';
  } else {
    content.classList.add('open');
    if (icon) icon.textContent = '−';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('pdetail-title')) {
    initProductDetailPage();
  }
});
