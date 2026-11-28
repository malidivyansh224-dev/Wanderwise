/**
 * WanderWise — Destinations Page Script
 * Supports keyword search, region/favourite filtering, and price sorting.
 */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('destinations-grid');
  const searchInput = document.getElementById('dest-search');
  const regionSelect = document.getElementById('dest-region');
  const sortSelect = document.getElementById('dest-sort');
  const countLabel = document.getElementById('dest-count');
  const chipButtons = document.querySelectorAll('[data-region-chip]');
  const clearBtn = document.getElementById('clear-dest-filters');

  if (!grid) return;

  // Pre-fill from URL query parameters (?q=...)
  const params = new URLSearchParams(window.location.search);
  const initialQ = params.get('q') || '';
  if (initialQ && searchInput) {
    searchInput.value = initialQ;
  }

  let activeChip = 'all';

  function render() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const region = regionSelect?.value || 'all';
    const sortBy = sortSelect?.value || 'featured';
    const favorites = WanderStorage.getFavorites();

    let list = WANDERWISE_DATA.destinations.filter(dest => {
      const matchesQ =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.country.toLowerCase().includes(q) ||
        dest.tag.toLowerCase().includes(q) ||
        dest.shortDesc.toLowerCase().includes(q);

      const matchesRegion = region === 'all' || dest.region.toLowerCase() === region.toLowerCase();
      const matchesChip =
        activeChip === 'all' ||
        (activeChip === 'favorites' && favorites.includes(dest.id)) ||
        dest.region.toLowerCase() === activeChip.toLowerCase();

      return matchesQ && matchesRegion && matchesChip;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.startingPrice - a.startingPrice);
    } else if (sortBy === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (countLabel) {
      countLabel.textContent = `Showing ${list.length} of ${WANDERWISE_DATA.destinations.length} destinations`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No destinations matched your filters</h3>
          <p>Try clearing your search keyword or switching back to all regions.</p>
          <button type="button" class="btn btn-primary" id="reset-empty-dest">Show All Destinations</button>
        </div>
      `;
      document.getElementById('reset-empty-dest')?.addEventListener('click', resetAll);
      return;
    }

    grid.innerHTML = list.map(d => WanderUI.renderDestinationCard(d)).join('');
    WanderUI.setupRevealAnimations();
  }

  function resetAll() {
    if (searchInput) searchInput.value = '';
    if (regionSelect) regionSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'featured';
    activeChip = 'all';
    chipButtons.forEach(c => c.classList.toggle('active', c.dataset.regionChip === 'all'));
    render();
  }

  searchInput?.addEventListener('input', render);
  regionSelect?.addEventListener('change', render);
  sortSelect?.addEventListener('change', render);
  clearBtn?.addEventListener('click', resetAll);

  chipButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      activeChip = btn.dataset.regionChip;
      chipButtons.forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  document.addEventListener('wanderwise:favorites-updated', () => {
    if (activeChip === 'favorites') render();
  });

  render();
});
