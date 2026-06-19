import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function SintaxeCss({ navigation }) {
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
          Sintaxe
        </Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/cssLogo.png')} />

        <Text style={styles.titulo}>Sintaxe CSS</Text>

        <Text style={styles.texto}>
          Uma regra CSS é composta por um seletor
          e um bloco de declarações.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`h1 {
  color: blue;
  font-size: 30px;
}`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Partes da Sintaxe
        </Text>

        <Text style={styles.texto}>
          • h1 → seletor.
          {'\n'}• color → propriedade.
          {'\n'}• blue → valor.
          {'\n'}• ; → separa declarações.
        </Text>

        <Text style={styles.subtitulo}>
          Múltiplas Propriedades
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`p {
  color: white;
  background: black;
  text-align: center;
}`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Comentários
        </Text>

        <Text style={styles.texto}>
          Comentários ajudam a documentar o código.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`/* Comentário CSS */`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Resumo
        </Text>

        <Text style={styles.texto}>
          Todo código CSS segue a estrutura:
          seletor, propriedade e valor.
        </Text>
      </ScrollView>
    </View>
  );
}