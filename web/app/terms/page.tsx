import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Terms of Service — Kindred',
  description:
    'Terms of Service and Community Guidelines for Kindred Earth Inc. ethical mobile super-app and companion web portal.',
};

export default function TermsOfServicePage() {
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
        EFFECTIVE DATE: DECEMBER 1, 2026
      </span>
      <h1 style={{ fontSize: '36px', fontWeight: '900', marginTop: '16px', marginBottom: '12px' }}>
        Kindred Terms of Service
      </h1>
      <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '16px', marginBottom: '32px' }}>
        Welcome to Kindred. By creating an account or accessing kindred.earth services, you agree to
        uphold our community standards for safety, transparency, and cruelty-free collaboration.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <section style={cardStyle}>
          <h2 style={h2Style}>1. Eligibility &amp; Accounts</h2>
          <p style={pStyle}>
            You must be at least 13 years old to register an account on Kindred. You are
            responsible for safeguarding your login credentials and ensuring the accuracy of
            profiles, job postings, stays, or sanctuary claims you submit.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={h2Style}>2. Community Safety &amp; Zero-Tolerance Policy</h2>
          <p style={pStyle}>
            Kindred enforces zero tolerance for harassment, stalking, hate speech, fraudulent
            fundraising, or non-consensual contact across Kindred Beacon, Meetups, Stays, and
            Community Feeds. Members may mute, hide, block, or report abusive profiles at any time;
            verified violations result in immediate permanent account termination.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={h2Style}>3. Sanctuary Donations &amp; Assurance Pool</h2>
          <p style={pStyle}>
            Sanctuary Assurance claims and rescue bill sponsorships reflect verified veterinary
            disbursements and mutual-aid pledges. Kindred provides a transparent discovery and
            cryptographic ledger layer and does not operate as a licensed commercial insurance
            underwriter. Always verify tax-deductibility rules in your jurisdiction.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={h2Style}>4. Contact &amp; Legal Notices</h2>
          <p style={pStyle}>
            Questions regarding these Terms may be directed to{' '}
            <a href="mailto:hello@kindred.earth" style={{ color: '#38EF7D', fontWeight: '700' }}>
              hello@kindred.earth
            </a>{' '}
            or our Data Grievance Officer at{' '}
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
