import axios from "axios";
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { OtpInput } from "react-native-otp-entry";
import { BASE_URL } from "../constant/Utils";

function ResetPasswordEmail(Props) {
    
    const [emailid, setemailid] = useState();
    const [showPopup, setshowPopup] = useState(false);
    const [userid, setuserid]=useState();
    const[OTP, setOTP]=useState();

    function mail(value) {
        setemailid(value)
    }

    function text(value){
        console.log(value)
         setOTP(value)
    }

    function otpmail() {
        setshowPopup(true)

        axios.get( BASE_URL + '/v2/users/request-otp/' + emailid, {
        }).then(res => {
            console.log(res.data)
            setuserid(res.data.userId)     
        }).catch(error => {
            console.log(error)
        })

    }

     

    function verify() {

        const data= {userId:userid, otp:OTP}

        console.log(data)
       
            axios.post('http://192.168.1.33:8080/v2/users/verify-otp', {userId:userid, otp:OTP}, {
            }).then(r=>{
                console.log(r)
                Props.navigation.navigate('ForgotPassword', {userId:userid, otp:OTP})
            }).catch(error=>{
                console.log(error.response)
            })
    }

    return <View style={{ position: 'relative', flex: 1 }}>
        <Text>Forgot password</Text>
        <Text>Enter your email address to recover your email account</Text>
        <Text>Email ID</Text>
        <TextInput value={emailid} placeholder="Enter Email ID" onChangeText={mail} />

        <TouchableOpacity onPress={otpmail}>
            <Text>Continue</Text>
        </TouchableOpacity>
        {showPopup && <View style={{ position: 'absolute', width: '100%', height: '100%', backgroundColor: '#dbdbdbC7', alignItems: 'center' }}>
            <View style={{ width: 400, borderWidth: 1, backgroundColor: 'white', borderRadius: 5, marginTop: 20, }}>
                <View style={{ padding: 20 }}>
                    <Text>OTP Verification</Text>
                    <Text>Enter 6 digit OTP Number</Text>
                    <View style={{ padding: 20 }}>
                        <OtpInput numberOfDigits={6} onTextChange={text} value={OTP}/>

                    </View>

                    <View style={{flexDirection:'row', justifyContent:'flex-end'}}>
                        <View style={{ justifyContent: 'flex-start', alignItems: 'flex-end' }}>
                            <TouchableOpacity style={{ borderWidth: 1, padding: 10, borderRadius: 5 }} onPress={verify}>
                                <Text>Resend OTP</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={{ justifyContent: 'flex-start', alignItems: 'flex-end', marginLeft:10 }}>
                            <TouchableOpacity style={{ borderWidth: 1, padding: 10, borderRadius: 5 }} onPress={verify}>
                                <Text>Verify</Text>
                            </TouchableOpacity>
                        </View>

                    </View>





                </View>

            </View>
        </View>

        }

    </View>

}
export default ResetPasswordEmail;