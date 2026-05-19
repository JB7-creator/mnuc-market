const admin = require('firebase-admin');
const Stripe = require('stripe');

function envValue(key, fallback='') {
  const raw = process.env[key];
  if (raw === undefined || raw === null) return fallback;
  return String(raw).trim().replace(/,$/, '').replace(/^['"]|['"]$/g, '');
}

function initFirebaseApp() {
  if (admin.apps.length) return admin.apps[0];

  const projectId = envValue('FIREBASE_PROJECT_ID', 'mnuc-market');
  const serviceAccountJson = envValue('FIREBASE_SERVICE_ACCOUNT_JSON');
  const serviceAccountBase64 = envValue('FIREBASE_SERVICE_ACCOUNT_BASE64');
  const serviceAccountPath = envValue('FIREBASE_SERVICE_ACCOUNT_PATH');
  const options = { projectId };

  if (serviceAccountJson) {
    options.credential = admin.credential.cert(JSON.parse(serviceAccountJson));
  } else if (serviceAccountBase64) {
    options.credential = admin.credential.cert(JSON.parse(Buffer.from(serviceAccountBase64, 'base64').toString('utf8')));
  } else if (serviceAccountPath) {
    // TODO: In production, prefer Netlify secret env vars or workload identity over local JSON files.
    options.credential = admin.credential.cert(require(serviceAccountPath));
  } else {
    options.credential = admin.credential.applicationDefault();
  }
  // CODEX FIX: Supports Netlify Firebase service-account secrets instead of local-only credential files.

  return admin.initializeApp(options);
}

function initFirebaseAdmin() {
  initFirebaseApp();
  return admin.firestore();
}

async function requireUser(event) {
  const authHeader = event.headers.authorization || event.headers.Authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) throw Object.assign(new Error('Login required.'), { statusCode: 401 });
  try {
    initFirebaseApp();
    return await admin.auth().verifyIdToken(match[1]);
  } catch (error) {
    throw Object.assign(new Error('Invalid login token.'), { statusCode: 401 });
  }
}

function json(statusCode, body) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  };
}

function toStripeMinorUnits(amount, currency='KES') {
  const zeroDecimal = new Set(['BIF','CLP','DJF','GNF','JPY','KMF','KRW','MGA','PYG','RWF','UGX','VND','VUV','XAF','XOF','XPF']);
  const upper = currency.toUpperCase();
  return zeroDecimal.has(upper) ? Math.round(Number(amount)) : Math.round(Number(amount) * 100);
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });

  const secret = envValue('STRIPE_SECRET_KEY');
  if (!secret) return json(500, { error: 'STRIPE_SECRET_KEY is not configured. Use a Stripe test key for sandbox checkout.' });

  try {
    let user;
    try { user = await requireUser(event); }
    catch (error) { return json(error.statusCode || 401, { error: error.message }); }
    const payload = JSON.parse(event.body || '{}');
    const { listingId, paymentType='purchase' } = payload;
    const currency = 'KES';

    if (!listingId) {
      return json(400, { error: 'listingId is required.' });
    }

    const db = initFirebaseAdmin();
    const listingSnap = await db.collection('listings').doc(String(listingId)).get();
    if (!listingSnap.exists) return json(404, { error: 'Listing not found.' });
    const listing = listingSnap.data();
    if (listing.status && !['active', 'approved'].includes(listing.status)) {
      return json(400, { error: 'This listing is not available for checkout.' });
    }
    const amount = paymentType === 'promotion' ? 200 : Number(listing.price || 0);
    if (!Number.isFinite(amount) || amount <= 0) return json(400, { error: 'Invalid listing amount.' });

    const stripe = Stripe(secret);
    const origin = event.headers.origin || process.env.URL || 'http://localhost:8888';
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [{
        quantity: 1,
        price_data: {
          currency: currency.toLowerCase(),
          unit_amount: toStripeMinorUnits(amount, currency),
          product_data: {
            name: paymentType === 'promotion' ? 'MNUC Market listing promotion' : 'MNUC Market listing purchase',
            metadata: { listingId, paymentType }
          }
        }
      }],
      metadata: { listingId, buyerId: user.uid, paymentType, sandbox: 'true' },
      success_url: `${origin}/listing.html?id=${encodeURIComponent(listingId)}&payment=success`,
      cancel_url: `${origin}/listing.html?id=${encodeURIComponent(listingId)}&payment=cancelled`
    });

    try {
      await db.collection('payments').add({
        listingId,
        userId: user.uid,
        userEmail: user.email || '',
        amount,
        currency,
        method: 'stripe',
        paymentType,
        stripeSessionId: session.id,
        status: 'checkout_created',
        sandbox: true,
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      });
    } catch (firestoreError) {
      console.warn('Checkout created, but Firestore payment record failed:', firestoreError.message);
    }

    return json(200, { url: session.url, sessionId: session.id });
  } catch (error) {
    return json(500, { error: error.message });
  }
};
