import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import React from "react";
import{View, Text} from 'react-native';
import { BASE_URL } from "../constant/Utils";

class Roomslist extends React.Component{

    constructor(props){
        super(props) 
    }


    componentDidMount(){
        AsyncStorage.getItem('token').then(r=>{
            axios.get( BASE_URL + '/v2/room/all-rooms/1',{
                headers:{
                    Authorization: 'Bearer ' + r 
                }
            })
        })

    }


    render(){
        return<View>

        </View>
    }

}
export default Roomslist;