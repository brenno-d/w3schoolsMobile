import {View, Text, Image, FlatList} from 'react-native';
import noticias from "../../data/noticias.json";
import CardNoticia from '../../components/cardNoticia';
import styles from './styles/stylesHome';
export default function Home (){
  return(
    <View style={styles.container}>
    <Image
          source={require('../../assets/images/w3newsLogo.png')}
          style={styles.logo}
        />
    <Text style={styles.titulo}>Notícias</Text>
     <FlatList
        data={noticias}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CardNoticia noticia={item} />
        )}
      />
    </View>
  );
}