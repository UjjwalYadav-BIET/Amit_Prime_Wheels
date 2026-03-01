// ================================================================
//  AMIT PRIME WHEELS — Main Utilities
// ================================================================

// ── Page Loader ──
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('page-loader');
    if (loader) { loader.classList.add('fade-out'); setTimeout(() => loader.remove(), 500); }
  }, 900);
});

// ── Navbar ──
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const isHero = nav.classList.contains('hero-nav');
  const scrollThreshold = isHero ? 80 : 10;

  const handleScroll = () => {
    if (window.scrollY > scrollThreshold) nav.classList.add('solid');
    else nav.classList.remove('solid');
  };
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Toggle mobile menu
  const toggle = document.querySelector('.navbar-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    document.querySelector('.mobile-nav-close')?.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  // Active nav link
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // User dropdown
  const userBtn = document.querySelector('.user-avatar-btn');
  const userDrop = document.querySelector('.user-dropdown');
  if (userBtn && userDrop) {
    userBtn.addEventListener('click', (e) => { e.stopPropagation(); userDrop.classList.toggle('open'); });
    document.addEventListener('click', () => userDrop.classList.remove('open'));
  }
}

// ── Scroll Animations ──
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));
}

// ── Back to Top ──
function initBackTop() {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── Toast Notifications ──
let toastContainer;
function getToastContainer() {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }
  return toastContainer;
}

function showToast(message, type = 'info', duration = 3500) {
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || '💬'}</span><span class="toast-msg">${message}</span>`;
  getToastContainer().appendChild(toast);
  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 350);
  }, duration);
}

// ── Formatters ──
function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function calcDays(pickup, returnDate) {
  const d1 = new Date(pickup), d2 = new Date(returnDate);
  const diff = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

function calcTotal(pricePerDay, days, gstRate = 0.18) {
  const base = pricePerDay * days;
  const gst = Math.round(base * gstRate);
  return { base, gst, total: base + gst };
}

function getStatusBadgeClass(status) {
  const map = { active: 'badge-saffron', completed: 'badge-success', cancelled: 'badge-error', pending: 'badge-warning' };
  return map[status] || 'badge-neutral';
}

function generateBookingId() {
  return 'APW-' + new Date().getFullYear() + '-' + Math.random().toString(36).toUpperCase().slice(2, 8);
}

// ── Car Card Renderer ──
function renderCarCard(car) {
  const isAvailable = car.available;
  // Fallback gradient backgrounds per category if image fails
  const fallbackGrad = {
    Hatchback: 'linear-gradient(135deg,#F0EDE4,#E8E3D8)',
    Sedan:     'linear-gradient(135deg,#E8E3D8,#DDD8CC)',
    SUV:       'linear-gradient(135deg,#E3E0D8,#D8D4C8)',
    Luxury:    'linear-gradient(135deg,#2A2520,#1C1C1E)',
  };
  return `
  <div class="car-card animate-up" data-car-id="${car.id}" onclick="window.location.href='car-details.html?id=${car.id}'">
    <div class="car-card-image">
      <img
        src="${car.image}"
        alt="${car.name}"
        class="car-card-img"
        loading="lazy"
        onerror="this.style.display='none';this.parentElement.style.background='${fallbackGrad[car.category] || fallbackGrad.Sedan}'"
      />
      <div class="car-card-tags">
        <span class="badge badge-${car.category === 'Luxury' ? 'gold' : 'saffron'}">${car.category}</span>
        ${car.fuel === 'Electric' ? '<span class="badge badge-success">⚡ EV</span>' : ''}
      </div>
      <div class="car-${isAvailable ? 'available' : 'unavailable'}-dot"></div>
      ${!isAvailable ? '<div class="car-card-overlay-unavail">Unavailable</div>' : ''}
    </div>
    <div class="car-card-body">
      <div class="car-card-location">
        <i class="fas fa-map-marker-alt" style="color:var(--saffron)"></i>
        ${car.city}
        <span style="margin-left:auto;color:var(--gold)">★ ${car.rating}</span>
      </div>
      <div class="car-card-name">${car.name}</div>
      <div class="car-card-model">${car.model}</div>
      <div class="car-specs-mini">
        <div class="spec-item"><i class="fas fa-gas-pump"></i>${car.fuel}</div>
        <div class="spec-item"><i class="fas fa-cog"></i>${car.transmission}</div>
        <div class="spec-item"><i class="fas fa-users"></i>${car.seats} Seats</div>
        <div class="spec-item"><i class="fas fa-tachometer-alt"></i>${car.fuel === 'Electric' ? '437km' : car.mileage + ' km/l'}</div>
      </div>
      <div class="car-card-footer">
        <div>
          <div class="car-price">${formatINR(car.price)}</div>
          <div class="car-price-label">per day + taxes</div>
        </div>
        <div class="car-card-actions" onclick="event.stopPropagation()">
          <a href="car-details.html?id=${car.id}" class="btn btn-ghost btn-sm"><i class="fas fa-eye"></i></a>
          ${isAvailable
            ? `<a href="booking.html?id=${car.id}" class="btn btn-primary btn-sm">Book</a>`
            : `<span class="badge badge-error" style="padding:8px 12px">Booked</span>`
          }
        </div>
      </div>
    </div>
  </div>`;
}

// ── Smooth scroll for anchor links ──
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
}

// ── Date Helpers ──
function getTodayStr() { return new Date().toISOString().split('T')[0]; }
function getTomorrowStr() {
  const d = new Date(); d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

// ──────────────────────────────────────────
//  DARK / LIGHT MODE
// ──────────────────────────────────────────
let isDark = false;

function initTheme() {
  // Check in-memory preference (or default to light)
  applyTheme(isDark);
}

function toggleTheme() {
  isDark = !isDark;
  applyTheme(isDark);
}

function applyTheme(dark) {
  const root = document.documentElement;
  root.setAttribute('data-theme', dark ? 'dark' : 'light');

  // Update all toggle buttons icons & labels
  document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
    const icon = btn.querySelector('i');
    const label = btn.querySelector('.theme-label');
    if (icon) icon.className = dark ? 'fas fa-sun' : 'fas fa-moon';
    if (label) label.textContent = dark ? 'Light' : 'Dark';
    btn.title = dark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  });
}

// ── Initialize all ──
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();
  initBackTop();
  initSmoothScroll();
  initTheme();
});
