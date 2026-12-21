export interface SwapSuggestion {
  ingredient: string;
  replacement: string;
  ratio: string;
  note: string;
}

const VEGANIZE_RULES: Array<{
  match: RegExp;
  ingredient: string;
  replacement: string;
  ratio: string;
  note: string;
}> = [
  {
    match: /\b(egg|eggs)\b/i,
    ingredient: 'Eggs',
    replacement: 'Ground flax egg or aquafaba',
    ratio: '1 egg = 1 tbsp flax + 3 tbsp water (rest 5 min) or 3 tbsp aquafaba',
    note: 'Use applesauce (¼ cup) in sweet cakes; silken tofu for dense batters.',
  },
  {
    match: /\b(milk|whole milk|skim milk|dairy milk)\b/i,
    ingredient: 'Dairy Milk',
    replacement: 'Soy or oat barista milk',
    ratio: '1 : 1 by volume',
    note: 'Unsweetened soy milk gives the closest protein & curdling behavior for baking.',
  },
  {
    match: /\b(butter|ghee)\b/i,
    ingredient: 'Butter / Ghee',
    replacement: 'Cultured vegan butter or refined coconut oil',
    ratio: '1 : 1 for blocks; ¾ : 1 for liquid oils',
    note: 'Chill coconut oil before cutting into pastry dough for flaky layers.',
  },
  {
    match: /\b(heavy cream|whipping cream|cream)\b/i,
    ingredient: 'Heavy Cream',
    replacement: 'Full-fat coconut cream or blended silken tofu',
    ratio: '1 : 1 by volume',
    note: 'Add a pinch of nutritional yeast + lemon juice for savory sauces.',
  },
  {
    match: /\b(chicken broth|beef broth|bone broth|fish stock|dashi)\b/i,
    ingredient: 'Meat / Fish Broth',
    replacement: 'Mushroom + kombu (kelp) vegetable broth',
    ratio: '1 : 1 by volume',
    note: '1 tsp white miso or soy sauce deepens umami instantly.',
  },
  {
    match: /\b(cheese|parmesan|cheddar|mozzarella)\b/i,
    ingredient: 'Cheese',
    replacement: 'Nutritional yeast + cashew blend or cultured vegan cheese',
    ratio: '2–3 tbsp nooch per cup of sauce; 1 : 1 for shredded melts',
    note: 'A splash of tapioca starch creates stretchy melted textures.',
  },
  {
    match: /\b(honey)\b/i,
    ingredient: 'Honey',
    replacement: 'Maple syrup, agave, or date syrup',
    ratio: '1 : 1 by volume',
    note: 'Reduce other liquids slightly if using thinner agave in baked goods.',
  },
  {
    match: /\b(yogurt|curd|greek yogurt)\b/i,
    ingredient: 'Yogurt / Curd',
    replacement: 'Unsweetened soy or coconut yogurt',
    ratio: '1 : 1 by volume',
    note: 'Add ½ tsp lemon juice for extra tang in marinades or raita.',
  },
  {
    match: /\b(chicken(?!\s+broth)|beef(?!\s+broth)|pork|mince|ground beef(?!\s+broth)|meat)\b/i,
    ingredient: 'Meat',
    replacement: 'Pressed extra-firm tofu, tempeh, or textured soy chunks (TVP)',
    ratio: '1 : 1 by cooked weight',
    note: 'Freeze & thaw tofu once for a meatier chew; press and marinate 15 min.',
  },
];

export function veganizeIngredients(rawText: string): SwapSuggestion[] {
  const text = rawText.trim();
  if (!text) return [];
  const results: SwapSuggestion[] = [];
  for (const rule of VEGANIZE_RULES) {
    if (rule.match.test(text)) {
      results.push({
        ingredient: rule.ingredient,
        replacement: rule.replacement,
        ratio: rule.ratio,
        note: rule.note,
      });
    }
  }
  return results;
}

export type KitchenConstraint = 'no-stove' | 'microwave' | 'under-5' | 'no-fridge';

export interface DormMeal {
  id: string;
  title: string;
  emoji: string;
  prepMinutes: number;
  ingredients: string[];
  constraints: KitchenConstraint[];
  steps: string;
  proteinNote: string;
}

export const DORM_MEAL_CONSTRAINTS: Array<{ id: KitchenConstraint; label: string }> = [
  { id: 'no-stove', label: 'No Stove' },
  { id: 'microwave', label: 'Microwave / Kettle' },
  { id: 'under-5', label: 'Under 5 Ingredients' },
  { id: 'no-fridge', label: 'No Fridge Needed' },
];

export const DORM_MEALS: DormMeal[] = [
  {
    id: 'chickpea-smash',
    title: '5-Min Smash Chickpea Wrap',
    emoji: '🌯',
    prepMinutes: 5,
    ingredients: ['Canned chickpeas', 'Tortilla', 'Lemon juice', 'Black pepper'],
    constraints: ['no-stove', 'under-5', 'no-fridge'],
    steps: 'Drain chickpeas, mash with fork + lemon + pepper, roll into tortilla.',
    proteinNote: '~15 g plant protein',
  },
  {
    id: 'peanut-noodle-cup',
    title: 'Hot-Kettle Peanut Ramen Cup',
    emoji: '🍜',
    prepMinutes: 6,
    ingredients: ['Instant rice noodles', 'Peanut butter', 'Soy sauce', 'Chili flakes'],
    constraints: ['no-stove', 'microwave', 'under-5', 'no-fridge'],
    steps: 'Steep noodles in boiling kettle water 4 min, drain half, stir in PB + soy.',
    proteinNote: '~14 g plant protein',
  },
  {
    id: 'oat-power-jar',
    title: 'Warm Maple-Chia Oats',
    emoji: '🥣',
    prepMinutes: 4,
    ingredients: ['Rolled oats', 'Soy milk tetra', 'Chia seeds', 'Banana'],
    constraints: ['no-stove', 'microwave', 'under-5', 'no-fridge'],
    steps: 'Microwave oats + soy milk 90s (or steep in boiling water), top with chia & banana.',
    proteinNote: '~12 g plant protein',
  },
  {
    id: 'black-bean-quesadilla',
    title: 'Microwave Black Bean Bowl',
    emoji: '🫘',
    prepMinutes: 4,
    ingredients: ['Canned black beans', 'Microwave rice pouch', 'Salsa', 'Lime'],
    constraints: ['no-stove', 'microwave', 'under-5', 'no-fridge'],
    steps: 'Heat rice pouch 90s, pour rinsed beans + salsa, microwave 60s, squeeze lime.',
    proteinNote: '~16 g plant protein',
  },
  {
    id: 'avocado-edamame-toast',
    title: 'Crunchy Edamame Toast',
    emoji: '🥑',
    prepMinutes: 5,
    ingredients: ['Sourdough', 'Frozen edamame', 'Avocado', 'Sesame salt'],
    constraints: ['no-stove', 'microwave', 'under-5'],
    steps: 'Microwave edamame 2 min, smash with avocado onto toast, sprinkle salt.',
    proteinNote: '~14 g plant protein',
  },
  {
    id: 'couscous-med-bowl',
    title: 'Kettle Couscous & Olive Bowl',
    emoji: '🥗',
    prepMinutes: 7,
    ingredients: ['Couscous', 'Jarred olives', 'Sun-dried tomatoes', 'Canned lentils'],
    constraints: ['no-stove', 'under-5', 'no-fridge'],
    steps: 'Pour boiling water over couscous (1:1), cover 5 min, fluff with lentils & olives.',
    proteinNote: '~17 g plant protein',
  },
];
