import axios from "axios";
import React, {useState} from "react";
import {View, Text, TextInput, TouchableHighlight} from 'react-native';
import { BASE_URL } from "../constant/Utils";

function ForgotPasswordCh(props){
    console.log(props)

    const[password, setpassword]=useState();


function psword(value){
        setpassword(value)
}



function resetpassword(){
    const data= {
        password:password,
        userId:props.route.params.userId, 
        otp:props.route.params.otp
    }
    axios.post( BASE_URL + '/v2/users/reset-password', data, {
    } ).then(response=>{
        console.log(response)
    }).catch(error=>{
        console.log(error)
    })
}

    return<View>
        <View>
            <Text>Change password</Text>
            <Text>New password</Text>
            <TextInput value={password} placeholder="Enter new password" onChangeText={psword}/>

            <View style={{justifyContent:'flex-start', alignItems:'flex-end', marginRight:20}}>
                <TouchableHighlight style={{borderWidth:1, padding:10, borderRadius:5}} onPress={resetpassword}>
                     <Text>Change password</Text>
                </TouchableHighlight>
            </View>
            
        </View>
    </View>

}
export default ForgotPasswordCh;