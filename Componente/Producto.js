import React, { useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Easing,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import globalStyles from "../Estilos/globalStyles";

const screenWidth = Dimensions.get("window").width;
const cardWidth = screenWidth / 2 - 20;
const PARTICLE_COUNT = 12; // más partículas para chorrito

export default function Producto({ producto }) {
  const [esFavorito, setEsFavorito] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const particleAnims = useRef(
    Array.from(
      { length: PARTICLE_COUNT },
      () => new Animated.ValueXY({ x: 0, y: 0 })
    )
  ).current;
  const particleOpacities = useRef(
    Array.from({ length: PARTICLE_COUNT }, () => new Animated.Value(0))
  ).current;

  const toggleFavorito = () => {
    setEsFavorito(!esFavorito);

    // Animación del corazón
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.5,
        duration: 120,
        useNativeDriver: true,
        easing: Easing.out(Easing.ease),
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
        easing: Easing.in(Easing.ease),
      }),
    ]).start();

    // Animación de partículas tipo “chorrito líquido”
    particleAnims.forEach((anim, index) => {
      particleOpacities[index].setValue(1);
      anim.setValue({ x: 0, y: 0 });

      const dx = (Math.random() - 0.5) * 15; // pequeña dispersión horizontal
      const dy = -(Math.random() * 25 + 15); // altura inicial

      Animated.parallel([
        Animated.timing(anim, {
          toValue: { x: dx, y: dy },
          duration: 350,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(particleOpacities[index], {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // reinicia posición para próximo click
        anim.setValue({ x: 0, y: 0 });
      });
    });
  };

  // Valores por defecto
  const nombre = producto?.nombre || "Producto sin nombre";
  const descripcion = producto?.descripcion || "Sin descripción";
  const imagen = producto?.imagen ? { uri: producto.imagen } : null;
  const precio = producto?.precio ?? 0;
  const descuento = producto?.descuento ?? 0;

  return (
    <View style={[globalStyles.card, { width: cardWidth, padding: 12 }]}>
      {descuento > 0 && (
        <View style={styles.descuentoEtiqueta}>
          <Text style={styles.descuentoTexto}>-{descuento}%</Text>
        </View>
      )}

      {imagen ? (
        <Image source={imagen} style={styles.imagen} />
      ) : (
        <View
          style={[
            styles.imagen,
            { justifyContent: "center", alignItems: "center" },
          ]}
        >
          <Text style={{ color: "#999" }}>Sin imagen</Text>
        </View>
      )}

      <View style={styles.nombreContainer}>
        <Text style={styles.nombre}>{nombre}</Text>

        <TouchableOpacity onPress={toggleFavorito} style={styles.favoritoBoton}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <AntDesign
              name="heart"
              size={22}
              color={esFavorito ? "red" : "gray"}
            />
          </Animated.View>

          {/* Partículas tipo chorrito */}
          {particleAnims.map((anim, i) => (
            <Animated.View
              key={i}
              style={[
                styles.particle,
                {
                  opacity: particleOpacities[i],
                  transform: [
                    { translateX: anim.x },
                    { translateY: anim.y },
                    { scale: 0.6 + Math.random() * 0.4 },
                  ],
                },
              ]}
            />
          ))}
        </TouchableOpacity>
      </View>

      <Text style={styles.descripcion} numberOfLines={2}>
        {descripcion}
      </Text>

      <View style={styles.precioContainer}>
        <Text style={styles.precio}>${precio}</Text>
      </View>

      <TouchableOpacity style={styles.boton} activeOpacity={0.8}>
        <Text style={styles.textoBoton}>Agregar al carrito</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  imagen: {
    width: "100%",
    height: 150,
    marginBottom: 10,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E0E7FF",
  },
  nombreContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  nombre: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E40AF",
    textAlign: "left",
    flex: 1,
  },
  descripcion: {
    fontSize: 12,
    color: "#4B5563",
    textAlign: "center",
    marginBottom: 5,
  },
  precioContainer: {
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 10,
  },
  precio: { fontSize: 14, color: "#2563EB", fontWeight: "600" },
  boton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 15,
    width: "90%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  textoBoton: { color: "#fff", fontWeight: "bold", fontSize: 12 },
  descuentoEtiqueta: {
    position: "absolute",
    top: 5,
    left: 5,
    backgroundColor: "#EF4444",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
    zIndex: 1,
  },
  descuentoTexto: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  favoritoBoton: { padding: 2, justifyContent: "center", alignItems: "center" },
  particle: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "red",
    top: 0,
    left: 0,
  },
});
