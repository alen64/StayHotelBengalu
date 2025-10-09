import React from "react";
import { View, TextInput, StyleSheet, TouchableOpacity, TouchableHighlight, Image } from "react-native";
import { Text } from "react-native-gesture-handler";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginContext } from "../context/MyContext";
// import { NativeModules } from "react-native";
// import Imagepicker from "expo-image-picker";
// import Imagepicker from 'react-native-image-picker'
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { BASE_URL } from "../constant/Utils";
// // import FormData from "react-native/types_generated/Libraries/Network/FormData";



class Login extends React.Component {

    static contextType=LoginContext;


    constructor(props){
        super(props)

        console.log(props)

        this.state={
            username:'sujithy@s3remotica.com',
            password:'Qwer@1234',
            showpassword:false,

            uri:''

        }

            this.addusername=this.addusername.bind(this);
            this.addpassword=this.addpassword.bind(this);
            this.buttonclick=this.buttonclick.bind(this);
            this.imageclicked=this.imageclicked.bind(this);
            this.visible=this.visible.bind(this)
            this.forgotpassword=this.forgotpassword.bind(this);
        
    }


    addusername(value){
        this.setState({username:value})
    }

    addpassword(value){
        this.setState({password:value})
    }
    
    visible(){
        if(this.state.showpassword==false){
            this.setState({showpassword:true})
        }
        else{
            this.setState({showpassword:false})
        }
    }
    forgotpassword(){
        this.props.navigation.navigate('Email')
    }

    buttonclick(){
        var data = {
            emailId: this.state.username,
            password: this.state.password,

        }
        console.log(data)
        axios.post(BASE_URL + '/v2/users/login', data).then(response => {
            console.log(response)
           if(response.status==200){
                AsyncStorage.setItem("token", response.data)
                // this.props.navigation.navigate('git')
                // this.props.navigation.navigate('home')
                
                this.context.token(response.data);

                this.context.login();
           }
        }).catch(error => {
            console.log(error)
            console.log(error.response)
        })
    }
     async imageclicked(){
        console.log("image clicked")
        try{
             result= await launchImageLibrary({
                mediaTypes:'photo',
                allowsEditing: true, 
                aspect:[1,1],
                quality: 1, 
            });

            this.setState({uri:result.assets[0].uri})
            console.log(result)
        }catch(error){
            console.log(error)
        }
       
    }

    render() {
        console.log(this.state.uri)
        return <View style={style.container}>
            <View style={{bottom:150, width:'100%', marginTop:20}}>
                <View style={{ position:'relative', flexDirection:'row'}}>
                <View style={{borderWidth:1, backgroundColor:'#2242e5', borderRadius:5, borderColor:'#2242e5',justifyContent:"center", alignItems:'flex-start'}}>
                    <MaterialIcons name="home" color={'white'} size={25}/>
                </View>
                <Text style={{color:'#2242e5', fontWeight:'800', fontSize:20, marginLeft:5}}>Smartstay</Text>
            </View>

            <Text style={{marginTop:20, fontSize:25, fontWeight:'500'}}>Welcome back!</Text>
            <Text style={{fontSize:13, marginTop:15}}>Enter your details below to get onto your SmartStay accont</Text>

            </View>
            
            <TextInput style={style.contain} value={this.state.username} placeholder="username" onChangeText={this.addusername}/>

            <View style={{flexDirection:'row', position:"relative", left:5, marginTop:10}}>
              <TextInput style={style.contain} value={this.state.password}placeholder="password" onChangeText={this.addpassword} secureTextEntry={this.state.showpassword}/>
              <TouchableOpacity style={{justifyContent:'center', alignItems:'center', paddingRight:10}} onPress={()=>this.visible(this.state.showpassword)}>
                        <MaterialIcons name={this.state.showpassword ? 'visibility-off': 'visibility'} color={'grey'} size={20} style={{position:'absolute',right:20}}/>
              </TouchableOpacity>
              
            </View>
            
            <TouchableOpacity style={{left:100, marginTop:5}} onPress={this.forgotpassword}>
                <Text style={{textDecorationLine:'underline'}}>Forgot password</Text>
            </TouchableOpacity>
             

            <TouchableOpacity style={style.logins} onPress={this.buttonclick}>
                <Text>Login</Text>
            </TouchableOpacity>


            <View>

            </View>

             <View style={{backgroundColor:'black'}}>
                    <Image source={{uri:this.state.uri}} style={{height:100, width:100}}/>
                </View>

             <View style={{marginTop:30,  justifyContent:'center', alignItems:'center', width: '100%'}}>
        
                            <TouchableHighlight onPress={this.imageclicked} style={{borderWidth:1, borderRadius:1, padding:20 }}>
                                <Text>Select image</Text>
                            </TouchableHighlight>
                        </View>
        </View>
    }
}

const style=StyleSheet.create({
    container:{
        
        alignItems:'center',
        justifyContent:'center',
        flex:1,
        backgroundColor:'#ffffff',
        paddingLeft:20
        
    },
    contain:{
        borderWidth:1,
        borderRadius:5,
        fontSize:15,
        position:'relative',
        width:'100%',
        // left:5
    },
    logins:{
        alignItems:'center',
        backgroundColor:'lightblue',
        paddingTop:10,
        paddingBottom:10,
        paddingLeft:15,
        paddingRight:15,
        borderWidth:1,
        borderRadius:5,
        width:'100%',
        marginTop:50
        
    }
})
export default Login;