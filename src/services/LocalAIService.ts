import { NativeModules } from 'react-native';
import {
  analyzeIngredients,
  type AllergenId,
  type IngredientAnalysis,
} from '../data/ingredientDecoder';
import { veganizeIngredients, type SwapSuggestion } from '../data/veganKitchenData';

export type LocalAIEngineStatus = 'native_ready' | 'offline_rules_fallback';

export interface LocalAICapabilities {
  ocr: LocalAIEngineStatus;
  visionClassifier: LocalAIEngineStatus;
  localLlm: LocalAIEngineStatus;
}

interface NativeLocalAIBridge {
  extractTextFromImage?: (uri: string) => Promise<string>;
  classifyImage?: (uri: string) => Promise<{ label: string; confidence: number }>;
  generateText?: (prompt: string) => Promise<string>;
}

const nativeAI: NativeLocalAIBridge | undefined = NativeModules?.KindredLocalAI;

/**
 * Unified on-device AI/ML adapter covering:
 * 1. OCR (Google ML Kit / Apple Vision) -> ingredientDecoder
 * 2. Vision classification (LiteRT / ONNX Runtime)
 * 3. Optional local small LLM (AICore Gemini Nano / llama.rn) -> veganKitchenData
 *
 * Gracefully falls back to deterministic offline engines when native model packs
 * are not installed so the base APK/IPA stays lean and reliable.
 */
export function getLocalAICapabilities(): LocalAICapabilities {
  return {
    ocr: nativeAI?.extractTextFromImage ? 'native_ready' : 'offline_rules_fallback',
    visionClassifier: nativeAI?.classifyImage ? 'native_ready' : 'offline_rules_fallback',
    localLlm: nativeAI?.generateText ? 'native_ready' : 'offline_rules_fallback',
  };
}

export async function analyzeLabelOffline(
  input: { rawText?: string; imageUri?: string },
  allergens: AllergenId[] = [],
): Promise<IngredientAnalysis & { engine: LocalAIEngineStatus; extractedText: string }> {
  let extractedText = input.rawText ?? '';
  let engine: LocalAIEngineStatus = 'offline_rules_fallback';

  if (input.imageUri && nativeAI?.extractTextFromImage) {
    try {
      extractedText = await nativeAI.extractTextFromImage(input.imageUri);
      engine = 'native_ready';
    } catch {
      engine = 'offline_rules_fallback';
    }
  }

  const analysis = analyzeIngredients(extractedText, allergens);
  return { ...analysis, engine, extractedText };
}

export async function veganizeRecipeLocal(
  rawText: string,
): Promise<{ swaps: SwapSuggestion[]; engine: LocalAIEngineStatus; summary?: string }> {
  const swaps = veganizeIngredients(rawText);
  if (nativeAI?.generateText) {
    try {
      const summary = await nativeAI.generateText(
        `Summarize plant-based substitutions for: ${rawText}`,
      );
      return { swaps, engine: 'native_ready', summary };
    } catch {
      return { swaps, engine: 'offline_rules_fallback' };
    }
  }
  return { swaps, engine: 'offline_rules_fallback' };
}
