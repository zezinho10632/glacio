import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../design/colors';
import spacing from '../design/spacing';
import typography from '../design/typography';
import shadows from '../design/shadows';
import FavoriteButton from './FavoriteButton';
import { useData } from '../context/DataContext';

export default function ModelCard({ item, onPress }) {
  const { favoritesModels } = useData();
  const isFav = favoritesModels.includes(item.code);
  const [uri, setUri] = useState(item?.images?.[0] || null);

  useEffect(() => {
    setUri(item?.images?.[0] || null);
  }, [item]);
  return (
    <TouchableOpacity style={[styles.cardWrap]} onPress={onPress}>
      <View style={styles.card}>
      <Image
        source={{ uri }}
        style={styles.image}
        onError={() =>
          setUri(
            'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=300&q=60'
          )
        }
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>
          {item.code} · {item.brand} · {item.type}
        </Text>
        <Text style={styles.specs}>Cap.: {item.capacity}L · Dim.: {item.dimensions.w}x{item.dimensions.h}x{item.dimensions.d}cm · Pot.: {item.power}W</Text>
      </View>
      <FavoriteButton type="model" code={item.code} active={isFav} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardWrap: { ...shadows.medium, borderRadius: 12, marginBottom: spacing.sm },
  card: { flexDirection: 'row', padding: spacing.sm, borderRadius: 12, backgroundColor: colors.surface },
  image: { width: 80, height: 80, borderRadius: 10, marginRight: spacing.sm },
  title: { fontSize: 15, fontWeight: typography.weight.bold, color: colors.primaryDark },
  subtitle: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  specs: { fontSize: 12, color: colors.textPrimary, marginTop: 6 },
});