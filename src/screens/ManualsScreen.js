import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import ProgressBar from '../components/ProgressBar';

const MANUALS = [
  { id: 'M-001', title: 'Instalação RF', category: 'instalacao' },
  { id: 'M-002', title: 'Manutenção RF', category: 'manutencao' },
  { id: 'M-003', title: 'Troubleshooting RF', category: 'troubleshooting' },
  { id: 'M-004', title: 'Instalação CF', category: 'instalacao' },
  { id: 'M-005', title: 'Manutenção CF', category: 'manutencao' },
  { id: 'M-006', title: 'Troubleshooting CF', category: 'troubleshooting' },
];

export default function ManualsScreen() {
  const [filter, setFilter] = useState('todos');
  const [downloading, setDownloading] = useState({ id: null, progress: 0 });

  const filtered = MANUALS.filter((m) => (filter === 'todos' ? true : m.category === filter));

  const startDownload = (id) => {
    setDownloading({ id, progress: 0 });
    let p = 0;
    const timer = setInterval(() => {
      p += 10;
      if (p >= 100) {
        clearInterval(timer);
        setDownloading({ id: null, progress: 0 });
      } else {
        setDownloading({ id, progress: p });
      }
    }, 120);
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <View style={styles.filterRow}>
        {['todos','instalacao','manutencao','troubleshooting'].map((c) => (
          <TouchableOpacity key={c} style={[styles.chip, filter === c ? styles.chipActive : null]} onPress={() => setFilter(c)}>
            <Text style={[styles.chipText, filter === c ? styles.chipTextActive : null]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.manualCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.manualTitle}>{item.title}</Text>
              <Text style={styles.manualSub}>PDF (mock) · {item.category}</Text>
            </View>
            {downloading.id === item.id ? (
              <View style={{ width: '100%', marginTop: 8 }}>
                <ProgressBar progress={downloading.progress} />
              </View>
            ) : (
              <TouchableOpacity style={styles.button} onPress={() => startDownload(item.id)}>
                <Text style={styles.buttonText}>Download</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  filterRow: { flexDirection: 'row', marginBottom: spacing.md },
  chip: { backgroundColor: '#F3F6FB', borderRadius: 16, paddingVertical: 6, paddingHorizontal: spacing.sm, marginRight: spacing.xs },
  chipActive: { backgroundColor: '#E0EDFF', borderWidth: 1, borderColor: colors.primary },
  chipText: { color: colors.textPrimary, fontWeight: '600' },
  chipTextActive: { color: colors.primaryDark },
  manualCard: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.md, marginBottom: spacing.sm, ...shadows.low },
  manualTitle: { fontWeight: typography.weight.bold, color: colors.primaryDark },
  manualSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  button: { backgroundColor: colors.primary, borderRadius: 10, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  buttonText: { color: '#fff', fontWeight: typography.weight.bold },
});
import colors from '../design/colors';
import spacing from '../design/spacing';
import typography from '../design/typography';
import shadows from '../design/shadows';