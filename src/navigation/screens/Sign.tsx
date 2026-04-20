import { StyleSheet, View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';
export default function Login({ navigation }: any)  {
  return (
    <View style={styles.container}>

      {/* Ảnh trên */}
      <Image
        source={require('../../assets/anh4.png')} // ảnh đồ ăn
        style={styles.image}
        resizeMode="cover"
      />

      {/* Nội dung */}
      <View style={styles.content}>

        <Text style={styles.title}>
          Get your groceries{'\n'}with nectar
        </Text>

     <TouchableOpacity
  style={styles.phoneContainer}
  onPress={() => navigation.navigate("Phone")}
>
  <Image
    source={require('../../assets/flag.png')}
    style={styles.flag}
  />
  <Text style={styles.code}>+880</Text>
  <Text style={styles.inputFake}>Enter phone number</Text>
</TouchableOpacity>
        <View style={styles.line} />

        <Text style={styles.orText}>
          Or connect with social media
        </Text>

        {/* Google */}
        <TouchableOpacity style={styles.googleBtn}>
          <AntDesign name="google" size={24} color="black" />
          <Text style={styles.btnText}>Continue with Google</Text>
        </TouchableOpacity>

        {/* Facebook */}
        <TouchableOpacity style={styles.fbBtn}>
          <Entypo name="facebook" size={24} color="black" />
          <Text style={styles.btnText}>Continue with Facebook</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  image: {
    width: '100%',
    height: 320,
  },

  content: {
    flex: 1,
    padding: 25,
    marginTop: -50,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
    lineHeight: 34,
  },

  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
   
  },

  flag: {
    width: 30,
    height: 20,
    marginRight: 10,
  },

  code: {
    fontSize: 16,
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 16,
  },

  line: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 25,
  },

  orText: {
    textAlign: 'center',
    color: '#999',
    marginBottom: 25,
  },

  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5C8DFF',
    padding: 16,
    borderRadius: 18,
    marginBottom: 15,
    gap: 10, // khoảng cách icon - text
  },

  fbBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4A66AC',
    padding: 16,
    borderRadius: 18,
    gap: 10,
  },

  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  inputFake: {
  flex: 1,
  fontSize: 16,
  color: '#999', // giống placeholder
},
});