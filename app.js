// ─── Data layer (localStorage) ───────────────────────────────────────────────

const STORAGE_KEY = 'restaurant-tier-list';

// Returns array of all saved restaurants
function getRestaurants() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : getSampleData();
}

// Saves a new restaurant to the list
function saveRestaurant(restaurant) {
  const data = getRestaurants();
  data.push(restaurant);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Updates an existing restaurant by index
function updateRestaurant(index, updated) {
  const data = getRestaurants();
  data[index] = updated;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Deletes a restaurant by index
function deleteRestaurant(index) {
  if (!confirm('Delete this restaurant?')) return;
  const data = getRestaurants();
  data.splice(index, 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  // Re-render whichever page called this
  if (typeof renderAdminList === 'function') renderAdminList();
  if (typeof renderTierList === 'function') renderTierList('tier-list');
}

// Sample data so the page isn't empty on first load
function getSampleData() {
  return [
    { name: "Sufra", cuisine: "Jordanian", tier: "S", rating: 9.4, city: "Amman", note: "Mansaf done perfectly. Warm atmosphere, generous portions.", date: "2024-10-15" },
    { name: "Tawlet", cuisine: "Lebanese", tier: "S", rating: 9.8, city: "Beirut", note: "Best meze I've ever had. The vine leaves are transcendent.", date: "2024-08-03" },
    { name: "Fakhr El-Din", cuisine: "Lebanese", tier: "A", rating: 8.7, city: "Amman", note: "Elegant setting, excellent hummus and mixed grill.", date: "2024-11-20" },
    { name: "Hashem", cuisine: "Street food", tier: "A", rating: 8.5, city: "Amman", note: "Classic foul and falafel. Always busy for a reason.", date: "2025-01-08" },
    { name: "Books@Cafe", cuisine: "Fusion", tier: "B", rating: 7.2, city: "Amman", note: "Great rooftop vibe. Food is decent, atmosphere makes up for it.", date: "2025-02-14" },
  ];
}


// ─── Rendering ────────────────────────────────────────────────────────────────

const TIERS = ['S', 'A', 'B', 'C', 'D'];
const TIER_LABELS = {
  S: 'S — Legendary',
  A: 'A — Excellent',
  B: 'B — Solid',
  C: 'C — Decent',
  D: 'D — Disappointing'
};

// Renders the full tier list into a container element by ID
function renderTierList(containerId, filter = 'all') {
  const container = document.getElementById(containerId);
  const all = getRestaurants();

  const tiersToShow = filter === 'all' ? TIERS : [filter];

  container.innerHTML = tiersToShow.map(tier => {
    const items = all.filter(r => r.tier === tier);

    return `
      <section class="tier-section">
        <div class="tier-header">
          <span class="tier-badge tier-${tier.toLowerCase()}">${tier}</span>
          <span class="tier-title">${TIER_LABELS[tier]}</span>
          <span class="tier-count">${items.length} place${items.length !== 1 ? 's' : ''}</span>
        </div>
        ${items.length === 0
          ? '<p class="empty">Nothing here yet.</p>'
          : `<div class="restaurant-grid">
              ${items.map(r => `
                <article class="restaurant-card">
                  ${r.rating ? `<span class="r-rating">${r.rating}</span>` : ''}
                  <h3 class="r-name">${r.name}</h3>
                  <p class="r-meta">${[r.cuisine, r.city, r.location].filter(Boolean).join(' · ')}</p>
                  ${r.mapsUrl ? `<a class="r-maps" href="${r.mapsUrl}" target="_blank">View on map ↗</a>` : ''}
                  ${r.note ? `<p class="r-note">${r.note}</p>` : ''}
                  ${r.date ? `<p class="r-date">${r.date}</p>` : ''}
                </article>
              `).join('')}
            </div>`
        }
      </section>
    `;
  }).join('');
}
