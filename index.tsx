// app/index.tsx
import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  ImageBackground, 
  Image, 
  StyleSheet 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/login');
    }, 4000); // 4 ثواني

    return () => clearTimeout(timer);
  }, []);

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>

        <Image
          source={require('../assets/images/logo.jpg')}
          style={styles.logo}
        />

        <LinearGradient
          colors={['#6A5ACD', '#00FFFF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Text style={styles.title}>STACKMATE</Text>
        </LinearGradient>

        <Text style={styles.subtitle}>
          Search AI • Chat Bot • Job Search • Profile
        </Text>

        <View style={styles.line} />

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)', // سواد خفيف حتى تبين الخلفية
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 210,
    height: 210,
    resizeMode: 'contain',
    marginBottom: 25,
  },

  title: {
    fontSize: 38,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
    paddingHorizontal: 20,
  },

  subtitle: {
    fontSize: 15,
    color: '#B0BEC5',
    marginTop: 12,
    textAlign: 'center',
  },

  line: {
    width: 140,
    height: 3,
    borderRadius: 10,
    backgroundColor: '#00FFFF',
    marginTop: 25,
    opacity: 0.8,
  },
});