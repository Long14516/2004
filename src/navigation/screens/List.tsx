import {
  StyleSheet,
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';

import EvilIcons from '@expo/vector-icons/EvilIcons'; 
import { Feather } from '@expo/vector-icons';
const DATA = [
  {
    id: '1',
    title: 'Fresh Fruits & Vegetable',
    image: require('../../assets/fruit.png'),
    color: '#E8F5E9',
    border: '#4CAF50',
  },
  {
    id: '2',
    title: 'Cooking Oil & Ghee',
    image: require('../../assets/oil.png'),
    color: '#FFF3E0',
    border: '#FB8C00',
  },
  {
    id: '3',
    title: 'Meat & Fish',
    image: require('../../assets/meat.png'),
    color: '#FCE4EC',
    border: '#E91E63',
  },
  {
    id: '4',
    title: 'Bakery & Snacks',
    image: require('../../assets/bakery.png'),
    color: '#F3E5F5',
    border: '#9C27B0',
  },
  {
    id: '5',
    title: 'Dairy & Eggs',
    image: require('../../assets/dairy.png'),
    color: '#FFFDE7',
    border: '#FBC02D',
  },
  {
    id: '6',
    title: 'Beverages',
    image: require('../../assets/drink.png'),
    color: '#E3F2FD',
    border: '#2196F3',
  },
    {
    id: '7',
    title: 'Beverages',
    image: require('../../assets/drink.png'),
    color: '#E3F2FD',
    border: '#2196F3',
  },
    {
    id: '8',
    title: 'Beverages',
    image: require('../../assets/drink.png'),
    color: '#E3F2FD',
    border: '#2196F3',
  },
];

export default function ExploreScreen({ navigation }: any)  {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find Products</Text>

      {/* SEARCH */}
 <TouchableOpacity
  style={styles.searchBox}
  onPress={() => navigation.navigate('Search')}
>
  <Feather name="search" size={20} color="#999" />
  <Text style={{ marginLeft: 10, color: '#999' }}>
    Search Store
  </Text>
</TouchableOpacity>

      {/* GRID */}
      <FlatList
        data={DATA}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        renderItem={({ item }) => (
          <TouchableOpacity
           onPress={() =>
    navigation.navigate('ProductList', { category: item })
  }
            style={[
              styles.card,
              {
                backgroundColor: item.color,
                borderColor: item.border,
              },
            ]}
          >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.cardText}>{item.title}</Text>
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

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    padding: 12,
    marginVertical: 15,
  },

  card: {
    width: '48%',
    height: 180,
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  image: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    marginBottom: 10,
  },

  cardText: {
    textAlign: 'center',
    fontWeight: '600',
  },
});