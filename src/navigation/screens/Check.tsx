import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../index';

// 👉 storage
import { getCart, saveOrder, saveCart } from '../../service/storage';

// 👉 type navigation
type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Checkout'
>;

export default function CheckoutScreen() {
  const navigation = useNavigation<NavigationProp>();

  const [cart, setCart] = useState<any[]>([]);
  const [total, setTotal] = useState(0);

  // 👉 load cart
  const loadCart = async () => {
    try {
      const data = await getCart();

      const fixed = (data || []).map((i: any) => ({
        ...i,
        price: Number(i.price),
        qty: Number(i.qty),
      }));

      setCart(fixed);

      const sum = fixed.reduce(
        (s: number, i: any) => s + i.price * i.qty,
        0
      );

      setTotal(sum);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  // 👉 HANDLE CHECKOUT (QUAN TRỌNG NHẤT)
  const handleCheckout = async () => {
    try {
      if (!cart || cart.length === 0) {
        alert('Giỏ hàng trống');
        return;
      }

      const newOrder = {
        id: Date.now().toString(),
        items: cart,
        total: total,
        date: new Date().toLocaleString(),
      };

      // 👉 lưu đơn hàng
      await saveOrder(newOrder);

      // 👉 xoá giỏ hàng
      await saveCart([]);

      // 👉 chuyển màn
      navigation.replace('OrderSuccess');

    } catch (e) {
      console.log(e);
      alert('Lỗi checkout');
    }
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.container}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Checkout</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <AntDesign name="close" size={20} />
          </TouchableOpacity>
        </View>

        {/* INFO */}
        <View style={styles.row}>
          <Text style={styles.label}>Delivery</Text>
          <Text>Select Method</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Payment</Text>
          <Text>💳</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Promo Code</Text>
          <Text>Pick discount</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Total Cost</Text>
          <Text style={styles.price}>${total.toFixed(2)}</Text>
        </View>

        {/* TERMS */}
        <Text style={styles.terms}>
          By placing an order you agree to{' '}
          <Text style={{ fontWeight: 'bold' }}>
            Terms And Conditions
          </Text>
        </Text>

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleCheckout}
        >
          <Text style={styles.buttonText}>Place Order</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)', // nền mờ
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    height: '60%', 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderColor: '#eee',
  },
  label: {
    color: '#666',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  value: {
    color: '#999',
  },
  price: {
    fontWeight: 'bold',
  },
  terms: {
    fontSize: 12,
    color: '#777',
    marginVertical: 15,
  },
  button: {
    backgroundColor: '#53B175',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});