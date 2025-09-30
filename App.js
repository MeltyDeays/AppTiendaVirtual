import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, FlatList } from 'react-native';
import Categoria from './Componente/Categoria';
import Producto from './Componente/Producto';
import globalStyles from './Estilos/globalStyles';

export default function App() {
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);

  const categorias = [
    { id: '0', nombre: 'Todas', iconName: 'bars' },
    { id: '1', nombre: 'Electrónica', iconName: 'laptop' },
    { id: '2', nombre: 'Ropa', iconName: 'tags' },
    { id: '3', nombre: 'Comida', iconName: 'coffee' },
  ];

  const productos = [
    { id: '1', nombre: 'Celular', precio: 250, categoriaId: '1', imagen: 'https://image.made-in-china.com/251f0j00AGEUewjsLaWd/made-in-china.jpg', descripcion: 'Smartphone de última generación con cámara de 48MP', descuento: 15 },
    { id: '2', nombre: 'Laptop', precio: 800, categoriaId: '1', imagen: 'https://www.radioshackla.com/media/catalog/product/4/6/467507800012_1_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700', descripcion: 'Laptop ligera con procesador i5', descuento: 10 },
    { id: '3', nombre: 'Camiseta', precio: 15, categoriaId: '2', imagen: 'https://caterpillarhn.com/cdn/shop/files/30085790-1_1024x1024.jpg?v=1756922548', descripcion: 'Camiseta cómoda de algodón 100%', descuento: 20 },
    { id: '4', nombre: 'Hamburguesa', precio: 5, categoriaId: '3', imagen: 'https://www.carniceriademadrid.es/wp-content/uploads/2022/09/smash-burger-que-es.jpg', descripcion: 'Hamburguesa jugosa con pan artesanal', descuento: 0 },
  ];

  const productosFiltrados = productos.filter((producto) => {
    const coincideBusqueda = producto.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria = categoriaSeleccionada && categoriaSeleccionada !== '0' ? producto.categoriaId === categoriaSeleccionada : true;
    return coincideBusqueda && coincideCategoria;
  });

  const handleCategoriaPress = (id) => {
    setCategoriaSeleccionada(id === categoriaSeleccionada ? null : id);
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.titulo}>🛒 Chevez Store</Text>
      <TextInput
        style={globalStyles.input}
        placeholder="🔍 Buscar producto..."
        value={busqueda}
        onChangeText={setBusqueda}
      />
      <View style={globalStyles.categoriasContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categorias.map((categoria) => (
            <Categoria
              key={categoria.id}
              categoria={categoria}
              seleccionada={categoriaSeleccionada === categoria.id}
              onPress={() => handleCategoriaPress(categoria.id)}
            />
          ))}
        </ScrollView>
      </View>
      <FlatList
        data={productosFiltrados}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle={globalStyles.columnWrapper}
        renderItem={({ item }) => <Producto producto={item} />}
      />
    </View>
  );
}