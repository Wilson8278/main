/**
 * NaneyoPartner
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  MD3DarkTheme,
  MD3LightTheme,
  Provider as PaperProvider,
} from 'react-native-paper';
import {
  DarkTheme as NavDarkTheme,
  DefaultTheme as NavLightTheme,
  NavigationContainer,
} from '@react-navigation/native';
import StackNavigator from './src/routes/StackNavigator';
import { navigationRef } from './src/routes/navigationRef';
import { ThemeProvider, useTheme } from './src/hooks/useTheme';
import { WorkingHoursProvider } from './src/hooks/useWorkingHours';
import './src/i18n';

function ThemedApp() {
  const { isDark, colors } = useTheme();

  const paperTheme = isDark
    ? { ...MD3DarkTheme, colors: { ...MD3DarkTheme.colors, primary: colors.primary } }
    : { ...MD3LightTheme, colors: { ...MD3LightTheme.colors, primary: colors.primary } };

  const navTheme = isDark
    ? {
        ...NavDarkTheme,
        colors: { ...NavDarkTheme.colors, background: colors.bg, card: colors.surface },
      }
    : {
        ...NavLightTheme,
        colors: { ...NavLightTheme.colors, background: colors.bg, card: colors.surface },
      };

  return (
    <PaperProvider theme={paperTheme} settings={{ rippleEffectEnabled: false }}>
      <NavigationContainer ref={navigationRef} theme={navTheme}>
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={colors.bg}
        />
        <StackNavigator />
      </NavigationContainer>
    </PaperProvider>
  );
}

function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <WorkingHoursProvider>
            <ThemedApp />
          </WorkingHoursProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
