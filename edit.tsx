// app/edit.tsx

import { View, Text, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

export default function Edit() {
  const router = useRouter();

  const goHome = () => router.push('/home');
  const goShorts = () => router.push('/shorts');
  const goAdd = () => router.push('/add');
  const goSubscriptions = () => router.push('/subscriptions');
  const goProfile = () => router.push('/Profile');
  const goEditProfile = () => router.push('/editProfile');

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.bg}
    >

      {/* سهم رجوع */}
      <TouchableOpacity style={styles.backArrow} onPress={goProfile}>
        <Ionicons name="arrow-back" size={28} color="#00FFFF" />
      </TouchableOpacity>

      <View style={styles.container}>

        <View style={styles.avatarContainer}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={45} color="#00FFFF" />
          </View>
        </View>

        <Text style={styles.username}>Ali Al-Fayadh</Text>

        {/* ✨ زر Edit مع إضاءة */}
        <TouchableOpacity style={styles.editButton} onPress={goEditProfile}>
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>

      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={goHome} style={styles.navItem}>
          <Ionicons name="home-outline" size={26} color="#00FFFF" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={goShorts} style={styles.navItem}>
          <MaterialIcons name="flash-on" size={26} color="#00FFFF" />
          <Text style={styles.navText}>Shorts</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={goAdd} style={styles.navItem}>
          <Ionicons name="add-circle-outline" size={30} color="#00FFFF" />
          <Text style={styles.navText}>Create</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={goSubscriptions} style={styles.navItem}>
          <MaterialIcons name="subscriptions" size={26} color="#00FFFF" />
          <Text style={styles.navText}>Subscriptions</Text>
        </TouchableOpacity>

        {/* 👇 أيقونة دائرية بدال النجمة */}
        <TouchableOpacity onPress={goProfile} style={styles.navItem}>
          <Ionicons name="ellipse-outline" size={26} color="#00FFFF" />
          <Text style={styles.navText}>You</Text>
        </TouchableOpacity>

      </View>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },

  backArrow: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },

  container: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 90,
  },

  avatarContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },

  avatarCircle: {
    width: 85,
    height: 85,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#00FFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  username: {
    fontSize: 22,
    color: '#00FFFF',
    textAlign: 'center',
    marginBottom: 40,
  },

  /* ✨ تأثير الإضاءة */
  editButton: {
    borderWidth: 1,
    borderColor: '#00FFFF',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#00FFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 15,
    elevation: 15,
  },

  editText: {
    color: '#00FFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: '#00FFFF',
  },

  navItem: { alignItems: 'center' },

  navText: {
    color: '#00FFFF',
    fontSize: 12,
    marginTop: 4,
  },
});