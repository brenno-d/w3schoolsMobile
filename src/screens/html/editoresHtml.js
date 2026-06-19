import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function EditoresHtml({ navigation }) {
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
        <Text style={{ color: '#fff', fontSize: 18 }}>Editores</Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/htmlLogo.png')} />

        <Text style={styles.titulo}>Editores HTML</Text>

        <Text style={styles.texto}>
          Para escrever HTML você pode utilizar qualquer editor de texto.
        </Text>

        <Text style={styles.subtitulo}>Mais Utilizados</Text>

        <Text style={styles.texto}>
          • Visual Studio Code
          {'\n'}• Sublime Text
          {'\n'}• Notepad++
          {'\n'}• WebStorm
        </Text>

        <Text style={styles.subtitulo}>Criando um Arquivo</Text>

        <Text style={styles.texto}>
          Salve o arquivo com a extensão .html.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            index.html
          </Text>
        </View>

        <Text style={styles.subtitulo}>Executando</Text>

        <Text style={styles.texto}>
          Basta abrir o arquivo em qualquer navegador.
        </Text>
      </ScrollView>
    </View>
  );
}