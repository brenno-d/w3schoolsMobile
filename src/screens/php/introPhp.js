import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import styles from '../styles/stylesConteudoLinguagens';
import { Ionicons } from '@expo/vector-icons';

export default function IntroPhp({ navigation }) {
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
          Introdução
        </Text>
      </Pressable>

      <ScrollView style={styles.container}>
        <Image style={styles.logo} source={require('../../../assets/images/phpLogo.png')} />

        <Text style={styles.titulo}>O que é PHP?</Text>

        <Text style={styles.texto}>
          PHP é uma linguagem de programação executada no servidor.
          Ela é muito utilizada para criar sites dinâmicos e sistemas web.
        </Text>

        <View style={styles.codigo}>
          <Text style={styles.codigoTexto}>
{`<?php
echo "Olá Mundo!";
?>`}
          </Text>
        </View>

        <Text style={styles.subtitulo}>
          Onde é utilizado?
        </Text>

        <Text style={styles.texto}>
          • Sites dinâmicos.
          {'\n'}• Sistemas web.
          {'\n'}• APIs.
          {'\n'}• Integração com bancos de dados.
        </Text>

        <Text style={styles.subtitulo}>
          Características
        </Text>

        <Text style={styles.texto}>
          • Fácil de aprender.
          {'\n'}• Open Source.
          {'\n'}• Muito usado no desenvolvimento web.
        </Text>
      </ScrollView>
    </View>
  );
}