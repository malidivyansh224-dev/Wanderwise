/**
 * WanderWise — Destination Details & Package Details Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
  const destContainer = document.getElementById('destination-detail-root');
  const pkgContainer = document.getElementById('package-detail-root');
  const params = new URLSearchParams(window.location.search);

  // --- Destination Details ---
  if (destContainer) {
    const destId = params.get('id') || 'goa';
    const dest =
      WANDERWISE_DATA.destinations.find(d => d.id === destId) || WANDERWISE_DATA.destinations[0];
    const relatedPackages = WANDERWISE_DATA.packages.filter(p => p.destinationId === dest.id);
    const isFav = WanderStorage.isFavorite(dest.id);

    document.title = `${dest.name} Travel Guide — WanderWise`;
    const bannerTitle = document.getElementById('detail-banner-title');
    const bannerSub = document.getElementById('detail-banner-sub');
    if (bannerTitle) bannerTitle.textContent = `${dest.name}, ${dest.country}`;
    if (bannerSub) bannerSub.textContent = dest.shortDesc;

    destContainer.innerHTML = `
      <div class="two-col-layout">
        <div>
          <img src="${dest.image}" alt="${WanderUI.escapeHtml(dest.name)}" class="detail-hero-img">
          <div class="panel">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
              <span class="eyebrow" style="margin-bottom:0;">${WanderUI.escapeHtml(dest.tag)}</span>
              <button type="button" class="btn btn-secondary btn-sm ${isFav ? 'active' : ''}" data-fav-id="${dest.id}" aria-pressed="${isFav}">
                ${WanderUI.heartSvg(isFav)}
                <span>${isFav ? 'Saved to Favourites' : 'Save Destination'}</span>
              </button>
            </div>
            <h2 style="font-size:1.8rem; margin-bottom:12px;">About ${WanderUI.escapeHtml(dest.name)}</h2>
            <p style="color:var(--slate-700); margin-bottom:20px;">${WanderUI.escapeHtml(dest.fullDesc)}</p>

            <div class="info-grid">
              <div class="info-tile"><small>Best Season</small><strong>${WanderUI.escapeHtml(dest.bestTime)}</strong></div>
              <div class="info-tile"><small>Ideal Stay</small><strong>${WanderUI.escapeHtml(dest.durationRange)}</strong></div>
              <div class="info-tile"><small>Traveler Rating</small><strong>★ ${dest.rating} (${dest.reviews} reviews)</strong></div>
              <div class="info-tile"><small>Starting From</small><strong>${formatPrice(dest.startingPrice)} / person</strong></div>
            </div>

            <h3 style="margin-top:24px; margin-bottom:8px;">Top Experiences in ${WanderUI.escapeHtml(dest.name)}</h3>
            <ul class="check-list">
              ${dest.highlights.map(item => `<li>${WanderUI.escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <aside class="sticky-summary">
          <div class="panel">
            <h3 style="margin-bottom:8px;">Plan Your ${WanderUI.escapeHtml(dest.name)} Trip</h3>
            <p style="color:var(--slate-500); font-size:0.92rem; margin-bottom:20px;">
              Choose a curated tour package below or go directly to our instant booking calculator.
            </p>
            <div class="summary-line"><span>Region</span><strong>${WanderUI.escapeHtml(dest.region)}</strong></div>
            <div class="summary-line"><span>Starting Price</span><strong>${formatPrice(dest.startingPrice)}</strong></div>
            <div class="summary-line"><span>Available Packages</span><strong>${relatedPackages.length}</strong></div>
            <div style="display:grid; gap:10px; margin-top:20px;">
              <a href="booking.html?destination=${encodeURIComponent(dest.id)}" class="btn btn-primary btn-lg">Book ${WanderUI.escapeHtml(dest.name)} Now</a>
              <a href="packages.html?destination=${encodeURIComponent(dest.id)}" class="btn btn-secondary">Browse ${WanderUI.escapeHtml(dest.name)} Packages</a>
            </div>
          </div>
        </aside>
      </div>

      <div style="margin-top:56px;">
        <div class="section-header">
          <div>
            <span class="eyebrow">Curated Itineraries</span>
            <h2 class="section-title">Packages in ${WanderUI.escapeHtml(dest.name)}</h2>
          </div>
          <a href="packages.html" class="btn btn-secondary">View All Packages</a>
        </div>
        <div class="grid-3">
          ${relatedPackages.map(p => WanderUI.renderPackageCard(p)).join('')}
        </div>
      </div>
    `;

    // Update save button label on favorite toggle
    document.addEventListener('wanderwise:favorites-updated', () => {
      const btn = destContainer.querySelector(`[data-fav-id="${dest.id}"]`);
      const nowFav = WanderStorage.isFavorite(dest.id);
      if (btn) {
        btn.innerHTML = `${WanderUI.heartSvg(nowFav)}<span>${nowFav ? 'Saved to Favourites' : 'Save Destination'}</span>`;
      }
    });
  }

  // --- Package Details ---
  if (pkgContainer) {
    const pkgId = params.get('id') || WANDERWISE_DATA.packages[0].id;
    const pkg = WANDERWISE_DATA.packages.find(p => p.id === pkgId) || WANDERWISE_DATA.packages[0];
    const dest = WANDERWISE_DATA.destinations.find(d => d.id === pkg.destinationId);

    document.title = `${pkg.name} — WanderWise`;
    const bannerTitle = document.getElementById('pkg-banner-title');
    const bannerSub = document.getElementById('pkg-banner-sub');
    if (bannerTitle) bannerTitle.textContent = pkg.name;
    if (bannerSub) bannerSub.textContent = `${pkg.destinationName} • ${pkg.days} Days / ${pkg.nights} Nights`;

    pkgContainer.innerHTML = `
      <div class="two-col-layout">
        <div>
          <img src="${pkg.image}" alt="${WanderUI.escapeHtml(pkg.name)}" class="detail-hero-img">
          <div class="panel">
            <span class="eyebrow">${WanderUI.escapeHtml(pkg.category)} Tour • ★ ${pkg.rating}</span>
            <h2 style="font-size:1.85rem; margin-bottom:12px;">Itinerary & Inclusions</h2>
            <p style="color:var(--slate-700); margin-bottom:24px;">${WanderUI.escapeHtml(pkg.description)}</p>

            <div class="info-grid">
              <div class="info-tile"><small>Duration</small><strong>${pkg.days} Days / ${pkg.nights} Nights</strong></div>
              <div class="info-tile"><small>Destination</small><strong>${WanderUI.escapeHtml(pkg.destinationName)}</strong></div>
              <div class="info-tile"><small>Hotel Stay</small><strong>${WanderUI.escapeHtml(pkg.hotel)}</strong></div>
              <div class="info-tile"><small>Meals Included</small><strong>${WanderUI.escapeHtml(pkg.food)}</strong></div>
            </div>

            <div class="info-tile" style="margin-bottom:24px;">
              <small>Transportation Details</small>
              <strong>${WanderUI.escapeHtml(pkg.transport)}</strong>
            </div>

            <h3 style="margin-bottom:10px;">Included Guided Activities</h3>
            <ul class="check-list">
              ${pkg.activities.map(act => `<li>${WanderUI.escapeHtml(act)}</li>`).join('')}
            </ul>

            <h3 style="margin-top:26px; margin-bottom:10px;">Sample Day-by-Day Flow</h3>
            <ul class="check-list">
              <li>Day 1: Arrival welcome, private transfer, hotel check-in, and evening orientation stroll.</li>
              <li>Days 2–${pkg.nights}: Guided signature excursions, local cuisine experiences, and leisure time.</li>
              <li>Day ${pkg.days}: Relaxed breakfast, souvenir shopping, and private departure transfer.</li>
            </ul>
          </div>
        </div>

        <aside class="sticky-summary">
          <div class="panel">
            <span class="eyebrow">Instant Booking</span>
            <div style="display:flex; align-items:baseline; gap:8px; margin-bottom:16px;">
              <strong style="font-size:2.1rem; color:var(--blue-700);">${formatPrice(pkg.price)}</strong>
              <span style="color:var(--slate-500);">/ per person</span>
            </div>
            <div class="summary-line"><span>Duration</span><strong>${pkg.days}D / ${pkg.nights}N</strong></div>
            <div class="summary-line"><span>Destination</span><strong>${WanderUI.escapeHtml(pkg.destinationName)}</strong></div>
            <div class="summary-line"><span>Free Cancellation</span><strong>Up to 14 days prior</strong></div>
            <div class="summary-line"><span>Support</span><strong>24/7 Concierge</strong></div>

            <div style="display:grid; gap:10px; margin-top:22px;">
              <a href="booking.html?package=${encodeURIComponent(pkg.id)}" class="btn btn-primary btn-lg">Book This Package</a>
              ${dest ? `<a href="destination-details.html?id=${encodeURIComponent(dest.id)}" class="btn btn-secondary">Explore ${WanderUI.escapeHtml(dest.name)} Guide</a>` : ''}
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  WanderUI.setupRevealAnimations();
});
