import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function IntroCSharp({ navigation }) {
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
        <Image style={styles.logo} source={require('../../../assets/images/csharpLogo.png')} />

        <Text style={styles.titulo}>O que é C#?</Text>

        <Text style={styles.texto}>
          C# é uma linguagem de programação criada pela Microsoft.
          É utilizada para desenvolver aplicações desktop, web,
          jogos e sistemas corporativos.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`Console.WriteLine("Olá Mundo!");`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Onde é utilizado?
        </Text>

        <Text style={styles.texto}>
          • Aplicações Windows.
          {'\n'}• Desenvolvimento Web com ASP.NET.
          {'\n'}• Jogos com Unity.
          {'\n'}• APIs e sistemas empresariais.
        </Text>

        <Text style={styles.subtitulo}>
          Características
        </Text>

        <Text style={styles.texto}>
          • Orientado a Objetos.
          {'\n'}• Seguro e moderno.
          {'\n'}• Fácil integração com tecnologias Microsoft.
        </Text>
      </ScrollView>
    </View>
  );
}