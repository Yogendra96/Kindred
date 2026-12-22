import type { Metadata } from 'next';
import React from 'react';
import { KitchenLab } from '../../components/KitchenLab';
import { Breadcrumbs } from '../../components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Vegan Kitchen Lab — Recipe Veganizer & Dorm Meals — Kindred',
  description:
    'Instantly swap eggs, dairy, butter, broth, and honey in any recipe, or browse minimal-kitchen no-stove and microwave vegan meals.',
};

export default function KitchenPage() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Vegan Kitchen Lab' }]} />
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <span
          style={{
            background: 'rgba(56, 239, 125, 0.14)',
            color: '#38EF7D',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            padding: '5px 12px',
            borderRadius: '12px',
            border: '1px solid rgba(56, 239, 125, 0.35)',
          }}
        >
          OFFLINE-FIRST PLANT COOKING TOOLS
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, marginTop: '14px', marginBottom: '10px', letterSpacing: '-0.03em' }}>
          Vegan Kitchen Lab
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '16px', maxWidth: '640px', margin: '0 auto' }}>
          Convert any family recipe in seconds or find fast plant-based meals built for dorm rooms, travel kettles, and tiny kitchens.
        </p>
      </div>
      <KitchenLab />
    </div>
  );
}
