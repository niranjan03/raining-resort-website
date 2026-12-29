export const CURRENT_YEAR = new Date().getFullYear();
export const DEFAULT_CHECK_IN = new Date().toISOString().split("T")[0];
export const DEFAULT_CHECK_OUT = new Date(Date.now() + 86400000)
  .toISOString()
  .split("T")[0];

export const contactInfo = {
  brandName: "Raining Resort",
  tagline: "Stay Where the Rain Meets Luxury",
  locationShort: "Igatpuri, Maharashtra",
  address:
    "Gut No. 89, Village Balayduri, 500 metres before Ghoti toll naka, Mumbai–Nashik Highway (NH-3), Igatpuri 422402",
  phones: [
    { label: "Reservations", display: "+91 98211 20232", href: "tel:+919821120232" },
    { label: "Concierge", display: "+91 80100 10572", href: "tel:+918010010572" },
  ],
  email: "Rainingresort@gmail.com",
  deskHours: "Daily, 07:00 AM – 10:00 PM IST",
  checkIn: "2:00 PM",
  checkOut: "11:00 AM",
  coordinates: "19.6952° N, 73.5625° E",
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=73.5100%2C19.6600%2C73.6100%2C19.7300&layer=mapnik&marker=19.6952%2C73.5625",
  mapLinkUrl: "https://maps.google.com/?q=Ghoti+Toll+Naka+Igatpuri+Maharashtra",
  social: [
    { name: "Instagram", href: "#contact" },
    { name: "Facebook", href: "#contact" },
    { name: "YouTube", href: "#contact" },
  ],
};

export const heroImages = {
  emerald:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85",
  royal:
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1800&q=85",
  ivory:
    "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1400&q=85",
  obsidian:
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1800&q=85",
};

export const roomCategories = [
  "All",
  "Luxury Suites",
  "Rainforest Rooms",
  "Family Rooms",
];

export const rooms = [
  {
    id: "canopy-glass-suite",
    name: "Canopy Glass Suite",
    category: "Luxury Suites",
    rate: "₹18,500",
    rateNote: "/ night",
    capacity: "2 Guests",
    size: "680 sq ft",
    bed: "King Bed",
    view: "Misty Valley & Forest",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Floor-to-ceiling acoustic glass walls opening onto a private rain-sheltered cedar deck with deep soaking tub.",
    amenities: ["Private Plunge Deck", "Rain Shower", "Butler Service", "Breakfast Included"],
  },
  {
    id: "mist-pool-villa",
    name: "Mist Infinity Pool Suite",
    category: "Luxury Suites",
    rate: "₹26,000",
    rateNote: "/ night",
    capacity: "2–3 Guests",
    size: "1,040 sq ft",
    bed: "King Bed + Daybed",
    view: "Sahyadri Ridge",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Signature standalone sanctuary with a heated private lap pool, sunken living lounge, and artisanal brass bath fixtures.",
    amenities: ["Heated Pool", "Sunken Lounge", "24/7 Butler", "Evening Tea Ritual"],
  },
  {
    id: "emerald-rainforest-room",
    name: "Emerald Rainforest Room",
    category: "Rainforest Rooms",
    rate: "₹12,500",
    rateNote: "/ night",
    capacity: "2 Guests",
    size: "460 sq ft",
    bed: "King or Twin Bed",
    view: "Canopy Garden",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Warm teak interiors framed by lush monsoon foliage, organic linen bedding, and a tranquil sit-out balcony.",
    amenities: ["Covered Balcony", "Monsoon Shower", "High-Speed Wi-Fi", "Artisanal Tea Bar"],
  },
  {
    id: "monsoon-veranda-room",
    name: "Monsoon Veranda Room",
    category: "Rainforest Rooms",
    rate: "₹14,200",
    rateNote: "/ night",
    capacity: "2–3 Guests",
    size: "520 sq ft",
    bed: "King Bed",
    view: "Waterfall Gorge",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Elevated timber-deck suite crafted for slow mornings listening to seasonal cascades across the green ravine.",
    amenities: ["Extended Veranda", "Soaking Tub", "Mini Bar", "Smart Climate"],
  },
  {
    id: "ridge-family-suite",
    name: "Ridge Duplex Family Room",
    category: "Family Rooms",
    rate: "₹22,000",
    rateNote: "/ night",
    capacity: "Up to 4 Guests",
    size: "920 sq ft",
    bed: "King + Mezzanine Twin",
    view: "Pool & Courtyard",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Thoughtfully proportioned duplex living designed for families, uniting shared lounge warmth with restful privacy.",
    amenities: ["Split-Level Layout", "Kids Welcome Kit", "Dining Nook", "Heated Deck"],
  },
  {
    id: "grand-estate-residence",
    name: "Sahyadri Family Residence",
    category: "Family Rooms",
    rate: "₹31,500",
    rateNote: "/ night",
    capacity: "Up to 6 Guests",
    size: "1,480 sq ft",
    bed: "2 King Bedrooms",
    view: "360° Hill Panorama",
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Expansive two-bedroom retreat with a private fireplace lounge, wrap-around monsoon terrace, and dedicated host.",
    amenities: ["Two Bedrooms", "Fireplace Lounge", "Private Terrace", "All-Day Dining"],
  },
];

export const mealPlans = [
  {
    id: "room-only",
    name: "Room Only",
    description: "Flexible luxury stay with à la carte dining ordered at your leisure.",
    badge: "EP Plan",
  },
  {
    id: "with-breakfast",
    name: "With Breakfast",
    description: "Start misty mornings with our chef-curated Sahyadri & continental spread.",
    badge: "CP Plan",
  },
  {
    id: "breakfast-dinner",
    name: "Breakfast & Dinner",
    description: "Ideal for guests exploring Igatpuri trails, dams, and hill vistas by day.",
    badge: "MAP Plan",
  },
  {
    id: "all-meals",
    name: "All Meals Inclusive",
    description: "Breakfast, farm-to-table lunch, evening monsoon chai, and candlelit dinner.",
    badge: "AP Plan",
  },
];

export const aboutStories = [
  {
    id: "nature",
    eyebrow: "Living Landscape",
    title: "Crafted around 18 acres of untouched Sahyadri cloud-forest.",
    description:
      "Set gracefully along the Mumbai–Nashik corridor, just 500 metres before Ghoti toll naka, Raining Resort honours the rhythm of the monsoon. Native stone pathways, rainwater-fed lily ponds, and sheltered cedar verandahs let you breathe in the rain without ever sacrificing stillness or comfort.",
    highlights: ["100% Rainwater Harvested", "Zero-Glare Night Lighting", "Private Nature Trails"],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    alt: "Architectural glass sanctuary surrounded by deep green trees",
  },
  {
    id: "hospitality",
    eyebrow: "Wellness, Dining & Warmth",
    title: "Slow hospitality tailored for families, couples, and celebrations.",
    description:
      "Whether arriving for an intimate weekend spa escape, a multi-generational retreat, or a rain-lit destination wedding in our Glass Pavilion, every detail is choreographed with quiet precision — from heated infinity waters and holistic therapies to seasonal local gastronomy.",
    highlights: ["Dedicated Personal Concierge", "Flexible Meal Plans", "Weatherproof Event Pavilions"],
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80",
    alt: "Warm illuminated luxury resort courtyard and swimming pool at dusk",
  },
];

export const facilitiesAndExperiences = [
  {
    id: "spa-wellness",
    title: "Spa & Holistic Wellness",
    category: "Wellness",
    duration: "60–120 min",
    icon: "flower",
    description:
      "Signature Ayurvedic abhyanga rituals, cedarwood steam chambers, and warm Himalayan singing-bowl sound baths.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "rainforest-walks",
    title: "Guided Rainforest Walks",
    category: "Nature",
    duration: "2 hrs",
    icon: "trees",
    description:
      "Naturalist-led trails past seasonal streams, wildflowers, and misty viewpoints with rain ponchos and walking poles.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "fine-dining",
    title: "Seasonal Fine Dining",
    category: "Culinary",
    duration: "All Day",
    icon: "utensils",
    description:
      "Chef-tasting menus blending heirloom Sahyadri harvests with refined pan-Indian and contemporary European plates.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "swimming-pools",
    title: "Indoor & Outdoor Pools",
    category: "Leisure",
    duration: "07:00–21:00",
    icon: "waves",
    description:
      "A temperature-controlled outdoor horizon pool overlooking the valley alongside a serene heated indoor lap sanctuary.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "yoga-mindfulness",
    title: "Yoga & Rain-View Terraces",
    category: "Mindfulness",
    duration: "75 min",
    icon: "sun",
    description:
      "Sunrise pranayama and gentle vinyasa inside open-sided glass pavilions enveloped by mist and birdsong.",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "local-experiences",
    title: "Curated Local Excursions",
    category: "Heritage",
    duration: "Half Day",
    icon: "compass",
    description:
      "Chauffeur-driven visits to Tringalwadi Fort, Bhavali Dam, Ghatandevi Temple, and private artisanal spice farms.",
    image:
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=80",
  },
];

export const diningData = {
  venueName: "The Canopy Room & Hearth",
  eyebrow: "Culinary Sanctuary",
  headline: "Rooted in the hills, plated for lingering evenings.",
  description:
    "Our kitchen partners with organic growers around Igatpuri and Nashik vineyards. Expect aromatic morning filter coffee, hand-rolled monsoon fritters with single-estate masala chai, and candlelit five-course dinners accompanied by rain against floor-to-ceiling glass.",
  hours: "Breakfast 07:30–10:30 · Lunch 12:30–15:30 · Dinner 19:00–22:30",
  primaryImage:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
  secondaryImage:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
  signatures: [
    {
      name: "Sahyadri Truffle & Wild Mushroom Risotto",
      note: "Foraged monsoon mushrooms, aged parmesan, herb oil",
      course: "Main",
    },
    {
      name: "Konkan Coconut & Smoked Pepper Sea Bass",
      note: "Steamed in banana leaf, kokum reduction, jeera rice",
      course: "Chef's Table",
    },
    {
      name: "Heirloom Millet & Roasted Garlic Galette",
      note: "Local farm squash, caramelized shallots, thyme honey",
      course: "Vegetarian",
    },
    {
      name: "Cardamom Dark Chocolate Monsoon Tart",
      note: "Warm spiced ganache, Nashik berry compote, gold leaf",
      course: "Dessert",
    },
  ],
};

export const resortStats = [
  { value: "18 Acres", label: "Protected Forest Estate" },
  { value: "36", label: "Suites, Rooms & Pool Villas" },
  { value: "4.9 / 5", label: "Verified Guest Rating" },
  { value: "100%", label: "Rainwater-Harvested Sanctuary" },
];

export const testimonials = [
  {
    id: "review-1",
    name: "Ananya & Kabir Deshmukh",
    origin: "Mumbai",
    stay: "Canopy Glass Suite",
    rating: 5,
    quote:
      "Listening to heavy Igatpuri rain against the glass roof while soaking in the cedar tub felt transcendent. Service was warm, unhurried, and genuinely thoughtful from arrival to farewell.",
  },
  {
    id: "review-2",
    name: "Dr. Rohan Kulkarni",
    origin: "Pune",
    stay: "Sahyadri Family Residence",
    rating: 5,
    quote:
      "We brought three generations for our anniversary weekend. The duplex residence gave everyone breathing room, the heated pool was spotless in July, and every meal tasted like home elevated to fine dining.",
  },
  {
    id: "review-3",
    name: "Meera Nair",
    origin: "Bengaluru",
    stay: "Mist Infinity Pool Suite",
    rating: 5,
    quote:
      "Raining Resort strikes that rare balance between architectural restraint and soulful Indian hospitality. The sunrise sound bath and guided waterfall walk were highlights of our year.",
  },
  {
    id: "review-4",
    name: "Vikramaditya & Neha Shah",
    origin: "Nashik",
    stay: "Wedding & Banquet Stay",
    rating: 5,
    quote:
      "Hosting our intimate monsoon reception inside the glass pavilion was effortless. Our 140 guests stayed together comfortably and still talk about the chai bar and chef's hearth dinner.",
  },
];

export const galleryCategories = [
  "All",
  "Rooms",
  "Dining",
  "Spa",
  "Landscapes",
  "Activities",
];

export const galleryItems = [
  {
    id: "gal-1",
    title: "Mist-Kissed Horizon Pool",
    category: "Landscapes",
    span: "md:col-span-2 md:row-span-2",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "gal-2",
    title: "Canopy Glass Suite Bedroom",
    category: "Rooms",
    span: "",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "gal-3",
    title: "The Canopy Room Candlelit Dining",
    category: "Dining",
    span: "",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "gal-4",
    title: "Holistic Botanical Spa Rituals",
    category: "Spa",
    span: "",
    image:
      "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "gal-5",
    title: "Emerald Forest Morning Trail",
    category: "Activities",
    span: "md:col-span-2",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "gal-6",
    title: "Seasonal Chef's Tasting Plate",
    category: "Dining",
    span: "",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "gal-7",
    title: "Monsoon Veranda Timber Suite",
    category: "Rooms",
    span: "",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "gal-8",
    title: "Open-Air Pavilion Yoga",
    category: "Activities",
    span: "",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "gal-9",
    title: "Twilight Architectural Courtyard",
    category: "Landscapes",
    span: "md:col-span-2",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
  },
];

export const homeConcepts = [
  {
    id: "home-1",
    path: "/",
    number: "01",
    name: "Emerald Sanctuary",
    mood: "Signature Green & Gold",
    swatches: ["#052A0B", "#C4933A", "#F3F7F6"],
    description:
      "Light misty canvas paired with deep forest green & brushed gold — directly inspired by the Raining Resort emblem.",
  },
  {
    id: "home-2",
    path: "/home-2",
    number: "02",
    name: "Royal Crest",
    mood: "Moody Heritage Luxury",
    swatches: ["#041E08", "#D4A843", "#E8E2D2"],
    description:
      "Dark pine evening atmosphere with antique gold borders, two-tier centered crest header, and ceremonial symmetry.",
  },
  {
    id: "home-3",
    path: "/home-3",
    number: "03",
    name: "Ivory Conservatory",
    mood: "Warm Editorial Boutique",
    swatches: ["#FAF7F2", "#2C3E2D", "#9E6B43"],
    description:
      "Sunlit alabaster canvas, botanical olive & warm bronze, asymmetric 60/40 arched hero, and magazine-grade serenity.",
  },
  {
    id: "home-4",
    path: "/home-4",
    number: "04",
    name: "Monsoon Obsidian",
    mood: "Modern Architectural",
    swatches: ["#121614", "#7C9A86", "#D6BA7C"],
    description:
      "Floating pill capsule navigation, bold slate & mist alternating bands, bento showcase grids, and crisp champagne highlights.",
  },
];

/* Backward-compatible exports used on secondary pages */
export const banquetHalls = [
  {
    id: "glass-pavilion",
    name: "Cloud Glass Pavilion",
    capacity: "Up to 180 guests",
    setup: "Indoor + Covered Courtyard",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80",
    summary:
      "Acoustic floor-to-ceiling glass walls framing rain-lit receptions, destination weddings, and candlelit galas.",
  },
  {
    id: "cedar-boardroom",
    name: "Cedar Retreat Hall",
    capacity: "Up to 60 guests",
    setup: "U-Shape / Theater / Banquet",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1000&q=80",
    summary:
      "Private leadership summits and intimate family ceremonies with acoustic projection and dedicated chai lounge.",
  },
];

export const experiences = [
  {
    id: "steam-bath",
    title: "Cedar Steam & Sound Bath",
    category: "wellness",
    duration: "90 min",
    desc: "Warm herbal infusions and bronze singing bowls while listening to the Sahyadri downpour.",
  },
  {
    id: "chai-tasting",
    title: "Monsoon Chai & Spice Tasting",
    category: "culinary",
    duration: "60 min",
    desc: "Small-batch hill teas paired with roasted spices, house chutneys, and warm artisan fritters.",
  },
  {
    id: "waterfall-walk",
    title: "Guided Waterfall Walk",
    category: "nature",
    duration: "2 hrs",
    desc: "Ponchos and trekking poles provided along safe stone trails past seasonal mountain cascades.",
  },
  {
    id: "hearth-dinner",
    title: "Open-Hearth Chef's Table",
    category: "culinary",
    duration: "2.5 hrs",
    desc: "Five-course seasonal menu harvested daily from surrounding organic Igatpuri ridge farms.",
  },
  {
    id: "sunrise-yoga",
    title: "Rain-View Pavilion Yoga",
    category: "wellness",
    duration: "75 min",
    desc: "Restorative breathwork and gentle flows in an open-sided mist-wrapped timber pavilion.",
  },
  {
    id: "local-heritage",
    title: "Tringalwadi & Dam Excursion",
    category: "nature",
    duration: "Half Day",
    desc: "Curated chauffeur-led discovery of Igatpuri forts, scenic dams, and quiet viewpoints.",
  },
];
