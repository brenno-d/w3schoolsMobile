import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function BasicoHtml({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#1E293B', paddingTop: 20 }}>
      <Pressable
        onPress={() => navigation.goBack()}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingTop: 10,
          paddingHorizontal: 10,
          marginBottom: 10,
        }}>
        <Ionicons name="chevron-back" size={28} color="#fff" />
        <Text style={{ color: '#fff', fontSize: 18 }}>HTML Básico</Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/htmlLogo.png')} />

        <Text style={styles.titulo}>Estrutura Básica</Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            {`<!DOCTYPE html>
<html>
<head>
  <title>Meu Site</title>
</head>
<body>
  <h1>Olá Mundo</h1>
</body>
</html>`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Principais Partes</Text>

        <Text style={styles.texto}>
          • html: contém toda a página.
          {'\n'}• head: configurações.
          {'\n'}• title: título da aba.
          {'\n'}• body: conteúdo visível.
        </Text>

        <Text style={styles.subtitulo}>Títulos</Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            {`<h1>Título Principal</h1>
<h2>Subtítulo</h2>`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Parágrafos</Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            {`<p>Meu primeiro parágrafo.</p>`}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
