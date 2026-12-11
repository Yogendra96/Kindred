'use client';

import Link from 'next/link';
import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div style={{ maxWidth: '560px', margin: '0 auto', padding: '72px 24px', textAlign: 'center' }}>
      <div className="glass-card" style={{ padding: '40px 28px' }}>
        <span
          style={{
            display: 'inline-block',
            background: 'rgba(255, 107, 139, 0.14)',
            color: '#FF6B8B',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            padding: '4px 12px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 107, 139, 0.35)',
            marginBottom: '16px',
          }}
        >
          RUNTIME ERROR
        </span>
        <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '10px', letterSpacing: '-0.02em' }}>
          Something went wrong
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', marginBottom: '24px', lineHeight: 1.55 }}>
          {error?.message || 'An unexpected error occurred while rendering this page.'}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              background: '#38EF7D',
              color: '#0A0F1D',
              padding: '12px 22px',
              borderRadius: '14px',
              fontWeight: 800,
              fontSize: '14px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Try Again
          </button>
          <Link
            href="/"
            style={{
              background: 'rgba(255,255,255,0.06)',
              color: '#FFFFFF',
              padding: '12px 22px',
              borderRadius: '14px',
              fontWeight: 700,
              fontSize: '14px',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
