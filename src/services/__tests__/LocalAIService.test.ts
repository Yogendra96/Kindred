import {
  getLocalAICapabilities,
  analyzeLabelOffline,
  veganizeRecipeLocal,
} from '../LocalAIService';

describe('LocalAIService', () => {
  it('reports offline rules fallback when native packs are absent', () => {
    expect(getLocalAICapabilities()).toEqual({
      ocr: 'offline_rules_fallback',
      visionClassifier: 'offline_rules_fallback',
      localLlm: 'offline_rules_fallback',
    });
  });

  it('decodes ingredient labels offline through the adapter', async () => {
    const result = await analyzeLabelOffline({ rawText: 'Sugar, gelatin, carmine (E120)' });
    expect(result.engine).toBe('offline_rules_fallback');
    expect(result.verdict).toBe('not_vegan');
    expect(result.flags.length).toBeGreaterThanOrEqual(2);
  });

  it('veganizes recipes offline through the adapter', async () => {
    const res = await veganizeRecipeLocal('2 eggs, chicken broth, honey');
    expect(res.engine).toBe('offline_rules_fallback');
    expect(res.swaps.map(s => s.ingredient)).toEqual(
      expect.arrayContaining(['Eggs', 'Meat / Fish Broth', 'Honey']),
    );
  });
});
