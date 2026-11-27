/**
 * WanderWise — Shared UI Components & Interactions
 * Renders the responsive header, mobile drawer, footer, toast messages, and card templates.
 */

const WanderUI = {
  init() {
    this.renderHeader();
    this.renderFooter();
    this.setupScrollHeader();
    this.setupRevealAnimations();
    this.setupFavoriteDelegation();
  },

  getCurrentPage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path.toLowerCase();
  },

  renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const currentPage = this.getCurrentPage();
    const user = WanderStorage.getCurrentUser();
    const navItems = [
      { href: 'index.html', label: 'Home' },
      { href: 'destinations.html', label: 'Destinations' },
      { href: 'packages.html', label: 'Tour Packages' },
      { href: 'booking.html', label: 'Book Trip' },
      { href: 'bookings.html', label: 'My Bookings' },
      { href: 'about.html', label: 'About' },
      { href: 'contact.html', label: 'Contact' },
      { href: 'faq.html', label: 'FAQ' }
    ];

    const desktopLinks = navItems
      .map(
        item =>
          `<a href="${item.href}" class="${currentPage === item.href ? 'active' : ''}">${item.label}</a>`
      )
      .join('');

    const initials = user
      ? user.name
          .split(' ')
          .map(p => p[0])
          .slice(0, 2)
          .join('')
          .toUpperCase()
      : '';

    const authDesktop = user
      ? `
        <a href="profile.html" class="user-pill" title="View Profile">
          <span class="user-avatar-dot">${initials}</span>
          <span>${this.escapeHtml(user.name.split(' ')[0])}</span>
        </a>
        <button type="button" class="btn btn-secondary btn-sm" id="nav-logout-btn">Logout</button>
      `
      : `
        <a href="login.html" class="btn btn-secondary btn-sm">Login</a>
        <a href="signup.html" class="btn btn-primary btn-sm">Sign Up</a>
      `;

    const authMobile = user
      ? `
        <a href="profile.html" class="btn btn-secondary">Profile (${this.escapeHtml(user.name.split(' ')[0])})</a>
        <button type="button" class="btn btn-danger-outline" id="mobile-logout-btn">Logout</button>
      `
      : `
        <a href="login.html" class="btn btn-secondary">Login</a>
        <a href="signup.html" class="btn btn-primary">Create Account</a>
      `;

    header.className = 'site-header';
    header.innerHTML = `
      <div class="container nav-inner">
        <a href="index.html" class="brand-logo" aria-label="WanderWise Home">
          <span class="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
            </svg>
          </span>
          <span>Wander<em>Wise</em></span>
        </a>

        <nav class="nav-links" aria-label="Primary Navigation">
          ${desktopLinks}
        </nav>

        <div class="nav-actions">
          ${authDesktop}
        </div>

        <button type="button" class="mobile-menu-btn" id="mobile-menu-open" aria-label="Open menu" aria-expanded="false">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    `;

    // Ensure mobile drawer exists once in document.body
    let drawer = document.getElementById('mobile-drawer');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'mobile-drawer';
      drawer.className = 'mobile-drawer';
      document.body.appendChild(drawer);
    }

    drawer.innerHTML = `
      <div class="mobile-drawer-backdrop" id="mobile-drawer-close-bg"></div>
      <div class="mobile-drawer-panel" role="dialog" aria-label="Mobile Navigation">
        <div class="mobile-drawer-header">
          <a href="index.html" class="brand-logo">
            <span class="brand-mark" aria-hidden="true">W</span>
            <span>Wander<em>Wise</em></span>
          </a>
          <button type="button" class="mobile-menu-btn" style="display:inline-flex" id="mobile-menu-close" aria-label="Close menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <nav class="mobile-nav-list">
          ${desktopLinks}
        </nav>
        <div class="mobile-drawer-footer">
          ${authMobile}
        </div>
      </div>
    `;

    // Bind mobile menu events
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const closeBg = document.getElementById('mobile-drawer-close-bg');
    const toggleDrawer = (open) => {
      drawer.classList.toggle('open', open);
      openBtn?.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    openBtn?.addEventListener('click', () => toggleDrawer(true));
    closeBtn?.addEventListener('click', () => toggleDrawer(false));
    closeBg?.addEventListener('click', () => toggleDrawer(false));

    // Bind logout buttons
    const handleLogout = () => {
      WanderStorage.logout();
      this.showToast('You have been logged out safely.');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 500);
    };
    document.getElementById('nav-logout-btn')?.addEventListener('click', handleLogout);
    document.getElementById('mobile-logout-btn')?.addEventListener('click', handleLogout);
  },

  renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="brand-logo" style="color: #fff;">
              <span class="brand-mark" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
                </svg>
              </span>
              <span>Wander<em>Wise</em></span>
            </a>
            <p>Curating memorable domestic and international journeys with transparent pricing, handpicked boutique hotels, and 24/7 traveler support.</p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul class="footer-links">
              <li><a href="destinations.html">All Destinations</a></li>
              <li><a href="packages.html">Tour Packages</a></li>
              <li><a href="booking.html">Book a Trip</a></li>
              <li><a href="bookings.html">My Bookings</a></li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul class="footer-links">
              <li><a href="about.html">About Us</a></li>
              <li><a href="contact.html">Contact Us</a></li>
              <li><a href="faq.html">Frequently Asked Questions</a></li>
              <li><a href="profile.html">Traveler Profile</a></li>
            </ul>
          </div>

          <div>
            <h4>Traveler Support</h4>
            <ul class="footer-links">
              <li><a href="mailto:support@wanderwise.com">support@wanderwise.com</a></li>
              <li><a href="tel:+18005550199">+1 (800) 555-0199</a></li>
              <li><span>Mon – Sun: 24/7 Live Concierge</span></li>
              <li><a href="login.html">Account Sign In</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} WanderWise Tours & Travel. All rights reserved.</span>
          <span>Demo Platform — Client-side LocalStorage enabled for bookings & profiles.</span>
        </div>
      </div>
    `;
  },

  setupScrollHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  },

  setupRevealAnimations() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach(el => observer.observe(el));
  },

  setupFavoriteDelegation() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-fav-id]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const destId = btn.getAttribute('data-fav-id');
      const result = WanderStorage.toggleFavorite(destId);
      btn.classList.toggle('active', result.added);
      btn.setAttribute('aria-pressed', String(result.added));
      btn.innerHTML = this.heartSvg(result.added);
      const dest = WANDERWISE_DATA.destinations.find(d => d.id === destId);
      this.showToast(
        result.added
          ? `Saved ${dest ? dest.name : 'destination'} to your favourites.`
          : `Removed ${dest ? dest.name : 'destination'} from favourites.`
      );
      document.dispatchEvent(new CustomEvent('wanderwise:favorites-updated'));
    });
  },

  heartSvg(filled) {
    return filled
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
  },

  renderDestinationCard(dest) {
    const isFav = WanderStorage.isFavorite(dest.id);
    return `
      <article class="dest-card reveal">
        <div class="card-media">
          <img src="${dest.image}" alt="${this.escapeHtml(dest.name)} travel destination" decoding="async">
          <span class="card-badge">${this.escapeHtml(dest.tag)}</span>
          <button
            type="button"
            class="fav-btn ${isFav ? 'active' : ''}"
            data-fav-id="${dest.id}"
            aria-label="Toggle favourite for ${this.escapeHtml(dest.name)}"
            aria-pressed="${isFav}"
          >
            ${this.heartSvg(isFav)}
          </button>
        </div>
        <div class="card-body">
          <div class="card-meta-row">
            <span>${this.escapeHtml(dest.country)} • ${this.escapeHtml(dest.region)}</span>
            <span class="rating-pill">★ ${dest.rating} (${dest.reviews})</span>
          </div>
          <h3 class="card-title">${this.escapeHtml(dest.name)}</h3>
          <p class="card-desc">${this.escapeHtml(dest.shortDesc)}</p>
          <div class="card-footer">
            <div class="price-block">
              <span>Starting from</span>
              <strong>${formatPrice(dest.startingPrice)}</strong>
            </div>
            <a href="destination-details.html?id=${encodeURIComponent(dest.id)}" class="btn btn-primary btn-sm">View Details</a>
          </div>
        </div>
      </article>
    `;
  },

  renderPackageCard(pkg) {
    return `
      <article class="pkg-card reveal">
        <div class="card-media">
          <img src="${pkg.image}" alt="${this.escapeHtml(pkg.name)}" decoding="async">
          <span class="card-badge">${pkg.days} Days / ${pkg.nights} Nights</span>
        </div>
        <div class="card-body">
          <div class="card-meta-row">
            <span>${this.escapeHtml(pkg.destinationName)} • ${this.escapeHtml(pkg.category)}</span>
            <span class="rating-pill">★ ${pkg.rating}</span>
          </div>
          <h3 class="card-title">${this.escapeHtml(pkg.name)}</h3>
          <p class="card-desc">${this.escapeHtml(pkg.description)}</p>
          <div class="pkg-detail-list">
            <div><strong>Stay:</strong> ${this.escapeHtml(pkg.hotel)}</div>
            <div><strong>Meals:</strong> ${this.escapeHtml(pkg.food)}</div>
            <div><strong>Transport:</strong> ${this.escapeHtml(pkg.transport)}</div>
          </div>
          <div class="pkg-inclusions">
            ${pkg.activities
              .slice(0, 2)
              .map(act => `<span class="inc-chip">${this.escapeHtml(act)}</span>`)
              .join('')}
          </div>
          <div class="card-footer">
            <div class="price-block">
              <span>Per person</span>
              <strong>${formatPrice(pkg.price)}</strong>
            </div>
            <div style="display:flex; gap:8px;">
              <a href="package-details.html?id=${encodeURIComponent(pkg.id)}" class="btn btn-secondary btn-sm">Details</a>
              <a href="booking.html?package=${encodeURIComponent(pkg.id)}" class="btn btn-primary btn-sm">Book Now</a>
            </div>
          </div>
        </div>
      </article>
    `;
  },

  showToast(message, isError = false) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'error' : ''}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = '0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  },

  escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  WanderUI.init();
});
