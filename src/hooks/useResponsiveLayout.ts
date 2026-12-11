import { useWindowDimensions } from 'react-native';

export interface ResponsiveLayout {
  width: number;
  height: number;
  isCompact: boolean;
  isTablet: boolean;
  isLandscape: boolean;
  columns: number;
  contentMaxWidth: number;
}

/**
 * Reactive viewport hook backed by `useWindowDimensions` so layouts
 * adapt smoothly on tablets, split-screen, foldables, and orientation changes.
 */
export function useResponsiveLayout(): ResponsiveLayout {
  const { width, height } = useWindowDimensions();
  const isCompact = width < 375;
  const isTablet = width >= 768;
  const isLandscape = width > height;
  const columns = width >= 1024 ? 4 : width >= 768 ? 3 : 2;
  const contentMaxWidth = isTablet ? 760 : width;

  return {
    width,
    height,
    isCompact,
    isTablet,
    isLandscape,
    columns,
    contentMaxWidth,
  };
}
