
/* =========================================================================
   SAI SAUBHAGYA — ALL EDITABLE CONTENT LIVES IN THIS ONE FILE.
   Change prices, menus, timings, reviews and phone numbers here.
   You never need to touch any other file to update the website.
   Anything marked  // TODO  must be filled in before going live.
   ========================================================================= */

export const business = {
  name: 'Sai Saubhagya',
  fullName: 'Sai Saubhagya Tiffin Service',
  nameHindi: 'साई सौभाग्य',
  city: 'Lucknow',
  tagline: 'Fresh Ingredients • Hygienic Food • On-Time Delivery',
  since: 2020,
  yearsServing: 6,

  whatsapp: '918707705624',        // primary — 8707705624
  whatsappLabel: '+91 87077 05624',
  phoneAlt: '919453476180',        // second number — 9453476180
  phoneAltLabel: '+91 94534 76180',

  email: 'saubhagyakashyap44@gmail.com',
  mapsUrl: 'https://maps.app.goo.gl/bN1ANBJehLqnZgtv5',
  mapsEmbedQuery: 'Sai+Saubhagya+Tiffin+Service+Lucknow',
  lat: 26.8051493,
  lng: 80.8921347,
  address: 'Alambagh, Lucknow',
};

/* Pre-filled WhatsApp messages, so a customer never has to think what to type */
export const waMessages = {
  tiffin: 'Hello Sai Saubhagya! I would like to start a daily tiffin. My area is ______ and I need ____ tiffin(s).',
  catering: 'Hello Sai Saubhagya! I want to book catering. Date: ______, Guests: ______, Occasion: ______.',
  cateringMenu: (menuName) => `Hello Sai Saubhagya! I am interested in ${menuName} for catering. Date: ______, Guests: ______, Occasion: ______. Please share a quote.`,
  satvik: 'Hello Sai Saubhagya! I need satvik / vrat food (no onion-garlic). Date: ______, Guests: ______.',
  journey: 'Hello Sai Saubhagya! I want to pre-book food for a train/bus journey. Date & time: ______, People: ______.',
  general: 'Hello Sai Saubhagya! I would like to know more about your tiffin and catering.',
  customMenu: 'Hello Sai Saubhagya! I would like a custom menu. Date: ______, People: ______, Occasion or dietary needs: ______. Please call me to discuss.',
  itemOrder: (itemName, price) => price == null
    ? `Hello Sai Saubhagya! I would like to ask about ${itemName}. Portion / guests: ______. My delivery area is: ______. Please share availability and price.`
    : `Hello Sai Saubhagya! I would like to order: ${itemName} (₹${price}). My delivery area is: ______`,
};

export const hero = {
  eyebrow: 'Home-cooked in Lucknow',
  line1: "For today's lunch.",
  line2: 'For the whole family.',
  sub: 'Home-cooked tiffin service in Lucknow from ₹80: hot rotis, dal, seasonal sabzi and rice. Full plates and family catering too. Order on WhatsApp.',
  /* Three, not four. Each figure carries its own unit so no two numerals can
     sit next to each other and be misread as one. */
  stats: [
    { value: '₹80', unit: 'a tiffin', label: 'No delivery charge within 5 km' },
    { value: '250', unit: 'plates', label: 'The largest function we have cooked' },
    { value: '6', unit: 'years', label: 'Same kitchen, same two cooks' },
  ],
};

/* The gallery uses supplied serving examples. Reviews remain hidden until
   permissioned customer quotes are available. */
export const publication = {
  galleryReady: true,
  reviewsReady: false,
};

export const offerPaths = {
  kicker: 'Find your meal',
  heading: 'What are we cooking for you?',
  intro: 'A regular lunch, a gathering at home, or food prepared for a vrat. Start with the service that fits your day.',
  items: [
    {
      id: 'daily',
      label: 'For the everyday',
      title: 'Daily tiffin',
      description: 'A fresh, home-cooked meal on the afternoon or evening round.',
      highlight: '₹80 per tiffin',
      href: '#tiffin',
      action: 'See the tiffin',
    },
    {
      id: 'events',
      label: 'For people together',
      title: 'Family catering',
      description: 'Pre-booked food for pujas, birthdays, engagements and gatherings.',
      highlight: 'Gatherings up to 250 plates',
      href: '#catering',
      action: 'Explore catering',
    },
    {
      id: 'satvik',
      label: 'For a careful meal',
      title: 'Satvik cooking',
      description: 'Vrat and no-onion-no-garlic food prepared in separate vessels.',
      highlight: 'Separate preparation',
      href: '#satvik',
      action: 'See satvik food',
    },
  ],
};

/* The two delivery batches */
export const batches = [
  {
    id: 'day',
    kicker: 'First batch',
    time: '12:30 – 2:00 pm',
    title: 'Afternoon',
    body: 'The first round begins at 12:30 pm. We pack the tiffins fresh and send them out while the food is hot.',
    note: 'Typically 12–20 tiffins. On busy days, 50.',
  },
  {
    id: 'night',
    kicker: 'Second batch',
    time: '7:30 – 8:30 pm',
    title: 'Evening',
    body: 'The second round begins at 7:30 pm. Fresh atta and fresh sabzi are cooked again for the evening; nothing is carried over from lunch.',
    note: 'Same kitchen, same two hands, same standard.',
  },
];

/* The handover scene — four-tier dabba passed from our hands to yours */
export const handover = {
  kicker: 'How a tiffin reaches you',
  steps: [
    { title: 'Packed by hand', body: 'Filled and closed while the food is hot.' },
    { title: 'Our own round', body: 'Carried directly from our kitchen to your area.' },
    { title: 'At your door', body: 'Rounds start at 12:30 pm and 7:30 pm. We confirm your delivery time.' },
  ],
  from: 'From our two hands',
  to: 'to your table',
  cta: 'Ask about a daily tiffin',
  replay: 'Watch the handoff again',
};

/* What ₹80 actually buys — the three tiers of the dabba */
export const tiffin = {
  price: '₹80',
  priceNote: 'per tiffin · no delivery charge within 5 km',
  heading: 'What eighty rupees looks like',
  intro:
    'Daily Lucknow tiffin: four rotis, rice, dal, seasonal sabzi, salad and achar. Cooked fresh for lunch or dinner.',
  // TODO: correct these to exactly what goes in your tiffin
  tiers: [
    { name: 'Roti & rice', items: '4 rotis made on the tawa and steamed rice' },
    { name: 'Sabzi', items: 'One seasonal vegetable, cooked fresh that hour' },
    { name: 'Dal & salad', items: 'Dal, salad and achaar' },
  ],
  who: [
    { title: 'Working alone', body: 'Bachelors and students who miss their mother\'s kitchen more than they admit.' },
    { title: 'Families', body: 'Households ordering two, four, six tiffins — every day, for years.' },
    { title: 'Recovering', body: 'Low oil, low spice, no onion-garlic — cooked separately when someone is unwell.' },
    { title: 'Elders', body: 'Soft, simple, warm. Food that does not fight an older stomach.' },
  ],
};

/* Catering menus — the section that earns the money */
export const catering = {
  heading: 'When the whole family is coming',
  intro:
    'Engagements, jagrans, birthdays, house functions, day-long gatherings. Everything pre-booked, everything cooked the same morning. We have served 250 people from this kitchen without hiring a single outside cook.',
  // TODO: adjust dish lists and add a per-plate range if you want to show one
  menus: [
    {
      id: 'lavish',
      name: 'The Full Spread',
      for: 'Engagements & big functions',
      image: '/images/bulk-thali-serving.jpg',
      imageAlt: 'Multiple packed vegetarian meal trays for a large gathering',
      dishes: ['Poori', 'Dal makhani', 'Paneer gravy', 'Veg pulao', 'Mix veg', 'Seasonal salad', 'Papad', 'Roti'],
      price: 'Quoted per event',
      accent: 'turmeric',
    },
    {
      id: 'gathering',
      name: 'Social Gathering',
      for: 'Pujas, jagrans, get-togethers',
      image: '/images/bulk-party-trays-serving.jpg',
      imageAlt: 'Rows of packed vegetarian meals for a gathering',
      dishes: ['Two sabzi', 'Dal', 'Rice', 'Roti / poori', 'Salad', 'Sweet'],
      price: 'Quoted per event',
      accent: 'brass',
    },
    {
      id: 'morning',
      name: 'Morning Spread',
      for: 'Early functions & prasad',
      image: '/images/poori-serving.jpg',
      imageAlt: 'Illustrative plate of pooris with gravy',
      dishes: ['Halwa', 'Chana', 'Poori', 'Poha', 'Chai'],
      price: 'Quoted per event',
      accent: 'chilli',
    },
    {
      id: 'paratha',
      name: 'Paratha Counter',
      for: 'Brunches & small parties',
      imageStrip: [
        { src: '/images/sattu-paratha-counter.jpg', alt: 'Sattu paratha with white paneer and aloo gravy serving example' },
        { src: '/images/paneer-paratha-serving.jpg', alt: 'Paneer paratha serving example' },
        { src: '/images/chana-paratha-serving.jpg', alt: 'Chana paratha serving example' },
        { src: '/images/gobi-paratha-serving.jpg', alt: 'Gobi paratha serving example' },
      ],
      dishes: ['Laccha', 'Aloo', 'Gobi', 'Sattu', 'Chana', 'Paneer', 'Dahi / achaar'],
      price: 'Quoted per event',
      accent: 'leaf2',
    },
  ],
  facts: [
    ['Largest order so far', '250 plates'],
    ['Booking notice', 'Advance only — never same-day'],
    ['Delivery radius', 'Extended for bulk orders'],
    ['Cooked by', 'The family, not hired staff'],
  ],
};

/* The differentiator almost nobody in Lucknow markets properly */
export const satvik = {
  kicker: 'Satvik · Vrat · Nirjala',
  heading: 'Food that keeps your vrat as carefully as you do',
  body:
    'Navratri thalis without a grain of anaj. Full functions cooked with no onion and no garlic. Separate utensils, separate oil, separate hands. When you are feeding a puja, purity is not a preference — it is the entire point, and we treat it that way.',
  points: [
    'Vrat thali — kuttu, singhare ka atta, sendha namak only',
    'Complete no onion–no garlic catering for any menu',
    'Separate vessels kept aside for satvik orders',
    'Prasad-scale quantities, prepared the same morning',
  ],
  cta: 'Book satvik catering',
};

/* Train & bus journey meals */
export const journey = {
  kicker: 'Pre-booked only',
  heading: 'Food that travels',
  body:
    'Families leaving Lucknow by train or bus have been taking our food with them for years. Packed dry, packed to last, packed so it still tastes like something when you open it four hours later. Order the day before — we do not do this in a hurry.',
  items: ['Poori–sabzi that survives the journey', 'Paratha rolls', 'Dry sabzi, no gravy spills', 'Sealed, labelled, stacked'],
};

/* Supplied serving examples, grouped by what the picture actually shows. */
export const gallery = {
  heading: 'A closer look at the food',
  intro: 'Browse serving examples of our meals and individual dishes. The written menu lists exactly what comes with each order.',
  filters: ['All', 'Tiffin & Thali', 'Parathas', 'Rice', 'Curries', 'Snacks', 'Catering'],
  items: [
    { src: '/images/hero-tiffin-serving.jpg', tag: 'Tiffin & Thali', caption: 'Daily tiffin with steel carriers' },
    { src: '/images/regular-tiffin-two-meals.png', tag: 'Tiffin & Thali', caption: 'Steel tiffin serving examples' },
    { src: '/images/party-thali-serving.jpg', tag: 'Tiffin & Thali', caption: 'Party thali trays' },
    { src: '/images/paneer-thali-serving.jpg', tag: 'Tiffin & Thali', caption: 'Dinner plate' },
    { src: '/images/special-thali-240-serving.jpg', tag: 'Tiffin & Thali', caption: 'Special thali' },
    { src: '/images/full-spread-serving.jpg', tag: 'Tiffin & Thali', caption: 'Shahi paneer special thali' },
    { src: '/images/sai-tiffin-carriers.jpg', tag: 'Tiffin & Thali', caption: 'Packed steel tiffin carriers' },
    { src: '/images/laccha-paratha-serving.jpg', tag: 'Parathas', caption: 'Laccha paratha' },
    { src: '/images/laccha-paratha-combo-serving.jpg', tag: 'Parathas', caption: 'Laccha paratha with sabzi' },
    { src: '/images/aloo-paratha-raita-serving.jpg', tag: 'Parathas', caption: 'Aloo paratha with raita' },
    { src: '/images/aloo-paratha-curd-serving.jpg', tag: 'Parathas', caption: 'Aloo paratha with curd' },
    { src: '/images/gobi-paratha-serving.jpg', tag: 'Parathas', caption: 'Gobi paratha' },
    { src: '/images/sattu-paratha-serving.jpg', tag: 'Parathas', caption: 'Sattu paratha' },
    { src: '/images/chana-dal-paratha-serving.jpg', tag: 'Parathas', caption: 'Chana dal paratha' },
    { src: '/images/chana-paratha-serving.jpg', tag: 'Parathas', caption: 'Chana paratha' },
    { src: '/images/paneer-paratha-serving.jpg', tag: 'Parathas', caption: 'Paneer paratha with sauce' },
    { src: '/images/paneer-paratha-gravy-serving.jpg', tag: 'Parathas', caption: 'Paneer parathas with gravy' },
    { src: '/images/fried-rice-half-serving.jpg', tag: 'Rice', caption: 'Half plate fried rice' },
    { src: '/images/veg-pulao-serving.jpg', tag: 'Rice', caption: 'Veg pulao' },
    { src: '/images/matar-pulao-serving.jpg', tag: 'Rice', caption: 'Matar pulao' },
    { src: '/images/jeera-rice-serving.jpg', tag: 'Rice', caption: 'Jeera rice' },
    { src: '/images/rajma-rice-sweet-serving.jpg', tag: 'Rice', caption: 'Rajma rice with sweet' },
    { src: '/images/chole-rice-sweet-serving.jpg', tag: 'Rice', caption: 'Chole rice with sweet' },
    { src: '/images/matar-paneer-serving.jpg', tag: 'Curries', caption: 'Matar paneer' },
    { src: '/images/dal-tadka-serving.jpg', tag: 'Curries', caption: 'Dal tadka' },
    { src: '/images/paneer-butter-masala-serving.jpg', tag: 'Curries', caption: 'Paneer butter masala' },
    { src: '/images/shahi-paneer-serving.jpg', tag: 'Curries', caption: 'Shahi paneer' },
    { src: '/images/poori-sabzi-serving.jpg', tag: 'Snacks', caption: 'Poori sabzi serving example' },
    { src: '/images/fried-dal-fara-serving.jpg', tag: 'Snacks', caption: 'Fried dal fara' },
    { src: '/images/veg-manchurian-rice-serving.jpg', tag: 'Snacks', caption: 'Veg Manchurian with fried rice' },
    { src: '/images/boondi-raita-serving.jpg', tag: 'Snacks', caption: 'Boondi raita' },
    { src: '/images/veg-chowmein-half-serving.jpg', tag: 'Snacks', caption: 'Half plate veg chowmein' },
    { src: '/images/fruit-curd-serving.jpg', tag: 'Snacks', caption: 'Fruit curd' },
    { src: '/images/pav-bhaji-serving.jpg', tag: 'Snacks', caption: 'Pav bhaji' },
    { src: '/images/sabudana-poori-serving.jpg', tag: 'Snacks', caption: 'Sabudana poori with dahi and chutney' },
    { src: '/images/bulk-packed-meals-serving.jpg', tag: 'Catering', caption: 'Packed meals for a gathering' },
    { src: '/images/bulk-thali-serving.jpg', tag: 'Catering', caption: 'Bulk thalis' },
    { src: '/images/bulk-party-trays-serving.jpg', tag: 'Catering', caption: 'Bulk party trays' },
  ],
};

/* TODO: replace all six with real customers — first name + area is enough */
export const reviews = {
  heading: 'What people actually say',
  items: [
    { text: 'Placeholder review — replace with a real one. Two or three lines is perfect.', name: 'Customer name', meta: 'Area, Lucknow · Daily tiffin' },
    { text: 'Placeholder review — replace with a real one.', name: 'Customer name', meta: 'Area, Lucknow · Engagement, 180 guests' },
    { text: 'Placeholder review — replace with a real one.', name: 'Customer name', meta: 'Area, Lucknow · Vrat catering' },
    { text: 'Placeholder review — replace with a real one.', name: 'Customer name', meta: 'Area, Lucknow · Family tiffin, 4 daily' },
    { text: 'Placeholder review — replace with a real one.', name: 'Customer name', meta: 'Area, Lucknow · Journey food' },
    { text: 'Placeholder review — replace with a real one.', name: 'Customer name', meta: 'Area, Lucknow · Monthly tiffin' },
  ],
};

export const story = {
  kicker: 'The people cooking',
  heading: 'A kitchen, not a company',
  paras: [
    'Sai Saubhagya is my mother and my father. There is no third cook, no central kitchen, no franchise. They started sending out a handful of tiffins in our own neighbourhood in Lucknow, and it grew the only way food ever really grows — one family telling another.',
    'We have fed bachelors on their first job and grandparents who cannot manage salt. We have sent food onto trains, into hospital rooms, to engagements, to pujas where not a clove of garlic was allowed in the building. Different people, one standard.',
    'We do not take same-day orders. That is deliberate. It is the only way two people can promise that everything you eat was cooked after you asked for it.',
  ],
  signature: '— Saubhagya, for the family',
};

export const contact = {
  heading: 'Order the simple way',
  body: 'One message on WhatsApp. Tell us your area, how many tiffins, and from which day. That is the whole process.',
  areas: ['Alambagh', 'Ashiana', 'Krishna Nagar', 'Hind Nagar', 'Manak Nagar', 'Indralok Colony'],
  areasNote: 'Live nearby? Send your location on WhatsApp and we will confirm delivery to your address. No delivery charge within 5 km.',
};

/* Complete Menu & Price List Categories */
export const makeYourOwnExample = {
  name: 'Paneer Thali',
  price: 180,
  desc: 'Dal Fry, basmati rice, matar paneer, 4 butter tawa roti, raita, salad, achar and sweet.',
};

export const menuCategories = [
  {
    id: 'thali',
    name: 'Thali Specials',
    items: [
      { name: 'North Indian Regular Thali', price: 130, desc: 'Dal Fry, normal rice, seasonal sabzi, 4 roti, salad and achar.', photo: '/images/regular-tiffin-serving.jpg' },
      { name: 'Party Thali', price: 160, desc: 'Chole, basmati rice, masala aloo, 4 puri, salad, achar and sweet.', badge: 'Special', photo: '/images/party-thali-serving.jpg' },
      { name: 'Dinner Plate', price: 190, desc: 'Dal tadka, jeera rice, 4 rotis, matar paneer sabzi, papad, sweet, salad and raita.', photo: '/images/paneer-thali-serving.jpg' },
      { name: 'Special Thali', price: 240, desc: 'Dal Makhani, mix veg, rice, 2 laccha paratha, raita, salad, achar, sweet and papad.', badge: 'Deluxe', photo: '/images/special-thali-240-serving.jpg' },
      { name: 'Shahi Paneer Special Thali', price: 280, desc: 'Shahi paneer, missi roti, jeera rice, mix veg, chole, salad, achar, sweet and papad.', photo: '/images/full-spread-serving.jpg' },
    ],
  },
  {
    id: 'regular-tiffin',
    name: 'Regular Tiffin',
    items: [
      { name: 'Regular Tiffin', price: 80, desc: 'Dal, rice, 4 roti, seasonal sabzi, salad and achar.', badge: 'Daily Best', photo: '/images/regular-tiffin-two-meals.png' },
    ],
  },
  {
    id: 'paratha',
    name: 'Paratha Specials',
    items: [
      { name: 'Laccha / Pyaz Paratha (1 piece)', price: 40, desc: 'One paratha, without sabzi.', photo: '/images/laccha-paratha-serving.jpg' },
      { name: 'Aloo Paratha with Curd', price: 50, desc: 'One aloo paratha served with curd.', badge: 'Must Try', photo: '/images/aloo-paratha-curd-serving.jpg' },
      { name: 'Gobi Paratha', price: 50, desc: 'Stuffed with fresh spiced cauliflower & herbs', photo: '/images/gobi-paratha-serving.jpg' },
      { name: 'Sattu Paratha', price: 55, desc: 'Traditional roasted chana sattu stuffed paratha with pickle spice', photo: '/images/sattu-paratha-serving.jpg' },
      { name: 'Sattu Paratha Combo', price: null, desc: '2 sattu parathas with aloo gravy. Ask us for the current price.', photo: '/images/sattu-paratha-counter.jpg' },
      { name: 'Chana Dal Paratha', price: 55, desc: 'Flavorful spiced chana dal stuffed tawa paratha', photo: '/images/chana-dal-paratha-serving.jpg' },
      { name: 'Chana Paratha', price: 60, desc: 'High-protein seasoned chickpea stuffed paratha', photo: '/images/chana-paratha-serving.jpg' },
      { name: 'Paneer Paratha + Sauce', price: 110, desc: 'One paneer paratha served with sauce.', badge: 'Bestseller', photo: '/images/paneer-paratha-serving.jpg' },
    ],
  },
  {
    id: 'combos',
    name: 'Tiffin Combos',
    items: [
      { name: 'Laccha Paratha Combo', price: 110, desc: '2 laccha parathas with sabzi.', photo: '/images/laccha-paratha-combo-serving.jpg' },
      { name: 'Aloo Paratha + Raita', price: 90, desc: 'Aloo paratha served with raita.', photo: '/images/aloo-paratha-raita-serving.jpg' },
      { name: '2 Paneer Parathas + Plain Gravy', price: 130, desc: '2 paneer parathas served with plain gravy.', photo: '/images/paneer-paratha-gravy-serving.jpg' },
      { name: 'Poha', price: 40, desc: 'Light, tempered flattened rice with peanuts, curry leaves & lemon', photo: '/images/poha.jpg' },
      { name: 'Poori Sabzi', price: 90, desc: '4 pooris with masala aloo.', badge: 'Popular', photo: '/images/poori-sabzi-serving.jpg' },
      { name: 'Fried Dal Fara', price: 40, desc: 'Traditional dal fara, fried and served warm.', photo: '/images/fried-dal-fara-serving.jpg' },
      { name: 'Pav Bhaji', price: null, desc: 'Pav with spiced bhaji, onion and lemon. Ask us for the serving and price.', photo: '/images/pav-bhaji-serving.jpg' },
      { name: 'Rajma Rice + Sweet', price: 110, desc: 'Home-style Rajma gravy with steamed rice and sweet', photo: '/images/rajma-rice-sweet-serving.jpg' },
      { name: 'Chole Rice + Sweet', price: 110, desc: 'Spiced Punjabi Chole served with rice and sweet', photo: '/images/chole-rice-sweet-serving.jpg' },
      { name: 'Kadhi Rice', price: 110, desc: 'Tangy Punjabi pakoda kadhi served with hot rice', photo: '/images/kadhi-rice-serving.jpg' },
    ],
  },
  {
    id: 'rice-pulao',
    name: 'Rice & Pulao',
    subtext: 'Full Plate',
    items: [
      { name: 'Veg Biryani', price: 120, desc: 'Full plate of vegetable biryani.', photo: '/images/veg-biryani.jpg' },
      { name: 'Plain Jeera Rice', price: 120, desc: 'Aromatic basmati rice tempered with ghee and cumin', photo: '/images/jeera-rice-serving.jpg' },
      { name: 'Matar Pulao', price: 140, desc: 'Basmati rice cooked with sweet green peas and mild spices', photo: '/images/matar-pulao-serving.jpg' },
      { name: 'Veg Pulao', price: 170, desc: 'Loaded with garden-fresh vegetables and aromatic whole spices', photo: '/images/veg-pulao-serving.jpg' },
    ],
  },
  {
    id: 'vrat',
    name: 'Vrat & Satvik',
    items: [
      { name: 'Vrat meal', price: null, desc: 'Tell us your fasting rules and preferred dishes. We will plan the meal with you.' },
      { name: 'Sabudana Poori with Dahi Jhol / Chutney', price: null, desc: 'Sabudana poori served with dahi jhol or chutney. Tell us your vrat rules when ordering.', photo: '/images/sabudana-poori-serving.jpg' },
    ],
  },
  {
    id: 'dal-sabzi',
    name: 'Dal & Special Sabzi',
    subtext: 'Full Plate',
    items: [
      { name: 'Dal Tadka', price: 110, desc: 'Yellow lentils tempered with ghee, cumin, and Indian herbs', photo: '/images/dal-tadka-serving.jpg' },
      { name: 'Matar Paneer', price: 160, desc: 'Fresh cottage cheese and green peas in rich tomato-onion gravy', photo: '/images/matar-paneer-serving.jpg' },
      { name: 'Paneer Butter Masala', price: 190, desc: 'Creamy tomato butter gravy with soft paneer cubes', badge: 'Favorite', photo: '/images/paneer-butter-masala-serving.jpg' },
      { name: 'Shahi Paneer', price: 210, desc: 'Royal cashew-cream gravy with tender paneer', photo: '/images/shahi-paneer-serving.jpg' },
    ],
  },
  {
    id: 'chinese',
    name: 'Chinese Specials',
    items: [
      { name: 'Veg Chowmein (Half Plate)', price: 90, desc: 'Stir-fried noodles with crunchy fresh vegetables', photo: '/images/veg-chowmein-half-serving.jpg' },
      { name: 'Fried Rice (Half Plate)', price: 90, desc: 'Wok-tossed aromatic rice with finely chopped veggies', photo: '/images/fried-rice-half-serving.jpg' },
      { name: 'Veg Manchurian + Fried Rice', price: 160, desc: 'Veggie Manchurian balls in rich gravy served with fried rice', photo: '/images/veg-manchurian-rice-serving.jpg' },
      { name: 'Paneer Manchurian + Fried Rice', price: 180, desc: 'Crispy paneer in Indo-Chinese Manchurian gravy with fried rice', photo: '/images/paneer-manchurian-fried-rice-serving.jpg' },
    ],
  },
  {
    id: 'raita-curd',
    name: 'Raita & Curd',
    items: [
      { name: 'Boondi Raita', price: 60, desc: 'Chilled curd with roasted cumin and crisp boondi', photo: '/images/boondi-raita-serving.jpg' },
      { name: 'Fruit Curd', price: 90, desc: 'Chilled sweetened curd with fresh seasonal fruit cuts', badge: 'Refreshing', photo: '/images/fruit-curd-serving.jpg' },
    ],
  },
];
