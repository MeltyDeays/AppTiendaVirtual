import { StyleSheet, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F0F4F8',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1E3A8A',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#A5B4FC',
    padding: 14,
    borderRadius: 20,
    marginBottom: 20,
    backgroundColor: '#fff',
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  categoriasContainer: {
    width: screenWidth - 40, // Ancho fijo basado en el padding del container
    marginBottom: 20,
  },
  columnWrapper: {
    justifyContent: 'space-around',
    marginHorizontal: -10,
  },
  categoriaButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 10,
    backgroundColor: '#E0E7FF',
    borderRadius: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    borderWidth: 1,
    borderColor: 'transparent',
    width: 130, // Ancho fijo definitivo
    height: 50, // Alto fijo para consistencia
    alignItems: 'center',
    justifyContent: 'center', // Centra el contenido verticalmente
  },
  categoriaButtonSelected: {
    backgroundColor: '#6366F1',
    borderColor: '#4F46E5',
  },
  categoriaContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoriaIcon: {
    marginRight: 6,
  },
  categoriaText: {
    fontSize: 16,
    color: '#3730A3',
    fontWeight: '700',
  },
  categoriaTextSelected: {
    color: '#fff',
  },
});