import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import * as Storage from "../../service/storage";

export default function Signup({ navigation }: any) {
  const [showPass, setShowPass] = useState(false);
  const [username, setUsername] = useState("Afsar Hossen Shuvo");
  const [email, setEmail] = useState("imshuvo97@gmail.com");
  const [password, setPassword] = useState("12345678");


const handleSignup = async () => {
  try {
    
    if (!username || !email || !password) {
      alert("Vui lòng nhập đầy đủ");
      return;
    }

    const newUser = {
      name: username,
      email,
      password,
    };
   await Storage.saveAccount(newUser);

    alert("Đăng ký thành công ✅");

    // 👉 quay về login
    navigation.replace("Log");

  } catch (e: any) {
    alert(e.message || "Lỗi đăng ký");
  }
};

  return (
    <View style={styles.container}>
      
      {/* Logo */}
      <Text style={styles.logo}>🥕</Text>

      {/* Title */}
      <Text style={styles.title}>Sign Up</Text>
      <Text style={styles.subtitle}>
        Enter your credentials to continue
      </Text>

      {/* Username */}
      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      {/* Email */}
      <Text style={styles.label}>Email</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={{ flex: 1 }}
          value={email}
          onChangeText={setEmail}
        />
        <AntDesign name="check" size={20} color="#53B175" />
      </View>

      {/* Password */}
      <Text style={styles.label}>Password</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={{ flex: 1 }}
          secureTextEntry={!showPass}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPass(!showPass)}>
          <AntDesign
            name={showPass ? "eye" : "eye-invisible"}
            size={20}
          />
        </TouchableOpacity>
      </View>

      {/* Terms */}
      <Text style={styles.terms}>
        By continuing you agree to our{" "}
        <Text style={styles.link}>Terms of Service</Text> and{" "}
        <Text style={styles.link}>Privacy Policy</Text>.
      </Text>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      {/* Bottom */}
      <Text style={styles.bottom}>
        Already have an account?{" "}
        <Text
          style={styles.link}
          onPress={() => navigation.navigate("Log")}
        >
          Login
        </Text>
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#fff",
  },

  logo: {
    fontSize: 40,
    textAlign: "center",
    marginTop: 40,
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#999",
    marginBottom: 25,
  },

  label: {
    marginTop: 15,
    color: "#888",
  },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 10,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 10,
  },

  terms: {
    fontSize: 12,
    color: "#777",
    marginTop: 15,
  },

  button: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 30,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  bottom: {
    textAlign: "center",
    marginTop: 20,
  },

  link: {
    color: "#53B175",
    fontWeight: "bold",
  },
});