import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Ethical Launchpad (Plant VC) — Kindred',
  description:
    'Discover and back vetted cruelty-free biomaterials, precision fermentation, and plant-based food startups.',
};

const STARTUPS = [
  {
    name: 'MycoStrides Labs',
    sector: 'Biomaterials',
    raised: '$420,000',
    goal: '$500,000',
    pct: 84,
    summary: 'Zero-plastic mycelium leather footwear replacing bovine hides with 91% lower water footprint.',
  },
  {
    name: 'KojiCraft Dairy',
    sector: 'Precision Fermentation',
    raised: '$310,000',
    goal: '$400,000',
    pct: 78,
    summary: 'Animal-free casein cheeses cultured via traditional koji fermentation with zero factory farming.',
  },
  {
    name: 'KelpPack Circular',
    sector: 'Ocean Packaging',
    raised: '$195,000',
    goal: '$250,000',
    pct: 78,
    summary: 'Home-compostable seaweed film sachets eliminating single-use plastics for ethical grocers.',
  },
  {
    name: 'OatPulse Robotics',
    sector: 'Agri-Tech',
    raised: '$265,000',
    goal: '$350,000',
    pct: 76,
    summary: 'Autonomous regenerative oat & pulse crop weeding with zero synthetic herbicides.',
  },
];

export default function EthicalLaunchpadPage() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '44px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: '44px' }}>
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
          CRUELTY-FREE PLANT VC &amp; GRANTS
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.9rem)', fontWeight: 800, marginTop: '16px', marginBottom: '12px', letterSpacing: '-0.03em' }}>
          Ethical Launchpad
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '16.5px', maxWidth: '660px', margin: '0 auto' }}>
          Community-vetted plant-based, biomaterial, and zero-slaughter founders raising transparent micro-grants and climate capital.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))',
          gap: '18px',
          marginBottom: '36px',
        }}
      >
        {STARTUPS.map(s => (
          <div key={s.name} className="glass-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#38EF7D', letterSpacing: '0.06em' }}>
                {s.sector.toUpperCase()}
              </span>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>
                {s.pct}% funded
              </span>
            </div>
            <h2 style={{ fontSize: '19px', fontWeight: 800, marginBottom: '8px' }}>{s.name}</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55, marginBottom: '16px' }}>
              {s.summary}
            </p>
            <div style={{ height: '7px', background: 'rgba(255,255,255,0.08)', borderRadius: '999px', overflow: 'hidden', marginBottom: '10px' }}>
              <div style={{ width: `${s.pct}%`, height: '100%', background: 'linear-gradient(90deg, #11998E, #38EF7D)', borderRadius: '999px' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', color: 'rgba(255,255,255,0.65)' }}>
              <span><strong style={{ color: '#fff' }}>{s.raised}</strong> raised</span>
              <span>Goal: {s.goal}</span>
            </div>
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
          Back Founders in Kindred App
        </a>
      </div>
    </div>
  );
}
