import React from "react";
import {
View,
Text,
StyleSheet,
TextInput,
TouchableOpacity,
FlatList,
ImageBackground
} from "react-native";

import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ChatBot() {

const router = useRouter();

const chats = [
{ id:"1", name:"Ali", message:"Hello", time:"18:00" },
{ id:"2", name:"Hassan", message:"How are you?", time:"18:02" },
{ id:"3", name:"Sara", message:"Welcome", time:"18:04" },
{ id:"4", name:"Omar", message:"New update", time:"18:06" }
];

return(

<ImageBackground
source={require("../assets/images/hnd.jpg")}
style={styles.bg}
>

<View style={styles.container}>

<View style={styles.header}>

<Text style={styles.title}>StakMateApp</Text>

<View style={styles.headerIcons}>
<Ionicons name="camera-outline" size={24} color="#00FFFF"/>
<Ionicons name="ellipsis-vertical" size={24} color="#00FFFF"/>
</View>

</View>

<View style={styles.searchBox}>
<Ionicons name="search" size={20} color="#aaa"/>

<TextInput
placeholder="Search"
placeholderTextColor="#aaa"
style={styles.searchInput}
/>
</View>

<FlatList
data={chats}
keyExtractor={(item)=>item.id}

renderItem={({item})=>(

<TouchableOpacity
style={styles.chatItem}
onPress={()=>router.push({
pathname:"/chatScreen",
params:{ name:item.name }
})}
>

<View style={styles.avatar}/>

<View style={styles.chatInfo}>

<Text style={styles.name}>{item.name}</Text>

<Text style={styles.message}>{item.message}</Text>

</View>

<Text style={styles.time}>{item.time}</Text>

</TouchableOpacity>

)}

/>

</View>

<View style={styles.bottomNav}>

<TouchableOpacity style={styles.navItem}>
<Ionicons name="chatbubble" size={26} color="#00FFFF"/>
<Text style={styles.navText}>Chats</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.navItem}
onPress={()=>router.push("/chatgroups")}
>
<MaterialIcons name="groups" size={26} color="#00FFFF"/>
<Text style={styles.navText}>Groups</Text>
</TouchableOpacity>

</View>

</ImageBackground>

);

}

const styles = StyleSheet.create({

bg:{flex:1},

container:{
flex:1,
paddingTop:60,
paddingHorizontal:15
},

header:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginBottom:20
},

title:{
color:"#fff",
fontSize:24,
fontWeight:"bold"
},

headerIcons:{
flexDirection:"row",
gap:15
},

searchBox:{
flexDirection:"row",
alignItems:"center",
backgroundColor:"rgba(0,0,0,0.6)",
borderRadius:25,
borderWidth:1,
borderColor:"#00FFFF",
paddingHorizontal:15,
marginBottom:20
},

searchInput:{
flex:1,
color:"#fff",
padding:10
},

chatItem:{
flexDirection:"row",
alignItems:"center",
backgroundColor:"rgba(0,0,0,0.5)",
padding:15,
borderRadius:15,
marginBottom:10
},

avatar:{
width:45,
height:45,
borderRadius:25,
backgroundColor:"#444",
marginRight:10
},

chatInfo:{flex:1},

name:{
color:"#fff",
fontWeight:"bold",
fontSize:16
},

message:{
color:"#aaa",
marginTop:2
},

time:{
color:"#00FFFF"
},

bottomNav:{
flexDirection:"row",
justifyContent:"space-around",
paddingVertical:15,
borderTopWidth:1,
borderColor:"#00FFFF"
},

navItem:{alignItems:"center"},

navText:{color:"#00FFFF",fontSize:12}

});