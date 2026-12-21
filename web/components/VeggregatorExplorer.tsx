'use client';

import React, { useMemo, useState } from 'react';
import { useQueryState } from 'nuqs';
import { useSavedItems } from '../lib/useSavedItems';
import { BookmarkButton } from './BookmarkButton';
import { StockPinsPanel } from './StockPinsPanel';

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  emoji: string;
  rating: number;
  reviews: number;
  tagline: string;
  impact: string;
}

const BRAND_FILTERS = ['All Makers', 'Naked Cocoa Co.', 'Flora Botanical Ferments', 'EarthWeave Atelier'];

export function VeggregatorExplorer({ products }: { products: ProductItem[] }) {
  const [query, setQuery] = useQueryState('q', { defaultValue: '' });
  const [brand, setBrand] = useQueryState('brand', { defaultValue: 'All Makers' });
  const [savedOnly, setSavedOnly] = useState(false);
  const { count: savedCount, isSaved, toggle: toggleSaved } = useSavedItems('kindred-saved-products');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(p => {
      if (savedOnly && !isSaved(p.id)) return false;
      const brandMatch = brand === 'All Makers' || p.brand === brand;
      if (!brandMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q)
      );
    });
  }, [products, query, brand, savedOnly, isSaved]);

  return (
    <div>
      <StockPinsPanel />

      <div
        className="glass-card"
        style={{
          padding: '18px 20px',
          marginBottom: '22px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search plant snacks, cashew cheese, mycelium leather..."
          aria-label="Search Veggregator products"
          style={{
            width: '100%',
            padding: '11px 14px',
            borderRadius: '12px',
            background: 'rgba(8, 12, 16, 0.55)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            color: '#FFFFFF',
            fontSize: '14px',
            outline: 'none',
          }}
        />
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          {BRAND_FILTERS.map(b => {
            const active = brand === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setBrand(b)}
                className={`ui-chip${active ? ' ui-chip-active' : ''}`}
              >
                {b}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setSavedOnly(prev => !prev)}
            aria-pressed={savedOnly}
            className={`ui-chip${savedOnly ? ' ui-chip-active' : ''}`}
          >
            Saved ({savedCount})
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card" style={{ padding: '32px', textAlign: 'center', color: 'rgba(255,255,255,0.65)' }}>
          No matching products found.{' '}
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setBrand('All Makers');
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#38EF7D',
              fontWeight: 700,
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))', gap: '20px' }}>
          {filtered.map(p => (
            <div
              key={p.id}
              className="glass-card"
              style={{
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontSize: '40px', marginBottom: '12px' }}>{p.emoji}</div>
              <span style={{ color: '#38EF7D', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase' }}>
                {p.brand}
              </span>
              <h2 style={{ fontSize: '17px', fontWeight: 800, margin: '4px 0 8px', color: '#fff' }}>
                {p.name}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '13px', lineHeight: 1.4, marginBottom: '12px', flex: '1' }}>
                {p.tagline}
              </p>
              <div style={{ background: 'rgba(255,107,107,0.1)', color: '#FF8787', padding: '6px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: 600, marginBottom: '14px' }}>
                {p.impact}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '20px', fontWeight: 900, color: '#fff' }}>${p.price.toFixed(2)}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BookmarkButton
                    saved={isSaved(p.id)}
                    label={p.name}
                    onToggle={() => toggleSaved(p.id)}
                  />
                  <a
                    href="kindred://veggregator"
                    style={{
                      background: '#38EF7D',
                      color: '#0A0F1D',
                      padding: '8px 16px',
                      borderRadius: '10px',
                      fontWeight: 800,
                      fontSize: '12px',
                    }}
                  >
                    Order in App →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
