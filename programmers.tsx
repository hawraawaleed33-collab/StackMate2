import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, FlatList, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface Developer {
  id: number;       // رقم المبرمج
  name: string;     // الاسم
  skill: string;    // المهارة
  avatar?: string;  // صورة (اختياري)
}

export default function Programmers() {
  const router = useRouter();
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://192.168.0.124:8001/search?query=') // ✅ استبدل IP باللاب توب
      .then(res => res.json())
      .then(data => {
        setDevelopers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const followDeveloper = (id: number) => {
    alert(`Follow request sent to developer ${id}`);
  };

  const renderDeveloper = ({ item }: { item: Developer }) => (
    <View style={styles.devCard}>
      <Image source={{ uri: item.avatar || 'https://via.placeholder.com/60' }} style={styles.avatar} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.skills}>{item.skill}</Text>
      </View>
      <TouchableOpacity style={styles.followBtn} onPress={() => followDeveloper(item.id)}>
        <Text style={{ color: '#fff' }}>Follow</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        {/* Search Bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => router.push('/programmersSearch')}
        >
          <Ionicons name="search" size={22} color="#00FFFF" />
          <Text style={styles.searchText}>Search</Text>
        </TouchableOpacity>

        {/* قائمة المبرمجين */}
        {loading ? (
          <ActivityIndicator size="large" color="#00FFFF" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={developers}
            keyExtractor={item => item.id.toString()}
            renderItem={renderDeveloper}
            contentContainerStyle={{ marginTop: 20, paddingBottom: 100 }}
          />
        )}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.replace('/programmers')}>
          <Ionicons name="home" size={24} color="#00FFFF" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/developerDetails')}>
          <Ionicons name="people" size={24} color="#00FFFF" />
          <Text style={styles.navText}>Developer Details</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/chatbot')}>
          <Ionicons name="chatbubble-ellipses" size={24} color="#00FFFF" />
          <Text style={styles.navText}>Chatbot</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, paddingTop: 80, paddingHorizontal: 20 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#00FFFF',
  },
  searchText: { color: '#aaa', marginLeft: 10, fontSize: 16 },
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
    borderTopColor: '#00FFFF',
  },
  navItem: { alignItems: 'center' },
  navText: { color: '#00FFFF', fontSize: 12, marginTop: 5 },
  devCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  avatar: { width: 60, height: 60, borderRadius: 30 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#00FFFF' },
  skills: { fontSize: 12, color: '#fff' },
  followBtn: {
    backgroundColor: '#6A5ACD',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
});