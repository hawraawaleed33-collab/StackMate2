import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Search() {

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={styles.overlay}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >

          {/* Top Bar */}
          <View style={styles.topBar}>
            <TouchableOpacity style={styles.iconCircle}>
              <Ionicons name="menu" size={22} color="#fff" />
            </TouchableOpacity>

            <View style={styles.upgradeButton}>
              <Ionicons name="sparkles" size={16} color="#8A8DFF" />
              <Text style={styles.upgradeText}> Free upgrade</Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity style={styles.iconCircle}>
                <Ionicons name="person-add-outline" size={20} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconCircle}>
                <Ionicons name="ellipsis-horizontal" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Center */}
          <View style={styles.centerContent}>
            <Text style={styles.title}>What can I help with?</Text>

            <View style={styles.optionsRow}>
              <TouchableOpacity style={styles.optionBtn}>
                <Ionicons name="image-outline" size={20} color="#4CAF50" />
                <Text style={styles.optionText}> Create image</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.optionBtn}>
                <Ionicons name="code-slash-outline" size={20} color="#8A8DFF" />
                <Text style={styles.optionText}> Code</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.optionsRow}>
              <TouchableOpacity style={styles.optionBtn}>
                <Ionicons name="bar-chart-outline" size={20} color="#4FC3F7" />
                <Text style={styles.optionText}> Analyze data</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.optionBtn}>
                <Ionicons name="bulb-outline" size={20} color="#FFD54F" />
                <Text style={styles.optionText}> Make a plan</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Bottom Input */}
          <View style={styles.bottomInputContainer}>
            <TouchableOpacity>
              <Ionicons name="add" size={24} color="#fff" />
            </TouchableOpacity>

            <TextInput
              placeholder="Ask StackMate..."
              placeholderTextColor="#aaa"
              style={styles.input}
            />

            <TouchableOpacity>
              <Ionicons name="mic-outline" size={22} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.voiceCircle}>
              <Ionicons name="pulse" size={20} color="#000" />
            </TouchableOpacity>
          </View>

        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    paddingTop: 50,
    paddingHorizontal: 15,
    justifyContent: 'space-between'
  },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: '#1e1e1e',
    justifyContent: 'center',
    alignItems: 'center'
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20
  },

  upgradeText: {
    color: '#ccc',
    fontSize: 14
  },

  centerContent: {
    alignItems: 'center'
  },

  title: {
    color: '#fff',
    fontSize: 24,
    marginBottom: 30,
    textAlign: 'center'
  },

  optionsRow: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 10
  },

  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 25
  },

  optionText: {
    color: '#ccc',
    fontSize: 14
  },

  bottomInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginBottom: 20
  },

  input: {
    flex: 1,
    color: '#fff',
    marginHorizontal: 10
  },

  voiceCircle: {
    backgroundColor: '#fff',
    width: 35,
    height: 35,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5
  }
});