/**
 * Data mock lokal realistis untuk KantinKu (UM Cirebon).
 * Tanpa emoji atau placeholder generik ("Lorem ipsum", "Product 1").
 */

export const CAMPUS_LOCATIONS = [
  'Kantin Gedung A, UM Cirebon',
  'Kantin Gedung B, UM Cirebon',
  'Selasar Fakultas Teknik, UM Cirebon',
  'Perpustakaan Pusat, UM Cirebon',
];

export const MOCK_TENANTS = [
  {
    id: 'mi-ayam',
    slug: 'mi-ayam',
    name: 'Mie Ayam Mas Budi',
    category: 'Mie Ayam',
    isOpen: true,
    estimatedMinutes: 10,
    rating: 4.8,
    imageUrl: null,
    description: 'Mie kenyal buatan sendiri, pangsit renyah, dan kuah kaldu hangat.',
  },
  {
    id: 'ayam-geprek',
    slug: 'ayam-geprek',
    name: 'Ayam Geprek Juara',
    category: 'Ayam Geprek',
    isOpen: true,
    estimatedMinutes: 12,
    rating: 4.9,
    imageUrl: null,
    description: 'Ayam krispi sambal bawang level 1 sampai 5 dengan nasi hangat.',
  },
  {
    id: 'minuman',
    slug: 'minuman',
    name: 'Kedai Segar Kampus',
    category: 'Minuman',
    isOpen: true,
    estimatedMinutes: 5,
    rating: 4.7,
    imageUrl: '/images/Minuman/kedaikopi.png',
    description: 'Es teh manis, kopi susu gula aren, dan jus buah segar.',
  },
];

export const MOCK_MENUS = [
  {
    id: 'menu-mi-1',
    tenantId: 'mi-ayam',
    tenantName: 'Mie Ayam Mas Budi',
    name: 'Mie Ayam Bakso',
    price: 15000,
    category: 'Mie Ayam',
    imageUrl: null,
    description: 'Mie ayam dengan 2 bakso urat dan pangsit goreng.',
    isAvailable: true,
    isFavorite: true,
    options: [
      {
        group: 'Level Pedas',
        choices: [
          { label: 'Tidak Pedas', extraPrice: 0 },
          { label: 'Sedang', extraPrice: 0 },
          { label: 'Pedas Mantap', extraPrice: 0 },
        ],
      },
      {
        group: 'Tambahan',
        choices: [
          { label: 'Ekstra Pangsit', extraPrice: 3000 },
          { label: 'Ceker Lunak', extraPrice: 4000 },
        ],
      },
    ],
  },
  {
    id: 'menu-mi-2',
    tenantId: 'mi-ayam',
    tenantName: 'Mie Ayam Mas Budi',
    name: 'Mie Ayam Jamur Original',
    price: 12000,
    category: 'Mie Ayam',
    imageUrl: null,
    description: 'Mie ayam klasik dengan ayam kecap dan jamur kancing.',
    isAvailable: true,
    isFavorite: false,
    options: [],
  },
  {
    id: 'menu-mi-3',
    tenantId: 'mi-ayam',
    tenantName: 'Mie Ayam Mas Budi',
    name: 'Pangsit Kuah Hangat',
    price: 10000,
    category: 'Mie Ayam',
    imageUrl: null,
    description: '6 pangsit isi ayam dengan kuah kaldu gurih.',
    isAvailable: false,
    isFavorite: false,
    options: [],
  },
  {
    id: 'menu-geprek-1',
    tenantId: 'ayam-geprek',
    tenantName: 'Ayam Geprek Juara',
    name: 'Geprek Keju',
    price: 18000,
    category: 'Ayam Geprek',
    imageUrl: null,
    description: 'Ayam geprek krispi dengan lelehan keju mozzarella dan nasi.',
    isAvailable: true,
    isFavorite: true,
    options: [
      {
        group: 'Level Sambal',
        choices: [
          { label: 'Level 1', extraPrice: 0 },
          { label: 'Level 3', extraPrice: 0 },
          { label: 'Level 5', extraPrice: 0 },
        ],
      },
    ],
  },
  {
    id: 'menu-geprek-2',
    tenantId: 'ayam-geprek',
    tenantName: 'Ayam Geprek Juara',
    name: 'Paket Geprek Sambal Bawang',
    price: 15000,
    category: 'Ayam Geprek',
    imageUrl: null,
    description: 'Nasi hangat, ayam geprek krispi, lalapan, dan sambal bawang.',
    isAvailable: true,
    isFavorite: true,
    options: [],
  },
  {
    id: 'menu-minum-1',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Es Teh Manis',
    price: 4000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/es%20teh%20manis.png',
    description: 'Teh melati dingin manis pas untuk jam istirahat.',
    isAvailable: true,
    isFavorite: true,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 2000 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
          { label: 'Tanpa gula', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
          { label: 'Tanpa es', extraPrice: 0 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-2',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Es Kopi Susu Gula Aren',
    price: 12000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Es%20Kopi%20Susu%20Gula%20Aren.png',
    description: 'Espresso robusta dengan susu segar dan gula aren.',
    isAvailable: true,
    isFavorite: true,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
          { label: 'Tanpa gula', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
          { label: 'Tanpa es', extraPrice: 0 },
        ],
      },
    ],
  },
  // Menu Minuman tambahan (id menu-minum-3 s.d. menu-minum-13)
  {
    id: 'menu-minum-3',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Americano',
    price: 10000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Americano.png',
    description: 'Espresso dengan air, rasa kopi bersih dan tegas tanpa susu.',
    isAvailable: true,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Suhu',
        choices: [
          { label: 'Ice', extraPrice: 0 },
          { label: 'Hot', extraPrice: 0 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Tanpa gula', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
          { label: 'Normal', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
        ],
      },
      {
        group: 'Tambahan',
        choices: [
          { label: 'Extra shot', extraPrice: 3000 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-4',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Cappuccino',
    price: 13000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Cappuccino.png',
    description: 'Espresso dengan susu dan foam lembut.',
    isAvailable: true,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Suhu',
        choices: [
          { label: 'Ice', extraPrice: 0 },
          { label: 'Hot', extraPrice: 0 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
          { label: 'Tanpa gula', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
        ],
      },
      {
        group: 'Tambahan',
        choices: [
          { label: 'Extra shot', extraPrice: 3000 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-5',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Matcha Latte',
    price: 14000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Matcha%20Latte.png',
    description: 'Matcha dengan susu segar, creamy dan tidak terlalu manis.',
    isAvailable: true,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Suhu',
        choices: [
          { label: 'Ice', extraPrice: 0 },
          { label: 'Hot', extraPrice: 0 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
          { label: 'Tanpa gula', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-6',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Cokelat',
    price: 11000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Cokelat.png',
    description: 'Cokelat pekat dengan susu, manis dan creamy.',
    isAvailable: true,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Suhu',
        choices: [
          { label: 'Ice', extraPrice: 0 },
          { label: 'Hot', extraPrice: 0 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
          { label: 'Tanpa gula', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-7',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Lemon Tea',
    price: 7000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Lemon%20Tea.png',
    description: 'Teh dengan perasan lemon, segar dan sedikit asam.',
    isAvailable: true,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Suhu',
        choices: [
          { label: 'Ice', extraPrice: 0 },
          { label: 'Hot', extraPrice: 0 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
          { label: 'Tanpa gula', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-8',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Thai Tea',
    price: 9000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Thai%20Tea.png',
    description: 'Teh Thailand dengan susu, disajikan dingin.',
    isAvailable: true,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
          { label: 'Tanpa es', extraPrice: 0 },
        ],
      },
      {
        group: 'Tambahan',
        choices: [
          { label: 'Boba', extraPrice: 3000 },
          { label: 'Jelly', extraPrice: 2000 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-9',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Es Jeruk Peras',
    price: 8000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Es%20Jeruk%20Peras.png',
    description: 'Jeruk peras segar dengan es, asam manis pas.',
    isAvailable: true,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
          { label: 'Tanpa gula', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
          { label: 'Tanpa es', extraPrice: 0 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-10',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Jus Alpukat',
    price: 12000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Jus%20Alpukat.png',
    description: 'Alpukat kental dengan susu dan sedikit cokelat, disajikan dingin.',
    isAvailable: true,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
          { label: 'Tanpa gula', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
          { label: 'Tanpa es', extraPrice: 0 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-11',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Jus Semangka',
    price: 9000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Jus%20Semangka.png',
    description: 'Semangka segar diblender dengan es, tanpa tambahan susu.',
    isAvailable: true,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
          { label: 'Tanpa gula', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
          { label: 'Tanpa es', extraPrice: 0 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-12',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Es Susu Stroberi',
    price: 10000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Es%20Susu%20Stroberi.png',
    description: 'Susu dingin dengan sirup stroberi yang manis.',
    isAvailable: true,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
      {
        group: 'Gula',
        choices: [
          { label: 'Normal', extraPrice: 0 },
          { label: 'Kurang manis', extraPrice: 0 },
        ],
      },
      {
        group: 'Es',
        choices: [
          { label: 'Es normal', extraPrice: 0 },
          { label: 'Es sedikit', extraPrice: 0 },
          { label: 'Tanpa es', extraPrice: 0 },
        ],
      },
    ],
  },
  {
    id: 'menu-minum-13',
    tenantId: 'minuman',
    tenantName: 'Kedai Segar Kampus',
    name: 'Jus Mangga',
    price: 11000,
    category: 'Minuman',
    imageUrl: '/images/Minuman/Jus%20Mangga.png',
    description: 'Jus mangga manis segar musiman.',
    isAvailable: false,
    isFavorite: false,
    options: [
      {
        group: 'Ukuran',
        choices: [
          { label: 'Regular 250 ml', extraPrice: 0 },
          { label: 'Large 350 ml', extraPrice: 4000 },
        ],
      },
    ],
  },
];

export const MOCK_INITIAL_ORDERS = [
  {
    id: 'ORD-2026-084',
    queueNumber: 'A-14',
    userId: 'guest',
    items: [
      {
        cartItemId: 'menu-mi-1____',
        menuItemId: 'menu-mi-1',
        tenantId: 'mi-ayam',
        tenantName: 'Mie Ayam Mas Budi',
        name: 'Mie Ayam Bakso',
        price: 15000,
        qty: 1,
        selectedOptions: [],
        notes: '',
      },
      {
        cartItemId: 'menu-minum-1____',
        menuItemId: 'menu-minum-1',
        tenantId: 'minuman',
        tenantName: 'Kedai Segar Kampus',
        name: 'Es Teh Manis',
        price: 4000,
        qty: 1,
        selectedOptions: [],
        notes: '',
      },
    ],
    totalPrice: 19000,
    deliveryMethod: 'pickup',
    deliveryLocation: 'Kantin Gedung A, UM Cirebon',
    pickupSchedule: 'Sekarang (secepatnya)',
    paymentMethod: 'QRIS',
    status: 'preparing',
    createdAt: new Date(Date.now() - 6 * 60 * 1000).toISOString(),
  },
  {
    id: 'ORD-2026-071',
    queueNumber: 'B-09',
    userId: 'guest',
    items: [
      {
        cartItemId: 'menu-geprek-1____',
        menuItemId: 'menu-geprek-1',
        tenantId: 'ayam-geprek',
        tenantName: 'Ayam Geprek Juara',
        name: 'Geprek Keju',
        price: 18000,
        qty: 1,
        selectedOptions: [],
        notes: 'Sambal dipisah',
      },
    ],
    totalPrice: 18000,
    deliveryMethod: 'campus_delivery',
    deliveryLocation: 'Gedung C — Ruang C.204',
    pickupSchedule: '12:00 WIB',
    paymentMethod: 'Tunai di Kasir',
    status: 'completed',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];
