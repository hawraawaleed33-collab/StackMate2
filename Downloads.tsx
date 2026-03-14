import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Downloads() {

const router = useRouter();

const goHome = () => router.push('/home');
const goShorts = () => router.push('/shorts');
const goAdd = () => router.push('/add');
const goSubscriptions = () => router.push('/subscriptions');
const goProfile = () => router.push('/Profile');

return(

<ImageBackground
source={require('../assets/images/hnd.jpg')}
style={styles.bg}
>

<View style={styles.header}>

<Text style={styles.title}>Downloads</Text>

<View style={styles.topIcons}>
<Ionicons name="search" size={24} color="#00FFFF"/>
<Ionicons name="settings-outline" size={24} color="#00FFFF"/>
<Ionicons name="ellipsis-vertical" size={24} color="#00FFFF"/>
</View>

</View>


<View style={styles.center}>

<Feather name="download-cloud" size={80} color="#00FFFF"/>

<Text style={styles.text}>
Videos you download will appear here
</Text>

<Text style={styles.recommend}>
Recommended downloads
</Text>

</View>


<View style={styles.bottomNav}>

<TouchableOpacity onPress={goHome} style={styles.navItem}>
<Ionicons name="home-outline" size={26} color="#00FFFF"/>
<Text style={styles.navText}>Home</Text>
</TouchableOpacity>

<TouchableOpacity onPress={goShorts} style={styles.navItem}>
<MaterialIcons name="flash-on" size={26} color="#00FFFF"/>
<Text style={styles.navText}>Shorts</Text>
</TouchableOpacity>

<TouchableOpacity onPress={goAdd} style={styles.navItem}>
<Ionicons name="add-circle-outline" size={30} color="#00FFFF"/>
<Text style={styles.navText}>Create</Text>
</TouchableOpacity>

<TouchableOpacity onPress={goSubscriptions} style={styles.navItem}>
<MaterialIcons name="subscriptions" size={26} color="#00FFFF"/>
<Text style={styles.navText}>Subscriptions</Text>
</TouchableOpacity>

<TouchableOpacity onPress={goProfile} style={styles.navItem}>
<Ionicons name="person-circle-outline" size={26} color="#00FFFF"/>
<Text style={styles.navText}>You</Text>
</TouchableOpacity>

</View>

</ImageBackground>

);
}

const styles = StyleSheet.create({

bg:{flex:1},

header:{
flexDirection:'row',
justifyContent:'space-between',
alignItems:'center',
paddingTop:60,
paddingHorizontal:20
},

title:{
color:'#00FFFF',
fontSize:24
},

topIcons:{
flexDirection:'row',
gap:15
},

center:{
flex:1,
justifyContent:'center',
alignItems:'center'
},

text:{
color:'#ccc',
marginTop:20
},

recommend:{
color:'#00FFFF',
marginTop:30,
fontSize:18
},

bottomNav:{
flexDirection:'row',
justifyContent:'space-around',
paddingVertical:12,
borderTopWidth:1,
borderColor:'#00FFFF'
},

navItem:{
alignItems:'center'
},

navText:{
color:'#00FFFF',
fontSize:12,
marginTop:4
}

});