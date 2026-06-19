import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './styles/stylesLinguagens';

export default function Linguagens() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Linguagens</Text>

      <View style={styles.grid}>
        <Pressable style={[styles.card, styles.css]}
        onPress={() => navigation.navigate('indexCss')}>
          <Text style={styles.nome}>CSS</Text>
          <Text style={styles.botao}>Acessar ></Text>
        </Pressable>

        <Pressable
          style={[styles.card, styles.html]}
          onPress={() => navigation.navigate('indexHtml')}>
          <Text style={styles.nome}>HTML</Text>
          <Text style={styles.botao}>Acessar ></Text>
        </Pressable>

        <Pressable
          style={[styles.card, styles.csharp]}
          onPress={() => navigation.navigate('indexCSharp')}>
          <Text style={styles.nome}>C#</Text>
          <Text style={styles.botao}>Acessar ></Text>
        </Pressable>

        <Pressable
          style={[styles.card, styles.php]}
          onPress={() => navigation.navigate('indexPhp')}>
          <Text style={styles.nome}>PHP</Text>
          <Text style={styles.botao}>Acessar ></Text>
        </Pressable>

        <Pressable
          style={[styles.cardGrande, styles.javascript]}
          onPress={() => navigation.navigate('indexJS')}>
          <Text style={styles.nome}>JAVASCRIPT</Text>
          <Text style={styles.botaoGrande}>Acessar ></Text>
        </Pressable>
      </View>
    </View>
  );
}
