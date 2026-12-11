import Link from 'next/link';
import React from 'react';

export default function NotFound() {
  return (
    <div style={{ maxWidth: '560px', margin: '0 auto', padding: '72px 24px', textAlign: 'center' }}>
      <div className="glass-card" style={{ padding: '40px 28px' }}>
        <span
          style={{
            display: 'inline-block',
            background: 'rgba(56, 239, 125, 0.14)',
            color: '#38EF7D',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            padding: '4px 12px',
            borderRadius: '999px',
            border: '1px solid rgba(56, 239, 125, 0.35)',
            marginBottom: '16px',
          }}
        >
          404 · ROUTE NOT FOUND
        </span>
        <h1 style={{ fontSize: '30px', fontWeight: 800, marginBottom: '10px', letterSpacing: '-0.02em' }}>
          Lost in Orbit
        </h1>
        <p style={{ fontSize: '14.5px', color: 'rgba(255,255,255,0.65)', marginBottom: '24px', lineHeight: 1.55 }}>
          The page you&apos;re looking for doesn&apos;t exist or has moved. Return to the Kindred spatial portal to explore rescues, ethical cards, and climate tools.
        </p>
        <Link
          href="/"
          style={{
            display: 'inline-block',
            background: '#38EF7D',
            color: '#0A0F1D',
            padding: '12px 24px',
            borderRadius: '14px',
            fontWeight: 800,
            fontSize: '14px',
          }}
        >
          Back to Kindred Home
        </Link>
      </div>
    </div>
  );
}
