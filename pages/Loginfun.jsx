import axios from "axios";
import React, {use, useState} from "react";
import {View, TextInput, TouchableHighlight, Text, StyleSheet} from 'react-native'


function Loginfun(props){

    const[username, setname]=useState();
    const[password, setpassword]=useState();

 function onchangeusername(Value){
     setname(Value);
}

  function onpassword(value){
    setpassword(value)
  }

  function buttonclick(){

        var d={
            emailId:username,
            password:password,
        }
        
        axios.post('http://192.168.1.38:8080/v2/users/login', d).then(res=>{
            console.log(res)
            if(res.status==200){
                console.log(props)
                props.navigation.navigate('Gitfunc')
            }
        })
  }

    return<View style={style.container}>

        <TextInput value={onchangeusername} placeholder="username" onChangeText={onchangeusername}/>
         <TextInput value={password} placeholder="password" onChangeText={onpassword}/>

         <TouchableHighlight onPress={buttonclick}>
                <Text>Submit</Text>
         </TouchableHighlight>
    </View>
}

const style=StyleSheet.create({
    container:{
        marginTop:20,
    }
})
export default Loginfun;