/**
 * WanderWise — Tour Packages Page Script
 * Search, destination filter, max price filter, category filter, and price/rating sorting.
 */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('packages-grid');
  const searchInput = document.getElementById('pkg-search');
  const destSelect = document.getElementById('pkg-dest');
  const priceSelect = document.getElementById('pkg-max-price');
  const sortSelect = document.getElementById('pkg-sort');
  const countLabel = document.getElementById('pkg-count');
  const clearBtn = document.getElementById('clear-pkg-filters');

  if (!grid) return;

  // Populate destination dropdown dynamically
  if (destSelect) {
    WANDERWISE_DATA.destinations.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = d.name;
      destSelect.appendChild(opt);
    });
  }

  // Apply URL query parameters if navigated from destination or hero
  const params = new URLSearchParams(window.location.search);
  if (params.get('destination') && destSelect) {
    destSelect.value = params.get('destination');
  }
  if (params.get('q') && searchInput) {
    searchInput.value = params.get('q');
  }

  function render() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const destId = destSelect?.value || 'all';
    const maxPrice = Number(priceSelect?.value || 0);
    const sortBy = sortSelect?.value || 'featured';

    let list = WANDERWISE_DATA.packages.filter(pkg => {
      const matchesQ =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        pkg.destinationName.toLowerCase().includes(q) ||
        pkg.category.toLowerCase().includes(q) ||
        pkg.hotel.toLowerCase().includes(q) ||
        pkg.activities.some(a => a.toLowerCase().includes(q));

      const matchesDest = destId === 'all' || pkg.destinationId === destId;
      const matchesPrice = !maxPrice || pkg.price <= maxPrice;

      return matchesQ && matchesDest && matchesPrice;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'duration-asc') {
      list = [...list].sort((a, b) => a.days - b.days);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    if (countLabel) {
      countLabel.textContent = `Showing ${list.length} of ${WANDERWISE_DATA.packages.length} tour packages`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No packages match these filters</h3>
          <p>Try widening your budget range or choosing another destination.</p>
          <button type="button" class="btn btn-primary" id="reset-empty-pkg">Reset Filters</button>
        </div>
      `;
      document.getElementById('reset-empty-pkg')?.addEventListener('click', resetAll);
      return;
    }

    grid.innerHTML = list.map(p => WanderUI.renderPackageCard(p)).join('');
    WanderUI.setupRevealAnimations();
  }

  function resetAll() {
    if (searchInput) searchInput.value = '';
    if (destSelect) destSelect.value = 'all';
    if (priceSelect) priceSelect.value = '0';
    if (sortSelect) sortSelect.value = 'featured';
    render();
  }

  searchInput?.addEventListener('input', render);
  destSelect?.addEventListener('change', render);
  priceSelect?.addEventListener('change', render);
  sortSelect?.addEventListener('change', render);
  clearBtn?.addEventListener('click', resetAll);

  render();
});
