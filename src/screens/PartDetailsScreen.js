import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../design/colors';
import spacing from '../design/spacing';
import typography from '../design/typography';
import shadows from '../design/shadows';
import { Ionicons } from '@expo/vector-icons';
import { useData } from '../context/DataContext';
import FavoriteButton from '../components/FavoriteButton';

export default function PartDetailsScreen({ route, navigation }) {
  const { code } = route.params;
  const { parts, favoritesParts } = useData();
  const part = useMemo(() => parts.find((p) => p.code === code), [parts, code]);
  const [uri, setUri] = useState(part?.image || null);

  const statusInfo = (status) => {
    switch (status) {
      case 'em_estoque':
        return { label: 'Em estoque', bg: '#eafff1', fg: '#16a34a', icon: 'checkmark-circle' };
      case 'sob_encomenda':
        return { label: 'Sob encomenda', bg: '#fff7ed', fg: '#f59e0b', icon: 'time' };
      case 'indisponivel':
        return { label: 'Indisponível', bg: '#fee2e2', fg: '#dc2626', icon: 'close-circle' };
      default:
        return { label: String(status || 'Status'), bg: '#e5e7eb', fg: '#374151', icon: 'information-circle' };
    }
  };

  useEffect(() => {
    setUri(part?.image || null);
  }, [part]);

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 12 }}>
      {part ? (
        <>
          <View style={styles.header}>
            <Text style={styles.title}>{part.name}</Text>
            <FavoriteButton type="part" code={part.code} active={favoritesParts.includes(part.code)} />
          </View>
          <Text style={styles.subtitle}>{part.code} · {part.category}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusInfo(part.status).bg }]}
          >
            <Ionicons name={statusInfo(part.status).icon} size={16} color={statusInfo(part.status).fg} style={{ marginRight: 6 }} />
            <Text style={[styles.statusText, { color: statusInfo(part.status).fg }]}>{statusInfo(part.status).label}</Text>
          </View>
        </>
      ) : (
        <Text style={styles.subtitle}>Peça não encontrada</Text>
      )}
      <Image
        source={{ uri }}
        style={styles.image}
        onError={() =>
          setUri(
            'https://placehold.co/300x300/334155/white?text=Pe%C3%A7a'
          )
        }
      />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Especificações</Text>
        {Object.keys(part?.specs || {}).map((k) => (
          <Text key={k} style={styles.spec}>{k}: {String(part.specs[k])}</Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informações de Substituição</Text>
        <Text style={styles.spec}>{part.replacementInfo}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Modelos Compatíveis</Text>
        {(part?.compatibleModels || []).map((m) => (
          <TouchableOpacity key={m} style={styles.modelRow} onPress={() => navigation.navigate('ModelDetails', { code: m })}>
            <Text style={styles.modelText}>{m}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 18, fontWeight: typography.weight.bold, color: colors.primaryDark },
  subtitle: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  image: { width: '100%', height: 200, borderRadius: 12, marginTop: spacing.md },
  statusBadge: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 16, marginTop: 6 },
  statusText: { fontWeight: typography.weight.bold },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.md, marginTop: spacing.md, ...shadows.low },
  cardTitle: { fontWeight: typography.weight.bold, color: colors.primaryDark, marginBottom: 8 },
  spec: { fontSize: 13, color: colors.textPrimary, marginBottom: 4 },
  modelRow: { paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#eee' },
  modelText: { color: colors.primaryDark, fontWeight: typography.weight.bold },
});