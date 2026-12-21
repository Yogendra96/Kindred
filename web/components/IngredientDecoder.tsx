'use client';

import React, { useMemo, useState } from 'react';
import { MagnifyingGlass, ShieldCheck, Warning, XCircle } from '@phosphor-icons/react';

type AllergenId = 'gluten' | 'soy' | 'nuts' | 'sesame';

interface Rule {
  match: RegExp;
  label: string;
  code?: string;
  severity: 'not_vegan' | 'check_source';
  reason: string;
  swap: string;
}

const RULES: Rule[] = [
  { match: /\b(gelatin|gelatine|e441)\b/i, label: 'Gelatin', code: 'E441', severity: 'not_vegan', reason: 'Derived from animal bones, skin, and connective tissue.', swap: 'Agar-agar, pectin, or carrageenan' },
  { match: /\b(carmine|cochineal|e120|crimson lake)\b/i, label: 'Carmine / Cochineal', code: 'E120', severity: 'not_vegan', reason: 'Red pigment from crushed cochineal insects.', swap: 'Beetroot juice or paprika extract' },
  { match: /\b(shellac|e904|confectioner'?s glaze)\b/i, label: 'Shellac / Glaze', code: 'E904', severity: 'not_vegan', reason: 'Resin secreted by lac bugs.', swap: 'Carnauba wax or uncoated sweets' },
  { match: /\b(l-?cysteine|e920)\b/i, label: 'L-Cysteine', code: 'E920', severity: 'check_source', reason: 'Often from duck feathers or hog hair (synthetic exists).', swap: 'Ascorbic acid dough conditioners' },
  { match: /\b(casein|caseinate|sodium caseinate|calcium caseinate)\b/i, label: 'Casein / Caseinate', severity: 'not_vegan', reason: 'Milk protein derivative.', swap: 'Pea protein, soy, or oat cheese' },
  { match: /\b(whey|lactose|milk powder|milk solids|ghee|butterfat)\b/i, label: 'Whey / Dairy', severity: 'not_vegan', reason: 'Dairy byproduct or concentrated milk solids.', swap: 'Oat, soy, or almond alternatives' },
  { match: /\b(isinglass)\b/i, label: 'Isinglass', severity: 'not_vegan', reason: 'Fish bladder collagen used to clarify beer & wine.', swap: 'Unfined or bentonite-filtered drinks' },
  { match: /\b(lard|tallow|suet|animal fat)\b/i, label: 'Lard / Tallow', severity: 'not_vegan', reason: 'Rendered animal fat.', swap: 'Olive oil or vegetable shortening' },
  { match: /\b(rennet|animal rennet)\b/i, label: 'Rennet', severity: 'check_source', reason: 'Enzyme often from calf stomach (check microbial).', swap: 'Nutritional yeast or cashew cheese' },
  { match: /\b(fish sauce|bonito|dashi|oyster sauce|anchovy|anchovies|shrimp paste)\b/i, label: 'Fish / Shellfish Extract', severity: 'not_vegan', reason: 'Hidden umami broth or seasoning common in Asian dishes.', swap: 'Kombu dashi, mushroom oyster sauce, or tamari' },
  { match: /\b(honey|beeswax|e901|royal jelly|propolis)\b/i, label: 'Honey / Beeswax', code: 'E901', severity: 'not_vegan', reason: 'Bee-derived sweetener or coating.', swap: 'Maple syrup, agave, or candelilla wax' },
  { match: /\b(albumin|albumen|egg white|egg yolk|lysozyme|e1105)\b/i, label: 'Albumin / Egg Protein', code: 'E1105', severity: 'not_vegan', reason: 'Derived from egg whites.', swap: 'Aquafaba or flax egg' },
  { match: /\b(e471|mono-? ?and ?di-?glycerides|natural flavou?rs?|bone char|lecithin)\b/i, label: 'Ambiguous Additive', code: 'E471', severity: 'check_source', reason: 'May be plant or animal sourced — verify brand.', swap: 'Certified vegan label or sunflower lecithin' },
];

const ALLERGENS: Array<{ id: AllergenId; label: string; match: RegExp; swap: string }> = [
  { id: 'gluten', label: 'Gluten', match: /\b(wheat|barley|rye|spelt|malt|semolina|seitan|couscous|flour)\b/i, swap: 'Rice, quinoa, GF oats, or tamari' },
  { id: 'soy', label: 'Soy', match: /\b(soy|soya|tofu|tempeh|edamame|miso|tamari|soybean)\b/i, swap: 'Chickpea tofu or coconut aminos' },
  { id: 'nuts', label: 'Nuts', match: /\b(almond|cashew|walnut|pecan|hazelnut|pistachio|macadamia|peanut)\b/i, swap: 'Sunflower seed butter or oat milk' },
  { id: 'sesame', label: 'Sesame', match: /\b(sesame|tahini|goma)\b/i, swap: 'Sunflower seed paste or avocado oil' },
];

const SAMPLES = [
  { label: 'Gummy Candy', text: 'Sugar, glucose syrup, gelatin, citric acid, natural flavors, carmine (E120), shellac glaze' },
  { label: 'Noodle Soup', text: 'Wheat noodles, miso paste, soy sauce, bonito flakes, fish sauce, sesame oil, scallions' },
  { label: 'Oat Cookie', text: 'Whole grain oats, brown sugar, sunflower oil, dark chocolate, sea salt' },
];

export function IngredientDecoder() {
  const [text, setText] = useState(SAMPLES[0].text);
  const [activeAllergens, setActiveAllergens] = useState<AllergenId[]>(['gluten']);

  const toggleAllergen = (id: AllergenId) => {
    setActiveAllergens(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const analysis = useMemo(() => {
    const flags: Array<{ label: string; code?: string; severity: 'not_vegan' | 'check_source' | 'allergen'; reason: string; swap: string }> = [];
    if (text.trim()) {
      for (const r of RULES) {
        if (r.match.test(text)) {
          flags.push({ label: r.label, code: r.code, severity: r.severity, reason: r.reason, swap: r.swap });
        }
      }
      for (const a of ALLERGENS) {
        if (activeAllergens.includes(a.id) && a.match.test(text)) {
          flags.push({ label: `Allergen: ${a.label}`, severity: 'allergen', reason: `Matches your active ${a.label.toLowerCase()} filter.`, swap: a.swap });
        }
      }
    }
    const verdict = flags.some(f => f.severity === 'not_vegan')
      ? 'not_vegan'
      : flags.length > 0
        ? 'caution'
        : 'vegan';
    return { verdict, flags };
  }, [text, activeAllergens]);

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
          {SAMPLES.map(s => (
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
        {ALLERGENS.map(a => {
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

      {/* Verdict Banner */}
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
          <XCircle size={22} weight="fill" color="#FF6B8B" />
        ) : analysis.verdict === 'caution' ? (
          <Warning size={22} weight="fill" color="#F2C94C" />
        ) : (
          <ShieldCheck size={22} weight="fill" color="#38EF7D" />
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
