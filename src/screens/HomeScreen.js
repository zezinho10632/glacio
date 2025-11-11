import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../design/colors';
import spacing from '../design/spacing';
import typography from '../design/typography';
import shadows from '../design/shadows';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const MenuCard = ({ icon, title, subtitle, route }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate(route)}>
      <View style={styles.cardIcon}>
        <Ionicons name={icon} size={28} color="#0066CC" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#003D7A" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={[colors.primary, colors.secondary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.logoWrap}>
        <Ionicons name="snow-outline" size={40} color="#fff" />
        <Text style={styles.logoText}>Glacio</Text>
      </LinearGradient>

      <MenuCard icon="list-outline" title="Consultar Modelos" subtitle="Catálogo completo" route="Models" />
      <MenuCard icon="cube-outline" title="Buscar Peças" subtitle="Peças e compatibilidades" route="Parts" />
      <MenuCard icon="document-text-outline" title="Manuais Técnicos" subtitle="Instalação e manutenção" route="Manuals" />
      <MenuCard icon="heart-outline" title="Favoritos" subtitle="Modelos e peças salvos" route="Favorites" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.md, backgroundColor: colors.background },
  logoWrap: { alignItems: 'center', marginVertical: spacing.md, paddingVertical: spacing.md, borderRadius: 16 },
  logoText: { ...typography.heading1, color: '#fff', marginTop: 8, fontWeight: typography.weight.bold },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.sm,
    borderRadius: 12,
    marginBottom: spacing.sm,
    ...shadows.medium,
  },
  cardIcon: { width: 36, alignItems: 'center', marginRight: spacing.xs },
  cardTitle: { fontSize: 16, fontWeight: typography.weight.semibold, color: colors.primaryDark },
  cardSubtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
});