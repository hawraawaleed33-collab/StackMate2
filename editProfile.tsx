// app/editProfile.tsx

import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Switch,
  TextInput,
  ScrollView,
  Image
} from 'react-native';

import { useRouter } from 'expo-router';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';

export default function EditProfile() {
  const router = useRouter();

  const goHome = () => router.push('/home');
  const goShorts = () => router.push('/shorts');
  const goAdd = () => router.push('/add');
  const goSubscriptions = () => router.push('/subscriptions');
  const goProfile = () => router.push('/Profile');
  const goBack = () => router.back();

  const [community, setCommunity] = useState(true);
  const [privacy, setPrivacy] = useState(true);

  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string | null>(null);

  // 🔥 اختيار صورة من المعرض
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("نحتاج صلاحية للوصول للصور");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.bg}
    >

      {/* سهم رجوع */}
      <TouchableOpacity style={styles.backArrow} onPress={goBack}>
        <Ionicons name="arrow-back" size={28} color="#00FFFF" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>

        <View style={styles.container}>

          {/* البانر */}
          <View style={styles.banner}>
            <TouchableOpacity style={styles.cameraIcon} onPress={pickImage}>
              <Feather name="camera" size={22} color="#00FFFF" />
            </TouchableOpacity>

            <TouchableOpacity onPress={pickImage}>
              {image ? (
                <Image source={{ uri: image }} style={styles.profileCircle} />
              ) : (
                <View style={styles.profileCircle} />
              )}
            </TouchableOpacity>
          </View>

          {/* الحقول */}
          <View style={styles.box}>
            {renderInput("Name", name, setName)}
            {renderInput("Handle", handle, setHandle)}
            {renderInput("Channel URL", url, setUrl)}
            {renderInput("Description", description, setDescription, true)}
          </View>

          {/* My Community */}
          <View style={styles.switchRow}>
            <Text style={styles.switchText}>My Community</Text>
            <Switch
              value={community}
              onValueChange={setCommunity}
              trackColor={{ false: "#333", true: "#00FFFF" }}
              thumbColor="#000"
            />
          </View>

          {/* Privacy */}
          <View style={styles.switchRow}>
            <View>
              <Text style={styles.switchText}>Privacy</Text>
              <Text style={styles.subText}>
                Keep all my subscriptions private
              </Text>
            </View>
            <Switch
              value={privacy}
              onValueChange={setPrivacy}
              trackColor={{ false: "#333", true: "#00FFFF" }}
              thumbColor="#000"
            />
          </View>

        </View>
      </ScrollView>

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

        <TouchableOpacity onPress={goProfile} style={styles.navItem}>
          <Ionicons name="person-circle-outline" size={26} color="#00FFFF" />
          <Text style={styles.navText}>You</Text>
        </TouchableOpacity>
      </View>

    </ImageBackground>
  );
}

function renderInput(
  placeholder: string,
  value: string,
  setValue: (text: string) => void,
  multiline = false
) {
  return (
    <View style={styles.inputRow}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#888"
        value={value}
        onChangeText={setValue}
        style={[styles.input, multiline && { height: 80 }]}
        multiline={multiline}
      />
      <Feather name="edit-2" size={18} color="#00FFFF" />
    </View>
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
    paddingHorizontal: 20,
    paddingTop: 90,
  },

  banner: {
    height: 120,
    borderWidth: 1,
    borderColor: '#00FFFF',
    borderRadius: 12,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00FFFF',
    shadowOpacity: 1,
    shadowRadius: 15,
    elevation: 15,
  },

  cameraIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 5,
  },

  profileCircle: {
    width: 80,
    height: 80,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#00FFFF',
  },

  box: {
    borderWidth: 1,
    borderColor: '#00FFFF',
    borderRadius: 10,
    marginBottom: 20,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 0.5,
    borderColor: '#00FFFF',
  },

  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    marginRight: 10,
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },

  switchText: {
    color: '#fff',
    fontSize: 18,
  },

  subText: {
    color: '#aaa',
    fontSize: 13,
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