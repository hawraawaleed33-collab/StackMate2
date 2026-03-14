import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  FlatList,
  TouchableOpacity,
} from 'react-native';

export default function StackMate() {
  const chats = [
    { id: '1', name: 'Ali Ahmed', lastMessage: 'Hello 👋' },
  ];

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>StackMate</Text>

        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.chatCard}>
              <Text style={styles.chatName}>{item.name}</Text>
              <Text style={styles.chatMsg}>{item.lastMessage}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },

  overlay: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 22,
    color: '#00FFFF',
    fontWeight: 'bold',
    marginBottom: 20,
  },

  chatCard: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },

  chatName: {
    color: '#00FFFF',
    fontWeight: 'bold',
  },

  chatMsg: {
    color: '#ccc',
    marginTop: 5,
  },
});