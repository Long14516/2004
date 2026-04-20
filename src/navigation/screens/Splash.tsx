import { StyleSheet, View, Image } from 'react-native';
import { useEffect } from 'react';
import { getUser } from '../../service/storage';

export function Splash({ navigation }: any) {

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const user = await getUser(); // 👈 lấy user

        setTimeout(() => {
          if (user) {
            navigation.replace("Profile"); // 👉 đã login
          } else {
            navigation.replace("Onboard"); // 👉 chưa login
            // hoặc "Onboard" nếu bạn muốn
          }
        }, 2000); // giảm xuống 2s cho nhanh

      } catch (e) {
        console.log(e);
        navigation.replace("Log");
      }
    };

    checkLogin();
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/anh2.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5DAA7B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 270,
    height: 70,
  },
});