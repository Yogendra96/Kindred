import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Sparkle, ForkKnife, Clock } from 'phosphor-react-native';
import { SpaceBackground } from '../../components/common/SpaceBackground';
import { SubScreenHeader } from '../../components/common/SubScreenHeader';
import { GlassCard } from '../../components/common/GlassCard';
import HapticFeedbackService from '../../services/HapticFeedbackService';
import {
  veganizeIngredients,
  DORM_MEALS,
  DORM_MEAL_CONSTRAINTS,
  type KitchenConstraint,
} from '../../data/veganKitchenData';

const VeganKitchenScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'veganizer' | 'dorm'>('veganizer');
  const [recipeText, setRecipeText] = useState(
    '2 eggs, 1 cup milk, 4 tbsp butter, chicken broth, honey',
  );
  const [constraints, setConstraints] = useState<KitchenConstraint[]>(['no-stove', 'no-fridge']);

  const swaps = useMemo(() => veganizeIngredients(recipeText), [recipeText]);
  const meals = useMemo(
    () => DORM_MEALS.filter(m => constraints.every(c => m.constraints.includes(c))),
    [constraints],
  );

  const toggleConstraint = (id: KitchenConstraint) => {
    HapticFeedbackService.triggerSelection();
    setConstraints(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  return (
    <SpaceBackground earthPosition='top-right' enableComets={false}>
      <SubScreenHeader
        title='Vegan Kitchen Lab'
        subtitle='Recipe Veganizer & minimal-kitchen dorm meals'
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.chip, activeTab === 'veganizer' && styles.chipActive]}
            accessibilityRole='tab'
            accessibilityState={{ selected: activeTab === 'veganizer' }}
            onPress={() => {
              HapticFeedbackService.triggerSelection();
              setActiveTab('veganizer');
            }}
          >
            <Sparkle
              size={14}
              color={activeTab === 'veganizer' ? '#38EF7D' : '#aaa'}
              weight='duotone'
            />
            <Text style={[styles.chipText, activeTab === 'veganizer' && styles.chipTextActive]}>
              Recipe Veganizer
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.chip, activeTab === 'dorm' && styles.chipActive]}
            accessibilityRole='tab'
            accessibilityState={{ selected: activeTab === 'dorm' }}
            onPress={() => {
              HapticFeedbackService.triggerSelection();
              setActiveTab('dorm');
            }}
          >
            <ForkKnife
              size={14}
              color={activeTab === 'dorm' ? '#38EF7D' : '#aaa'}
              weight='duotone'
            />
            <Text style={[styles.chipText, activeTab === 'dorm' && styles.chipTextActive]}>
              Dorm Meals
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'veganizer' ? (
          <View style={styles.stack}>
            <GlassCard style={styles.card}>
              <Text style={styles.cardTitle}>Paste Recipe Ingredients</Text>
              <Text style={styles.cardSub}>
                Offline substitutions preserving flavor, texture & baking ratios.
              </Text>
              <TextInput
                style={styles.textArea}
                multiline
                value={recipeText}
                onChangeText={setRecipeText}
                placeholder='e.g. 2 eggs, milk, butter, honey, chicken broth'
                placeholderTextColor='rgba(255,255,255,0.4)'
                accessibilityLabel='Recipe ingredients input'
              />
            </GlassCard>

            {swaps.length === 0 ? (
              <GlassCard style={styles.card}>
                <Text style={styles.emptyText}>
                  No animal-derived ingredients matched — looks plant-based already!
                </Text>
              </GlassCard>
            ) : (
              swaps.map(swap => (
                <GlassCard key={swap.ingredient} style={styles.swapCard}>
                  <Text style={styles.swapLabel}>REPLACE {swap.ingredient.toUpperCase()}</Text>
                  <Text style={styles.swapTitle}>{swap.replacement}</Text>
                  <Text style={styles.swapRatio}>Ratio: {swap.ratio}</Text>
                  <Text style={styles.swapNote}>{swap.note}</Text>
                </GlassCard>
              ))
            )}
          </View>
        ) : (
          <View style={styles.stack}>
            <View style={styles.constraintWrap}>
              {DORM_MEAL_CONSTRAINTS.map(c => {
                const active = constraints.includes(c.id);
                return (
                  <TouchableOpacity
                    key={c.id}
                    style={[styles.chip, active && styles.chipActive]}
                    accessibilityRole='checkbox'
                    accessibilityState={{ checked: active }}
                    onPress={() => toggleConstraint(c.id)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {c.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {meals.map(meal => (
              <GlassCard key={meal.id} style={styles.card}>
                <View style={styles.mealTop}>
                  <Text style={styles.mealEmoji}>{meal.emoji}</Text>
                  <View style={styles.mealBadge}>
                    <Clock size={12} color='#38EF7D' weight='bold' />
                    <Text style={styles.mealBadgeText}>
                      {meal.prepMinutes} min · {meal.proteinNote}
                    </Text>
                  </View>
                </View>
                <Text style={styles.cardTitle}>{meal.title}</Text>
                <Text style={styles.mealIngredients}>{meal.ingredients.join(' · ')}</Text>
                <Text style={styles.cardSub}>{meal.steps}</Text>
              </GlassCard>
            ))}
          </View>
        )}
      </ScrollView>
    </SpaceBackground>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingBottom: 48,
    gap: 14,
  },
  tabRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  constraintWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  chipActive: {
    borderColor: 'rgba(56,239,125,0.58)',
    backgroundColor: 'rgba(56,239,125,0.16)',
  },
  chipText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12.5,
    fontWeight: '700',
  },
  chipTextActive: {
    color: '#38EF7D',
  },
  stack: {
    gap: 12,
  },
  card: {
    padding: 16,
    gap: 6,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16.5,
    fontWeight: '800',
  },
  cardSub: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: 13,
    lineHeight: 19,
  },
  textArea: {
    marginTop: 6,
    minHeight: 82,
    textAlignVertical: 'top',
    backgroundColor: 'rgba(8,12,16,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: 12,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 14,
  },
  emptyText: {
    color: '#38EF7D',
    fontSize: 13.5,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: 8,
  },
  swapCard: {
    padding: 15,
    gap: 4,
    borderColor: 'rgba(56,239,125,0.25)',
  },
  swapLabel: {
    color: '#FF6B8B',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  swapTitle: {
    color: '#38EF7D',
    fontSize: 16,
    fontWeight: '800',
  },
  swapRatio: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '600',
  },
  swapNote: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 12.5,
  },
  mealTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  mealEmoji: {
    fontSize: 28,
  },
  mealBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mealBadgeText: {
    color: '#38EF7D',
    fontSize: 12,
    fontWeight: '700',
  },
  mealIngredients: {
    color: '#00B4DB',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default VeganKitchenScreen;
