import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function SintaxeCSharp({ navigation }) {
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
        }}>
        <Ionicons name="chevron-back" size={28} color="#fff" />
        <Text style={{ color: '#fff', fontSize: 18 }}>Sintaxe</Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image
          style={styles.logo}
          source={require('../../../assets/images/csharpLogo.png')}
        />

        <Text style={styles.titulo}>Sintaxe Básica</Text>

        <Text style={styles.texto}>
          Todo programa C# possui uma estrutura básica.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            {`using System;

class Program
{
  static void Main()
  {
    Console.WriteLine("Olá");
  }
}`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Sensível a maiúsculas</Text>

        <Text style={styles.texto}>
          C# diferencia letras maiúsculas e minúsculas.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            {`string nome;
string Nome;`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Ponto e Vírgula</Text>

        <Text style={styles.texto}>
          Toda instrução deve terminar com ponto e vírgula.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>{`int idade = 18;`}</Text>
        </View>
      </ScrollView>
    </View>
  );
}
