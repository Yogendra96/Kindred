import React from 'react';
import { View, StyleSheet } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

export interface GlassCardProps {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

export const GlassCard = ({ style, children }: GlassCardProps) => {
  const { isDark, isHighContrast } = useTheme();
  return (
    <View
      style={[
        styles.glassCard,
        !isDark && !isHighContrast && styles.glassCardLight,
        isHighContrast && styles.glassCardHighContrast,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  glassCardLight: {
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderColor: 'rgba(17, 153, 142, 0.16)',
  },
  glassCardHighContrast: {
    backgroundColor: '#0B0F13',
    borderColor: '#38EF7D',
    borderWidth: 1.5,
  },
});
