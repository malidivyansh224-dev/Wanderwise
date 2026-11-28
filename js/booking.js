/**
 * WanderWise — Booking System Script
 * Handles destination/package linking, dynamic cost calculation, validation, and LocalStorage persistence.
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const nameInput = document.getElementById('bk-name');
  const emailInput = document.getElementById('bk-email');
  const phoneInput = document.getElementById('bk-phone');
  const destSelect = document.getElementById('bk-destination');
  const pkgSelect = document.getElementById('bk-package');
  const dateInput = document.getElementById('bk-date');
  const travellersInput = document.getElementById('bk-travellers');
  const notesInput = document.getElementById('bk-notes');

  const summaryImg = document.getElementById('summary-pkg-img');
  const summaryName = document.getElementById('summary-pkg-name');
  const summaryDest = document.getElementById('summary-dest-name');
  const summaryDuration = document.getElementById('summary-duration');
  const summaryPerPerson = document.getElementById('summary-per-person');
  const summaryTravellers = document.getElementById('summary-travellers');
  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryTaxes = document.getElementById('summary-taxes');
  const summaryTotal = document.getElementById('summary-total');

  const formView = document.getElementById('booking-form-view');
  const confirmView = document.getElementById('booking-confirmation-view');

  // Set minimum travel date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (dateInput) {
    dateInput.min = tomorrow.toISOString().split('T')[0];
    if (!dateInput.value) {
      const defaultDate = new Date();
      defaultDate.setDate(defaultDate.getDate() + 14);
      dateInput.value = defaultDate.toISOString().split('T')[0];
    }
  }

  // Pre-fill logged-in user details
  const currentUser = WanderStorage.getCurrentUser();
  if (currentUser) {
    if (nameInput && !nameInput.value) nameInput.value = currentUser.name;
    if (emailInput && !emailInput.value) emailInput.value = currentUser.email;
    if (phoneInput && !phoneInput.value) phoneInput.value = currentUser.phone || '';
  }

  // Populate Destination dropdown
  WANDERWISE_DATA.destinations.forEach(dest => {
    const opt = document.createElement('option');
    opt.value = dest.id;
    opt.textContent = `${dest.name} (${dest.country})`;
    destSelect.appendChild(opt);
  });

  function populatePackagesForDestination(destId, preferredPkgId = null) {
    pkgSelect.innerHTML = '';
    const filtered = WANDERWISE_DATA.packages.filter(p => !destId || p.destinationId === destId);
    const list = filtered.length ? filtered : WANDERWISE_DATA.packages;

    list.forEach(pkg => {
      const opt = document.createElement('option');
      opt.value = pkg.id;
      opt.textContent = `${pkg.name} — ${pkg.days}D/${pkg.nights}N (${formatPrice(pkg.price)}/person)`;
      pkgSelect.appendChild(opt);
    });

    if (preferredPkgId && list.some(p => p.id === preferredPkgId)) {
      pkgSelect.value = preferredPkgId;
    }
  }

  // Check URL parameters (?package= or ?destination=)
  const params = new URLSearchParams(window.location.search);
  const paramPkgId = params.get('package');
  const paramDestId = params.get('destination');

  if (paramPkgId) {
    const pkg = WANDERWISE_DATA.packages.find(p => p.id === paramPkgId);
    if (pkg) {
      destSelect.value = pkg.destinationId;
      populatePackagesForDestination(pkg.destinationId, pkg.id);
    } else {
      destSelect.value = WANDERWISE_DATA.destinations[0].id;
      populatePackagesForDestination(destSelect.value);
    }
  } else if (paramDestId && WANDERWISE_DATA.destinations.some(d => d.id === paramDestId)) {
    destSelect.value = paramDestId;
    populatePackagesForDestination(paramDestId);
  } else {
    destSelect.value = WANDERWISE_DATA.destinations[0].id;
    populatePackagesForDestination(destSelect.value);
  }

  function getSelectedPackage() {
    return WANDERWISE_DATA.packages.find(p => p.id === pkgSelect.value) || WANDERWISE_DATA.packages[0];
  }

  function updateSummary() {
    const pkg = getSelectedPackage();
    const travellers = Math.max(1, Math.min(20, parseInt(travellersInput.value || '1', 10) || 1));
    const subtotal = pkg.price * travellers;
    const taxes = Math.round(subtotal * 0.05); // 5% service & local tax
    const total = subtotal + taxes;

    if (summaryImg) {
      summaryImg.src = pkg.image;
      summaryImg.alt = pkg.name;
    }
    if (summaryName) summaryName.textContent = pkg.name;
    if (summaryDest) summaryDest.textContent = pkg.destinationName;
    if (summaryDuration) summaryDuration.textContent = `${pkg.days} Days / ${pkg.nights} Nights`;
    if (summaryPerPerson) summaryPerPerson.textContent = formatPrice(pkg.price);
    if (summaryTravellers) summaryTravellers.textContent = `${travellers} ${travellers === 1 ? 'Traveller' : 'Travellers'}`;
    if (summarySubtotal) summarySubtotal.textContent = formatPrice(subtotal);
    if (summaryTaxes) summaryTaxes.textContent = formatPrice(taxes);
    if (summaryTotal) summaryTotal.textContent = formatPrice(total);

    return { pkg, travellers, subtotal, taxes, total };
  }

  destSelect.addEventListener('change', () => {
    populatePackagesForDestination(destSelect.value);
    updateSummary();
  });

  pkgSelect.addEventListener('change', updateSummary);
  travellersInput.addEventListener('input', updateSummary);

  // Validation helpers
  function setFieldError(input, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (message) {
      input.classList.add('error');
      if (errEl) errEl.textContent = message;
      return false;
    } else {
      input.classList.remove('error');
      if (errEl) errEl.textContent = '';
      return true;
    }
  }

  function validateForm() {
    let valid = true;
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const dateVal = dateInput.value;
    const travellers = parseInt(travellersInput.value, 10);

    if (name.length < 2) {
      valid = setFieldError(nameInput, 'err-name', 'Please enter your full name (at least 2 characters).') && valid;
    } else {
      setFieldError(nameInput, 'err-name', '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      valid = setFieldError(emailInput, 'err-email', 'Please enter a valid email address.') && valid;
    } else {
      setFieldError(emailInput, 'err-email', '');
    }

    if (!/^[+\d\s()-]{7,20}$/.test(phone)) {
      valid = setFieldError(phoneInput, 'err-phone', 'Please enter a valid contact phone number.') && valid;
    } else {
      setFieldError(phoneInput, 'err-phone', '');
    }

    const todayStr = new Date().toISOString().split('T')[0];
    if (!dateVal || dateVal <= todayStr) {
      valid = setFieldError(dateInput, 'err-date', 'Please choose a future travel date.') && valid;
    } else {
      setFieldError(dateInput, 'err-date', '');
    }

    if (isNaN(travellers) || travellers < 1 || travellers > 20) {
      valid = setFieldError(travellersInput, 'err-travellers', 'Enter between 1 and 20 travellers.') && valid;
    } else {
      setFieldError(travellersInput, 'err-travellers', '');
    }

    return valid;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateForm()) {
      WanderUI.showToast('Please check the highlighted fields before submitting.', true);
      return;
    }

    const { pkg, travellers, taxes, total } = updateSummary();
    const destObj = WANDERWISE_DATA.destinations.find(d => d.id === pkg.destinationId);

    const saved = WanderStorage.addBooking({
      customerName: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      destinationId: pkg.destinationId,
      destinationName: destObj ? destObj.name : pkg.destinationName,
      packageId: pkg.id,
      packageName: pkg.name,
      travelDate: dateInput.value,
      travellers,
      pricePerPerson: pkg.price,
      taxesAndFees: taxes,
      totalPrice: total,
      specialRequests: notesInput ? notesInput.value.trim() : ''
    });

    WanderUI.showToast(`Booking confirmed! Reference: ${saved.reference}`);

    if (formView && confirmView) {
      formView.style.display = 'none';
      confirmView.style.display = 'block';
      confirmView.innerHTML = `
        <div class="panel" style="max-width: 760px; margin: 0 auto;">
          <div class="alert-banner alert-success">
            <div>
              <strong>Booking Confirmed!</strong> Your itinerary has been saved locally to My Bookings.
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; margin-bottom:24px;">
            <div>
              <span class="eyebrow" style="margin-bottom:6px;">Booking Reference</span>
              <h2 style="font-size:2rem; color:var(--blue-700);">${WanderUI.escapeHtml(saved.reference)}</h2>
            </div>
            <span class="status-badge status-confirmed">Confirmed</span>
          </div>

          <div class="info-grid">
            <div class="info-tile"><small>Customer</small><strong>${WanderUI.escapeHtml(saved.customerName)}</strong></div>
            <div class="info-tile"><small>Email & Phone</small><strong>${WanderUI.escapeHtml(saved.email)}<br>${WanderUI.escapeHtml(saved.phone)}</strong></div>
            <div class="info-tile"><small>Destination</small><strong>${WanderUI.escapeHtml(saved.destinationName)}</strong></div>
            <div class="info-tile"><small>Travel Date</small><strong>${WanderUI.escapeHtml(saved.travelDate)}</strong></div>
            <div class="info-tile"><small>Package</small><strong>${WanderUI.escapeHtml(saved.packageName)}</strong></div>
            <div class="info-tile"><small>Travellers</small><strong>${saved.travellers} ${saved.travellers === 1 ? 'Person' : 'People'}</strong></div>
          </div>

          <div class="summary-line"><span>Base Cost (${saved.travellers} × ${formatPrice(saved.pricePerPerson)})</span><strong>${formatPrice(saved.travellers * saved.pricePerPerson)}</strong></div>
          <div class="summary-line"><span>Estimated Taxes &amp; Service Fee (5%)</span><strong>${formatPrice(saved.taxesAndFees)}</strong></div>
          <div class="summary-total"><span>Total Estimated Cost (Demo)</span><span>${formatPrice(saved.totalPrice)}</span></div>

          <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:28px;">
            <a href="bookings.html" class="btn btn-primary">View My Bookings</a>
            <button type="button" class="btn btn-secondary" id="book-another-btn">Book Another Trip</button>
            <a href="index.html" class="btn btn-secondary">Back to Home</a>
          </div>
        </div>
      `;

      document.getElementById('book-another-btn')?.addEventListener('click', () => {
        confirmView.style.display = 'none';
        formView.style.display = 'block';
        form.reset();
        destSelect.value = WANDERWISE_DATA.destinations[0].id;
        populatePackagesForDestination(destSelect.value);
        updateSummary();
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  updateSummary();
});
