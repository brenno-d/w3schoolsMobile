import { View, Text, ScrollView, Pressable,Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function EchoPrintPhp({ navigation }) {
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
        <Text style={{ color: '#fff', fontSize: 18 }}>Echo e Print</Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/phpLogo.png')} />

        <Text style={styles.titulo}>Exibindo Dados</Text>

        <Text style={styles.texto}>
          PHP possui duas formas principais para exibir informações: echo e
          print.
        </Text>

        <Text style={styles.subtitulo}>Echo</Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>{`echo "Olá Mundo!";`}</Text>
        </View>

        <Text style={styles.texto}>
          Echo é a forma mais utilizada para exibir conteúdo.
        </Text>

        <Text style={styles.subtitulo}>Print</Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>{`print "Olá Mundo!";`}</Text>
        </View>

        <Text style={styles.texto}>
          Print funciona de forma semelhante ao echo.
        </Text>

        <Text style={styles.subtitulo}>Exemplo com Variáveis</Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            {`$nome = "Brenno";

echo $nome;

print $nome;`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Qual usar?</Text>

        <Text style={styles.texto}>
          Na maioria dos casos, echo é o mais utilizado por ser simples e
          ligeiramente mais rápido.
        </Text>
      </ScrollView>
    </View>
  );
}
