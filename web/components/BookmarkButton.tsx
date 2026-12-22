'use client';

import React from 'react';
import { BookmarkSimple } from '@phosphor-icons/react';

export function BookmarkButton({
  saved,
  label,
  onToggle,
}: {
  saved: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${label} from saved` : `Save ${label}`}
      className={`ui-chip${saved ? ' ui-chip-active' : ''}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        padding: '7px 11px',
        fontSize: '12px',
      }}
    >
      <BookmarkSimple size={14} weight={saved ? 'fill' : 'regular'} />
      <span>{saved ? 'Saved' : 'Save'}</span>
    </button>
  );
}
