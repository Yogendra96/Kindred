import { analyzeIngredients } from '../ingredientDecoder';
import { veganizeIngredients, DORM_MEALS } from '../veganKitchenData';

describe('ingredientDecoder', () => {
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

  it('returns caution for ambiguous ingredients like L-cysteine', () => {
    const result = analyzeIngredients('Wheat flour, yeast, L-cysteine, salt');
    expect(result.verdict).toBe('caution');
    expect(result.flags[0].severity).toBe('check_source');
  });
});

describe('veganKitchenData', () => {
  it('suggests plant-based baking and broth swaps', () => {
    const swaps = veganizeIngredients('2 eggs, 1 cup milk, 2 tbsp honey, chicken broth');
    expect(swaps.map(s => s.ingredient)).toEqual(
      expect.arrayContaining(['Eggs', 'Dairy Milk', 'Honey', 'Meat / Fish Broth']),
    );
  });

  it('provides minimal-kitchen dorm meals matching all constraints', () => {
    const noFridgeNoStove = DORM_MEALS.filter(
      m => m.constraints.includes('no-stove') && m.constraints.includes('no-fridge'),
    );
    expect(noFridgeNoStove.length).toBeGreaterThanOrEqual(4);
  });
});
