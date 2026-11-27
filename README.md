# WanderWise — Tours & Travel Booking Website

A complete, responsive Tours & Travel Booking web application built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **LocalStorage**.

## Features

- **Homepage (`index.html`)**: Hero section with destination search bar, popular destinations, featured tour packages, Why Choose Us, testimonials, and newsletter subscription.
- **Destinations (`destinations.html`, `destination-details.html`)**: 10 curated destinations (Goa, Manali, Kashmir, Jaipur, Kerala, Bali, Dubai, Switzerland, Paris, Maldives) with search, region filters, sorting, and favourite toggling.
- **Tour Packages (`packages.html`, `package-details.html`)**: 12 multi-day packages with hotel, activity, meal, and transport details, plus search, budget filter, and price/duration/rating sorting.
- **Booking System (`booking.html`, `bookings.html`)**: Live price calculator, form validation, unique booking reference generation (`WW-YYYY-XXXX`), `LocalStorage` persistence, and booking cancellation management.
- **Demo Authentication (`login.html`, `signup.html`, `profile.html`)**: Browser `LocalStorage` demo sign-in (`demo@wanderwise.com` / `Password123`), account registration, profile updates, and favourite destinations *(for prototype purposes; production requires a secure backend)*.
- **Additional Pages**: `about.html`, `contact.html`, and searchable `faq.html`.

## Run Locally

Open `index.html` directly in your browser, or run a static server:

```bash
npx serve .
```
