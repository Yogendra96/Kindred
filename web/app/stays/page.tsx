import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { StaysExplorer, type StayItem } from '../../components/StaysExplorer';

export const metadata: Metadata = {
  title: 'Vegan Stays & Sanctuary Homestays — Kindred',
  description:
    'Book 100% plant-based homestays, farm sanctuary cottages, and eco-villas tagged with OpenStreetMap diet:vegan=only. Every night booked directly sponsors rescued animals.',
};

const STAYS: StayItem[] = [
  {
    id: 'catskill-cottage',
    name: 'Willow Brook Sanctuary Guest Cabin',
    location: 'Catskill, NY, USA',
    region: 'North America',
    price: 125,
    type: 'Sanctuary Cabin',
    emoji: '🏡',
    impact: 'Each night booked feeds 4 rescued cows and 8 sheep for a full week',
    osmTag: 'tourism=chalet;diet:vegan=only',
    tagline: 'Wake up next to rescued sheep and calves in the tranquil Hudson Valley.',
  },
  {
    id: 'kyoto-zen',
    name: 'Arashiyama Bamboo Vegan Machiya',
    location: 'Kyoto, Japan',
    region: 'Asia',
    price: 95,
    type: 'Guest House',
    emoji: '🎋',
    impact: 'Includes traditional Shojin Ryori organic Buddhist breakfast',
    osmTag: 'tourism=guest_house;diet:vegan=only',
    tagline: 'Traditional 120-year-old wooden Kyoto townhouse with private Zen moss garden.',
  },
  {
    id: 'tuscany-villa',
    name: 'Podere Melograno Olive Grove Retreat',
    location: 'San Gimignano, Italy',
    region: 'Europe',
    price: 110,
    type: 'Farm Stay',
    emoji: '🫒',
    impact: 'Sponsors 7 rescued Tuscan draft horses and 12 miniature donkeys',
    osmTag: 'tourism=farm_stay;diet:vegan=only',
    tagline: 'Biodynamic farmstay amid organic olive hills, cypress trees, and wood-fired sourdough.',
  },
  {
    id: 'chiangmai-treehouse',
    name: 'Baan Dok Mai Organic Sanctuary Eco-Lodge',
    location: 'Chiang Mai, Thailand',
    region: 'Asia',
    price: 65,
    type: 'Eco-Lodge',
    emoji: '🌴',
    impact: 'Funds hands-off elephant retirement in the Mae Taeng valley',
    osmTag: 'tourism=camp_site;diet:vegan=only',
    tagline: 'Open-air teakwood treehouse perched above organic fruit orchards.',
  },
];

export default function StaysPage() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <span
          style={{
            background: 'rgba(56, 239, 125, 0.15)',
            color: '#38EF7D',
            fontSize: '12px',
            fontWeight: 800,
            padding: '4px 12px',
            borderRadius: '12px',
            border: '1px solid #38EF7D',
          }}
        >
          OPENSTREETMAP DIET:VEGAN=ONLY
        </span>
        <h1 style={{ fontSize: '40px', fontWeight: 900, marginTop: '12px', marginBottom: '8px' }}>
          Vegan Stays &amp; Sanctuaries
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '16px' }}>
          100% plant kitchens, down-free bedding, and direct financial sponsorship for farm animal sanctuaries.
        </p>
      </div>

      <Suspense fallback={null}>
        <StaysExplorer stays={STAYS} />
      </Suspense>
    </div>
  );
}
