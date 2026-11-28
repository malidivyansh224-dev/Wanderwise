/**
 * WanderWise — LocalStorage Persistence Layer
 * Note: Client-side LocalStorage is used for demonstration only.
 * Production authentication and bookings require a secure backend API and encrypted database.
 */

const WW_STORAGE_KEYS = {
  USERS: 'ww_users_v1',
  CURRENT_USER: 'ww_current_user_v1',
  BOOKINGS: 'ww_bookings_v1',
  FAVORITES: 'ww_favorites_v1',
  NEWSLETTER: 'ww_newsletter_v1',
  MESSAGES: 'ww_contact_messages_v1'
};

const WanderStorage = {
  initDefaults() {
    if (!localStorage.getItem(WW_STORAGE_KEYS.USERS)) {
      const demoUsers = [
        {
          id: 'usr-demo-1',
          name: 'Demo Traveler',
          email: 'demo@wanderwise.com',
          phone: '+1 (555) 010-0000',
          city: 'Sample City',
          password: 'Password123',
          createdAt: '2026-01-15T09:00:00Z'
        }
      ];
      localStorage.setItem(WW_STORAGE_KEYS.USERS, JSON.stringify(demoUsers));
    }

    if (!localStorage.getItem(WW_STORAGE_KEYS.BOOKINGS)) {
      const sampleBookings = [
        {
          reference: 'WW-2026-4812',
          userEmail: 'demo@wanderwise.com',
          customerName: 'Demo Traveler',
          email: 'demo@wanderwise.com',
          phone: '+1 (555) 010-0000',
          destinationId: 'bali',
          destinationName: 'Bali',
          packageId: 'pkg-bali-island',
          packageName: 'Bali Tropical Jungles & Nusa Penida',
          travelDate: '2026-12-18',
          travellers: 2,
          pricePerPerson: 849,
          taxesAndFees: 85,
          totalPrice: 1783,
          specialRequests: 'Vegetarian breakfast preference, early check-in requested.',
          status: 'Confirmed',
          bookedAt: '2026-11-20T14:22:00Z'
        }
      ];
      localStorage.setItem(WW_STORAGE_KEYS.BOOKINGS, JSON.stringify(sampleBookings));
    }

    if (!localStorage.getItem(WW_STORAGE_KEYS.FAVORITES)) {
      localStorage.setItem(WW_STORAGE_KEYS.FAVORITES, JSON.stringify(['kashmir', 'maldives', 'switzerland']));
    }
  },

  getJSON(key, fallback = []) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  setJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  // --- Authentication (Demo) ---
  getUsers() {
    return this.getJSON(WW_STORAGE_KEYS.USERS, []);
  },

  getCurrentUser() {
    return this.getJSON(WW_STORAGE_KEYS.CURRENT_USER, null);
  },

  registerUser({ name, email, phone, city, password }) {
    const users = this.getUsers();
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some(u => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    const newUser = {
      id: 'usr-' + Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      city: city ? city.trim() : 'Global Traveler',
      password, // Demo prototype only — never store plain passwords in production
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    this.setJSON(WW_STORAGE_KEYS.USERS, users);
    this.setSessionUser(newUser);
    return { ok: true, user: newUser };
  },

  loginUser(email, password) {
    const users = this.getUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find(u => u.email.toLowerCase() === normalizedEmail && u.password === password);
    if (!user) {
      return { ok: false, message: 'Invalid email or password. Try demo@wanderwise.com / Password123 or create a new account.' };
    }
    this.setSessionUser(user);
    return { ok: true, user };
  },

  setSessionUser(user) {
    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      city: user.city || '',
      createdAt: user.createdAt
    };
    this.setJSON(WW_STORAGE_KEYS.CURRENT_USER, safeUser);
  },

  updateCurrentUserProfile({ name, phone, city }) {
    const current = this.getCurrentUser();
    if (!current) return { ok: false, message: 'Not signed in.' };

    const users = this.getUsers();
    const idx = users.findIndex(u => u.email.toLowerCase() === current.email.toLowerCase());
    if (idx !== -1) {
      users[idx] = { ...users[idx], name: name.trim(), phone: phone.trim(), city: city.trim() };
      this.setJSON(WW_STORAGE_KEYS.USERS, users);
      this.setSessionUser(users[idx]);
      return { ok: true, user: this.getCurrentUser() };
    }
    return { ok: false, message: 'User record not found.' };
  },

  logout() {
    localStorage.removeItem(WW_STORAGE_KEYS.CURRENT_USER);
  },

  // --- Bookings ---
  getBookings() {
    const all = this.getJSON(WW_STORAGE_KEYS.BOOKINGS, []);
    return all.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));
  },

  addBooking(bookingInput) {
    const bookings = this.getBookings();
    const current = this.getCurrentUser();
    const reference = this.generateBookingReference();
    const record = {
      ...bookingInput,
      reference,
      userEmail: current ? current.email : bookingInput.email.toLowerCase(),
      status: 'Confirmed',
      bookedAt: new Date().toISOString()
    };
    bookings.unshift(record);
    this.setJSON(WW_STORAGE_KEYS.BOOKINGS, bookings);
    return record;
  },

  cancelBooking(reference) {
    const bookings = this.getBookings();
    const updated = bookings.map(b =>
      b.reference === reference ? { ...b, status: 'Cancelled' } : b
    );
    this.setJSON(WW_STORAGE_KEYS.BOOKINGS, updated);
    return updated;
  },

  generateBookingReference() {
    const year = new Date().getFullYear();
    const rand = Math.floor(1000 + Math.random() * 9000);
    const suffix = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    return `WW-${year}-${rand}${suffix}`;
  },

  // --- Favorites ---
  getFavorites() {
    return this.getJSON(WW_STORAGE_KEYS.FAVORITES, []);
  },

  isFavorite(destId) {
    return this.getFavorites().includes(destId);
  },

  toggleFavorite(destId) {
    const favs = this.getFavorites();
    const exists = favs.includes(destId);
    const updated = exists ? favs.filter(id => id !== destId) : [...favs, destId];
    this.setJSON(WW_STORAGE_KEYS.FAVORITES, updated);
    return { added: !exists, favorites: updated };
  },

  // --- Newsletter & Contact ---
  subscribeNewsletter(email) {
    const subs = this.getJSON(WW_STORAGE_KEYS.NEWSLETTER, []);
    const clean = email.trim().toLowerCase();
    if (subs.includes(clean)) {
      return { ok: false, message: 'This email is already subscribed to WanderWise deals.' };
    }
    subs.push(clean);
    this.setJSON(WW_STORAGE_KEYS.NEWSLETTER, subs);
    return { ok: true, message: 'Subscribed! Your email was saved locally in this browser demo.' };
  },

  saveContactMessage(msg) {
    const list = this.getJSON(WW_STORAGE_KEYS.MESSAGES, []);
    list.unshift({ ...msg, id: 'msg-' + Date.now(), sentAt: new Date().toISOString() });
    this.setJSON(WW_STORAGE_KEYS.MESSAGES, list);
  }
};

WanderStorage.initDefaults();
