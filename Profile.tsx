import { View, Text, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';

export default function Profile() {
  const router = useRouter();

  const goHome = () => router.push('/home');
  const goShorts = () => router.push('/shorts');
  const goAdd = () => router.push('/add');
  const goSubscriptions = () => router.push('/subscriptions');
  const goEditProfile = () => router.push('/edit');
  const goDownloads = () => router.push('/Downloads');
  const goMyVideos = () => router.push('/myVideos');

  return (
    <ImageBackground
      source={require('../assets/images/hnd.jpg')}
      style={styles.bg}
    >
      <View style={styles.container}>

        {/* صورة البروفايل */}
        <TouchableOpacity style={styles.avatarContainer} onPress={goEditProfile}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={45} color="#00FFFF" />
          </View>
        </TouchableOpacity>

        {/* الاسم */}
        <Text style={styles.username}>Ali Al-Fayadh</Text>

        {/* الخيارات */}
        <View style={styles.options}>

          <TouchableOpacity style={styles.option}>
            <Ionicons name="notifications-outline" size={24} color="#00FFFF" />
            <Text style={styles.optionText}>Notifications</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option} onPress={goDownloads}>
            <Feather name="download" size={24} color="#00FFFF" />
            <Text style={styles.optionText}>Downloads</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option}>
            <MaterialIcons name="account-circle" size={24} color="#00FFFF" />
            <Text style={styles.optionText}>Accounts</Text>
          </TouchableOpacity>

        </View>

        <View style={styles.divider} />

        {/* My Videos */}
        <TouchableOpacity style={styles.videosRow} onPress={goMyVideos}>
          <Text style={styles.myVideosText}>My Videos</Text>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>

      </View>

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

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person-circle-outline" size={26} color="#00FFFF" />
          <Text style={styles.navText}>You</Text>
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