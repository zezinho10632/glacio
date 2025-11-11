import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import RootNavigator from './src/navigation/RootNavigator';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { DataProvider } from './src/context/DataContext';
import Toast from './src/components/Toast';

function AppContainer() {
  const colorScheme = useColorScheme();
  const { themeMode } = useTheme();
  const isDark = themeMode === 'dark' || (themeMode === 'system' && colorScheme === 'dark');

  return (
    <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
      <RootNavigator />
      <Toast />
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <AppContainer />
      </DataProvider>
    </ThemeProvider>
  );
}
