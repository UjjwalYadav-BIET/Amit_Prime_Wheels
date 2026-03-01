// ================================================================
//  AMIT PRIME WHEELS — Booking Logic
// ================================================================

let currentCar = null;
let selectedPayment = 'razorpay';
let currentStep = 1;

// ── Load car data from URL param ──
function initBookingPage() {
  const params = new URLSearchParams(window.location.search);
  const carId = parseInt(params.get('id'));
  if (!carId) { window.location.href = 'cars.html'; return; }
  currentCar = APW_DATA.cars.find(c => c.id === carId);
  if (!currentCar) { window.location.href = 'cars.html'; return; }

  renderCarSummary();
  setDefaultDates();
  bindBookingEvents();
  prefillUserData();
}

function initCarDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const carId = parseInt(params.get('id'));
  if (!carId) { window.location.href = 'cars.html'; return; }
  const car = APW_DATA.cars.find(c => c.id === carId);
  if (!car) { window.location.href = 'cars.html'; return; }
  renderCarDetail(car);
}

function renderCarDetail(car) {
  document.title = `${car.name} — Amit Prime Wheels`;

  // Breadcrumb
  document.getElementById('breadcrumb-car')?.innerText && (document.getElementById('breadcrumb-car').textContent = car.name);

  // Main image — real photo
  const mainPhoto = document.getElementById('detail-main-photo');
  if (mainPhoto) { mainPhoto.src = car.image; mainPhoto.alt = car.name; }
  // Populate thumbnails with same image (different Unsplash transforms for variety)
  const thumbVariants = [
    car.image,
    car.image.replace('q=80','q=80&crop=entropy'),
    car.image.replace('w=800&h=500','w=800&h=500').replace('q=80','q=70'),
    car.image.replace('fit=crop','fit=crop').replace('w=800','w=800'),
  ];
  thumbVariants.forEach((src,i) => {
    const t = document.getElementById('thumb-'+i);
    if(t){ t.src=src; t.alt=car.name+' view '+(i+1); }
  });

  // Info
  const fillEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  fillEl('detail-name', car.name);
  fillEl('detail-model', car.model);
  fillEl('detail-price', formatINR(car.price));
  fillEl('detail-city', car.city);
  fillEl('detail-rating', car.rating);
  fillEl('detail-reviews', car.reviews + ' reviews');
  fillEl('detail-year', car.year);
  fillEl('detail-fuel', car.fuel);
  fillEl('detail-transmission', car.transmission);
  fillEl('detail-seats', car.seats + ' seats');
  fillEl('detail-mileage', car.fuel === 'Electric' ? '437 km range' : car.mileage + ' km/l');
  fillEl('detail-color', car.color);
  fillEl('detail-category', car.category);

  // Category badge
  const catBadge = document.getElementById('detail-cat-badge');
  if (catBadge) { catBadge.textContent = car.category; catBadge.className = `badge badge-${car.category === 'Luxury' ? 'gold' : 'saffron'}`; }

  // Availability
  const availEl = document.getElementById('detail-availability');
  if (availEl) {
    availEl.innerHTML = car.available
      ? '<span class="badge badge-success">✓ Available Now</span>'
      : '<span class="badge badge-error">Currently Unavailable</span>';
  }

  // Features
  const featuresEl = document.getElementById('detail-features');
  if (featuresEl) {
    featuresEl.innerHTML = (car.features || []).map(f =>
      `<div class="spec-item"><i class="fas fa-check" style="color:var(--success)"></i>${f}</div>`
    ).join('');
  }

  // Book Now button
  const bookBtn = document.getElementById('detail-book-btn');
  if (bookBtn) {
    if (car.available) { bookBtn.href = `booking.html?id=${car.id}`; }
    else { bookBtn.textContent = 'Currently Unavailable'; bookBtn.classList.add('btn-ghost'); bookBtn.removeAttribute('href'); }
  }

  // Similar cars
  const similarGrid = document.getElementById('similar-cars-grid');
  if (similarGrid) {
    const similar = APW_DATA.cars.filter(c => c.category === car.category && c.id !== car.id).slice(0, 3);
    similarGrid.innerHTML = similar.map(renderCarCard).join('');
    setTimeout(() => document.querySelectorAll('.animate-up').forEach(el => el.classList.add('in-view')), 100);
  }

  // Date calculation in detail page
  const pickupEl = document.getElementById('detail-pickup');
  const returnEl = document.getElementById('detail-return');
  if (pickupEl && returnEl) {
    pickupEl.min = getTodayStr();
    returnEl.min = getTomorrowStr();
    [pickupEl, returnEl].forEach(el => el.addEventListener('change', () => calcDetailPrice(car)));
  }
}

function calcDetailPrice(car) {
  const pickup = document.getElementById('detail-pickup')?.value;
  const ret = document.getElementById('detail-return')?.value;
  const resultEl = document.getElementById('detail-price-result');
  if (!pickup || !ret || !resultEl) return;
  const days = calcDays(pickup, ret);
  if (days <= 0) { showToast('Return date must be after pickup date', 'error'); return; }
  const { base, gst, total } = calcTotal(car.price, days);
  resultEl.innerHTML = `
    <div style="background:var(--ivory);border-radius:var(--radius-sm);padding:16px;margin-top:12px;border:1px solid var(--border)">
      <div class="price-row"><span>${formatINR(car.price)} × ${days} day${days>1?'s':''}</span><span>${formatINR(base)}</span></div>
      <div class="price-row"><span>GST (18%)</span><span>${formatINR(gst)}</span></div>
      <div class="price-row total"><span>Total</span><span class="price-val">${formatINR(total)}</span></div>
    </div>`;
  resultEl.style.display = 'block';

  const bookBtn = document.getElementById('detail-book-btn');
  if (bookBtn && car.available) bookBtn.href = `booking.html?id=${car.id}&pickup=${pickup}&return=${ret}`;
}

// ── Booking Page ──
function renderCarSummary() {
  if (!currentCar) return;
  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  // Set image instead of emoji
  const imgEl = document.getElementById('summary-car-emoji');
  if (imgEl) {
    if (currentCar.image) {
      imgEl.innerHTML = `<img src="${currentCar.image}" alt="${currentCar.name}" style="width:64px;height:48px;object-fit:cover;border-radius:6px;display:block"/>`;
    } else {
      imgEl.textContent = '🚗';
    }
  }
  setEl('summary-car-name', currentCar.name);
  setEl('summary-car-info', `${currentCar.category} · ${currentCar.city} · ${currentCar.fuel} · ${currentCar.transmission}`);
  setEl('summary-price-per-day', formatINR(currentCar.price) + '/day');
  document.title = `Book ${currentCar.name} — Amit Prime Wheels`;
}

function setDefaultDates() {
  const pickupEl = document.getElementById('b-pickup');
  const returnEl = document.getElementById('b-return');
  if (!pickupEl || !returnEl) return;

  const params = new URLSearchParams(window.location.search);
  const pickupParam = params.get('pickup');
  const returnParam = params.get('return');

  pickupEl.min = getTodayStr();
  returnEl.min = getTomorrowStr();

  if (pickupParam) pickupEl.value = pickupParam;
  else pickupEl.value = getTomorrowStr();
  if (returnParam) returnEl.value = returnParam;
  else {
    const d = new Date(pickupEl.value); d.setDate(d.getDate() + 3);
    returnEl.value = d.toISOString().split('T')[0];
  }
  updateBookingSummary();
}

function bindBookingEvents() {
  document.getElementById('b-pickup')?.addEventListener('change', () => { updateReturnMin(); updateBookingSummary(); });
  document.getElementById('b-return')?.addEventListener('change', updateBookingSummary);
  document.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedPayment = opt.dataset.payment;
      const radioEl = opt.querySelector('input[type="radio"]');
      if (radioEl) radioEl.checked = true;
    });
  });
}

function updateReturnMin() {
  const pickup = document.getElementById('b-pickup')?.value;
  const returnEl = document.getElementById('b-return');
  if (pickup && returnEl) {
    returnEl.min = pickup;
    if (returnEl.value <= pickup) {
      const d = new Date(pickup); d.setDate(d.getDate() + 1);
      returnEl.value = d.toISOString().split('T')[0];
    }
  }
}

function updateBookingSummary() {
  if (!currentCar) return;
  const pickup = document.getElementById('b-pickup')?.value;
  const ret = document.getElementById('b-return')?.value;
  if (!pickup || !ret) return;
  const days = calcDays(pickup, ret);
  if (days <= 0) return;
  const { base, gst, total } = calcTotal(currentCar.price, days);

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('summary-pickup', formatDate(pickup));
  set('summary-return', formatDate(ret));
  set('summary-days', days + ' day' + (days > 1 ? 's' : ''));
  set('summary-base', formatINR(base));
  set('summary-gst', formatINR(gst));
  set('summary-total', formatINR(total));
  set('book-btn-price', formatINR(total));
}

function prefillUserData() {
  const user = APW_DATA.user;
  const setVal = (id, val) => { const el = document.getElementById(id); if (el && val) el.value = val; };
  setVal('b-name', user.name);
  setVal('b-email', user.email);
  setVal('b-phone', user.phone);
  setVal('b-license', user.drivingLicense);
}

// ── Submit Booking ──
function submitBooking() {
  const name = document.getElementById('b-name')?.value.trim();
  const email = document.getElementById('b-email')?.value.trim();
  const phone = document.getElementById('b-phone')?.value.trim();
  const license = document.getElementById('b-license')?.value.trim();
  const pickup = document.getElementById('b-pickup')?.value;
  const ret = document.getElementById('b-return')?.value;
  const terms = document.getElementById('b-terms')?.checked;

  if (!name || !email || !phone || !license) { showToast('Please fill in all required fields', 'error'); return; }
  if (!pickup || !ret) { showToast('Please select pickup and return dates', 'error'); return; }
  if (calcDays(pickup, ret) <= 0) { showToast('Return date must be after pickup date', 'error'); return; }
  if (!terms) { showToast('Please accept the terms & conditions', 'error'); return; }

  const days = calcDays(pickup, ret);
  const { base, gst, total } = calcTotal(currentCar.price, days);

  // Simulate payment
  const btn = document.getElementById('book-submit-btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Payment…'; }

  const delay = selectedPayment === 'cod' ? 800 : 1800;
  setTimeout(() => {
    showBookingSuccess({ carName: currentCar.name, carImage: currentCar.image, pickup, ret, days, total, payment: selectedPayment });
  }, delay);
}

function showBookingSuccess({ carName, carImage, pickup, ret, days, total, payment }) {
  const bookingId = generateBookingId();
  const successSection = document.getElementById('booking-success');
  const formSection = document.getElementById('booking-form-section');

  if (formSection) formSection.style.display = 'none';
  if (successSection) {
    successSection.style.display = 'block';
    successSection.scrollIntoView({ behavior: 'smooth' });

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('success-booking-id', bookingId);
    set('success-car-name', carName);
    set('success-pickup', formatDate(pickup));
    set('success-return', formatDate(ret));
    set('success-days', days + ' day' + (days > 1 ? 's' : ''));
    set('success-total', formatINR(total));
    set('success-payment', payment.charAt(0).toUpperCase() + payment.slice(1));
    // Set image
    const emojiEl = document.getElementById('success-car-emoji');
    if (emojiEl) {
      if (carImage) {
        emojiEl.innerHTML = `<img src="${carImage}" alt="${carName}" style="width:80px;height:56px;object-fit:cover;border-radius:8px;display:block"/>`;
      } else {
        emojiEl.textContent = '🚗';
      }
    }
  }
  showToast('Booking confirmed! 🎉', 'success');
}

// ── Hero carousel ──
let heroCarIdx = 0;
const heroCars = APW_DATA.cars.filter(c => c.available).slice(0, 4);

function initHeroCarousel() {
  if (!heroCars.length) return;
  renderHeroCar(0);
  setInterval(() => { heroCarIdx = (heroCarIdx + 1) % heroCars.length; renderHeroCar(heroCarIdx); }, 3200);
}

function renderHeroCar(idx) {
  const car = heroCars[idx];
  if (!car) return;
  const emojiEl = document.getElementById('hero-car-emoji');
  const nameEl = document.getElementById('hero-car-name');
  const priceEl = document.getElementById('hero-car-price');
  const catEl = document.getElementById('hero-car-cat');
  if (emojiEl) {
    emojiEl.style.opacity = 0;
    setTimeout(() => {
      if (car.image) {
        emojiEl.innerHTML = `<img src="${car.image}" alt="${car.name}" style="width:100%;max-width:340px;height:220px;object-fit:cover;border-radius:12px;display:block;margin:0 auto;box-shadow:0 20px 60px rgba(0,0,0,0.35)"/>`;
      } else {
        emojiEl.textContent = '🚗';
      }
      emojiEl.style.opacity = 1;
    }, 200);
  }
  if (nameEl) nameEl.textContent = car.name;
  if (priceEl) priceEl.innerHTML = formatINR(car.price) + '<span>/day</span>';
  if (catEl) catEl.textContent = car.category;
  document.querySelectorAll('.hero-dot').forEach((dot, i) => dot.classList.toggle('active', i === idx));
}
