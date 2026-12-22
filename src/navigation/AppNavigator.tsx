// Import screens (we'll create these next)
import HomeScreen from '../screens/main/HomeScreen';
import MapScreen from '../screens/main/MapScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import SocialScreen from '../screens/main/SocialScreen';
import MarketplaceScreen from '../screens/main/MarketplaceScreen';
import AchievementsScreen from '../screens/main/AchievementsScreen';
import CarbonTwinScreen from '../screens/main/CarbonTwinScreen';
import VisionCameraScreen from '../screens/main/VisionCameraScreen';
import VerificationCenterScreen from '../screens/main/VerificationCenterScreen';
import VeganCalculatorScreen from '../screens/main/VeganCalculatorScreen';
import VeganTravelScreen from '../screens/main/VeganTravelScreen';
import VeganMeetScreen from '../screens/main/VeganMeetScreen';
import VeganJobsScreen from '../screens/main/VeganJobsScreen';
import VeggregatorScreen from '../screens/main/VeggregatorScreen';
import VeganStaysScreen from '../screens/main/VeganStaysScreen';
import EthicalLaunchpadScreen from '../screens/main/EthicalLaunchpadScreen';
import RescueSwipeScreen from '../screens/main/RescueSwipeScreen';
import EthicalCardScreen from '../screens/main/EthicalCardScreen';
import CrossedPathsScreen from '../screens/main/CrossedPathsScreen';
import SanctuaryAssuranceScreen from '../screens/main/SanctuaryAssuranceScreen';
import AnalyticsDashboardScreen from '../screens/main/AnalyticsDashboardScreen';
import LearningCenterScreen from '../screens/main/LearningCenterScreen';
import SmartDevicesScreen from '../screens/main/SmartDevicesScreen';
import GarageTripsScreen from '../screens/main/GarageTripsScreen';
import ExploreHubScreen from '../screens/main/ExploreHubScreen';
import VeganKitchenScreen from '../screens/main/VeganKitchenScreen';
import DataConnectionsScreen from '../screens/main/DataConnectionsScreen';
import OffsetScreen from '../screens/main/OffsetScreen';
import ChargingAdScreen from '../screens/main/ChargingAdScreen';
import WalletScreen from '../screens/main/WalletScreen';
import CorporateLeaderboardScreen from '../screens/main/CorporateLeaderboardScreen';
import AuthNavigator from './AuthNavigator';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { House, MapTrifold, User, Users, ShoppingCart, Trophy } from 'phosphor-react-native';
import AppErrorBoundary from '../components/ui/AppErrorBoundary';
import logger from '../services/LoggerService';
import { ErrorHandler } from '../utils/errorHandler';

const log = logger.withTag('AppNavigator');

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const weight = focused ? 'fill' : 'regular';

          if (route.name === 'Home') return <House size={size} color={color} weight={weight} />;
          if (route.name === 'Map') return <MapTrifold size={size} color={color} weight={weight} />;
          if (route.name === 'Social') return <Users size={size} color={color} weight={weight} />;
          if (route.name === 'Market')
            return <ShoppingCart size={size} color={color} weight={weight} />;
          if (route.name === 'Profile') return <User size={size} color={color} weight={weight} />;

          return null;
        },
        tabBarActiveTintColor: '#38EF7D',
        tabBarInactiveTintColor: 'rgba(255,255,255,0.48)',
        tabBarTestID: `${route.name.toLowerCase()}-tab`,
        tabBarStyle: {
          backgroundColor: '#0B1016',
          borderTopColor: 'rgba(255,255,255,0.08)',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name='Home' component={HomeScreen} />
      <Tab.Screen name='Map' component={MapScreen} />
      <Tab.Screen name='Social' component={SocialScreen} />
      <Tab.Screen name='Market' component={MarketplaceScreen} />
      <Tab.Screen name='Profile' component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  useEffect(() => {
    ErrorHandler.installGlobalHandlers();
    log.info('AppNavigator mounted — global error handlers installed');
    return () => log.info('AppNavigator unmounted');
  }, []);

  return (
    <AppErrorBoundary tag='AppNavigator'>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name='MainTabs' component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name='Achievements' component={AchievementsScreen} />
        <Stack.Screen name='CarbonTwin' component={CarbonTwinScreen} />
        <Stack.Screen name='VisionCamera' component={VisionCameraScreen} />
        <Stack.Screen name='Verification' component={VerificationCenterScreen} />
        <Stack.Screen name='VeganCalculator' component={VeganCalculatorScreen} />
        <Stack.Screen name='VeganTravel' component={VeganTravelScreen} />
        <Stack.Screen name='VeganMeet' component={VeganMeetScreen} />
        <Stack.Screen name='VeganJobs' component={VeganJobsScreen} />
        <Stack.Screen name='Veggregator' component={VeggregatorScreen} />
        <Stack.Screen name='VeganStays' component={VeganStaysScreen} />
        <Stack.Screen name='EthicalLaunchpad' component={EthicalLaunchpadScreen} />
        <Stack.Screen name='RescueSwipe' component={RescueSwipeScreen} />
        <Stack.Screen name='EthicalCard' component={EthicalCardScreen} />
        <Stack.Screen name='CrossedPaths' component={CrossedPathsScreen} />
        <Stack.Screen name='SanctuaryAssurance' component={SanctuaryAssuranceScreen} />
        <Stack.Screen name='Analytics' component={AnalyticsDashboardScreen} />
        <Stack.Screen name='LearningCenter' component={LearningCenterScreen} />
        <Stack.Screen name='SmartDevices' component={SmartDevicesScreen} />
        <Stack.Screen name='GarageTrips' component={GarageTripsScreen} />
        <Stack.Screen name='VeganKitchen' component={VeganKitchenScreen} />
        <Stack.Screen name='ExploreHub' component={ExploreHubScreen} />
        <Stack.Screen name='DataConnections' component={DataConnectionsScreen} />
        <Stack.Screen name='Offset' component={OffsetScreen} />
        <Stack.Screen
          name='ChargingAd'
          component={ChargingAdScreen}
          options={{
            headerShown: false,
            animation: 'fade',
            presentation: 'fullScreenModal',
          }}
        />
        <Stack.Screen name='Wallet' component={WalletScreen} />
        <Stack.Screen name='CorporateLeaderboard' component={CorporateLeaderboardScreen} />
        <Stack.Screen
          name='Auth'
          component={AuthNavigator}
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />
      </Stack.Navigator>
    </AppErrorBoundary>
  );
};

export default AppNavigator;
