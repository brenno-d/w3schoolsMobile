import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function VariaveisPhp({ navigation }) {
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
        <Image style={styles.logo} source={require('../../../assets/images/phpLogo.png')} />

        <Text style={styles.titulo}>Variáveis PHP</Text>

        <Text style={styles.texto}>
          Em PHP, todas as variáveis começam com o símbolo $.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`$nome = "Brenno";`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Tipos de Dados
        </Text>

        <Text style={styles.texto}>
          • string → texto.
          {'\n'}• int → inteiro.
          {'\n'}• float → decimal.
          {'\n'}• bool → verdadeiro ou falso.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`$idade = 18;
$altura = 1.75;
$aprovado = true;`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Exibindo Variáveis
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`$nome = "Brenno";

echo $nome;`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Alterando Valores
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`$pontos = 10;

$pontos = 20;`}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}