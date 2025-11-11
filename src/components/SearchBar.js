import React, { useEffect, useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text, ScrollView } from 'react-native';
import colors from '../design/colors';
import spacing from '../design/spacing';
import typography from '../design/typography';
import { Ionicons } from '@expo/vector-icons';
import { useData } from '../context/DataContext';

export default function SearchBar({ placeholder, onSearch, area }) {
  const [query, setQuery] = useState('');
  const { searchHistory, pushSearchHistory } = useData();

  useEffect(() => {
    onSearch('');
  }, []);

  const doSearch = (q) => {
    setQuery(q);
    onSearch(q);
  };

  const submit = () => {
    pushSearchHistory(area, query.trim());
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputWrap}>
        <Ionicons name="search" size={18} color="#666" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          value={query}
          onChangeText={doSearch}
          onSubmitEditing={submit}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => doSearch('')}>
            <Ionicons name="close-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>
      {searchHistory[area]?.length ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
          {searchHistory[area].map((h) => (
            <TouchableOpacity key={h} style={styles.historyChip} onPress={() => doSearch(h)}>
              <Ionicons name="time-outline" size={14} color="#003D7A" />
              <Text style={styles.historyText}>{h}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: spacing.sm },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    height: 44,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  input: { flex: 1, color: colors.textPrimary },
  historyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F0FE',
    borderRadius: 16,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginRight: spacing.xs,
  },
  historyText: { marginLeft: 6, color: colors.primaryDark, fontWeight: '600' },
});