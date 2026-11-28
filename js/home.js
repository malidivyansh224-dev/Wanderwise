/**
 * WanderWise — Homepage Script
 * Handles destination search bar, popular destinations, featured packages, testimonials, and newsletter.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Populate Popular Destinations (top 6)
  const destGrid = document.getElementById('popular-destinations-grid');
  if (destGrid) {
    const popularIds = ['goa', 'kashmir', 'kerala', 'bali', 'switzerland', 'maldives'];
    const popular = popularIds
      .map(id => WANDERWISE_DATA.destinations.find(d => d.id === id))
      .filter(Boolean);
    destGrid.innerHTML = popular.map(d => WanderUI.renderDestinationCard(d)).join('');
  }

  // Populate Featured Tour Packages (top 6 featured)
  const pkgGrid = document.getElementById('featured-packages-grid');
  if (pkgGrid) {
    const featured = WANDERWISE_DATA.packages.filter(p => p.featured).slice(0, 6);
    pkgGrid.innerHTML = featured.map(p => WanderUI.renderPackageCard(p)).join('');
  }

  // Populate Testimonials
  const testGrid = document.getElementById('testimonials-grid');
  if (testGrid) {
    testGrid.innerHTML = WANDERWISE_DATA.testimonials
      .map(t => {
        const initials = t.name
          .split(' ')
          .filter(x => x !== '&')
          .map(p => p[0])
          .slice(0, 2)
          .join('')
          .toUpperCase();
        return `
          <article class="testimonial-card reveal">
            <span class="eyebrow" style="margin-bottom:0; align-self:flex-start;">Sample Feedback</span>
            <p class="testimonial-quote">"${WanderUI.escapeHtml(t.quote)}"</p>
            <div class="testimonial-author">
              <div class="author-avatar">${initials}</div>
              <div class="author-info">
                <strong>${WanderUI.escapeHtml(t.name)}</strong>
                <span>${WanderUI.escapeHtml(t.trip)}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Hero Destination Search Form
  const heroForm = document.getElementById('hero-search-form');
  if (heroForm) {
    const dateInput = document.getElementById('hero-date');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
    }

    heroForm.addEventListener('submit', e => {
      e.preventDefault();
      const query = document.getElementById('hero-destination').value.trim();
      const date = document.getElementById('hero-date').value;
      const guests = document.getElementById('hero-guests').value;

      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (date) params.set('date', date);
      if (guests) params.set('guests', guests);

      window.location.href = `destinations.html${params.toString() ? '?' + params.toString() : ''}`;
    });
  }

  // Newsletter Subscription
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        WanderUI.showToast('Please enter a valid email address.', true);
        emailInput.focus();
        return;
      }

      const res = WanderStorage.subscribeNewsletter(email);
      WanderUI.showToast(res.message, !res.ok);
      if (res.ok) {
        emailInput.value = '';
      }
    });
  }

  // Re-trigger reveal observer for dynamically injected cards
  WanderUI.setupRevealAnimations();
});
