import type { Metadata } from 'next';
import React from 'react';
import { fetchPublicFirestoreCollection } from '../../lib/firestorePublic';
import { RescueSponsorButton } from '../../components/RescueSponsorButton';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Animal Rescue Sponsorships & Farm Sanctuaries — Kindred',
  description:
    'Direct transparent micro-donations to verified farm animal sanctuaries: Catskill, Woodstock, Peepal Farm, and Dean Farm Trust. Sponsor meals and veterinary bills.',
};

interface RescueBillDoc {
  id: string;
  animalName: string;
  speciesEmoji: string;
  sanctuaryName: string;
  sanctuaryLocation: string;
  sanctuaryFlag: string;
  billTitle: string;
  billCategory: string;
  totalBillAmount: number;
  story: string;
  urgentLevel: string;
  fundedPercent: number;
}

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

const RESCUES = [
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

      <h2 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '16px', color: '#fff' }}>
        🚨 Active Animal Medical &amp; Nutrition Bills
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          marginBottom: '48px',
        }}
      >
        {billsToDisplay.map(bill => (
          <div
            key={bill.id}
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,107,139,0.22)',
              borderRadius: '18px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontSize: '36px' }}>{bill.speciesEmoji}</span>
              <span
                style={{
                  background: 'rgba(255,107,139,0.18)',
                  color: '#FF6B8B',
                  fontSize: '11px',
                  fontWeight: '800',
                  padding: '4px 10px',
                  borderRadius: '10px',
                }}
              >
                {bill.urgentLevel} · {bill.billCategory}
              </span>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#fff', marginBottom: '4px' }}>
              {bill.animalName} — {bill.billTitle}
            </h3>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '10px' }}>
              {bill.sanctuaryFlag} {bill.sanctuaryName} · {bill.sanctuaryLocation}
            </p>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5, flex: 1, marginBottom: '14px' }}>
              {bill.story}
            </p>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '5px', color: '#8E8E93' }}>
                <span>Funded</span>
                <span style={{ color: '#38EF7D', fontWeight: '800' }}>{Math.min(100, Number(bill.fundedPercent || 0))}%</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${Math.min(100, Number(bill.fundedPercent || 0))}%`,
                    height: '100%',
                    background: '#38EF7D',
                  }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ whiteSpace: 'nowrap' }}>
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Bill Amount: </span>
                <span style={{ fontSize: '18px', fontWeight: '900', color: '#38EF7D' }}>
                  ${Number(bill.totalBillAmount).toFixed(2).replace(/\.00$/, '')}
                </span>
              </div>
              <RescueSponsorButton
                billId={bill.id}
                title={`${bill.animalName}: ${bill.billTitle}`}
                sanctuaryName={bill.sanctuaryName}
                amountUsd={Number(bill.totalBillAmount)}
                accentColor="#FF6B8B"
                textColor="#fff"
              />
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '16px', color: '#fff' }}>
        🏡 Verified Partner Sanctuaries
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))', gap: '20px' }}>
        {RESCUES.map(rescue => (
          <div
            key={rescue.id}
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>{rescue.emoji}</div>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', marginBottom: '4px' }}>
              📍 {rescue.location}
            </span>
            <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '6px', color: '#fff' }}>
              {rescue.name}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '13px', lineHeight: '1.4', marginBottom: '14px', flex: '1' }}>
              {rescue.tagline}
            </p>
            <div style={{ background: 'rgba(255,255,255,0.06)', padding: '10px', borderRadius: '10px', marginBottom: '16px', fontSize: '12px' }}>
              <span style={{ color: '#F2C94C', fontWeight: '700' }}>🚨 Urgent Need: </span>
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>{rescue.urgentNeed}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ whiteSpace: 'nowrap' }}>
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>Sponsor Meal: </span>
                <span style={{ fontSize: '18px', fontWeight: '900', color: '#38EF7D' }}>${rescue.mealCost}</span>
              </div>
              <RescueSponsorButton
                billId={rescue.id}
                title={`Meal Support — ${rescue.name}`}
                sanctuaryName={rescue.name}
                amountUsd={rescue.mealCost}
                label={`Donate $${rescue.mealCost} →`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
