import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';
export default function IntroducaoJS({navigation}) {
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
      <Image style={styles.logo} source={require('../../../assets/images/javascriptLogo.png')} />

      <Text style={styles.titulo}>Qual sua função?</Text>

      <Text style={styles.texto}>
        JavaScript é a linguagem de programação da Web.
        {'\n'}Ela permite criar páginas interativas e dinâmicas.
        {'\n'}Com ela é possível validar dados, manipular elementos da tela
        e responder às ações do usuário.
      </Text>

      <View style={styles.codigo}>
        <Text style={styles.codigoTexto}>
          document.getElementById("demo").innerHTML =
          "Hello JavaScript";
        </Text>
      </View>

      <Text style={styles.subtitulo}>
        O que você pode fazer com JavaScript?
      </Text>

      <Text style={styles.texto}>
        • Alterar textos e conteúdos da página.
        {'\n'}• Modificar estilos CSS.
        {'\n'}• Criar animações.
        {'\n'}• Validar formulários.
        {'\n'}• Consumir APIs.
        {'\n'}• Desenvolver aplicações web e mobile.
      </Text>

      <Text style={styles.subtitulo}>
        Onde o JavaScript é executado?
      </Text>

      <Text style={styles.texto}>
        O JavaScript pode ser executado diretamente no navegador
        (Chrome, Firefox, Edge) ou em servidores utilizando Node.js.
      </Text>

      <Text style={styles.subtitulo}>
        Por que aprender JavaScript?
      </Text>

      <Text style={styles.texto}>
        JavaScript é uma das linguagens mais utilizadas do mundo.
        Ele é essencial para o desenvolvimento Front-End e também
        pode ser utilizado no Back-End, aplicações mobile e desktop.
      </Text>

      <Text style={styles.subtitulo}>
        Exemplo Prático
      </Text>

      <View style={styles.codigo}>
        <Text style={styles.codigoTexto}>
          let nome = "Brenno";
          {'\n'}
          alert("Olá, " + nome);
        </Text>
      </View>
    </ScrollView>
    </View>
  );
}