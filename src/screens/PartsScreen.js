import React, { useMemo, useState } from 'react';
import { View, FlatList, RefreshControl, Modal, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useData } from '../context/DataContext';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import PartCard from '../components/PartCard';

export default function PartsScreen({ navigation }) {
  const { parts, categories } = useData();
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [filters, setFilters] = useState({ category: 'todos' });
  const [compatModal, setCompatModal] = useState({ visible: false, models: [], partCode: null });

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  const filtered = useMemo(() => {
    return parts
      .filter((p) => (filters.category === 'todos' ? true : p.category === filters.category))
      .filter((p) => (p.name + p.code + p.category).toLowerCase().includes(query.toLowerCase()));
  }, [parts, filters, query]);

  const openCompat = (item) => {
    setCompatModal({ visible: true, models: item.compatibleModels, partCode: item.code });
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <SearchBar placeholder="Buscar por nome/código" onSearch={setQuery} area="parts" />
      <FilterBar kind="parts" filters={filters} setFilters={setFilters} categories={categories} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.code}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }) => (
          <PartCard
            item={item}
            onPress={() => navigation.navigate('PartDetails', { code: item.code })}
            onCompat={() => openCompat(item)}
          />
        )}
      />

      <Modal visible={compatModal.visible} transparent animationType="slide" onRequestClose={() => setCompatModal((prev) => ({ visible: false, models: prev?.models || [], partCode: prev?.partCode || null }))}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Compatibilidade · {compatModal.partCode}</Text>
            {(compatModal.models || []).map((m) => (
              <TouchableOpacity key={m} style={styles.modalRow} onPress={() => { setCompatModal({ visible: false }); navigation.navigate('ModelDetails', { code: m }); }}>
                <Text style={styles.modalText}>{m}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.modalClose} onPress={() => setCompatModal({ visible: false })}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  modalCard: { width: '90%', backgroundColor: '#fff', borderRadius: 12, padding: 12 },
  modalTitle: { fontWeight: '800', color: '#003D7A', marginBottom: 8 },
  modalRow: { paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#eee' },
  modalText: { color: '#333' },
  modalClose: { marginTop: 12, backgroundColor: '#0066CC', padding: 10, borderRadius: 8, alignItems: 'center' },
});