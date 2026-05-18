#!/usr/bin/env node
require('dotenv').config();

const fs = require('fs/promises');
const path = require('path');
const minimist = require('minimist');
const { envValue } = require('./env-utils');
const {
  DEFAULT_LISTING_IMAGES,
  DEFAULT_LISTING_DESCRIPTIONS
} = require('../js/app.js');

const REPORT_PATH = path.resolve(process.cwd(), 'image-enrichment-report.json');

function parseArgs(argv=process.argv.slice(2)) {
  const args = minimist(argv, {
    boolean: ['preview', 'apply', 'overwrite'],
    alias: { 'overwrite-images': 'overwriteImages' },
    string: ['limit', 'out'],
    default: { preview: true, limit: 100 }
  });
  const apply = Boolean(args.apply);
  return {
    apply,
    preview: apply ? false : args.preview !== false,
    overwrite: Boolean(args.overwrite),
    overwriteImages: Boolean(args.overwriteImages),
    limit: Number(args.limit || 100),
    out: path.resolve(process.cwd(), args.out || REPORT_PATH)
  };
}

function fillImages(category, existing=[], overwriteImages=false) {
  const fallback = DEFAULT_LISTING_IMAGES[category] || DEFAULT_LISTING_IMAGES.other;
  if (overwriteImages) return fallback.slice(0, 3);
  return [...(existing || []).filter(Boolean), ...fallback].slice(0, 3);
}

function fillDescription(category, existing='', overwrite=false) {
  if (existing && !overwrite) return existing;
  return DEFAULT_LISTING_DESCRIPTIONS[category] || DEFAULT_LISTING_DESCRIPTIONS.other;
}

function loadAdmin() {
  const serviceAccountPath = envValue('FIREBASE_SERVICE_ACCOUNT_PATH');
  const projectId = envValue('FIREBASE_PROJECT_ID');
  if (!serviceAccountPath || !projectId) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_PATH and FIREBASE_PROJECT_ID are required.');
  }
  const admin = require('firebase-admin');
  const serviceAccount = require(path.resolve(serviceAccountPath));
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: projectId || serviceAccount.project_id
    });
  }
  return admin;
}

async function fetchListingDocs(admin, limit) {
  const snap = await admin.firestore()
    .collection('listings')
    .where('status', '==', 'active')
    .limit(limit)
    .get();
  return snap.docs;
}

async function run(options=parseArgs()) {
  const admin = loadAdmin();
  const docs = await fetchListingDocs(admin, options.limit);
  const candidates = docs.map(doc => {
    const data = doc.data();
    const images = fillImages(data.category, data.images || [], options.overwriteImages);
    const description = fillDescription(data.category, data.description, options.overwrite);
    return {
      id: doc.id,
      title: data.title || 'Untitled listing',
      category: data.category || 'other',
      previousImageCount: Array.isArray(data.images) ? data.images.length : 0,
      nextImageCount: images.length,
      images,
      description,
      willUpdateDescription: options.overwrite || !data.description
    };
  });

  const report = {
    generatedAt: new Date().toISOString(),
    preview: options.preview,
    apply: options.apply,
    overwriteDescriptions: options.overwrite,
    overwriteImages: options.overwriteImages,
    count: candidates.length,
    notes: [
      'Preview mode writes this report only.',
      'Images are optimized remote web fallback images intended for demos.',
      'For production, replace fallbacks with verified seller photos or licensed local photography.'
    ],
    candidates
  };

  await fs.writeFile(options.out, JSON.stringify(report, null, 2));

  if (options.apply) {
    const batch = admin.firestore().batch();
    for (const candidate of candidates) {
      batch.update(admin.firestore().collection('listings').doc(candidate.id), {
        images: candidate.images,
        description: candidate.description,
        imageAttribution: 'Optimized web fallback images for demo. Replace with verified seller/local photos before production.',
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
    }
    await batch.commit();
    report.applied = true;
    await fs.writeFile(options.out, JSON.stringify(report, null, 2));
  }

  return report;
}

if (require.main === module) {
  run(parseArgs()).then(report => {
    console.log(`Image enrichment report path: ${path.resolve(process.cwd(), parseArgs().out || REPORT_PATH)}`);
    console.log(`Prepared ${report.count} listing image updates.`);
    console.log(JSON.stringify(report.candidates.slice(0, 10).map(item => ({
      id: item.id,
      title: item.title,
      category: item.category,
      images: item.nextImageCount,
      willUpdateDescription: item.willUpdateDescription
    })), null, 2));
  }).catch(error => {
    console.error(error);
    process.exit(1);
  });
}

module.exports = { parseArgs, fillImages, fillDescription, run };
