import { View, Text, Image, StyleSheet } from "react-native";

export default function CardNoticia({ noticia }) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: noticia.imagem }}
        style={styles.imagem}
      />
      <View style={styles.header}>
        <Text style={styles.titulo}>{noticia.titulo}</Text>
        <Text style={styles.data}>{noticia.data}</Text>
      </View>

      <Text style={styles.previa}>
        {noticia.previa}
      </Text>
      
    </View>
  );
}

const styles = StyleSheet.create({
 card: {
  backgroundColor: "#111",
  borderRadius: 10,
  overflow: "hidden",
  marginBottom: 20,
  width: '90%',
  alignSelf: 'center',
},

imagem: {
  width: "100%",
  height: 180,
},


data: {
  color: "#888",
  fontSize: 12,
  marginBottom: 8,
},

titulo: {
  color: "#fff",
  fontSize: 22,
  fontWeight: "700",
  lineHeight: 28,
},

previa: {
  color: "#ccc",
  fontSize: 15,
  lineHeight: 22,
  marginTop: 10,
  marginLeft: 10
},
});