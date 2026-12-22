import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  MagnifyingGlass,
  Car,
  ForkKnife,
  Cpu,
  ChartBar,
  Tree,
  Camera,
  AirplaneTilt,
  House,
  Storefront,
  Heart,
  PawPrint,
  Briefcase,
  QrCode,
  Broadcast,
  ShieldCheck,
  Sparkle,
  Trophy,
  ArrowUpRight,
  GraduationCap,
} from 'phosphor-react-native';
import { SpaceBackground } from '../../components/common/SpaceBackground';
import { SubScreenHeader } from '../../components/common/SubScreenHeader';
import { GlassCard } from '../../components/common/GlassCard';
import { useTheme } from '../../theme/ThemeProvider';
import HapticFeedbackService from '../../services/HapticFeedbackService';

interface ExploreEntry {
  label: string;
  desc: string;
  route: string;
  category: 'Impact & Tracking' | 'Food & Travel' | 'Community & Rescues' | 'Identity & Tools';
  Icon: React.ComponentType<{
    size?: number;
    color?: string;
    weight?: 'duotone' | 'bold' | 'fill';
  }>;
  color: string;
}

const EXPLORE_ENTRIES: ExploreEntry[] = [
  {
    label: 'Garage & Trips',
    desc: 'Offline trips, fuel spend & BT trigger',
    route: 'GarageTrips',
    category: 'Impact & Tracking',
    Icon: Car,
    color: '#F2C94C',
  },
  {
    label: 'Digital Carbon Twin',
    desc: 'Simulate lifestyle CO₂ reductions',
    route: 'CarbonTwin',
    category: 'Impact & Tracking',
    Icon: Cpu,
    color: '#38EF7D',
  },
  {
    label: 'Carbon Offsetting',
    desc: 'Retire verified offsets & trees',
    route: 'Offset',
    category: 'Impact & Tracking',
    Icon: Tree,
    color: '#38EF7D',
  },
  {
    label: 'Eco Analytics',
    desc: 'Deep weekly & category breakdowns',
    route: 'Analytics',
    category: 'Impact & Tracking',
    Icon: ChartBar,
    color: '#00B4DB',
  },
  {
    label: 'Smart Devices',
    desc: 'EV, solar & fitness syncing',
    route: 'SmartDevices',
    category: 'Impact & Tracking',
    Icon: Cpu,
    color: '#A78BFA',
  },
  {
    label: 'Vegan Kitchen Lab',
    desc: 'Recipe veganizer & dorm meals',
    route: 'VeganKitchen',
    category: 'Food & Travel',
    Icon: ForkKnife,
    color: '#38EF7D',
  },
  {
    label: 'Ingredient Decoder',
    desc: 'Offline E-number & allergen checker',
    route: 'VisionCamera',
    category: 'Food & Travel',
    Icon: Camera,
    color: '#00B4DB',
  },
  {
    label: 'Vegan World Travel',
    desc: 'Native-script waiter flashcards',
    route: 'VeganTravel',
    category: 'Food & Travel',
    Icon: AirplaneTilt,
    color: '#38BDF8',
  },
  {
    label: 'Vegan Stays',
    desc: 'Ethical stays & sanctuary hosts',
    route: 'VeganStays',
    category: 'Food & Travel',
    Icon: House,
    color: '#A78BFA',
  },
  {
    label: 'Veggregator Shop',
    desc: 'Ethical brands & grocery stock pins',
    route: 'Veggregator',
    category: 'Food & Travel',
    Icon: Storefront,
    color: '#00B4DB',
  },
  {
    label: 'Travel Buddy & Meet',
    desc: 'Local hosts, friends & events',
    route: 'VeganMeet',
    category: 'Community & Rescues',
    Icon: Heart,
    color: '#FF6B8B',
  },
  {
    label: 'Swipe to Save',
    desc: 'Sponsor urgent sanctuary vet bills',
    route: 'RescueSwipe',
    category: 'Community & Rescues',
    Icon: PawPrint,
    color: '#FF6B8B',
  },
  {
    label: 'Sanctuary Assurance',
    desc: 'Audited vet pool & settlement proof',
    route: 'SanctuaryAssurance',
    category: 'Community & Rescues',
    Icon: ShieldCheck,
    color: '#38EF7D',
  },
  {
    label: 'Ethical Launchpad',
    desc: 'Back cruelty-free startups',
    route: 'EthicalLaunchpad',
    category: 'Community & Rescues',
    Icon: Sparkle,
    color: '#A78BFA',
  },
  {
    label: 'Cruelty-Free Careers',
    desc: 'Climate & plant-based jobs',
    route: 'VeganJobs',
    category: 'Identity & Tools',
    Icon: Briefcase,
    color: '#38EF7D',
  },
  {
    label: 'Ethical Bio Card',
    desc: 'Shareable QR profile & links',
    route: 'EthicalCard',
    category: 'Identity & Tools',
    Icon: QrCode,
    color: '#38EF7D',
  },
  {
    label: 'Beacon Radar',
    desc: 'Fuzzed proximity crossed-paths',
    route: 'CrossedPaths',
    category: 'Identity & Tools',
    Icon: Broadcast,
    color: '#00B4DB',
  },
  {
    label: 'Awards & Achievements',
    desc: 'Badges, streaks & eco-rewards',
    route: 'Achievements',
    category: 'Identity & Tools',
    Icon: Trophy,
    color: '#F2C94C',
  },
  {
    label: 'Learning Center',
    desc: 'Short guides on climate & ethics',
    route: 'LearningCenter',
    category: 'Identity & Tools',
    Icon: GraduationCap,
    color: '#A78BFA',
  },
];

const CATEGORIES: ExploreEntry['category'][] = [
  'Impact & Tracking',
  'Food & Travel',
  'Community & Rescues',
  'Identity & Tools',
];

const ExploreHubScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { isDark, isHighContrast } = useTheme();
  const [query, setQuery] = useState('');
  const light = !isDark && !isHighContrast;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EXPLORE_ENTRIES;
    return EXPLORE_ENTRIES.filter(entry =>
      `${entry.label} ${entry.desc} ${entry.category}`.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <SpaceBackground earthPosition='top-right' enableComets={false}>
      <SubScreenHeader
        title='Explore Kindred'
        subtitle='All climate, food, travel & rescue tools'
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <GlassCard style={styles.searchWrap}>
          <MagnifyingGlass size={18} color={light ? '#0B1620' : 'rgba(255,255,255,0.55)'} />
          <TextInput
            style={[styles.searchInput, light && styles.textDark]}
            value={query}
            onChangeText={setQuery}
            placeholder='Search features (e.g. fuel, decoder, travel)...'
            placeholderTextColor={light ? 'rgba(11,22,32,0.45)' : 'rgba(255,255,255,0.42)'}
            accessibilityLabel='Search Kindred features'
          />
        </GlassCard>

        {CATEGORIES.map(category => {
          const items = filtered.filter(i => i.category === category);
          if (items.length === 0) return null;
          return (
            <View key={category} style={styles.group}>
              <Text style={[styles.groupTitle, light && styles.groupTitleLight]}>{category}</Text>
              <View style={styles.grid}>
                {items.map(item => (
                  <TouchableOpacity
                    key={item.route}
                    activeOpacity={0.8}
                    accessibilityRole='button'
                    accessibilityLabel={`${item.label}: ${item.desc}`}
                    onPress={() => {
                      HapticFeedbackService.triggerSelection();
                      navigation.navigate(item.route);
                    }}
                  >
                    <GlassCard style={styles.rowCard}>
                      <View style={[styles.iconWrap, { backgroundColor: `${item.color}1E` }]}>
                        <item.Icon size={20} color={item.color} weight='duotone' />
                      </View>
                      <View style={styles.rowTextWrap}>
                        <Text style={[styles.rowTitle, light && styles.textDark]}>
                          {item.label}
                        </Text>
                        <Text style={[styles.rowDesc, light && styles.subDark]}>{item.desc}</Text>
                      </View>
                      <ArrowUpRight
                        size={16}
                        color={light ? 'rgba(11,22,32,0.4)' : 'rgba(255,255,255,0.35)'}
                      />
                    </GlassCard>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          );
        })}

        {filtered.length === 0 && (
          <GlassCard style={styles.emptyCard}>
            <Text style={[styles.emptyText, light && styles.textDark]}>
              No features match &ldquo;{query}&rdquo;.
            </Text>
          </GlassCard>
        )}
      </ScrollView>
    </SpaceBackground>
  );
};

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingBottom: 48, gap: 18 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  searchInput: { flex: 1, color: '#FFFFFF', fontSize: 14.5 },
  textDark: { color: '#0B1620' },
  subDark: { color: 'rgba(11,22,32,0.65)' },
  group: { gap: 10 },
  groupTitle: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    paddingHorizontal: 4,
  },
  groupTitleLight: { color: 'rgba(11,22,32,0.62)' },
  grid: { gap: 10 },
  rowCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTextWrap: { flex: 1 },
  rowTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  rowDesc: { color: 'rgba(255,255,255,0.6)', fontSize: 12.5, marginTop: 2 },
  emptyCard: { padding: 24, alignItems: 'center' },
  emptyText: { color: 'rgba(255,255,255,0.7)', fontSize: 14 },
});

export default ExploreHubScreen;
