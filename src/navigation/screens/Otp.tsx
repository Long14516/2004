import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useState } from 'react';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function OTP1({ navigation }: any) {
  const [code, setCode] = useState('');

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>

          {/* Back */}
          <TouchableOpacity 
          style={styles.back}
          onPress={() => navigation.goBack()}>
            
            <AntDesign name="arrow-left" size={24} />
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.title}>Enter your 4-digit code</Text>

          <Text style={styles.label}>Code</Text>

          {/* INPUT 1 Ô */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              maxLength={4}
              value={code}
              onChangeText={setCode}
              placeholder="----"
              autoFocus
            />
          </View>

          {/* Resend */}
          <Text style={styles.resend}>Resend Code</Text>

          {/* Button */}
          <TouchableOpacity
            style={[
              styles.nextBtn,
              { opacity: code.length === 4 ? 1 : 0.5 }
            ]}
            disabled={code.length < 4}
            onPress={() => navigation.navigate("Location")}
          >
            <AntDesign name="arrow-right" size={24} color="#fff" />
          </TouchableOpacity>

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

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
  },

  label: {
    color: '#888',
    marginBottom: 10,
  },

  inputContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 10,
  },

  input: {
    fontSize: 28,
    letterSpacing: 15, // tạo khoảng cách giống OTP
  },

  resend: {
    color: '#5DAA7B',
    marginTop: 30,
  },
back: {
  marginTop: 40,
  marginBottom: 20,
},
  nextBtn: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#5DAA7B',
    justifyContent: 'center',
    alignItems: 'center',
  },
});