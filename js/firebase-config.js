// MNUC Market — built by JBEE Creations (bildadtechnologies.co.ke)
// Last updated: May 2025
// DO NOT remove Firebase config — keys are domain-restricted

// ============================================================
// MNUC MARKET — Firebase Config
// Replace these values with your own Firebase project config
// ============================================================

const FIREBASE_CONFIG = {
  apiKey:            "AIzaSyCDx6tsBebnYrIWYylQJqIqwFB6QXGv30w",
  authDomain:        "mnuc-marketplace.netlify.app",
  projectId:         "mnuc-market",
  storageBucket:     "mnuc-market.firebasestorage.app",
  messagingSenderId: "101505658617",
  appId:             "1:101505658617:web:916559ffdfbbb571267c28"
};




// Cloudinary Confi
const CLOUDINARY_CONFIG = {
  cloudName:   "dw9nbiwlf",
  maxFileSize: 5242880,                 // 5MB in bytes
  allowedFormats: ['jpg', 'jpeg', 'png', 'webp']
};
// Image uploads now use signed Netlify uploads. Configure CLOUDINARY_CLOUD_NAME,
// CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in Netlify, and disable/delete
// any old unsigned upload presets in Cloudinary.

// M-Pesa Daraja (server-side Netlify Functions)
const MPESA_CONFIG = {
  stkEndpoint: "/.netlify/functions/mpesa-stk-push",
  callbackUrl:  "https://mnuc-marketplace.netlify.app/.netlify/functions/mpesa-callback"
};
// CODEX FIX: Points client payment calls at the real Netlify Daraja endpoints.

// CODEX FIX: Removed client-exposed admin UID; admin access is checked through Firestore user roles.

// Platform fee config
const PLATFORM = {
  listingFeeKES:     50,    // KES to post a listing (paid tier)
  freeTierLimit:     1,     // free listings allowed
  commissionPct:     5,     // % commission on sales
  promotedWeekKES:   200,   // KES for promoted listing (7 days)
  premiumMonthKES:   200,   // KES for premium badge (30 days)
  fresherBannerKES:  500,   // KES for fresher season banner (2 weeks)
};

// Fresher season window
const FRESHER_SEASON = {
  start: { month: 10, day: 15 }, // Nov 15 (month 0-indexed)
  end:   { month:  0, day: 15 }, // Jan 15
};

function isFresherSeason() {
  const now = new Date();
  const m = now.getMonth(); const d = now.getDate();
  return (m === 10 && d >= 15) || m === 11 || (m === 0 && d <= 15);
}

