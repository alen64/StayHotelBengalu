import axios from "axios";
import React, {useState, useEffect, useContext}from "react";
import {View, TextInput, Text, TouchableOpacity, Image } from 'react-native'
import { LoginContext } from "../context/MyContext";
import AddAdmin from './AddAdmin'
import AdminDetails from "./AdminDetails";




function AdminList(props){

    console.log(props)

    const[Adminlist, setadmin]=useState([])

    const context=useContext(LoginContext)

    useEffect(()=>{
        axios.get( BASE_URL + '/v2/profile/admin-list', {
            headers:{
                Authorization: 'Bearer ' + context.tokenlog
            }
        }).then(r=>{
            console.log(r)
            setadmin(r.data)
        }).catch(error=>{
            console.log(error)
        })
    },[])

    function adminclick(){
        props.navigation.navigate('AddAdmin')   
    }

    function useradminclick(id){
        console.log(id)
        props.navigation.navigate('AdminDetails', {admin:id})
    }
    
    return<View style={{position:'relative', flex:1}}>
        {
            Adminlist && Adminlist.map(i=>{
                return<View key={i.userId}>
                          <View style={{borderWidth:1, borderRadius:5, margin:5}}>
                            <TouchableOpacity onPress={() => useradminclick(i)} >
                                <Text>{i.firstName}</Text>
                            </TouchableOpacity> 
                         </View>
                </View>
                  
            })
             
        }

        <View style={{position:'absolute',bottom:20, right:20, width:50, height:50,}}>
            <TouchableOpacity onPress={adminclick}>
                <Image source={require('../Images/more.png')} style={{width:25, height:25, backgroundColor:'lightblue', borderRadius:5}}/>
            </TouchableOpacity>

        </View>


       

    </View>

}
export default AdminList;