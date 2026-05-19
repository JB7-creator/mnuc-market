const crypto = require('crypto');
const admin = require('firebase-admin');

function envValue(key, fallback = '') {
  const raw = process.env[key];
  if (raw === undefined || raw === null) return fallback;
  return String(raw).trim().replace(/,$/, '').replace(/^['"]|['"]$/g, '');
}

function json(statusCode, body) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  };
}

function initFirebaseApp() {
  if (admin.apps.length) return admin.apps[0];
  const projectId = envValue('FIREBASE_PROJECT_ID', 'mnuc-market');
  const serviceAccountJson = envValue('FIREBASE_SERVICE_ACCOUNT_JSON');
  const serviceAccountBase64 = envValue('FIREBASE_SERVICE_ACCOUNT_BASE64');
  const options = { projectId };
  if (serviceAccountJson) {
    options.credential = admin.credential.cert(JSON.parse(serviceAccountJson));
  } else if (serviceAccountBase64) {
    options.credential = admin.credential.cert(JSON.parse(Buffer.from(serviceAccountBase64, 'base64').toString('utf8')));
  } else {
    options.credential = admin.credential.applicationDefault();
  }
  return admin.initializeApp(options);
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

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204 };
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });

  let user;
  try { user = await requireUser(event); }
  catch (error) { return json(error.statusCode || 401, { error: error.message }); }

  const cloudName = envValue('CLOUDINARY_CLOUD_NAME');
  const apiKey = envValue('CLOUDINARY_API_KEY');
  const apiSecret = envValue('CLOUDINARY_API_SECRET');
  if (!cloudName || !apiKey || !apiSecret) {
    return json(503, { error: 'Cloudinary signed uploads are not configured.' });
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = `mnuc-market/${user.uid}`;
  const params = {
    folder,
    timestamp,
    transformation: 'c_limit,w_1600/q_auto/f_auto'
  };
  const payload = Object.keys(params)
    .sort()
    .map(key => `${key}=${params[key]}`)
    .join('&');
  const signature = crypto
    .createHash('sha1')
    .update(`${payload}${apiSecret}`)
    .digest('hex');

  return json(200, {
    cloudName,
    apiKey,
    folder,
    timestamp,
    transformation: params.transformation,
    signature
  });
};
