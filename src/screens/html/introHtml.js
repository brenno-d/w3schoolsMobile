import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function IntroHtml({ navigation }) {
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
        <Text style={{ color: '#fff', fontSize: 18 }}>Introdução</Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/htmlLogo.png')} />

        <Text style={styles.titulo}>O que é HTML?</Text>

        <Text style={styles.texto}>
          HTML significa HyperText Markup Language.
          É a linguagem utilizada para estruturar páginas web.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`<h1>Meu Primeiro Site</h1>`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Para que serve?</Text>

        <Text style={styles.texto}>
          • Criar páginas web.
          {'\n'}• Organizar conteúdos.
          {'\n'}• Inserir textos, imagens e links.
          {'\n'}• Trabalhar junto com CSS e JavaScript.
        </Text>

        <Text style={styles.subtitulo}>Como funciona?</Text>

        <Text style={styles.texto}>
          O HTML utiliza tags para definir os elementos da página.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`<p>Olá Mundo!</p>`}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}