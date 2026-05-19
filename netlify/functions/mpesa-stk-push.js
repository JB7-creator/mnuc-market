/**
 * MNUC Market — M-Pesa Daraja STK Push
 * /.netlify/functions/mpesa-stk-push
 *
 * TO ACTIVATE: Add these to Netlify → Site settings → Environment variables, then redeploy:
 *   MPESA_CONSUMER_KEY      from https://developer.safaricom.co.ke → your app
 *   MPESA_CONSUMER_SECRET   from https://developer.safaricom.co.ke → your app
 *   MPESA_SHORTCODE         174379 for sandbox; your real shortcode in production
 *   MPESA_PASSKEY           from Daraja portal (sandbox has a default one)
 *   MPESA_CALLBACK_URL      https://mnuc-marketplace.netlify.app/.netlify/functions/mpesa-callback
 *   MPESA_ENV               "sandbox" to test; "production" when going live
 *   FIREBASE_SERVICE_ACCOUNT_JSON  paste the full JSON from Firebase service account (as one line)
 */

const fetch = require('node-fetch');
const admin = require('firebase-admin');

function json(code, body) {
  return { statusCode: code, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
}

function envValue(key, fallback = '') {
  const raw = process.env[key];
  if (!raw) return fallback;
  return String(raw).trim().replace(/,$/, '').replace(/^['"]|['"]$/g, '');
}

function initFirebaseApp() {
  if (admin.apps.length) return admin.apps[0];
  const projectId = envValue('FIREBASE_PROJECT_ID', 'mnuc-market');
  const saJson    = envValue('FIREBASE_SERVICE_ACCOUNT_JSON');
  const saB64     = envValue('FIREBASE_SERVICE_ACCOUNT_BASE64');
  const opts      = { projectId };
  if (saJson)    opts.credential = admin.credential.cert(JSON.parse(saJson));
  else if (saB64) opts.credential = admin.credential.cert(JSON.parse(Buffer.from(saB64, 'base64').toString()));
  else           opts.credential = admin.credential.applicationDefault();
  return admin.initializeApp(opts);
}

function initFirebase() {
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

async function expectedPayment(db, { paymentType, listingId, uid, requestedAmount }) {
  if (paymentType === 'listing_fee') return { amount: 50, listingId };
  if (paymentType === 'promotion') return { amount: 200, listingId };
  if (paymentType === 'premium') return { amount: 200, listingId: `premium-${uid}` };
  if (paymentType === 'ticket') {
    const eventSnap = await db.collection('events').doc(String(listingId || '')).get();
    if (!eventSnap.exists) throw Object.assign(new Error('Event not found.'), { statusCode: 404 });
    return { amount: Math.ceil(Number(eventSnap.data().price || 0)), listingId };
  }
  if (paymentType === 'viewing_deposit' || paymentType === 'deposit') {
    const listingSnap = await db.collection('listings').doc(String(listingId || '')).get();
    if (!listingSnap.exists) throw Object.assign(new Error('Listing not found.'), { statusCode: 404 });
    return { amount: 200, listingId, sellerId: listingSnap.data().sellerId || '' };
  }
  if (paymentType === 'purchase') {
    const listingSnap = await db.collection('listings').doc(String(listingId || '')).get();
    if (!listingSnap.exists) throw Object.assign(new Error('Listing not found.'), { statusCode: 404 });
    const listing = listingSnap.data();
    if (listing.status && !['active', 'approved'].includes(listing.status)) {
      throw Object.assign(new Error('This listing is not available for payment.'), { statusCode: 400 });
    }
    return { amount: Math.ceil(Number(listing.price || 0)), listingId };
  }
  throw Object.assign(new Error('Unsupported payment type.'), { statusCode: 400 });
}

function formatPhone(phone) {
  const d = String(phone || '').replace(/\D/g, '');
  if (d.startsWith('254')) return d;
  if (d.startsWith('0'))   return '254' + d.slice(1);
  if (d.length === 9)      return '254' + d;
  return d;
}

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204 };
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });

  const CONSUMER_KEY    = envValue('MPESA_CONSUMER_KEY');
  const CONSUMER_SECRET = envValue('MPESA_CONSUMER_SECRET');
  const SHORTCODE       = envValue('MPESA_SHORTCODE', '174379');
  const PASSKEY         = envValue('MPESA_PASSKEY');
  const CALLBACK_URL    = envValue('MPESA_CALLBACK_URL', 'https://mnuc-marketplace.netlify.app/.netlify/functions/mpesa-callback');
  const IS_PROD         = envValue('MPESA_ENV') === 'production';
  const BASE            = IS_PROD ? 'https://api.safaricom.co.ke' : 'https://sandbox.safaricom.co.ke';

  // If not configured yet — clear error, don't pretend to collect money
  if (!CONSUMER_KEY || !CONSUMER_SECRET || !PASSKEY) {
    return json(503, {
      error: 'M-Pesa Daraja credentials are not configured on this server.',
      missing: ['MPESA_CONSUMER_KEY','MPESA_CONSUMER_SECRET','MPESA_PASSKEY'].filter(k => !envValue(k)),
      hint: 'Add the env vars to Netlify → Site settings → Environment variables, then redeploy.',
      code: 'MPESA_NOT_CONFIGURED'
    });
  }

  let body;
  try { body = JSON.parse(event.body || '{}'); }
  catch { return json(400, { error: 'Invalid JSON body' }); }

  let user;
  try { user = await requireUser(event); }
  catch (error) { return json(error.statusCode || 401, { error: error.message }); }

  const { phone, amount, listingId, paymentType = 'listing_fee' } = body;
  if (!phone)     return json(400, { error: 'phone is required' });
  if (!listingId) return json(400, { error: 'listingId is required' });

  const formattedPhone = formatPhone(phone);
  if (!/^254[71]\d{8}$/.test(formattedPhone))
    return json(400, { error: `Invalid phone number: ${formattedPhone}. Use format 07XXXXXXXX or 01XXXXXXXX` });

  const db = initFirebase();
  let payment;
  try { payment = await expectedPayment(db, { paymentType, listingId, uid: user.uid, requestedAmount: amount }); }
  catch (error) { return json(error.statusCode || 400, { error: error.message }); }
  const parsedAmount = Math.ceil(Number(payment.amount));
  if (!Number.isFinite(parsedAmount) || parsedAmount < 1)
    return json(400, { error: 'Amount must be a positive number (min KES 1)' });

  try {
    // Step 1: OAuth token
    const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString('base64');
    const tokenRes = await fetch(`${BASE}/oauth/v1/generate?grant_type=client_credentials`, {
      headers: { Authorization: `Basic ${auth}` }
    });
    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      console.error('[STK] OAuth failed:', tokenData);
      return json(502, { error: tokenData.errorMessage || tokenData.error_description || 'Daraja OAuth failed' });
    }

    // Step 2: STK Push
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14);
    const password  = Buffer.from(`${SHORTCODE}${PASSKEY}${timestamp}`).toString('base64');
    const descMap   = { listing_fee:'Listing Fee', promotion:'Promo Boost', premium:'Premium', banner:'Banner Ad', ticket:'Event Ticket', deposit:'Viewing Dep.' };

    const stkRes = await fetch(`${BASE}/mpesa/stkpush/v1/processrequest`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenData.access_token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        BusinessShortCode: SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: parsedAmount,
        PartyA: formattedPhone,
        PartyB: SHORTCODE,
        PhoneNumber: formattedPhone,
        CallBackURL: CALLBACK_URL,
        AccountReference: `MNUC-${String(payment.listingId).replace(/[^a-zA-Z0-9]/g,'').slice(0,8).toUpperCase()}`,
        TransactionDesc: descMap[paymentType] || 'MNUC Market'
      })
    });
    const stkData = await stkRes.json();

    if (stkData.ResponseCode !== '0') {
      console.error('[STK] Daraja error:', stkData);
      return json(400, { error: stkData.errorMessage || stkData.ResponseDescription || 'STK Push failed', darajaCode: stkData.ResponseCode });
    }

    // Step 3: Write PENDING transaction to Firestore so callback can match it
    try {
      const checkoutRequestId = stkData.CheckoutRequestID;
      await db.collection('transactions').add({
        type: paymentType,
        amount: parsedAmount,
        currency: 'KES',
        phone: formattedPhone,
        listingId: payment.listingId,
        userId: user.uid,
        userEmail: user.email || '',
        method: 'mpesa',
        status: 'pending',
        checkoutRequestId,
        merchantRequestId: stkData.MerchantRequestID || '',
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      });
      if (paymentType === 'ticket') {
        const ticketId = `MNUC-${String(payment.listingId).slice(0,4).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
        await db.collection('tickets').add({
          eventId: payment.listingId,
          userId: user.uid,
          userEmail: user.email || '',
          ticketId,
          amount: parsedAmount,
          platformCommission: parsedAmount * 0.10,
          status: 'pending_payment',
          checkoutRequestId,
          createdAt: admin.firestore.FieldValue.serverTimestamp()
        });
        stkData.ticketId = ticketId;
      }
      if (paymentType === 'viewing_deposit' || paymentType === 'deposit') {
        await db.collection('bookings').add({
          listingId: payment.listingId,
          sellerId: payment.sellerId || '',
          userId: user.uid,
          userEmail: user.email || '',
          amount: parsedAmount,
          platformFee: 50,
          status: 'pending_payment',
          checkoutRequestId,
          createdAt: admin.firestore.FieldValue.serverTimestamp()
        });
      }
    } catch (fsErr) {
      // Log but don't fail — STK was sent, callback will still fire
      console.warn('[STK] Firestore pending tx write failed:', fsErr.message);
    }

    console.log(`[STK][${IS_PROD ? 'PROD' : 'SANDBOX'}] Sent to ${formattedPhone}, KES ${parsedAmount}, CheckoutID: ${stkData.CheckoutRequestID}`);
    return json(200, {
      ok: true,
      checkoutRequestId: stkData.CheckoutRequestID,
      merchantRequestId: stkData.MerchantRequestID,
      ticketId: stkData.ticketId || null,
      message: `M-Pesa prompt sent to ${formattedPhone}. Enter your PIN to complete.`
    });

  } catch (err) {
    console.error('[STK] Unhandled error:', err.message);
    return json(500, { error: err.message });
  }
};
