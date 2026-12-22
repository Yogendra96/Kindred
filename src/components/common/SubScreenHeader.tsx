import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { CaretLeft } from 'phosphor-react-native';
import { MotiView } from 'moti';
import { animations } from '../../theme/theme';
import { useTheme } from '../../theme/ThemeProvider';
import HapticFeedbackService from '../../services/HapticFeedbackService';

export interface SubScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBackPress?: () => void;
  rightElement?: React.ReactNode;
}

export const SubScreenHeader = ({
  title,
  subtitle,
  onBackPress,
  rightElement,
}: SubScreenHeaderProps) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { isDark, isHighContrast } = useTheme();
  const iconColor = isDark || isHighContrast ? '#FFFFFF' : '#0B1620';

  const handleBack = () => {
    HapticFeedbackService.triggerSelection();
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  return (
    <MotiView
      style={[styles.header, { paddingTop: Math.max(insets.top + 12, 20) }]}
      from={{ opacity: 0, translateY: -20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={animations.spring.gentle}
    >
      <View style={styles.headerRow}>
        <View style={styles.leftContainer}>
          <TouchableOpacity
            onPress={handleBack}
            style={[styles.backButton, !isDark && !isHighContrast && styles.backButtonLight]}
            accessibilityRole='button'
            accessibilityLabel='Go back'
            hitSlop={10}
          >
            <CaretLeft size={24} color={iconColor} />
          </TouchableOpacity>
          <Text
            style={[styles.title, !isDark && !isHighContrast && styles.titleLight]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {title}
          </Text>
        </View>
        {rightElement && <View style={styles.rightContainer}>{rightElement}</View>}
      </View>
      {subtitle && (
        <Text style={[styles.subtitle, !isDark && !isHighContrast && styles.subtitleLight]}>
          {subtitle}
        </Text>
      )}
    </MotiView>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftContainer: {
    flex: 1,
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginRight: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  backButtonLight: {
    backgroundColor: 'rgba(11, 22, 32, 0.08)',
  },
  title: {
    flexShrink: 1,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  titleLight: {
    color: '#0B1620',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 6,
    paddingLeft: 52, // Align with the start of the title text (backButton width 40 + gap 12 = 52)
  },
  subtitleLight: {
    color: 'rgba(11, 22, 32, 0.65)',
  },
  rightContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
});
