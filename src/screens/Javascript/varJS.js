import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function VariaveisJS({ navigation }) {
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
        <Image style={styles.logo} source={require('../../../assets/images/javascriptLogo.png')} />

        <Text style={styles.titulo}>O que é o let?</Text>

        <Text style={styles.texto}>
          A palavra-chave {'"let"'} foi introduzida no JavaScript moderno
          (ES6) e é utilizada para declarar variáveis.
          {'\n\n'}
          Diferente do {'"var"'}, o {'"let"'} possui escopo de bloco,
          tornando o código mais seguro e organizado.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            let nome = "Brenno";
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Escopo de Bloco
        </Text>

        <Text style={styles.texto}>
          Uma variável declarada com {'"let"'} só existe dentro
          do bloco onde foi criada.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`{
  let idade = 18;
}

console.log(idade); // Erro`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Reatribuição de Valores
        </Text>

        <Text style={styles.texto}>
          Variáveis declaradas com {'"let"'} podem receber
          novos valores durante a execução do programa.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`let pontos = 10;
pontos = 20;`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Não Pode Ser Declarada Duas Vezes
        </Text>

        <Text style={styles.texto}>
          No mesmo bloco, não é permitido criar duas variáveis
          com o mesmo nome usando {'"let"'}.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`let nome = "Ana";
let nome = "João"; // Erro`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Diferença entre let e var
        </Text>

        <Text style={styles.texto}>
          • var ignora o escopo de bloco.
          {'\n'}
          • let respeita o escopo de bloco.
          {'\n'}
          • let é mais seguro para evitar erros.
          {'\n'}
          • Atualmente, let é a forma mais recomendada para criar variáveis.
        </Text>

        <Text style={styles.subtitulo}>
          Exemplo Prático
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`let contador = 1;

contador++;

console.log(contador);
// Resultado: 2`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Resumo
        </Text>

        <Text style={styles.texto}>
          O {'"let"'} é utilizado para declarar variáveis que
          podem ter seus valores alterados ao longo do programa.
          Ele possui escopo de bloco e substitui grande parte
          dos usos do antigo {'"var"'}.
        </Text>
      </ScrollView>
    </View>
  );
}