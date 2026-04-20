import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function EnterPhone({ navigation }: any) {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.container}>

        {/* Back */}
        <TouchableOpacity
          style={styles.back}
          onPress={() => navigation.goBack()}
        >
          <AntDesign name="arrow-left" size={24} color="black" />
        </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>Enter your mobile number</Text>

        <Text style={styles.label}>Mobile Number</Text>

        {/* Input */}
        <View style={styles.phoneContainer}>
          <Image
            source={require('../../assets/flag.png')}
            style={styles.flag}
          />
          <Text style={styles.code}>+880</Text>
          <TextInput
            style={styles.input}
            keyboardType="phone-pad"
            autoFocus
          />
        </View>

        {/* Button next */}
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => navigation.navigate("OTP")}
        >
          <AntDesign name="arrow-right" size={24} color="#fff" />
        </TouchableOpacity>

      </View>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  back: {
    marginTop: 40,
    marginBottom: 30,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  label: {
    color: '#888',
    marginBottom: 10,
  },

  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 10,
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

  nextBtn: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#5DAA7B',
    justifyContent: 'center',
    alignItems: 'center',
  },
});