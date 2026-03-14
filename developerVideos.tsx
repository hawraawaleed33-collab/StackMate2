import React, { useEffect, useState } from "react";
import {
View,
Text,
FlatList,
TouchableOpacity,
Image,
StyleSheet,
TextInput
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function DeveloperVideos(){

const router = useRouter();
const params = useLocalSearchParams();

const developerId = params?.id as string;
const avatar = params?.avatar as string;
const name = params?.name as string;

const [videos,setVideos] = useState<any[]>([]);
const [search,setSearch] = useState("");

useEffect(()=>{

fetch(`http://192.168.0.124:8001/developers/${developerId}/videos`)
.then(res=>res.json())
.then(data=>setVideos(data))
.catch(err=>console.log(err));

},[]);

const filteredVideos = videos.filter(v =>
v.title.toLowerCase().includes(search.toLowerCase())
);

const renderItem = ({item}: {item:any}) => (

<TouchableOpacity
style={styles.card}
onPress={()=>router.push({
pathname:"/videoplayer",
params:{
videoUrl:item.url,
title:item.title,
avatar:avatar,
name:name
}
})}
>

<Image
source={{uri:avatar}}
style={styles.thumbnail}
/>

<View style={styles.info}>

<Image
source={{uri:avatar}}
style={styles.avatar}
/>

<View>

<Text style={styles.title}>{item.title}</Text>
<Text style={styles.channel}>{name}</Text>

</View>

</View>

</TouchableOpacity>

);

return(

<View style={styles.container}>

<TextInput
placeholder="Search video"
placeholderTextColor="#aaa"
style={styles.search}
onChangeText={(t)=>setSearch(t)}
/>

<FlatList
data={filteredVideos}
renderItem={renderItem}
keyExtractor={(item)=>item.id}
/>

</View>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#081b1f",
padding:10
},

search:{
backgroundColor:"#111",
color:"#fff",
padding:10,
borderRadius:10,
marginBottom:10
},

card:{
marginBottom:20
},

thumbnail:{
width:"100%",
height:200,
borderRadius:12
},

info:{
flexDirection:"row",
marginTop:10,
alignItems:"center"
},

avatar:{
width:35,
height:35,
borderRadius:20,
marginRight:10
},

title:{
color:"#fff",
fontSize:16
},

channel:{
color:"#aaa"
}

});