import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function OutputJS({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#1E293B' , paddingTop: 20}}>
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
        <Text style={{ color: '#fff', fontSize: 18 }}>Output</Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/javascriptLogo.png')} />

        <Text style={styles.titulo}>Saída de Dados</Text>

        <Text style={styles.texto}>
          JavaScript pode exibir informações de diferentes maneiras.
          Essas formas são chamadas de saída (output).
        </Text>

        <Text style={styles.subtitulo}>innerHTML</Text>

        <Text style={styles.texto}>
          Altera o conteúdo de um elemento HTML.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`document.getElementById("demo")
.innerHTML = "Olá Mundo";`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>document.write()</Text>

        <Text style={styles.texto}>
          Escreve diretamente na página.
          Geralmente é usado apenas para estudos.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`document.write("Olá");`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>window.alert()</Text>

        <Text style={styles.texto}>
          Exibe uma caixa de alerta para o usuário.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`alert("Bem-vindo!");`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>console.log()</Text>

        <Text style={styles.texto}>
          Exibe informações no console do navegador.
          É muito utilizado para depuração.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`console.log("Teste");`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Qual usar?</Text>

        <Text style={styles.texto}>
          • innerHTML para alterar páginas.
          {'\n'}• alert para avisos.
          {'\n'}• console.log para testes e depuração.
          {'\n'}• document.write apenas para aprendizado.
        </Text>
      </ScrollView>
    </View>
  );
}