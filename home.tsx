import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Home() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>

        {/* Logo */}
        <Image
          source={require('../assets/images/logo.jpg')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Title */}
        <Text style={styles.title}>STACKMATE</Text>
        <Text style={styles.subtitle}>Find Your Coding Partner</Text>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <LinearGradient
            colors={['#00FFFF', '#6A5ACD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.progressFill}
          />
        </View>

      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomBar}>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/search')}
        >
          <Ionicons name="search" size={24} color="#00FFFF" />
          <Text style={styles.navText}>Search</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/jobs')}
        >
          <Ionicons name="briefcase" size={24} color="#00FFFF" />
          <Text style={styles.navText}>Job Search</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/programmers')}
        >
          <Ionicons name="person" size={24} color="#00FFFF" />
          <Text style={styles.navText}>programmers Search </Text>
        </TouchableOpacity>
 <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/Profile')}
        >
          <Ionicons name="person" size={24} color="#00FFFF" />
          <Text style={styles.navText}>you</Text>
        </TouchableOpacity>
      </View>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: 220,
    height: 220,
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#00FFFF',
  },
  subtitle: {
    color: '#aaa',
    marginTop: 5,
    marginBottom: 40,
    fontSize: 14,
  },
  progressContainer: {
    width: '80%',
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    overflow: 'hidden',
  },
  progressFill: {
    width: '35%',
    height: '100%',
    borderRadius: 20,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 80,
    backgroundColor: 'rgba(0,0,0,0.8)',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderTopColor: '#00FFFF'
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    color: '#00FFFF',
    fontSize: 12,
    marginTop: 5,
  },
});