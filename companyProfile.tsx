import { View, Text, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';

export default function CompanyProfile() {

  const router = useRouter();

  const goHome = () => router.push('/home');
  const goJobs = () => router.push('/jobs');
  const goAddJob = () => router.push('/addjob');
  const goDevelopers = () => router.push('/programmersSearch');
  const goEditCompany = () => router.push('/editCompany');

  return (

<ImageBackground
 source={require('../assets/images/hnd.jpg')}
 style={styles.bg}
>

<View style={styles.container}>

{/* صورة الشركة */}
<TouchableOpacity style={styles.avatarContainer} onPress={goEditCompany}>
<View style={styles.avatarCircle}>
<Ionicons name="business" size={45} color="#00FFFF" />
</View>
</TouchableOpacity>

{/* اسم الشركة */}
<Text style={styles.username}>Tech Company</Text>

{/* الخيارات */}
<View style={styles.options}>

<TouchableOpacity style={styles.option}>
<Ionicons name="notifications-outline" size={24} color="#00FFFF" />
<Text style={styles.optionText}>Notifications</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.option}>
<Feather name="briefcase" size={24} color="#00FFFF" />
<Text style={styles.optionText}>Posted Jobs</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.option}>
<MaterialIcons name="groups" size={24} color="#00FFFF" />
<Text style={styles.optionText}>Developers</Text>
</TouchableOpacity>

</View>

<View style={styles.divider} />

{/* الوظائف */}
<TouchableOpacity style={styles.videosRow}>
<Text style={styles.myVideosText}>Company Jobs</Text>
<Text style={styles.viewAllText}>View All</Text>
</TouchableOpacity>

</View>


{/* Bottom Navigation */}

<View style={styles.bottomNav}>

<TouchableOpacity onPress={goHome} style={styles.navItem}>
<Ionicons name="home-outline" size={26} color="#00FFFF" />
<Text style={styles.navText}>Home</Text>
</TouchableOpacity>

<TouchableOpacity onPress={goJobs} style={styles.navItem}>
<MaterialIcons name="work-outline" size={26} color="#00FFFF" />
<Text style={styles.navText}>Jobs</Text>
</TouchableOpacity>

<TouchableOpacity onPress={goAddJob} style={styles.navItem}>
<Ionicons name="add-circle-outline" size={30} color="#00FFFF" />
<Text style={styles.navText}>Add Job</Text>
</TouchableOpacity>

<TouchableOpacity onPress={goDevelopers} style={styles.navItem}>
<MaterialIcons name="groups" size={26} color="#00FFFF" />
<Text style={styles.navText}>Developers</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.navItem}>
<Ionicons name="business-outline" size={26} color="#00FFFF" />
<Text style={styles.navText}>Company</Text>
</TouchableOpacity>

</View>

</ImageBackground>

  );
}

const styles = StyleSheet.create({

bg:{flex:1},

container:{
flex:1,
paddingHorizontal:25,
paddingTop:70,
},

avatarContainer:{
alignItems:'center',
marginBottom:10
},

avatarCircle:{
width:85,
height:85,
borderRadius:50,
borderWidth:2,
borderColor:'#00FFFF',
justifyContent:'center',
alignItems:'center'
},

username:{
fontSize:22,
color:'#00FFFF',
textAlign:'center',
marginBottom:40
},

options:{marginBottom:20},

option:{
flexDirection:'row',
alignItems:'center',
marginVertical:15
},

optionText:{
color:'#00FFFF',
fontSize:18,
marginLeft:15
},

divider:{
height:1,
backgroundColor:'#00FFFF',
marginVertical:20,
opacity:0.5
},

videosRow:{
flexDirection:'row',
justifyContent:'space-between',
alignItems:'center'
},

myVideosText:{
color:'#00FFFF',
fontSize:18
},

viewAllText:{
color:'#00FFFF',
fontSize:16
},

bottomNav:{
flexDirection:'row',
justifyContent:'space-around',
paddingVertical:12,
borderTopWidth:1,
borderColor:'#00FFFF'
},

navItem:{alignItems:'center'},

navText:{
color:'#00FFFF',
fontSize:12,
marginTop:4
}

});