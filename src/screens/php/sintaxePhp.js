import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function SintaxePhp({ navigation }) {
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
          Sintaxe
        </Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/phpLogo.png')} />

        <Text style={styles.titulo}>Sintaxe Básica</Text>

        <Text style={styles.texto}>
          Todo código PHP deve ficar entre as tags especiais
          de abertura e fechamento.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`<?php

echo "Olá Mundo!";

?>`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Ponto e Vírgula
        </Text>

        <Text style={styles.texto}>
          As instruções PHP normalmente terminam com ponto e vírgula.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`echo "Olá";`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Comentários
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`// Comentário

# Comentário

/* Comentário
   em várias linhas */`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Sensível a Maiúsculas
        </Text>

        <Text style={styles.texto}>
          Variáveis diferenciam letras maiúsculas e minúsculas.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`$nome = "Ana";
$Nome = "João";`}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}