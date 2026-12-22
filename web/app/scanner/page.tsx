import type { Metadata } from 'next';
import React from 'react';
import { IngredientDecoder } from '../../components/IngredientDecoder';

export const metadata: Metadata = {
  title: 'Reality Lens AI Scanner — Kindred',
  description:
    'Scan groceries, cosmetics, and receipts for instant carbon footprint and cruelty-free ingredient verification.',
};

const SAMPLE_SCANS = [
  {
    item: 'Oat Barista Blend (1L)',
    verdict: '100% Vegan · Low Impact',
    co2: '0.45 kg CO2e',
    color: '#38EF7D',
    notes: '90% lower water & land use than dairy milk; recyclable Tetra Pak.',
  },
  {
    item: 'Mycelium Everyday Sneaker',
    verdict: 'Cruelty-Free · Biomaterial',
    co2: '3.2 kg CO2e',
    color: '#00B4DB',
    notes: 'Zero bovine leather or PU plastics; compostable natural rubber sole.',
  },
  {
    item: 'Artisanal Cashew Wheel',
    verdict: '100% Vegan · Fair-Trade',
    co2: '0.85 kg CO2e',
    color: '#38EF7D',
    notes: 'Cultured without animal rennet; supports smallholder cooperatives.',
  },
  {
    item: 'Conventional Beef Burger',
    verdict: 'High Carbon Alert',
    co2: '6.8 kg CO2e',
    color: '#FF6B8B',
    notes: 'Suggest swapping for plant-based patty (-88% CO2e per serving).',
  },
];

export default function ScannerPage() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '44px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: '44px' }}>
        <span
          style={{
            background: 'rgba(0, 180, 219, 0.14)',
            color: '#00B4DB',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            padding: '5px 12px',
            borderRadius: '12px',
            border: '1px solid rgba(0, 180, 219, 0.35)',
          }}
        >
          COMPUTER VISION &amp; INGREDIENT AUDIT
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.9rem)', fontWeight: 800, marginTop: '16px', marginBottom: '12px', letterSpacing: '-0.03em' }}>
          Reality Lens AI Scanner
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '16.5px', maxWidth: '660px', margin: '0 auto' }}>
          Point your mobile camera at any barcode, menu, or receipt to detect hidden animal-derived ingredients and real-time lifecycle emissions.
        </p>
      </div>

      <IngredientDecoder />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))',
          gap: '18px',
          marginBottom: '36px',
        }}
      >
        {SAMPLE_SCANS.map(s => (
          <div key={s.item} className="glass-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: s.color }}>{s.verdict}</span>
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#fff' }}>{s.co2}</span>
            </div>
            <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>{s.item}</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>{s.notes}</p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <a
          href="kindred://home"
          style={{
            display: 'inline-block',
            background: '#38EF7D',
            color: '#0A0F1D',
            padding: '13px 26px',
            borderRadius: '14px',
            fontWeight: 800,
            fontSize: '14px',
          }}
        >
          Open Camera Scanner in App
        </a>
      </div>
    </div>
  );
}
