import axios from "axios";
import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableHighlight, StyleSheet } from 'react-native'
import { LoginContext } from "../context/MyContext";
import { BASE_URL } from "../constant/Utils";

function AddAdmin(props) {

    const context = useContext(LoginContext)

    console.log(context.tokenlog)

    const [firstName, setfirstName] = useState();
    const [lastName, setlastName] = useState();
    const [emailId, setemailId] = useState();
    const [mobileNo, setMobileNo] = useState();
    const [password, setpassword] = useState();
    const [state, setstate] = useState();
    const [city, setcity] = useState();
    const [pincode, setpincode] = useState();



    function fname(value) {
        setfirstName(value)
    }
    function lname(value) {
        setlastName(value)
    }
    function email(value) {
        setemailId(value)
    }
    function mNo(value) {
        setMobileNo(value)
    }
    function pswrd(value) {
        setpassword(value)
    }
    function st(value) {
        setstate(value)
    }
    function cty(value) {
        setcity(value)
    }
    function pncode(value) {
        setpincode(value)
    }


    function submitclick() {

        const accountInfo = {
            firstName: firstName,
            lastName: lastName,
            mailId: emailId,
            mobile: mobileNo,
            password: password,
            state: state,
            city: city,
            pincode: pincode,

        }

        const formData = new FormData();

        console.log(accountInfo)

        const jsonBase64 = btoa(JSON.stringify(accountInfo));

        formData.append("accountInfo", {
            uri: "data:application/json;base64," + jsonBase64,
            type: "application/json",
            name: "payload.json",
        })
        axios.post( BASE_URL + '/v2/profile/add-admin', formData, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog,
                "Content-Type": "multipart/form-data", // important!
            }
        }).then(res => {
            console.log(res)
        }).catch(error => {
            console.log(error.response)
        })
    }


    return <View style={{backgroundColor:'#ffffff', flex:1}}>
        <View style={{paddingLeft:5}}>
            <View style={{paddingTop:10}}>
                <Text style={{fontWeight:'500'}}>Firstname</Text>
                <TextInput value={firstName} placeholder="firstname" onChangeText={fname} style= {style.container} />
            </View>

            <View style={{paddingTop:10}}>
                <Text style={{fontWeight:'500'}}>Lastname</Text>
                <TextInput value={lastName} placeholder="lastname" onChangeText={lname} style={style.container}/>
            </View>

            <View style={{paddingTop:10}}>
                <Text style={{fontWeight:'500'}}>Emailid</Text>
                <TextInput value={emailId} placeholder="emailid" onChangeText={email} style={style.container}/>
            </View>


            <View style={{paddingTop:10}}>
                <Text style={{fontWeight:'500'}}>MobileNo</Text>
                <TextInput value={mobileNo} placeholder="mobileNo" onChangeText={mNo} style={style.container}/>
            </View>

            <View style={{paddingTop:10}}>
                <Text style={{fontWeight:'500'}}>Password</Text>
                <TextInput value={password} placeholder="password" onChangeText={pswrd} secureTextEntry style={style.container}/>
            </View>

            <View style={{paddingTop:10}}>
                <Text style={{fontWeight:'500'}}>City</Text>
                <TextInput value={city} placeholder="city" onChangeText={cty} style={style.container}/>
            </View>

            <View style={{paddingTop:10}}>
                <Text style={{fontWeight:'500'}}>State</Text>
                <TextInput value={state} placeholder="state" onChangeText={st} style={style.container} />
            </View>

            <View style={{paddingTop:10}}>
                <Text style={{fontWeight:'500'}}>Pincode</Text>
                <TextInput value={pincode} placeholder="pincode" onChangeText={pncode} style={style.container}/>
            </View>

            <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', padding: 10 }}>
                <TouchableHighlight onPress={submitclick} style={{borderWidth: 1, borderRadius: 5, backgroundColor: '#93eefa', padding: 10, borderColor:'#93eefa'}}>
                    <Text>Submit</Text>
                </TouchableHighlight>
            </View>

        </View>
    </View>
}

const style=StyleSheet.create({
    container:{
         borderWidth: 1.5, borderRadius: 5, marginLeft: 10, marginRight:10, marginTop:5, borderColor:'#81c9fc'
    }
})
export default AddAdmin;