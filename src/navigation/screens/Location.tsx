import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  TextInput
} from 'react-native';
import { useState } from 'react';

export default function Location1({ navigation }: any) {
    const [zone, setZone] = useState('');
const [area, setArea] = useState('');
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>

          <Image
            source={require('../../assets/map.png')}
            style={styles.image}
          />

          <Text style={styles.title}>Select Your Location</Text>

          <Text style={styles.desc}>
            Switch on your location to stay in tune with what's happening in your area
          </Text>

          {/* Zone */}
        <Text style={styles.label}>Your Zone</Text>
<TextInput
  style={styles.input}
  placeholder="Enter your zone"
  value={zone}
  onChangeText={setZone}
/>

{/* Area */}
<Text style={styles.label}>Your Area</Text>
<TextInput
  style={styles.input}
  placeholder="Enter your area"
  value={area}
  onChangeText={setArea}
/>
          {/* Button */}
          <View style={styles.bottom}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.replace("Log")}
            >
              <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
          </View>

        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  image: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginTop: 40,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },

  desc: {
    textAlign: 'center',
    color: '#888',
    marginVertical: 10,
  },

  label: {
    marginTop: 20,
    color: '#888',
  },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
  },

  bottom: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#5DAA7B',
    padding: 18,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom:70,
    
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});