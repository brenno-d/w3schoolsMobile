import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function ConstJS({ navigation }) {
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
        <Text style={{ color: '#fff', fontSize: 18 }}>Constantes</Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/javascriptLogo.png')} />

        <Text style={styles.titulo}>O que é const?</Text>

        <Text style={styles.texto}>
          A palavra-chave const é utilizada para declarar constantes.
          Após receber um valor, ele não pode ser reatribuído.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            const pi = 3.14;
          </Text>
        </View>

        <Text style={styles.subtitulo}>Não pode ser alterada</Text>

        <Text style={styles.texto}>
          Uma constante não pode receber outro valor após sua criação.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`const idade = 18;

idade = 20; // Erro`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Escopo de bloco</Text>

        <Text style={styles.texto}>
          Assim como let, const existe apenas dentro do bloco em que foi criada.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`{
  const nome = "Ana";
}`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Objetos e Arrays</Text>

        <Text style={styles.texto}>
          O conteúdo de objetos e arrays pode ser modificado,
          mas a referência não pode ser alterada.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`const frutas = ["Maçã"];

frutas.push("Banana");`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Quando usar const?</Text>

        <Text style={styles.texto}>
          Sempre que o valor não precisar ser reatribuído.
          É a forma mais recomendada para declarar valores fixos.
        </Text>
      </ScrollView>
    </View>
  );
}