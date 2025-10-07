import axios from "axios";
import React, {useState, useEffect, useContext} from "react";
import {View, Text, TouchableOpacity} from "react-native"
import { BASE_URL } from "../constant/Utils";
import { LoginContext } from "../context/MyContext";

function Banking(Props){

    const context= useContext(LoginContext)

    const[banklist, setbanklist]=useState([])

useEffect(()=>{
    axios.get( BASE_URL + '/v2/bank/' + context.hostelid, {
        headers: {
            Authorization: 'Bearer ' + context.tokenlog
        }
    }).then(response=>{
        console.log(response)
        setbanklist(response.data.listBanks)
    }).catch(error=>{
        console.log(error)
    })
},[])

    return<View>
        {
            banklist.map(i=>{
                return<View key={i.bankingId}>
                    <View>
                        <Text>{i.bankName}</Text>
                    </View>
                </View>
            })
        }

    </View>

}
export default Banking;