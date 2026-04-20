import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { logout } from "../../service/storage";
const menu = [
  { icon: "shopping-cart", label: "Orders" },
  { icon: "idcard", label: "My Details" },
  { icon: "heat-map", label: "Delivery Address" },
  { icon: "credit-card", label: "Payment Methods" },
  { icon: "tags", label: "Promo Code" },
  { icon: "bell", label: "Notifications" },
  { icon: "help", label: "Help" },
  { icon: "information", label: "About" },
];

export default function Account({navigation}: any) {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={require("../../assets/Apple1.png")}
            style={styles.avatar}
          />

          <View style={{ marginLeft: 15 }}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>Afsar Hossen</Text>
              <Feather name="edit-2" size={16} color="#53B175" />
            </View>
            <Text style={styles.email}>imshuvo97@gmail.com</Text>
          </View>
        </View>

        {/* MENU */}
        <View style={styles.menu}>
          {menu.map((item, index) => (
            <TouchableOpacity key={index} style={styles.item}>
              <View style={styles.left}>
                <AntDesign name={item.icon as any} size={20} color="#333" />
                <Text style={styles.label}>{item.label}</Text>
              </View>
              <AntDesign name="right" size={16} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logout}
onPress={async () => {
  await logout();
 (navigation as any).reset({
    index: 0,
    routes: [{ name: "Log" }],
  });
}}>
          <MaterialIcons name="logout" size={20} color="#53B175" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 0.5,
    borderColor: "#eee",
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  email: {
    fontSize: 13,
    color: "#777",
  },

  menu: {
    paddingHorizontal: 15,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 18,
    borderBottomWidth: 0.5,
    borderColor: "#eee",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  label: {
    fontSize: 15,
  },

  logout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    margin: 20,
    padding: 15,
    borderRadius: 15,
    backgroundColor: "#f2f2f2",
    gap: 10,
  },

  logoutText: {
    color: "#53B175",
    fontWeight: "600",
  },
});