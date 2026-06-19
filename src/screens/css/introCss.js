import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function IntroCss({ navigation }) {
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
        }}
      >
        <Ionicons name="chevron-back" size={28} color="#fff" />
        <Text style={{ color: '#fff', fontSize: 18 }}>
          Introdução
        </Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/cssLogo.png')} />

        <Text style={styles.titulo}>O que é CSS?</Text>

        <Text style={styles.texto}>
          CSS significa Cascading Style Sheets.
          {'\n'}
          É a linguagem utilizada para estilizar páginas HTML.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`h1 {
  color: blue;
}`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Para que serve?
        </Text>

        <Text style={styles.texto}>
          • Alterar cores.
          {'\n'}• Definir tamanhos.
          {'\n'}• Organizar layouts.
          {'\n'}• Criar animações.
          {'\n'}• Melhorar a aparência do site.
        </Text>

        <Text style={styles.subtitulo}>
          Como funciona?
        </Text>

        <Text style={styles.texto}>
          O CSS seleciona elementos HTML e aplica estilos a eles.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`p {
  color: red;
}`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          CSS e HTML
        </Text>

        <Text style={styles.texto}>
          HTML cria a estrutura da página.
          {'\n'}
          CSS define sua aparência.
        </Text>
      </ScrollView>
    </View>
  );
}