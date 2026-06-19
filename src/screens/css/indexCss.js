import styles from '../styles/stylesIndexLinguagem';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function IndexPhp({ navigation }) {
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
        <Text style={{ color: '#fff', fontSize: 18 }}>Linguagens</Text>
      </Pressable>
      <ScrollView style={styles.container}>
        <Text style={styles.titulo}>CSS</Text>

        <Pressable
          style={styles.cardCss}
          onPress={() => navigation.navigate('introCss')}>
          <Ionicons name="book-outline" size={20} />
          <Text style={styles.cardTexto}>Introdução</Text>
        </Pressable>
        <Pressable
          style={styles.cardCss}
          onPress={() => navigation.navigate('seletorCss')}>
          <Ionicons name="navigate-outline" size={20} />
          <Text style={styles.cardTexto}>Seletores</Text>
        </Pressable>
        <Pressable
          style={styles.cardCss}
          onPress={() => navigation.navigate('sintaxeCss')}>
          <Ionicons name="code-slash-outline" size={20} />
          <Text style={styles.cardTexto}>Sintaxe</Text>
        </Pressable>
        
      </ScrollView>
    </View>
  );
}
