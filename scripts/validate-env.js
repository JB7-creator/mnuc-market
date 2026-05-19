const required = [
  'MPESA_CONSUMER_KEY',
  'MPESA_CONSUMER_SECRET',
  'MPESA_PASSKEY',
  'STRIPE_SECRET_KEY',
  'CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET'
];
const missing = required.filter(key => !String(process.env[key] || '').trim());
const hasFirebaseAdminSecret = [
  'FIREBASE_SERVICE_ACCOUNT_JSON',
  'FIREBASE_SERVICE_ACCOUNT_BASE64',
  'FIREBASE_SERVICE_ACCOUNT_PATH'
].some(key => String(process.env[key] || '').trim());
const strictDeploySecrets = String(process.env.REQUIRE_DEPLOY_SECRETS || '').toLowerCase() === 'true';

if (strictDeploySecrets && missing.length) {
  console.error(`Missing required deployment environment variables: ${missing.join(', ')}`);
  process.exit(1);
}

if (strictDeploySecrets && !hasFirebaseAdminSecret) {
  console.error('Missing Firebase Admin credentials: set FIREBASE_SERVICE_ACCOUNT_JSON or FIREBASE_SERVICE_ACCOUNT_BASE64 in Netlify environment variables.');
  process.exit(1);
}

if (missing.length || !hasFirebaseAdminSecret) {
  const missingFirebase = hasFirebaseAdminSecret ? [] : ['FIREBASE_SERVICE_ACCOUNT_JSON or FIREBASE_SERVICE_ACCOUNT_BASE64'];
  console.warn(`Deploying without live payment/admin secrets. Missing: ${[...missing, ...missingFirebase].join(', ')}.`);
  console.warn('Set REQUIRE_DEPLOY_SECRETS=true in Netlify when you are ready to enforce production payment credentials.');
} else {
  console.log('Required deployment environment variables are present.');
}
// CODEX FIX: Fails Netlify builds clearly when payment credentials are missing.
// CODEX FIX: Also validates Firebase Admin credentials required by Netlify Functions.
// CODEX FIX: Allows demo/static deploys without secrets unless strict production validation is enabled.
