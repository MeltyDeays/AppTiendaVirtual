import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import globalStyles from '../Estilos/globalStyles';

export default function Categoria({ categoria, seleccionada, onPress }) {
  const nombre = categoria?.nombre || 'Sin nombre';
  const iconName = categoria?.iconName || null;

  return (
    <TouchableOpacity
      style={[globalStyles.categoriaButton, seleccionada && globalStyles.categoriaButtonSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={globalStyles.categoriaContent}>
        {iconName && <AntDesign name={iconName} size={20} color={seleccionada ? '#fff' : '#3730A3'} style={globalStyles.categoriaIcon} />}
        <Text style={[globalStyles.categoriaText, seleccionada && globalStyles.categoriaTextSelected]}>
          {nombre}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
