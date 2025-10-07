import axios from "axios";
import React, { useState, useContext } from "react";
import { View, Text, Image, StyleSheet, TouchableHighlight, TextInput } from 'react-native'
import { LoginContext } from "../context/MyContext";
import { BASE_URL } from "../constant/Utils";

function AdminDetails(props) {
    console.log(props)

    const context=useContext(LoginContext)

    const [showPopup, setshowPopup] = useState(false)

    const[password, setpassword]=useState() 


    function psword(value){
        setpassword(value)
    }


    function popupclick() {
        setshowPopup(true)

        // const formData=new FormData();

        // formData.append("password", password);
        // formData.append("adminId", props.route.params.admin.userId)
    }

    function changepassword(){
        setshowPopup(false)
        axios.post( BASE_URL + '/v2/profile/change-password', {password: password, adminId: props.route.params.admin.userId}, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog,
                // "Content-Type": "multipart/form-data", // important!
            }
        }).then(response=>{
            console.log(response)
        }).catch(error=>{
            console.log(error)
        })
    }


    return <View style={{ flex: 1, backgroundColor: '#ffffff', position: 'relative' }}>
        <View style={{ marginLeft: 20, marginTop:20 }}>
            <View style={{ width: 100, height: 100, borderWidth: 1, borderRadius: 50, justifyContent: 'center', alignItems: 'center' }}>
                {props.route.params.admin.profilepic != null ? <Image source={{ uri: props.route.params.admin.profilepic }} /> : <Text>{props.route.params.admin.initials}</Text>}
            </View>
            <View style={{paddingTop:10}}>
                <Text style={{fontSize:30, fontWeight:'500'}}>{props.route.params.admin.firstName}</Text>
                <Text style={{color:'#8b8a9c', fontSize:16, fontWeight:'500'}}>{props.route.params.admin.mailId}</Text>
            </View>

            <View style={{paddingTop:20 }}>
                <Text style={{fontSize:20, fontWeight:'500'}}>Personal details</Text>

                <View style={style.container}>
                    <Text style={{fontSize:17, fontWeight:'500', color:'#8b8a9c'}}>FirstName</Text>
                    <Text style={{fontSize:17, fontWeight:'500'}}>{props.route.params.admin.firstName}</Text>
                </View>

                <View style={style.container}>
                    <Text style={{fontSize:17, fontWeight:'500', color:'#8b8a9c'}}>Mobile.NO</Text>
                     <Text style={{fontSize:17, fontWeight:'500'}} >{props.route.params.admin.mobileNo}</Text>
                </View>
               
               <View style={style.container}>
                    <Text style={{fontSize:17, fontWeight:'500', color:'#8b8a9c'}}>Email Id</Text>
                    <Text style={{fontSize:17, fontWeight:'500'}}>{props.route.params.admin.mailId}</Text>
               </View>

               <View style={style.container}>
                    <Text style={{fontSize:17, fontWeight:'500', color:'#8b8a9c'}}>City</Text>
                    <Text style={{fontSize:17, fontWeight:'500'}}>{props.route.params.admin.city}</Text>
               </View>
                
                <View style={style.container}>
                    <Text style={{fontSize:17, fontWeight:'500', color:'#8b8a9c'}}>State</Text>
                    <Text style={{fontSize:17, fontWeight:'500'}}>{props.route.params.admin.state}</Text>
               </View>
                
                <View style={style.container}>
                    <Text style={{fontSize:17, fontWeight:'500', color:'#8b8a9c'}}>Pincode</Text>
                    <Text style={{fontSize:17, fontWeight:'500'}}>{props.route.params.admin.pincode}</Text>
               </View>
                


                <View style={{ borderWidth: 1, borderRadius: 5 }}>
                    <TouchableHighlight onPress={popupclick}>
                        <Text>Change Password</Text>
                    </TouchableHighlight>

                </View>

            </View>

        </View>

        {showPopup && <View style={{width:'100%', height:'100%', position:'absolute', flex:1, backgroundColor:'#dbdbdbC7', justifyContent:'center', alignItems:'center'}}>
            <View style={{borderWidth:1, borderRadius:5, backgroundColor:'white', width:400}}>
                <View>
                    <Text>New password</Text>
                    <TextInput value={password} placeholder="password" onChangeText={psword}/>

                    <View style={{justifyContent:'flex-start', alignItems:'flex-start', padding:10}}>
                    <TouchableHighlight onPress={changepassword} style={{borderWidth:1, borderRadius:5, marginBottom:10, padding:10}}> 
                        <Text>Change password</Text>
                    </TouchableHighlight>
                    </View>
                </View>

            </View>

        </View>}


    </View>

}

const style = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop:20


    }
})
export default AdminDetails;