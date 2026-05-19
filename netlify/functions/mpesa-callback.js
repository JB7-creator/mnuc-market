/**
 * MNUC Market — M-Pesa Daraja Callback
 * /.netlify/functions/mpesa-callback
 *
 * Safaricom calls this URL after every STK Push result.
 * Writes audit trail → marks transaction paid → activates listing/promo/premium.
 *
 * Required env vars: FIREBASE_SERVICE_ACCOUNT_JSON (or BASE64), FIREBASE_PROJECT_ID
 */

const admin = require('firebase-admin');
const fetch = require('node-fetch');

function envValue(key, fallback = '') {
  const raw = process.env[key];
  if (!raw) return fallback;
  return String(raw).trim().replace(/,$/, '').replace(/^['"]|['"]$/g, '');
}

function initFirebase() {
  if (admin.apps.length) return admin.firestore();
  const projectId = envValue('FIREBASE_PROJECT_ID', 'mnuc-market');
  const saJson    = envValue('FIREBASE_SERVICE_ACCOUNT_JSON');
  const saB64     = envValue('FIREBASE_SERVICE_ACCOUNT_BASE64');
  const opts      = { projectId };
  if (saJson)     opts.credential = admin.credential.cert(JSON.parse(saJson));
  else if (saB64) opts.credential = admin.credential.cert(JSON.parse(Buffer.from(saB64, 'base64').toString()));
  else            opts.credential = admin.credential.applicationDefault();
  admin.initializeApp(opts);
  return admin.firestore();
}

async function verifyDarajaCheckout(checkoutRequestId) {
  const consumerKey = envValue('MPESA_CONSUMER_KEY');
  const consumerSecret = envValue('MPESA_CONSUMER_SECRET');
  const shortcode = envValue('MPESA_SHORTCODE', '174379');
  const passkey = envValue('MPESA_PASSKEY');
  const isProd = envValue('MPESA_ENV') === 'production';
  const base = isProd ? 'https://api.safaricom.co.ke' : 'https://sandbox.safaricom.co.ke';
  if (!consumerKey || !consumerSecret || !passkey || !checkoutRequestId) return false;

  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');
  const tokenRes = await fetch(`${base}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` }
  });
  const tokenData = await tokenRes.json();
  if (!tokenRes.ok || !tokenData.access_token) return false;

  const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14);
  const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');
  const queryRes = await fetch(`${base}/mpesa/stkpushquery/v1/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${tokenData.access_token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestId
    })
  });
  const queryData = await queryRes.json();
  return queryRes.ok && String(queryData.ResultCode) === '0';
}

exports.handler = async (event) => {
  // Always return 200 to Safaricom — non-200 causes endless retries
  const DARAJA_OK = {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ResultCode: 0, ResultDesc: 'Accepted' })
  };

  if (event.httpMethod !== 'POST') return DARAJA_OK;

  let body;
  try { body = JSON.parse(event.body || '{}'); }
  catch { console.error('[Callback] Bad JSON'); return DARAJA_OK; }

  const result = body?.Body?.stkCallback;
  if (!result) { console.error('[Callback] No stkCallback in body'); return DARAJA_OK; }

  const success           = result.ResultCode === 0;
  const checkoutRequestId = result.CheckoutRequestID || '';
  const resultDesc        = result.ResultDesc || '';
  const meta              = {};

  if (success && result.CallbackMetadata?.Item) {
    result.CallbackMetadata.Item.forEach(i => { meta[i.Name] = i.Value; });
  }

  console.log(`[Callback] ${success ? 'SUCCESS' : 'FAILED'} | ${checkoutRequestId} | ${resultDesc}`);
  if (success) console.log('[Callback] Meta:', meta);

  try {
    const db = initFirebase();

    // 1. Write raw callback as audit trail
    await db.collection('mpesa_callbacks').add({
      checkoutRequestId,
      merchantRequestId: result.MerchantRequestID || '',
      resultCode: result.ResultCode,
      resultDesc,
      mpesaReceiptNumber: meta.MpesaReceiptNumber || null,
      amount: meta.Amount ? Number(meta.Amount) : null,
      phone: meta.PhoneNumber ? String(meta.PhoneNumber) : null,
      success,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    if (!success) return DARAJA_OK;

    // 2. Find the matching pending transaction
    const txSnap = await db.collection('transactions')
      .where('checkoutRequestId', '==', checkoutRequestId)
      .limit(1)
      .get();

    if (txSnap.empty) {
      console.warn('[Callback] ORPHANED PAYMENT — no matching transaction:', checkoutRequestId, meta.MpesaReceiptNumber);
      return DARAJA_OK;
    }

    const txRef  = txSnap.docs[0].ref;
    const txData = txSnap.docs[0].data();
    const paidAmount = meta.Amount ? Number(meta.Amount) : null;
    const paidPhone = meta.PhoneNumber ? String(meta.PhoneNumber) : null;

    if (txData.status === 'completed') return DARAJA_OK;
    if (paidAmount !== Number(txData.amount || 0)) {
      console.warn('[Callback] Amount mismatch:', { checkoutRequestId, expected: txData.amount, paidAmount });
      return DARAJA_OK;
    }
    if (paidPhone && String(txData.phone || '') !== paidPhone) {
      console.warn('[Callback] Phone mismatch:', { checkoutRequestId, expected: txData.phone, paidPhone });
      return DARAJA_OK;
    }
    const darajaVerified = await verifyDarajaCheckout(checkoutRequestId);
    if (!darajaVerified) {
      console.warn('[Callback] Daraja verification failed; refusing to complete transaction:', checkoutRequestId);
      return DARAJA_OK;
    }

    // 3. Mark transaction as completed
    await txRef.update({
      status: 'completed',
      mpesaReceiptNumber: meta.MpesaReceiptNumber || null,
      paidAt: admin.firestore.FieldValue.serverTimestamp()
    });
    console.log(`[Callback] Transaction ${txRef.id} → completed. Receipt: ${meta.MpesaReceiptNumber}`);

    // 4. Act on payment type
    const { type: payType, listingId, userId } = txData;

    if (payType === 'listing_fee' && listingId) {
      // Move listing into admin review queue
      await db.collection('listings').doc(listingId).update({
        feePaid: true,
        status: 'pending_review'
      });
      console.log(`[Callback] Listing ${listingId} → pending_review`);
    }

    if (payType === 'promotion' && listingId) {
      const promotedUntil = Date.now() + 7 * 24 * 3600 * 1000;
      await db.collection('listings').doc(listingId).update({
        promoted: true,
        promotedUntil
      });
      console.log(`[Callback] Listing ${listingId} → promoted for 7 days`);
    }

    if (payType === 'premium' && userId) {
      const premiumUntil = Date.now() + 30 * 24 * 3600 * 1000;
      await db.collection('users').doc(userId).update({
        isPremiumSeller: true,
        premiumUntil
      });
      console.log(`[Callback] User ${userId} → premium for 30 days`);
    }

    if (payType === 'ticket') {
      const ticketSnap = await db.collection('tickets')
        .where('checkoutRequestId', '==', checkoutRequestId)
        .limit(1)
        .get();
      if (!ticketSnap.empty) {
        await ticketSnap.docs[0].ref.update({
          status: 'paid',
          paidAt: admin.firestore.FieldValue.serverTimestamp(),
          mpesaReceiptNumber: meta.MpesaReceiptNumber || null
        });
        console.log(`[Callback] Ticket ${ticketSnap.docs[0].id} paid`);
      }
    }

    if (payType === 'viewing_deposit' || payType === 'deposit') {
      const bookingSnap = await db.collection('bookings')
        .where('checkoutRequestId', '==', checkoutRequestId)
        .limit(1)
        .get();
      if (!bookingSnap.empty) {
        await bookingSnap.docs[0].ref.update({
          status: 'paid',
          paidAt: admin.firestore.FieldValue.serverTimestamp(),
          mpesaReceiptNumber: meta.MpesaReceiptNumber || null
        });
        console.log(`[Callback] Booking ${bookingSnap.docs[0].id} paid`);
      }
    }

  } catch (err) {
    // NEVER crash — payment happened, log everything for manual recovery
    console.error('[Callback] ERROR — payment may not be recorded:', err.message);
    console.error('[Callback] Manual recovery needed:', { checkoutRequestId, meta });
  }

  return DARAJA_OK;
};
