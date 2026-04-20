import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { getCart, saveCart } from "../../service/storage";

export default function CartScreen() {
  const [cart, setCart] = useState<any[]>([]);
  const navigation = useNavigation<any>();

  // 👉 load khi mở màn
  const loadCart = async () => {
    const data = await getCart();
    setCart(data || []);
  };

  useEffect(() => {
    loadCart();
  }, []);

  // 👉 reload khi quay lại màn
  useFocusEffect(
    React.useCallback(() => {
      loadCart();
    }, [])
  );

  // 👉 tăng số lượng
const increase = async (id: string) => {
  const newCart = cart.map((item) =>
    item.id === id
      ? { ...item, qty: Number(item.qty) + 1 }
      : item
  );

  setCart(newCart);
  await saveCart(newCart);
};

const decrease = async (id: string) => {
  const newCart = cart
    .map((item) =>
      item.id === id
        ? { ...item, qty: Number(item.qty) - 1 }
        : item
    )
    .filter((item) => item.qty > 0);

  setCart(newCart);
  await saveCart(newCart);
};

  // 👉 xoá sản phẩm
  const removeItem = async (id: string) => {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
    await saveCart(newCart);
  };

  // 👉 tổng tiền
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const renderItem = ({ item }: any) => (
    <View style={styles.item}>
      <Image source={item.image} style={styles.image} />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.weight}>{item.weight}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={() => decrease(item.id)} style={styles.btn}>
            <Text>-</Text>
          </TouchableOpacity>

          <Text style={styles.qty}>{item.qty}</Text>

          <TouchableOpacity onPress={() => increase(item.id)} style={styles.btn}>
            <Text>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ alignItems: "flex-end" }}>
        <Text style={styles.price}>${item.price}</Text>

        <TouchableOpacity onPress={() => removeItem(item.id)}>
          <Text style={{ color: "red", marginTop: 5 }}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cart</Text>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 50 }}>
            Giỏ hàng trống 🛒
          </Text>
        }
      />

      {/* CHECKOUT */}
      <TouchableOpacity
        style={styles.checkout}
        onPress={() =>
          navigation.getParent()?.navigate("Checkout", { cart })
        }
      >
        <Text style={styles.checkoutText}>Go to Checkout</Text>

        <View style={styles.totalBox}>
          <Text style={{ color: "#fff" }}>${total.toFixed(2)}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    paddingTop:50,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  divider: {
  height: 1,
  backgroundColor: "#eee",
  marginVertical: 10,
},
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 10,
    resizeMode: "contain",
  },
  name: {
    fontWeight: "bold",
  },
  weight: {
    color: "gray",
    fontSize: 12,
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
 btn: {
  width: 35,
  height: 35,
  borderWidth: 1,
  borderColor: "#ddd",
  borderRadius: 10,
  justifyContent: "center",
  alignItems: "center",
},
  qty: {
    marginHorizontal: 10,
  },
  price: {
    fontWeight: "bold",
  },
  checkout: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#53B175",
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
    marginBottom: 20,
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
  },
  totalBox: {
    backgroundColor: "#489E67",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
});