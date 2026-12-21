export type AllergenId = 'gluten' | 'soy' | 'nuts' | 'sesame';

export type IngredientSeverity = 'not_vegan' | 'check_source' | 'allergen';

export interface IngredientFlag {
  term: string;
  label: string;
  code?: string;
  severity: IngredientSeverity;
  reason: string;
  swap: string;
}

export interface IngredientRule {
  match: RegExp;
  term: string;
  label: string;
  code?: string;
  severity: 'not_vegan' | 'check_source';
  reason: string;
  swap: string;
}

export const HIDDEN_INGREDIENT_RULES: IngredientRule[] = [
  {
    match: /\b(gelatin|gelatine|e441)\b/i,
    term: 'gelatin',
    label: 'Gelatin',
    code: 'E441',
    severity: 'not_vegan',
    reason: 'Derived from boiled animal bones, skin, and connective tissue.',
    swap: 'Agar-agar, pectin, or carrageenan',
  },
  {
    match: /\b(carmine|cochineal|e120|crimson lake)\b/i,
    term: 'carmine',
    label: 'Carmine / Cochineal',
    code: 'E120',
    severity: 'not_vegan',
    reason: 'Red dye extracted from crushed cochineal insects.',
    swap: 'Beetroot juice, hibiscus, or paprika extract',
  },
  {
    match: /\b(shellac|e904|confectioner'?s glaze)\b/i,
    term: 'shellac',
    label: 'Shellac / Confectioner’s Glaze',
    code: 'E904',
    severity: 'not_vegan',
    reason: 'Resinous secretion harvested from female lac bugs.',
    swap: 'Carnauba wax or uncoated fruit/candy',
  },
  {
    match: /\b(l-?cysteine|e920)\b/i,
    term: 'l-cysteine',
    label: 'L-Cysteine',
    code: 'E920',
    severity: 'check_source',
    reason:
      'Dough conditioner often sourced from duck feathers or hog hair (synthetic versions exist).',
    swap: 'Breads using ascorbic acid or verified vegan dough conditioners',
  },
  {
    match: /\b(casein|caseinate|sodium caseinate|calcium caseinate)\b/i,
    term: 'casein',
    label: 'Casein / Caseinate',
    severity: 'not_vegan',
    reason: 'Primary protein fraction derived from cow’s milk.',
    swap: 'Pea protein, oat, or soy milk cheeses',
  },
  {
    match: /\b(whey|lactose|milk powder|milk solids|ghee|butterfat)\b/i,
    term: 'whey',
    label: 'Whey / Dairy Derivative',
    severity: 'not_vegan',
    reason: 'Byproduct of dairy cheese making or concentrated milk solids.',
    swap: 'Oat, soy, or almond-based alternatives',
  },
  {
    match: /\b(isinglass)\b/i,
    term: 'isinglass',
    label: 'Isinglass',
    severity: 'not_vegan',
    reason: 'Collagen from fish swim bladders used to clarify beers and wines.',
    swap: 'Unfined or bentonite-filtered drinks (check Barnivore)',
  },
  {
    match: /\b(lard|tallow|suet|animal fat)\b/i,
    term: 'lard',
    label: 'Lard / Tallow / Suet',
    severity: 'not_vegan',
    reason: 'Rendered pig, beef, or mutton fat.',
    swap: 'Olive oil, coconut oil, or vegetable shortening',
  },
  {
    match: /\b(rennet|animal rennet)\b/i,
    term: 'rennet',
    label: 'Rennet',
    severity: 'check_source',
    reason:
      'Enzyme often taken from calf stomach lining (verify microbial or fermentation-produced).',
    swap: 'Nutritional yeast or cashew cheeses',
  },
  {
    match: /\b(fish sauce|bonito|dashi|oyster sauce|anchovy|anchovies|shrimp paste)\b/i,
    term: 'fish sauce',
    label: 'Fish / Shellfish Extract',
    severity: 'not_vegan',
    reason: 'Common hidden umami broth or seasoning in Asian sauces, soups, and kimchi.',
    swap: 'Kombu (kelp) dashi, mushroom oyster sauce, or tamari + lime',
  },
  {
    match: /\b(honey|beeswax|e901|royal jelly|propolis)\b/i,
    term: 'honey',
    label: 'Honey / Beeswax',
    code: 'E901',
    severity: 'not_vegan',
    reason: 'Insect-derived sweetener or coating harvested from bees.',
    swap: 'Maple syrup, agave, date syrup, or candelilla wax',
  },
  {
    match: /\b(albumin|albumen|egg white|egg yolk|lysozyme|e1105)\b/i,
    term: 'albumin',
    label: 'Egg Protein / Albumin',
    code: 'E1105',
    severity: 'not_vegan',
    reason: 'Derived from egg whites; often used as a binder or preservative.',
    swap: 'Aquafaba, flax egg, or tofu scramble',
  },
  {
    match: /\b(e471|mono-? ?and ?di-?glycerides|natural flavou?rs?|bone char|lecithin)\b/i,
    term: 'ambiguous-additive',
    label: 'Ambiguous Additive / Processing Aid',
    code: 'E471',
    severity: 'check_source',
    reason: 'Can be either plant-based or animal-derived; confirm with the manufacturer.',
    swap: 'Certified vegan products or soy/sunflower lecithin',
  },
];

const ALLERGEN_RULES: Record<AllergenId, { label: string; match: RegExp; swap: string }> = {
  gluten: {
    label: 'Gluten',
    match: /\b(wheat|barley|rye|spelt|malt|semolina|seitan|couscous|flour)\b/i,
    swap: 'Rice, quinoa, oat (certified GF), buckwheat, or tamari',
  },
  soy: {
    label: 'Soy',
    match: /\b(soy|soya|tofu|tempeh|edamame|miso|tamari|soybean)\b/i,
    swap: 'Chickpea tofu, pumpkin-seed tofu, or coconut aminos',
  },
  nuts: {
    label: 'Tree Nuts / Peanuts',
    match: /\b(almond|cashew|walnut|pecan|hazelnut|pistachio|macadamia|peanut|praline)\b/i,
    swap: 'Sunflower seed butter, oat milk, or pumpkin seeds',
  },
  sesame: {
    label: 'Sesame',
    match: /\b(sesame|tahini|goma|benne)\b/i,
    swap: 'Sunflower seed paste or avocado oil drizzle',
  },
};

export interface IngredientAnalysis {
  verdict: 'vegan' | 'caution' | 'not_vegan';
  flags: IngredientFlag[];
  checkedCount: number;
}

export function analyzeIngredients(
  rawText: string,
  activeAllergens: AllergenId[] = [],
): IngredientAnalysis {
  const text = rawText.trim();
  if (!text) {
    return { verdict: 'vegan', flags: [], checkedCount: 0 };
  }

  const flags: IngredientFlag[] = [];
  for (const rule of HIDDEN_INGREDIENT_RULES) {
    if (rule.match.test(text)) {
      flags.push({
        term: rule.term,
        label: rule.label,
        code: rule.code,
        severity: rule.severity,
        reason: rule.reason,
        swap: rule.swap,
      });
    }
  }

  for (const allergen of activeAllergens) {
    const aRule = ALLERGEN_RULES[allergen];
    if (aRule && aRule.match.test(text)) {
      flags.push({
        term: allergen,
        label: `Allergen: ${aRule.label}`,
        severity: 'allergen',
        reason: `Matches your active ${aRule.label.toLowerCase()} filter.`,
        swap: aRule.swap,
      });
    }
  }

  const hasNotVegan = flags.some(f => f.severity === 'not_vegan');
  const hasCaution = flags.some(f => f.severity === 'check_source' || f.severity === 'allergen');

  const checkedCount = text
    .split(/[,;\n]+/)
    .map(s => s.trim())
    .filter(Boolean).length;

  return {
    verdict: hasNotVegan ? 'not_vegan' : hasCaution ? 'caution' : 'vegan',
    flags,
    checkedCount,
  };
}

export const SAMPLE_INGREDIENT_LABELS: Array<{ label: string; text: string }> = [
  {
    label: 'Gummy Candy',
    text: 'Sugar, glucose syrup, gelatin, citric acid, natural flavors, carmine (E120), shellac glaze',
  },
  {
    label: 'Asian Noodle Soup',
    text: 'Wheat noodles, miso paste, soy sauce, bonito flakes, fish sauce, sesame oil, scallions',
  },
  {
    label: 'Oat Cookie',
    text: 'Whole grain oats, brown sugar, sunflower oil, dark chocolate, sunflower lecithin, sea salt',
  },
];
