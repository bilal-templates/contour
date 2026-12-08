/* ==========================================================================
   SITE CONFIG — every car, price, text and colour of the site is here.
   Edit this file only; index.html and main.js do not need changes.

   Tips
   • In texts, <br> breaks a line, <b>…</b> is bold and <em>…</em> uses the accent colour.
   • Image paths are relative to index.html, e.g. 'images/my-car.jpg'.
   • Video is optional:  video: { desktop: 'video/car.mp4', mobile: 'video/car-m.mp4' }
     Without video the image is used and all effects still work.
   • Best photo size for cars: 1600 × 1000 px (landscape), under 400 KB.
   ========================================================================== */
window.SITE_CONFIG = {

  // Ready-made themes: 'gallery' | 'noir' | 'sand' | 'graphite'
  // Or your own colours: theme: { bg: '#f4f3ef', ink: '#111', accent: '#8b1a1a' }
  theme: 'gallery',

  // Any Google Fonts family names (fonts.google.com)
  fonts: { heading: 'Inter Tight', body: 'Inter Tight' },

  loadingText: 'Contour · Motor Gallery',

  brand: {
    name: 'Contour',          // shown in the header
    logo: ''                  // optional image logo: 'images/logo.png'
  },

  nav: [
    { label: 'Collection', target: '#collection' },
    { label: 'Compare', target: '#compare' },
    { label: 'Book a viewing', target: '#visit', cta: true }
  ],

  hero: {
    eyebrow: 'Motor Gallery · Classic & Modern · Your City',
    title: 'Con<b>tour</b>',
    quote: 'Eight cars, eight bays, <b>one line.</b>',
    scrollHint: 'Scroll'
  },

  /* ------------------------------------------------------------------------
     VEHICLES — each one gets its own lit bay, a card in the collection,
     a chip in the compare table and a room on the floor plan.
     status: 'available' | 'reserved' | 'sold'
     type:   any word; used by the filter buttons in the collection
     ------------------------------------------------------------------------ */
  vehicles: [
    { image: 'media/car-1.jpg', bigText: '1962', bay: 'Bay 01', type: 'Classic', status: 'available',
      name: 'Arden <b>Roadster</b>', badge: 'Fully restored',
      price: '€118,000', year: '1962', mileage: '48,200 km', engine: '1.6 L flat-four', power: '95 hp', powerValue: 95,
      gearbox: '4-speed manual', acceleration: '11.9 s',
      text: 'A matching-numbers roadster with a two-year, nut-and-bolt restoration. Original colour, new soft top and a complete history file.' },
    { image: 'media/car-2.jpg', bigText: '1971', bay: 'Bay 02', type: 'Classic', status: 'reserved',
      name: 'Halden <b>GT</b>', badge: 'Two owners',
      price: '€164,000', year: '1971', mileage: '61,300 km', engine: '2.4 L straight-six', power: '165 hp', powerValue: 165,
      gearbox: '5-speed manual', acceleration: '7.9 s',
      text: 'Long-bonnet grand tourer kept by the same family for forty years. Original interior, service book stamped since new.' },
    { image: 'media/car-3.jpg', bigText: '1998', bay: 'Bay 03', type: 'Coupé', status: 'available',
      name: 'Sorrel <b>S</b>', badge: 'Low mileage',
      price: '€72,500', year: '1998', mileage: '38,900 km', engine: '3.4 L flat-six', power: '300 hp', powerValue: 300,
      gearbox: '6-speed manual', acceleration: '5.2 s',
      text: 'The first water-cooled generation of a cult coupé. Recent major service, new clutch and two keys.' },
    { image: 'media/car-4.jpg', bigText: '2005', bay: 'Bay 04', type: 'Supercar', status: 'available',
      name: 'Kestrel <b>V10</b>', badge: 'Collector grade',
      price: '€690,000', year: '2005', mileage: '9,800 km', engine: '5.7 L V10', power: '612 hp', powerValue: 612,
      gearbox: '6-speed manual', acceleration: '3.9 s',
      text: 'Carbon tub, open roof and a race-bred V10 behind your shoulders. One of a small production run, never tracked.' },
    { image: 'media/car-5.jpg', bigText: '2014', bay: 'Bay 05', type: 'Supercar', status: 'sold',
      name: 'Nimbus <b>H</b>', badge: 'Hybrid',
      price: '€1,250,000', year: '2014', mileage: '3,100 km', engine: 'V8 + 2 e-motors', power: '887 hp', powerValue: 887,
      gearbox: '7-speed dual-clutch', acceleration: '2.6 s',
      text: 'A petrol V8 and two electric motors working as one. Delivered new to its only owner, kept in a climate-controlled garage.' },
    { image: 'media/car-6.jpg', bigText: '2022', bay: 'Bay 06', type: 'Electric', status: 'available',
      name: 'Aurel <b>E</b>', badge: 'Warranty',
      price: '€98,400', year: '2022', mileage: '14,500 km', engine: 'Dual electric motor', power: '680 hp', powerValue: 680,
      gearbox: '2-speed automatic', acceleration: '3.2 s',
      text: 'An 800-volt electric four-door that charges in minutes. Factory warranty until 2027 and a full options list.' },
    { image: 'media/car-7.jpg', bigText: 'TRACK', bay: 'Bay 07', type: 'Track', status: 'available',
      name: 'Marlow <b>Circuit</b>', badge: 'Race-ready',
      price: '€285,000', year: '2019', mileage: 'Track use', engine: '4.0 L flat-six', power: '510 hp', powerValue: 510,
      gearbox: '6-speed sequential', acceleration: '3.4 s',
      text: 'A GT-class race car with spares package and data logs. Ready for club racing or a private collection.' },
    { image: 'media/car-8.jpg', bigText: 'NOW', bay: 'Bay 08', type: 'Coupé', status: 'available',
      name: 'Sable <b>4.0</b>', badge: 'Just arrived',
      price: '€156,900', year: '2023', mileage: '6,200 km', engine: '3.0 L twin-turbo six', power: '450 hp', powerValue: 450,
      gearbox: '8-speed automatic', acceleration: '3.6 s',
      text: 'The newest arrival: a modern coupé in a deep metallic grey, ceramic coating and sports exhaust.' }
  ],

  // Labels used on every car (translate here)
  labels: {
    year: 'Year', mileage: 'Mileage', power: 'Power', gearbox: 'Gearbox',
    available: 'Available', reserved: 'Reserved', sold: 'Sold',
    viewing: 'Book a viewing', all: 'All'
  },

  /* Detail room: a dark horizontal gallery between two bays. Remove with: details: false */
  details: {
    after: 2,                 // shown after the 2nd car
    kicker: 'Detail room',
    title: 'Look<br><b>closer.</b>',
    text: 'What makes a car worth keeping is often in its smallest parts: a lamp, a dial, a stitch.',
    // tall: true → portrait photo
    items: [
      { image: 'media/detail-1.jpg', label: 'Front', title: 'Round headlamp', text: 'Chrome ring, glass lens, sixty years old.' },
      { image: 'media/detail-2.jpg', label: 'Cabin', title: 'Five dials', text: 'Rev counter in the middle, all facing the driver.', tall: true },
      { image: 'media/detail-3.jpg', label: 'Rear', title: 'Tail light', text: 'A thin chrome bumper and a single red line.' },
      { image: 'media/detail-4.jpg', label: 'Interior', title: 'Hand stitching', text: 'Leather restored by a local upholsterer.', tall: true },
      { image: 'media/detail-5.jpg', label: 'Wheels', title: 'Wheel & brake', text: 'Large discs, coloured callipers.' },
      { image: 'media/detail-6.jpg', label: 'Engine', title: 'Air intake grille', text: 'Where the engine breathes in.' }
    ]
  },

  collection: {
    kicker: 'Collection',
    title: 'Eight cars,<br><b>one roof.</b>',
    intro: 'Every car stands in its own bay, under its own light. Hover to bring it to life, click to walk to its bay.',
    stats: [
      ['1962', 'The oldest car in the gallery.'],
      ['8', 'Bays and a detail room, all on one floor.'],
      ['150+', 'Point inspection before any car is offered.'],
      ['24 h', 'To reserve a car with a deposit.']
    ]
  },

  compare: {
    kicker: 'Side by side',
    title: 'Two cars,<br><b>one glance.</b>',
    intro: 'Pick two cars and see price, year and power in the same table.',
    left: 'Left', right: 'Right',
    // ['Row name', 'field', 'number field for a bar (optional)']
    rows: [
      ['Price', 'price'],
      ['Year', 'year'],
      ['Mileage', 'mileage'],
      ['Engine', 'engine'],
      ['Power', 'power', 'powerValue'],
      ['0–100 km/h', 'acceleration'],
      ['Gearbox', 'gearbox'],
      ['Bay', 'bay']
    ],
    selected: [0, 3],
    note: 'Figures are manufacturer data for the stated version. Prices include VAT.'
  },

  /* Floor plan. layout = CSS grid-template-areas, one string per row.
     A room shows a car with  car: 0  (index in vehicles), jumps to the detail room
     with  link: 'details', or is a service area with  service: true  */
  floorPlan: {
    kicker: 'Floor plan',
    title: 'Walk the<br><b>floor first.</b>',
    intro: 'One floor, one route. Click a bay and we will take you there.',
    layout: ['entrance b1 b2 det b3', 'entrance b7 b6 b5 b4', 'lounge b8 b8 shop shop'],
    columns: '1.3fr 1fr 1fr 1fr 1fr',
    mobileLayout: ['entrance entrance', 'b1 b2', 'det b3', 'b4 b5', 'b6 b7', 'b8 shop', 'lounge lounge'],
    entranceLabel: 'Entrance ↑',
    rooms: [
      { area: 'entrance', number: 'Entrance', name: 'Reception', service: true, entrance: true },
      { area: 'b1', number: '01', car: 0 }, { area: 'b2', number: '02', car: 1 },
      { area: 'det', number: '—', name: 'Detail room', link: 'details' },
      { area: 'b3', number: '03', car: 2 }, { area: 'b4', number: '04', car: 3 },
      { area: 'b5', number: '05', car: 4 }, { area: 'b6', number: '06', car: 5 },
      { area: 'b7', number: '07', car: 6 }, { area: 'b8', number: '08', car: 7 },
      { area: 'lounge', number: 'Lounge', name: 'Coffee & paperwork', service: true },
      { area: 'shop', number: 'Workshop', name: 'Preparation', service: true }
    ],
    notes: ['▨ Service areas', 'Private viewings after hours', 'Step-free access throughout']
  },

  visit: {
    image: 'media/visit.jpg',
    imageCaption: 'Showroom floor',
    kicker: 'Visit',
    title: 'See it<br><b>in person.</b>',
    intro: 'Book a private viewing or a test drive. We will have the car out of its bay and ready when you arrive.',
    selectedText: 'Selected car:',
    clearText: 'Clear',
    buttonText: 'Book a viewing',
    icon: 'calendar',               // 'whatsapp' | 'message' | 'phone' | 'calendar' | ''
    whatsapp: '',                   // e.g. '15551234567' — opens a WhatsApp chat
    whatsappMessage: 'Hello, I would like to book a viewing.',
    whatsappMessageCar: 'Hello, I would like to book a viewing of the {car}.',
    buttonLink: '',                 // or any link: booking page, 'tel:+15551234567', 'mailto:…'
    demoAlert: 'Demo: add your booking link or phone number in js/config.js.',
    details: [
      ['Hours', 'Tue – Sat, 10:00 – 19:00<br>Sunday by appointment'],
      ['Address', '123 Example Street, Your City'],
      ['Phone', '+1 (555) 000 0000'],
      ['Services', 'Trade-in · Finance · Delivery']
    ],
    // Google Maps → Share → Embed a map → copy the src="…" address here
    mapEmbed: ''
  },

  footer: ['© 2026 Contour Motor Gallery', 'All rights reserved.']
};
