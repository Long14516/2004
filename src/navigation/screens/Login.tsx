import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useState } from 'react';
import AntDesign from '@expo/vector-icons/AntDesign';
import { saveUser } from '../../service/storage';

export default function Login12({ navigation }: any) {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("imshuvo97@gmail.com");
  const [password, setPassword] = useState("12345678");

  // 👉 HANDLE LOGIN
  const handleLogin = async () => {
    try {
      // fake login (đủ yêu cầu bài)
      if (!email || !password) {
        alert("Nhập đầy đủ thông tin");
        return;
      }

      const user = {
        email,
        name: "User Demo",
      };

      // 👉 LƯU AsyncStorage
      await saveUser(user);

      // 👉 chuyển sang Home
      navigation.replace("Profile");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>🥕</Text>

      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>
        Enter your emails and password
      </Text>

      {/* Email */}
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      {/* Password */}
      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordRow}>
        <TextInput
          style={{ flex: 1 }}
          secureTextEntry={!showPass}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPass(!showPass)}>
          <AntDesign
            name={showPass ? "eye" : "eye-invisible"}
            size={24}
            color="black"
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.forgot}>Forgot Password?</Text>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>

      <Text style={styles.bottomText}>
        Don’t have an account?{' '}
        <Text
          style={styles.link}
          onPress={() => navigation.navigate('Register')}
        >
          Signup
        </Text>
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#fff',
  },

  logo: {
    fontSize: 40,
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 30,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#999',
    marginBottom: 25,
  },

  label: {
    marginTop: 15,
    color: '#888',
  },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
  },

  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
  },

  forgot: {
    textAlign: 'right',
    marginTop: 10,
    color: '#666',
  },

  button: {
    backgroundColor: '#5DAA7B',
    padding: 18,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 30,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  bottomText: {
    textAlign: 'center',
    marginTop: 20,
  },

  link: {
    color: '#5DAA7B',
    fontWeight: 'bold',
  },

  terms: {
    fontSize: 12,
    color: '#777',
    marginTop: 15,
  },
});