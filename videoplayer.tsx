import React, { useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, Share } from "react-native";
import { Video } from "expo-av";
import * as FileSystem from "expo-file-system";
import { useLocalSearchParams, useRouter } from "expo-router";

// استيراد الفيديو من مجلد المشروع
import hm6 from "../assets/images/hm6.mp4";

export default function VideoPlayer() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const title = params?.title as string || "شرح انواع الشبكات";
  const avatar = params?.avatar as string; // رابط الصورة
  const name = params?.name as string; // اسم المبرمج

  const videoRef = useRef<Video>(null);

  // مشاركة الفيديو
  const shareVideo = async () => {
    await Share.share({ message: "هذا رابط الفيديو: " + title });
  };

  // تنزيل الفيديو
  const downloadVideo = async () => {
    const fileUri = FileSystem.documentDirectory + "hm6.mp4";
    await FileSystem.copyAsync({ from: hm6, to: fileUri });
    alert("Video downloaded");
  };

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={hm6} // الفيديو من assets
        useNativeControls // يعطي play/pause/fullscreen
        resizeMode="contain"
        shouldPlay
        style={styles.video}
      />

      <View style={styles.row}>
        {avatar && <Image source={{ uri: avatar }} style={styles.avatar} />}
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.channel}>{name}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.txt}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.txt}>Dislike</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={shareVideo}>
          <Text style={styles.txt}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={downloadVideo}>
          <Text style={styles.txt}>Download</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  video: {
    width: "100%",
    height: 250,
    backgroundColor: "#000",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    margin: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  channel: {
    color: "#777",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  btn: {
    backgroundColor: "#2d4f6c",
    padding: 10,
    borderRadius: 8,
  },
  txt: {
    color: "#fff",
  },
});