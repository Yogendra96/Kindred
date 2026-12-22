import { analyzeIngredients } from '../ingredientDecoder';
import { veganizeIngredients, DORM_MEALS } from '../veganKitchenData';

describe('ingredientDecoder', () => {
  it('returns empty vegan result for blank input', () => {
    expect(analyzeIngredients('')).toEqual({ verdict: 'vegan', flags: [], checkedCount: 0 });
    expect(analyzeIngredients('   ')).toEqual({ verdict: 'vegan', flags: [], checkedCount: 0 });
  });

  it('flags hidden animal ingredients and E-numbers', () => {
    const result = analyzeIngredients(
      'Sugar, gelatin, carmine (E120), shellac glaze, wheat flour',
      ['gluten'],
    );
    expect(result.verdict).toBe('not_vegan');
    expect(result.flags.some(f => f.term === 'gelatin')).toBe(true);
    expect(result.flags.some(f => f.term === 'carmine')).toBe(true);
    expect(result.flags.some(f => f.term === 'shellac')).toBe(true);
    expect(result.flags.some(f => f.term === 'gluten' && f.severity === 'allergen')).toBe(true);
  });

  it('returns vegan verdict for clean plant labels', () => {
    const result = analyzeIngredients('Oats, water, sea salt, organic olive oil');
    expect(result.verdict).toBe('vegan');
    expect(result.flags).toHaveLength(0);
    expect(result.checkedCount).toBe(4);
  });

  it('returns caution for ambiguous ingredients like L-cysteine and allergens only', () => {
    const ambiguous = analyzeIngredients('Wheat flour, yeast, L-cysteine, salt');
    expect(ambiguous.verdict).toBe('caution');
    expect(ambiguous.flags[0].severity).toBe('check_source');

    const allergenOnly = analyzeIngredients('Tofu, sesame oil, almond milk', [
      'soy',
      'sesame',
      'nuts',
    ]);
    expect(allergenOnly.verdict).toBe('caution');
    expect(allergenOnly.flags).toHaveLength(3);
  });

  it('flags hidden Asian fish broths and ignores unknown allergen ids gracefully', () => {
    const result = analyzeIngredients('Rice, bonito, fish sauce', ['unknown' as any]);
    expect(result.verdict).toBe('not_vegan');
    expect(result.flags.some(f => f.term === 'fish sauce')).toBe(true);
  });
});

describe('veganKitchenData', () => {
  it('returns empty array for blank recipe text', () => {
    expect(veganizeIngredients('')).toEqual([]);
    expect(veganizeIngredients('   ')).toEqual([]);
  });

  it('suggests plant-based baking and broth swaps without chicken broth double-match', () => {
    const swaps = veganizeIngredients('2 eggs, 1 cup milk, 2 tbsp honey, chicken broth');
    expect(swaps.map(s => s.ingredient)).toEqual(
      expect.arrayContaining(['Eggs', 'Dairy Milk', 'Honey', 'Meat / Fish Broth']),
    );
    expect(swaps.map(s => s.ingredient)).not.toContain('Meat');
  });

  it('suggests Meat swap for standalone chicken and beef', () => {
    const swaps = veganizeIngredients('300g chicken breast, 2 tbsp butter');
    expect(swaps.map(s => s.ingredient)).toEqual(expect.arrayContaining(['Meat', 'Butter / Ghee']));
  });

  it('provides minimal-kitchen dorm meals matching all constraints', () => {
    const noFridgeNoStove = DORM_MEALS.filter(
      m => m.constraints.includes('no-stove') && m.constraints.includes('no-fridge'),
    );
    expect(noFridgeNoStove.length).toBeGreaterThanOrEqual(4);
  });
});
