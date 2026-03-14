import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Image,
  ActivityIndicator
} from 'react-native';
import { useRouter } from 'expo-router';

interface Programmer {
  id: string;
  name: string;
  skill: string;
  bio: string;
  avatar: string;
  followers_count: number;
}

export default function ProgrammersSearch() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<Programmer[]>([]);
  const [loading, setLoading] = useState(false);

  const API_URL = "http://192.168.0.124:8001";

  const fetchDevelopers = async (query = '') => {
    setLoading(true);
    try {
      const url = query ?`${API_URL}/developers/search?q=${query}` : `${API_URL}/developers`;
      const response = await fetch(url);
      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error(err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevelopers();
  }, []);

  const handleSearch = (text: string) => {
    setSearch(text);
    fetchDevelopers(text);
  };

  const renderItem = ({ item }: { item: Programmer }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => router.push(`/developerProfile?id=${item.id}`)}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Image
          source={{ uri: item.avatar || 'https://via.placeholder.com/60' }}
          style={styles.avatar}
        />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.skills}>{item.skill}</Text>
          <Text style={styles.bio}>{item.bio}</Text>
          <Text style={styles.followers}>Followers: {item.followers_count}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search Developers..."
          placeholderTextColor="#aaa"
          value={search}
          onChangeText={handleSearch}
        />
        {loading ? (
          <ActivityIndicator size="large" color="#00FFFF" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={results}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            style={styles.list}
            ListEmptyComponent={
              search.length > 0 ? (
                <Text style={{ color: '#aaa', marginTop: 20 }}>No developers found</Text>
              ) : null
            }
          />
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, padding: 20, paddingTop: 60 },
  searchInput: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: '#fff',
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#00FFFF',
    marginBottom: 20,
  },
  list: { flex: 1 },
  item: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  name: { color: '#00FFFF', fontWeight: 'bold', fontSize: 16 },
  skills: { color: '#aaa', marginTop: 5 },
  bio: { color: '#ccc', marginTop: 5 },
  followers: { color: '#00FFFF', marginTop: 5 },
  avatar: { width: 60, height: 60, borderRadius: 30 },
});