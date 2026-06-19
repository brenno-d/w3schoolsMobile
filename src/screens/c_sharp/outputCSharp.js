import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function OutputCSharp({ navigation }) {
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
        <Text style={{ color: '#fff', fontSize: 18 }}>Saída de Dados</Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image
          style={styles.logo}
          source={require('../../../assets/images/csharpLogo.png')}
        />

        <Text style={styles.titulo}>Exibindo Informações</Text>

        <Text style={styles.texto}>
          Em C#, utilizamos Console.WriteLine() para mostrar informações no
          console.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            {`Console.WriteLine("Olá Mundo!");`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Quebra de Linha</Text>

        <Text style={styles.texto}>
          WriteLine adiciona uma nova linha após a exibição.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            {`Console.WriteLine("Linha 1");
Console.WriteLine("Linha 2");`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>Write</Text>

        <Text style={styles.texto}>Write exibe o texto sem quebrar linha.</Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
            {`Console.Write("Olá ");
Console.Write("Mundo");`}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
