#!/usr/bin/env node
require('dotenv').config();

const fs = require('fs/promises');
const path = require('path');
const { envValue } = require('./env-utils');

const SITE_URL = (envValue('SITE_URL') || 'https://mnuc-marketplace.netlify.app').replace(/\/$/, '');
const STATIC_PAGES = [
  'index.html',
  'browse.html',
  'listing.html',
  'login.html',
  'signup.html',
  'post.html',
  'dashboard.html'
];

function urlEntry(loc, priority='0.7') {
  return [
    '  <url>',
    `    <loc>${loc}</loc>`,
    `    <lastmod>${new Date().toISOString().slice(0,10)}</lastmod>`,
    '    <changefreq>weekly</changefreq>',
    `    <priority>${priority}</priority>`,
    '  </url>'
  ].join('\n');
}

async function getListingUrls() {
  const serviceAccountPath = envValue('FIREBASE_SERVICE_ACCOUNT_PATH');
  const projectId = envValue('FIREBASE_PROJECT_ID');
  if (!serviceAccountPath || !projectId) return [];

  const admin = require('firebase-admin');
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(require(path.resolve(serviceAccountPath))),
      projectId
    });
  }

  const snap = await admin.firestore().collection('listings').where('status', '==', 'active').limit(5000).get();
  return snap.docs.map(doc => `${SITE_URL}/listing.html?id=${encodeURIComponent(doc.id)}`);
}

async function main() {
  const staticUrls = STATIC_PAGES.map(page => `${SITE_URL}/${page === 'index.html' ? '' : page}`);
  const listingUrls = await getListingUrls().catch(error => {
    console.warn(`Skipping Firestore listing URLs: ${error.message}`);
    return [];
  });
  const entries = [
    ...staticUrls.map((url, i) => urlEntry(url, i === 0 ? '1.0' : '0.7')),
    ...listingUrls.map(url => urlEntry(url, '0.8'))
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
  await fs.writeFile(path.resolve(process.cwd(), 'sitemap.xml'), xml);
  console.log(`Wrote sitemap.xml with ${entries.length} URLs.`);
}

if (require.main === module) {
  main().catch(error => {
    console.error(error);
    process.exit(1);
  });
}

module.exports = { getListingUrls, urlEntry };
