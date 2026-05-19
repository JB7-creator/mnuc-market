// ============================================================
// MNUC MARKET — App Utilities v2 (Franchise Edition)
// MNUC Market — built by JBEE Creations (bildadtechnologies.co.ke)
// Last updated: May 2025
// DO NOT remove Firebase config — keys are domain-restricted

// ============================================================

const MNUC_LOGO = "https://mnu.ac.ke/wp-content/uploads/2022/02/cropped-mamangina_1.png";

// Admin contact configuration
const ADMIN_CONTACT = {
  name: "JBEECREATIONS",
  role: "Campus Support",
  phone: "+254716356483",
  email: "info@jbeecreations.co.ke",
  website: "https://jbeecreations.co.ke"
};

const CATEGORIES = [
  { id: 'beddings',      name: 'Beddings & Household',    icon: '🛏️', fresher: true  },
  { id: 'rentals',       name: 'Rentals & Accommodation', icon: '🏠', fresher: true  },
  { id: 'electronics',  name: 'Electronics & Gadgets',   icon: '📱', fresher: false },
  { id: 'clothes',       name: 'Clothes & Fashion',       icon: '👗', fresher: false },
  { id: 'books',         name: 'Books & Stationery',      icon: '📚', fresher: true  },
  { id: 'food',          name: 'Food & Snacks',           icon: '🍱', fresher: false },
  { id: 'study-notes',   name: 'Study Notes',             icon: '📚', fresher: true  },
  { id: 'delivery',      name: 'Delivery',                icon: '🏠', fresher: false },
  { id: 'services',      name: 'Services',                icon: '💡', fresher: false },
  { id: 'entertainment', name: 'Entertainment',           icon: '🎮', fresher: false },
  { id: 'beauty',        name: 'Beauty & Personal Care',  icon: '🧴', fresher: false },
  { id: 'other',         name: 'Other / Misc',            icon: '🔧', fresher: false },
];
// CODEX FIX: Replaced mojibake category symbols with valid UTF-8 characters.

const PRODUCT_CATEGORIES = [
  'Beddings', 'Fashion', 'Jewellery', 'Beauty', 'Perfumes',
  'Shoes', 'Bags', 'Electronics', 'Accessories', 'Other'
];
const PRODUCT_BADGES = ['', 'Fresher Pick', 'Hot', 'New', 'Limited'];
const JBEE_WHATSAPP_PHONE = '254716356483';
const DEFAULT_PRODUCT_DELIVERY = 'Delivered to MNUC Gate · 1-3 days';
const SAVED_LISTINGS_KEY = 'mnuc_saved_listing_ids';
const PRODUCT_IMAGE_PRESETS = {
  Beddings: [
    'https://images.pexels.com/photos/3847560/pexels-photo-3847560.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/7031869/pexels-photo-7031869.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/31373203/pexels-photo-31373203.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/19652028/pexels-photo-19652028.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/16483103/pexels-photo-16483103.jpeg?auto=compress&cs=tinysrgb&w=1400'
  ],
  Fashion: [
    'https://images.pexels.com/photos/6045285/pexels-photo-6045285.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/5531711/pexels-photo-5531711.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/6613955/pexels-photo-6613955.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1400&q=82'
  ],
  Jewellery: [
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=82',
    'https://images.pexels.com/photos/1453008/pexels-photo-1453008.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/942883/pexels-photo-942883.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg?auto=compress&cs=tinysrgb&w=1400'
  ],
  Beauty: [
    'https://images.pexels.com/photos/8076226/pexels-photo-8076226.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/8903263/pexels-photo-8903263.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=82'
  ],
  Perfumes: [
    'https://images.pexels.com/photos/9202849/pexels-photo-9202849.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/1961792/pexels-photo-1961792.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/11705153/pexels-photo-11705153.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/10413737/pexels-photo-10413737.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/13875783/pexels-photo-13875783.jpeg?auto=compress&cs=tinysrgb&w=1400'
  ],
  Shoes: [
    'https://images.pexels.com/photos/11324516/pexels-photo-11324516.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/15592489/pexels-photo-15592489.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/12730139/pexels-photo-12730139.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/18972386/pexels-photo-18972386.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=82'
  ],
  Bags: [
    'https://images.pexels.com/photos/16346896/pexels-photo-16346896.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1400&q=82'
  ],
  Electronics: [
    'https://images.pexels.com/photos/12436097/pexels-photo-12436097.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/8004014/pexels-photo-8004014.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/30990907/pexels-photo-30990907.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1400&q=82'
  ],
  Accessories: [
    'https://images.pexels.com/photos/30990907/pexels-photo-30990907.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.unsplash.com/photo-1512499617640-c2f999098c01?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1400&q=82'
  ],
  Other: [
    'https://images.pexels.com/photos/5896924/pexels-photo-5896924.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/7219747/pexels-photo-7219747.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.pexels.com/photos/8296991/pexels-photo-8296991.jpeg?auto=compress&cs=tinysrgb&w=1400',
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=82'
  ]
};
if (typeof window !== 'undefined') {
  window.PRODUCT_CATEGORIES = PRODUCT_CATEGORIES;
  window.PRODUCT_BADGES = PRODUCT_BADGES;
  window.DEFAULT_PRODUCT_DELIVERY = DEFAULT_PRODUCT_DELIVERY;
  window.PRODUCT_IMAGE_PRESETS = PRODUCT_IMAGE_PRESETS;
}

const CONDITION_OPTIONS = ['Brand New', 'Like New', 'Good', 'Fair', 'For Parts'];
const YEAR_OPTIONS      = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Postgraduate', 'Staff'];
const COURSES = [
  'Computer Science','Business Administration','Accounting','Economics',
  'Nursing','Education','Law','Engineering','Journalism','Other'
];

const DEFAULT_LISTING_IMAGES = {
  beddings: [
    'https://images.pexels.com/photos/3847560/pexels-photo-3847560.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/7031869/pexels-photo-7031869.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/31373203/pexels-photo-31373203.jpeg?auto=compress&cs=tinysrgb&w=960'
  ],
  food: [
    'https://images.pexels.com/photos/7219747/pexels-photo-7219747.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/6696930/pexels-photo-6696930.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/15326809/pexels-photo-15326809.jpeg?auto=compress&cs=tinysrgb&w=960'
  ],
  entertainment: [
    'https://images.pexels.com/photos/5896924/pexels-photo-5896924.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/5896686/pexels-photo-5896686.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://library.mnu.ac.ke/wp-content/uploads/2022/08/MNUC-Library-6-scaled.jpg'
  ],
  rentals: [
    'https://images.unsplash.com/photo-1772451433083-8f4685bdb11b?auto=format&fit=crop&w=960&q=74',
    'https://images.pexels.com/photos/7031869/pexels-photo-7031869.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/3847560/pexels-photo-3847560.jpeg?auto=compress&cs=tinysrgb&w=960'
  ],
  electronics: [
    'https://images.pexels.com/photos/12436097/pexels-photo-12436097.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/6613955/pexels-photo-6613955.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/8004014/pexels-photo-8004014.jpeg?auto=compress&cs=tinysrgb&w=960'
  ],
  clothes: [
    'https://images.pexels.com/photos/6045285/pexels-photo-6045285.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/5531711/pexels-photo-5531711.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/6613955/pexels-photo-6613955.jpeg?auto=compress&cs=tinysrgb&w=960'
  ],
  books: [
    'https://images.pexels.com/photos/8296991/pexels-photo-8296991.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/36488453/pexels-photo-36488453.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://library.mnu.ac.ke/wp-content/uploads/2022/08/MNUC-Library-6-scaled.jpg'
  ],
  'study-notes': [
    'https://images.pexels.com/photos/8296991/pexels-photo-8296991.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/4778621/pexels-photo-4778621.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://library.mnu.ac.ke/wp-content/uploads/2022/08/MNUC-Library-6-scaled.jpg'
  ],
  delivery: [
    'https://images.pexels.com/photos/6169659/pexels-photo-6169659.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/4391486/pexels-photo-4391486.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/7843975/pexels-photo-7843975.jpeg?auto=compress&cs=tinysrgb&w=960'
  ],
  // CODEX FIX: Added dedicated fallback images for study notes and delivery.
  services: [
    'https://images.pexels.com/photos/5896924/pexels-photo-5896924.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/8296991/pexels-photo-8296991.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/12436097/pexels-photo-12436097.jpeg?auto=compress&cs=tinysrgb&w=960'
  ],
  beauty: [
    'https://images.pexels.com/photos/6045285/pexels-photo-6045285.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/5531711/pexels-photo-5531711.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/15326809/pexels-photo-15326809.jpeg?auto=compress&cs=tinysrgb&w=960'
  ],
  other: [
    'https://images.pexels.com/photos/5896924/pexels-photo-5896924.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.pexels.com/photos/7219747/pexels-photo-7219747.jpeg?auto=compress&cs=tinysrgb&w=960',
    'https://images.unsplash.com/photo-1772451433083-8f4685bdb11b?auto=format&fit=crop&w=960&q=74'
  ]
};

const DEFAULT_LISTING_DESCRIPTIONS = {
  beddings: 'Clean, practical bedding option for students around Mama Ngina University. Confirm exact size, color, and pickup details with the seller before payment.',
  food: 'Fresh, student-friendly food option near campus. Availability, portions, and delivery or pickup timing should be confirmed with the seller.',
  entertainment: 'Campus-friendly entertainment option for downtime after class. Confirm package details, booking time, and any group rates with the seller.',
  rentals: 'Student accommodation option near Mama Ngina University. Confirm rent, deposit, amenities, distance to campus, and viewing time directly with the seller.',
  electronics: 'Useful gadget or electronic item for campus life. Confirm condition, accessories, warranty, and testing arrangements before purchase.',
  clothes: 'Fashion item suitable for campus wear. Confirm size, fit, color, and pickup arrangements with the seller.',
  books: 'Study material for coursework and revision. Confirm edition, condition, and whether notes or accessories are included.',
  services: 'Local service available to students around MNUC. Confirm scope, timing, price, and delivery expectations with the provider.',
  beauty: 'Beauty or personal care item/service for campus users. Confirm product details, appointment times, and hygiene requirements with the seller.',
  other: 'Campus marketplace item near Mama Ngina University. Confirm exact details, condition, and pickup or delivery terms with the seller.'
};

function iconHTML(name) {
  const icons = {
    bed: '<svg viewBox="0 0 24 24"><path d="M3.8 19.5V8.2a2.7 2.7 0 0 1 2.7-2.7h2.1a2.2 2.2 0 0 1 2.2 2.2v3.6"/><path d="M10.8 11.3h6.8a2.8 2.8 0 0 1 2.8 2.8v5.4"/><path d="M3.8 14.8h16.6"/><path d="M6.2 8.6h3.2"/><path d="M5.5 19.5v-1.6M18.5 19.5v-1.6"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M3.4 11.6 12 4.2l8.6 7.4"/><path d="M5.6 10.4v9.1h12.8v-9.1"/><path d="M9.1 19.5v-5.7h5.8v5.7"/><path d="M8 8.2V5.7h3"/><path d="M15.8 13.8h2.6"/></svg>',
    laptop: '<svg viewBox="0 0 24 24"><rect x="5.2" y="5" width="13.6" height="9.4" rx="1.4"/><path d="M3.6 18.4h16.8l-1.6-4H5.2l-1.6 4Z"/><path d="M9.7 16.4h4.6"/><path d="M8.2 8.1h7.6M8.2 10.7h4.8"/></svg>',
    shirt: '<svg viewBox="0 0 24 24"><path d="M8.8 4.5h6.4l1.3 2.1 3.7 1.6-1.9 4.2-2.2-1v8.1H7.9v-8.1l-2.2 1-1.9-4.2 3.7-1.6 1.3-2.1Z"/><path d="M9.1 4.6c.5 1.6 1.5 2.4 2.9 2.4s2.4-.8 2.9-2.4"/><path d="M9.8 14.7h4.4"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M5.2 4.7h8.2a3.6 3.6 0 0 1 3.6 3.6v11.1H8.8a3.6 3.6 0 0 0-3.6-3.6V4.7Z"/><path d="M17 19.4h1.8V6.2H17"/><path d="M8.2 8.3h5.4M8.2 11h5.4M8.2 13.7h3.7"/><path d="M14 4.8v14.4"/></svg>',
    bowl: '<svg viewBox="0 0 24 24"><path d="M4.1 12.3h15.8a7.9 7.9 0 0 1-15.8 0Z"/><path d="M7.2 18.7h9.6"/><path d="M7.4 8.6c.9-1.1 2.2-1.1 3.1 0s2.2 1.1 3.1 0 2.2-1.1 3.1 0"/><path d="M6.2 5.6c.7-.8 1.5-.8 2.2 0"/><path d="M17.8 5.6c-.7-.8-1.5-.8-2.2 0"/></svg>',
    tools: '<svg viewBox="0 0 24 24"><path d="M14.7 5.7a4 4 0 0 0 4.8 4.8l-7.9 7.9a2.1 2.1 0 0 1-3-3l7.9-7.9a4 4 0 0 1-1.8-1.8Z"/><path d="m6.6 17.4 2 2"/><path d="M5 5.1l3.4 3.4"/><path d="M7.5 4.4 4.3 7.6"/></svg>',
    gamepad: '<svg viewBox="0 0 24 24"><path d="M7.6 9h8.8a4.7 4.7 0 0 1 4.4 3.1l.8 2.3a3 3 0 0 1-5 3.1L14.8 16H9.2l-1.8 1.5a3 3 0 0 1-5-3.1l.8-2.3A4.7 4.7 0 0 1 7.6 9Z"/><path d="M8 12v3M6.5 13.5h3"/><path d="M16 13h.1M18.2 14.6h.1"/><path d="M10 9V6.5h4V9"/></svg>',
    beauty: '<svg viewBox="0 0 24 24"><path d="M8.1 20h7.8l.8-7.8H7.3L8.1 20Z"/><path d="M8 12.2h8"/><path d="M9.5 12.2V8.3a2.5 2.5 0 0 1 5 0v3.9"/><path d="M6.4 5.3l1.1 2.2 2.2 1.1-2.2 1.1-1.1 2.2-1.1-2.2-2.2-1.1 2.2-1.1 1.1-2.2Z"/><path d="M18.8 4.6l.6 1.2 1.2.6-1.2.6-.6 1.2-.6-1.2-1.2-.6 1.2-.6.6-1.2Z"/></svg>',
    compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.7"/><path d="m14.9 8.4-1.8 4.7-4 2.5 1.8-4.7 4-2.5Z"/><path d="M12 3.3v2M12 18.7v2M3.3 12h2M18.7 12h2"/></svg>',
    package: '<svg viewBox="0 0 24 24"><path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z"/><path d="m4.5 8.8 7.5 4.3 7.5-4.3"/><path d="M12 13v7"/><path d="m8 6.4 7.6 4.4"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20.3s-7.4-4.4-8.8-9.2C2.1 7.4 4.3 4.5 7.4 4.5c1.8 0 3.3.9 4.1 2.2.8-1.3 2.3-2.2 4.1-2.2 3.1 0 5.3 2.9 4.2 6.6-1.4 4.8-7.8 9.2-7.8 9.2Z"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.2" r="3.5"/><path d="M5.4 20.2a6.6 6.6 0 0 1 13.2 0"/></svg>'
  };
  return `<span class="ui-icon" aria-hidden="true">${icons[name] || icons.package}</span>`;
}

// Open WhatsApp chat to admin (or for specific listing)
function openAdminWA(listingTitle='') {
  const msg = listingTitle ? `Hi, I saw your listing on MNUC Market: *${listingTitle}*. Is it still available?` : 'Hi, I need help with MNUC Market.';
  const url = `https://wa.me/${ADMIN_CONTACT.phone.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

function createAdminPanel() {
  const waBtn = document.getElementById('admin-wa-btn');
  if (waBtn) waBtn.addEventListener('click', () => openAdminWA());
  const phoneLink = document.getElementById('admin-phone-link');
  if (phoneLink) phoneLink.setAttribute('href', `tel:${ADMIN_CONTACT.phone}`);
  const emailEl = document.querySelector('.admin-email');
  if (emailEl) emailEl.setAttribute('href', `mailto:${ADMIN_CONTACT.email}`);
  const toggle = document.getElementById('admin-contact-toggle');
  const panel = document.getElementById('admin-contact-panel');
  const close = document.getElementById('admin-panel-close');
  if (toggle && panel) toggle.addEventListener('click', () => panel.classList.toggle('open'));
  if (close && panel) close.addEventListener('click', () => panel.classList.remove('open'));
}

[
  ['beddings', 'bed'], ['rentals', 'home'], ['electronics', 'laptop'],
  ['clothes', 'shirt'], ['books', 'book'], ['food', 'bowl'],
  ['study-notes', 'book'], ['delivery', 'tools'],
  ['services', 'tools'], ['entertainment', 'gamepad'], ['beauty', 'beauty'],
  ['other', 'compass']
].forEach(([id, icon]) => {
  const cat = CATEGORIES.find(c => c.id === id);
  if (cat) cat.icon = iconHTML(icon);
});

// --- Toast ---
// CODEX FIX: Replaced mojibake comment divider.
function toast(msg, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) { container = document.createElement('div'); container.id = 'toast-container'; document.body.appendChild(container); }
  const icons = { success: 'OK', error: '!', info: 'i' };
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  const icon = document.createElement('span');
  icon.textContent = icons[type] || 'i';
  const text = document.createElement('span');
  text.textContent = msg;
  t.append(icon, text);
  container.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transform='translateX(40px)'; t.style.transition='0.3s'; setTimeout(()=>t.remove(),300); }, duration);
}

function formatKES(amount) { return 'KES ' + Number(amount).toLocaleString('en-KE'); }

function timeAgo(ts) {
  if (!ts) return '';
  const sec = Math.floor((Date.now() - ts) / 1000);
  if (sec < 60)    return 'just now';
  if (sec < 3600)  return `${Math.floor(sec/60)}m ago`;
  if (sec < 86400) return `${Math.floor(sec/3600)}h ago`;
  if (sec < 604800)return `${Math.floor(sec/86400)}d ago`;
  return new Date(ts).toLocaleDateString('en-KE', { day:'numeric', month:'short' });
}

function getCat(id)      { return CATEGORIES.find(c => c.id === id) || { name: id, icon: '📦' }; }
function initials(name='') { return name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2) || '?'; }
function navigate(page, params={}) { const u = new URL(page, window.location.origin); Object.entries(params).forEach(([k,v])=>u.searchParams.set(k,v)); window.location.href = u.toString(); }
function getParam(key) { return new URLSearchParams(window.location.search).get(key); }
function loaderHTML(size='') { return `<div class="loading-screen"><div class="loader ${size}"></div><p>Loading...</p></div>`; }
function emptyState(icon,title,sub,action='') { return `<div class="empty-state"><div class="empty-icon">${icon}</div><h3>${title}</h3><p>${sub}</p>${action}</div>`; }
function getSavedListingIdsLocal() {
  try { return JSON.parse(localStorage.getItem(SAVED_LISTINGS_KEY) || '[]').filter(Boolean); }
  catch(e) { return []; }
}
function setSavedListingIdsLocal(ids=[]) {
  const unique = [...new Set(ids.filter(Boolean))];
  try { localStorage.setItem(SAVED_LISTINGS_KEY, JSON.stringify(unique)); } catch(e) {}
  return unique;
}
function isListingSaved(listingId='') {
  return getSavedListingIdsLocal().includes(String(listingId));
}
function refreshSavedButtons() {
  if (typeof document === 'undefined') return;
  const saved = new Set(getSavedListingIdsLocal());
  document.querySelectorAll('[data-save-listing]').forEach(btn => {
    const active = saved.has(btn.dataset.saveListing);
    btn.classList.toggle('saved', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    const label = btn.querySelector('[data-save-label]');
    if (label) label.textContent = active ? 'Saved' : 'Save';
  });
}
function savedListingButtonHTML(listingId='') {
  const id = escapeHTML(listingId);
  const saved = isListingSaved(listingId);
  return `<button class="save-listing-btn ${saved ? 'saved' : ''}" type="button" data-save-listing="${id}" aria-pressed="${saved ? 'true' : 'false'}" aria-label="${saved ? 'Remove saved listing' : 'Save listing'}" onclick="event.stopPropagation(); toggleSaveListing('${id}')"><span data-save-label>${saved ? 'Saved' : 'Save'}</span></button>`;
}
if (typeof window !== 'undefined' && !window.toggleSaveListing) {
  window.toggleSaveListing = function() {
    toast('Login to save listings to your dashboard.', 'info');
    setTimeout(() => navigate('login.html'), 700);
  };
}
function formatWhatsAppPhone(phone='') {
  let digits = String(phone).replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `254${digits.slice(1)}`;
  if (digits.length === 9 && digits.startsWith('7')) digits = `254${digits}`;
  return digits;
}

// Expected listing document shape:
// sellerId, sellerName, sellerContact/sellerPhone, sellerType, sellerBio,
// location { lat, lng, address }, price, images[], category, description.
const LISTING_REQUIRED_FIELDS = [
  'sellerId', 'sellerName', 'sellerContact', 'sellerType', 'location',
  'price', 'images', 'category', 'description'
];

function escapeHTML(value='') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function sanitizeInput(str = '', maxLen = 2000) {
  return String(str).replace(/<[^>]*>/g, '').trim().slice(0, maxLen);
}
// CODEX FIX: Strips HTML from listing text before writes.

function normalizeListingSellerFields(listing={}) {
  const contact = listing.sellerContact || listing.sellerPhone || listing.contact || '';
  const location = listing.location || {};
  const address = location.address || listing.locationAddress || listing.address || 'Mama Ngina University area';
  const rawImages = Array.isArray(listing.images) ? listing.images.filter(Boolean) : [];
  const images = rawImages.slice(0, 6);
  const description = listing.description || DEFAULT_LISTING_DESCRIPTIONS[listing.category] || DEFAULT_LISTING_DESCRIPTIONS.other;

  return {
    ...listing,
    sellerContact: contact,
    sellerPhone: listing.sellerPhone || contact,
    sellerType: listing.sellerType || listing.sellerRole || 'Campus seller',
    sellerBio: listing.sellerBio || listing.bio || 'Verified MNUC Market community seller.',
    location: {
      lat: location.lat ?? listing.lat ?? null,
      lng: location.lng ?? listing.lng ?? null,
      address
    },
    images,
    description,
    isPremiumSeller: Boolean(listing.isPremiumSeller || listing.sellerPremium),
    sellerVerified: Boolean(listing.sellerVerified || listing.verifiedSeller || listing.verified),
    imageAttribution: listing.imageAttribution || 'Images are seller-provided where available.',
    priceSource: listing.priceSource || 'seller-provided'
  };
}

function toMillis(value) {
  if (!value) return 0;
  if (typeof value === 'number') return value;
  if (typeof value.toMillis === 'function') return value.toMillis();
  if (typeof value.toDate === 'function') return value.toDate().getTime();
  return Number(value) || 0;
}

function isFutureTimestamp(value) {
  const millis = toMillis(value);
  return millis > Date.now();
}

function isTodayTimestamp(value) {
  const millis = toMillis(value);
  if (!millis) return false;
  const date = new Date(millis);
  const now = new Date();
  return date.getFullYear() === now.getFullYear()
    && date.getMonth() === now.getMonth()
    && date.getDate() === now.getDate();
}

function isPromotionActive(listing={}) {
  return Boolean(listing.promoted && (!listing.promotedUntil || isFutureTimestamp(listing.promotedUntil)));
}

function marketplaceRank(listing={}) {
  return (isPromotionActive(listing) ? 2000 : 0) + (listing.isPremiumSeller ? 1000 : 0);
}

function sortMarketplaceListings(listings=[]) {
  return [...listings].sort((a,b) => {
    const rankDiff = marketplaceRank(b) - marketplaceRank(a);
    if (rankDiff) return rankDiff;
    return toMillis(b.createdAt) - toMillis(a.createdAt);
  });
}

function sellerTrustBadges(listing={}) {
  const badges = [];
  if (listing.isPremiumSeller) badges.push('<span class="badge badge-purple">Premium Seller</span>');
  if (listing.sellerVerified) badges.push('<span class="badge badge-green seller-verified-badge">Verified Seller</span>');
  if (isTodayTimestamp(listing.createdAt)) badges.push('<span class="badge badge-blue">New Today</span>');
  return badges.join(' ');
}

function normalizeProduct(product={}) {
  const buyingPrice = Number(product.buyingPrice || 0);
  const sellingPrice = Number(product.sellingPrice || Math.ceil(buyingPrice * 1.45) || 0);
  const images = Array.isArray(product.images) ? product.images.filter(Boolean).slice(0, 4) : [];
  return {
    ...product,
    name: product.name || product.title || 'Store product',
    description: product.description || '',
    category: PRODUCT_CATEGORIES.includes(product.category) ? product.category : 'Other',
    buyingPrice,
    sellingPrice,
    images,
    stock: Number(product.stock || 0),
    sold: Number(product.sold || 0),
    whatsappOrder: product.whatsappOrder !== false,
    deliveryInfo: product.deliveryInfo || DEFAULT_PRODUCT_DELIVERY,
    badge: PRODUCT_BADGES.includes(product.badge) ? product.badge : '',
    active: product.active !== false
  };
}

function productOrderUrl(product={}) {
  const p = normalizeProduct(product);
  const message = `Hi JBEE, I want to order: ${p.name} — KES ${Number(p.sellingPrice || 0)}. Please confirm stock and delivery to MNUC gate.`;
  return `https://wa.me/${JBEE_WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

function productBadgeClass(badge='') {
  return {
    'Fresher Pick': 'product-badge-fresher',
    Hot: 'product-badge-hot',
    New: 'product-badge-new',
    Limited: 'product-badge-limited'
  }[badge] || '';
}

function productStockHTML(product={}) {
  const p = normalizeProduct(product);
  if (p.stock <= 0) return '<span class="product-stock product-stock-out">Out of Stock</span>';
  if (p.stock <= 3) return `<span class="product-stock product-stock-low">Only ${p.stock} left!</span>`;
  return `<span class="product-stock product-stock-ok">${p.stock} in stock</span>`;
}

function productCardHTML(product={}, options={}) {
  const p = normalizeProduct(product);
  const id = escapeHTML(p.id || '');
  const name = escapeHTML(p.name);
  const price = Number(p.sellingPrice || 0);
  const image = p.images[0] || '';
  const badge = p.badge ? `<span class="product-badge ${productBadgeClass(p.badge)}">${escapeHTML(p.badge)}</span>` : '';
  const soldOut = p.stock <= 0;
  const media = image
    ? `<img src="${escapeHTML(image)}" alt="${name}" loading="lazy" decoding="async">`
    : '<div class="product-image-missing">Image pending</div>';
  const compact = options.compact ? ' product-card-compact' : '';
  return `
  <article class="product-card${compact}" data-product-id="${id}">
    <button class="product-media" type="button" onclick="openProductModal('${id}')" aria-label="View ${name}">
      ${media}
      ${badge}
      ${soldOut ? '<span class="product-soldout-overlay">Out of Stock</span>' : ''}
    </button>
    <div class="product-card-body">
      <button class="product-title-btn" type="button" onclick="openProductModal('${id}')">${name}</button>
      <div class="product-price">${formatKES(price)}</div>
      ${productStockHTML(p)}
      <button class="btn ${soldOut ? 'btn-secondary' : 'btn-wa'} product-order-btn" type="button" ${soldOut ? 'disabled' : ''} onclick="event.stopPropagation(); orderProduct('${id}')">${soldOut ? 'Out of Stock' : 'Order on WhatsApp'}</button>
    </div>
  </article>`;
}

function sellerVerificationHTML(listing={}) {
  return listing.sellerVerified
    ? '<div class="trust-note trust-good">Verified Student</div>'
    : '<div class="trust-note trust-warn">Unverified seller - proceed with caution</div>';
}

function listingLocationText(listing={}) {
  const normalized = normalizeListingSellerFields(listing);
  return normalized.location?.address || 'Mama Ngina University area';
}

function responsiveImageSrcset(url='') {
  if (!url) return '';
  if (!url.includes('res.cloudinary.com')) {
    return [400, 800, 1200].map(width => `${cloudinaryFetchUrl(url, width)} ${width}w`).join(', ');
  }
  if (url.includes('res.cloudinary.com') && url.includes('/upload/')) {
    return [360, 720, 1080].map(width => {
      const resized = url.replace('/upload/', `/upload/c_fill,g_auto,w_${width},q_auto,f_auto/`);
      return `${resized} ${width}w`;
    }).join(', ');
  }
  if (url.includes('images.unsplash.com')) {
    const base = url.split('?')[0];
    return [400, 800, 1200].map(width => `${base}?auto=format&fit=crop&w=${width}&q=80 ${width}w`).join(', ');
  }
  return '';
}

function responsiveImageAttrs(url='', sizes='(max-width: 680px) 100vw, 420px') {
  const srcset = responsiveImageSrcset(url);
  return `${srcset ? `srcset="${escapeHTML(srcset)}" sizes="${escapeHTML(sizes)}"` : ''}`;
}

function cloudinaryFetchUrl(url='', width=400) {
  if (!url) return '';
  if (url.includes('res.cloudinary.com')) return url;
  return `https://res.cloudinary.com/${CLOUDINARY_CONFIG.cloudName}/image/fetch/f_auto,q_auto,w_${width}/${encodeURIComponent(url)}`;
}
// CODEX FIX: Applies Cloudinary fetch optimization to remote listing images.

async function currentAuthToken() {
  const [{ getApps }, { getAuth }] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js')
  ]);
  const app = getApps()[0];
  const user = app ? getAuth(app).currentUser : null;
  if (!user) throw new Error('Login required.');
  return user.getIdToken();
}

function listingActionHTML(listing={}, viewer=null) {
  const isOwner = Boolean(viewer?.uid && listing?.sellerId && viewer.uid === listing.sellerId);
  if (isOwner) {
    return `
      <a href="post.html?edit=${encodeURIComponent(listing.id || '')}" class="btn btn-secondary btn-full">Edit Listing</a>
      <button class="btn btn-primary btn-full" onclick="openPaymentModal('promotion')">Promote</button>
      <button class="btn btn-danger btn-full" onclick="deleteListing()">Delete Listing</button>`;
  }
  if (!viewer) {
    return `<a href="login.html" class="btn btn-primary btn-full">Login to Buy</a>`;
  }
  return `
    <button class="btn btn-primary btn-full btn-lg" onclick="openPaymentModal('purchase')">Buy</button>
    <button class="btn btn-secondary btn-full" onclick="openPaymentModal('purchase')">Pay Securely</button>`;
}

function listingJsonLd(listing={}) {
  const normalized = normalizeListingSellerFields(listing);
  const sellerName = normalized.sellerName || 'MNUC Market seller';
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: normalized.title || 'MNUC Market listing',
    description: normalized.description || '',
    category: getCat(normalized.category).name,
    image: normalized.images || [],
    offers: {
      '@type': 'Offer',
      price: Number(normalized.price || 0),
      priceCurrency: 'KES',
      availability: normalized.status === 'sold'
        ? 'https://schema.org/SoldOut'
        : 'https://schema.org/InStock',
      seller: {
        '@type': normalized.sellerType === 'business' ? 'LocalBusiness' : 'Organization',
        name: sellerName,
        telephone: normalized.sellerContact || undefined,
        address: normalized.location?.address || undefined
      }
    }
  };
}

function injectListingJsonLd(listing={}) {
  if (typeof document === 'undefined') return;
  let script = document.getElementById('listing-json-ld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'listing-json-ld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(listingJsonLd(listing));
}

// --- Listing card ---
// CODEX FIX: Replaced mojibake comment divider.
function listingCardHTML(listing) {
  listing = normalizeListingSellerFields(listing);
  const cat  = getCat(listing.category);
  const sellerContact = listing.sellerContact || listing.sellerPhone || '';
  const listingId = escapeHTML(listing.id || '');
  const img  = listing.images?.[0]
    ? `<img class="listing-img" src="${escapeHTML(cloudinaryFetchUrl(listing.images[0], 400))}" ${responsiveImageAttrs(listing.images[0])} alt="${escapeHTML(listing.title)}" loading="lazy" decoding="async">`
    : `<div class="listing-img-placeholder"><img src="${MNUC_LOGO}" alt="" class="listing-placeholder-logo" loading="lazy" decoding="async"><span>Photo pending</span></div>`;
  const promo = isPromotionActive(listing) ? `<div class="promoted-ribbon">PROMOTED</div>` : '';
  const condBadge = listing.condition
    ? `<span class="badge ${listing.condition==='Brand New'?'badge-green':'badge-navy'}">${listing.condition}</span>` : '';
  const ratingLine = Number(listing.reviewCount || 0) > 0
    ? `<div style="margin-top:7px;color:var(--gold);font-size:.78rem;font-weight:800">Star ${Number(listing.averageRating || 0).toFixed(1)} (${listing.reviewCount})</div>` : '';
  const stockBadge = listing.stock !== undefined
    ? `<span class="badge ${Number(listing.stock) > 0 ? 'badge-green' : 'badge-red'}">${Number(listing.stock) > 0 ? `${Number(listing.stock)} in stock` : 'Out of stock'}</span>` : '';
  const skuLine = listing.sku ? `<div style="margin-top:6px;color:var(--text3);font-size:.68rem;font-weight:800">SKU ${escapeHTML(listing.sku)}</div>` : '';
  const whatsappAction = sellerContact
    ? `<a class="btn btn-wa btn-sm listing-wa-btn" href="${waLink(sellerContact, listing.title)}" target="_blank" rel="noreferrer" onclick="event.stopPropagation()">WhatsApp Seller</a>`
    : '';
  const safetyLine = listing.sellerVerified ? 'Verified seller' : 'Meet at MNUC gate';
  return `
  <div class="listing-card" role="link" tabindex="0" onclick="navigate('listing.html',{id:'${listingId}'})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();navigate('listing.html',{id:'${listingId}'})}">
    <div style="position:relative">${img}${promo}${savedListingButtonHTML(listing.id)}</div>
    <div class="listing-body">
      <div class="listing-cat">${cat.icon} ${cat.name}</div>
      <div class="listing-title">${escapeHTML(listing.title)}</div>
      ${skuLine}
      <div class="listing-price">${formatKES(listing.price)}<small> / ${listing.priceType||'item'}</small></div>
      ${ratingLine}
      <div class="listing-meta">
        <div class="listing-seller">
          <div class="seller-avatar-sm">${initials(listing.sellerName||'?')}</div>
          <span>${escapeHTML(listing.sellerName?.split(' ')[0]||'Seller')}</span>
        </div>
        <div class="listing-badges">${sellerTrustBadges(listing)}${stockBadge}${condBadge}</div>
      </div>
      <div class="listing-trust-line">${escapeHTML(safetyLine)} · ${timeAgo(toMillis(listing.createdAt)) || 'Recently posted'} · Pay after confirming</div>
      ${whatsappAction}
    </div>
  </div>`;
}

// --- Navbar ---
// CODEX FIX: Replaced mojibake comment divider.
function renderNavbar(user) {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const dashboardLabel = user ? 'Dashboard' : 'Login';
  const dashboardHref = user ? 'dashboard.html' : 'login.html';
  const wishlistHref = user ? 'dashboard.html?tab=saved' : 'login.html';
  const authArea = user
    ? `<a href="${wishlistHref}" class="nav-icon-link" title="Wishlist" aria-label="Wishlist">${iconHTML('heart')}</a>
       <div class="nav-avatar" id="nav-avatar-btn" title="${user.displayName||user.email}" aria-label="Profile">${initials(user.displayName||user.email)}</div>`
    : `<a href="login.html" class="btn btn-secondary btn-sm">Login</a>
       <a href="signup.html" class="btn btn-primary btn-sm">Join Free</a>`;
  nav.innerHTML = `
  <div class="navbar-inner">
    <a href="index.html" class="navbar-brand">
      <img src="${MNUC_LOGO}" alt="MNUC" class="navbar-brand-logo" onerror="this.style.display='none'">
      <div class="navbar-brand-sep"></div>
      <div class="navbar-logo">MNUC<span>Market</span></div>
    </a>
    <nav class="nav-center-links" aria-label="Primary navigation">
      <a href="index.html" class="nav-link">Home</a>
      <a href="browse.html" class="nav-link">Browse</a>
      <a href="shop.html" class="nav-link">Shop 🛍️</a>
      <a href="events.html" class="nav-link">Events</a>
      <a href="deals.html" class="nav-link">Deals</a>
    </nav>
    <div class="navbar-actions">
      ${!user ? `<a href="${wishlistHref}" class="nav-icon-link" title="Wishlist" aria-label="Wishlist">${iconHTML('heart')}</a>` : ''}
      <a href="post.html" class="btn btn-primary btn-sm nav-post-btn">${iconHTML('plus')} Post Listing</a>
      <div style="position:relative">
        ${authArea}
        ${user ? `
        <div class="nav-dropdown hidden" id="nav-dropdown">
          <a onclick="navigate('dashboard.html')">My Dashboard</a>
          <a onclick="navigate('dashboard.html',{tab:'listings'})">My Listings</a>
          <a onclick="navigate('dashboard.html',{tab:'saved'})">Saved Saved</a>
          <span id="admin-nav-slot"></span>
          <hr>
          <a onclick="doLogout()" style="color:var(--red)">Logout</a>
        </div>` : ''}
      </div>
    </div>
    <button class="mobile-menu-toggle" id="mobile-menu-toggle" type="button" aria-label="Open navigation menu" aria-controls="mobile-nav-drawer" aria-expanded="false">☰</button>
  </div>`;
  if (!document.getElementById('mobile-nav-overlay')) {
    const overlay = document.createElement('div');
    overlay.id = 'mobile-nav-overlay';
    overlay.className = 'mobile-nav-overlay';
    overlay.innerHTML = `
      <aside class="mobile-nav-drawer" id="mobile-nav-drawer" aria-hidden="true">
        <button class="mobile-nav-close" id="mobile-nav-close" type="button" aria-label="Close navigation menu">×</button>
        <nav class="mobile-nav-links" aria-label="Mobile navigation">
          <a href="index.html">Home</a>
          <a href="browse.html">Browse</a>
          <a href="shop.html">Shop 🛍️</a>
          <a href="events.html">Events</a>
          <a href="deals.html">Deals</a>
          <a href="post.html">Post Listing</a>
          <a href="${dashboardHref}" id="mobile-auth-link">${dashboardLabel}</a>
        </nav>
      </aside>`;
    document.body.appendChild(overlay);
  } else {
    const authLink = document.getElementById('mobile-auth-link');
    if (authLink) {
      authLink.href = dashboardHref;
      authLink.textContent = dashboardLabel;
    }
  }
  setupMobileNavDrawer();
  if (user) {
    addAdminNavLinkIfNeeded(user);
    document.getElementById('nav-avatar-btn')?.addEventListener('click', () => {
      document.getElementById('nav-dropdown')?.classList.toggle('hidden');
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('#nav-avatar-btn') && !e.target.closest('#nav-dropdown'))
        document.getElementById('nav-dropdown')?.classList.add('hidden');
    });
  }
}

function setupMobileNavDrawer() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const overlay = document.getElementById('mobile-nav-overlay');
  const drawer = document.getElementById('mobile-nav-drawer');
  const close = document.getElementById('mobile-nav-close');
  if (!toggle || !overlay || !drawer || toggle.dataset.bound === '1') return;

  const closeDrawer = () => {
    overlay.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('mobile-nav-open');
    toggle.focus();
  };
  const openDrawer = () => {
    overlay.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('mobile-nav-open');
    close?.focus();
  };

  toggle.addEventListener('click', openDrawer);
  close?.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeDrawer();
  });
  overlay.querySelectorAll('a').forEach(link => link.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });
  toggle.dataset.bound = '1';
}

async function addAdminNavLinkIfNeeded(user) {
  const slot = document.getElementById('admin-nav-slot');
  if (!slot || !user?.uid || typeof FIREBASE_CONFIG === 'undefined') return;
  try {
    const [{ initializeApp, getApps }, { getFirestore, doc, getDoc }] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js')
    ]);
    const firebaseApp = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
    const db = getFirestore(firebaseApp);
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists() && snap.data().role === 'admin') {
      slot.outerHTML = `<a onclick="navigate('admin.html')">Admin Panel</a>`;
    }
  } catch (e) {
    console.warn('Admin role lookup failed', e);
  }
}
// CODEX FIX: Uses Firestore role-based admin detection instead of a leaked client UID.

function doSearch(e) {
  e.preventDefault();
  const q = document.getElementById('nav-search-input')?.value.trim();
  if (q) navigate('browse.html', { q });
  return false;
}

function openProductModal(productId) {
  navigate('shop.html', { product: productId });
}

function orderProduct(productId) {
  const product = window.productStoreProducts?.find(p => p.id === productId);
  if (product) window.open(productOrderUrl(product), '_blank', 'noopener');
  else navigate('shop.html', { product: productId });
}

// --- Footer ---
// CODEX FIX: Replaced mojibake comment divider.
function renderFooter() {
  const footer = document.getElementById('footer');
  if (!footer) return;
  footer.innerHTML = `
  <div class="footer-inner">
    <div>
      <img src="${MNUC_LOGO}" alt="MNUC" class="footer-brand-logo" onerror="this.style.display='none'">
      <div class="footer-brand-name">MNUC Market</div>
      <div class="footer-brand-desc">The #1 Student Marketplace at MNUC, Juja. Buy, sell, book, and thrive all in one place.</div>
    </div>
    <div class="footer-col">
      <h4>Marketplace</h4>
      <a href="browse.html">Browse Listings</a>
      <a href="post.html">Sell Something</a>
      <a href="browse.html?cat=rentals">Find Accommodation</a>
      <a href="browse.html?cat=services">Find Services</a>
      <a href="directory.html">Local Services</a>
    </div>
    <div class="footer-col">
      <h4>Students</h4>
      <a href="signup.html">Create Account</a>
      <a href="dashboard.html">My Dashboard</a>
      <a href="browse.html?fresher=1">Fresher Essentials</a>
      <a href="browse.html?cat=books">Study Resources</a>
      <a href="directory.html">Business Directory</a>
    </div>
    <div class="footer-col">
      <h4>Platform</h4>
      <a href="post.html#pricing">Promote Listing</a>
      <a href="privacy.html">Privacy Policy</a>
      <a href="terms.html">Terms of Service</a>
      <a href="mailto:${ADMIN_CONTACT.email}?subject=MNUC%20Market%20Issue">Report an Issue</a>
      <a href="mailto:${ADMIN_CONTACT.email}">Contact</a>
    </div>
    <div class="footer-col footer-channel-cta">
      <h4>WhatsApp Channel</h4>
      <p>Join our WhatsApp Channel for daily campus updates.</p>
      <a class="btn btn-wa btn-sm" href="https://whatsapp.com/channel/0029VbCZJsl3AzNNgRpd7u31" target="_blank" rel="noreferrer">Join Now</a>
    </div>
  </div>
  <div class="footer-bottom">
    <p><strong style="color:#dcecff;font-family:var(--ff-head)">MNUC Market</strong> - Mama Ngina University College, Juja Campus - (c) ${new Date().getFullYear()}</p>
    <p style="display:flex;align-items:center;gap:8px;font-size:0.72rem;color:rgba(255,255,255,0.72)">The #1 Student Marketplace at MNUC, Juja - Powered by Students, for Students</p>
  </div>
  <div class="footer-credit">
    Developed by <a href="${ADMIN_CONTACT.website}" target="_blank" rel="noreferrer">JBEECREATIONS</a>
    - <a href="mailto:${ADMIN_CONTACT.email}">${ADMIN_CONTACT.email}</a>
    - <a href="tel:${ADMIN_CONTACT.phone}">${ADMIN_CONTACT.phone}</a>
  </div>`;
}

// WhatsApp helper
function waLink(phone, listing) {
  const msg = encodeURIComponent(`Hi, I saw your listing on MNUC Market: *${listing}*. Is it still available?`);
  return `https://wa.me/${formatWhatsAppPhone(phone)}?text=${msg}`;
}

function createBackToTopButton() {
  if (document.getElementById('back-to-top')) return;
  const btn = document.createElement('button');
  btn.id = 'back-to-top';
  btn.className = 'back-to-top';
  btn.type = 'button';
  btn.textContent = '↑';
  btn.setAttribute('aria-label', 'Back to top');
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(btn);
  const toggle = () => btn.classList.toggle('show', window.scrollY > 400);
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
}

function createWhatsAppChannelBanner() {
  if (sessionStorage.getItem('wa_banner_dismissed') === '1' || document.getElementById('channel-session-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'channel-session-banner';
  banner.className = 'channel-session-banner wa-channel-banner';
  banner.innerHTML = `
    <span>📲 Join the MNUC Market WhatsApp Channel — daily deals, events & campus updates</span>
    <a class="btn btn-wa btn-sm" href="https://whatsapp.com/channel/0029VbCZJsl3AzNNgRpd7u31" target="_blank" rel="noreferrer">Join Channel →</a>
    <button class="btn btn-ghost btn-sm" type="button" aria-label="Dismiss WhatsApp channel banner">×</button>`;
  banner.querySelector('button').addEventListener('click', () => {
    sessionStorage.setItem('wa_banner_dismissed', '1');
    banner.classList.add('is-hiding');
    setTimeout(() => banner.remove(), 220);
  });
  const nav = document.getElementById('navbar');
  if (nav?.nextSibling) nav.parentNode.insertBefore(banner, nav.nextSibling);
  else document.body.appendChild(banner);
}

function createCookieConsentBar() {
  if (localStorage.getItem('cookie_consent') === 'accepted' || document.getElementById('cookie-consent-bar')) return;
  const bar = document.createElement('div');
  bar.id = 'cookie-consent-bar';
  bar.className = 'cookie-consent-bar';
  bar.innerHTML = `
    <span>We use cookies for login and essential site features. By continuing, you agree to our Privacy Policy.</span>
    <div class="cookie-actions">
      <button class="btn btn-primary btn-sm" type="button">Accept</button>
      <a class="btn btn-ghost btn-sm" href="privacy.html">Privacy Policy</a>
    </div>`;
  const updateCookieOffset = () => {
    if (window.matchMedia('(max-width: 767px)').matches) {
      document.documentElement.style.setProperty('--cookie-offset', `${bar.offsetHeight}px`);
    } else {
      document.documentElement.style.setProperty('--cookie-offset', '0px');
    }
  };
  bar.querySelector('button').addEventListener('click', () => {
    localStorage.setItem('cookie_consent', 'accepted');
    document.documentElement.style.setProperty('--cookie-offset', '0px');
    bar.classList.add('is-hiding');
    setTimeout(() => bar.remove(), 240);
  });
  document.body.prepend(bar);
  updateCookieOffset();
  window.addEventListener('resize', updateCookieOffset, { passive: true });
}

function createWhatsAppFloat() {
  if (document.getElementById('wa-float')) return;
  const a = document.createElement('a');
  a.id = 'wa-float';
  a.className = 'wa-float';
  a.href = 'https://wa.me/254716356483?text=Hello%20MNUC%20Market%20Support';
  a.target = '_blank';
  a.rel = 'noreferrer';
  a.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.02 3.2A12.65 12.65 0 0 0 5.3 22.6L3.8 28.3l5.84-1.53A12.64 12.64 0 1 0 16.02 3.2Zm0 22.98c-2.01 0-3.88-.58-5.47-1.59l-.39-.24-3.46.91.92-3.37-.25-.4a10.32 10.32 0 1 1 8.65 4.69Zm5.66-7.74c-.31-.16-1.83-.9-2.12-1-.28-.11-.49-.16-.7.16-.2.31-.8 1-.98 1.2-.18.21-.36.23-.67.08-.31-.16-1.31-.48-2.49-1.54-.92-.82-1.54-1.84-1.72-2.15-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.54-.08-.16-.7-1.68-.96-2.3-.25-.6-.51-.52-.7-.53h-.59c-.2 0-.54.08-.82.39-.28.31-1.08 1.06-1.08 2.58s1.11 2.99 1.27 3.2c.16.21 2.19 3.34 5.3 4.68.74.32 1.32.51 1.77.65.74.24 1.42.2 1.96.12.6-.09 1.83-.75 2.09-1.47.26-.72.26-1.34.18-1.47-.08-.13-.28-.21-.6-.36Z"/></svg><span>Chat Support</span>`;
  document.body.appendChild(a);
}

function createMobileBottomNav() {
  if (typeof document === 'undefined' || document.getElementById('mobile-bottom-nav')) return;
  const nav = document.createElement('nav');
  nav.id = 'mobile-bottom-nav';
  nav.className = 'mobile-bottom-nav';
  nav.setAttribute('aria-label', 'Mobile marketplace navigation');
  nav.innerHTML = `
    <a href="index.html">${iconHTML('home')}<span>Home</span></a>
    <a href="browse.html">${iconHTML('compass')}<span>Categories</span></a>
    <a href="browse.html?sort=trending">${iconHTML('sparkle')}<span>Trending</span></a>
    <a href="dashboard.html?tab=saved">${iconHTML('heart')}<span>Wishlist</span></a>
    <a href="dashboard.html">${iconHTML('user')}<span>Account</span></a>`;
  document.body.appendChild(nav);
}

function createGoogleAuthOverlay() {
  if (document.getElementById('google-auth-overlay')) return;
  const overlay = document.createElement('div');
  overlay.id = 'google-auth-overlay';
  overlay.className = 'google-auth-overlay';
  overlay.innerHTML = `
    <div class="google-auth-card">
      <svg width="38" height="38" viewBox="0 0 18 18"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z"/></svg>
      <h2>Signing you in with Google...</h2>
      <div class="loader"></div>
      <p>You will be redirected back to MNUC Market automatically. This may take 10-15 seconds on mobile.</p>
    </div>`;
  document.body.appendChild(overlay);
}

function hideGoogleAuthOverlay() {
  document.getElementById('google-auth-overlay')?.remove();
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });
  navigator.serviceWorker.register('/sw.js').then(registration => {
    registration.update().catch(() => {});
    if (registration.waiting) registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) {
          worker.postMessage({ type: 'SKIP_WAITING' });
        }
      });
    });
  }).catch(() => {});
}

// --- Cloudinary upload ---
// CODEX FIX: Replaced mojibake comment divider.
async function uploadToCloudinary(file) {
  const maxSize = CLOUDINARY_CONFIG.maxFileSize || 5242880;
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (file.size > maxSize) {
    toast('Image must be under 5MB', 'error');
    return null;
  }
  if (!allowedTypes.includes(file.type)) {
    toast('Only JPG, PNG and WebP images allowed', 'error');
    return null;
  }
  const compressed = await compressImage(file, 1600, 0.82);
  const token = await currentAuthToken();
  const sigRes = await fetch('/.netlify/functions/cloudinary-signature', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` }
  });
  const sig = await sigRes.json().catch(() => ({}));
  if (!sigRes.ok) throw new Error(sig.error || 'Secure image upload is not configured.');

  const fd = new FormData();
  fd.append('file', compressed);
  fd.append('api_key', sig.apiKey);
  fd.append('timestamp', sig.timestamp);
  fd.append('folder', sig.folder);
  fd.append('transformation', sig.transformation);
  fd.append('signature', sig.signature);
  const res  = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName || CLOUDINARY_CONFIG.cloudName}/image/upload`, { method:'POST', body:fd });
  const data = await res.json();
  if (!data.secure_url) throw new Error(data.error?.message || 'Upload failed');
  return buildCloudinaryUrl(data.public_id, sig.cloudName || CLOUDINARY_CONFIG.cloudName);
}

function buildCloudinaryUrl(publicId, cloudName, w=800, h=600) {
  return `https://res.cloudinary.com/${cloudName}/image/upload/c_fill,g_auto,w_${w},h_${h},q_auto,f_auto/${publicId}`;
}

function compressImage(file, maxWidth=1600, quality=0.82) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale  = Math.min(1, maxWidth / img.width);
        const w      = Math.round(img.width  * scale);
        const h      = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        canvas.toBlob(blob => resolve(blob || file), 'image/jpeg', quality);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// --- M-Pesa STK Push ---
// CODEX FIX: Replaced mojibake comment divider.
async function triggerSTKPush(phone, amount, ref, description) {
  const token = await currentAuthToken();
  const res = await fetch(MPESA_CONFIG.stkEndpoint, {
    method:'POST', headers:{'Content-Type':'application/json', Authorization: `Bearer ${token}`},
    body: JSON.stringify({ phone, amount, listingId: ref, paymentType: description || 'listing_fee' })
  });
  return res.json();
}
// CODEX FIX: Sends the Daraja Netlify function the required listing/payment fields.

// Paint a usable shell before Firebase auth finishes. Auth-aware pages overwrite this
// once onAuthStateChanged resolves, so the site never sits with an empty navbar.
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    renderNavbar(null);
    renderFooter();
    document.querySelectorAll('[data-market-icon]').forEach(el => {
      el.innerHTML = iconHTML(el.dataset.marketIcon);
    });
    createAdminPanel();
    createBackToTopButton();
    createWhatsAppFloat();
    createMobileBottomNav();
    createCookieConsentBar();
    createWhatsAppChannelBanner();
    registerServiceWorker();
  });
}

if (typeof module !== 'undefined') {
  module.exports = {
    DEFAULT_LISTING_IMAGES,
    DEFAULT_LISTING_DESCRIPTIONS,
    PRODUCT_CATEGORIES,
    PRODUCT_IMAGE_PRESETS,
    LISTING_REQUIRED_FIELDS,
    SAVED_LISTINGS_KEY,
    escapeHTML,
    getSavedListingIdsLocal,
    setSavedListingIdsLocal,
    isListingSaved,
    refreshSavedButtons,
    isTodayTimestamp,
    normalizeListingSellerFields,
    normalizeProduct,
    productCardHTML,
    productOrderUrl,
    listingActionHTML,
    listingJsonLd,
    responsiveImageSrcset,
    cloudinaryFetchUrl,
    sanitizeInput,
    formatWhatsAppPhone
  };
}

