import axios from "axios";
import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import { LoginContext } from "../context/MyContext";
import { launchImageLibrary } from "react-native-image-picker";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { BASE_URL } from "../constant/Utils";

function AddHostel(Props) {

    const context=useContext(LoginContext)

    const [hostelname, sethostel] = useState();
    const [mobile, setmobile] = useState();
    const [emailid, setemailid] = useState();
    const [houseNo, sethouseNo] = useState();
    const [street, setstreet] = useState();
    const [city, setcity] = useState();
    const [state, setstate] = useState();
    const [pincode, setpincode] = useState();

    const[imageuri, setimageuri]=useState();
   
    console.log(context.tokenlog)
    console.log(imageuri)

    function hosname(value) {
        sethostel(value)
    }
    function mobNo(value) {
        setmobile(value)
    }
    function email(value) {
        setemailid(value)
    }
    function hosNo(value) {
        sethouseNo(value)
    }
    function stname(value) {
        setstreet(value)
    }
    function cty(value) {
        setcity(value)
    }
    function stat(value) {
        setstate(value)
    }
    function pcode(value) {
        setpincode(value)
    }

    async function imageclick() {
        try {
            const result = await launchImageLibrary({
                mediaTypes: 'photo',
                allowsEditing: 'true',
                aspect: [1, 1],
                quality: 1,
            });
            console.log(result)
            setimageuri({uri:result.assets[0]})
            
        } catch (error) {
            console.log(error)
        }
    }
    function submit() {
        const payloads = {
            hostelName: hostelname,
            mobile: mobile,
            emailId: emailid,
            houseNo: houseNo,
            street: street,
            city: city,
            state: state,
            pincode: pincode,
        }
        console.log(payloads)
        const formData = new FormData();

        const jsonBase64 = btoa(JSON.stringify(payloads));

        formData.append("payloads", {
            uri: "data:application/json;base64," + jsonBase64,
            type: "application/json",
            name: "payload.json",
        });

        if(imageuri){
            formData.append("mainImage", {
                uri:imageuri.uri.uri, // e.g., "file:///data/user/0/.../image.jpg"
                 type:imageuri.type || "image/jpeg", // fallback if not provided
                name:imageuri.fileName || "profile.jpg",
            });
        }

        axios.post( BASE_URL + '/v2/hostel', formData, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog,
                "Content-Type": "multipart/form-data", // important!
            }
        }).then(r => {
            console.log(r)
        }).catch(error=>{
            console.log(error.response)
        })  
    }

    return <View>
        <View>
                <TouchableOpacity onPress={imageclick} style={{ backgroundColor: 'grey', width: 100, height: 100, borderRadius: 50, margin: 20, borderWidth: 1 }}>
                    {imageuri != null ? <Image source={{uri:imageuri.uri.uri}} style={{ height: 100, width: 100, borderRadius: 50 }}/> :<MaterialIcons name='person' color={'grey'} size={50} style={{ justifyContent: 'center', alignItems: 'center' }}/>}
                </TouchableOpacity>
            
            <View style={{ padding: 10 }}>
                <Text>Hostel Name</Text>
                <TextInput value={hostelname} placeholder="hostel name" onChangeText={hosname} />
                <Text>Mobile</Text>
                <TextInput value={mobile} placeholder="mobile No" onChangeText={mobNo} />

                <Text>Email Id</Text>
                <TextInput value={emailid} placeholder="email id" onChangeText={email} />

                <Text>House No</Text>
                <TextInput value={houseNo} placeholder="house No" onChangeText={hosNo} />

                <Text>Street Name</Text>
                <TextInput value={street} placeholder="street" onChangeText={stname} />

                <Text>City</Text>
                <TextInput value={city} placeholder="city" onChangeText={cty} />

                <Text>State</Text>
                <TextInput value={state} placeholder="state" onChangeText={stat} />

                <Text>Pincode</Text>
                <TextInput value={pincode} placeholder="pincode" onChangeText={pcode} />

                <TouchableOpacity style={{ borderWidth: 1, borderRadius: 5, padding: 5 }} onPress={submit}>
                    <Text>Submit</Text>
                </TouchableOpacity>
            </View>
        </View>
    </View>

}
export default AddHostel;