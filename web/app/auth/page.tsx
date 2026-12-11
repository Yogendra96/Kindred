import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Account & App Sync — Kindred',
  description:
    'Sign in or sync your Kindred mobile profile, Ethical Bio Card, and Sanctuary Assurance history.',
};

export default function AuthPortalPage() {
  return (
    <div style={{ maxWidth: '520px', margin: '0 auto', padding: '56px 24px' }}>
      <div className="glass-card" style={{ padding: '32px 28px' }}>
        <span
          style={{
            display: 'inline-block',
            background: 'rgba(56, 239, 125, 0.14)',
            color: '#38EF7D',
            fontSize: '10.5px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            padding: '4px 10px',
            borderRadius: '999px',
            border: '1px solid rgba(56, 239, 125, 0.35)',
            marginBottom: '14px',
          }}
        >
          KINDRED ID &amp; SYNC
        </span>
        <h1 style={{ fontSize: '26px', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.02em' }}>
          Sync Your Kindred Account
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', marginBottom: '24px', lineHeight: 1.55 }}>
          Kindred uses local-first encrypted keys on iOS and Android. Open the mobile app to sign in with Google or Email and publish your live Ethical Bio Card.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <a
            href="kindred://home"
            style={{
              display: 'block',
              textAlign: 'center',
              background: '#38EF7D',
              color: '#0A0F1D',
              padding: '13px 20px',
              borderRadius: '14px',
              fontWeight: 800,
              fontSize: '14px',
            }}
          >
            Open Kindred Mobile App
          </a>
          <a
            href="/card"
            style={{
              display: 'block',
              textAlign: 'center',
              background: 'rgba(255,255,255,0.06)',
              color: '#FFFFFF',
              padding: '12px 20px',
              borderRadius: '14px',
              fontWeight: 700,
              fontSize: '13.5px',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            Preview Public Ethical Bio Cards
          </a>
        </div>
      </div>
    </div>
  );
}
