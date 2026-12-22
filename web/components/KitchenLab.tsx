'use client';

import React, { useMemo, useState } from 'react';
import { ForkKnife, Sparkle, Clock } from '@phosphor-icons/react';
import {
  veganizeIngredients,
  DORM_MEALS,
  DORM_MEAL_CONSTRAINTS,
  type KitchenConstraint,
} from '@kindred/data/veganKitchenData';

export function KitchenLab() {
  const [tab, setTab] = useState<'veganizer' | 'dorm'>('veganizer');
  const [recipeInput, setRecipeInput] = useState('2 eggs, 1 cup milk, 4 tbsp butter, chicken broth, honey');
  const [selectedConstraints, setSelectedConstraints] = useState<KitchenConstraint[]>(['no-stove', 'no-fridge']);

  const swaps = useMemo(() => veganizeIngredients(recipeInput), [recipeInput]);
  const meals = useMemo(
    () => DORM_MEALS.filter(m => selectedConstraints.every(c => m.constraints.includes(c))),
    [selectedConstraints],
  );

  const toggleConstraint = (c: KitchenConstraint) => {
    setSelectedConstraints(prev => (prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]));
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px', justifyContent: 'center' }}>
        <button type="button" className={`ui-chip${tab === 'veganizer' ? ' ui-chip-active' : ''}`} onClick={() => setTab('veganizer')}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Sparkle size={14} weight="duotone" />
            Recipe Veganizer
          </span>
        </button>
        <button type="button" className={`ui-chip${tab === 'dorm' ? ' ui-chip-active' : ''}`} onClick={() => setTab('dorm')}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ForkKnife size={14} weight="duotone" />
            Minimal-Kitchen / Dorm Meals
          </span>
        </button>
      </div>

      {tab === 'veganizer' ? (
        <div className="glass-card" style={{ padding: '26px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '6px' }}>Instant Recipe Veganizer</h2>
          <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.65)', marginBottom: '14px' }}>
            Paste ingredients from any recipe to get smart plant-based substitutions preserving flavor, texture, and baking ratios.
          </p>
          <textarea
            value={recipeInput}
            onChange={e => setRecipeInput(e.target.value)}
            rows={3}
            className="ui-input"
            aria-label="Recipe ingredients to veganize"
            placeholder="e.g., 2 eggs, 1 cup milk, butter, parmesan, chicken broth..."
            style={{ marginBottom: '18px', resize: 'vertical' }}
          />

          {swaps.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
              No animal-based ingredients matched — looks already plant-based!
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(290px, 100%), 1fr))', gap: '14px' }}>
              {swaps.map(s => (
                <div key={s.ingredient} style={{ background: 'rgba(8,12,16,0.45)', border: '1px solid rgba(56,239,125,0.22)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#FF6B8B', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Replace {s.ingredient}
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 800, color: '#38EF7D', margin: '4px 0' }}>{s.replacement}</div>
                  <div style={{ fontSize: '12.5px', color: '#fff', fontWeight: 600, marginBottom: '4px' }}>Ratio: {s.ratio}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.62)' }}>{s.note}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="glass-card" style={{ padding: '18px 20px', marginBottom: '18px', display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '11.5px', fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginRight: '4px' }}>
              Constraints:
            </span>
            {DORM_MEAL_CONSTRAINTS.map(c => (
              <button
                key={c.id}
                type="button"
                className={`ui-chip${selectedConstraints.includes(c.id) ? ' ui-chip-active' : ''}`}
                aria-pressed={selectedConstraints.includes(c.id)}
                onClick={() => toggleConstraint(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '16px' }}>
            {meals.map(meal => (
              <div key={meal.id} className="glass-card" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '30px' }}>{meal.emoji}</span>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#38EF7D', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={13} weight="bold" />
                    {meal.prepMinutes} min · {meal.proteinNote}
                  </span>
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: 800 }}>{meal.title}</h3>
                <div style={{ fontSize: '12px', color: '#00B4DB', fontWeight: 600 }}>
                  {meal.ingredients.join(' · ')}
                </div>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.72)', lineHeight: 1.5 }}>{meal.steps}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
