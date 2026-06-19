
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
        <Text style={styles.titulo}>C#</Text>

        <Pressable
          style={styles.cardCSharp}
          onPress={() => navigation.navigate('introCSharp')}>
          <Ionicons name="book-outline" size={20} color="#fff" />
          <Text style={styles.cardTextoBranco}>Introdução</Text>
        </Pressable>
        <Pressable
          style={styles.cardCSharp}
          onPress={() => navigation.navigate('variaveisCSharp')}>
          <Ionicons name="dice-outline" size={20} color="#fff"/>
          <Text style={styles.cardTextoBranco}>Variáveis</Text>
        </Pressable>
        <Pressable
          style={styles.cardCSharp}
          onPress={() => navigation.navigate('outputCSharp')}>
          <Ionicons name="terminal-outline" size={20} color="#fff"/>
          <Text style={styles.cardTextoBranco}>Output</Text>
        </Pressable>

        <Pressable
          style={styles.cardCSharp}
          onPress={() => navigation.navigate('sintaxeCSharp')}>
          <Ionicons name="code-slash-outline" size={20} color="#fff"/>
          <Text style={styles.cardTextoBranco}>Sintaxe</Text>
        </Pressable>
        
      </ScrollView>
    </View>
  );
}
