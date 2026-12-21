import type { Metadata } from 'next';
import React from 'react';
import { fetchPublicFirestoreCollection } from '../../lib/firestorePublic';
import { RescuesExplorer, type RescueBillItem, type SanctuaryItem } from '../../components/RescuesExplorer';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { ShareButton } from '../../components/ShareButton';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Animal Rescue Sponsorships & Farm Sanctuaries — Kindred',
  description:
    'Direct transparent micro-donations to verified farm animal sanctuaries: Catskill, Woodstock, Peepal Farm, and Dean Farm Trust. Sponsor meals and veterinary bills.',
};

type RescueBillDoc = RescueBillItem;

const STARTER_BILLS: RescueBillDoc[] = [
  {
    id: 'bill-barnaby-calf',
    animalName: 'Barnaby',
    speciesEmoji: '🐮',
    sanctuaryName: 'Catskill Animal Sanctuary',
    sanctuaryLocation: 'Saugerties, NY, USA',
    sanctuaryFlag: '🇺🇸',
    billTitle: '3-Day Pediatric Formula & Warm Blanket',
    billCategory: 'Nutrition',
    totalBillAmount: 8.5,
    story:
      'Rescued at 4 days old from a dairy auction. Barnaby needs warm electrolyte milk replacer 4 times daily to build his strength.',
    urgentLevel: 'Immediate',
    fundedPercent: 20,
  },
  {
    id: 'bill-sheru-dog',
    animalName: 'Sheru',
    speciesEmoji: '🐕',
    sanctuaryName: 'Peepal Farm Animal Rescue',
    sanctuaryLocation: 'Dharamsala, India',
    sanctuaryFlag: '🇮🇳',
    billTitle: 'Surgical Fracture Splint & Pain Injections',
    billCategory: 'Emergency Surgery',
    totalBillAmount: 14.0,
    story:
      'Hit on a mountain road, Sheru suffered a broken hind tibia. Funds cover X-rays, antibiotics, and daily sterile wound dressings.',
    urgentLevel: 'Immediate',
    fundedPercent: 45,
  },
  {
    id: 'bill-clover-sheep',
    animalName: 'Clover & Pip',
    speciesEmoji: '🐑',
    sanctuaryName: 'Woodstock Farm Sanctuary',
    sanctuaryLocation: 'High Falls, NY, USA',
    sanctuaryFlag: '🇺🇸',
    billTitle: 'Winter Alfalfa Hay Bale & Hoof Trimming',
    billCategory: 'Nutrition',
    totalBillAmount: 11.0,
    story:
      'Saved together from backyard slaughter. Clover needs high-protein organic alfalfa hay and therapeutic hoof care for winter.',
    urgentLevel: 'High',
    fundedPercent: 10,
  },
];

const RESCUES: SanctuaryItem[] = [
  {
    id: 'shelter-catskill',
    name: 'Catskill Animal Sanctuary',
    location: 'Saugerties, NY, USA 🇺🇸',
    residents: 240,
    emoji: '🐮',
    urgentNeed: 'Emergency winter alfalfa hay and senior cow joint supplements',
    mealCost: 5,
    tagline: 'Rescuing farm animals from cruelty, neglect, and slaughter since 2001.',
  },
  {
    id: 'shelter-peepal',
    name: 'Peepal Farm Animals Recovery',
    location: 'Dharamsala, Himachal Pradesh, India 🇮🇳',
    residents: 180,
    emoji: '🐕',
    urgentNeed: 'Street cow surgical trauma unit & rabies vaccination kits',
    mealCost: 2,
    tagline: 'Treating injured stray animals and advocating for animal-free rural living.',
  },
  {
    id: 'shelter-woodstock',
    name: 'Woodstock Farm Sanctuary',
    location: 'High Falls, NY, USA 🇺🇸',
    residents: 380,
    emoji: '🐑',
    urgentNeed: 'Pasture fencing repairs and avian flu quarantine shelter',
    mealCost: 4,
    tagline: 'Connecting animals with people to advance ethical vegan living.',
  },
  {
    id: 'shelter-dean',
    name: 'Dean Farm Trust Animal Sanctuary',
    location: 'Chepstow, Wales, UK 🇬🇧',
    residents: 190,
    emoji: '🐖',
    urgentNeed: 'Straw bedding bales and rescued ex-commercial pig health checks',
    mealCost: 3,
    tagline: 'Compassionate lifetime sanctuary for rescued ex-farming animals.',
  },
];

export default async function RescuesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; animal?: string }>;
}) {
  const query = await searchParams;
  const cloudBills = await fetchPublicFirestoreCollection<RescueBillDoc>('rescueBills', 12);
  const activeBills =
    cloudBills.length > 0 ? cloudBills.filter(b => b.animalName && b.billTitle) : STARTER_BILLS;
  const billsToDisplay = activeBills.length > 0 ? activeBills : STARTER_BILLS;

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Animal Rescues' }]} />
        <ShareButton
          title="Kindred Animal Rescue Hub"
          text="Sponsor verified farm animal sanctuary meals and emergency vet bills."
          path="/rescues"
        />
      </div>
      {query?.status === 'success' && (
        <div
          style={{
            background: 'rgba(56, 239, 125, 0.14)',
            border: '1px solid #38EF7D',
            borderRadius: '14px',
            padding: '16px 20px',
            marginBottom: '28px',
            color: '#fff',
          }}
        >
          <strong style={{ color: '#38EF7D' }}>🎉 Thank you for sponsoring!</strong>{' '}
          Your contribution for <strong>{query.animal || 'a sanctuary resident'}</strong> has been received and queued for webhook ledger confirmation.
        </div>
      )}

      {query?.status === 'cancelled' && (
        <div
          style={{
            background: 'rgba(242, 201, 76, 0.14)',
            border: '1px solid #F2C94C',
            borderRadius: '14px',
            padding: '16px 20px',
            marginBottom: '28px',
            color: '#fff',
          }}
        >
          Checkout was cancelled — no charge was made. You can sponsor any sanctuary bill anytime below.
        </div>
      )}

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span style={{
          background: 'rgba(255, 107, 107, 0.15)',
          color: '#FF6B6B',
          fontSize: '12px',
          fontWeight: '800',
          padding: '4px 12px',
          borderRadius: '12px',
          border: '1px solid #FF6B6B',
        }}>
          100% DIRECT SANCTUARY SPONSORSHIP
        </span>
        <h1 style={{ fontSize: '40px', fontWeight: '900', marginTop: '12px', marginBottom: '8px' }}>
          Animal Rescue Hub
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '16px' }}>
          Every dollar directly feeds and provides veterinary care for rescued cows, sheep, pigs, and companions.
        </p>
      </div>

      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255,107,139,0.2) 0%, rgba(56,239,125,0.15) 100%)',
          border: '1px solid rgba(255,107,139,0.35)',
          borderRadius: '20px',
          padding: '24px',
          marginBottom: '40px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
        }}
      >
        <div>
          <span
            style={{
              background: '#FF6B8B',
              color: '#fff',
              fontSize: '11px',
              fontWeight: '800',
              padding: '3px 8px',
              borderRadius: '8px',
            }}
          >
            MOBILE + WEB CHECKOUT
          </span>
          <h2 style={{ fontSize: '22px', fontWeight: '800', marginTop: '8px', marginBottom: '4px' }}>
            🐾 Swipe to Save: Urgent Itemized Animal Bills
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', maxWidth: '640px', margin: 0 }}>
            Sponsor itemized veterinary and nutrition bills right here via Stripe Card / Apple Pay, or open Swipe to Save inside the mobile app.
          </p>
        </div>
        <a
          href="kindred://rescueswipe"
          style={{
            background: '#FF6B8B',
            color: '#fff',
            padding: '12px 24px',
            borderRadius: '12px',
            fontWeight: '800',
            fontSize: '14px',
            textDecoration: 'none',
            display: 'inline-block',
          }}
        >
          Open Swipe to Save in App 📱
        </a>
      </div>

      <RescuesExplorer bills={billsToDisplay} sanctuaries={RESCUES} />
    </div>
  );
}
