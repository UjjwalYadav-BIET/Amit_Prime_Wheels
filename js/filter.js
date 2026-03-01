// ================================================================
//  AMIT PRIME WHEELS — Car Filter Logic
// ================================================================

let allCars = [];
let filteredCars = [];
let displayCount = 9;
const INCREMENT = 6;

// Active filters state
const filters = {
  search: '',
  categories: [],
  cities: [],
  fuels: [],
  transmissions: [],
  maxPrice: 10000,
  availableOnly: false,
  sortBy: 'featured'
};

function initFilters() {
  allCars = APW_DATA.cars;
  filteredCars = [...allCars];
  renderFilteredCars();
  bindFilterEvents();
  updateFilterCounts();
  readURLParams();
}

function readURLParams() {
  const params = new URLSearchParams(window.location.search);
  const cityParam = params.get('city');
  const catParam = params.get('category');
  const fuelParam = params.get('fuel');

  if (cityParam) {
    filters.cities = [cityParam];
    const cbCity = document.querySelector(`.filter-option input[value="${cityParam}"]`);
    if (cbCity) cbCity.checked = true;
  }
  if (catParam) {
    filters.categories = [catParam];
    const cbCat = document.querySelector(`.filter-option input[value="${catParam}"]`);
    if (cbCat) cbCat.checked = true;
  }
  if (fuelParam) {
    filters.fuels = [fuelParam];
    const cbFuel = document.querySelector(`.filter-option input[value="${fuelParam}"]`);
    if (cbFuel) cbFuel.checked = true;
  }
  if (cityParam || catParam || fuelParam) applyFilters();
}

function bindFilterEvents() {
  // Search
  const searchInput = document.getElementById('car-search');
  if (searchInput) {
    let debounce;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => { filters.search = e.target.value.trim().toLowerCase(); applyFilters(); }, 280);
    });
  }

  // Sort
  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    filters.sortBy = e.target.value; applyFilters();
  });

  // Price range
  const priceRange = document.getElementById('price-range');
  if (priceRange) {
    priceRange.addEventListener('input', (e) => {
      filters.maxPrice = parseInt(e.target.value);
      document.getElementById('price-max-val').textContent = formatINR(filters.maxPrice);
      applyFilters();
    });
  }

  // Available only
  document.getElementById('available-only')?.addEventListener('change', (e) => {
    filters.availableOnly = e.checked; applyFilters();
  });

  // Checkboxes (category, city, fuel, transmission)
  document.querySelectorAll('.filter-cb').forEach(cb => {
    cb.addEventListener('change', () => {
      const group = cb.dataset.group;
      const val = cb.value;
      if (!filters[group]) filters[group] = [];
      if (cb.checked) { if (!filters[group].includes(val)) filters[group].push(val); }
      else { filters[group] = filters[group].filter(v => v !== val); }
      applyFilters();
    });
  });

  // Quick filter tags
  document.querySelectorAll('.filter-tag[data-cat]').forEach(tag => {
    tag.addEventListener('click', () => {
      const cat = tag.dataset.cat;
      if (cat === 'all') { filters.categories = []; document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active')); tag.classList.add('active'); }
      else {
        document.querySelector('.filter-tag[data-cat="all"]')?.classList.remove('active');
        tag.classList.toggle('active');
        const idx = filters.categories.indexOf(cat);
        if (idx === -1) filters.categories.push(cat);
        else filters.categories.splice(idx, 1);
        if (filters.categories.length === 0) document.querySelector('.filter-tag[data-cat="all"]')?.classList.add('active');
      }
      applyFilters();
    });
  });

  // Reset
  document.getElementById('filter-reset')?.addEventListener('click', resetFilters);
}

function applyFilters() {
  filteredCars = allCars.filter(car => {
    // Search
    if (filters.search && !(`${car.name} ${car.model} ${car.category} ${car.city} ${car.fuel}`.toLowerCase().includes(filters.search))) return false;
    // Category
    if (filters.categories.length && !filters.categories.includes(car.category)) return false;
    // City
    if (filters.cities.length && !filters.cities.includes(car.city)) return false;
    // Fuel
    if (filters.fuels.length && !filters.fuels.includes(car.fuel)) return false;
    // Transmission
    if (filters.transmissions.length && !filters.transmissions.includes(car.transmission)) return false;
    // Price
    if (car.price > filters.maxPrice) return false;
    // Available
    if (filters.availableOnly && !car.available) return false;
    return true;
  });

  // Sort
  filteredCars = sortCars(filteredCars, filters.sortBy);

  displayCount = 9;
  renderFilteredCars();
  updateFilterCounts();
}

function sortCars(cars, sortBy) {
  const sorted = [...cars];
  switch (sortBy) {
    case 'price-asc':   return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':  return sorted.sort((a, b) => b.price - a.price);
    case 'name-asc':    return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'rating-desc': return sorted.sort((a, b) => b.rating - a.rating);
    default:            return sorted; // featured
  }
}

function renderFilteredCars() {
  const grid = document.getElementById('cars-grid');
  const countEl = document.getElementById('cars-count');
  const loadMoreBtn = document.getElementById('load-more-btn');

  if (!grid) return;

  const carsToShow = filteredCars.slice(0, displayCount);
  countEl && (countEl.textContent = `${filteredCars.length} car${filteredCars.length !== 1 ? 's' : ''} found`);

  if (filteredCars.length === 0) {
    grid.innerHTML = `
    <div class="empty-state" style="grid-column:1/-1">
      <div class="empty-state-icon">🔍</div>
      <h3>No cars match your filters</h3>
      <p>Try adjusting your search criteria or <button class="btn btn-outline btn-sm" onclick="resetFilters()" style="margin-top:10px">Reset Filters</button></p>
    </div>`;
  } else {
    grid.innerHTML = carsToShow.map(renderCarCard).join('');
    // Trigger animations
    setTimeout(() => document.querySelectorAll('.animate-up').forEach(el => { el.classList.add('in-view'); }), 50);
  }

  if (loadMoreBtn) {
    loadMoreBtn.style.display = displayCount < filteredCars.length ? 'inline-flex' : 'none';
  }
}

function loadMoreCars() {
  displayCount += INCREMENT;
  renderFilteredCars();
}

function resetFilters() {
  Object.assign(filters, { search: '', categories: [], cities: [], fuels: [], transmissions: [], maxPrice: 10000, availableOnly: false, sortBy: 'featured' });
  document.querySelectorAll('.filter-cb').forEach(cb => cb.checked = false);
  document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
  document.querySelector('.filter-tag[data-cat="all"]')?.classList.add('active');
  const priceRange = document.getElementById('price-range');
  if (priceRange) { priceRange.value = 10000; document.getElementById('price-max-val').textContent = '₹10,000'; }
  const searchInput = document.getElementById('car-search');
  if (searchInput) searchInput.value = '';
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.value = 'featured';
  const availCb = document.getElementById('available-only');
  if (availCb) availCb.checked = false;
  applyFilters();
}

function updateFilterCounts() {
  // Update count badges in filter
  const cats = ['Hatchback', 'Sedan', 'SUV', 'Luxury'];
  cats.forEach(cat => {
    const count = allCars.filter(c => c.category === cat).length;
    const el = document.querySelector(`.filter-cat-count[data-cat="${cat}"]`);
    if (el) el.textContent = count;
  });
}

// ── Mobile Filter Toggle ──
function toggleMobileFilter() {
  const sidebar = document.querySelector('.filter-sidebar');
  if (!sidebar) return;
  sidebar.classList.toggle('mobile-open');
}
