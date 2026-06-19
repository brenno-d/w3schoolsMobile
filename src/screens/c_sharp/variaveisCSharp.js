import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function VariaveisCSharp({ navigation }) {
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
          Variáveis
        </Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/csharpLogo.png')} />

        <Text style={styles.titulo}>Variáveis</Text>

        <Text style={styles.texto}>
          Variáveis armazenam informações que podem ser
          utilizadas durante a execução do programa.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`string nome = "Brenno";`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Tipos de Dados
        </Text>

        <Text style={styles.texto}>
          • string → texto.
          {'\n'}• int → números inteiros.
          {'\n'}• double → números decimais.
          {'\n'}• char → caracteres.
          {'\n'}• bool → verdadeiro ou falso.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`int idade = 18;
double altura = 1.75;
bool aprovado = true;`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Alterando Valores
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`int pontos = 10;
pontos = 20;`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Constantes
        </Text>

        <Text style={styles.texto}>
          Utilize const para valores que não devem mudar.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`const double PI = 3.14159;`}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}