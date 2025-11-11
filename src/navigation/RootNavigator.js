import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ModelsScreen from '../screens/ModelsScreen';
import ModelDetailsScreen from '../screens/ModelDetailsScreen';
import PartsScreen from '../screens/PartsScreen';
import PartDetailsScreen from '../screens/PartDetailsScreen';
import ManualsScreen from '../screens/ManualsScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import QRScannerScreen from '../screens/QRScannerScreen';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../design/colors';
import typography from '../design/typography';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { toggleTheme } = useTheme();

  return (
    <Stack.Navigator initialRouteName="Home" screenOptions={{
      headerTitleStyle: { fontWeight: typography.weight.bold, color: '#fff' },
      headerTintColor: '#fff',
      headerShadowVisible: false,
      headerBackground: () => (
        <LinearGradient colors={[colors.primary, colors.secondary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ flex: 1 }} />
      ),
    }}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
      title: 'Glacio',
          headerRight: () => (
            <>
              <TouchableOpacity onPress={() => navigation.navigate('QRScanner')} style={{ marginRight: 12 }}>
                <Ionicons name="qr-code-outline" size={22} />
              </TouchableOpacity>
              <TouchableOpacity onPress={toggleTheme}>
                <Ionicons name="moon" size={20} />
              </TouchableOpacity>
            </>
          ),
        })}
      />
      <Stack.Screen name="Models" component={ModelsScreen} options={{ title: 'Consultar Modelos' }} />
      <Stack.Screen name="ModelDetails" component={ModelDetailsScreen} options={{ title: 'Detalhes do Modelo' }} />
      <Stack.Screen name="Parts" component={PartsScreen} options={{ title: 'Buscar Peças' }} />
      <Stack.Screen name="PartDetails" component={PartDetailsScreen} options={{ title: 'Detalhes da Peça' }} />
      <Stack.Screen name="Manuals" component={ManualsScreen} options={{ title: 'Manuais Técnicos' }} />
      <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Favoritos' }} />
      <Stack.Screen name="QRScanner" component={QRScannerScreen} options={{ title: 'Scanner de QR (Simulado)' }} />
    </Stack.Navigator>
  );
}