/**
 * seed-production-firestore.js
 *
 * One-command script to populate starter `rescueBills` and featured `ethicalCards`
 * into a live Firebase Firestore project once `google-services.json` and credentials
 * are connected.
 *
 * Usage:
 *   GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json node scripts/seed-production-firestore.js
 *   # Or against the Firebase Emulator:
 *   FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 node scripts/seed-production-firestore.js
 */

const path = require('path');
const { initializeApp, getApps } = require(path.resolve(__dirname, '../functions/node_modules/firebase-admin/app'));
const { getFirestore, FieldValue } = require(path.resolve(__dirname, '../functions/node_modules/firebase-admin/firestore'));

const STARTER_BILLS = [
  {
    id: 'bill-barnaby-calf',
    animalName: 'Barnaby',
    species: 'Calf',
    speciesEmoji: '🐮',
    sanctuaryName: 'Catskill Animal Sanctuary',
    sanctuaryLocation: 'Saugerties, NY, USA',
    sanctuaryFlag: '🇺🇸',
    billTitle: '3-Day Pediatric Formula & Warm Blanket',
    billCategory: 'Nutrition',
    totalBillAmount: 8.5,
    fundedAmountCents: 170,
    fundedPercent: 20,
    sponsorsCount: 1,
    story:
      'Rescued at 4 days old from a dairy auction. Barnaby needs warm electrolyte milk replacer 4 times daily to build his strength.',
    urgentLevel: 'Immediate',
    daysLeft: 2,
    items: [
      { name: 'Electrolyte Calf Formula (3 Days)', cost: 5.5 },
      { name: 'Sterilized Feeding Bottle & Teat', cost: 3.0 },
    ],
    guardianPerk: 'Personal photo update of Barnaby drinking his formula in his fleece coat.',
  },
  {
    id: 'bill-sheru-dog',
    animalName: 'Sheru',
    species: 'Dog',
    speciesEmoji: '🐕',
    sanctuaryName: 'Peepal Farm Animal Rescue',
    sanctuaryLocation: 'Dharamsala, Himachal Pradesh, India',
    sanctuaryFlag: '🇮🇳',
    billTitle: 'Surgical Fracture Splint & Pain Injections',
    billCategory: 'Emergency Surgery',
    totalBillAmount: 14.0,
    fundedAmountCents: 630,
    fundedPercent: 45,
    sponsorsCount: 2,
    story:
      'Hit by a speeding truck on a mountain road, Sheru suffered a broken hind tibia. Funds cover X-rays, antibiotics, and sterile wound dressings.',
    urgentLevel: 'Immediate',
    daysLeft: 1,
    items: [
      { name: 'X-Ray Diagnostics & Splinting', cost: 7.0 },
      { name: 'Pain Relief & Antibiotic Regimen', cost: 4.5 },
      { name: 'Medicated Wound Dressings', cost: 2.5 },
    ],
    guardianPerk: 'Video call with Sheru and clinic vet during his bandage change.',
  },
  {
    id: 'bill-clover-sheep',
    animalName: 'Clover & Pip',
    species: 'Sheep',
    speciesEmoji: '🐑',
    sanctuaryName: 'Woodstock Farm Sanctuary',
    sanctuaryLocation: 'High Falls, NY, USA',
    sanctuaryFlag: '🇺🇸',
    billTitle: 'Winter Alfalfa Hay Bale & Hoof Trimming',
    billCategory: 'Nutrition',
    totalBillAmount: 11.0,
    fundedAmountCents: 110,
    fundedPercent: 10,
    sponsorsCount: 1,
    story:
      'Clover was saved from a backyard slaughter operation along with her lamb Pip. She needs high-protein second-cut alfalfa hay for winter.',
    urgentLevel: 'High',
    daysLeft: 4,
    items: [
      { name: 'Organic Second-Cut Alfalfa Hay Bale', cost: 8.0 },
      { name: 'Therapeutic Hoof Trimming & Zinc Dip', cost: 3.0 },
    ],
    guardianPerk: 'Digital Guardian Certificate with Clover and Pip’s portrait.',
  },
];

async function run() {
  if (!getApps().length) {
    initializeApp({
      projectId: process.env.GCLOUD_PROJECT || process.env.FIREBASE_PROJECT_ID || 'kindred-prod',
    });
  }
  const db = getFirestore();

  for (const bill of STARTER_BILLS) {
    await db
      .collection('rescueBills')
      .doc(bill.id)
      .set(
        {
          ...bill,
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );
    console.log(`Seeded rescueBills/${bill.id}`);
  }
  console.log('Done seeding Kindred production collections.');
}

run().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
