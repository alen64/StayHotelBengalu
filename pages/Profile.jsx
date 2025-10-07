import React from "react";
import{View } from 'react-native'
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BASE_URL } from "../constant/Utils";

class Profile extends React.Component {

    componentDidMount() {
        AsyncStorage.getItem('token').then(response => {
            console.log(response)

             axios.get( BASE_URL + '/v2/profile',  {
            headers: {
                Authorization: 'Bearer ' + response
            }
        }).then(response => {
            console.log(response)
        }).catch(error => {
            console.log(error)
        })
        })
       
    }

    render(){
        return<View>

        </View>
    }

}
export default Profile;