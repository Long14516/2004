import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useState } from 'react';

export default function ProductDetail({ navigation }: any) {
  const [qty, setQty] = useState(1);
const Rating = ({ star = 5 }: { star: number }) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((i) => (
      <AntDesign
  name={(i <= star ? 'star' : 'staro') as any}
  size={16}
  color="#FFA41C"
/>
      ))}
    </View>
  );
};
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign name="arrow-left" size={22} />
        </TouchableOpacity>

        <AntDesign name="upload" size={22} />
      </View>

      {/* IMAGE */}
      <Image
        source={require('../../assets/Apple1.png')}
        style={styles.image}
      />

      {/* INFO */}
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.title}>Naturel Red Apple</Text>
      <Entypo name="heart-outlined" size={24} color="black" />
        </View>

        <Text style={styles.sub}>1kg, Price</Text>

        {/* QUANTITY */}
        <View style={styles.qtyRow}>
          <View style={styles.qtyBox}>
            <TouchableOpacity onPress={() => setQty(qty > 1 ? qty - 1 : 1)}>
              <Text>-</Text>
            </TouchableOpacity>

            <Text>{qty}</Text>

            <TouchableOpacity onPress={() => setQty(qty + 1)}>
              <Text>+</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.price}>$4.99</Text>
        </View>

        {/* DETAIL */}
        
        <Text style={styles.section}>Product Detail</Text>
        <Text style={styles.desc}>
          Apples are nutritious. Apples may be good for weight loss. apples may be good for your heart. As part of a healtful and varied diet.
        </Text>
<View style={styles.divider} />
 <View style={styles.reviewRow}>
   <Text style={styles.section}>Nutrition</Text>
        <Text style={styles.nutiText}> 100 gr</Text>
 </View>
       
<View style={styles.divider} />
      <View style={styles.reviewRow}>
  <Text style={styles.section}>Review</Text>

  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Rating star={5} />
    <Text style={styles.reviewText}> (128 reviews)</Text>
  </View>
</View>
      </View>

      {/* BUTTON */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add To Basket</Text>
      </TouchableOpacity>

    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    marginTop: 40,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  image: {
    width: '100%',
    height: 250,
    resizeMode: 'contain',
  },

  content: {
    padding: 15,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  sub: {
    color: '#999',
    marginVertical: 5,
  },

  qtyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },

  qtyBox: {
    flexDirection: 'row',
    gap: 20,
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
  },

  price: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  section: {
    fontWeight: 'bold',
    marginTop: 15,
  },
divider: {
  height: 1,
  backgroundColor: '#eee',
  marginVertical: 15,
},
  desc: {
    color: '#777',
  },

  button: {
    backgroundColor: '#5DAA7B',
    padding: 18,
    margin: 15,
    borderRadius: 20,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  reviewRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 15,
},

reviewText: {
  color: '#777',
  marginLeft: 5,
},
nutiText: {
  color: '#777',
  marginLeft: 5,
},
});