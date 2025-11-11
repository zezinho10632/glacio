import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../design/colors';
import spacing from '../design/spacing';
import typography from '../design/typography';
import shadows from '../design/shadows';
import FavoriteButton from './FavoriteButton';
import { useData } from '../context/DataContext';

export default function PartCard({ item, onPress, onCompat }) {
  const { favoritesParts } = useData();
  const isFav = favoritesParts.includes(item.code);
  const [uri, setUri] = useState(item?.image || null);
  const scale = React.useRef(new Animated.Value(1)).current;
  const onPressIn = () => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  useEffect(() => {
    setUri(item?.image || null);
  }, [item]);
  return (
    <Animated.View style={[styles.cardWrap, { transform: [{ scale }] }]}>
      <View style={styles.card}>
      <Image
        source={{ uri }}
        style={styles.image}
        onError={() =>
          setUri(
            'https://placehold.co/300x300/334155/white?text=Pe%C3%A7a'
          )
        }
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>
          {item.code} · {item.category}
        </Text>
        <Text style={styles.specs}>Compatíveis: {item.compatibleModels.slice(0,3).join(', ')}{item.compatibleModels.length>3?'…':''}</Text>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.button} onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
            <LinearGradient colors={[colors.primary, colors.secondary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.buttonGradient}>
              <Text style={styles.buttonText}>Ver Detalhes</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.secondary]} onPress={onCompat}>
            <Text style={[styles.buttonText, styles.secondaryText]}>Ver Compatibilidade</Text>
          </TouchableOpacity>
        </View>
      </View>
      <FavoriteButton type="part" code={item.code} active={isFav} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardWrap: { ...shadows.medium, borderRadius: 12, marginBottom: spacing.sm },
  card: { flexDirection: 'row', padding: spacing.sm, borderRadius: 12, backgroundColor: colors.surface },
  image: { width: 70, height: 70, borderRadius: 10, marginRight: spacing.sm },
  title: { fontSize: 15, fontWeight: typography.weight.bold, color: colors.primaryDark },
  subtitle: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  specs: { fontSize: 12, color: colors.textPrimary, marginTop: 6 },
  actions: { flexDirection: 'row', marginTop: spacing.xs },
  button: { borderRadius: 10, overflow: 'hidden', marginRight: spacing.xs },
  buttonGradient: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: typography.weight.bold },
  secondary: { backgroundColor: '#E8F0FE' },
  secondaryText: { color: colors.primaryDark },
});