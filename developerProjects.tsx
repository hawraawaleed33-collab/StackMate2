import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Linking, ImageBackground, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function DeveloperProjects() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    fetch(`http://192.168.0.124:8001/developers/${id}/projects`)
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => console.error(err));
  }, [id]);

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.item} onPress={() => Linking.openURL(item.url)}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.desc}>{item.description}</Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground source={require('../assets/images/hnd.jpg')} style={styles.bg}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>Back to Developer</Text>
      </TouchableOpacity>

      {projects.length === 0 ? (
        <Text style={styles.noText}>No projects yet</Text>
      ) : (
        <FlatList
          data={projects}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 20 }}
        />
      )}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  backBtn: { padding: 15 },
  backText: { color: '#00FFFF', fontSize: 16 },
  noText: { color: '#00FFFF', fontSize: 20, textAlign: 'center', marginTop: 50 },
  item: { backgroundColor: 'rgba(0,0,0,0.5)', marginBottom: 15, padding: 15, borderRadius: 10 },
  title: { color: '#00FFFF', fontWeight: 'bold', fontSize: 16 },
  desc: { color: '#ccc', marginTop: 5 }
});