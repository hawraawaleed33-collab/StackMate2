import React, { useState } from "react";
import {
View,
Text,
StyleSheet,
TextInput,
TouchableOpacity,
FlatList,
Image
} from "react-native";

import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";

export default function ChatScreen(){

const params = useLocalSearchParams();

const name = params.name || "User";

const [text,setText] = useState("");
const [messages,setMessages] = useState<any[]>([]);

const sendMessage = ()=>{

if(text.trim()=="") return;

setMessages([
...messages,
{ id:Date.now().toString(), text }
]);

setText("");

};

return(

<View style={styles.container}>

<View style={styles.header}>

<View style={styles.profile}>

<Image
source={{uri:"https://i.pravatar.cc/100"}}
style={styles.avatar}
/>

<Text style={styles.name}>{name}</Text>

</View>

<View style={styles.icons}>
<Ionicons name="call" size={22} color="#fff"/>
<MaterialIcons name="videocam" size={22} color="#fff"/>
</View>

</View>

<FlatList
data={messages}
keyExtractor={(item)=>item.id}
contentContainerStyle={{padding:15}}

renderItem={({item})=>(

<View style={styles.messageBox}>
<Text style={styles.messageText}>{item.text}</Text>
</View>

)}
/>

<View style={styles.inputArea}>

<TextInput
style={styles.input}
value={text}
onChangeText={setText}
placeholder="Message"
placeholderTextColor="#aaa"
/>

<TouchableOpacity onPress={sendMessage}>
<Ionicons name="send" size={26} color="#00FFFF"/>
</TouchableOpacity>

</View>

</View>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#000"
},

header:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
paddingTop:50,
paddingHorizontal:15,
paddingBottom:10,
backgroundColor:"#111"
},

profile:{
flexDirection:"row",
alignItems:"center"
},

avatar:{
width:35,
height:35,
borderRadius:20,
marginRight:10
},

name:{
color:"#fff",
fontSize:16,
fontWeight:"bold"
},

icons:{
flexDirection:"row",
gap:15
},

messageBox:{
backgroundColor:"#222",
padding:10,
borderRadius:10,
marginBottom:10,
alignSelf:"flex-start",
maxWidth:"70%"
},

messageText:{
color:"#fff"
},

inputArea:{
flexDirection:"row",
alignItems:"center",
padding:10,
borderTopWidth:1,
borderColor:"#333"
},

input:{
flex:1,
color:"#fff",
marginRight:10
}

});