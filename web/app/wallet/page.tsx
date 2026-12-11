import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Impact Wallet & Payouts — Kindred',
  description:
    'Track ad-supported SDG micro-grants, sanctuary donations, and instant ethical voucher redemptions.',
};

const LEDGER_ITEMS = [
  { label: 'Ad-Supported SDG Reward', amount: '+$0.50', status: 'Verified', detail: 'Directed to Catskill Animal Sanctuary' },
  { label: 'Eco-Charging Session Bonus', amount: '+$0.25', status: 'Verified', detail: '35-min low-carbon grid window' },
  { label: 'Sanctuary Micro-Bill Match', amount: '-$5.00', status: 'Disbursed', detail: 'Pediatric calf formula · Barnaby' },
  { label: 'Ethical Store Voucher', amount: '-$10.00', status: 'Redeemed', detail: 'Veggregator zero-waste marketplace' },
];

export default function WalletPage() {
  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '44px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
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
          TRANSPARENT IMPACT WALLET
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.9rem)', fontWeight: 800, marginTop: '16px', marginBottom: '12px', letterSpacing: '-0.03em' }}>
          Impact Wallet &amp; Payouts
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '16.5px', maxWidth: '640px', margin: '0 auto' }}>
          Turn daily climate actions and opt-in eco-ads into direct sanctuary funding, UPI payouts, or ethical marketplace vouchers.
        </p>
      </div>

      <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '16px', color: 'rgba(255,255,255,0.9)' }}>
          Sample Impact Ledger
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {LEDGER_ITEMS.map(row => (
            <div
              key={row.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                padding: '14px 16px',
                borderRadius: '14px',
                background: 'rgba(8, 12, 16, 0.45)',
                border: '1px solid rgba(255, 255, 255, 0.07)',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '14.5px' }}>{row.label}</div>
                <div style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.55)' }}>{row.detail}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 800, fontSize: '15px', color: row.amount.startsWith('+') ? '#38EF7D' : '#fff' }}>
                  {row.amount}
                </div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>{row.status}</div>
              </div>
            </div>
          ))}
        </div>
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
          Manage Wallet in Kindred App
        </a>
      </div>
    </div>
  );
}
