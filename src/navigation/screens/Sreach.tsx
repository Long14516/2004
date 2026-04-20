import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { products } from '../data';
import { useRoute } from '@react-navigation/native';
export default function Explore({navigation}: any) {
  const [search, setSearch] = useState('');

const route = useRoute<any>();
const filters = route.params?.filters;
const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
const filteredProducts = products.filter((item) => {
  const matchSearch = item.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchCategory =
    selectedCategories.length === 0 ||
    selectedCategories.includes(item.category);

  const matchBrand =
    selectedBrands.length === 0 ||
    selectedBrands.includes(item.brand);

  return matchSearch && matchCategory && matchBrand;
});
  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />

      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.unit}>{item.unit}, Price</Text>

      <View style={styles.bottomRow}>
        <Text style={styles.price}>${item.price}</Text>

        <TouchableOpacity style={styles.btn}>
          <Feather name="plus" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* 🔍 Search */}
    <View style={styles.searchBox}>
  <Feather name="search" size={20} color="#999" />

  <TextInput
    placeholder="Search..."
    style={styles.input}
    value={search}
    onChangeText={(text) => setSearch(text)}
  />

  {/* 🔥 Nút filter */}
  <TouchableOpacity onPress={() => navigation.navigate('Filter')}>
    <Feather name="sliders" size={20} color="#999" />
  </TouchableOpacity>
</View>

      {/* List */}
      <FlatList
        data={filteredProducts} // 🔥 dùng data đã lọc
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            Không tìm thấy sản phẩm
          </Text>
        }
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    padding: 15,
    paddingTop:50,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 15,
  },

  input: {
    flex: 1,
    marginHorizontal: 10,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 10,
    width: '48%',
    marginBottom: 15,
  },

  image: {
    width: '100%',
    height: 90,
    resizeMode: 'contain',
  },

  name: {
    fontWeight: '600',
    marginTop: 5,
  },

  unit: {
    color: '#999',
    fontSize: 12,
    marginVertical: 5,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  price: {
    fontWeight: 'bold',
  },

  btn: {
    backgroundColor: '#4CAF50',
    padding: 8,
    borderRadius: 10,
  },
});