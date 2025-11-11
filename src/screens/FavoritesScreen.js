import React, { useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useData } from '../context/DataContext';

export default function FavoritesScreen({ navigation }) {
  const { models, parts, favoritesModels, favoritesParts, removeFavoriteModel, removeFavoritePart } = useData();
  const favModels = useMemo(() => models.filter((m) => favoritesModels.includes(m.code)), [models, favoritesModels]);
  const favParts = useMemo(() => parts.filter((p) => favoritesParts.includes(p.code)), [parts, favoritesParts]);

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={styles.sectionTitle}>Modelos</Text>
      <FlatList
        data={favModels}
        keyExtractor={(item) => item.code}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum modelo favoritado.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <TouchableOpacity style={{ flex: 1 }} onPress={() => navigation.navigate('ModelDetails', { code: item.code })}>
              <Text style={styles.rowTitle}>{item.name}</Text>
              <Text style={styles.rowSub}>{item.code} · {item.brand}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeFavoriteModel(item.code)}><Text style={styles.remove}>Remover</Text></TouchableOpacity>
          </View>
        )}
      />

      <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Peças</Text>
      <FlatList
        data={favParts}
        keyExtractor={(item) => item.code}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma peça favoritada.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <TouchableOpacity style={{ flex: 1 }} onPress={() => navigation.navigate('PartDetails', { code: item.code })}>
              <Text style={styles.rowTitle}>{item.name}</Text>
              <Text style={styles.rowSub}>{item.code} · {item.category}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeFavoritePart(item.code)}><Text style={styles.remove}>Remover</Text></TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontWeight: '800', color: '#003D7A', marginBottom: 8 },
  row: { backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 10 },
  rowTitle: { fontWeight: '700', color: '#003D7A' },
  rowSub: { fontSize: 12, color: '#666', marginTop: 2 },
  remove: { color: '#c62828', fontWeight: '700' },
  empty: { color: '#666', fontStyle: 'italic', padding: 10 },
});