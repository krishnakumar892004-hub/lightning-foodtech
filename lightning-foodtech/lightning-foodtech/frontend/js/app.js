// app.js
// -----------------------------------------------------------
// Lightning FoodTech — Frontend logic
// Talks to the Node.js/Express backend (which talks to MySQL)
// over a REST API and renders everything dynamically.
//
// NOTE: This file uses relative paths like "/api/shops" because
// the Express backend also serves this frontend (see server.js).
// Always open the site through the backend, e.g. http://localhost:5000
// -----------------------------------------------------------

const API_BASE = '/api';

// ---- State ----
let allShops = [];
let activeTypeFilter = 'all';
let activeSearch = '';

// ---- DOM references ----
const shopsGrid = document.getElementById('shopsGrid');
const specialsTrack = document.getElementById('specialsTrack');
const toolbarStatus = document.getElementById('toolbarStatus');
const searchInput = document.getElementById('searchInput');
const filterChips = document.getElementById('filterChips');
const statShops = document.getElementById('stat-shops');
const statFoods = document.getElementById('stat-foods');

const modalOverlay = document.getElementById('modalOverlay');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

// ============================================================
// INITIAL LOAD
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    loadShops();
    loadSpecials();
});

// ============================================================
// API CALLS
// ============================================================

async function loadShops() {
    try {
        toolbarStatus.textContent = 'Loading shops from the server…';
        const res = await fetch(`${API_BASE}/shops`);
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        const json = await res.json();

        allShops = json.data || [];
        statShops.textContent = allShops.length;
        renderShops(allShops);
        toolbarStatus.textContent = `Showing ${allShops.length} shop${allShops.length !== 1 ? 's' : ''} in Thanjavur`;
    } catch (err) {
        console.error('Failed to load shops:', err);
        shopsGrid.innerHTML = `
            <div class="empty-state">
                ⚠️ Could not reach the backend API at <code>${API_BASE}/shops</code>.<br>
                Make sure the Node.js server is running (see README.md) and MySQL is up.
            </div>`;
        toolbarStatus.textContent = 'Backend not reachable.';
    }
}

async function loadSpecials() {
    try {
        const res = await fetch(`${API_BASE}/foods/specials`);
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        const json = await res.json();
        const specials = json.data || [];
        statFoods.textContent = specials.length >= 10 ? `${specials.length}+` : specials.length;
        renderSpecials(specials);
    } catch (err) {
        console.error('Failed to load specials:', err);
        specialsTrack.innerHTML = `<div class="empty-state">⚠️ Could not load specials from the API.</div>`;
    }
}

async function loadShopWithFoods(shopId) {
    const [shopRes, foodsRes] = await Promise.all([
        fetch(`${API_BASE}/shops/${shopId}`),
        fetch(`${API_BASE}/shops/${shopId}/foods`)
    ]);
    const shopJson = await shopRes.json();
    const foodsJson = await foodsRes.json();
    return { shop: shopJson.data, foods: foodsJson.data || [] };
}

// ============================================================
// RENDERING
// ============================================================

function renderShops(shops) {
    const filtered = shops.filter(shop => {
        const matchesType = activeTypeFilter === 'all' || shop.food_type === activeTypeFilter || shop.food_type === 'Both';
        const term = activeSearch.toLowerCase();
        const matchesSearch = !term ||
            shop.name.toLowerCase().includes(term) ||
            (shop.speciality || '').toLowerCase().includes(term) ||
            (shop.tagline || '').toLowerCase().includes(term);
        return matchesType && matchesSearch;
    });

    if (filtered.length === 0) {
        shopsGrid.innerHTML = `<div class="empty-state">No shops match your search. Try a different keyword.</div>`;
        return;
    }

    shopsGrid.innerHTML = filtered.map(shop => `
        <article class="shop-card" tabindex="0" data-id="${shop.id}">
            <div class="shop-card-top">
                <span class="shop-card-rating">★ ${Number(shop.rating).toFixed(1)}</span>
                <div class="shop-card-icon">${shop.icon || '🍽️'}</div>
                <h4>${escapeHtml(shop.name)}</h4>
                <div class="area">${escapeHtml(shop.area)}</div>
            </div>
            <div class="shop-card-body">
                <p class="shop-card-tagline">"${escapeHtml(shop.tagline || '')}"</p>
                <div class="shop-card-tags">
                    <span class="tag ${shop.food_type === 'Veg' ? 'veg' : 'nonveg'}">${shop.food_type}</span>
                    <span class="tag hours">${formatTime(shop.opening_time)} – ${formatTime(shop.closing_time)}</span>
                </div>
                <div class="shop-card-cta">View menu &amp; details →</div>
            </div>
        </article>
    `).join('');

    // attach click + keyboard handlers
    shopsGrid.querySelectorAll('.shop-card').forEach(card => {
        card.addEventListener('click', () => openShopModal(card.dataset.id));
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') openShopModal(card.dataset.id);
        });
    });
}

function renderSpecials(specials) {
    if (specials.length === 0) {
        specialsTrack.innerHTML = `<div class="empty-state">No specials found.</div>`;
        return;
    }

    specialsTrack.innerHTML = specials.map(food => `
        <div class="special-card">
            <div class="icon">${food.icon || '🍛'}</div>
            <h5>${escapeHtml(food.name)}</h5>
            <div class="shop">at ${escapeHtml(food.shop_name)}</div>
            <div class="desc">${escapeHtml(food.description || '')}</div>
            <div class="price">₹${Number(food.price).toFixed(0)}</div>
        </div>
    `).join('');
}

async function openShopModal(shopId) {
    modalBody.innerHTML = `<div class="empty-state">Loading shop details…</div>`;
    modalOverlay.classList.add('open');

    try {
        const { shop, foods } = await loadShopWithFoods(shopId);

        if (!shop) {
            modalBody.innerHTML = `<div class="empty-state">Shop not found.</div>`;
            return;
        }

        modalBody.innerHTML = `
            <div class="modal-header">
                <h3>${shop.icon || '🍽️'} ${escapeHtml(shop.name)}</h3>
                <div class="area">${escapeHtml(shop.area)}</div>
                <div class="meta">
                    <span>📍 ${escapeHtml(shop.address)}</span>
                    <span>📞 ${escapeHtml(shop.phone || 'N/A')}</span>
                    <span>🕒 ${formatTime(shop.opening_time)} – ${formatTime(shop.closing_time)}</span>
                    <span>★ ${Number(shop.rating).toFixed(1)}</span>
                </div>
            </div>
            <div class="modal-body-inner">
                <h4>Menu (${foods.length} items)</h4>
                <div class="food-list">
                    ${foods.map(food => `
                        <div class="food-row">
                            <div class="food-row-left">
                                <span class="icon">${food.icon || '🍛'}</span>
                                <div>
                                    <div class="food-row-name">
                                        ${escapeHtml(food.name)}
                                        ${food.is_special ? '<span class="special-badge">SPECIAL</span>' : ''}
                                    </div>
                                    <div class="food-row-desc">${escapeHtml(food.description || '')}</div>
                                </div>
                            </div>
                            <div class="food-row-price">₹${Number(food.price).toFixed(0)}</div>
                        </div>
                    `).join('') || '<p>No food items listed yet.</p>'}
                </div>
            </div>
        `;
    } catch (err) {
        console.error('Failed to load shop details:', err);
        modalBody.innerHTML = `<div class="empty-state">⚠️ Could not load shop details from the API.</div>`;
    }
}

// ============================================================
// EVENT LISTENERS
// ============================================================

searchInput.addEventListener('input', (e) => {
    activeSearch = e.target.value.trim();
    renderShops(allShops);
});

filterChips.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    filterChips.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeTypeFilter = chip.dataset.filter;
    renderShops(allShops);
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

function closeModal() {
    modalOverlay.classList.remove('open');
}

// ============================================================
// HELPERS
// ============================================================

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str ?? '';
    return div.innerHTML;
}

function formatTime(timeStr) {
    // MySQL TIME comes back as "HH:MM:SS" — convert to 12-hour format
    if (!timeStr) return '';
    const [h, m] = timeStr.split(':');
    let hour = parseInt(h, 10);
    const suffix = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    return `${hour}:${m} ${suffix}`;
}
