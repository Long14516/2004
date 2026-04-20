import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet  } from "react-native";
import { getOrders } from "../../service/storage";
import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity } from "react-native";
export default function TrackOrder() {
  const [orders, setOrders] = useState<any[]>([]);
const navigation = useNavigation();
  useEffect(() => {
    const load = async () => {
      try {
        const data = await getOrders();
        setOrders(Array.isArray(data) ? data : []);
      } catch (e) {
        console.log("Lỗi getOrders:", e);
      }
    };
    load();
  }, []);

  const renderItem = ({ item }: any) => {
    // ✅ chống crash toàn bộ
    const items = Array.isArray(item.items) ? item.items : [];
    const total = typeof item.total === "number" ? item.total : 0;

    return (
      <View style={styles.card}>
        <Text style={styles.id}>🧾 Order ID: {item.id ?? "N/A"}</Text>
        <Text style={styles.date}>🕒 {item.date ?? ""}</Text>

        {items.map((p: any, index: number) => (
          <Text key={index}>
            • {p?.name ?? "Unknown"} x{p?.qty ?? 0}
          </Text>
        ))}

        <Text style={styles.total}>
          💰 ${total.toFixed(2)}
        </Text>

        <Text style={styles.status}>
          🚚 Status: Processing...
        </Text>
      </View>
    );
  };

return (
  <View style={styles.container}>

    <Text style={styles.title}>Track Your Orders</Text>

    {/* LIST */}
    <View style={{ flex: 1 }}>
      <FlatList
        data={orders}
        keyExtractor={(item, index) =>
          item?.id ? item.id.toString() : index.toString()
        }
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 50 }}>
            Chưa có đơn hàng 📦
          </Text>
        }
      />
    </View>

    {/* BUTTON DƯỚI */}
    <TouchableOpacity
      style={styles.button}
      onPress={() => navigation.navigate("Profile" as never)}
    >
      <Text style={styles.buttonText}>⬅ Back to Home</Text>
    </TouchableOpacity>

  </View>
);
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff",
    marginTop:30,
   },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },

  card: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#f3f3f3",
    marginBottom: 15,
  },

  id: { fontWeight: "bold", marginBottom: 5 },
  date: { fontSize: 12, color: "gray" },

  total: {
    marginTop: 10,
    fontWeight: "bold",
    color: "#53B175",
  },
button: {
  marginTop: 20,
  backgroundColor: "#53B175",
  padding: 14,
  borderRadius: 25,
  alignItems: "center",
},

buttonText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "600",
},
  status: {
    marginTop: 5,
    color: "orange",
    fontWeight: "500",
  },
});