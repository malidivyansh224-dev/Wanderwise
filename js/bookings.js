/**
 * WanderWise — My Bookings Page Script
 * Displays bookings from LocalStorage, allows status filtering and booking cancellation.
 */

document.addEventListener('DOMContentLoaded', () => {
  const listEl = document.getElementById('bookings-list');
  const filterBtns = document.querySelectorAll('[data-booking-filter]');
  const statsEl = document.getElementById('bookings-summary-bar');

  if (!listEl) return;

  let activeFilter = 'all';

  function render() {
    const allBookings = WanderStorage.getBookings();
    const confirmedCount = allBookings.filter(b => b.status === 'Confirmed').length;
    const totalSpend = allBookings
      .filter(b => b.status === 'Confirmed')
      .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

    if (statsEl) {
      statsEl.innerHTML = `
        <div class="info-tile"><small>Total Bookings</small><strong>${allBookings.length}</strong></div>
        <div class="info-tile"><small>Active Trips</small><strong>${confirmedCount}</strong></div>
        <div class="info-tile"><small>Confirmed Value</small><strong>${formatPrice(totalSpend)}</strong></div>
      `;
    }

    const filtered = allBookings.filter(b => {
      if (activeFilter === 'all') return true;
      return b.status.toLowerCase() === activeFilter;
    });

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="empty-state">
          <h3>No ${activeFilter === 'all' ? '' : activeFilter} bookings found</h3>
          <p>Ready to plan your next adventure? Browse our curated tour packages and reserve your spot in seconds.</p>
          <a href="packages.html" class="btn btn-primary">Explore Tour Packages</a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered
      .map(b => {
        const pkg = WANDERWISE_DATA.packages.find(p => p.id === b.packageId);
        const img = pkg ? pkg.image : 'images/hero-travel.jpg';
        const isConfirmed = b.status === 'Confirmed';

        return `
          <article class="panel" style="padding:24px;">
            <div style="display:grid; grid-template-columns: 220px 1fr; gap:24px; align-items:center;" class="booking-row-grid">
              <img src="${img}" alt="${WanderUI.escapeHtml(b.packageName)}" style="width:100%; height:160px; object-fit:cover; border-radius:14px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:8px;">
                  <span style="font-size:0.84rem; font-weight:700; color:var(--blue-700);">Ref: ${WanderUI.escapeHtml(b.reference)}</span>
                  <span class="status-badge ${isConfirmed ? 'status-confirmed' : 'status-cancelled'}">${WanderUI.escapeHtml(b.status)}</span>
                </div>
                <h3 style="font-size:1.3rem; margin-bottom:6px;">${WanderUI.escapeHtml(b.packageName)}</h3>
                <p style="color:var(--slate-500); font-size:0.92rem; margin-bottom:14px;">
                  Destination: <strong>${WanderUI.escapeHtml(b.destinationName)}</strong> •
                  Travel Date: <strong>${WanderUI.escapeHtml(b.travelDate)}</strong> •
                  Travellers: <strong>${b.travellers}</strong>
                </p>
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding-top:12px; border-top:1px solid var(--slate-100);">
                  <div>
                    <span style="font-size:0.8rem; color:var(--slate-500);">Booked for ${WanderUI.escapeHtml(b.customerName)} (${WanderUI.escapeHtml(b.email)})</span>
                    <div style="font-size:1.2rem; font-weight:800; color:var(--blue-900);">Total: ${formatPrice(b.totalPrice)}</div>
                  </div>
                  <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <a href="package-details.html?id=${encodeURIComponent(b.packageId)}" class="btn btn-secondary btn-sm">View Itinerary</a>
                    ${
                      isConfirmed
                        ? `<button type="button" class="btn btn-danger-outline btn-sm" data-cancel-ref="${WanderUI.escapeHtml(b.reference)}">Cancel Booking</button>`
                        : ''
                    }
                  </div>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.bookingFilter;
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  listEl.addEventListener('click', e => {
    const cancelBtn = e.target.closest('[data-cancel-ref]');
    if (!cancelBtn) return;
    const ref = cancelBtn.getAttribute('data-cancel-ref');
    if (confirm(`Are you sure you want to cancel booking ${ref}?`)) {
      WanderStorage.cancelBooking(ref);
      WanderUI.showToast(`Booking ${ref} has been cancelled.`);
      render();
    }
  });

  render();
});
