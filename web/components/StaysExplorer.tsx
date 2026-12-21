'use client';

import React, { useMemo } from 'react';
import { useQueryState } from 'nuqs';

export interface StayItem {
  id: string;
  name: string;
  location: string;
  region: string;
  price: number;
  type: string;
  emoji: string;
  impact: string;
  osmTag: string;
  tagline: string;
}

const REGIONS = ['All', 'North America', 'Asia', 'Europe'];
const MAX_PRICES = [
  { label: 'Any price', value: 'all' },
  { label: 'Under $100', value: '100' },
  { label: 'Under $120', value: '120' },
];

export function StaysExplorer({ stays }: { stays: StayItem[] }) {
  const [query, setQuery] = useQueryState('q', { defaultValue: '' });
  const [region, setRegion] = useQueryState('region', { defaultValue: 'All' });
  const [maxPrice, setMaxPrice] = useQueryState('maxPrice', { defaultValue: 'all' });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cap = maxPrice === 'all' ? Number.POSITIVE_INFINITY : Number(maxPrice);
    return stays.filter(stay => {
      if (region !== 'All' && stay.region !== region) return false;
      if (stay.price > cap) return false;
      if (!q) return true;
      return (
        stay.name.toLowerCase().includes(q) ||
        stay.location.toLowerCase().includes(q) ||
        stay.tagline.toLowerCase().includes(q) ||
        stay.type.toLowerCase().includes(q)
      );
    });
  }, [stays, query, region, maxPrice]);

  const hasFilters = query.trim() !== '' || region !== 'All' || maxPrice !== 'all';

  const clearFilters = () => {
    setQuery('');
    setRegion('All');
    setMaxPrice('all');
  };

  return (
    <div>
      <div
        className="glass-card"
        style={{
          padding: '18px 20px',
          marginBottom: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <input
          type="search"
          className="ui-input"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search sanctuary stays, Kyoto, Italy, cabin..."
          aria-label="Search vegan stays"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {REGIONS.map(r => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`ui-chip${region === r ? ' ui-chip-active' : ''}`}
              >
                {r}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {MAX_PRICES.map(p => (
              <button
                key={p.value}
                type="button"
                onClick={() => setMaxPrice(p.value)}
                className={`ui-chip${maxPrice === p.value ? ' ui-chip-active' : ''}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          className="glass-card"
          style={{ padding: '40px 24px', textAlign: 'center', color: 'rgba(255,255,255,0.72)' }}
        >
          <p style={{ fontSize: '16px', fontWeight: 700, marginBottom: '12px' }}>
            No stays match your current filters.
          </p>
          {hasFilters && (
            <button type="button" className="ui-chip ui-chip-active" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))', gap: '20px' }}>
          {filtered.map(stay => (
            <div
              key={stay.id}
              className="glass-card"
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '36px' }} aria-hidden="true">{stay.emoji}</span>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(167, 139, 250, 0.14)',
                    color: '#C4B5FD',
                    border: '1px solid rgba(167, 139, 250, 0.3)',
                  }}
                >
                  {stay.type}
                </span>
              </div>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', marginBottom: '4px' }}>
                {stay.location}
              </span>
              <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px', color: '#fff' }}>
                {stay.name}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '13.5px', lineHeight: '1.45', marginBottom: '14px', flex: '1' }}>
                {stay.tagline}
              </p>
              <div style={{ background: 'rgba(255,107,139,0.12)', color: '#FF9DB2', padding: '8px 11px', borderRadius: '10px', fontSize: '12px', fontWeight: 600, marginBottom: '16px' }}>
                {stay.impact}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '21px', fontWeight: 900, color: '#fff' }}>${stay.price}</span>
                  <span style={{ color: 'rgba(255,255,255,0.52)', fontSize: '12px' }}> / night</span>
                </div>
                <a
                  href="kindred://stays"
                  style={{
                    background: '#38EF7D',
                    color: '#0A0F1D',
                    padding: '9px 16px',
                    borderRadius: '10px',
                    fontWeight: 800,
                    fontSize: '12px',
                  }}
                >
                  Book in App →
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
