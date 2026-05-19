# MNUC Market - Campus Marketplace MVP

The official student marketplace for Mama Ngina University College (MNUC), Juja Campus.

## Pages
- `index.html` - Homepage with hero, categories, listings, fresher banner
- `login.html` - Email + Google login
- `signup.html` - Student registration
- `browse.html` - Browse + filter all listings
- `listing.html` - Single listing detail, seller details, buy/pay actions, WhatsApp CTA
- `post.html` - Multi-step post a listing with image upload
- `dashboard.html` - Seller dashboard
- `admin.html` - Admin panel

---

## Setup

### Firebase Project
1. Go to https://console.firebase.google.com
2. Create a project.
3. Enable Authentication with Email/Password and Google.
4. Enable Firestore Database.
5. Enable Storage for future Firebase Storage image uploads.
6. Copy your web config into `js/firebase-config.js`.

### Config
Replace placeholder/demo values in `js/firebase-config.js`:

```js
const FIREBASE_CONFIG = {
  apiKey: "YOUR_ACTUAL_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id"
};
const ADMIN_UID = "YOUR_ACTUAL_FIREBASE_UID";
```

Do not commit private keys, `.env`, or service account JSON files.

### Cloudinary
Current client uploads use Cloudinary unsigned uploads. Configure your own cloud name and unsigned preset in `js/firebase-config.js`.

### Firestore Rules
Copy `firestore.rules` into Firebase Console and replace `YOUR_ADMIN_UID` with the actual admin UID.

---

## Local dev & runbook

Install dependencies:

```bash
npm install
```

Dry-run populate around Mama Ngina University. This writes only `populate-report.json` and does not touch Firestore or Storage:

```bash
node scripts/populate_listings.js --place="Mama Ngina University" --radius=5000 --categories=beddings,food,entertainment,rentals --limit=50 --preview
```

Franchise/demo seed across major marketplace categories:

```bash
node scripts/populate_listings.js --place="Mama Ngina University College" --radius=5000 --categories=rentals,beddings,food,beauty,electronics,books,services,entertainment,clothes --limit=36 --preview
```

Apply only after reviewing the report:

```bash
node scripts/populate_listings.js --place="Mama Ngina University College" --radius=5000 --categories=rentals,beddings,food,beauty,electronics,books,services,entertainment,clothes --limit=36 --apply
```

Start Netlify functions locally:

```bash
npm install -g netlify-cli
netlify dev
```

Generate a sitemap:

```bash
node scripts/generate-sitemap.js
```

Run checks:

```bash
npm run lint
npm test
```

Environment variables are documented in `.env.example`.

---

## Listing data contract

Listings should include:

- `sellerId`
- `sellerName`
- `sellerContact`
- `sellerType`
- `location { lat, lng, address }`
- `price`
- `images[]`
- `category`
- `description`

Existing `sellerPhone` values are still supported for backward compatibility.

---

## Payments

Payment code defaults to sandbox/test behavior:

- Stripe Checkout is implemented in `netlify/functions/create-checkout-session.js` and requires `STRIPE_SECRET_KEY` from environment variables. Use Stripe test keys locally.
- M-Pesa STK Push is implemented in `netlify/functions/mpesa-stk-push.js`, with callback reconciliation in `netlify/functions/mpesa-callback.js`.
- Client-side M-Pesa sends requests to Netlify Functions; payment status is finalized by Safaricom callbacks.

Production switch checklist:

- Replace Stripe test keys with live keys only in Netlify/Firebase environment variables.
- Confirm Daraja shortcode, passkey, callback URL, and production environment are live.
- Review Firestore rules for payment reads/writes.
- Verify seller identity and image rights for auto-populated listings.
<!-- CODEX FIX: Updated payment documentation from stub language to the real Daraja flow. -->

---

## Auto-populate listings

`scripts/populate_listings.js` is idempotent and preview-first. `--preview` is the default and writes a local JSON report only. Firestore writes require explicit `--apply` plus `FIREBASE_SERVICE_ACCOUNT_PATH` and `FIREBASE_PROJECT_ID`.

The script resolves place coordinates with Google when `GOOGLE_API_KEY` is present, falls back to Nominatim, then local coordinates for Mama Ngina University if offline. Candidate prices use KES and are marked `priceSource: "estimated"`. Unsplash image URLs include an attribution note; review API terms and attribution before publishing.

Example apply command after human review:

```bash
node scripts/populate_listings.js --place="Mama Ngina University" --radius=5000 --categories=beddings,food,entertainment,rentals --limit=20 --apply
```

---

## Deployment

Netlify runs `npm run build`, which validates payment credentials and stamps the service-worker cache version before deployment.

Required environment variables:

```env
MPESA_CONSUMER_KEY=       # From Safaricom Developer Portal
MPESA_CONSUMER_SECRET=    # From Safaricom Developer Portal
MPESA_SHORTCODE=          # Your Pay Bill or Till number
MPESA_PASSKEY=            # From Daraja portal
MPESA_CALLBACK_URL=       # https://mnuc-marketplace.netlify.app/.netlify/functions/mpesa-callback
MPESA_ENV=sandbox         # Change to 'production' when going live
STRIPE_SECRET_KEY=        # sk_test_... from Stripe Dashboard
STRIPE_PUBLISHABLE_KEY=   # pk_test_...
STRIPE_WEBHOOK_SECRET=    # whsec_... from Stripe Dashboard
CLOUDINARY_CLOUD_NAME=    # Cloudinary cloud name for signed uploads
CLOUDINARY_API_KEY=       # Cloudinary API key for signed uploads
CLOUDINARY_API_SECRET=    # Cloudinary API secret for signed uploads
SITE_URL=https://mnuc-marketplace.netlify.app
FIREBASE_PROJECT_ID=mnuc-market
FIREBASE_SERVICE_ACCOUNT_JSON= # Firebase service account JSON for Netlify Functions
FIREBASE_SERVICE_ACCOUNT_BASE64= # Optional safer alternative to raw JSON in Netlify env
REQUIRE_DEPLOY_SECRETS=false # Set true when you want builds to fail without live credentials
```

If you do not have payment credentials yet, leave the payment/admin secrets blank and deploy with `REQUIRE_DEPLOY_SECRETS=false`. The static marketplace will deploy, but M-Pesa, Stripe, callbacks, and server-side admin writes will not be live until real secrets are added.

Security note: image uploads now use signed Netlify uploads. Disable or delete any old unsigned Cloudinary upload preset after setting the Cloudinary env vars above.

Deploy Firestore and Storage rules/indexes with:

```bash
firebase deploy --only firestore:rules,firestore:indexes,storage --project mnuc-market
```

<!-- CODEX FIX: Added required Netlify variables and Firestore index deployment instructions. -->
<!-- CODEX FIX: Clarified Firebase index deployment command for the mnuc-market project. -->
<!-- CODEX FIX: Documents demo deploy mode for launches before payment credentials are available. -->

---

## Deploy to Netlify

1. Push the folder to GitHub.
2. Connect the GitHub repo to Netlify.
3. Configure all required environment variables in Netlify.
4. Deploy from Git or Netlify CLI. Do not use drag-and-drop deploys for production because Netlify Functions need dependency bundling and environment variables.

For CLI deploys:

```bash
npm install
npx netlify login
npx netlify deploy --build --prod
```

---

<!-- CODEX FIX: Documents why production deploys must use Git/CLI instead of Netlify drop deploys when Functions are enabled. -->

## Monetization Summary

| Product | Price |
|---|---|
| Free listing | KES 0 (1 listing max) |
| Paid listing | KES 30 per listing |
| Promoted listing | KES 200 / 7 days |
| Premium badge | KES 200 / month |
| Fresher banner | KES 500 / 2 weeks |

---

## Tech Stack

- Firebase Auth + Firestore
- Cloudinary image hosting
- Netlify Functions
- Stripe Checkout sandbox
- M-Pesa Daraja sandbox stub
- Pure HTML/CSS/JS
