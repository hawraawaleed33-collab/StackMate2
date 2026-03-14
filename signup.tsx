import React, { useState } from 'react';
import {
View,
Text,
TextInput,
StyleSheet,
TouchableOpacity,
ImageBackground
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function SignUp() {

const router = useRouter();

const [accountType,setAccountType] = useState('user')
const [email,setEmail] = useState('')
const [username,setUsername] = useState('')
const [password,setPassword] = useState('')

const MY_USER_ID = "12345"

const handleSignUp = () => {

console.log({
email,
username,
password,
accountType
})

/* التنقل حسب نوع الحساب */

if(accountType === "developer"){

router.replace(`/editDeveloperProfile?id=${MY_USER_ID}`)

}

else if(accountType === "user"){

router.replace(`/editProfile?id=${MY_USER_ID}`)

}

else if(accountType === "company"){

router.replace(`/companyProfile?id=${MY_USER_ID}`)

}

}

return(

<ImageBackground
source={require('../assets/images/hnd.jpg')}
style={styles.background}
resizeMode="cover"
>

<View style={styles.overlay}>

<Text style={styles.title}>Sign Up</Text>

<TextInput
placeholder="Email"
placeholderTextColor="#aaa"
style={styles.input}
value={email}
onChangeText={setEmail}
/>

<TextInput
placeholder="Username"
placeholderTextColor="#aaa"
style={styles.input}
value={username}
onChangeText={setUsername}
/>

<TextInput
placeholder="Password"
placeholderTextColor="#aaa"
secureTextEntry
style={styles.input}
value={password}
onChangeText={setPassword}
/>

<Text style={styles.accountTitle}>Account Type</Text>

<View style={styles.accountContainer}>

<TouchableOpacity
style={[
styles.accountButton,
accountType === "developer" && styles.activeButton
]}
onPress={()=>setAccountType("developer")}
>

<Text style={styles.accountText}>Developer</Text>

</TouchableOpacity>

<TouchableOpacity
style={[
styles.accountButton,
accountType === "user" && styles.activeButton
]}
onPress={()=>setAccountType("user")}
>

<Text style={styles.accountText}>User</Text>

</TouchableOpacity>

<TouchableOpacity
style={[
styles.accountButton,
accountType === "company" && styles.activeButton
]}
onPress={()=>setAccountType("company")}
>

<Text style={styles.accountText}>Company</Text>

</TouchableOpacity>

</View>

<TouchableOpacity
style={styles.buttonContainer}
onPress={handleSignUp}
>

<LinearGradient
colors={['#6A5ACD','#00FFFF']}
style={styles.button}
>

<Text style={styles.buttonText}>SIGN UP</Text>

</LinearGradient>

</TouchableOpacity>

</View>

</ImageBackground>

)

}

const styles = StyleSheet.create({

background:{flex:1},

overlay:{
flex:1,
backgroundColor:'rgba(0,0,0,0.85)',
justifyContent:'center',
paddingHorizontal:30
},

title:{
fontSize:40,
color:'#00FFFF',
fontWeight:'bold',
textAlign:'center',
marginBottom:30
},

input:{
borderWidth:1.5,
borderColor:'#00FFFF',
borderRadius:30,
paddingVertical:14,
paddingHorizontal:20,
color:'#fff',
marginBottom:15
},

accountTitle:{
color:'#00FFFF',
fontSize:16,
marginBottom:10
},

accountContainer:{
flexDirection:'row',
justifyContent:'space-between',
marginBottom:15
},

accountButton:{
borderWidth:1.5,
borderColor:'#00FFFF',
borderRadius:20,
paddingVertical:8,
paddingHorizontal:15
},

activeButton:{
backgroundColor:'#00FFFF'
},

accountText:{
color:'#fff'
},

buttonContainer:{
marginTop:20
},

button:{
paddingVertical:15,
borderRadius:30,
alignItems:'center'
},

buttonText:{
color:'#000',
fontWeight:'bold',
fontSize:16
}

})