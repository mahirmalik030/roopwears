/**
 * ==========================================================================
 * ROOP WEARS — WISHLIST MANAGER (wishlist.js)
 * Manages wishlist state, localStorage persistence, and rendering
 * ==========================================================================
 */

const WISHLIST_STORAGE_KEY = 'roop_wears_wishlist';

// Get wishlist array from localStorage
function getWishlist() {
  try {
    const data = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading wishlist from localStorage', e);
    return [];
  }
}

// Save wishlist array to localStorage
function saveWishlist(list) {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
    updateWishlistBadge();
  } catch (e) {
    console.error('Error saving wishlist', e);
  }
}

// Check if a product is wishlisted
function isProductWishlisted(productId) {
  const list = getWishlist();
  return list.includes(productId);
}

// Toggle wishlist item
function toggleWishlist(productId, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  let list = getWishlist();
  const product = getProductById(productId);
  const index = list.indexOf(productId);

  if (index > -1) {
    list.splice(index, 1);
    saveWishlist(list);
    showToast(`Removed from Wishlist: ${product ? product.name : ''}`);
  } else {
    list.push(productId);
    saveWishlist(list);
    showToast(`Saved to Wishlist: ${product ? product.name : ''}`, 'wishlist.html', 'View Wishlist');
  }

  // Update card buttons on current page
  document.querySelectorAll(`.card-wishlist-btn[onclick*="${productId}"]`).forEach(btn => {
    const active = list.includes(productId);
    btn.classList.toggle('active', active);
    const svg = btn.querySelector('svg');
    if (svg) {
      svg.setAttribute('fill', active ? 'currentColor' : 'none');
    }
  });

  // Re-render if on wishlist.html
  renderWishlistPage();
}

// Update header wishlist count badge (neutralized for catalog showcase)
function updateWishlistBadge() {
  const badges = document.querySelectorAll('.wishlist-count-badge');
  badges.forEach(badge => {
    badge.style.display = 'none';
  });
}

// Render wishlist.html page
function renderWishlistPage() {
  const container = document.getElementById('wishlist-grid-container');
  const emptyState = document.getElementById('wishlist-empty-state');
  const countLabel = document.getElementById('wishlist-item-count');

  if (!container) return; // Not on wishlist.html

  const list = getWishlist();
  if (countLabel) {
    countLabel.textContent = `${list.length} ${list.length === 1 ? 'item' : 'items'} saved`;
  }

  if (list.length === 0) {
    container.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';

  const products = list.map(id => getProductById(id)).filter(Boolean);
  container.innerHTML = products.map(p => {
    return `
      <div class="wishlist-item-card">
        ${createProductCardHTML(p)}
        <div style="margin-top: 10px; display: flex; gap: 8px;">
          <button class="btn btn-secondary" style="flex: 1; padding: 8px 12px; font-size: 0.75rem;" onclick="moveWishlistToCart('${p.id}')">
            Move to Bag
          </button>
          <button class="btn btn-link" style="font-size: 0.75rem; color: var(--color-taupe);" onclick="toggleWishlist('${p.id}')">
            Remove
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// Move wishlist product to cart
function moveWishlistToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const defaultSize = product.sizes && product.sizes.length ? product.sizes[0] : 'Standard';
  const defaultColor = product.colors && product.colors.length ? product.colors[0].name : 'Default';

  addToCart(productId, defaultSize, defaultColor, 1);
  
  // Remove from wishlist
  let list = getWishlist();
  const index = list.indexOf(productId);
  if (index > -1) {
    list.splice(index, 1);
    saveWishlist(list);
    renderWishlistPage();
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  updateWishlistBadge();
  renderWishlistPage();
});
