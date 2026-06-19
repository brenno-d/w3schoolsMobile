import {StyleSheet} from 'react-native';
export default StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: '#000',
  padding: 20,
},

logo: {
  alignSelf: 'center',
  width: 100,
  height: 100,
  },

titulo: {
  color: '#fff',
  fontSize: 36,
  marginBottom: 15,
},

subtitulo: {
  color: '#fff',
  fontSize: 24,
  fontWeight: 'bold',
  marginTop: 30,
  marginBottom: 10,
},

texto: {
  color: '#ddd',
  fontSize: 17,
  lineHeight: 28,
},

codigo: {
  backgroundColor: '#1E3A5F',
  borderRadius: 10,
  padding: 12,
  marginTop: 20,
},

codigoTexto: {
  color: '#fff',
  fontFamily: 'monospace',
},
});