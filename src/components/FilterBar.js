import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../design/colors';
import spacing from '../design/spacing';
import typography from '../design/typography';

export default function FilterBar({ kind, filters, setFilters, categories = [] }) {
  if (kind === 'models') {
    const types = ['todos', 'refrigerador', 'camara'];
    const brands = ['todos', 'PolarTech', 'FrostCool', 'ArcticPro', 'GelMaster', 'IceBox'];
    const capacityRanges = [
      { label: 'Todos', value: 'todos' },
      { label: '≤ 250L', value: '0-250' },
      { label: '250–450L', value: '250-450' },
      { label: '≥ 500L', value: '500-2000' },
    ];
    return (
      <View style={styles.bar}>
        <Text style={styles.label}>Tipo</Text>
        <View style={styles.row}>
          {types.map((t) => (
            <Chip key={t} selected={filters.type === t} onPress={() => setFilters({ ...filters, type: t })}>
              {t}
            </Chip>
          ))}
        </View>
        <Text style={styles.label}>Marca</Text>
        <View style={styles.row}>
          {brands.map((b) => (
            <Chip key={b} selected={filters.brand === b} onPress={() => setFilters({ ...filters, brand: b })}>
              {b}
            </Chip>
          ))}
        </View>
        <Text style={styles.label}>Capacidade</Text>
        <View style={styles.row}>
          {capacityRanges.map((c) => (
            <Chip key={c.value} selected={filters.capacity === c.value} onPress={() => setFilters({ ...filters, capacity: c.value })}>
              {c.label}
            </Chip>
          ))}
        </View>
      </View>
    );
  }

  if (kind === 'parts') {
    return (
      <View style={styles.bar}>
        <Text style={styles.label}>Categoria</Text>
        <View style={styles.row}>
          <Chip selected={filters.category === 'todos'} onPress={() => setFilters({ ...filters, category: 'todos' })}>
            Todos
          </Chip>
          {(categories || []).map((c) => (
            <Chip key={c.key} selected={filters.category === c.key} onPress={() => setFilters({ ...filters, category: c.key })}>
              {c.label}
            </Chip>
          ))}
        </View>
      </View>
    );
  }

  return null;
}

function Chip({ children, selected, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.chip, selected ? styles.chipSelected : null]}>
      <Text style={[styles.chipText, selected ? styles.chipTextSelected : null]}>{children}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.md, marginBottom: spacing.md, elevation: 2 },
  label: { fontSize: 13, color: colors.primaryDark, fontWeight: typography.weight.bold, marginBottom: 6 },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { backgroundColor: '#F3F6FB', borderRadius: 16, paddingVertical: 6, paddingHorizontal: spacing.sm, marginRight: spacing.xs, marginBottom: spacing.xs },
  chipSelected: { backgroundColor: '#E0EDFF', borderWidth: 1, borderColor: colors.primary },
  chipText: { color: colors.textPrimary, fontWeight: '600' },
  chipTextSelected: { color: colors.primaryDark },
});