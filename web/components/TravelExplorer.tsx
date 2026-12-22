'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useQueryState } from 'nuqs';
import { X, Copy, Check } from '@phosphor-icons/react';

export interface TravelCountry {
  id: string;
  name: string;
  flag: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  trap: string;
  tip: string;
  language: string;
  waiterCard: string;
  pronunciation: string;
}

const DIFFICULTIES = ['All', 'Easy', 'Moderate', 'Challenging'];

export function TravelExplorer({ countries }: { countries: TravelCountry[] }) {
  const [query, setQuery] = useQueryState('q', { defaultValue: '' });
  const [difficulty, setDifficulty] = useQueryState('difficulty', { defaultValue: 'All' });
  const [activeCountry, setActiveCountry] = useState<TravelCountry | null>(null);
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return countries.filter(c => {
      if (difficulty !== 'All' && c.difficulty !== difficulty) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.trap.toLowerCase().includes(q) ||
        c.tip.toLowerCase().includes(q) ||
        c.language.toLowerCase().includes(q)
      );
    });
  }, [countries, query, difficulty]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCountry(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable.
    }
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
          placeholder="Search country, language, or trap ingredient (e.g. Dashi, Ghee)..."
          aria-label="Search travel guides"
        />
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {DIFFICULTIES.map(d => (
            <button
              key={d}
              type="button"
              onClick={() => setDifficulty(d)}
              className={`ui-chip${difficulty === d ? ' ui-chip-active' : ''}`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          className="glass-card"
          style={{ padding: '40px 24px', textAlign: 'center', color: 'rgba(255,255,255,0.72)' }}
        >
          <p style={{ fontSize: '16px', fontWeight: 700, marginBottom: '12px' }}>
            No destinations match your search.
          </p>
          <button
            type="button"
            className="ui-chip ui-chip-active"
            onClick={() => {
              setQuery('');
              setDifficulty('All');
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '20px' }}>
          {filtered.map(country => {
            const diffColor =
              country.difficulty === 'Easy'
                ? '#38EF7D'
                : country.difficulty === 'Moderate'
                  ? '#F2C94C'
                  : '#FF6B6B';
            return (
              <div
                key={country.id}
                className="glass-card"
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '36px' }} aria-hidden="true">{country.flag}</span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '3px 9px',
                      borderRadius: '999px',
                      border: `1px solid ${diffColor}`,
                      color: diffColor,
                    }}
                  >
                    {country.difficulty}
                  </span>
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '8px', color: '#fff' }}>
                  {country.name}
                </h2>
                <div style={{ background: 'rgba(255,107,107,0.12)', color: '#FF9DB2', padding: '8px 10px', borderRadius: '8px', fontSize: '12px', marginBottom: '10px' }}>
                  Trap: {country.trap}
                </div>
                <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '13px', lineHeight: '1.45', marginBottom: '16px', flex: '1' }}>
                  {country.tip}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCopied(false);
                    setActiveCountry(country);
                  }}
                  style={{
                    background: '#38EF7D',
                    color: '#0A0F1D',
                    padding: '10px 16px',
                    borderRadius: '10px',
                    fontWeight: 800,
                    fontSize: '12.5px',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Open Waiter Flashcard
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeCountry && (
        <div
          className="qr-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="flashcard-title"
          onClick={() => setActiveCountry(null)}
        >
          <div
            className="qr-modal-card"
            style={{ maxWidth: '500px', textAlign: 'left' }}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="qr-modal-close"
              aria-label="Close flashcard"
              onClick={() => setActiveCountry(null)}
            >
              <X size={16} weight="bold" />
            </button>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#38EF7D', letterSpacing: '0.06em' }}>
              {activeCountry.flag} {activeCountry.language.toUpperCase()} WAITER CARD
            </div>
            <h2 id="flashcard-title" style={{ fontSize: '24px', fontWeight: 900, marginTop: '6px' }}>
              {activeCountry.name}
            </h2>
            <div
              style={{
                marginTop: '18px',
                padding: '22px 18px',
                borderRadius: '16px',
                background: '#FFFFFF',
                color: '#080C10',
                fontSize: '20px',
                fontWeight: 800,
                lineHeight: 1.5,
              }}
            >
              {activeCountry.waiterCard}
            </div>
            <p style={{ marginTop: '12px', fontSize: '13px', color: 'rgba(255,255,255,0.68)' }}>
              <strong>Pronunciation:</strong> {activeCountry.pronunciation}
            </p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '18px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="ui-chip ui-chip-active"
                onClick={() => handleCopy(activeCountry.waiterCard)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 14px' }}
              >
                {copied ? <Check size={14} weight="bold" /> : <Copy size={14} weight="bold" />}
                <span>{copied ? 'Copied phrase' : 'Copy native phrase'}</span>
              </button>
              <a href="kindred://travel" className="btn-get-app" style={{ padding: '10px 16px' }}>
                Open Full Guide in App
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
