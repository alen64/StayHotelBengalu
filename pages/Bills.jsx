import axios from "axios";
import React, {useEffect, useState, useContext} from "react";
import {View, Text} from 'react-native'
import { BASE_URL } from "../constant/Utils";

function Bills(Props){

    useEffect(()=>{
        axios.get( BASE_URL + '')
    },[])



    return<View>

    </View>

}
export default Bills;