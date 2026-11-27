/**
 * WanderWise — Travel Catalog Data
 * Contains destinations, tour packages, testimonials, and FAQs.
 */

const WANDERWISE_DATA = {
  destinations: [
    {
      id: 'goa',
      name: 'Goa',
      country: 'India',
      region: 'Domestic',
      tag: 'Beach & Nightlife',
      startingPrice: 349,
      rating: 4.8,
      reviews: 412,
      bestTime: 'November – February',
      durationRange: '3–5 Days',
      image: 'images/goa.jpg',
      shortDesc: 'Sun-drenched golden shores, Portuguese heritage quarters, and breezy palm-fringed coastal shacks.',
      fullDesc: 'Goa blends laid-back coastal charm with centuries-old Indo-Portuguese architecture. Spend mornings kayaking through peaceful mangrove backwaters, afternoons unwinding along Palolem and Baga sands, and evenings enjoying spice-infused Goan seafood under starlit skies.',
      highlights: [
        'Sunset cruise along the Mandovi River with live folk music',
        'UNESCO-listed Basilica of Bom Jesus & Fontainhas Latin Quarter walk',
        'Water sports at Calangute & dolphin-spotting off Sinquerim',
        'Dudhsagar Falls jeep safari and organic spice plantation tour'
      ]
    },
    {
      id: 'manali',
      name: 'Manali',
      country: 'India',
      region: 'Domestic',
      tag: 'Mountain & Adventure',
      startingPrice: 399,
      rating: 4.8,
      reviews: 368,
      bestTime: 'October – June',
      durationRange: '4–6 Days',
      image: 'images/manali.jpg',
      shortDesc: 'Snow-dusted Himalayan peaks, pine-scented valleys, river rafting, and cozy wooden mountain chalets.',
      fullDesc: 'Nestled in the Kullu Valley, Manali is a year-round alpine escape offering thrilling adventure and tranquil cedar forests. Drive through the dramatic Atal Tunnel to Sissu, paraglide over Solang Valley, and sip hot spiced chai in Old Manali’s artisan cafes.',
      highlights: [
        'Solang Valley paragliding, ATV rides, and winter snow activities',
        'Scenic drive through Atal Tunnel to Lahaul & Sissu Waterfall',
        'Guided trek through Jogini Falls and ancient Hadimba Temple',
        'White-water river rafting along the crystal Beas River'
      ]
    },
    {
      id: 'kashmir',
      name: 'Kashmir',
      country: 'India',
      region: 'Domestic',
      tag: 'Mountain & Heritage',
      startingPrice: 549,
      rating: 4.9,
      reviews: 524,
      bestTime: 'March – October',
      durationRange: '5–7 Days',
      image: 'images/kashmir.jpg',
      shortDesc: 'Glassy Dal Lake shikara rides, saffron meadows, Mughal gardens, and snow-crowned Gulmarg ridges.',
      fullDesc: 'Often celebrated as Paradise on Earth, Kashmir enchants travelers with mirrored Himalayan lakes, floating flower markets, and cedar-lined valleys. Stay aboard a handcrafted cedar houseboat in Srinagar and ride the famous Gulmarg Gondola above alpine clouds.',
      highlights: [
        'Golden-hour Shikara glide across Dal Lake and floating vegetable market',
        'Gulmarg Gondola cable car ride to Apharwat snow peak',
        'Pahalgam Lidder Valley riverside walks and Betaab Valley tour',
        'Traditional Kashmiri Wazwan dining and Mughal Gardens stroll'
      ]
    },
    {
      id: 'jaipur',
      name: 'Jaipur',
      country: 'India',
      region: 'Domestic',
      tag: 'Culture & Heritage',
      startingPrice: 329,
      rating: 4.7,
      reviews: 289,
      bestTime: 'October – March',
      durationRange: '3–4 Days',
      image: 'images/jaipur.jpg',
      shortDesc: 'Majestic sandstone forts, royal palaces, vibrant bazaars, and warm Rajasthani hospitality.',
      fullDesc: 'India’s iconic Pink City captivates with grand Rajput architecture, astronomical marvels at Jantar Mantar, and kaleidoscope textile markets. Watch sunrise cast a rosy glow over Hawa Mahal before ascending the ramparts of Amer Fort.',
      highlights: [
        'Private heritage tour of Amer Fort, City Palace, and Hawa Mahal',
        'Sunset panoramic viewpoint from Nahargarh Fort',
        'Guided street-food and jewelry bazaar walk in Johari Bazaar',
        'Traditional Rajasthani cultural dinner with folk performances'
      ]
    },
    {
      id: 'kerala',
      name: 'Kerala',
      country: 'India',
      region: 'Domestic',
      tag: 'Nature & Wellness',
      startingPrice: 469,
      rating: 4.9,
      reviews: 445,
      bestTime: 'September – March',
      durationRange: '5–6 Days',
      image: 'images/kerala.jpg',
      shortDesc: 'Emerald backwater houseboats, misty Munnar tea estates, and rejuvenating Ayurvedic wellness.',
      fullDesc: 'Discover God’s Own Country as you drift through serene coconut-lined canals on a private Kettuvallam houseboat, wander rolling emerald tea hills in Munnar, and spot exotic wildlife across Periyar’s lush spice reserves.',
      highlights: [
        'Overnight private luxury houseboat cruise in Alleppey backwaters',
        'Munnar tea plantation trail & Eravikulam National Park visit',
        'Authentic Ayurvedic wellness massage and Fort Kochi heritage walk',
        'Kathakali classical dance performance in the evening'
      ]
    },
    {
      id: 'bali',
      name: 'Bali',
      country: 'Indonesia',
      region: 'International',
      tag: 'Beach & Wellness',
      startingPrice: 799,
      rating: 4.9,
      reviews: 618,
      bestTime: 'April – October',
      durationRange: '5–7 Days',
      image: 'images/bali.jpg',
      shortDesc: 'Terraced emerald jungles in Ubud, cliffside sea temples, and turquoise island reefs.',
      fullDesc: 'Bali offers an effortless balance of spiritual serenity and tropical adventure. Wake up to misty Ubud rice paddies, snorkel alongside manta rays off Nusa Penida, and watch unforgettable sunsets from Uluwatu’s dramatic limestone cliffs.',
      highlights: [
        'Tegalalang Rice Terraces swing and Sacred Monkey Forest tour',
        'Full-day Nusa Penida island speedboat & Kelingking Beach excursion',
        'Uluwatu Temple sunset Kecak fire dance & Jimbaran seafood dinner',
        'Balinese spa ritual and traditional cooking workshop'
      ]
    },
    {
      id: 'dubai',
      name: 'Dubai',
      country: 'UAE',
      region: 'International',
      tag: 'Luxury & City',
      startingPrice: 899,
      rating: 4.8,
      reviews: 579,
      bestTime: 'November – March',
      durationRange: '4–6 Days',
      image: 'images/dubai.jpg',
      shortDesc: 'Futuristic skyline marvels, golden desert dune safaris, luxury marinas, and world-class dining.',
      fullDesc: 'Where ultra-modern engineering meets Arabian desert heritage, Dubai dazzles at every turn. Ascend the Burj Khalifa observation deck, cruise past glowing skyscrapers in Dubai Marina, and dine beneath the stars at a Bedouin desert camp.',
      highlights: [
        'Burj Khalifa At The Top (124th/125th floor) & Dubai Fountain show',
        '4x4 Red Dunes desert safari with BBQ dinner and Tanoura show',
        'Dubai Marina luxury yacht cruise & Museum of the Future entry',
        'Old Dubai Abra boat ride across the Creek & Gold Souk visit'
      ]
    },
    {
      id: 'switzerland',
      name: 'Switzerland',
      country: 'Switzerland',
      region: 'International',
      tag: 'Mountain & Scenic',
      startingPrice: 1699,
      rating: 4.9,
      reviews: 391,
      bestTime: 'May – September',
      durationRange: '6–8 Days',
      image: 'images/switzerland.jpg',
      shortDesc: 'Panoramic alpine rail journeys, glacial peaks at Jungfraujoch, and storybook lakeside towns.',
      fullDesc: 'Experience postcard perfection across Lucerne, Interlaken, and Zermatt. Ride panoramic glass-domed Swiss trains past turquoise glacial lakes, ascend to Europe’s highest railway station, and savor artisanal Swiss chocolate in alpine villages.',
      highlights: [
        'Jungfraujoch – Top of Europe cogwheel train excursion',
        'Mt. Titlis Rotair revolving cable car & Cliff Walk from Lucerne',
        'Scenic Lake Brienz cruise and Lauterbrunnen Valley waterfalls',
        'Swiss Travel Pass included for seamless regional rail travel'
      ]
    },
    {
      id: 'paris',
      name: 'Paris',
      country: 'France',
      region: 'International',
      tag: 'Culture & Romance',
      startingPrice: 1399,
      rating: 4.8,
      reviews: 486,
      bestTime: 'April – October',
      durationRange: '5–6 Days',
      image: 'images/paris.jpg',
      shortDesc: 'Iconic boulevards, the sparkling Eiffel Tower, world-renowned art museums, and riverside bistros.',
      fullDesc: 'Stroll along sunlit Seine embankments, admire masterpieces at the Louvre, and sip espresso in Montmartre’s cobblestone squares. Paris rewards curious travelers with timeless elegance, couture avenues, and Michelin-grade patisseries.',
      highlights: [
        'Eiffel Tower summit access & evening illuminated Seine River cruise',
        'Skip-the-line guided Louvre Museum & Musée d’Orsay art tour',
        'Half-day Palace of Versailles royal gardens excursion',
        'Montmartre artisan walking tour and French bakery tasting'
      ]
    },
    {
      id: 'maldives',
      name: 'Maldives',
      country: 'Maldives',
      region: 'International',
      tag: 'Luxury & Island',
      startingPrice: 1299,
      rating: 4.9,
      reviews: 534,
      bestTime: 'November – April',
      durationRange: '4–6 Days',
      image: 'images/maldives.jpg',
      shortDesc: 'Private overwater villas suspended above luminous turquoise lagoons and coral reefs.',
      fullDesc: 'Escape to an archipelago of powder-white sandbanks and calm sapphire waters. Step straight from your overwater deck into vibrant coral gardens, enjoy sunset dolphin cruises, and indulge in candlelit beachfront dining.',
      highlights: [
        'Overwater or beachfront villa stay with private lagoon access',
        'Guided house-reef snorkeling with sea turtles and tropical rays',
        'Sunset Dhoni dolphin cruise & floating breakfast experience',
        'Speedboat or seaplane island transfers from Malé included'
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
      rating: 4.8,
      category: 'Beach',
      featured: true,
      image: 'images/goa.jpg',
      hotel: '4-Star Seashell Beach Resort, Candolim (Ocean-View Room)',
      activities: ['Mandovi River Sunset Cruise', 'Old Goa & Fontainhas Guided Walk', 'North Goa Beach Hopping & Water Sports'],
      food: 'Daily buffet breakfast + 1 authentic Goan coastal seafood dinner',
      transport: 'Private AC airport transfers & chauffeur-driven sightseeing cab',
      description: 'An effortless coastal getaway pairing golden sands and thrilling water sports with Old Goa’s rich heritage.'
    },
    {
      id: 'pkg-manali-alpine',
      name: 'Himalayan Manali & Solang Adventure',
      destinationId: 'manali',
      destinationName: 'Manali',
      days: 5,
      nights: 4,
      price: 429,
      rating: 4.8,
      category: 'Adventure',
      featured: false,
      image: 'images/manali.jpg',
      hotel: 'Boutique Cedarwood Mountain Chalet, Old Manali',
      activities: ['Solang Valley Paragliding & Snow Point', 'Atal Tunnel & Sissu Day Tour', 'Beas River Rafting & Hadimba Temple'],
      food: 'Daily hearty mountain breakfast and homestyle dinner (MAP plan)',
      transport: 'Private SUV from Chandigarh/Bhuntar & all local valley transfers',
      description: 'Crisp mountain air, high-altitude passes, and adrenaline-packed valley adventures in the heart of Himachal.'
    },
    {
      id: 'pkg-kashmir-paradise',
      name: 'Kashmir Crown & Dal Lake Retreat',
      destinationId: 'kashmir',
      destinationName: 'Kashmir',
      days: 6,
      nights: 5,
      price: 599,
      rating: 4.9,
      category: 'Scenic',
      featured: true,
      image: 'images/kashmir.jpg',
      hotel: '1 Night Heritage Dal Lake Houseboat + 4 Nights 4-Star Alpine Resorts (Srinagar, Gulmarg & Pahalgam)',
      activities: ['Sunset Shikara Ride on Dal Lake', 'Gulmarg Gondola Phase 1 & 2', 'Betaab Valley & Mughal Gardens Tour'],
      food: 'Daily breakfast & dinner including traditional Kashmiri Kahwa welcome and Wazwan feast',
      transport: 'Srinagar airport pickup/drop and private Innova Crysta throughout the trip',
      description: 'Glide across mirrored Himalayan waters and explore snow-kissed meadows across Srinagar, Gulmarg, and Pahalgam.'
    },
    {
      id: 'pkg-jaipur-royal',
      name: 'Royal Jaipur Heritage Circuit',
      destinationId: 'jaipur',
      destinationName: 'Jaipur',
      days: 4,
      nights: 3,
      price: 329,
      rating: 4.7,
      category: 'Culture',
      featured: false,
      image: 'images/jaipur.jpg',
      hotel: '4-Star Heritage Haveli Boutique Hotel, Civil Lines',
      activities: ['Amer Fort Jeep Ascent & Hawa Mahal', 'City Palace & Jantar Mantar Tour', 'Johari Bazaar Culinary Walk'],
      food: 'Daily breakfast + royal Rajasthani thali dinner with live folk music',
      transport: 'Private AC sedan for station/airport transfers and full-day city touring',
      description: 'Step into Rajasthan’s regal past with private palace tours, sunset fort panoramas, and colorful artisan markets.'
    },
    {
      id: 'pkg-kerala-backwaters',
      name: 'Kerala Tea Hills & Backwater Bliss',
      destinationId: 'kerala',
      destinationName: 'Kerala',
      days: 6,
      nights: 5,
      price: 529,
      rating: 4.9,
      category: 'Wellness',
      featured: true,
      image: 'images/kerala.jpg',
      hotel: 'Munnar Misty Hills Resort + Private Luxury Alleppey Houseboat + Kochi Waterfront Stay',
      activities: ['Overnight Alleppey Backwater Cruise', 'Munnar Tea Museum & Echo Point', 'Fort Kochi Chinese Fishing Nets & Kathakali Show'],
      food: 'Daily breakfast + all freshly prepared Kerala meals aboard the houseboat',
      transport: 'Private AC chauffeur vehicle from Cochin Airport across Munnar, Alleppey & Kochi',
      description: 'A deeply restorative journey from mist-draped tea plantations to calm palm-fringed canals.'
    },
    {
      id: 'pkg-bali-island',
      name: 'Bali Tropical Jungles & Nusa Penida',
      destinationId: 'bali',
      destinationName: 'Bali',
      days: 6,
      nights: 5,
      price: 849,
      rating: 4.9,
      category: 'Beach',
      featured: true,
      image: 'images/bali.jpg',
      hotel: '3 Nights Ubud Jungle Pool Resort + 2 Nights Seminyak Beachfront Hotel',
      activities: ['Nusa Penida Fast-Boat Island Tour', 'Tegalalang Rice Terraces & Jungle Swing', 'Uluwatu Cliff Sunset & Kecak Fire Dance'],
      food: 'Daily tropical breakfast + 1 floating breakfast & Jimbaran beachfront dinner',
      transport: 'Ngurah Rai airport VIP transfers, private English-speaking driver & island ferry tickets',
      description: 'Immerse yourself in Bali’s iconic rice terraces, sacred sea temples, and dramatic turquoise coastlines.'
    },
    {
      id: 'pkg-dubai-luxury',
      name: 'Dubai Skyline & Desert Safari Signature',
      destinationId: 'dubai',
      destinationName: 'Dubai',
      days: 5,
      nights: 4,
      price: 949,
      rating: 4.8,
      category: 'Luxury',
      featured: true,
      image: 'images/dubai.jpg',
      hotel: '4-Star Deluxe Hotel near Downtown Dubai & Sheikh Zayed Road',
      activities: ['Burj Khalifa 124th Floor Entry', 'Premium 4x4 Desert Safari & Camp Show', 'Dubai Marina Dhow Dinner Cruise & Frame Visit'],
      food: 'Daily international buffet breakfast + Desert BBQ dinner & Marina cruise dinner',
      transport: 'DXB airport private pickup/drop & air-conditioned coach/SUV tour transfers',
      description: 'From towering glass skyscrapers to golden desert dunes, enjoy Dubai’s finest architectural and cultural wonders.'
    },
    {
      id: 'pkg-swiss-alps',
      name: 'Swiss Alps & Glacier Panorama',
      destinationId: 'switzerland',
      destinationName: 'Switzerland',
      days: 7,
      nights: 6,
      price: 1799,
      rating: 4.9,
      category: 'Scenic',
      featured: true,
      image: 'images/switzerland.jpg',
      hotel: '4-Star Alpine Hotels in Lucerne (3 Nights) & Interlaken (3 Nights)',
      activities: ['Jungfraujoch – Top of Europe Excursion', 'Mt. Titlis Revolving Cable Car', 'Lake Lucerne Cruise & Rhine Falls Visit'],
      food: 'Daily Swiss continental breakfast + 2 regional fondue and alpine dinners',
      transport: '6-Day 2nd Class Swiss Travel Pass (unlimited trains, buses & lake boats) + Zurich transfers',
      description: 'Ride Switzerland’s legendary mountain railways across glacial peaks, emerald lakes, and charming chalet towns.'
    },
    {
      id: 'pkg-paris-romance',
      name: 'Paris Classics & Versailles Escape',
      destinationId: 'paris',
      destinationName: 'Paris',
      days: 5,
      nights: 4,
      price: 1449,
      rating: 4.8,
      category: 'Culture',
      featured: false,
      image: 'images/paris.jpg',
      hotel: '4-Star Parisian Boutique Hotel near Champs-Élysées / Opera District',
      activities: ['Eiffel Tower Summit & Seine River Cruise', 'Skip-the-Line Louvre Museum Tour', 'Palace of Versailles & Montmartre Walk'],
      food: 'Daily French croissant & café breakfast + 1 Seine River evening bistro dinner',
      transport: 'CDG/Orly private airport transfers + 4-day Paris Visite Metro & RER pass',
      description: 'Fall in love with Paris through curated museum entries, sparkling river cruises, and royal palace gardens.'
    },
    {
      id: 'pkg-maldives-overwater',
      name: 'Maldives Overwater Lagoon Sanctuary',
      destinationId: 'maldives',
      destinationName: 'Maldives',
      days: 5,
      nights: 4,
      price: 1399,
      rating: 4.9,
      category: 'Luxury',
      featured: false,
      image: 'images/maldives.jpg',
      hotel: '5-Star Overwater Lagoon Villa with Private Sun Deck & Ocean Ladder',
      activities: ['Guided Coral Reef Snorkeling Safari', 'Sunset Dolphin Cruise', 'Complimentary Kayak & Paddleboard Use'],
      food: 'Full-board All-Inclusive gourmet dining (breakfast, lunch, dinner & selected beverages)',
      transport: 'Return speedboat or scenic seaplane transfers from Velana International Airport (Malé)',
      description: 'Unwind in total tropical serenity with crystal-clear reef waters right beneath your private overwater villa.'
    },
    {
      id: 'pkg-bali-honeymoon',
      name: 'Bali Wellness & Private Pool Villa',
      destinationId: 'bali',
      destinationName: 'Bali',
      days: 5,
      nights: 4,
      price: 989,
      rating: 4.9,
      category: 'Wellness',
      featured: false,
      image: 'images/bali.jpg',
      hotel: '5-Star Private One-Bedroom Pool Villa in Ubud & Nusa Dua',
      activities: ['Couple’s 90-Minute Balinese Aromatherapy Spa', 'Tirta Empul Water Purification & Waterfall Hike', 'Private Sunset Beach Cabana'],
      food: 'Daily in-villa floating breakfast + 1 candlelit 4-course garden dinner',
      transport: 'Private luxury MPV with dedicated chauffeur throughout the itinerary',
      description: 'Designed for couples and wellness seekers craving private plunge pools, healing spas, and tranquil rice valleys.'
    },
    {
      id: 'pkg-swiss-grand',
      name: 'Grand Swiss & Paris Rail Explorer',
      destinationId: 'switzerland',
      destinationName: 'Switzerland',
      days: 8,
      nights: 7,
      price: 2199,
      rating: 4.9,
      category: 'Luxury',
      featured: false,
      image: 'images/switzerland.jpg',
      hotel: '4-Star Superior Hotels in Paris (3N), Lucerne (2N) & Zermatt (2N)',
      activities: ['TGV Lyria High-Speed Rail Paris–Switzerland', 'Matterhorn Glacier Paradise', 'Eiffel Tower & Seine Cruise'],
      food: 'Daily buffet breakfast + 3 curated European dinners',
      transport: 'High-speed TGV rail tickets, Swiss Travel Pass & private city station transfers',
      description: 'Combine Parisian elegance with dramatic Swiss alpine peaks in one seamless high-speed European rail holiday.'
    }
  ],

  testimonials: [
    {
      name: 'Aarav Mehta',
      trip: 'Kashmir Crown & Dal Lake Retreat',
      rating: 5,
      quote: 'Every transfer, houseboat stay, and Gulmarg Gondola ticket was organized down to the minute. WanderWise made our family trip genuinely stress-free from landing to departure.'
    },
    {
      name: 'Sophia Bennett',
      trip: 'Bali Tropical Jungles & Nusa Penida',
      rating: 5,
      quote: 'Our private driver in Ubud knew the quietest sunrise spots and best local warungs. The pricing was transparent with zero surprise fees.'
    },
    {
      name: 'Rohan & Priya Nair',
      trip: 'Maldives Overwater Lagoon Sanctuary',
      rating: 5,
      quote: 'Booking our honeymoon through WanderWise was effortless. The overwater villa upgrade and floating breakfast exceeded every expectation.'
    }
  ],

  faqs: [
    {
      category: 'Booking & Pricing',
      q: 'What is included in a WanderWise tour package?',
      a: 'Every WanderWise package clearly lists accommodation tier, daily meal plan, guided sightseeing activities, and ground/island transportation. International or domestic airfare can be added separately unless specifically stated.'
    },
    {
      category: 'Booking & Pricing',
      q: 'How do I receive my booking confirmation and reference number?',
      a: 'Immediately after completing the booking form, WanderWise generates a unique booking reference (e.g., WW-2026-XXXX) and stores your itinerary in My Bookings so you can view or manage it anytime.'
    },
    {
      category: 'Changes & Cancellations',
      q: 'Can I cancel or modify a confirmed booking?',
      a: 'Yes! You can cancel any upcoming trip directly from the My Bookings page. Free cancellation is available up to 14 days before the travel date on standard packages.'
    },
    {
      category: 'Travel & Safety',
      q: 'Are airport transfers and local guides verified?',
      a: 'All WanderWise chauffeurs, resort partners, and licensed local guides undergo strict quality and safety checks, backed by 24/7 traveler assistance during your trip.'
    },
    {
      category: 'Account & Prototype Notice',
      q: 'How does user login and data storage work in this prototype?',
      a: 'This web application runs entirely in your browser using LocalStorage for demo user accounts, saved favourites, and bookings. A production deployment would connect to an encrypted backend server and payment gateway.'
    },
    {
      category: 'Custom Trips',
      q: 'Can I customize the number of travelers or request special dietary meals?',
      a: 'Absolutely. You can adjust the traveler count dynamically on the booking page to see live total pricing, and mention dietary or room preferences in the booking notes or Contact Us form.'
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
