/* ============================================
   GRACE HAVEN STUDIO LLC - Shared Layout JS
   Renders header & footer on every page
   ============================================ */

const SITE_INFO = {
  name: "GRACE HAVEN STUDIO",
  brand: "GRACE HAVEN <span>STUDIO</span>",
  legalName: "GRACE HAVEN STUDIO LLC",
  email: "contact@gracehavenstudio.com",
  phone: "+1 307-461-5680",
  phoneRaw: "+13074615680",
  address: "30 N Gould St Ste N, Sheridan, WY 82801, United States",
  hours: "Mon - Fri: 9 AM - 5 PM",
  domain: "gracehavenstudio.com"
};

function renderHeader(activePage = '') {
  return `
  <!-- Top Bar -->
  <div class="top-bar">
    <div class="container d-flex justify-content-between align-items-center flex-wrap">
      <div><i class="bi bi-truck"></i> Free shipping on US orders over $75</div>
      <div class="d-none d-md-flex gap-3">
        <a href="mailto:${SITE_INFO.email}"><i class="bi bi-envelope"></i> ${SITE_INFO.email}</a>
        <a href="tel:${SITE_INFO.phoneRaw}"><i class="bi bi-telephone"></i> ${SITE_INFO.phone}</a>
      </div>
    </div>
  </div>

  <!-- Navbar -->
  <nav class="navbar navbar-expand-lg navbar-custom sticky-top">
    <div class="container">
      <a class="navbar-brand navbar-brand-custom" href="index.html">${SITE_INFO.brand}</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav mx-auto">
          <li class="nav-item"><a class="nav-link ${activePage==='home'?'active':''}" href="index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link ${activePage==='products'?'active':''}" href="products.html">Products</a></li>
          <li class="nav-item"><a class="nav-link ${activePage==='about'?'active':''}" href="about.html">About Us</a></li>
          <li class="nav-item"><a class="nav-link ${activePage==='contact'?'active':''}" href="contact.html">Contact Us</a></li>
          <li class="nav-item d-lg-none"><a class="nav-link ${activePage==='cart'?'active':''}" href="cart.html">Cart</a></li>
        </ul>
        <div class="d-flex align-items-center">
          <a href="cart.html" class="btn btn-outline-dark-custom cart-icon ${activePage==='cart'?'active':''}" aria-label="View cart">
            <i class="bi bi-bag"></i>
            <span class="cart-badge">0</span>
          </a>
        </div>
      </div>
    </div>
  </nav>`;
}

function renderFooter() {
  const year = new Date().getFullYear();
  return `
  <footer class="footer">
    <div class="container">
      <div class="row g-4">
        <!-- Column 1: Brand info -->
        <div class="col-lg-4 col-md-6">
          <div class="brand-name">${SITE_INFO.brand}</div>
          <p>Modern men's sportswear designed for movement, comfort, and confidence. Premium quality activewear for every active lifestyle.</p>
          <div class="contact-line"><i class="bi bi-geo-alt-fill"></i> <span>${SITE_INFO.address}</span></div>
          <div class="contact-line"><i class="bi bi-envelope-fill"></i> <a href="mailto:${SITE_INFO.email}">${SITE_INFO.email}</a></div>
          <div class="contact-line"><i class="bi bi-telephone-fill"></i> <a href="tel:${SITE_INFO.phoneRaw}">${SITE_INFO.phone}</a></div>
          <div class="social-icons">
            <a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
            <a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="#" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>
            <a href="#" aria-label="Youtube"><i class="bi bi-youtube"></i></a>
          </div>
        </div>

        <!-- Column 2: Information links -->
        <div class="col-lg-4 col-md-6">
          <h5>Information</h5>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="privacy-policy.html">Privacy Policy</a></li>
            <li><a href="shipping-policy.html">Shipping Policy</a></li>
            <li><a href="terms-conditions.html">Terms and Conditions</a></li>
            <li><a href="returns-refunds.html">Returns and Refunds Policy</a></li>
          </ul>
        </div>

        <!-- Column 3: Newsletter -->
        <div class="col-lg-4 col-md-12">
          <h5>Newsletter</h5>
          <p>Subscribe to receive exclusive offers, new arrivals, and athletic tips delivered to your inbox.</p>
          <form class="subscriber-form" onsubmit="handleSubscribe(event)">
            <input type="email" placeholder="Enter your email" required aria-label="Email address">
            <button type="submit">Subscribe</button>
          </form>
          <p class="mt-3" style="font-size:13px;">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        &copy; ${year} ${SITE_INFO.legalName}. All rights reserved. | ${SITE_INFO.domain}
      </div>
    </div>
  </footer>`;
}

function handleSubscribe(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  if (input && input.value) {
    showToast(`<i class="bi bi-check-circle-fill"></i> Thanks for subscribing!`, 'success');
    input.value = '';
  }
  return false;
}

/* Auto inject header & footer */
function injectLayout(activePage) {
  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');
  if (headerSlot) headerSlot.innerHTML = renderHeader(activePage);
  if (footerSlot) footerSlot.innerHTML = renderFooter();
  // After header is rendered, refresh badge
  if (typeof updateCartBadge === 'function') updateCartBadge();
}

/* URL helper for query params */
function getQuery(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}
