'use client';

import React, { useState } from 'react';
import { ShareNetwork, Check } from '@phosphor-icons/react';

export function ShareButton({
  title,
  text,
  path,
  label = 'Share',
}: {
  title: string;
  text: string;
  path?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url =
      typeof window !== 'undefined'
        ? path
          ? `${window.location.origin}${path}`
          : window.location.href
        : path || '';

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        // User dismissed share sheet or share unsupported — fall back to clipboard.
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be blocked.
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="ui-chip"
      aria-label={`Share ${title}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '7px 13px',
        color: copied ? '#38EF7D' : 'rgba(255,255,255,0.88)',
        borderColor: copied ? 'rgba(56,239,125,0.55)' : 'rgba(255,255,255,0.16)',
      }}
    >
      {copied ? <Check size={14} weight="bold" /> : <ShareNetwork size={14} weight="bold" />}
      <span>{copied ? 'Link copied' : label}</span>
    </button>
  );
}
