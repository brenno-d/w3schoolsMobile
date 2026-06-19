import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 15,
    paddingTop: 40,
  },

  titulo: {
    color: '#fff',
    fontSize: 26,
    marginBottom: 25,
    fontWeight: 'bold',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '49%',
    height: 120,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  cardGrande: {
    width: '100%',
    height: 100,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  nome: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  botao: {
    backgroundColor: '#007AFF',
    color: '#fff',
    paddingHorizontal: 18,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 16,
  },

  botaoGrande: {
    backgroundColor: '#007AFF',
    color: '#fff',
    paddingHorizontal: 40,
    paddingVertical: 5,
    borderRadius: 20,
    fontSize: 16,
  },

  css: {
    backgroundColor: '#36B4E7',
  },

  html: {
    backgroundColor: '#F26C22',
  },

  csharp: {
    backgroundColor: '#4F00B8',
  },

  php: {
    backgroundColor: '#5D6FB3',
  },

  javascript: {
    backgroundColor: '#F0DB1D',
  },
});
