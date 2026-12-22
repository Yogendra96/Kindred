import React, { useEffect, useRef } from 'react';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { StatusBar, View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { PostHogProvider } from 'posthog-react-native';
import * as Sentry from '@sentry/react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { ToastProvider } from './src/contexts/ToastContext';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';
import { ErrorHandler } from './src/utils/errorHandler';
import { NotificationService } from './src/services/NotificationService';
import { backgroundSyncService } from './src/services/BackgroundSyncService';
import { telemetryService } from './src/services/TelemetryService';
import { OfflineBanner } from './src/components/OfflineBanner';
import { PrivacyConsentModal } from './src/components/ui/PrivacyConsentModal';
import i18n from './src/i18n';
import { useAppStore } from './src/store/useAppStore';
import { linking } from './src/navigation/linking';

// Leave React Native warnings visible in development to catch regressions early

const ThemedStatusBar = () => {
  const { isDark, isHighContrast } = useTheme();
  const dark = isDark || isHighContrast;
  return (
    <StatusBar
      barStyle={dark ? 'light-content' : 'dark-content'}
      backgroundColor={isHighContrast ? '#000000' : dark ? '#080C10' : '#F4FAF6'}
    />
  );
};

const App = () => {
  const navigationRef = useNavigationContainerRef();
  const routeNameRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    // Install global JS error handlers
    ErrorHandler.installGlobalHandlers();

    // Sync saved language preference with i18n
    const savedLanguage = useAppStore.getState().preferences.language;
    if (savedLanguage && savedLanguage !== i18n.language) {
      i18n.changeLanguage(savedLanguage);
    }

    // Initialize telemetry (PostHog + Sentry cross-linking)
    telemetryService.init();

    // Initialize services
    NotificationService.init();

    // Initialize offline sync — loads persisted queue and registers drain handlers
    backgroundSyncService.initialize();
  }, []);

  const handleNavigationReady = () => {
    routeNameRef.current = navigationRef.getCurrentRoute()?.name;
    if (routeNameRef.current) {
      telemetryService.screen(routeNameRef.current);
    }
  };

  const handleNavigationStateChange = () => {
    const previousRouteName = routeNameRef.current;
    const currentRouteName = navigationRef.getCurrentRoute()?.name;

    if (previousRouteName !== currentRouteName && currentRouteName) {
      telemetryService.screen(currentRouteName);
    }
    routeNameRef.current = currentRouteName;
  };

  return (
    <GestureHandlerRootView style={styles.root}>
      <KeyboardProvider>
        <SafeAreaProvider>
          <PostHogProvider
            client={telemetryService.getPostHogClient()}
            autocapture={{
              captureTouches: true,
              captureScreens: false,
            }}
          >
            <ToastProvider>
              <ThemeProvider>
                <NavigationContainer
                  ref={navigationRef}
                  linking={linking}
                  onReady={handleNavigationReady}
                  onStateChange={handleNavigationStateChange}
                >
                  <BottomSheetModalProvider>
                    <View style={styles.root}>
                      <ThemedStatusBar />
                      <AppNavigator />
                      {/* Offline banner sits on top of everything — only visible when offline/syncing */}
                      <OfflineBanner />
                      <PrivacyConsentModal />
                    </View>
                  </BottomSheetModalProvider>
                </NavigationContainer>
              </ThemeProvider>
            </ToastProvider>
          </PostHogProvider>
        </SafeAreaProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

export default Sentry.wrap(App);
