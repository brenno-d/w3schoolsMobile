import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function SintaxeJS({ navigation }) {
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
        <Text style={{ color: '#fff', fontSize: 18 }}>Sintaxe</Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/javascriptLogo.png')} />

        <Text style={styles.titulo}>Sintaxe JavaScript</Text>

        <Text style={styles.texto}>
          A sintaxe define as regras usadas para escrever código JavaScript.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`let nome = "Brenno";
console.log(nome);`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Valores</Text>

        <Text style={styles.texto}>
          Valores podem ser textos, números ou expressões.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`10
"Olá"
5 + 5`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Variáveis</Text>

        <Text style={styles.texto}>
          Variáveis armazenam informações para serem usadas depois.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`let idade = 18;`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Operadores</Text>

        <Text style={styles.texto}>
          Operadores realizam operações matemáticas ou comparações.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`let soma = 5 + 3;
let igual = 5 == 5;`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Comentários</Text>

        <Text style={styles.texto}>
          Comentários servem para documentar o código.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`// Comentário

/* Comentário
   em várias linhas */`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Maiúsculas e Minúsculas</Text>

        <Text style={styles.texto}>
          JavaScript diferencia letras maiúsculas e minúsculas.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`let nome = "Ana";
let Nome = "João";

// São variáveis diferentes`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Resumo</Text>

        <Text style={styles.texto}>
          A sintaxe JavaScript é composta por valores,
          variáveis, operadores, expressões e comentários.
          Conhecer essas regras é essencial para programar.
        </Text>
      </ScrollView>
    </View>
  );
}