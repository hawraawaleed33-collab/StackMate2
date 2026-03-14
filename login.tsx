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
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Login() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>

        <Text style={styles.title}>Login</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#aaa"
          style={styles.input}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#aaa"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity onPress={() => router.push('/forgot')}>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={() => router.replace('/home')}
        >
          <LinearGradient
            colors={['#6A5ACD', '#00FFFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>LOG IN</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.orContainer}>
          <View style={styles.line} />
          <Text style={styles.or}>OR</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.socialContainer}>
          <TouchableOpacity
            style={styles.circle}
            onPress={() => router.replace('/home')}
          >
            <Ionicons name="logo-google" size={22} color="#00FFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.circle}
            onPress={() => router.replace('/home')}
          >
            <Ionicons name="logo-apple" size={22} color="#00FFFF" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => router.push('/signup')}>
          <Text style={styles.signup}>
            Do not have an account? <Text style={{ color: '#00FFFF' }}>Sign Up</Text>
          </Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    paddingHorizontal: 30
  },
  title: {
    fontSize: 40,
    color: '#00FFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#00FFFF',
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 20,
    color: '#fff',
    marginBottom: 15
  },
  forgot: {
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 25
  },
  buttonContainer: { marginBottom: 30 },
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
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25
  },
  line: { flex: 1, height: 1, backgroundColor: '#555' },
  or: { marginHorizontal: 10, color: '#aaa' },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25
  },
  circle: {
    borderWidth: 1.5,
    borderColor: '#00FFFF',
    borderRadius: 50,
    padding: 14
  },
  signup: { color: '#aaa', textAlign: 'center' }
});