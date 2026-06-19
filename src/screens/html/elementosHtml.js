import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function ElementosHtml({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#1E293B', paddingTop: 20}}>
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
        <Text style={{ color: '#fff', fontSize: 18 }}>Elementos</Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/htmlLogo.png')} />

        <Text style={styles.titulo}>Elementos HTML</Text>

        <Text style={styles.texto}>
          Um elemento HTML normalmente possui uma tag de abertura,
          conteúdo e uma tag de fechamento.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`<p>Texto</p>`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Exemplos</Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`<h1>Título</h1>
<p>Parágrafo</p>
<a href="">Link</a>`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Elementos Vazios</Text>

        <Text style={styles.texto}>
          Alguns elementos não possuem fechamento.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`<br>
<hr>`}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}