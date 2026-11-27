/**
 * WanderWise — Contact & FAQ Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Contact Us Form ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();
      const statusEl = document.getElementById('contact-status');

      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
        if (statusEl) {
          statusEl.style.display = 'flex';
          statusEl.className = 'alert-banner alert-warning';
          statusEl.textContent = 'Please provide a valid name, email address, and message (at least 10 characters).';
        }
        return;
      }

      WanderStorage.saveContactMessage({ name, email, subject, message });
      WanderUI.showToast('Thank you! Our travel advisors will respond within 24 hours.');
      if (statusEl) {
        statusEl.style.display = 'flex';
        statusEl.className = 'alert-banner alert-success';
        statusEl.textContent = `Message received from ${name}. A WanderWise specialist will reach out to ${email} shortly.`;
      }
      contactForm.reset();
    });
  }

  // --- FAQ Page ---
  const faqList = document.getElementById('faq-list');
  const faqSearch = document.getElementById('faq-search');
  if (faqList) {
    const renderFaqs = (q = '') => {
      const clean = q.trim().toLowerCase();
      const items = WANDERWISE_DATA.faqs.filter(
        f => !clean || f.q.toLowerCase().includes(clean) || f.a.toLowerCase().includes(clean) || f.category.toLowerCase().includes(clean)
      );

      if (!items.length) {
        faqList.innerHTML = `
          <div class="empty-state">
            <h3>No matching questions found</h3>
            <p>Try a different keyword or reach out directly via our Contact page.</p>
            <a href="contact.html" class="btn btn-primary">Contact Support</a>
          </div>
        `;
        return;
      }

      faqList.innerHTML = items
        .map(
          (item, idx) => `
          <div class="faq-item ${idx === 0 && !clean ? 'open' : ''}">
            <button type="button" class="faq-question" aria-expanded="${idx === 0 && !clean ? 'true' : 'false'}">
              <span>
                <small style="display:block; font-size:0.74rem; color:var(--turq-600); text-transform:uppercase; letter-spacing:0.05em;">${WanderUI.escapeHtml(item.category)}</small>
                ${WanderUI.escapeHtml(item.q)}
              </span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer" style="${idx === 0 && !clean ? 'max-height:240px;' : ''}">
              <div class="faq-answer-inner">${WanderUI.escapeHtml(item.a)}</div>
            </div>
          </div>
        `
        )
        .join('');
    };

    faqList.addEventListener('click', e => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.style.maxHeight = !isOpen ? `${answer.scrollHeight}px` : '0px';
    });

    faqSearch?.addEventListener('input', () => renderFaqs(faqSearch.value));
    renderFaqs();
  }
});
