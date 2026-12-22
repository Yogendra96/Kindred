import { NativeModules } from 'react-native';
import {
  getLocalAICapabilities,
  analyzeLabelOffline,
  veganizeRecipeLocal,
} from '../LocalAIService';

describe('LocalAIService (fallback mode)', () => {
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

    const empty = await analyzeLabelOffline({});
    expect(empty.verdict).toBe('vegan');
    expect(empty.extractedText).toBe('');
  });

  it('veganizes recipes offline through the adapter', async () => {
    const res = await veganizeRecipeLocal('2 eggs, chicken broth, honey');
    expect(res.engine).toBe('offline_rules_fallback');
    expect(res.swaps.map(s => s.ingredient)).toEqual(
      expect.arrayContaining(['Eggs', 'Meat / Fish Broth', 'Honey']),
    );
  });
});

describe('LocalAIService (native bridge ready & error fallback)', () => {
  const originalBridge = NativeModules.KindredLocalAI;

  afterEach(() => {
    NativeModules.KindredLocalAI = originalBridge;
    jest.resetModules();
  });

  it('uses native OCR, classifier, and LLM bridges when present and falls back on error', async () => {
    const extractTextFromImage = jest
      .fn()
      .mockResolvedValueOnce('Sugar, gelatin')
      .mockRejectedValueOnce(new Error('ocr failed'));
    const classifyImage = jest.fn().mockResolvedValue({ label: 'plastic', confidence: 0.9 });
    const generateText = jest
      .fn()
      .mockResolvedValueOnce('Use flax egg instead.')
      .mockRejectedValueOnce(new Error('llm failed'));

    NativeModules.KindredLocalAI = {
      extractTextFromImage,
      classifyImage,
      generateText,
    };

    let mod: typeof import('../LocalAIService');
    jest.isolateModules(() => {
      mod = require('../LocalAIService');
    });

    expect(mod!.getLocalAICapabilities()).toEqual({
      ocr: 'native_ready',
      visionClassifier: 'native_ready',
      localLlm: 'native_ready',
    });

    const ocrOk = await mod!.analyzeLabelOffline({ imageUri: 'file://label.jpg' });
    expect(ocrOk.engine).toBe('native_ready');
    expect(ocrOk.verdict).toBe('not_vegan');

    const ocrFail = await mod!.analyzeLabelOffline({
      imageUri: 'file://bad.jpg',
      rawText: 'oats',
    });
    expect(ocrFail.engine).toBe('offline_rules_fallback');
    expect(ocrFail.verdict).toBe('vegan');

    const llmOk = await mod!.veganizeRecipeLocal('1 egg');
    expect(llmOk.engine).toBe('native_ready');
    expect(llmOk.summary).toBe('Use flax egg instead.');

    const llmFail = await mod!.veganizeRecipeLocal('1 egg');
    expect(llmFail.engine).toBe('offline_rules_fallback');
    expect(llmFail.summary).toBeUndefined();
  });
});
