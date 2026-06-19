import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function SeletorCss({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#1E293B',  paddingTop: 20 }}>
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
          Seletores
        </Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/cssLogo.png')} />

        <Text style={styles.titulo}>Seletores CSS</Text>

        <Text style={styles.texto}>
          Os seletores indicam quais elementos HTML
          receberão os estilos.
        </Text>

        <Text style={styles.subtitulo}>
          Seletor por Elemento
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`p {
  color: blue;
}`}
          </Text>
        </View>

        <Text style={styles.texto}>
          Aplica o estilo a todos os parágrafos.
        </Text>

        <Text style={styles.subtitulo}>
          Seletor por ID
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`#titulo {
  color: red;
}`}
          </Text>
        </View>

        <Text style={styles.texto}>
          Aplica o estilo ao elemento com id="titulo".
        </Text>

        <Text style={styles.subtitulo}>
          Seletor por Classe
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`.destaque {
  background: yellow;
}`}
          </Text>
        </View>

        <Text style={styles.texto}>
          Aplica o estilo a todos os elementos
          que possuem a classe "destaque".
        </Text>

        <Text style={styles.subtitulo}>
          Seletor Universal
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`* {
  margin: 0;
}`}
          </Text>
        </View>

        <Text style={styles.texto}>
          Seleciona todos os elementos da página.
        </Text>

        <Text style={styles.subtitulo}>
          Resumo
        </Text>

        <Text style={styles.texto}>
          Os seletores são a base do CSS.
          Eles permitem escolher exatamente
          quais elementos receberão estilos.
        </Text>
      </ScrollView>
    </View>
  );
}