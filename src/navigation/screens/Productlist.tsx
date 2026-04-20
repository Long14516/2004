import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';

const PRODUCTS = [
  {
    id: '1',
    name: 'Diet Coke',
    size: '355ml',
    price: 1.99,
    image: require('../../assets/coke.png'),
  },
  {
    id: '2',
    name: 'Sprite Can',
    size: '325ml',
    price: 1.5,
    image: require('../../assets/sprite.png'),
  },
  {
    id: '3',
    name: 'Apple & Grape Juice',
    size: '2L',
    price: 15.99,
    image: require('../../assets/juice1.png'),
  },
  {
    id: '4',
    name: 'Orange Juice',
    size: '2L',
    price: 15.99,
    image: require('../../assets/juice2.png'),
  },
  {
    id: '5',
    name: 'Coca Cola Can',
    size: '325ml',
    price: 4.99,
    image: require('../../assets/coca.png'),
  },
  {
    id: '6',
    name: 'Pepsi Can',
    size: '330ml',
    price: 4.99,
    image: require('../../assets/pepsi.png'),
  },
];

export default function ProductList({ navigation, route }: any) {
  const { category } = route.params;

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign name="arrow-left" size={22} />
        </TouchableOpacity>

        <Text style={styles.title}>{category.title}</Text>

        <AntDesign name="filter" size={22} />
      </View>

      {/* LIST */}
      <FlatList
        data={PRODUCTS}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
          
          >
            <Image source={item.image} style={styles.image} />

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.sub}>{item.size}, Price</Text>

            <View style={styles.bottom}>
              <Text style={styles.price}>${item.price}</Text>

              <TouchableOpacity style={styles.addBtn}>
                <AntDesign name="plus" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingTop: 50,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },

  image: {
    width: '100%',
    height: 100,
    resizeMode: 'contain',
    marginBottom: 10,
  },

  name: {
    fontWeight: 'bold',
  },

  sub: {
    color: '#999',
    fontSize: 12,
    marginVertical: 5,
  },

  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  price: {
    fontWeight: 'bold',
  },

  addBtn: {
    backgroundColor: '#5DAA7B',
    padding: 10,
    borderRadius: 10,
  },
});