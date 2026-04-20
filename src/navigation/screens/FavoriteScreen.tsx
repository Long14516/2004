import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";

const data = [
  {
    id: "1",
    name: "Sprite Can",
    size: "325ml",
    price: 1.5,
    image: require("../../assets/sprite.png"),
  },
  {
    id: "2",
    name: "Diet Coke",
    size: "355ml",
    price: 1.99,
    image: require("../../assets/coke.png"),
  },
  {
    id: "3",
    name: "Apple & Grape Juice",
    size: "2L",
    price: 15.5,
    image: require("../../assets/juice1.png"),
  },
  {
    id: "4",
    name: "Coca Cola Can",
    size: "325ml",
    price: 4.99,
    image: require("../../assets/coca.png"),
  },
  {
    id: "5",
    name: "Pepsi Can",
    size: "330ml",
    price: 4.99,
    image: require("../../assets/pepsi.png"),
  },
];

export default function FavoriteScreen() {
  const renderItem = ({ item }: any) => (
    <View style={styles.item}>
      <Image source={item.image} style={styles.image} />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.size}>{item.size}, Price</Text>
      </View>

      <Text style={styles.price}>${item.price.toFixed(2)}</Text>

      <AntDesign name="right" size={16} color="#999" />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favourite</Text>
<View style={styles.divider} />
      <View style={{ flex: 1 }}>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={styles.divider} />}
        />
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add All To Cart</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  image: {
    width: 80,
    height: 80,
    marginRight: 10,
    resizeMode: "contain",
  },
  name: {
    fontWeight: "bold",
  },
  size: {
    color: "#888",
    fontSize: 12,
  },
  price: {
    fontWeight: "bold",
    marginRight: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
  },
  button: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom:20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});