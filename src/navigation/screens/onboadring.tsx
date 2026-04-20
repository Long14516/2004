import {
  StyleSheet,
  View,
  ImageBackground,
  Text,
  TouchableOpacity
} from 'react-native';

export function Onboarding({ navigation }: any) {
  return (
    <ImageBackground
      source={require('../../assets/anh3.png')} // ảnh nền người giao hàng
      style={styles.container}
      resizeMode="cover"
    >
      {/* overlay tối */}
      <View style={styles.overlay} />

      {/* content */}
      <View style={styles.content}>
        
        <Text style={styles.icon}>🥕</Text>

        <Text style={styles.title}>
          Welcome{"\n"}to our store
        </Text>

        <Text style={styles.desc}>
          Ger your groceries in as fast as one hour
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.replace("Sign")}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)', // làm tối ảnh
  },

  content: {
    padding: 30,
    alignItems: 'center',
  },

  icon: {
    fontSize: 40,
    marginBottom: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },

  desc: {
    color: '#ddd',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#5DAA7B',
    width: '100%',
    padding: 18,
    borderRadius: 30,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});