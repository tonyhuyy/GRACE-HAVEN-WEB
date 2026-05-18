/* ============================================
   GRACE HAVEN STUDIO LLC - Cart Logic
   Uses localStorage to persist cart items
   ============================================ */

const CART_KEY = "grace_haven_cart_v1";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function cartCount() {
  return getCart().reduce((sum, item) => sum + Number(item.qty || 0), 0);
}

function cartSubtotal() {
  return getCart().reduce((sum, item) => sum + (Number(item.price) * Number(item.qty || 0)), 0);
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  const count = cartCount();
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'inline-flex' : 'none';
  });
}

/**
 * Add or merge item into cart
 * @param {Object} item - { id, name, price, image, color, colorIndex, size, qty }
 */
function addToCart(item) {
  if (!item || !item.id) return;
  const cart = getCart();
  item.qty = Number(item.qty) || 1;
  const key = (i) => `${i.id}__${i.colorIndex ?? '-'}__${i.size ?? '-'}`;
  const existingIdx = cart.findIndex(i => key(i) === key(item));
  if (existingIdx > -1) {
    cart[existingIdx].qty = Number(cart[existingIdx].qty) + item.qty;
  } else {
    cart.push(item);
  }
  saveCart(cart);
  showToast(`<i class="bi bi-check-circle-fill"></i> ${item.name} added to cart`, 'success');
}

/**
 * Update quantity of cart item at index
 */
function updateCartQty(index, qty) {
  const cart = getCart();
  if (index < 0 || index >= cart.length) return;
  qty = Number(qty);
  if (qty < 1) qty = 1;
  if (qty > 99) qty = 99;
  cart[index].qty = qty;
  saveCart(cart);
}

/**
 * Remove item at index
 */
function removeFromCart(index) {
  const cart = getCart();
  if (index < 0 || index >= cart.length) return;
  const removed = cart.splice(index, 1)[0];
  saveCart(cart);
  showToast(`<i class="bi bi-trash-fill"></i> ${removed.name} removed from cart`, 'error');
}

function clearCart() {
  saveCart([]);
  showToast(`<i class="bi bi-info-circle-fill"></i> Cart cleared`, 'success');
}

/* Toast helper */
let _toastTimer = null;
function showToast(htmlMsg, type = 'success') {
  let toast = document.getElementById('toast-notify');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notify';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }
  toast.className = 'toast-notification ' + type;
  toast.innerHTML = htmlMsg;
  // Force reflow
  void toast.offsetWidth;
  toast.classList.add('show');
  if (_toastTimer) clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

/* Initialize on page load */
document.addEventListener('DOMContentLoaded', updateCartBadge);
