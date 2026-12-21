'use client';

import React, { useMemo, useState } from 'react';
import { ForkKnife, Sparkle, Clock } from '@phosphor-icons/react';

type Constraint = 'no-stove' | 'microwave' | 'under-5' | 'no-fridge';

const SWAP_RULES = [
  { match: /\b(egg|eggs)\b/i, ingredient: 'Eggs', replacement: 'Flax egg or aquafaba', ratio: '1 egg = 1 tbsp flax + 3 tbsp water', note: 'Use ¼ cup applesauce in sweet cakes.' },
  { match: /\b(milk|whole milk|skim milk|dairy milk)\b/i, ingredient: 'Dairy Milk', replacement: 'Soy or oat barista milk', ratio: '1 : 1 by volume', note: 'Unsweetened soy gives closest protein structure.' },
  { match: /\b(butter|ghee)\b/i, ingredient: 'Butter / Ghee', replacement: 'Vegan block butter or coconut oil', ratio: '1 : 1 (¾ : 1 for liquid oil)', note: 'Chill coconut oil for flaky pastry dough.' },
  { match: /\b(heavy cream|whipping cream|cream)\b/i, ingredient: 'Heavy Cream', replacement: 'Full-fat coconut cream or silken tofu', ratio: '1 : 1 by volume', note: 'Add nutritional yeast for savory sauces.' },
  { match: /\b(chicken broth|beef broth|bone broth|fish stock|dashi)\b/i, ingredient: 'Meat / Fish Broth', replacement: 'Mushroom + kombu broth', ratio: '1 : 1 by volume', note: '1 tsp white miso boosts umami fast.' },
  { match: /\b(cheese|parmesan|cheddar|mozzarella)\b/i, ingredient: 'Cheese', replacement: 'Nutritional yeast + cashew cream or vegan melt', ratio: '2–3 tbsp nooch per cup', note: 'Pinch of tapioca starch gives stretchy melt.' },
  { match: /\b(honey)\b/i, ingredient: 'Honey', replacement: 'Maple, agave, or date syrup', ratio: '1 : 1 by volume', note: 'Reduce liquid slightly with thin agave.' },
  { match: /\b(yogurt|curd|greek yogurt)\b/i, ingredient: 'Yogurt / Curd', replacement: 'Unsweetened soy or coconut yogurt', ratio: '1 : 1 by volume', note: 'Splash of lemon juice for extra tang.' },
  { match: /\b(chicken(?!\s+broth)|beef(?!\s+broth)|pork|mince|meat)\b/i, ingredient: 'Meat', replacement: 'Pressed tofu, tempeh, or TVP chunks', ratio: '1 : 1 by weight', note: 'Freeze & thaw tofu once for firmer bite.' },
];

const CONSTRAINTS: Array<{ id: Constraint; label: string }> = [
  { id: 'no-stove', label: 'No Stove' },
  { id: 'microwave', label: 'Microwave / Kettle' },
  { id: 'under-5', label: 'Under 5 Ingredients' },
  { id: 'no-fridge', label: 'No Fridge Needed' },
];

const DORM_MEALS = [
  { id: 'm1', title: '5-Min Smash Chickpea Wrap', emoji: '🌯', prep: 5, protein: '15g protein', ingredients: ['Canned chickpeas', 'Tortilla', 'Lemon juice', 'Pepper'], tags: ['no-stove', 'under-5', 'no-fridge'] as Constraint[], steps: 'Drain chickpeas, mash with fork + lemon + pepper, roll into tortilla.' },
  { id: 'm2', title: 'Hot-Kettle Peanut Ramen Cup', emoji: '🍜', prep: 6, protein: '14g protein', ingredients: ['Rice noodles', 'Peanut butter', 'Soy sauce', 'Chili flakes'], tags: ['no-stove', 'microwave', 'under-5', 'no-fridge'] as Constraint[], steps: 'Steep noodles in boiling kettle water 4 min, drain half, stir in PB + soy.' },
  { id: 'm3', title: 'Warm Maple-Chia Oats', emoji: '🥣', prep: 4, protein: '12g protein', ingredients: ['Rolled oats', 'Soy milk tetra', 'Chia seeds', 'Banana'], tags: ['no-stove', 'microwave', 'under-5', 'no-fridge'] as Constraint[], steps: 'Microwave 90s or steep in kettle water, top with chia & banana.' },
  { id: 'm4', title: 'Microwave Black Bean Bowl', emoji: '🫘', prep: 4, protein: '16g protein', ingredients: ['Black beans', 'Rice pouch', 'Salsa', 'Lime'], tags: ['no-stove', 'microwave', 'under-5', 'no-fridge'] as Constraint[], steps: 'Heat rice 90s, add drained beans + salsa, heat 60s, squeeze lime.' },
  { id: 'm5', title: 'Crunchy Edamame Toast', emoji: '🥑', prep: 5, protein: '14g protein', ingredients: ['Sourdough', 'Frozen edamame', 'Avocado', 'Salt'], tags: ['no-stove', 'microwave', 'under-5'] as Constraint[], steps: 'Microwave edamame 2 min, smash with avocado onto toast.' },
  { id: 'm6', title: 'Kettle Couscous & Olive Bowl', emoji: '🥗', prep: 7, protein: '17g protein', ingredients: ['Couscous', 'Jarred olives', 'Sun-dried tomatoes', 'Canned lentils'], tags: ['no-stove', 'under-5', 'no-fridge'] as Constraint[], steps: 'Pour boiling water over couscous (1:1), cover 5 min, fluff with lentils.' },
];

export function KitchenLab() {
  const [tab, setTab] = useState<'veganizer' | 'dorm'>('veganizer');
  const [recipeInput, setRecipeInput] = useState('2 eggs, 1 cup milk, 4 tbsp butter, chicken broth, honey');
  const [selectedConstraints, setSelectedConstraints] = useState<Constraint[]>(['no-stove', 'no-fridge']);

  const swaps = useMemo(() => SWAP_RULES.filter(r => r.match.test(recipeInput)), [recipeInput]);
  const meals = useMemo(
    () => DORM_MEALS.filter(m => selectedConstraints.every(c => m.tags.includes(c))),
    [selectedConstraints],
  );

  const toggleConstraint = (c: Constraint) => {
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
            {CONSTRAINTS.map(c => (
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
                    {meal.prep} min · {meal.protein}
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
