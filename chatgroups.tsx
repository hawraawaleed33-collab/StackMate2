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

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Groups(){

const router = useRouter();

/* مجموعات مؤقتة */

const groups = [
{ id:"1", name:"React Developers", message:"New project coming", time:"18:00" },
{ id:"2", name:"AI Engineers", message:"AI meeting tomorrow", time:"18:10" },
{ id:"3", name:"Cyber Security", message:"Security update", time:"18:20" },
{ id:"4", name:"Python Team", message:"New library released", time:"18:30" },
{ id:"5", name:"Frontend Masters", message:"UI design ideas", time:"18:40" }
];

return(

<ImageBackground
source={require("../assets/images/hnd.jpg")}
style={styles.bg}
>

<View style={styles.container}>

{/* Header */}

<View style={styles.header}>

<Text style={styles.title}>Groups</Text>

<Ionicons name="ellipsis-vertical" size={24} color="#00FFFF"/>

</View>


{/* Search */}

<View style={styles.searchBox}>

<Ionicons name="search" size={20} color="#aaa"/>

<TextInput
placeholder="Search Groups..."
placeholderTextColor="#aaa"
style={styles.searchInput}
/>

</View>


{/* Groups List */}

<FlatList
data={groups}
keyExtractor={(item)=>item.id}

renderItem={({item})=>(

<TouchableOpacity
style={styles.groupItem}
onPress={()=>router.push("/chatScreen")}
>

<View style={styles.avatar}/>

<View style={styles.groupInfo}>

<Text style={styles.name}>{item.name}</Text>

<Text style={styles.message}>{item.message}</Text>

</View>

<Text style={styles.time}>{item.time}</Text>

</TouchableOpacity>

)}

/>

</View>


{/* Bottom Navigation */}

<View style={styles.bottomNav}>

<TouchableOpacity
style={styles.navItem}
onPress={()=>router.push("/chatbot")}
>

<Ionicons name="chatbubble" size={26} color="#00FFFF"/>
<Text style={styles.navText}>Chats</Text>

</TouchableOpacity>


<TouchableOpacity style={styles.navItem}>

<Ionicons name="people" size={26} color="#00FFFF"/>
<Text style={styles.navText}>Groups</Text>

</TouchableOpacity>

</View>

</ImageBackground>

);

}

const styles = StyleSheet.create({

bg:{
flex:1
},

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

groupItem:{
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

groupInfo:{
flex:1
},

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

navItem:{
alignItems:"center"
},

navText:{
color:"#00FFFF",
fontSize:12
}

});