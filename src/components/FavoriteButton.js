import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../design/colors';
import { useData } from '../context/DataContext';

export default function FavoriteButton({ type, code, active }) {
  const { addFavoriteModel, removeFavoriteModel, addFavoritePart, removeFavoritePart } = useData();

  const toggle = () => {
    if (type === 'model') {
      active ? removeFavoriteModel(code) : addFavoriteModel(code);
    } else {
      active ? removeFavoritePart(code) : addFavoritePart(code);
    }
  };

  return (
    <TouchableOpacity onPress={toggle} style={{ paddingHorizontal: 6, paddingVertical: 6 }}>
      <Ionicons name={active ? 'heart' : 'heart-outline'} size={20} color={active ? '#d81b60' : colors.muted} />
    </TouchableOpacity>
  );
}