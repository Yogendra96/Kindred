import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Privacy Policy — Kindred',
  description:
    'Kindred Privacy Policy: GDPR & India DPDP Act 2023 compliance, 350m geohash spatial fuzzing, zero exact GPS storage, and 1-tap account deletion.',
};

export default function PrivacyPolicyPage() {
  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '48px 24px' }}>
      <span
        style={{
          background: 'rgba(56, 239, 125, 0.15)',
          color: '#38EF7D',
          fontSize: '12px',
          fontWeight: '800',
          padding: '4px 12px',
          borderRadius: '12px',
          border: '1px solid #38EF7D',
        }}
      >
        LAST UPDATED: DECEMBER 1, 2026
      </span>
      <h1 style={{ fontSize: '36px', fontWeight: '900', marginTop: '16px', marginBottom: '12px' }}>
        Kindred Privacy Policy
      </h1>
      <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '16px', marginBottom: '32px' }}>
        Kindred Earth Inc. (&ldquo;Kindred&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) builds
        privacy-first ethical, plant-based, and climate impact tools. Privacy is an architectural
        guarantee across our mobile app and web portal.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <section style={cardStyle}>
          <h2 style={h2Style}>1. Information We Collect</h2>
          <ul style={listStyle}>
            <li>
              <strong>Account Details:</strong> Email address, display name, and optional profile
              biography, pronouns, and links for your Ethical Business Card.
            </li>
            <li>
              <strong>Impact &amp; Carbon Logs:</strong> Plant-based choices, transit logs, and
              product scans you choose to record in your Carbon Twin.
            </li>
            <li>
              <strong>Fuzzed Proximity (Kindred Beacon):</strong> When Beacon is enabled and Ghost
              Mode is off, your device emits a 300m&ndash;500m geohash-fuzzed neighborhood cell. We
              never store exact raw GPS coordinates on our servers.
            </li>
            <li>
              <strong>Camera &amp; Photos:</strong> Used solely on-device or during explicit user
              actions for barcode/food scanning, QR contact exchange, or avatar uploads.
            </li>
          </ul>
        </section>

        <section style={cardStyle}>
          <h2 style={h2Style}>2. How We Use &amp; Protect Data</h2>
          <p style={pStyle}>
            We process data to power your personal carbon dashboard, enable mutual-consent community
            waves, export vCard files you request, and issue verifiable sanctuary donation
            certificates. We do <strong>not</strong> sell personal data to third-party brokers.
          </p>
          <p style={{ ...pStyle, marginTop: '10px' }}>
            Infrastructure partners include Google Firebase (Authentication, Cloud Firestore,
            Crashlytics) and Sentry for crash diagnostics. Regional ad consent can be managed inside
            Profile &rarr; Ad Privacy Preferences.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={h2Style}>3. Your Rights &amp; Instant Account Deletion</h2>
          <p style={pStyle}>
            Pursuant to GDPR, CCPA, and India&apos;s Digital Personal Data Protection (DPDP) Act
            2023, you may export or permanently erase your data at any time:
          </p>
          <ul style={{ ...listStyle, marginTop: '10px' }}>
            <li>
              <strong>In-App Deletion:</strong> Open the Kindred mobile app &rarr;{' '}
              <em>Profile &rarr; Account &rarr; Delete Account</em> to immediately purge your
              Firestore records, subcollections, local storage, and authentication credentials.
            </li>
            <li>
              <strong>Data Export:</strong> Select <em>Profile &rarr; Account &rarr; Export My Data</em>.
            </li>
          </ul>
        </section>

        <section style={cardStyle}>
          <h2 style={h2Style}>4. Age Requirement &amp; Contact</h2>
          <p style={pStyle}>
            Kindred is intended for individuals aged 13 and older. For privacy requests or DPDP
            grievance redressal (48-hour SLA), contact our Privacy Redressal Cell at{' '}
            <a href="mailto:grievance@kindred.earth" style={{ color: '#38EF7D', fontWeight: '700' }}>
              grievance@kindred.earth
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '16px',
  padding: '24px',
};

const h2Style: React.CSSProperties = {
  fontSize: '20px',
  fontWeight: '800',
  marginBottom: '10px',
  color: '#fff',
};

const pStyle: React.CSSProperties = {
  color: 'rgba(255,255,255,0.75)',
  fontSize: '15px',
  lineHeight: 1.65,
};

const listStyle: React.CSSProperties = {
  paddingLeft: '20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  color: 'rgba(255,255,255,0.75)',
  fontSize: '15px',
  lineHeight: 1.6,
};
