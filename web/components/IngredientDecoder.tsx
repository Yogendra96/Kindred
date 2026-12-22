'use client';

import React, { useMemo, useState } from 'react';
import { MagnifyingGlass, ShieldCheck, Warning, XCircle } from '@phosphor-icons/react';
import {
  analyzeIngredients,
  SAMPLE_INGREDIENT_LABELS,
  type AllergenId,
} from '@kindred/data/ingredientDecoder';

const ALLERGEN_OPTIONS: Array<{ id: AllergenId; label: string }> = [
  { id: 'gluten', label: 'Gluten' },
  { id: 'soy', label: 'Soy' },
  { id: 'nuts', label: 'Nuts' },
  { id: 'sesame', label: 'Sesame' },
];

export function IngredientDecoder() {
  const [text, setText] = useState(SAMPLE_INGREDIENT_LABELS[0].text);
  const [activeAllergens, setActiveAllergens] = useState<AllergenId[]>(['gluten']);

  const toggleAllergen = (id: AllergenId) => {
    setActiveAllergens(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const analysis = useMemo(
    () => analyzeIngredients(text, activeAllergens),
    [text, activeAllergens],
  );

  return (
    <div className="glass-card" style={{ padding: '26px', marginBottom: '36px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <MagnifyingGlass size={20} weight="duotone" color="#00B4DB" style={{ flexShrink: 0 }} />
            <span>Hidden-Ingredient &amp; E-Number Decoder</span>
          </h2>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.62)', marginTop: '3px' }}>
            Paste any ingredient label offline to catch sneaky animal additives, E-numbers, and personal allergens — with direct vegan swaps.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {SAMPLE_INGREDIENT_LABELS.map(s => (
            <button key={s.label} type="button" className="ui-chip" onClick={() => setText(s.text)}>
              Try: {s.label}
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        rows={3}
        placeholder="Paste food, drink, or cosmetic ingredients here..."
        aria-label="Ingredient label text"
        className="ui-input"
        style={{ resize: 'vertical', marginBottom: '14px', lineHeight: 1.5 }}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
        <span style={{ fontSize: '11.5px', fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Allergen Filters:
        </span>
        {ALLERGEN_OPTIONS.map(a => {
          const active = activeAllergens.includes(a.id);
          return (
            <button
              key={a.id}
              type="button"
              className={`ui-chip${active ? ' ui-chip-active' : ''}`}
              aria-pressed={active}
              onClick={() => toggleAllergen(a.id)}
            >
              {a.label}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        style={{
          padding: '14px 16px',
          borderRadius: '14px',
          marginBottom: analysis.flags.length > 0 ? '14px' : 0,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background:
            analysis.verdict === 'not_vegan'
              ? 'rgba(255,107,139,0.14)'
              : analysis.verdict === 'caution'
                ? 'rgba(242,201,76,0.14)'
                : 'rgba(56,239,125,0.14)',
          border: `1px solid ${
            analysis.verdict === 'not_vegan'
              ? 'rgba(255,107,139,0.4)'
              : analysis.verdict === 'caution'
                ? 'rgba(242,201,76,0.4)'
                : 'rgba(56,239,125,0.4)'
          }`,
        }}
      >
        {analysis.verdict === 'not_vegan' ? (
          <XCircle size={22} weight="fill" color="#FF6B8B" style={{ flexShrink: 0 }} />
        ) : analysis.verdict === 'caution' ? (
          <Warning size={22} weight="fill" color="#F2C94C" style={{ flexShrink: 0 }} />
        ) : (
          <ShieldCheck size={22} weight="fill" color="#38EF7D" style={{ flexShrink: 0 }} />
        )}
        <span style={{ fontWeight: 800, fontSize: '14px' }}>
          {analysis.verdict === 'not_vegan'
            ? `Not Vegan — ${analysis.flags.length} flag${analysis.flags.length > 1 ? 's' : ''} detected`
            : analysis.verdict === 'caution'
              ? `Check Source / Allergen Alert — ${analysis.flags.length} flag${analysis.flags.length > 1 ? 's' : ''}`
              : 'Looks Vegan & Allergen-Clear!'}
        </span>
      </div>

      {analysis.flags.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '12px' }}>
          {analysis.flags.map(flag => {
            const color = flag.severity === 'not_vegan' ? '#FF6B8B' : flag.severity === 'allergen' ? '#00B4DB' : '#F2C94C';
            return (
              <div
                key={flag.label}
                style={{
                  background: 'rgba(8,12,16,0.45)',
                  border: `1px solid ${color}44`,
                  borderRadius: '14px',
                  padding: '14px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                  <strong style={{ color, fontSize: '13.5px' }}>{flag.label}</strong>
                  {flag.code && <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)', fontFamily: 'monospace' }}>{flag.code}</span>}
                </div>
                <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.72)', marginBottom: '6px' }}>{flag.reason}</p>
                <p style={{ fontSize: '12px', color: '#38EF7D', fontWeight: 700 }}>Swap: {flag.swap}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
