/**
 * ==========================================================================
 * ROOP WEARS — SHOPPING CART MANAGER (cart.js)
 * Manages shopping cart state, localStorage persistence, counts, and UI
 * ==========================================================================
 */

const CART_STORAGE_KEY = 'roop_wears_cart';

// Retrieve cart from localStorage
function getCart() {
  try {
    const data = localStorage.getItem(CART_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading cart from localStorage', e);
    return [];
  }
}

// Save cart to localStorage and update badges
function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartBadge();
  } catch (e) {
    console.error('Error saving cart', e);
  }
}

// Add an item to cart
function addToCart(productId, size, color, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return false;

  const cart = getCart();
  const existingIndex = cart.findIndex(item => 
    item.productId === productId && item.size === size && item.color === color
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += Number(quantity);
  } else {
    cart.push({
      productId,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: size || 'Standard',
      color: color || (product.colors[0] ? product.colors[0].name : 'Default'),
      quantity: Number(quantity)
    });
  }

  saveCart(cart);
  showToast(`Added to Bag: ${product.name} (${size})`, 'cart.html', 'View Bag');
  return true;
}

// Remove an item from cart
function removeFromCart(index) {
  const cart = getCart();
  if (index >= 0 && index < cart.length) {
    const removed = cart.splice(index, 1);
    saveCart(cart);
    renderCartPage();
    showToast(`Removed from Bag`);
  }
}

// Update quantity
function updateCartQuantity(index, newQty) {
  const cart = getCart();
  if (index >= 0 && index < cart.length) {
    const qty = parseInt(newQty, 10);
    if (qty <= 0) {
      removeFromCart(index);
    } else {
      cart[index].quantity = qty;
      saveCart(cart);
      renderCartPage();
    }
  }
}

// Update header bag count badge (neutralized for catalog showcase)
function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-count-badge');
  badges.forEach(badge => {
    badge.style.display = 'none';
  });
}

// Render the cart.html page if present
function renderCartPage() {
  const container = document.getElementById('cart-items-container');
  const summarySubtotal = document.getElementById('cart-subtotal');
  const summaryShipping = document.getElementById('cart-shipping');
  const summaryTotal = document.getElementById('cart-total');
  const emptyState = document.getElementById('cart-empty-state');
  const cartLayout = document.getElementById('cart-active-layout');

  if (!container) return; // Not on cart.html

  const cart = getCart();

  if (cart.length === 0) {
    if (emptyState) emptyState.style.display = 'block';
    if (cartLayout) cartLayout.style.display = 'none';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';
  if (cartLayout) cartLayout.style.display = 'grid';

  let subtotal = 0;
  let itemsHTML = '';

  cart.forEach((item, index) => {
    const lineTotal = item.price * item.quantity;
    subtotal += lineTotal;

    itemsHTML += `
      <tr>
        <td>
          <div class="cart-item-info">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div>
              <h4 class="cart-item-title"><a href="product.html?id=${item.productId}">${item.name}</a></h4>
              <p class="cart-item-meta">Size: <strong>${item.size}</strong> &bull; Color: <strong>${item.color}</strong></p>
              <button class="cart-remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
          </div>
        </td>
        <td>${formatPricePKR(item.price)}</td>
        <td>
          <div class="qty-stepper">
            <button class="qty-btn" onclick="updateCartQuantity(${index}, ${item.quantity - 1})">&minus;</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn" onclick="updateCartQuantity(${index}, ${item.quantity + 1})">&plus;</button>
          </div>
        </td>
        <td><strong>${formatPricePKR(lineTotal)}</strong></td>
      </tr>
    `;
  });

  container.innerHTML = itemsHTML;

  // Shipping calculation (Demo: Free over PKR 5,000, otherwise PKR 250)
  const shipping = subtotal >= 5000 ? 0 : 250;
  const total = subtotal + shipping;

  if (summarySubtotal) summarySubtotal.textContent = formatPricePKR(subtotal);
  if (summaryShipping) summaryShipping.textContent = shipping === 0 ? 'FREE' : formatPricePKR(shipping);
  if (summaryTotal) summaryTotal.textContent = formatPricePKR(total);
}

// Demo Checkout Modal Trigger
function triggerDemoCheckout() {
  const cart = getCart();
  if (cart.length === 0) {
    alert('Your bag is currently empty.');
    return;
  }

  const modal = document.getElementById('checkout-demo-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.classList.add('modal-open');
  } else {
    alert('FRONTEND DEMO NOTICE:\n\nThank you for exploring ROOP WEARS!\nIn a live production environment, this step connects to secure payment gateways (e.g. JazzCash, EasyPaisa, Bank Transfer, or Cash on Delivery).\n\nTo place a real custom order today, please DM us directly on Instagram: @roop__wears');
  }
}

function closeCheckoutDemo() {
  const modal = document.getElementById('checkout-demo-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderCartPage();
});
