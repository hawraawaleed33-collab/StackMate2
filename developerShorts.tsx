import React, { useState, useEffect } from 'react';
import { View, Text, ImageBackground, StyleSheet, FlatList, TouchableOpacity, Linking } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function DeveloperShorts() {
  const { id } = useLocalSearchParams();
  const [shorts, setShorts] = useState([]);

  useEffect(() => {
    fetch(`http://192.168.0.124:8001/developers/${id}/shorts`)
      .then(res => res.json())
      .then(data => setShorts(data))
      .catch(err => console.error(err));
  }, [id]);

  if (shorts.length === 0) {
    return (
      <ImageBackground source={require('../assets/images/hnd.jpg')} style={styles.bg}>
        <Text style={styles.text}>No shorts yet</Text>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground source={require('../assets/images/hnd.jpg')} style={styles.bg}>
      <FlatList
        data={shorts}
        keyExtractor={`(item) => item.id`}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => Linking.openURL(`item.url`)}
          >
            <Text style={styles.title}>{`item.title`}</Text>
          </TouchableOpacity>
        )}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, padding: 20 },
  text: { color: '#00FFFF', fontSize: 20, textAlign: 'center', marginTop: 50 },
  item: { padding: 15, marginVertical: 8, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 10 },
  title: { color: '#00FFFF', fontSize: 16 },
});