import { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/stylesIndexLinguagem';
export default function IndexJS({ navigation }) {
  const [variaveisAberto, setVariaveisAberto] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: '#1E293B' , paddingTop: 20}}>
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
        <Text style={styles.titulo}>JavaScript</Text>

        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('introJS')}>
          <Ionicons name="book-outline" size={20} />
          <Text style={styles.cardTexto}>Introdução</Text>
        </Pressable>

        <View>
          <Pressable
            style={styles.card}
            onPress={() => setVariaveisAberto(!variaveisAberto)}>
            <Ionicons
              name={variaveisAberto ? 'chevron-down' : 'chevron-forward'}
              size={20}
            />

            <Text style={styles.cardTexto}>Variáveis</Text>
          </Pressable>

          {variaveisAberto && (
            <View style={styles.submenu}>
              <Pressable
                style={styles.subItem}
                onPress={() => navigation.navigate('varJS')}>
                <Text style={styles.subTexto}>Variáveis</Text>
              </Pressable>

              <Pressable
                style={styles.subItem}
                onPress={() => navigation.navigate('constJS')}>
                <Text style={styles.subTexto}>Constantes</Text>
              </Pressable>
            </View>
          )}
        </View>

        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('outputJS')}>
          <Ionicons name="terminal-outline" size={20} />
          <Text style={styles.cardTexto}>Output</Text>
        </Pressable>

        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('sintaxeJS')}>
          <Ionicons name="code-slash-outline" size={20} />
          <Text style={styles.cardTexto}>Sintaxe</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

