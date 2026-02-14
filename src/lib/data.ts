export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/recommendation', label: 'Scale Recommender' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export const products = [
  {
    id: 1,
    slug: 'digital-personal-scale',
    name: 'Digital Personal Scale',
    category: 'Personal',
    price: 49.99,
    description: 'Track your fitness journey with precision. Sleek, accurate, and easy to use.',
    longDescription: 'Our Digital Personal Scale is designed for the modern home. With a tempered glass platform and a large, easy-to-read LCD display, it provides accurate weight measurements up to 180kg. Step-on technology gives you instant readings, making your daily weigh-ins quick and hassle-free.',
    specifications: [
      'Capacity: 180kg / 400lb',
      'Accuracy: 0.1kg / 0.2lb',
      'Platform: Tempered Glass',
      'Display: Backlit LCD',
      'Power: 2x AAA batteries (included)',
    ],
    reviews: [
      { rating: 5, text: 'Looks great and works perfectly!' },
      { rating: 4, text: 'Very accurate, but the glass shows footprints easily.' },
    ],
    imageId: 'product-personal-1',
  },
  {
    id: 2,
    slug: 'smart-body-composition-scale',
    name: 'Smart Body Composition Scale',
    category: 'Personal',
    price: 89.99,
    description: 'Go beyond weight. Track BMI, body fat, muscle mass, and more with our smart scale.',
    longDescription: 'The Smart Body Composition Scale syncs with your smartphone to give you a complete picture of your health. It measures 12 different body metrics, including BMI, body fat percentage, and muscle mass. Set goals and track your progress over time with our intuitive app.',
    specifications: [
      'Capacity: 180kg / 400lb',
      'Metrics: Weight, BMI, Body Fat, Muscle Mass, etc.',
      'Connectivity: Bluetooth 4.0',
      'Compatibility: iOS and Android',
      'Users: Supports up to 8 user profiles',
    ],
    reviews: [
      { rating: 5, text: 'The app is fantastic for tracking progress. Highly recommend!' },
      { rating: 5, text: 'A game-changer for my fitness goals.' },
    ],
    imageId: 'product-personal-2',
  },
  {
    id: 3,
    slug: 'digital-kitchen-scale',
    name: 'Digital Kitchen Scale',
    category: 'Kitchen',
    price: 29.99,
    description: 'Precision for your recipes. Measure ingredients with accuracy for perfect results every time.',
    longDescription: 'The perfect companion for any home cook or baker. Our Digital Kitchen Scale features a high-precision sensor for accurate measurements from 1g to 5kg. The tare function allows you to weigh multiple ingredients in the same bowl, and the stainless steel surface is easy to clean.',
    specifications: [
      'Capacity: 5kg / 11lb',
      'Accuracy: 1g / 0.05oz',
      'Units: g, oz, lb, ml',
      'Features: Tare function, auto-off',
      'Material: Stainless Steel',
    ],
    reviews: [
      { rating: 5, text: 'A must-have for baking. It\'s so accurate.' },
      { rating: 4, text: 'Works well, I just wish the display was a bit bigger.' },
    ],
    imageId: 'product-kitchen-1',
  },
  {
    id: 4,
    slug: 'heavy-duty-industrial-scale',
    name: 'Heavy-Duty Industrial Scale',
    category: 'Industrial',
    price: 249.99,
    description: 'Built tough for warehouses and shipping docks. Handles large and heavy items with ease.',
    longDescription: 'Our Heavy-Duty Industrial Scale is engineered for performance and durability. With a large, reinforced platform and a high weight capacity, it\'s ideal for weighing bulk items, crates, and pallets. The tethered remote display can be mounted on a wall or placed on a desk for convenience.',
    specifications: [
      'Capacity: 300kg / 660lb',
      'Accuracy: 50g',
      'Platform Size: 50cm x 40cm',
      'Display: Remote LCD with backlight',
      'Features: Tare, Hold, Counting function',
    ],
    reviews: [
      { rating: 5, text: 'Exactly what our warehouse needed. Very robust.' },
    ],
    imageId: 'product-industrial-1',
  },
  {
    id: 5,
    slug: 'precision-jewelry-scale',
    name: 'Precision Jewelry Scale',
    category: 'Precision',
    price: 39.99,
    description: 'For weighing precious metals, gems, and powders with milligram accuracy.',
    longDescription: 'When every milligram counts, trust our Precision Jewelry Scale. It offers incredible accuracy for weighing small, valuable items. The compact design and protective flip cover make it portable and durable, while the multiple weighing modes provide versatility.',
    specifications: [
      'Capacity: 50g',
      'Accuracy: 0.001g',
      'Units: g, oz, ct, gn, ozt, dwt',
      'Features: Calibration weight included, PCS counting',
      'Power: 2x AAA batteries (included)',
    ],
    reviews: [
      { rating: 5, text: 'Incredibly precise. Perfect for my needs.' },
    ],
    imageId: 'product-precision-1',
  },
    {
    id: 6,
    slug: 'postal-shipping-scale',
    name: 'Postal Shipping Scale',
    category: 'Postal',
    price: 59.99,
    description: 'Save time and money on shipping. Get accurate package weights for your home or office.',
    longDescription: 'Take the guesswork out of shipping costs. The Postal Shipping Scale provides reliable weights for letters and packages up to 35kg. The flip-up lid supports larger envelopes and tubes, and the "hold" feature locks the weight on the screen after the item is removed.',
    specifications: [
      'Capacity: 35kg / 77lb',
      'Accuracy: 2g',
      'Display: LCD',
      'Features: Tare, Hold',
      'Power: AC adapter (included) or batteries',
    ],
    reviews: [
      { rating: 5, text: 'Has already saved me a lot on postage. Very accurate.' },
      { rating: 5, text: 'Perfect for my small business.' },
    ],
    imageId: 'product-shipping-1',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Alex Johnson',
    location: 'Fitness Coach',
    comment: 'The Smart Body Scale from Sourabha is a key tool for my clients. It\'s reliable, accurate, and the app makes tracking progress effortless. A top-quality product!',
    avatarId: 'avatar-1',
  },
  {
    id: 2,
    name: 'Maria Garcia',
    location: 'Home Baker',
    comment: 'I can\'t imagine my kitchen without my Sourabha kitchen scale. It has taken my baking to the next level. Every measurement is spot on. Thank you!',
    avatarId: 'avatar-2',
  },
  {
    id: 3,
    name: 'David Chen',
    location: 'Warehouse Manager',
    comment: 'We\'ve put their industrial scales through the wringer, and they just keep performing. Durable, dependable, and worth every penny. Sourabha Scales is our go-to.',
    avatarId: 'avatar-3',
  },
];

export type Product = (typeof products)[0];
export type Testimonial = (typeof testimonials)[0];
