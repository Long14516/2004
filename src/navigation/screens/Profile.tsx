import {
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import AntDesign from '@expo/vector-icons/AntDesign';
import { getCart,saveCart } from '../../service/storage';
const products = [
  {
    id: '1',
    name: 'Organic Bananas',
    price: '4.99',
    image: require('../../assets/apple.png'),
  },
  {
    id: '2',
    name: 'Red Apple',
    price: '4.99',
    image: require('../../assets/apple.png'),
  },
];

const categories = [
  {
    id: '1',
    name: 'Pulses',
    color: '#FDEBD0',
    image: require('../../assets/apple.png'),
  },
  {
    id: '2',
    name: 'Rice',
    color: '#D5F5E3',
    image: require('../../assets/apple.png'),
  },
  {
    id: '3',
    name: 'Rice',
    color: '#D5F5E3',
    image: require('../../assets/apple.png'),
  },
];
const addToCart = async (product: any) => {
  try {
    let cart = await getCart();

    const index = cart.findIndex((item: any) => item.id === product.id);

    if (index !== -1) {
      cart[index].qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    await saveCart(cart);

    alert("Đã thêm vào giỏ 🛒");

  } catch (e) {
    console.log(e);
  }
};
export default function Profile({ navigation }: any) {
const renderProduct = ({ item }: any) => (
  <TouchableOpacity
    style={styles.card}
    onPress={() => navigation.navigate("ProductDetail", { product: item })}
  >
    <Image source={item.image} style={styles.productImg} />
    <Text style={styles.productName}>{item.name}</Text>
    <Text style={styles.productPrice}>${item.price}</Text>

    <TouchableOpacity
      style={styles.addBtn}
      onPress={() => addToCart(item)}
    >
      <AntDesign name="plus" size={18} color="#fff" />
    </TouchableOpacity>
  </TouchableOpacity>
);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
  <Feather name="map-pin" size={18} color="#5DAA7B" />
  <Text style={styles.location}>Dhaka, Banassre</Text>
</View>
   <TouchableOpacity
   
  style={styles.search}
>
  <Text style={{ color: '#999' }}>Search Store</Text>
</TouchableOpacity>

      {/* BANNER */}
      <Image
        source={require('../../assets/banner.png')}
        style={styles.banner}
      />

      {/* EXCLUSIVE */}
      <View style={styles.sectionHeader}>
        <Text style={styles.title}>Exclusive Offer</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <FlatList
        data={products}
        horizontal
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
      />

      {/* BEST SELLING */}
      <View style={styles.sectionHeader}>
        <Text style={styles.title}>Best Selling</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <FlatList
        data={products}
        horizontal
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
      />

      {/* GROCERIES */}
      <View style={styles.sectionHeader}>
        <Text style={styles.title}>Groceries</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <FlatList
        data={categories}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={[styles.categoryCard, { backgroundColor: item.color }]}>
            <Image source={item.image} style={styles.categoryImg} />
            <Text style={styles.categoryText}>{item.name}</Text>
          </View>
        )}
      />

      {/* PRODUCTS dưới giống Exclusive */}
      <FlatList
        data={products}
        horizontal
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 20, marginBottom:80,}}
        
      />

    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },

  header: {
    flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 40,
  
  },

  location: {
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 10,
      textAlignVertical: 'center', 
  },

  search: {
    backgroundColor: '#f2f2f2',
    borderRadius: 15,
    padding: 12,
  },

  banner: {
    width: '100%',
    height: 120,
    borderRadius: 15,
    marginVertical: 15,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  seeAll: {
    color: '#5DAA7B',
  },

  /* PRODUCT */
  card: {
    width: 150,
    height: 200,
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },

  productImg: {
    width: 90,
    height: 70,
    alignSelf: 'center',
    resizeMode: 'contain',
  },

  productName: {
    fontWeight: '600',
    marginTop: 8,
  },

  productPrice: {
    marginTop: 5,
    color: '#444',
  },

  addBtn: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: '#5DAA7B',
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* CATEGORY */
  categoryCard: {
    width: 200,
    height: 100,
    borderRadius: 20,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  categoryImg: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },

  categoryText: {
    fontWeight: '600',
  },
  
});