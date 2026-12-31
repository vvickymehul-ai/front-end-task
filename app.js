/* Northwind Goods — client-side storefront logic */

const STORAGE_KEY = 'northwind.store.v1';
const FREE_SHIPPING_THRESHOLD = 75;
const SHIPPING_COST = 8;
const TAX_RATE = 0.08;
const PROMO_CODE = 'SAVE10';

const state = {
  category: 'All',
  query: '',
  sort: 'featured',
  cart: [],       // [{ id, qty }]
  wishlist: [],   // [id]
  promo: null,
  activeOverlay: null
};

const $ = (sel) => document.querySelector(sel);
const money = (n) => '$' + n.toFixed(2);
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (Array.isArray(saved.cart)) {
      state.cart = saved.cart.filter(item => PRODUCTS.some(p => p.id === item.id) && item.qty > 0);
    }
    if (Array.isArray(saved.wishlist)) {
      state.wishlist = saved.wishlist.filter(id => PRODUCTS.some(p => p.id === id));
    }
    if (typeof saved.promo === 'string' && saved.promo.toUpperCase() === PROMO_CODE) {
      state.promo = PROMO_CODE;
    }
  } catch (_) { /* Ignore unavailable or corrupted storage */ }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      cart: state.cart, wishlist: state.wishlist, promo: state.promo
    }));
  } catch (_) { /* Storage may be disabled */ }
}

const productById = (id) => PRODUCTS.find(p => p.id === id);
const cartQty = () => state.cart.reduce((sum, i) => sum + i.qty, 0);

function totals() {
  const subtotal = state.cart.reduce((sum, i) => sum + productById(i.id).price * i.qty, 0);
  const discount = state.promo ? subtotal * 0.1 : 0;
  const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * TAX_RATE;
  return { subtotal, discount, shipping, tax, total: taxable + shipping + tax };
}

function toast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  $('#toasts').append(el);
  setTimeout(() => el.remove(), 2600);
}

/* ---------- Overlays ---------- */
function closeOverlay() {
  if (!state.activeOverlay) return;
  state.activeOverlay.hidden = true;
  state.activeOverlay = null;
  $('#overlay').hidden = true;
  document.body.style.overflow = '';
}

function openOverlay(selector) {
  closeOverlay();
  const el = $(selector);
  el.hidden = false;
  $('#overlay').hidden = false;
  state.activeOverlay = el;
  document.body.style.overflow = 'hidden';
  const focusTarget = el.querySelector('input, button');
  if (focusTarget) focusTarget.focus();
}

/* ---------- Catalog rendering ---------- */
function renderFilters() {
  $('#category-filters').innerHTML = CATEGORIES.map(cat => `
    <button type="button" class="chip ${cat === state.category ? 'active' : ''}" data-category="${cat}" aria-pressed="${cat === state.category}">${cat}</button>
  `).join('');
}

function visibleProducts() {
  const q = state.query.trim().toLowerCase();
  let list = PRODUCTS.filter(p => {
    const matchCat = state.category === 'All' || p.category === state.category;
    const matchQuery = !q || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });
  const sorters = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    'rating': (a, b) => b.rating - a.rating,
    'name': (a, b) => a.name.localeCompare(b.name),
    'featured': () => 0
  };
  return list.sort(sorters[state.sort] || sorters.featured);
}

function renderProducts() {
  const list = visibleProducts();
  $('#results-count').textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;
  $('#empty-state').hidden = list.length > 0;

  $('#product-grid').innerHTML = list.map(p => {
    const saved = state.wishlist.includes(p.id);
    const badgeClass = p.badge === 'Sale' ? 'sale' : '';
    return `
      <article class="product-card" data-id="${p.id}">
        <div class="card-media" data-action="detail" role="button" tabindex="0" aria-label="View ${p.name}">
          ${productImage(p)}
          ${p.badge ? `<span class="card-badge ${badgeClass}">${p.badge}</span>` : ''}
          <button class="card-wish ${saved ? 'saved' : ''}" type="button" data-action="wish" aria-label="${saved ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${saved}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
          </button>
        </div>
        <div class="card-body">
          <span class="card-cat">${p.category}</span>
          <button class="card-title" type="button" data-action="detail">${p.name}</button>
          <div class="card-rating"><span class="stars" aria-hidden="true">★</span> ${p.rating.toFixed(1)} <span>(${p.reviews})</span></div>
          <div class="card-bottom">
            <div><span class="price">${money(p.price)}</span>${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ''}</div>
            <button class="add-btn" type="button" data-action="add">Add to cart</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

function renderHeaderCounts() {
  const cart = cartQty();
  const wish = state.wishlist.length;
  const cartBadge = $('#cart-count');
  const wishBadge = $('#wishlist-count');
  cartBadge.textContent = cart;
  cartBadge.hidden = cart === 0;
  wishBadge.textContent = wish;
  wishBadge.hidden = wish === 0;
}

/* ---------- Cart & wishlist ---------- */
function addToCart(id, qty = 1) {
  const existing = state.cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else state.cart.push({ id, qty });
  saveState();
  renderHeaderCounts();
  renderCart();
  toast(`${productById(id).name} added to cart`);
}

function setQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(i => i.id !== id);
  saveState();
  renderHeaderCounts();
  renderCart();
}

function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx === -1) {
    state.wishlist.push(id);
    toast('Saved to wishlist');
  } else {
    state.wishlist.splice(idx, 1);
    toast('Removed from wishlist');
  }
  saveState();
  renderHeaderCounts();
  renderProducts();
  renderWishlist();
}

function renderCart() {
  const body = $('#cart-items');
  const foot = $('#cart-summary');
  if (state.cart.length === 0) {
    body.innerHTML = `<div class="empty-drawer"><h3>Your cart is empty</h3><p>Explore the collection and add something you love.</p><button class="btn btn-primary" type="button" data-close>Start shopping</button></div>`;
    foot.innerHTML = '';
    return;
  }

  body.innerHTML = state.cart.map(i => {
    const p = productById(i.id);
    return `
      <div class="cart-line">
        <div class="cart-thumb">${productImage(p)}</div>
        <div class="cart-line-info">
          <p class="cart-line-title">${p.name}</p>
          <span class="cart-line-price">${money(p.price)}</span>
          <div class="qty-row">
            <button class="qty-btn" type="button" data-cart-action="dec" data-id="${p.id}" aria-label="Decrease quantity of ${p.name}">−</button>
            <span class="qty-val">${i.qty}</span>
            <button class="qty-btn" type="button" data-cart-action="inc" data-id="${p.id}" aria-label="Increase quantity of ${p.name}">+</button>
            <button class="link-btn" type="button" data-cart-action="remove" data-id="${p.id}">Remove</button>
          </div>
        </div>
      </div>`;
  }).join('');

  const t = totals();
  foot.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
    ${state.promo ? `<div class="summary-row"><span>Discount (${PROMO_CODE})</span><span>−${money(t.discount)}</span></div>` : ''}
    <div class="summary-row"><span>Shipping</span><span>${t.shipping === 0 ? 'Free' : money(t.shipping)}</span></div>
    <div class="summary-row"><span>Estimated tax</span><span>${money(t.tax)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${money(t.total)}</span></div>
    <div class="promo-row">
      <input id="promo-input" type="text" placeholder="Promo code (${PROMO_CODE})" aria-label="Promo code" value="${state.promo || ''}" />
      <button class="btn btn-secondary btn-sm" type="button" id="apply-promo">Apply</button>
    </div>
    <div id="promo-msg" class="promo-msg" hidden></div>
    <button class="btn btn-primary btn-block" type="button" id="checkout-btn">Checkout · ${money(t.total)}</button>
    ${t.shipping > 0 ? `<p class="demo-note" style="margin-top:10px">Add ${money(FREE_SHIPPING_THRESHOLD - (t.subtotal - t.discount))} more for free shipping.</p>` : ''}`;
}

function renderWishlist() {
  const body = $('#wishlist-items');
  if (state.wishlist.length === 0) {
    body.innerHTML = `<div class="empty-drawer"><h3>Nothing saved yet</h3><p>Tap the heart on any product to keep it here.</p><button class="btn btn-primary" type="button" data-close>Browse products</button></div>`;
    return;
  }
  body.innerHTML = state.wishlist.map(id => {
    const p = productById(id);
    return `
      <div class="cart-line">
        <div class="cart-thumb">${productImage(p)}</div>
        <div class="cart-line-info">
          <p class="cart-line-title">${p.name}</p>
          <span class="cart-line-price">${money(p.price)}</span>
          <div class="qty-row">
            <button class="btn btn-primary btn-sm" type="button" data-wish-action="add" data-id="${p.id}">Add to cart</button>
            <button class="link-btn" type="button" data-wish-action="remove" data-id="${p.id}">Remove</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

/* ---------- Product detail ---------- */
function openProductDetail(id) {
  const p = productById(id);
  if (!p) return;
  $('#product-modal-content').innerHTML = `
    <div class="product-detail">
      <div class="product-detail-media">${productImage(p)}</div>
      <div class="product-detail-info">
        <span class="card-cat">${p.category}</span>
        <h2 id="modal-title">${p.name}</h2>
        <div class="card-rating"><span class="stars" aria-hidden="true">★</span> ${p.rating.toFixed(1)} <span>(${p.reviews} reviews)</span></div>
        <div class="detail-price">${money(p.price)}${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ''}</div>
        <p class="detail-desc">${p.description}</p>
        <ul class="spec-list">${p.specs.map(s => `<li>${s}</li>`).join('')}</ul>
        <div class="detail-actions">
          <button class="btn btn-primary" type="button" data-detail-add="${p.id}">Add to cart</button>
          <button class="btn btn-secondary" type="button" data-close>Close</button>
        </div>
      </div>
    </div>`;
  openOverlay('#product-modal');
}

/* ---------- Checkout ---------- */
function openCheckout() {
  if (state.cart.length === 0) return;
  $('#checkout-title').textContent = 'Checkout';
  $('#checkout-form').hidden = false;
  $('#order-confirmation').hidden = true;
  $('#checkout-error').hidden = true;
  $('#checkout-form').reset();
  const t = totals();
  $('#checkout-total').innerHTML = `<span>Order total (${cartQty()} items)</span><span>${money(t.total)}</span>`;
  openOverlay('#checkout-modal');
}

function placeOrder(form) {
  const data = new FormData(form);
  for (const field of ['name', 'email', 'address', 'city', 'zip']) {
    if (!String(data.get(field) || '').trim()) {
      const err = $('#checkout-error');
      err.textContent = 'Please complete all required fields.';
      err.hidden = false;
      return;
    }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get('email')).trim())) {
    const err = $('#checkout-error');
    err.textContent = 'Please enter a valid email address.';
    err.hidden = false;
    return;
  }
  const t = totals();
  const lines = state.cart.map(i => {
    const p = productById(i.id);
    return `<div><span>${p.name} × ${i.qty}</span><span>${money(p.price * i.qty)}</span></div>`;
  }).join('');
  const orderNo = 'NW-' + Math.floor(100000 + Math.random() * 900000);

  $('#checkout-form').hidden = true;
  $('#order-confirmation').hidden = false;
  $('#order-confirmation').innerHTML = `
    <div class="confirmation">
      <div class="check-circle" aria-hidden="true">✓</div>
      <h3>Order ${orderNo} confirmed</h3>
      <p>Thanks, ${escapeHtml(data.get('name'))}! We've sent a confirmation to ${escapeHtml(data.get('email'))}.</p>
      <div class="order-items">${lines}<div style="border-top:1px solid var(--line);margin-top:6px;padding-top:8px;font-weight:700"><span>Total paid</span><span>${money(t.total)}</span></div></div>
      <button class="btn btn-primary" type="button" data-close>Continue shopping</button>
    </div>`;

  state.cart = [];
  state.promo = null;
  saveState();
  renderHeaderCounts();
  renderCart();
  $('#checkout-title').textContent = 'Thank you!';
}

/* ---------- Events ---------- */
function bindEvents() {
  $('#search-form').addEventListener('submit', (e) => e.preventDefault());
  $('#search-input').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderProducts();
  });
  $('#sort-select').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProducts();
  });
  $('#category-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    renderFilters();
    renderProducts();
  });
  $('#clear-filters').addEventListener('click', () => {
    state.category = 'All';
    state.query = '';
    state.sort = 'featured';
    $('#search-input').value = '';
    $('#sort-select').value = 'featured';
    renderFilters();
    renderProducts();
  });

  // Product grid (click + keyboard for media)
  $('#product-grid').addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const id = card.dataset.id;
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (action === 'wish') { e.stopPropagation(); toggleWishlist(id); }
    else if (action === 'add') addToCart(id);
    else if (action === 'detail') openProductDetail(id);
  });
  $('#product-grid').addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card-media')) {
      e.preventDefault();
      openProductDetail(e.target.closest('.product-card').dataset.id);
    }
  });

  $('#product-modal-content').addEventListener('click', (e) => {
    const addId = e.target.closest('[data-detail-add]')?.dataset.detailAdd;
    if (addId) { addToCart(addId); closeOverlay(); openOverlay('#cart-drawer'); }
  });

  $('#cart-btn').addEventListener('click', () => { renderCart(); openOverlay('#cart-drawer'); });
  $('#wishlist-btn').addEventListener('click', () => { renderWishlist(); openOverlay('#wishlist-drawer'); });

  $('#cart-drawer').addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-cart-action]');
    if (actionBtn) {
      const { cartAction, id } = actionBtn.dataset;
      if (cartAction === 'inc') setQty(id, 1);
      else if (cartAction === 'dec') setQty(id, -1);
      else if (cartAction === 'remove') {
        state.cart = state.cart.filter(i => i.id !== id);
        saveState(); renderHeaderCounts(); renderCart();
      }
      return;
    }
    if (e.target.closest('#apply-promo')) {
      const input = $('#promo-input');
      const msg = $('#promo-msg');
      if (input.value.trim().toUpperCase() === PROMO_CODE) {
        state.promo = PROMO_CODE;
        saveState();
        renderCart();
        toast('Promo code applied');
      } else {
        msg.textContent = 'Invalid code. Try SAVE10.';
        msg.className = 'promo-msg err';
        msg.hidden = false;
      }
      return;
    }
    if (e.target.closest('#checkout-btn')) openCheckout();
  });

  $('#wishlist-drawer').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-wish-action]');
    if (!btn) return;
    if (btn.dataset.wishAction === 'add') {
      addToCart(btn.dataset.id);
      toggleWishlist(btn.dataset.id);
    } else {
      toggleWishlist(btn.dataset.id);
    }
  });

  $('#place-order-btn').addEventListener('click', () => placeOrder($('#checkout-form')));
  $('#checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    placeOrder(e.target);
  });

  function subscribe() {
    const input = $('#newsletter-email');
    if (input.checkValidity()) {
      toast('Thanks for subscribing!');
      input.value = '';
    } else {
      input.reportValidity();
    }
  }
  $('#newsletter-btn').addEventListener('click', subscribe);
  $('#newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    subscribe();
  });

  // Global overlay close handling
  document.addEventListener('click', (e) => {
    if (e.target === $('#overlay') || e.target.closest('[data-close]')) closeOverlay();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOverlay();
  });
}

/* ---------- Init ---------- */
loadState();
renderFilters();
renderProducts();
renderHeaderCounts();
renderCart();
renderWishlist();
bindEvents();
