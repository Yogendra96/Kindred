'use client';

import React, { useState } from 'react';

interface RescueSponsorButtonProps {
  billId: string;
  title: string;
  sanctuaryName: string;
  amountUsd: number;
  label?: string;
  accentColor?: string;
  textColor?: string;
}

export function RescueSponsorButton({
  billId,
  title,
  sanctuaryName,
  amountUsd,
  label,
  accentColor = '#38EF7D',
  textColor = '#0A0F1D',
}: RescueSponsorButtonProps) {
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleCheckout = async () => {
    setLoading(true);
    setNotice(null);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          billId,
          title,
          sanctuaryName,
          amountUsdCents: Math.round(amountUsd * 100),
        }),
      });
      const data = (await res.json()) as {
        mode?: 'live' | 'demo';
        checkoutUrl?: string;
        message?: string;
        error?: string;
      };

      if (data.mode === 'live' && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }

      if (data.error) {
        setNotice(data.error);
      } else {
        setNotice(
          data.message ||
            'Demo preview active — add STRIPE_SECRET_KEY in Vercel env to enable live card payments.',
        );
      }
    } catch {
      setNotice('Network error while starting checkout.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        style={{
          background: accentColor,
          color: textColor,
          padding: '8px 16px',
          borderRadius: '10px',
          fontWeight: '800',
          fontSize: '12px',
          border: 'none',
          cursor: loading ? 'wait' : 'pointer',
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? 'Connecting…' : label || `Sponsor $${amountUsd.toFixed(2).replace(/\.00$/, '')} →`}
      </button>
      {notice && (
        <span style={{ fontSize: '11px', color: '#F2C94C', maxWidth: '240px', textAlign: 'right' }}>
          {notice}
        </span>
      )}
    </div>
  );
}
