import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../index";
import { CartStackParamList } from "../index";
import AntDesign from "@expo/vector-icons/AntDesign";

type Props = NativeStackScreenProps<RootStackParamList, "OrderSuccess">;

const OrderSuccess: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      
      <View style={styles.card}>
        {/* Icon */}
        <View style={styles.icon}>
          <AntDesign name="check" size={50} color="#fff" />
        </View>

        {/* Text */}
        <Text style={styles.title}>Your Order has been accepted</Text>
        <Text style={styles.desc}>
          Your items has been placed and is on it's way to being processed
        </Text>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("TrackOrder")}
        >
          <Text style={styles.buttonText}>Track Order</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
          <Text style={styles.back}>Back to home</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
};

export default OrderSuccess;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: 300,
    alignItems: "center",
  },

  icon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#53B175",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    elevation: 5,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 10,
  },

  desc: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    marginBottom: 30,
  },

  button: {
    width: "100%",
    backgroundColor: "#53B175",
    padding: 14,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 15,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
  },

  back: {
    fontSize: 14,
    color: "#333",
  },
});