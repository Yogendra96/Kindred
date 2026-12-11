import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Spatial Carbon Twin — Kindred',
  description:
    'Simulate diet, transit, energy, and remote-work lifestyle shifts to project annual CO2e reductions.',
};

const SCENARIOS = [
  {
    title: '100% Plant-Based Diet',
    delta: '-1.4 tons CO2e / yr',
    badge: 'FOOD',
    color: '#38EF7D',
    desc: 'Eliminates dairy and livestock supply-chain methane while sparing ~365 farmed animals annually.',
  },
  {
    title: 'EV / Micro-Mobility Commute',
    delta: '-1.9 tons CO2e / yr',
    badge: 'TRANSIT',
    color: '#00B4DB',
    desc: 'Replaces solo ICE car trips with rail, e-bike, or zero-emission transit synced via Smart Devices.',
  },
  {
    title: 'Remote Work (4 Days/Wk)',
    delta: '-0.8 tons CO2e / yr',
    badge: 'LIFESTYLE',
    color: '#A78BFA',
    desc: 'Cuts peak-hour commuting emissions and office HVAC overhead.',
  },
  {
    title: 'Community Solar + Heat Pump',
    delta: '-1.2 tons CO2e / yr',
    badge: 'ENERGY',
    color: '#F2C94C',
    desc: 'Shifts household electricity to verified renewable microgrids.',
  },
];

export default function CarbonTwinPage() {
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
          AI-POWERED DIGITAL LIFESTYLE MODEL
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.9rem)', fontWeight: 800, marginTop: '16px', marginBottom: '12px', letterSpacing: '-0.03em' }}>
          Spatial Carbon Twin
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '16.5px', maxWidth: '660px', margin: '0 auto' }}>
          Model how everyday food, transit, and energy choices compound over 12 months—and sync your twin directly with the Kindred mobile app.
        </p>
      </div>

      {/* Projected Summary Bar */}
      <div
        className="glass-card"
        style={{
          padding: '24px 28px',
          marginBottom: '28px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: '20px',
          textAlign: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: '#38EF7D' }}>-5.3 t</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.58)', fontWeight: 700 }}>Projected Annual Reduction</div>
        </div>
        <div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: '#00B4DB' }}>88 / 100</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.58)', fontWeight: 700 }}>Simulated ESG Rating</div>
        </div>
        <div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: '#FF6B8B' }}>365+</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.58)', fontWeight: 700 }}>Animal Lives Spared / Yr</div>
        </div>
        <div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: '#F2C94C' }}>4.2 kg</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.58)', fontWeight: 700 }}>Daily Target Ceiling</div>
        </div>
      </div>

      {/* Scenario Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))',
          gap: '18px',
          marginBottom: '36px',
        }}
      >
        {SCENARIOS.map(item => (
          <div key={item.title} className="glass-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  color: item.color,
                  background: `${item.color}18`,
                  border: `1px solid ${item.color}44`,
                  padding: '3px 9px',
                  borderRadius: '999px',
                }}
              >
                {item.badge}
              </span>
              <span style={{ fontSize: '14px', fontWeight: 800, color: item.color }}>{item.delta}</span>
            </div>
            <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>{item.title}</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>{item.desc}</p>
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
          Run Live Simulation in Kindred App
        </a>
      </div>
    </div>
  );
}
