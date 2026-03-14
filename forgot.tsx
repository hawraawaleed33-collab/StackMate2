import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function ForgotPassword() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.card}>

          <Text style={styles.title}>
            Forgot{"\n"}Password
          </Text>

          <Text style={styles.subtitle}>
            Enter your email or phone number to find your account.
          </Text>

          <TextInput
            placeholder="Email or Phone Number"
            placeholderTextColor="#aaa"
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={() => router.replace('/verify')}   // 👈 هذا التعديل
          >
            <LinearGradient
              colors={['#6A5ACD', '#00FFFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>NEXT</Text>
            </LinearGradient>
          </TouchableOpacity>

        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25
  },
  card: {
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.75)',
    borderRadius: 25,
    padding: 30,
  },
  title: {
    fontSize: 38,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#00FFFF',
  },
  subtitle: {
    fontSize: 13,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#00FFFF',
    borderRadius: 30,
    paddingVertical: 15,
    paddingHorizontal: 20,
    color: '#fff',
    marginBottom: 25
  },
  buttonContainer: { marginTop: 5 },
  button: {
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center'
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16
  },
});