/**
 * WanderWise — Sample Travel Catalog Data
 * Contains sample destinations, tour packages, demo testimonials, and FAQs.
 */

const WANDERWISE_DATA = {
  destinations: [
    {
      id: 'goa',
      name: 'Goa',
      country: 'India',
      region: 'Domestic',
      tag: 'Beach & Heritage',
      startingPrice: 349,
      bestTime: 'November – February',
      durationRange: '3–5 Days',
      image: 'images/goa.jpg',
      shortDesc: 'Golden beaches, Portuguese-era churches, and relaxed coastal dining along the Arabian Sea.',
      fullDesc: 'Goa blends laid-back coastal scenery with centuries-old Indo-Portuguese architecture. Spend mornings kayaking through peaceful mangrove backwaters, afternoons relaxing along Palolem and Baga beaches, and evenings enjoying local Goan seafood.',
      highlights: [
        'Sunset river cruise along the Mandovi River',
        'Basilica of Bom Jesus and Fontainhas Latin Quarter walk',
        'Water sports at Calangute and boat trips off Sinquerim',
        'Dudhsagar Falls excursion and spice plantation visit'
      ]
    },
    {
      id: 'manali',
      name: 'Manali',
      country: 'India',
      region: 'Domestic',
      tag: 'Mountain & Adventure',
      startingPrice: 399,
      bestTime: 'October – June',
      durationRange: '4–6 Days',
      image: 'images/manali.jpg',
      shortDesc: 'Snow-capped Himalayan peaks, pine valleys, river rafting, and wooden mountain chalets.',
      fullDesc: 'Located in the Kullu Valley, Manali is a popular mountain getaway offering outdoor adventure and cedar forests. Drive through the Atal Tunnel to Sissu, visit Solang Valley, and explore Old Manali cafes.',
      highlights: [
        'Solang Valley paragliding, ATV rides, and snow activities',
        'Drive through Atal Tunnel to Lahaul and Sissu Waterfall',
        'Walk to Jogini Falls and visit Hadimba Temple',
        'River rafting along the Beas River'
      ]
    },
    {
      id: 'kashmir',
      name: 'Kashmir',
      country: 'India',
      region: 'Domestic',
      tag: 'Mountain & Heritage',
      startingPrice: 549,
      bestTime: 'March – October',
      durationRange: '5–7 Days',
      image: 'images/kashmir.jpg',
      shortDesc: 'Calm Dal Lake shikara rides, Mughal gardens, saffron fields, and snowy Gulmarg slopes.',
      fullDesc: 'Kashmir is known for scenic Himalayan lakes, floating flower markets, and green valleys. Experience a traditional wooden houseboat stay in Srinagar and take the Gulmarg Gondola cable car up to snow-covered ridges.',
      highlights: [
        'Shikara boat ride across Dal Lake and floating market',
        'Gulmarg Gondola cable car ride to Apharwat peak',
        'Pahalgam Lidder Valley walks and Betaab Valley tour',
        'Traditional Kashmiri meals and Mughal Gardens visit'
      ]
    },
    {
      id: 'jaipur',
      name: 'Jaipur',
      country: 'India',
      region: 'Domestic',
      tag: 'Culture & Heritage',
      startingPrice: 329,
      bestTime: 'October – March',
      durationRange: '3–4 Days',
      image: 'images/jaipur.jpg',
      shortDesc: 'Sandstone hill forts, historic palaces, local craft markets, and Rajasthani cuisine.',
      fullDesc: 'Known as the Pink City, Jaipur features Rajput forts, Jantar Mantar’s astronomical instruments, and busy textile bazaars. View the Hawa Mahal facade in morning light before visiting the courtyards of Amer Fort.',
      highlights: [
        'Heritage visit to Amer Fort, City Palace, and Hawa Mahal',
        'Evening city overlook from Nahargarh Fort',
        'Local street-food and craft market walk in Johari Bazaar',
        'Traditional Rajasthani dinner with cultural performances'
      ]
    },
    {
      id: 'kerala',
      name: 'Kerala',
      country: 'India',
      region: 'Domestic',
      tag: 'Nature & Backwaters',
      startingPrice: 469,
      bestTime: 'September – March',
      durationRange: '5–6 Days',
      image: 'images/kerala.jpg',
      shortDesc: 'Palm-lined backwater houseboats, Munnar tea plantations, and coastal heritage towns.',
      fullDesc: 'Travel through Kerala from misty green tea hills in Munnar to calm coconut-fringed canals in Alleppey aboard a traditional Kettuvallam houseboat, ending with historic streets in Fort Kochi.',
      highlights: [
        'Overnight houseboat cruise in the Alleppey backwaters',
        'Munnar tea estate trail and Eravikulam National Park visit',
        'Ayurvedic spa session and Fort Kochi heritage walk',
        'Evening Kathakali classical dance performance'
      ]
    },
    {
      id: 'bali',
      name: 'Bali',
      country: 'Indonesia',
      region: 'International',
      tag: 'Beach & Culture',
      startingPrice: 799,
      bestTime: 'April – October',
      durationRange: '5–7 Days',
      image: 'images/bali.jpg',
      shortDesc: 'Terraced green rice fields in Ubud, cliffside sea temples, and clear island beaches.',
      fullDesc: 'Bali combines lush inland hills with tropical coastlines. Visit Ubud’s rice terraces and temples, take a day trip to Nusa Penida’s coastal cliffs, and watch sunset from Uluwatu.',
      highlights: [
        'Tegalalang Rice Terraces and Sacred Monkey Forest tour',
        'Full-day Nusa Penida boat trip and Kelingking Beach visit',
        'Uluwatu Temple sunset dance and Jimbaran beach dinner',
        'Balinese spa visit and local cooking class'
      ]
    },
    {
      id: 'dubai',
      name: 'Dubai',
      country: 'UAE',
      region: 'International',
      tag: 'City & Desert',
      startingPrice: 899,
      bestTime: 'November – March',
      durationRange: '4–6 Days',
      image: 'images/dubai.jpg',
      shortDesc: 'Modern city skyscrapers, desert dune safaris, waterfront marinas, and traditional souks.',
      fullDesc: 'Dubai pairs modern landmarks with Arabian desert experiences. Visit the Burj Khalifa observation deck, cruise through Dubai Marina, explore historic Al Fahidi, and join an evening desert camp.',
      highlights: [
        'Burj Khalifa observation deck and Dubai Fountain show',
        '4x4 desert dune safari with camp dinner',
        'Dubai Marina boat cruise and Museum of the Future visit',
        'Abra boat ride across Dubai Creek and Gold Souk walk'
      ]
    },
    {
      id: 'switzerland',
      name: 'Switzerland',
      country: 'Switzerland',
      region: 'International',
      tag: 'Mountain & Scenic',
      startingPrice: 1699,
      bestTime: 'May – September',
      durationRange: '6–8 Days',
      image: 'images/switzerland.jpg',
      shortDesc: 'Scenic alpine train routes, snowy mountain peaks at Jungfraujoch, and lakeside towns.',
      fullDesc: 'Explore Lucerne, Interlaken, and surrounding alpine valleys by train and boat. Ride mountain railways past glacial lakes, ascend to Jungfraujoch, and walk through traditional Swiss villages.',
      highlights: [
        'Jungfraujoch mountain railway excursion',
        'Mt. Titlis cable car and Cliff Walk from Lucerne',
        'Lake Brienz boat trip and Lauterbrunnen waterfalls',
        'Swiss Travel Pass for trains, buses, and lake ferries'
      ]
    },
    {
      id: 'paris',
      name: 'Paris',
      country: 'France',
      region: 'International',
      tag: 'Culture & City',
      startingPrice: 1399,
      bestTime: 'April – October',
      durationRange: '5–6 Days',
      image: 'images/paris.jpg',
      shortDesc: 'Historic boulevards, the Eiffel Tower, famous art museums, and riverside cafes.',
      fullDesc: 'Walk along the Seine River, explore art collections at the Louvre, and visit classic neighborhoods like Montmartre. Paris offers iconic architecture, gardens, and historic landmarks.',
      highlights: [
        'Eiffel Tower visit and evening Seine River boat cruise',
        'Louvre Museum and Musée d’Orsay art tour',
        'Half-day Palace of Versailles gardens excursion',
        'Montmartre walking tour and local bakery visit'
      ]
    },
    {
      id: 'maldives',
      name: 'Maldives',
      country: 'Maldives',
      region: 'International',
      tag: 'Island & Beach',
      startingPrice: 1299,
      bestTime: 'November – April',
      durationRange: '4–6 Days',
      image: 'images/maldives.jpg',
      shortDesc: 'Island resorts, overwater villas, clear turquoise lagoons, and coral reef snorkeling.',
      fullDesc: 'Made up of coral atolls and sandy islands, the Maldives is ideal for calm lagoon swimming, reef snorkeling, and relaxing beachfront stays with boat transfers from Malé.',
      highlights: [
        'Beachfront or overwater villa stay with lagoon access',
        'Coral reef snorkeling excursion',
        'Evening boat cruise from the resort island',
        'Return speedboat or seaplane transfers from Malé'
      ]
    }
  ],

  packages: [
    {
      id: 'pkg-goa-escape',
      name: 'Goa Sun & Heritage Escape',
      destinationId: 'goa',
      destinationName: 'Goa',
      days: 4,
      nights: 3,
      price: 349,
      category: 'Beach',
      featured: true,
      image: 'images/goa.jpg',
      hotel: '4-Star Beach Resort, Candolim (Standard Room)',
      activities: ['Mandovi River Sunset Cruise', 'Old Goa & Fontainhas Walk', 'North Goa Beach Visit & Water Sports'],
      food: 'Daily breakfast + 1 Goan seafood dinner',
      transport: 'AC airport transfers & local sightseeing cab',
      description: 'A coastal trip combining Goa’s beaches and water sports with historic Old Goa landmarks.'
    },
    {
      id: 'pkg-manali-alpine',
      name: 'Himalayan Manali & Solang Adventure',
      destinationId: 'manali',
      destinationName: 'Manali',
      days: 5,
      nights: 4,
      price: 429,
      category: 'Adventure',
      featured: false,
      image: 'images/manali.jpg',
      hotel: 'Mountain Chalet Hotel, Old Manali',
      activities: ['Solang Valley Sightseeing & Snow Point', 'Atal Tunnel & Sissu Day Tour', 'Beas River Rafting & Hadimba Temple'],
      food: 'Daily breakfast and dinner (MAP plan)',
      transport: 'SUV transfers from Chandigarh/Bhuntar & local sightseeing',
      description: 'Mountain views, high-altitude passes, and valley excursions across Manali and Solang.'
    },
    {
      id: 'pkg-kashmir-paradise',
      name: 'Kashmir Crown & Dal Lake Retreat',
      destinationId: 'kashmir',
      destinationName: 'Kashmir',
      days: 6,
      nights: 5,
      price: 599,
      category: 'Scenic',
      featured: true,
      image: 'images/kashmir.jpg',
      hotel: '1 Night Dal Lake Houseboat + 4 Nights Mountain Hotels (Srinagar, Gulmarg & Pahalgam)',
      activities: ['Shikara Ride on Dal Lake', 'Gulmarg Gondola Phase 1 & 2', 'Betaab Valley & Mughal Gardens Tour'],
      food: 'Daily breakfast & dinner including local Kashmiri dishes',
      transport: 'Srinagar airport pickup/drop and private car for sightseeing',
      description: 'Visit Dal Lake, Gulmarg, and Pahalgam with a houseboat stay and mountain excursions.'
    },
    {
      id: 'pkg-jaipur-royal',
      name: 'Royal Jaipur Heritage Circuit',
      destinationId: 'jaipur',
      destinationName: 'Jaipur',
      days: 4,
      nights: 3,
      price: 329,
      category: 'Culture',
      featured: false,
      image: 'images/jaipur.jpg',
      hotel: 'Heritage Boutique Hotel, Civil Lines',
      activities: ['Amer Fort & Hawa Mahal Visit', 'City Palace & Jantar Mantar Tour', 'Johari Bazaar Walk'],
      food: 'Daily breakfast + 1 Rajasthani thali dinner',
      transport: 'AC sedan for airport/station transfers and city touring',
      description: 'Explore Jaipur’s historic forts, palaces, and local markets on a 4-day cultural trip.'
    },
    {
      id: 'pkg-kerala-backwaters',
      name: 'Kerala Tea Hills & Backwater Bliss',
      destinationId: 'kerala',
      destinationName: 'Kerala',
      days: 6,
      nights: 5,
      price: 529,
      category: 'Nature',
      featured: true,
      image: 'images/kerala.jpg',
      hotel: 'Munnar Hill Resort + Alleppey Houseboat + Kochi Hotel',
      activities: ['Overnight Alleppey Backwater Cruise', 'Munnar Tea Museum & Echo Point', 'Fort Kochi & Kathakali Show'],
      food: 'Daily breakfast + meals served aboard the houseboat',
      transport: 'AC car from Cochin Airport across Munnar, Alleppey & Kochi',
      description: 'Travel from Munnar’s tea hills to Alleppey’s backwaters and historic Fort Kochi.'
    },
    {
      id: 'pkg-bali-island',
      name: 'Bali Tropical Jungles & Nusa Penida',
      destinationId: 'bali',
      destinationName: 'Bali',
      days: 6,
      nights: 5,
      price: 849,
      category: 'Beach',
      featured: true,
      image: 'images/bali.jpg',
      hotel: '3 Nights Ubud Resort + 2 Nights Seminyak Beach Hotel',
      activities: ['Nusa Penida Fast-Boat Island Tour', 'Tegalalang Rice Terraces Visit', 'Uluwatu Temple Sunset & Dance Show'],
      food: 'Daily breakfast + 1 beachfront dinner in Jimbaran',
      transport: 'Airport transfers, local driver & island ferry tickets',
      description: 'See Bali’s rice terraces, coastal temples, and Nusa Penida beaches in one itinerary.'
    },
    {
      id: 'pkg-dubai-luxury',
      name: 'Dubai Skyline & Desert Safari Signature',
      destinationId: 'dubai',
      destinationName: 'Dubai',
      days: 5,
      nights: 4,
      price: 949,
      category: 'City',
      featured: true,
      image: 'images/dubai.jpg',
      hotel: '4-Star Hotel near Downtown Dubai',
      activities: ['Burj Khalifa 124th Floor Entry', '4x4 Desert Safari & Camp Dinner', 'Dubai Marina Boat Cruise & Dubai Frame'],
      food: 'Daily breakfast + Desert camp dinner & Marina cruise dinner',
      transport: 'DXB airport transfers & coach/SUV tour transfers',
      description: 'Combine modern Dubai landmarks, a Marina cruise, and an evening desert safari.'
    },
    {
      id: 'pkg-swiss-alps',
      name: 'Swiss Alps & Glacier Panorama',
      destinationId: 'switzerland',
      destinationName: 'Switzerland',
      days: 7,
      nights: 6,
      price: 1799,
      category: 'Scenic',
      featured: true,
      image: 'images/switzerland.jpg',
      hotel: '4-Star Hotels in Lucerne (3 Nights) & Interlaken (3 Nights)',
      activities: ['Jungfraujoch Mountain Excursion', 'Mt. Titlis Cable Car', 'Lake Lucerne Cruise & Rhine Falls'],
      food: 'Daily breakfast + 2 local alpine dinners',
      transport: '6-Day 2nd Class Swiss Travel Pass (trains, buses & boats) + Zurich transfers',
      description: 'Travel by Swiss mountain rail across Lucerne, Interlaken, glacial lakes, and alpine peaks.'
    },
    {
      id: 'pkg-paris-romance',
      name: 'Paris Classics & Versailles Escape',
      destinationId: 'paris',
      destinationName: 'Paris',
      days: 5,
      nights: 4,
      price: 1449,
      category: 'Culture',
      featured: false,
      image: 'images/paris.jpg',
      hotel: 'Boutique Hotel in Central Paris',
      activities: ['Eiffel Tower & Seine River Cruise', 'Louvre Museum Entry', 'Palace of Versailles & Montmartre Walk'],
      food: 'Daily breakfast + 1 Seine River evening dinner',
      transport: 'Airport transfers + 4-day Paris Metro & RER pass',
      description: 'Visit Paris museums, historic neighborhoods, the Seine River, and Versailles gardens.'
    },
    {
      id: 'pkg-maldives-overwater',
      name: 'Maldives Overwater Lagoon Sanctuary',
      destinationId: 'maldives',
      destinationName: 'Maldives',
      days: 5,
      nights: 4,
      price: 1399,
      category: 'Island',
      featured: false,
      image: 'images/maldives.jpg',
      hotel: 'Overwater Lagoon Villa with Sun Deck',
      activities: ['Coral Reef Snorkeling Trip', 'Evening Boat Cruise', 'Kayak & Paddleboard Access'],
      food: 'Full-board meals (breakfast, lunch & dinner)',
      transport: 'Return speedboat or seaplane transfers from Malé Airport',
      description: 'Relax at an island resort with clear lagoon access and guided snorkeling.'
    },
    {
      id: 'pkg-bali-honeymoon',
      name: 'Bali Wellness & Private Pool Villa',
      destinationId: 'bali',
      destinationName: 'Bali',
      days: 5,
      nights: 4,
      price: 989,
      category: 'Wellness',
      featured: false,
      image: 'images/bali.jpg',
      hotel: 'Private Pool Villa in Ubud & Nusa Dua',
      activities: ['Balinese Spa Session', 'Tirta Empul Temple & Waterfall Visit', 'Sunset Beach Visit'],
      food: 'Daily breakfast + 1 4-course dinner',
      transport: 'Private car with driver for airport and sightseeing transfers',
      description: 'A slower-paced Bali itinerary focused on spas, temples, and quiet villa stays.'
    },
    {
      id: 'pkg-swiss-grand',
      name: 'Grand Swiss & Paris Rail Explorer',
      destinationId: 'switzerland',
      destinationName: 'Switzerland',
      days: 8,
      nights: 7,
      price: 2199,
      category: 'Scenic',
      featured: false,
      image: 'images/switzerland.jpg',
      hotel: '4-Star Hotels in Paris (3N), Lucerne (2N) & Zermatt (2N)',
      activities: ['High-Speed Rail Paris–Switzerland', 'Matterhorn Glacier Paradise', 'Eiffel Tower & Seine Cruise'],
      food: 'Daily breakfast + 3 evening dinners',
      transport: 'High-speed rail tickets, Swiss Travel Pass & station transfers',
      description: 'Pair Paris sightseeing with Swiss alpine rail travel across Lucerne and Zermatt.'
    }
  ],

  testimonials: [
    {
      name: 'Ananya Verma',
      trip: 'Sample Review • Kashmir 6D/5N Package',
      quote: 'The Srinagar houseboat stay and Gulmarg itinerary made planning a multi-day family trip easy to follow.'
    },
    {
      name: 'Daniel Brooks',
      trip: 'Sample Review • Bali 6D/5N Package',
      quote: 'Clear per-person pricing, hotel details, and included Nusa Penida transfers made comparing packages simple.'
    },
    {
      name: 'Meera Nair',
      trip: 'Sample Review • Maldives 5D/4N Package',
      quote: 'Having resort meals, island transfers, and snorkeling activities listed upfront helped us estimate the full trip cost.'
    }
  ],

  faqs: [
    {
      category: 'Booking & Pricing',
      q: 'What is included in a WanderWise tour package?',
      a: 'Each sample package lists hotel details, meal plan, planned sightseeing activities, and local transportation. Airfare is not included unless specifically mentioned.'
    },
    {
      category: 'Booking & Pricing',
      q: 'How do I receive a booking reference number?',
      a: 'After submitting the booking form, the app generates a sample booking reference (e.g., WW-2026-XXXX) and saves your reservation in LocalStorage so you can view it on My Bookings.'
    },
    {
      category: 'Changes & Cancellations',
      q: 'Can I cancel a booking in this demo?',
      a: 'Yes. You can cancel any sample booking directly from the My Bookings page at any time to test reservation management.'
    },
    {
      category: 'Project Scope',
      q: 'Are the tours, hotels, and prices on this site connected to a live booking engine?',
      a: 'No. WanderWise is a student frontend prototype using sample travel data to demonstrate destination browsing, package filtering, cost calculation, and LocalStorage persistence.'
    },
    {
      category: 'Account & Prototype Notice',
      q: 'How does user login and data storage work in this prototype?',
      a: 'This web application runs entirely in your browser using LocalStorage for demo user accounts, saved favourites, and bookings. A production deployment requires an encrypted backend server and database.'
    },
    {
      category: 'Custom Trips',
      q: 'Can I change the number of travellers before booking?',
      a: 'Yes. On the booking page, changing the number of travellers dynamically recalculates the subtotal, estimated 5% fee, and total cost.'
    }
  ]
};

/**
 * Currency formatter (USD)
 */
function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
}
