import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SmartCameraCapture } from '../../components/SmartCameraCapture';
import type { ImageClassificationResult } from '../../services/AIVisionService';
import { useToast } from '../../contexts/ToastContext';
import { SpaceBackground } from '../../components/common/SpaceBackground';
import { SubScreenHeader } from '../../components/common/SubScreenHeader';
import { GlassCard } from '../../components/common/GlassCard';
import {
  analyzeIngredients,
  SAMPLE_INGREDIENT_LABELS,
  type AllergenId,
} from '../../data/ingredientDecoder';

type CameraMode = 'waste' | 'food' | 'transport' | 'energy';

const VisionCameraScreen = () => {
  const { showToast } = useToast();

  const [activeMode, setActiveMode] = useState<CameraMode | null>(null);
  const [labelText, setLabelText] = useState(SAMPLE_INGREDIENT_LABELS[0].text);
  const [allergens, setAllergens] = useState<AllergenId[]>(['gluten']);

  const analysis = useMemo(() => analyzeIngredients(labelText, allergens), [labelText, allergens]);

  const toggleAllergen = (id: AllergenId) => {
    setAllergens(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const handleResult = (result: ImageClassificationResult) => {
    setActiveMode(null);
    showToast(
      `Detected: ${result.subcategory || result.category} (${(result.confidence * 100).toFixed(
        0,
      )}%)\nImpact: ${result.carbonImpact.toFixed(2)}kg CO₂`,
      'success',
    );
  };

  const MODES: {
    id: CameraMode;
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    desc: string;
  }[] = [
    {
      id: 'waste',
      icon: 'trash-bin',
      title: 'Smart Waste',
      desc: 'Recycling classification',
    },
    {
      id: 'food',
      icon: 'restaurant',
      title: 'Food Carbon',
      desc: 'Meal footprint analysis',
    },
    {
      id: 'transport',
      icon: 'car',
      title: 'Transport',
      desc: 'Vehicle emission detection',
    },
    {
      id: 'energy',
      icon: 'speedometer',
      title: 'Energy Reader',
      desc: 'Automatic meter reading',
    },
  ];

  return (
    <SpaceBackground earthPosition='bottom-right' enableComets={true}>
      <SubScreenHeader title='Reality Lens' />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.promptText}>
          Select a lens mode below to analyze real-world carbon impact:
        </Text>

        {/* Mode Grid */}
        <View style={styles.gridContainer}>
          {MODES.map(mode => (
            <TouchableOpacity
              key={mode.id}
              style={styles.modeCard}
              accessibilityRole='button'
              accessibilityLabel={`${mode.title}: ${mode.desc}`}
              onPress={() => setActiveMode(mode.id)}
              activeOpacity={0.8}
            >
              <View style={styles.iconCircle}>
                <Ionicons name={mode.icon} size={36} color='#4CAF50' />
              </View>
              <Text style={styles.modeTitle}>{mode.title}</Text>
              <Text style={styles.modeDesc}>{mode.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Offline Hidden-Ingredient, E-Number & Allergen Decoder */}
        <GlassCard style={styles.decoderCard}>
          <Text style={styles.decoderTitle}>Offline Ingredient &amp; E-Number Decoder</Text>
          <Text style={styles.decoderSub}>
            Paste any label to catch gelatin, L-cysteine, E120, shellac, hidden fish broths &amp;
            personal allergens.
          </Text>
          <View style={styles.chipRow}>
            {SAMPLE_INGREDIENT_LABELS.map(sample => (
              <TouchableOpacity
                key={sample.label}
                style={styles.chip}
                onPress={() => setLabelText(sample.text)}
              >
                <Text style={styles.chipText}>{sample.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput
            style={styles.textArea}
            multiline
            value={labelText}
            onChangeText={setLabelText}
            placeholder='Paste food or cosmetic ingredients...'
            placeholderTextColor='rgba(255,255,255,0.4)'
            accessibilityLabel='Ingredient label text'
          />
          <View style={styles.chipRow}>
            {(['gluten', 'soy', 'nuts', 'sesame'] as AllergenId[]).map(a => {
              const active = allergens.includes(a);
              return (
                <TouchableOpacity
                  key={a}
                  style={[styles.chip, active && styles.chipActive]}
                  accessibilityRole='checkbox'
                  accessibilityState={{ checked: active }}
                  onPress={() => toggleAllergen(a)}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {a.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text
            style={[
              styles.verdictText,
              analysis.verdict === 'not_vegan'
                ? styles.verdictBad
                : analysis.verdict === 'caution'
                  ? styles.verdictWarn
                  : styles.verdictGood,
            ]}
          >
            {analysis.verdict === 'not_vegan'
              ? `Not Vegan — ${analysis.flags.length} flag(s) found`
              : analysis.verdict === 'caution'
                ? `Check Source / Allergen — ${analysis.flags.length} flag(s)`
                : 'Looks Vegan & Allergen-Clear!'}
          </Text>
          {analysis.flags.map(flag => (
            <View key={flag.label} style={styles.flagBox}>
              <Text style={styles.flagTitle}>
                {flag.label}
                {flag.code ? ` (${flag.code})` : ''}
              </Text>
              <Text style={styles.flagReason}>{flag.reason}</Text>
              <Text style={styles.flagSwap}>Swap: {flag.swap}</Text>
            </View>
          ))}
        </GlassCard>
      </ScrollView>

      {/* Camera Modal overlay */}
      {activeMode && (
        <SmartCameraCapture
          mode={activeMode}
          visible={true}
          onResult={handleResult}
          onClose={() => setActiveMode(null)}
        />
      )}
    </SpaceBackground>
  );
};

const styles = StyleSheet.create({
  promptText: {
    color: '#aaa',
    fontSize: 16,
    padding: 24,
    textAlign: 'center',
    lineHeight: 22,
  },
  gridContainer: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'center',
  },
  modeCard: {
    width: '45%',
    backgroundColor: '#1E1E1E',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  modeTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  modeDesc: {
    color: '#888',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
  },
  scrollContent: {
    paddingBottom: 48,
  },
  decoderCard: {
    marginHorizontal: 16,
    marginTop: 22,
    padding: 16,
    gap: 10,
  },
  decoderTitle: {
    color: '#FFFFFF',
    fontSize: 16.5,
    fontWeight: '800',
  },
  decoderSub: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 12.5,
    lineHeight: 18,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  chip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  chipActive: {
    borderColor: 'rgba(56,239,125,0.58)',
    backgroundColor: 'rgba(56,239,125,0.16)',
  },
  chipText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 11.5,
    fontWeight: '700',
  },
  chipTextActive: {
    color: '#38EF7D',
  },
  textArea: {
    minHeight: 74,
    textAlignVertical: 'top',
    backgroundColor: 'rgba(8,12,16,0.58)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: 12,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 13.5,
  },
  verdictText: {
    fontSize: 14,
    fontWeight: '800',
    marginTop: 2,
  },
  verdictBad: {
    color: '#FF6B8B',
  },
  verdictWarn: {
    color: '#F2C94C',
  },
  verdictGood: {
    color: '#38EF7D',
  },
  flagBox: {
    backgroundColor: 'rgba(8,12,16,0.5)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 12,
    gap: 3,
  },
  flagTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  flagReason: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: 12,
  },
  flagSwap: {
    color: '#38EF7D',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default VisionCameraScreen;
