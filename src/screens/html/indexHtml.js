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
        <Text style={styles.titulo}>HTML</Text>

        <Pressable
          style={styles.cardHtml}
          onPress={() => navigation.navigate('introHtml')}>
          <Ionicons name="book-outline" size={20} />
          <Text style={styles.cardTexto}>Introdução</Text>
        </Pressable>
        <Pressable
          style={styles.cardHtml}
          onPress={() => navigation.navigate('editoresHtml')}>
          <Ionicons name="clipboard-outline" size={20} />
          <Text style={styles.cardTexto}>Editores</Text>
        </Pressable>
        <Pressable
          style={styles.cardHtml}
          onPress={() => navigation.navigate('basicoHtml')}>
          <Ionicons name="code-slash-outline" size={20} />
          <Text style={styles.cardTexto}>Básico</Text>
        </Pressable>
        <Pressable
          style={styles.cardHtml}
          onPress={() => navigation.navigate('elementosHtml')}>
          <Ionicons name="logo-electron" size={20} />
          <Text style={styles.cardTexto}>Elementos</Text>
        </Pressable>
        
        
        
      </ScrollView>
    </View>
  );
}
