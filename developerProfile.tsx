import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Animated
} from 'react-native';

import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function DeveloperProfile() {

  const router = useRouter();
  const params = useLocalSearchParams();
  const id = params?.id as string;

  const [developer, setDeveloper] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);
  const [shorts, setShorts] = useState<any[]>([]);
  const [followed, setFollowed] = useState(false);

  const fade = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true
    }).start();
  }, []);

  // جلب بيانات المبرمج
  useEffect(() => {

    fetch(`http://192.168.0.124:8001/developers/${id}`)
      .then((res) => res.json())
      .then((data) => setDeveloper(data))
      .catch((err) => console.log(err));

  }, [id]);

  // جلب المشاريع والفيديوهات والشورتات
  useEffect(() => {

    if (developer && developer.id) {

      fetch(`http://192.168.0.124:8001/developers/${developer.id}/projects`)
        .then((res) => res.json())
        .then((data) => setProjects(data))
        .catch((err) => console.log(err));

      fetch(`http://192.168.0.124:8001/developers/${developer.id}/videos`)
        .then((res) => res.json())
        .then((data) => setVideos(data))
        .catch((err) => console.log(err));

      fetch(`http://192.168.0.124:8001/developers/${developer.id}/shorts`)
        .then((res) => res.json())
        .then((data) => setShorts(data))
        .catch((err) => console.log(err));

    }

  }, [developer]);

  return (

    <ImageBackground
      source={require("../assets/images/hnd.jpg")}
      style={styles.bg}
    >

      <Animated.ScrollView style={{ opacity: fade }}>

        <View style={styles.container}>

          <TouchableOpacity
            style={styles.back}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={26} color="#00FFFF"/>
          </TouchableOpacity>

          <View style={styles.avatar}>
            {developer?.avatar ? (
              <ImageBackground
                source={{ uri: developer.avatar }}
                style={{ width: 110, height: 110 }}
                imageStyle={{ borderRadius: 60 }}
              />
            ) : (
              <Ionicons name="person" size={55} color="#00FFFF"/>
            )}
          </View>

          <Text style={styles.name}>{developer?.name}</Text>
          <Text style={styles.job}>{developer?.job}</Text>

          <View style={styles.row}>

            <View style={styles.infoItem}>
              <Ionicons name="location-outline" size={18} color="#00FFFF"/>
              <Text style={styles.infoText}>{developer?.location}</Text>
            </View>

            <View style={styles.infoItem}>
              <Feather name="clock" size={18} color="#00FFFF"/>
              <Text style={styles.infoText}>{developer?.experience}</Text>
            </View>

          </View>

          <View style={styles.section}>
            <View style={styles.titleRow}>
              <Ionicons name="briefcase-outline" size={20} color="#00FFFF"/>
              <Text style={styles.sectionTitle}>Job</Text>
            </View>

            <Text style={styles.sectionText}>
              {developer?.job}
            </Text>
          </View>

          <View style={styles.section}>
            <View style={styles.titleRow}>
              <Ionicons name="bulb-outline" size={20} color="#00FFFF"/>
              <Text style={styles.sectionTitle}>Skills</Text>
            </View>

            <Text style={styles.sectionText}>
              {developer?.skills}
            </Text>
          </View><View style={styles.section}>
            <View style={styles.titleRow}>
              <MaterialIcons name="memory" size={20} color="#00FFFF"/>
              <Text style={styles.sectionTitle}>Technologies</Text>
            </View>

            <Text style={styles.sectionText}>
              {developer?.technologies}
            </Text>
          </View>

          <View style={styles.section}>
            <View style={styles.titleRow}>
              <Feather name="link" size={20} color="#00FFFF"/>
              <Text style={styles.sectionTitle}>Portfolio</Text>
            </View>

            <Text style={styles.link}>
              {developer?.portfolio}
            </Text>
          </View>

          <View style={styles.stats}>

            <View style={styles.stat}>
              <Text style={styles.number}>
                {developer?.followers_count}
              </Text>

              <Text style={styles.label}>
                Followers
              </Text>
            </View>

          </View>

          <View style={styles.buttons}>

            <TouchableOpacity
              style={styles.followBtn}
              onPress={() => setFollowed(!followed)}
            >
              <Text style={styles.btnText}>
                {followed ? "Following" : "Follow"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.msgBtn}
              onPress={() => router.push("/chatbot")}
            >
              <Ionicons name="chatbubble-outline" size={18} color="#00FFFF"/>
              <Text style={styles.msgText}>Message</Text>
            </TouchableOpacity>

          </View>

          {/* التبويبات */}

          <View style={styles.tabs}>

            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => router.push(`/developerProjects?id=${developer?.id}`)}
            >
              <Ionicons name="folder-outline" size={22} color="#00FFFF"/>
              <Text style={styles.tabText}>
                Projects ({projects.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => router.push(`/developerVideos?id=${developer?.id}`)}
            >
              <Ionicons name="videocam-outline" size={22} color="#00FFFF"/>
              <Text style={styles.tabText}>
                Videos ({videos.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => router.push(`/developerShorts?id=${developer?.id}`)}
            >
              <Ionicons name="flash-outline" size={22} color="#00FFFF"/>
              <Text style={styles.tabText}>
                Shorts ({shorts.length})
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </Animated.ScrollView>

    </ImageBackground>

  );
}

const styles = StyleSheet.create({

  bg:{ flex:1 },

  container:{
    paddingTop:70,
    paddingHorizontal:25
  },

  back:{
    position:"absolute",
    left:20,
    top:60
  },

  avatar:{
    alignSelf:"center",
    width:110,
    height:110,
    borderRadius:60,
    borderWidth:2,
    borderColor:"#00FFFF",
    justifyContent:"center",
    alignItems:"center",
    marginBottom:15
  },

  name:{
    color:"#00FFFF",
    fontSize:24,
    textAlign:"center",
    fontWeight:"bold"
  },

  job:{
    color:"#fff",
    textAlign:"center",
    marginBottom:10
  },

  row:{
    flexDirection:"row",
    justifyContent:"center",
    marginBottom:10
  },

  infoItem:{
    flexDirection:"row",
    alignItems:"center",
    marginHorizontal:10
  },

  infoText:{
    color:"#ccc",
    marginLeft:5
  },

  section:{ marginTop:18 },

  titleRow:{
    flexDirection:"row",
    alignItems:"center"
  },

  sectionTitle:{
    color:"#00FFFF",
    fontSize:16,
    marginLeft:6
  },

  sectionText:{
    color:"#ddd",
    marginTop:5
  },

  link:{
    color:"#00FFFF",
    marginTop:5
  },stats:{
    flexDirection:"row",
    justifyContent:"center",
    marginTop:25
  },

  stat:{
    alignItems:"center",
    marginHorizontal:30
  },

  number:{
    color:"#fff",
    fontSize:18,
    fontWeight:"bold"
  },

  label:{
    color:"#aaa"
  },

  buttons:{
    flexDirection:"row",
    justifyContent:"center",
    marginTop:20
  },

  followBtn:{
    backgroundColor:"#00FFFF",
    paddingVertical:10,
    paddingHorizontal:30,
    borderRadius:10,
    marginRight:10
  },

  msgBtn:{
    flexDirection:"row",
    alignItems:"center",
    borderWidth:1,
    borderColor:"#00FFFF",
    paddingVertical:10,
    paddingHorizontal:25,
    borderRadius:10
  },

  btnText:{
    color:"#000",
    fontWeight:"bold"
  },

  msgText:{
    color:"#00FFFF",
    marginLeft:6
  },

  tabs:{
    flexDirection:"row",
    justifyContent:"space-around",
    marginTop:40,
    borderTopWidth:1,
    borderColor:"#222",
    paddingTop:15
  },

  tabItem:{
    alignItems:"center"
  },

  tabText:{
    color:"#00FFFF",
    marginTop:4
  }

});