// ============================================================
// Sunbird Hotels & Resorts — front-end logic
// ============================================================

// Inject the shared SVG icon library into every page so any HTML
// referencing <use href="#i-..."/> resolves correctly.
(function injectIconLibrary() {
  if (document.getElementById('sunbird-icon-lib')) return;
  const svgLib = `
<svg id="sunbird-icon-lib" width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></symbol>
    <symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
    <symbol id="i-wifi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14 0"/><path d="M2 8.5a16 16 0 0 1 20 0"/><path d="M8.5 16.5a6 6 0 0 1 7 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></symbol>
    <symbol id="i-pool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/><path d="M2 22c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/><path d="M7 14V4a2 2 0 0 1 2-2h2"/><path d="M17 14V4a2 2 0 0 0-2-2h-2"/><path d="M7 8h10"/></symbol>
    <symbol id="i-fork" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7a3 3 0 0 0 3 3v10"/><path d="M9 2v7a3 3 0 0 1-3 3"/><path d="M14 2c-1 4-1 8 0 10s3 2 4 0 1-6 0-10"/><path d="M18 12v10"/></symbol>
    <symbol id="i-glass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14l-2 9a5 5 0 0 1-10 0Z"/><path d="M12 13v8"/><path d="M9 21h6"/></symbol>
    <symbol id="i-dumbbell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h2"/><path d="M20 12h2"/><path d="M5 7v10"/><path d="M19 7v10"/><path d="M8 5v14"/><path d="M16 5v14"/><path d="M8 12h8"/></symbol>
    <symbol id="i-conf" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 9h6"/><path d="M7 12h10"/></symbol>
    <symbol id="i-parking" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></symbol>
    <symbol id="i-spa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-3-3-7-5-7-10a7 7 0 0 1 14 0c0 5-4 7-7 10Z"/><path d="M12 12V8"/><path d="M9 10h6"/></symbol>
    <symbol id="i-plane" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></symbol>
    <symbol id="i-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></symbol>
    <symbol id="i-bed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><circle cx="7" cy="11" r="2"/></symbol>
    <symbol id="i-coffee" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v3"/><path d="M10 2v3"/><path d="M14 2v3"/></symbol>
    <symbol id="i-tv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="14" rx="2"/><path d="M7 3l5 3 5-3"/></symbol>
    <symbol id="i-bath" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-2.5 1V14"/><path d="M2 14h20"/><path d="M4 14v3a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-3"/></symbol>
    <symbol id="i-hotel" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21V6l9-3 9 3v15"/><path d="M3 21h18"/><path d="M9 9h.01"/><path d="M15 9h.01"/><path d="M9 13h.01"/><path d="M15 13h.01"/><path d="M11 21v-4h2v4"/></symbol>
    <symbol id="i-mountain" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m2 21 7-12 4 6 3-4 6 10Z"/><circle cx="17" cy="6" r="2"/></symbol>
    <symbol id="i-card" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/></symbol>
    <symbol id="i-mobile" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></symbol>
    <symbol id="i-whatsapp" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .2.2 2 3.1 4.9 4.3 2.9 1.2 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.2-.6-.4Zm-5.5 7.4h-.1c-1.7 0-3.4-.5-4.8-1.4l-.3-.2-3.6 1 1-3.5-.2-.4a8.9 8.9 0 0 1 13.7-11A8.9 8.9 0 0 1 12 21.8Zm7.6-16.5A10.6 10.6 0 0 0 4.4 19l-1.2 4.4 4.5-1.2a10.6 10.6 0 0 0 5.1 1.3 10.6 10.6 0 0 0 7.5-18.2Z"/></symbol>
    <symbol id="i-fb" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07C2 17.1 5.66 21.27 10.44 22v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.45 2.9h-2.33V22C18.34 21.27 22 17.1 22 12.07Z"/></symbol>
    <symbol id="i-x" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21.5l-7.5 8.57L23 22h-6.91l-5.41-7.07L4.4 22H1.14l8.02-9.17L1 2h7.05l4.89 6.46L18.244 2Zm-1.21 18h1.83L7.05 4H5.1l11.93 16Z"/></symbol>
    <symbol id="i-ig" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></symbol>
    <symbol id="i-arrow-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></symbol>
  </defs>
</svg>`;
  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('sunbird-icon-lib')) {
      document.body.insertAdjacentHTML('afterbegin', svgLib);
    }
  });
})();

// Hotel data is loaded from the API and cached on window.HOTELS
window.HOTELS = [];

// Hotel slug → hero/card image mapping
const HOTEL_IMAGES = {
  'capital':       'images/hero.jpg',
  'lilongwe':      'images/images (6).jpeg',
  'nkopola':       'images/images (2).jpeg',
  'livingstonia':  'images/livingstonia.jpg',
  'mzuzu':         'images/images (7).jpeg',
  'soche':         'images/sunbird-mount-soche.jpg',
  'kuchawe':       'images/images (5).jpeg',
  'ryalls':        'images/images (4).jpeg',
  'makokola':      'images/livingstonia-7.jpg'
};

const PIN_SVG = '<svg class="icon-svg" aria-hidden="true"><use href="#i-pin"/></svg>';

// Render a single hotel card
function renderHotelCard(h) {
  const ident = h.slug || h.id;
  const imageDisplay = HOTEL_IMAGES[h.slug] || h.image || 'images/hero.jpg';

  return `
    <div class="hotel-card fade-in" data-category="${h.category || ''}" data-city="${h.city || ''}">
      <div class="hotel-image" style="background: url('${imageDisplay}') center/cover no-repeat;"></div>
      <div class="hotel-body">
        <h3>${h.name}</h3>
        <div class="hotel-location">${PIN_SVG}<span>${h.city}</span></div>
        <p class="hotel-desc">${h.short_description || h.desc || ''}</p>
        <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <a href="hotel-template.html?hotel=${ident}" class="btn btn-outline-primary">View Hotel</a>
      </div>
    </div>
  `;
}

// Render hotels into a container
function renderHotels(containerId, hotels = window.HOTELS) {
  const c = document.getElementById(containerId);
  if (!c) return;
  c.innerHTML = hotels.map(renderHotelCard).join('');
  initFadeIn();
}

// Populate hotel-selection dropdowns
function populateHotelDropdowns() {
  document.querySelectorAll('[data-hotel-dropdown]').forEach(sel => {
    const options = window.HOTELS
      .map(h => `<option value="${h.id || h.slug}">${h.name}</option>`)
      .join('');
    sel.innerHTML = '<option value="">Select a property</option>' + options;
  });
}

// Mobile menu toggle
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const menu = document.querySelector('.nav-menu');
  if (hamburger && menu) {
    hamburger.addEventListener('click', () => menu.classList.toggle('active'));
  }
}

// Fade-in on scroll
function initFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

// Back to top button
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Hotel filter
function initHotelFilter() {
  const filterBars = document.querySelectorAll('.filter-bar');
  if (!filterBars.length) return;

  const applyFilters = () => {
    let categoryFilter = 'all';
    let cityFilter = 'all';

    document.querySelectorAll('.filter-btn.active').forEach(btn => {
      if (btn.dataset.filter === 'category') categoryFilter = btn.dataset.value;
      if (btn.dataset.filter === 'city') cityFilter = btn.dataset.value;
    });

    let matchCount = 0;
    document.querySelectorAll('.hotel-card').forEach(card => {
      const matchCategory = categoryFilter === 'all' || card.dataset.category === categoryFilter;
      const matchCity = cityFilter === 'all' || card.dataset.city === cityFilter;
      const show = matchCategory && matchCity;
      card.style.display = show ? '' : 'none';
      if (show) matchCount++;
    });

    const noResultsMsg = document.getElementById('no-results-msg');
    if (noResultsMsg) noResultsMsg.style.display = matchCount === 0 ? 'block' : 'none';
  };

  filterBars.forEach(bar => {
    const buttons = bar.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyFilters();
      });
    });
  });
}

// Modal helpers
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('active'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('active'); document.body.style.overflow = ''; }
}

// Payment method switcher
function initPaymentSwitcher() {
  const btns = document.querySelectorAll('.pay-btn');
  btns.forEach(b => {
    b.addEventListener('click', () => {
      btns.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      document.querySelectorAll('.payment-detail').forEach(d => d.classList.add('hidden'));
      const target = document.getElementById('pay-' + b.dataset.pay);
      if (target) target.classList.remove('hidden');
    });
  });
}

// Load hotel-detail page from URL slug
async function loadHotelFromURL() {
  const params = new URLSearchParams(window.location.search);
  const identifier = params.get('hotel') || 'capital';

  let hotel;
  try {
    const data = await apiGet(`/hotels/${identifier}`);
    hotel = data.hotel;
  } catch (e) {
    hotel = window.HOTELS.find(h => h.slug === identifier || h.id === identifier) || window.HOTELS[0];
  }
  if (!hotel) return;

  document.querySelectorAll('[data-hotel-name]').forEach(el => el.textContent = hotel.name);
  document.querySelectorAll('[data-hotel-city]').forEach(el => el.textContent = hotel.city);
  document.title = hotel.name + ' — Sunbird Hotels & Resorts';

  const hero = document.querySelector('.page-hero');
  if (hero) {
    const heroImage = HOTEL_IMAGES[hotel.slug] || hotel.image || 'images/hero.jpg';
    hero.style.background =
      `linear-gradient(135deg, rgba(14,14,14,0.65) 0%, rgba(86,16,19,0.6) 100%), url('${heroImage}') center/cover no-repeat`;
  }

  const gmap = document.getElementById('hotel-gmap');
  const dirBtn = document.getElementById('hotel-directions-btn');
  if (gmap) {
    const query = encodeURIComponent(`${hotel.name}, ${hotel.city}, Malawi`);
    gmap.src = `https://maps.google.com/maps?q=${query}&hl=en&z=14&output=embed`;
    if (dirBtn) dirBtn.href = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
  }

  window.CURRENT_HOTEL_ID = hotel.id;

  if (hotel.rooms && hotel.rooms.length > 0) {
    const roomSelect = document.querySelector('select[data-room-dropdown]') ||
                       document.querySelector('select:nth-of-type(2)');
    if (roomSelect) {
      roomSelect.innerHTML = hotel.rooms
        .map(r => `<option value="${r.id}">${r.name} - MWK ${r.price_mwk}</option>`)
        .join('');
    }
  }
}

// ------------------------------------------------------------
// DOM ready — initialize everything
// ------------------------------------------------------------
document.addEventListener('DOMContentLoaded', async () => {
  initMobileMenu();
  initBackToTop();
  initPaymentSwitcher();
  initHotelFilter();
  initFadeIn();
  initLiveChat();
  initHeroSlider();

  // Try to use cached hotel data
  const cachedData = sessionStorage.getItem('sunbird_hotels_data');
  if (cachedData) {
    try {
      const parsed = JSON.parse(cachedData);
      if (Array.isArray(parsed) && parsed.length > 0) {
        window.HOTELS = parsed;
      } else {
        sessionStorage.removeItem('sunbird_hotels_data');
      }
    } catch (e) {
      sessionStorage.removeItem('sunbird_hotels_data');
    }
  }

  let spinner = null;
  if (!window.HOTELS || window.HOTELS.length === 0) {
    const spinnerHTML = `
      <div id="api-loading-spinner" style="position:fixed;inset:0;background:#fff;z-index:9999;display:flex;flex-direction:column;justify-content:center;align-items:center;">
        <div style="width:44px;height:44px;border:3px solid var(--line);border-top-color:var(--primary);border-radius:50%;animation:spin 0.9s linear infinite;"></div>
        <p style="margin-top:18px;color:var(--gray-1);font-size:0.85rem;letter-spacing:0.1em;text-transform:uppercase;">Loading</p>
        <style>@keyframes spin{to{transform:rotate(360deg);}}</style>
      </div>
    `;
    if (!document.querySelector('.admin-body')) {
      document.body.insertAdjacentHTML('beforeend', spinnerHTML);
      spinner = document.getElementById('api-loading-spinner');
    }
  }

  try {
    if (!window.HOTELS || window.HOTELS.length === 0) {
      const res = await apiGet('/hotels');
      window.HOTELS = res.hotels || [];
      sessionStorage.setItem('sunbird_hotels_data', JSON.stringify(window.HOTELS));
    } else {
      // Refresh in the background
      apiGet('/hotels').then(res => {
        if (res && res.hotels) sessionStorage.setItem('sunbird_hotels_data', JSON.stringify(res.hotels));
      }).catch(() => {});
    }

    populateHotelDropdowns();

    if (document.getElementById('hotel-template-page')) await loadHotelFromURL();
    if (document.getElementById('hotels-grid-home')) renderHotels('hotels-grid-home', window.HOTELS);
    if (document.getElementById('hotels-grid-all')) renderHotels('hotels-grid-all', window.HOTELS);
  } catch (error) {
    console.error('Could not load hotels:', error);
  } finally {
    if (spinner) spinner.remove();
  }
});

// ------------------------------------------------------------
// Form submission — bookings, enquiries, newsletter
// ------------------------------------------------------------
async function fakeSubmit(e, dynamicMessageOverride) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]') || form.querySelector('.btn');
  const originalText = btn ? btn.innerText : 'Submit';
  if (btn) { btn.innerText = 'Sending...'; btn.disabled = true; }

  const inputs = Array.from(form.querySelectorAll('input, select, textarea'));
  const payload = {};
  const dateInputs = inputs.filter(i => i.type === 'date');
  if (dateInputs.length >= 2) {
    payload.check_in = dateInputs[0].value;
    payload.check_out = dateInputs[1].value;
  }

  inputs.forEach(i => {
    let key = i.name || i.id;
    if (!key && i.type === 'email') key = 'email';
    if (!key && i.type === 'tel') key = 'phone';
    if (!key && i.type === 'number') key = 'num_guests';
    if (!key && i.tagName === 'SELECT' && i.hasAttribute('data-hotel-dropdown')) key = 'hotel_id';
    if (!key && i.type === 'text' && (i.placeholder || '').toLowerCase().includes('name')) key = 'name';
    if (!key && i.type === 'text') key = 'name';
    if (key && i.value && !payload[key]) payload[key] = i.value;
  });

  if (!payload.check_in || !payload.check_out) {
    const pageDates = Array.from(document.querySelectorAll('input[type="date"]'));
    if (pageDates.length >= 2) {
      payload.check_in = pageDates[0].value;
      payload.check_out = pageDates[1].value;
    }
  }
  if (!payload.num_guests) {
    const guestInput = document.querySelector('input[type="number"]');
    if (guestInput) payload.num_guests = guestInput.value;
  }

  try {
    const isBookingModal = form.closest('#bookingModal');

    if ((payload.check_in && payload.check_out) || isBookingModal) {
      // Booking
      if (!payload.check_in) {
        const t = new Date(); t.setDate(t.getDate() + 1);
        payload.check_in = t.toISOString().split('T')[0];
      }
      if (!payload.check_out) {
        const t = new Date(); t.setDate(t.getDate() + 3);
        payload.check_out = t.toISOString().split('T')[0];
      }

      const activePayTab = document.querySelector('.payment-detail:not(.hidden)');
      let payMethod = 'card';
      if (activePayTab && activePayTab.id.includes('airtel')) payMethod = 'airtel';
      if (activePayTab && activePayTab.id.includes('tnm')) payMethod = 'tnm';

      await apiPost('/bookings', {
        hotel_id: parseInt(payload.hotel_id) || window.CURRENT_HOTEL_ID || 1,
        room_id: 1,
        guest_name: payload.name || 'Guest',
        guest_email: payload.email || 'guest@example.com',
        guest_phone: payload.phone || '+265 999 000 000',
        check_in: payload.check_in,
        check_out: payload.check_out,
        num_guests: parseInt(payload.num_guests) || 1,
        payment_method: payMethod
      });

      alert('Thank you. Your reservation has been received and a confirmation email will be sent to you shortly.');
      closeModal('bookingModal');
    } else if (payload.email && payload.name) {
      // Enquiry / contact / event
      await apiPost('/enquiries', {
        name: payload.name,
        email: payload.email,
        phone: payload.phone || '+265 999 000 000',
        enquiry_type: payload.num_guests ? 'event' : 'general',
        message: 'Submitted via the Sunbird website.'
      });
      alert(dynamicMessageOverride || 'Thank you. We have received your message and will be in touch shortly.');
    } else if (payload.email) {
      // Newsletter
      await apiPost('/newsletter', { email: payload.email });
      alert(dynamicMessageOverride || 'Thank you for subscribing. We look forward to sharing our news with you.');
    } else {
      alert(dynamicMessageOverride || 'Thank you. Your submission has been received.');
    }
    form.reset();
  } catch (err) {
    alert(err.message || 'We could not process your request at this time. Please try again later.');
  } finally {
    if (btn) { btn.innerText = originalText; btn.disabled = false; }
  }
}

// Search redirect on book.html
function handleSearch(e) {
  e.preventDefault();
  const form = e.target;
  const dropdown = form.querySelector('[data-hotel-dropdown]');
  if (dropdown && dropdown.value) {
    window.location.href = `hotel-template.html?hotel=${dropdown.value}`;
  } else {
    alert('Please choose a destination to view available rooms.');
  }
}

// Live chat widget
function initLiveChat() {
  const chatHTML = `
    <div class="chat-widget" id="live-chat-widget">
      <button class="chat-toggle" id="chat-toggle-btn" aria-label="Open Chat">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:22px;height:22px;color:#fff;">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
      </button>
      <div class="chat-window hidden" id="chat-window">
        <div class="chat-header">
          <h4>Sunbird Concierge</h4>
          <button class="chat-close" id="chat-close-btn" aria-label="Close">&times;</button>
        </div>
        <div class="chat-body" id="chat-body">
          <div class="chat-msg bot">Welcome to Sunbird. How may we assist you in planning your stay?</div>
        </div>
        <form class="chat-input" id="chat-form">
          <input type="text" id="chat-input-field" placeholder="Type your message..." required>
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', chatHTML);

  const toggleBtn = document.getElementById('chat-toggle-btn');
  const closeBtn = document.getElementById('chat-close-btn');
  const windowEl = document.getElementById('chat-window');
  const chatForm = document.getElementById('chat-form');
  const chatBody = document.getElementById('chat-body');
  const chatInput = document.getElementById('chat-input-field');

  toggleBtn.addEventListener('click', () => {
    windowEl.classList.toggle('hidden');
    if (!windowEl.classList.contains('hidden')) chatInput.focus();
  });
  closeBtn.addEventListener('click', () => windowEl.classList.add('hidden'));

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = chatInput.value.trim();
    if (!msg) return;

    const userMsgEl = document.createElement('div');
    userMsgEl.className = 'chat-msg user';
    userMsgEl.textContent = msg;
    chatBody.appendChild(userMsgEl);
    chatInput.value = '';
    chatBody.scrollTop = chatBody.scrollHeight;

    setTimeout(() => {
      const botMsgEl = document.createElement('div');
      botMsgEl.className = 'chat-msg bot';
      botMsgEl.textContent = 'Thank you. A member of our team will be with you shortly.';
      chatBody.appendChild(botMsgEl);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 1000);
  });
}

// Hero slider on homepage
function initHeroSlider() {
  const hero = document.querySelector('.hero');
  if (!hero || hero.classList.contains('page-hero')) return;

  hero.style.background = 'none';

  const sliderContainer = document.createElement('div');
  sliderContainer.className = 'hero-slider';

  const images = [
    'images/hero.jpg',
    'images/livingstonia.jpg',
    'images/sunbird-mount-soche.jpg',
    'images/images (6).jpeg',
    'images/images (2).jpeg'
  ];

  const slides = images.map((src, idx) => {
    const slide = document.createElement('div');
    slide.className = `hero-slide ${idx === 0 ? 'active' : ''}`;
    slide.style.backgroundImage = `url('${src}')`;
    sliderContainer.appendChild(slide);
    return slide;
  });

  hero.insertBefore(sliderContainer, hero.firstChild);

  let curr = 0;
  setInterval(() => {
    slides[curr].classList.remove('active');
    curr = (curr + 1) % slides.length;
    slides[curr].classList.add('active');
  }, 6000);
}
