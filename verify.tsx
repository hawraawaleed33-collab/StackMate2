import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function Verify() {
  const router = useRouter();
  const [code, setCode] = useState('');

  const handleVerify = () => {
    if (!code.trim()) {
      Alert.alert('Error', 'Please enter verification code');
      return;
    }

    router.replace('/reset');
  };

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.card}>

          <Text style={styles.title}>Verification Code</Text>

          <Text style={styles.subtitle}>
            Enter the 6-digit code sent to your email.
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter Code"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={code}
            onChangeText={setCode}
            maxLength={6}
          />

          <TouchableOpacity onPress={handleVerify}>
            <LinearGradient
              colors={['#6A5ACD', '#00FFFF']}
              style={styles.button}
            >
              <Text style={styles.buttonText}>VERIFY</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={{ marginTop: 20 }}
            onPress={() => router.back()}
          >
            <Text style={styles.back}>Back</Text>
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
    fontSize: 30,
    fontWeight: 'bold',
    color: '#00FFFF',
    textAlign: 'center',
    marginBottom: 15
  },
  subtitle: {
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 25
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#00FFFF',
    borderRadius: 30,
    paddingVertical: 15,
    paddingHorizontal: 20,
    color: '#fff',
    marginBottom: 25,
    textAlign: 'center',
    fontSize: 18,
    letterSpacing: 6
  },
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
  back: {
    color: '#00FFFF',
    textAlign: 'center'
  }
});