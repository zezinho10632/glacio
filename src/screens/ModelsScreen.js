import React, { useMemo, useState } from 'react';
import { View, FlatList, RefreshControl } from 'react-native';
import { useData } from '../context/DataContext';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import ModelCard from '../components/ModelCard';

export default function ModelsScreen({ navigation }) {
  const { models } = useData();
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [filters, setFilters] = useState({ type: 'todos', brand: 'todos', capacity: 'todos' });

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  const filtered = useMemo(() => {
    return models
      .filter((m) => (filters.type === 'todos' ? true : m.type === filters.type))
      .filter((m) => (filters.brand === 'todos' ? true : m.brand === filters.brand))
      .filter((m) => {
        if (filters.capacity === 'todos') return true;
        const [min, max] = filters.capacity.split('-').map((n) => parseInt(n, 10));
        return m.capacity >= min && m.capacity <= max;
      })
      .filter((m) =>
        (m.name + m.code + m.brand + m.type)
          .toLowerCase()
          .includes(query.toLowerCase())
      );
  }, [models, filters, query]);

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <SearchBar placeholder="Buscar por nome/código/marca" onSearch={setQuery} area="models" />
      <FilterBar kind="models" filters={filters} setFilters={setFilters} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.code}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }) => (
          <ModelCard item={item} onPress={() => navigation.navigate('ModelDetails', { code: item.code })} />
        )}
      />
    </View>
  );
}