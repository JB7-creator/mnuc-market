const admin = require('firebase-admin');
const Stripe = require('stripe');

function envValue(key, fallback='') {
  const raw = process.env[key];
  if (raw === undefined || raw === null) return fallback;
  return String(raw).trim().replace(/,$/, '').replace(/^['"]|['"]$/g, '');
}

function initFirebaseAdmin() {
  if (admin.apps.length) return admin.firestore();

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

  admin.initializeApp(options);
  return admin.firestore();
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
    const payload = JSON.parse(event.body || '{}');
    const { listingId, buyerId, paymentType='purchase' } = payload;
    const amount = Number(payload.amount);
    const currency = String(payload.currency || 'KES').toUpperCase();

    if (!listingId || !buyerId || !Number.isFinite(amount) || amount <= 0) {
      return json(400, { error: 'listingId, buyerId, and positive amount are required.' });
    }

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
      metadata: { listingId, buyerId, paymentType, sandbox: 'true' },
      success_url: `${origin}/listing.html?id=${encodeURIComponent(listingId)}&payment=success`,
      cancel_url: `${origin}/listing.html?id=${encodeURIComponent(listingId)}&payment=cancelled`
    });

    try {
      const db = initFirebaseAdmin();
      await db.collection('payments').add({
        listingId,
        userId: buyerId,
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
