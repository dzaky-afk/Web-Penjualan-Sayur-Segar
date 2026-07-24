/**
 * TaniDirect - Main Application Controller (Liquid Glass & Lucide Icons Version)
 */

// Initial Seed Products
const SEED_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Bayam Hijau Organik Grade A',
    category: 'Daun',
    grade: 'A',
    isOrganic: true,
    price: 12000,
    stock: 45,
    farmerId: 'farm-1',
    farmerName: 'Pak Joko (Kelompok Tani Lembang)',
    farmerLocation: 'Lembang, Bandung Barat',
    farmerRating: 4.9,
    farmerTransactions: 128,
    harvestDate: 'Panen Hari Ini',
    freshnessScore: 0.98,
    image: 'assets/images/bayam_hijau.png',
    description: 'Bayam hijau bebas pestisida sintetis, dipetik segar pagi hari dari kebun dataran tinggi Lembang. Daun lebar, renyah, dan kaya zat besi.',
    tags: ['segar', 'organik', 'bebas-pestisida', 'lokal', 'vitamin', 'superfood', 'premium']
  },
  {
    id: 'prod-2',
    name: 'Tomat Merah Fresh Grade A',
    category: 'Buah',
    grade: 'A',
    isOrganic: true,
    price: 15000,
    stock: 60,
    farmerId: 'farm-2',
    farmerName: 'Ibu Ratna (Tani Makmur Batu)',
    farmerLocation: 'Batu, Jawa Timur',
    farmerRating: 4.85,
    farmerTransactions: 95,
    harvestDate: 'Panen Kemarin',
    freshnessScore: 0.92,
    image: 'assets/images/tomat_segar.png',
    description: 'Tomat merah matang pohon pilihan Grade A. Kulit mulus tanpa bercak, daging tebal manis segar, sangat cocok untuk jus maupun masakan.',
    tags: ['segar', 'organik', 'bebas-pestisida', 'lokal', 'vitamin', 'premium']
  },
  {
    id: 'prod-3',
    name: 'Kangkung Hidroponik Grade A',
    category: 'Daun',
    grade: 'A',
    isOrganic: false,
    price: 9000,
    stock: 80,
    farmerId: 'farm-1',
    farmerName: 'Pak Joko (Kelompok Tani Lembang)',
    farmerLocation: 'Lembang, Bandung Barat',
    farmerRating: 4.9,
    farmerTransactions: 128,
    harvestDate: 'Panen Hari Ini',
    freshnessScore: 0.96,
    image: 'assets/images/kangkung.png',
    description: 'Kangkung hidroponik bersih tanpa tanah. Batang renyah, daun hijau pekat, tidak cepat layu dan higienis.',
    tags: ['segar', 'hidroponik', 'lokal', 'renyah', 'murah']
  },
  {
    id: 'prod-4',
    name: 'Wortel Brastagi Grade B',
    category: 'Umbi',
    grade: 'B',
    isOrganic: false,
    price: 11000,
    stock: 120,
    farmerId: 'farm-3',
    farmerName: 'Pak Syamsul (Tani Karo)',
    farmerLocation: 'Berastagi, Karo',
    farmerRating: 4.7,
    farmerTransactions: 74,
    harvestDate: 'Panen 2 Hari Lalu',
    freshnessScore: 0.85,
    image: 'assets/images/wortel.png',
    description: 'Wortel segar Berastagi Grade B dengan sedikit variasi bentuk visual, namun rasa manis renyah dan kandungan beta karoten tetap optimal.',
    tags: ['segar', 'lokal', 'vitamin', 'manis', 'renyah', 'murah']
  },
  {
    id: 'prod-5',
    name: 'Bayam Merah Organik Grade A',
    category: 'Daun',
    grade: 'A',
    isOrganic: true,
    price: 14000,
    stock: 30,
    farmerId: 'farm-1',
    farmerName: 'Pak Joko (Kelompok Tani Lembang)',
    farmerLocation: 'Lembang, Bandung Barat',
    farmerRating: 4.9,
    farmerTransactions: 128,
    harvestDate: 'Panen Hari Ini',
    freshnessScore: 0.99,
    image: 'assets/images/bayam_merah.png',
    description: 'Bayam merah kaya antioksidan dan tinggi kelembaban. Ditanam secara 100% organik tanpa pupuk kimia.',
    tags: ['segar', 'organik', 'bebas-pestisida', 'superfood', 'vitamin', 'premium']
  },
  {
    id: 'prod-6',
    name: 'Cabai Rawit Merah Grade A',
    category: 'Buah',
    grade: 'A',
    isOrganic: false,
    price: 35000,
    stock: 25,
    farmerId: 'farm-2',
    farmerName: 'Ibu Ratna (Tani Makmur Batu)',
    farmerLocation: 'Batu, Jawa Timur',
    farmerRating: 4.85,
    farmerTransactions: 95,
    harvestDate: 'Panen Hari Ini',
    freshnessScore: 0.95,
    image: 'assets/images/cabai_rawit.png',
    description: 'Cabai rawit merah kualitas petik segar. Pedas maksimal, tekstur padat tidak gampang membusuk.',
    tags: ['segar', 'lokal', 'pedas', 'premium']
  },
  {
    id: 'prod-7',
    name: 'Tomat Cherry Organik Grade A',
    category: 'Buah',
    grade: 'A',
    isOrganic: true,
    price: 22000,
    stock: 20,
    farmerId: 'farm-2',
    farmerName: 'Ibu Ratna (Tani Makmur Batu)',
    farmerLocation: 'Batu, Jawa Timur',
    farmerRating: 4.85,
    farmerTransactions: 95,
    harvestDate: 'Panen Hari Ini',
    freshnessScore: 0.97,
    image: 'assets/images/tomat_segar.png',
    description: 'Tomat cherry kecil manis kaya vitamin C. Sangat disukai untuk salad dan camilan sehat.',
    tags: ['segar', 'organik', 'bebas-pestisida', 'manis', 'superfood', 'premium']
  },
  {
    id: 'prod-8',
    name: 'Kubis Segar Grade C (Untuk Olahan)',
    category: 'Daun',
    grade: 'C',
    isOrganic: false,
    price: 6000,
    stock: 150,
    farmerId: 'farm-3',
    farmerName: 'Pak Syamsul (Tani Karo)',
    farmerLocation: 'Berastagi, Karo',
    farmerRating: 4.7,
    farmerTransactions: 74,
    harvestDate: 'Panen 3 Hari Lalu',
    freshnessScore: 0.75,
    image: 'assets/images/kubis.png',
    description: 'Kubis segar grade industri/olahan dapur warung. Ekonomis dengan kualitas bagian dalam yang tetap segar utuh.',
    tags: ['segar', 'lokal', 'murah']
  }
];

// App State
let appState = {
  currentRole: 'pembeli',
  products: [],
  cart: [],
  transactions: [],
  activeFilters: {
    search: '',
    category: 'all',
    grade: 'all',
    organic: 'all',
    sort: 'recommendation'
  }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  setupEventListeners();
  renderApp();
});

function loadState() {
  const savedProducts = localStorage.getItem('tanidirect_products');
  if (savedProducts) {
    appState.products = JSON.parse(savedProducts);
    // Sync newly updated product images
    const imageMap = {
      'prod-1': 'assets/images/bayam_hijau.png',
      'prod-2': 'assets/images/tomat_segar.png',
      'prod-3': 'assets/images/kangkung.png',
      'prod-4': 'assets/images/wortel.png',
      'prod-5': 'assets/images/bayam_merah.png',
      'prod-6': 'assets/images/cabai_rawit.png',
      'prod-7': 'assets/images/tomat_segar.png',
      'prod-8': 'assets/images/kubis.png'
    };
    appState.products.forEach(p => {
      if (imageMap[p.id]) {
        p.image = imageMap[p.id];
      }
    });
    saveProducts();
  } else {
    appState.products = [...SEED_PRODUCTS];
    saveProducts();
  }

  const savedCart = localStorage.getItem('tanidirect_cart');
  if (savedCart) {
    appState.cart = JSON.parse(savedCart);
  }

  const savedTransactions = localStorage.getItem('tanidirect_transactions');
  if (savedTransactions) {
    appState.transactions = JSON.parse(savedTransactions);
  }
}

function saveProducts() {
  localStorage.setItem('tanidirect_products', JSON.stringify(appState.products));
}

function saveCart() {
  localStorage.setItem('tanidirect_cart', JSON.stringify(appState.cart));
  updateCartBadge();
}

function saveTransactions() {
  localStorage.setItem('tanidirect_transactions', JSON.stringify(appState.transactions));
}

// Setup Event Listeners
function setupEventListeners() {
  // Role switcher
  document.querySelectorAll('.role-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
      const targetRole = e.currentTarget.dataset.role;
      e.currentTarget.classList.add('active');
      appState.currentRole = targetRole;
      switchRoleView();
    });
  });

  // Search input
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      appState.activeFilters.search = e.target.value.toLowerCase();
      renderCatalog();
    });
  }

  // Filter selects
  const categoryFilter = document.getElementById('categoryFilter');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      appState.activeFilters.category = e.target.value;
      renderCatalog();
    });
  }

  const gradeFilter = document.getElementById('gradeFilter');
  if (gradeFilter) {
    gradeFilter.addEventListener('change', (e) => {
      appState.activeFilters.grade = e.target.value;
      renderCatalog();
    });
  }

  const sortFilter = document.getElementById('sortFilter');
  if (sortFilter) {
    sortFilter.addEventListener('change', (e) => {
      appState.activeFilters.sort = e.target.value;
      renderCatalog();
    });
  }

  // Filter Pills
  document.querySelectorAll('.pill-btn').forEach(pill => {
    pill.addEventListener('click', (e) => {
      document.querySelectorAll('.pill-btn').forEach(p => p.classList.remove('active'));
      e.target.classList.add('active');

      const filterType = e.target.dataset.filterType;
      const filterVal = e.target.dataset.filterVal;

      if (filterType === 'organic') {
        appState.activeFilters.organic = filterVal;
      } else if (filterType === 'grade') {
        appState.activeFilters.grade = filterVal;
      } else if (filterType === 'all') {
        appState.activeFilters.category = 'all';
        appState.activeFilters.grade = 'all';
        appState.activeFilters.organic = 'all';
      }
      renderCatalog();
    });
  });

  // Cart Drawer toggles
  const cartBtn = document.getElementById('cartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartDrawer = document.getElementById('cartDrawer');

  if (cartBtn && cartDrawer) {
    cartBtn.addEventListener('click', () => cartDrawer.classList.add('open'));
  }
  if (closeCartBtn && cartDrawer) {
    closeCartBtn.addEventListener('click', () => cartDrawer.classList.remove('open'));
  }

  // Upload Product Form submit
  const uploadForm = document.getElementById('uploadProductForm');
  if (uploadForm) {
    uploadForm.addEventListener('submit', handleProductUpload);
  }

  // Checkout form submit
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);
  }
}

// Switch UI views based on user role
function switchRoleView() {
  const buyerView = document.getElementById('buyerView');
  const farmerView = document.getElementById('farmerDashboard');

  if (appState.currentRole === 'petani') {
    if (buyerView) buyerView.style.display = 'none';
    if (farmerView) {
      farmerView.style.display = 'block';
      farmerView.classList.add('active');
    }
    renderFarmerDashboard();
    showToast('Mode beralih ke Dashboard Petani');
  } else {
    if (farmerView) {
      farmerView.style.display = 'none';
      farmerView.classList.remove('active');
    }
    if (buyerView) buyerView.style.display = 'block';
    renderApp();
    showToast('Mode beralih ke Pembeli');
  }
  refreshLucideIcons();
}

// Master Render Pass
function renderApp() {
  updateCartBadge();
  renderRecommendations();
  renderCatalog();
  refreshLucideIcons();
}

function refreshLucideIcons() {
  setTimeout(() => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }, 10);
}

// Render Recommendations
function renderRecommendations() {
  const container = document.getElementById('recommendationsGrid');
  if (!container || !appState.products.length) return;

  const seedProduct = appState.products[0];
  const recommendations = window.CosineEngine.getRecommendationsForProduct(seedProduct, appState.products, 4);

  container.innerHTML = recommendations.map(rec => {
    const p = rec.product;
    return `
      <div class="product-card">
        <div class="card-media">
          <img src="${p.image}" alt="${p.name}" class="card-img" />
          <div class="badge-container">
            <span class="badge-grade ${p.grade}">Grade ${p.grade}</span>
            ${p.isOrganic ? '<span class="badge-organic"><i data-lucide="leaf" style="width: 12px; height: 12px;"></i> Organik</span>' : ''}
          </div>
          <div class="sim-score-tag">
            <i data-lucide="target" style="width: 14px; height: 14px;"></i> ${rec.percentage}% Similar
          </div>
        </div>
        <div class="card-body">
          <div class="farmer-link">
            <i data-lucide="user-check" style="width: 14px; height: 14px;"></i>
            <span>${p.farmerName}</span>
          </div>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <div class="product-tags">
            ${p.tags.map(t => `<span class="tag-item">#${t}</span>`).join('')}
          </div>
          <div class="card-footer">
            <div class="price-box">
              <span class="price-amount">Rp ${p.price.toLocaleString('id-ID')}</span>
              <span class="price-unit">per kg</span>
            </div>
            <button class="btn-add-cart" onclick="addToCart('${p.id}')">
              <i data-lucide="plus" style="width: 16px; height: 16px;"></i> Keranjang
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  refreshLucideIcons();
}

// Render Catalog
function renderCatalog() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  let filtered = [...appState.products];

  // Filters
  if (appState.activeFilters.search) {
    const q = appState.activeFilters.search;
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (appState.activeFilters.category !== 'all') {
    filtered = filtered.filter(p => p.category === appState.activeFilters.category);
  }

  if (appState.activeFilters.grade !== 'all') {
    filtered = filtered.filter(p => p.grade === appState.activeFilters.grade);
  }

  if (appState.activeFilters.organic !== 'all') {
    const isOrg = appState.activeFilters.organic === 'organic';
    filtered = filtered.filter(p => p.isOrganic === isOrg);
  }

  if (appState.activeFilters.sort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (appState.activeFilters.sort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (appState.activeFilters.sort === 'freshness') {
    filtered.sort((a, b) => b.freshnessScore - a.freshnessScore);
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem;" class="liquid-glass">
        <i data-lucide="search-x" style="width: 48px; height: 48px; color: var(--text-muted); margin-bottom: 0.8rem;"></i>
        <h3 style="color: var(--text-muted); font-size: 1.2rem;">Tidak ada sayuran yang cocok.</h3>
        <p style="color: var(--text-subtle); margin-top: 0.4rem;">Coba sesuaikan kata kunci atau filter Anda.</p>
      </div>
    `;
    refreshLucideIcons();
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="card-media">
        <img src="${p.image}" alt="${p.name}" class="card-img" />
        <div class="badge-container">
          <span class="badge-grade ${p.grade}">Grade ${p.grade}</span>
          ${p.isOrganic ? '<span class="badge-organic"><i data-lucide="leaf" style="width: 12px; height: 12px;"></i> Organik</span>' : ''}
        </div>
      </div>
      <div class="card-body">
        <div class="farmer-link">
          <i data-lucide="user-check" style="width: 14px; height: 14px;"></i>
          <span>${p.farmerName} (${p.farmerRating} <i data-lucide="star" style="width: 12px; height: 12px; color: var(--liquid-gold);"></i>)</span>
        </div>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-tags">
          ${p.tags.map(t => `<span class="tag-item">#${t}</span>`).join('')}
        </div>
        <div class="card-footer">
          <div class="price-box">
            <span class="price-amount">Rp ${p.price.toLocaleString('id-ID')}</span>
            <span class="price-unit">per kg</span>
          </div>
          <button class="btn-add-cart" onclick="addToCart('${p.id}')">
            <i data-lucide="plus" style="width: 16px; height: 16px;"></i> Keranjang
          </button>
        </div>
      </div>
    </div>
  `).join('');

  refreshLucideIcons();
}

// Add Item to Cart
function addToCart(productId) {
  const product = appState.products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = appState.cart.find(item => item.product.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    appState.cart.push({ product, qty: 1 });
  }

  saveCart();
  renderCartDrawer();
  showToast(`Berhasil menambahkan ${product.name} ke keranjang`);

  const cartDrawer = document.getElementById('cartDrawer');
  if (cartDrawer) cartDrawer.classList.add('open');
}

// Render Cart Drawer
function renderCartDrawer() {
  const cartBody = document.getElementById('cartBody');
  const cartTotal = document.getElementById('cartTotal');
  if (!cartBody) return;

  if (appState.cart.length === 0) {
    cartBody.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
        <i data-lucide="shopping-bag" style="width: 48px; height: 48px; margin-bottom: 0.8rem; opacity: 0.5;"></i>
        <p>Keranjang Anda masih kosong.</p>
      </div>
    `;
    if (cartTotal) cartTotal.textContent = 'Rp 0';
    refreshLucideIcons();
    return;
  }

  let total = 0;
  cartBody.innerHTML = appState.cart.map(item => {
    const subtotal = item.product.price * item.qty;
    total += subtotal;
    return `
      <div class="cart-item">
        <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img" />
        <div class="cart-item-info">
          <h4 style="font-size: 0.9rem; color: #FFF;">${item.product.name}</h4>
          <p style="font-size: 0.8rem; color: var(--liquid-neon);">Rp ${item.product.price.toLocaleString('id-ID')} / kg</p>
          <p style="font-size: 0.75rem; color: var(--text-muted);">Grade ${item.product.grade} ${item.product.isOrganic ? '• Organik' : ''}</p>
        </div>
        <div class="cart-qty-control">
          <button class="qty-btn" onclick="updateCartQty('${item.product.id}', -1)">-</button>
          <span style="font-weight: 700; font-size: 0.85rem;">${item.qty} kg</span>
          <button class="qty-btn" onclick="updateCartQty('${item.product.id}', 1)">+</button>
        </div>
      </div>
    `;
  }).join('');

  if (cartTotal) cartTotal.textContent = `Rp ${total.toLocaleString('id-ID')}`;
  refreshLucideIcons();
}

function updateCartQty(productId, change) {
  const item = appState.cart.find(i => i.product.id === productId);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    appState.cart = appState.cart.filter(i => i.product.id !== productId);
  }

  saveCart();
  renderCartDrawer();
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const count = appState.cart.reduce((sum, i) => sum + i.qty, 0);
  badge.textContent = count;
  if (count > 0) {
    badge.style.display = 'flex';
  } else {
    badge.style.display = 'none';
  }
}

// Open Checkout Modal
function openCheckoutModal() {
  if (appState.cart.length === 0) {
    showToast('Keranjang Anda kosong!');
    return;
  }

  // Auto close Cart Drawer so it doesn't overlap behind the checkout modal
  const cartDrawer = document.getElementById('cartDrawer');
  if (cartDrawer) {
    cartDrawer.classList.remove('open');
  }

  const modal = document.getElementById('checkoutModal');
  if (!modal) return;

  renderCheckoutSummary();

  modal.classList.add('active');
  refreshLucideIcons();
}

function renderCheckoutSummary() {
  const summaryBox = document.getElementById('checkoutSummary');
  if (!summaryBox) return;

  const courier = document.getElementById('checkoutCourier')?.value || 'TaniExpress';
  const distance = parseInt(document.getElementById('deliveryDistance')?.value || '3', 10);

  let subtotal = 0;
  const itemRows = appState.cart.map(item => {
    const itemSubtotal = item.product.price * item.qty;
    subtotal += itemSubtotal;
    return `
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.4rem; color: var(--text-muted);">
        <span>${item.product.name} (${item.qty} kg)</span>
        <span>Rp ${itemSubtotal.toLocaleString('id-ID')}</span>
      </div>
    `;
  }).join('');

  let shippingFee = 0;
  let shippingText = 'Rp 0 (Bebas Ongkir)';
  if (courier === 'AmbilDirect') {
    shippingFee = 0;
    shippingText = 'Rp 0 (Bebas Ongkir Ambil Kebun)';
  } else {
    shippingFee = distance * 5000;
    shippingText = `Rp ${shippingFee.toLocaleString('id-ID')} (${distance} km × Rp 5.000)`;
  }

  const grandTotal = subtotal + shippingFee;

  summaryBox.innerHTML = `
    ${itemRows}
    <hr style="border: none; border-top: 1px dashed var(--glass-border); margin: 0.6rem 0;" />
    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.4rem; color: var(--text-muted);">
      <span>Subtotal Sayuran:</span>
      <span>Rp ${subtotal.toLocaleString('id-ID')}</span>
    </div>
    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.6rem; color: ${courier === 'AmbilDirect' ? 'var(--liquid-gold)' : 'var(--liquid-neon)'}; font-weight: 600;">
      <span>Biaya Pengiriman:</span>
      <span>${shippingText}</span>
    </div>
    <hr style="border: none; border-top: 1px solid var(--glass-border); margin: 0.6rem 0;" />
    <div style="display: flex; justify-content: space-between; font-weight: 800; font-size: 1.15rem; color: var(--liquid-neon);">
      <span>Total Pembayaran:</span>
      <span>Rp ${grandTotal.toLocaleString('id-ID')}</span>
    </div>
  `;
}

function updateDeliveryDistance(val) {
  const hidden = document.getElementById('deliveryDistance');
  const display = document.getElementById('distanceDisplay');
  if (hidden) hidden.value = val;
  if (display) display.textContent = `${val} km`;
  renderCheckoutSummary();
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('checkoutName').value;
  const address = document.getElementById('checkoutAddress').value;
  const courier = document.getElementById('checkoutCourier').value;
  const payment = document.getElementById('checkoutPayment').value;
  const distance = parseInt(document.getElementById('deliveryDistance')?.value || '3', 10);

  const subtotal = appState.cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
  const shippingFee = (courier === 'AmbilDirect') ? 0 : (distance * 5000);
  const grandTotal = subtotal + shippingFee;

  const newTx = {
    id: 'TX-' + Date.now().toString().slice(-6),
    date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
    items: [...appState.cart],
    subtotal,
    shippingFee,
    distance: (courier === 'AmbilDirect') ? 0 : distance,
    total: grandTotal,
    buyerName: name,
    address,
    courier,
    payment,
    status: 'Dikemas oleh Petani'
  };

  appState.transactions.unshift(newTx);
  saveTransactions();

  appState.cart = [];
  saveCart();

  closeModal('checkoutModal');
  const cartDrawer = document.getElementById('cartDrawer');
  if (cartDrawer) cartDrawer.classList.remove('open');

  showToast('Pesanan berhasil dibuat! Petani sedang menyiapkan produk.');
  openTransactionHistoryModal();
}

// Open Transaction History Modal
function openTransactionHistoryModal() {
  const modal = document.getElementById('historyModal');
  const container = document.getElementById('historyList');
  if (!modal || !container) return;

  if (appState.transactions.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
        <i data-lucide="receipt" style="width: 36px; height: 36px; margin-bottom: 0.5rem; opacity: 0.5;"></i>
        <p>Belum ada riwayat transaksi.</p>
      </div>
    `;
  } else {
    container.innerHTML = appState.transactions.map(tx => `
      <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); padding: 1rem; border-radius: 14px; margin-bottom: 1rem;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.85rem;">
          <span style="font-weight: 700; color: var(--liquid-neon);">${tx.id}</span>
          <span style="color: var(--text-muted);">${tx.date}</span>
        </div>
        <div style="font-size: 0.85rem; margin-bottom: 0.5rem;">
          ${tx.items.map(i => `<div>- ${i.product.name} (${i.qty} kg)</div>`).join('')}
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 0.5rem; font-size: 0.85rem;">
          <span style="background: rgba(16, 185, 129, 0.2); color: var(--liquid-neon); padding: 0.2rem 0.6rem; border-radius: 10px; font-weight: 600; display: inline-flex; align-items: center; gap: 0.3rem;">
            <i data-lucide="truck" style="width: 14px; height: 14px;"></i> ${tx.status}
          </span>
          <span style="font-weight: 800; color: #FFF;">Rp ${tx.total.toLocaleString('id-ID')}</span>
        </div>
      </div>
    `).join('');
  }

  modal.classList.add('active');
  refreshLucideIcons();
}

// Farmer Upload Product Handler
function handleProductUpload(e) {
  e.preventDefault();
  const name = document.getElementById('prodName').value;
  const category = document.getElementById('prodCategory').value;
  const grade = document.getElementById('prodGrade').value;
  const isOrganic = document.getElementById('prodOrganic').checked;
  const price = parseInt(document.getElementById('prodPrice').value, 10);
  const stock = parseInt(document.getElementById('prodStock').value, 10);
  const desc = document.getElementById('prodDesc').value;
  const tagsStr = document.getElementById('prodTags').value;

  const tags = tagsStr.split(',').map(t => t.trim().toLowerCase()).filter(t => t.length > 0);
  if (!tags.includes('segar')) tags.push('segar');

  const newProduct = {
    id: 'prod-' + Date.now(),
    name,
    category,
    grade,
    isOrganic,
    price,
    stock,
    farmerId: 'farm-1',
    farmerName: 'Pak Joko (Kebun Tani Anda)',
    farmerLocation: 'Lembang, Bandung',
    farmerRating: 5.0,
    farmerTransactions: 1,
    harvestDate: 'Panen Baru',
    freshnessScore: 1.0,
    image: isOrganic ? 'assets/images/bayam.png' : 'assets/images/tomat.png',
    description: desc || 'Hasil panen segar langsung dari kebun.',
    tags: tags.length ? tags : ['segar', 'lokal', 'premium']
  };

  appState.products.unshift(newProduct);
  saveProducts();

  document.getElementById('uploadProductForm').reset();
  showToast(`Produk "${name}" berhasil diupload ke Katalog!`);
  renderFarmerDashboard();
  renderApp();
}

// Render Farmer Dashboard
function renderFarmerDashboard() {
  const myProductsList = document.getElementById('farmerProductsList');
  if (!myProductsList) return;

  const farmerProds = appState.products.filter(p => p.farmerId === 'farm-1');

  myProductsList.innerHTML = farmerProds.map(p => `
    <div style="display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); padding: 0.9rem 1.1rem; border-radius: 14px; margin-bottom: 0.8rem;">
      <div style="display: flex; align-items: center; gap: 0.9rem;">
        <img src="${p.image}" style="width: 48px; height: 48px; border-radius: 10px; object-fit: cover;" />
        <div>
          <h4 style="font-size: 0.9rem; color: #FFF;">${p.name}</h4>
          <span style="font-size: 0.78rem; color: var(--text-muted);">Grade ${p.grade} • Stok: ${p.stock} kg</span>
        </div>
      </div>
      <div style="text-align: right;">
        <div style="font-weight: 700; color: var(--liquid-neon);">Rp ${p.price.toLocaleString('id-ID')}</div>
        <span style="font-size: 0.75rem; color: var(--liquid-gold); display: inline-flex; align-items: center; gap: 0.2rem;">
          <i data-lucide="star" style="width: 12px; height: 12px;"></i> ${p.farmerRating}
        </span>
      </div>
    </div>
  `).join('');

  refreshLucideIcons();
}

// Algorithm Inspection Modal Function
function inspectCosineMath(prodAId, prodBId) {
  const prodA = appState.products.find(p => p.id === prodAId) || appState.products[0];
  const prodB = appState.products.find(p => p.id === prodBId) || appState.products[1];

  const explanation = window.CosineEngine.getVectorExplanation(prodA, prodB);

  const modal = document.getElementById('algorithmModal');
  const contentBox = document.getElementById('algorithmDetails');
  if (!modal || !contentBox) return;

  contentBox.innerHTML = `
    <h3 style="color: var(--liquid-neon); font-size: 1.25rem; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
      <i data-lucide="calculator" style="width: 24px; height: 24px;"></i> Analisis Cosine Similarity Vector
    </h3>
    <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;">
      Kalkulasi kecocokan berbasis fitur antara <strong>${explanation.productA.name}</strong> dan <strong>${explanation.productB.name}</strong>.
    </p>

    <div class="math-card">
      <div>CosineSim(A, B) = (A • B) / (||A|| × ||B||)</div>
      <div style="margin-top: 0.4rem;">= ${explanation.dotProduct} / (${explanation.normA} × ${explanation.normB})</div>
      <div style="margin-top: 0.4rem; font-size: 1.1rem; color: var(--liquid-gold); font-weight: bold;">
        = ${explanation.cosineSimilarity.toFixed(4)} (${explanation.percentage}% Match)
      </div>
    </div>

    <h4 style="font-size: 0.95rem; color: #FFF; margin-top: 1.2rem;">Breakdown Kontribusi Vektor Fitur:</h4>
    <table class="vector-table">
      <thead>
        <tr>
          <th>Fitur (Feature)</th>
          <th>Vektor A</th>
          <th>Vektor B</th>
          <th>Dot Product</th>
        </tr>
      </thead>
      <tbody>
        ${explanation.componentContributions.map(c => `
          <tr>
            <td><code>${c.feature}</code></td>
            <td>${c.valA}</td>
            <td>${c.valB}</td>
            <td style="color: var(--liquid-neon); font-weight: bold;">${c.product}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  modal.classList.add('active');
  refreshLucideIcons();
}

// Modal helper
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

// Toast helper
function showToast(message) {
  const toast = document.getElementById('toastMsg');
  if (!toast) return;
  toast.querySelector('.toast-text').textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// Interactive Selection Handlers for Checkout
function selectCourierOption(val, element) {
  document.querySelectorAll('.courier-grid .option-card').forEach(card => card.classList.remove('active'));
  element.classList.add('active');
  const hiddenInput = document.getElementById('checkoutCourier');
  if (hiddenInput) hiddenInput.value = val;

  const distanceGroup = document.getElementById('distanceGroup');
  if (distanceGroup) {
    if (val === 'AmbilDirect') {
      distanceGroup.style.opacity = '0.35';
      distanceGroup.style.pointerEvents = 'none';
    } else {
      distanceGroup.style.opacity = '1';
      distanceGroup.style.pointerEvents = 'auto';
    }
  }

  renderCheckoutSummary();
}

function selectPaymentOption(val, element) {
  document.querySelectorAll('.payment-grid .payment-card').forEach(card => card.classList.remove('active'));
  element.classList.add('active');
  const hiddenInput = document.getElementById('checkoutPayment');
  if (hiddenInput) hiddenInput.value = val;
}

// Global exposure
window.addToCart = addToCart;
window.updateCartQty = updateCartQty;
window.openCheckoutModal = openCheckoutModal;
window.openTransactionHistoryModal = openTransactionHistoryModal;
window.inspectCosineMath = inspectCosineMath;
window.closeModal = closeModal;
window.selectCourierOption = selectCourierOption;
window.selectPaymentOption = selectPaymentOption;
window.updateDeliveryDistance = updateDeliveryDistance;
