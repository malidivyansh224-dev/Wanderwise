/**
 * WanderWise — Authentication & Profile Script
 * Uses LocalStorage for demo login/registration/profile updates.
 * Production deployments require a secure backend server, password hashing, and HTTP-only session cookies.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Login Form ---
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    if (WanderStorage.getCurrentUser()) {
      window.location.href = 'profile.html';
      return;
    }

    const demoBtn = document.getElementById('fill-demo-login');
    demoBtn?.addEventListener('click', () => {
      document.getElementById('login-email').value = 'demo@wanderwise.com';
      document.getElementById('login-password').value = 'Password123';
    });

    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;
      const errBox = document.getElementById('auth-error');

      if (!email || !password) {
        if (errBox) {
          errBox.style.display = 'block';
          errBox.textContent = 'Please enter both your email and password.';
        }
        return;
      }

      const res = WanderStorage.loginUser(email, password);
      if (!res.ok) {
        if (errBox) {
          errBox.style.display = 'block';
          errBox.textContent = res.message;
        }
        return;
      }

      WanderUI.showToast(`Welcome back, ${res.user.name}!`);
      setTimeout(() => {
        window.location.href = 'profile.html';
      }, 450);
    });
  }

  // --- Signup Form ---
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    if (WanderStorage.getCurrentUser()) {
      window.location.href = 'profile.html';
      return;
    }

    signupForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('signup-name').value.trim();
      const email = document.getElementById('signup-email').value.trim();
      const phone = document.getElementById('signup-phone').value.trim();
      const city = document.getElementById('signup-city').value.trim();
      const password = document.getElementById('signup-password').value;
      const confirmPw = document.getElementById('signup-confirm').value;
      const errBox = document.getElementById('auth-error');

      const showError = msg => {
        if (errBox) {
          errBox.style.display = 'block';
          errBox.textContent = msg;
        }
      };

      if (name.length < 2) return showError('Please enter your full name.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError('Please enter a valid email address.');
      if (!/^[+\d\s()-]{7,20}$/.test(phone)) return showError('Please enter a valid phone number.');
      if (password.length < 6) return showError('Password must be at least 6 characters long.');
      if (password !== confirmPw) return showError('Passwords do not match.');

      const res = WanderStorage.registerUser({ name, email, phone, city, password });
      if (!res.ok) return showError(res.message);

      WanderUI.showToast('Account created! Redirecting to your profile...');
      setTimeout(() => {
        window.location.href = 'profile.html';
      }, 500);
    });
  }

  // --- Profile Page ---
  const profileRoot = document.getElementById('profile-root');
  if (profileRoot) {
    const user = WanderStorage.getCurrentUser();
    if (!user) {
      profileRoot.innerHTML = `
        <div class="empty-state" style="max-width:560px; margin:0 auto;">
          <h2>Sign in to view your Traveler Profile</h2>
          <p>Access your saved favourite destinations, booking history, and traveler preferences.</p>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            <a href="login.html" class="btn btn-primary">Login</a>
            <a href="signup.html" class="btn btn-secondary">Create Account</a>
          </div>
        </div>
      `;
      return;
    }

    const renderProfile = () => {
      const current = WanderStorage.getCurrentUser();
      const favIds = WanderStorage.getFavorites();
      const favDests = WANDERWISE_DATA.destinations.filter(d => favIds.includes(d.id));
      const bookings = WanderStorage.getBookings();

      profileRoot.innerHTML = `
        <div class="two-col-layout">
          <div class="panel">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
              <div>
                <span class="eyebrow">Traveler Account</span>
                <h2>${WanderUI.escapeHtml(current.name)}</h2>
                <p style="color:var(--slate-500); font-size:0.92rem;">${WanderUI.escapeHtml(current.email)}</p>
              </div>
              <button type="button" class="btn btn-danger-outline btn-sm" id="profile-logout-btn">Logout</button>
            </div>

            <div class="alert-banner alert-warning">
              <span><strong>Demo Mode:</strong> Profile edits, authentication, and bookings are stored locally in your browser’s <code>LocalStorage</code>. Production systems require a secure backend API.</span>
            </div>

            <form id="profile-update-form" style="display:grid; gap:16px;">
              <div class="form-group">
                <label for="prof-name">Full Name</label>
                <input id="prof-name" type="text" class="form-control" value="${WanderUI.escapeHtml(current.name)}" required>
              </div>
              <div class="form-group">
                <label for="prof-email">Email Address</label>
                <input id="prof-email" type="email" class="form-control" value="${WanderUI.escapeHtml(current.email)}" disabled>
              </div>
              <div class="grid-2" style="gap:16px;">
                <div class="form-group">
                  <label for="prof-phone">Phone Number</label>
                  <input id="prof-phone" type="tel" class="form-control" value="${WanderUI.escapeHtml(current.phone || '')}" required>
                </div>
                <div class="form-group">
                  <label for="prof-city">Home City</label>
                  <input id="prof-city" type="text" class="form-control" value="${WanderUI.escapeHtml(current.city || '')}" placeholder="e.g., Mumbai / London">
                </div>
              </div>
              <div>
                <button type="submit" class="btn btn-primary">Save Profile Changes</button>
              </div>
            </form>
          </div>

          <div style="display:grid; gap:24px;">
            <div class="panel">
              <h3 style="margin-bottom:14px;">Account Overview</h3>
              <div class="summary-line"><span>Saved Favourites</span><strong>${favDests.length} destinations</strong></div>
              <div class="summary-line"><span>Total Bookings</span><strong>${bookings.length}</strong></div>
              <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
                <a href="bookings.html" class="btn btn-primary btn-sm">Manage My Bookings</a>
                <a href="booking.html" class="btn btn-secondary btn-sm">New Booking</a>
              </div>
            </div>

            <div class="panel">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
                <h3>Favourite Destinations</h3>
                <a href="destinations.html" style="font-size:0.86rem; color:var(--blue-700); font-weight:600;">Explore more →</a>
              </div>
              ${
                favDests.length
                  ? `<div style="display:grid; gap:12px;">
                      ${favDests
                        .map(
                          d => `
                          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:10px; border:1px solid var(--slate-200); border-radius:12px;">
                            <div style="display:flex; align-items:center; gap:12px;">
                              <img src="${d.image}" alt="${WanderUI.escapeHtml(d.name)}" style="width:54px; height:44px; object-fit:cover; border-radius:8px;">
                              <div>
                                <strong style="display:block; font-size:0.95rem;">${WanderUI.escapeHtml(d.name)}</strong>
                                <span style="font-size:0.8rem; color:var(--slate-500);">From ${formatPrice(d.startingPrice)}</span>
                              </div>
                            </div>
                            <a href="destination-details.html?id=${encodeURIComponent(d.id)}" class="btn btn-secondary btn-sm">View</a>
                          </div>
                        `
                        )
                        .join('')}
                    </div>`
                  : `<p style="color:var(--slate-500); font-size:0.92rem;">No favourites yet. Click the heart icon on any destination card to save it here.</p>`
              }
            </div>
          </div>
        </div>
      `;

      document.getElementById('profile-logout-btn')?.addEventListener('click', () => {
        WanderStorage.logout();
        WanderUI.showToast('Logged out successfully.');
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 450);
      });

      document.getElementById('profile-update-form')?.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('prof-name').value.trim();
        const phone = document.getElementById('prof-phone').value.trim();
        const city = document.getElementById('prof-city').value.trim();
        if (name.length < 2) {
          WanderUI.showToast('Name must be at least 2 characters.', true);
          return;
        }
        const res = WanderStorage.updateCurrentUserProfile({ name, phone, city });
        if (res.ok) {
          WanderUI.showToast('Profile updated!');
          WanderUI.renderHeader();
          renderProfile();
        }
      });
    };

    renderProfile();
  }
});
