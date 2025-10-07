import React, {use, useState} from "react";
import { View, TouchableHighlight, Text, StyleSheet } from "react-native";
import Loginfun from "./Loginfun";

function Vechilefun(props){

    const [car, setCar] = useState(0);
    const [bike, setbilke]= useState(0);    
    


    function carminusclick(){
        var count=car
        if(count>0){
            count=count-1;
            setCar(count)

        }     
    }

    function carplusclick(){
        var count=car
        count=count+1;
        setCar(count)
    }

    function bikeminusclick(){
        var count=bike
        if(count>0){
            count=count-1;
            setbilke(count)
        }
    }

    function bikeplusclick(){
         var count =bike
         count=count+1;
         setbilke(count)
    }

    return<View style={style.contain}>
        <View style={style.container}>
            <Text style={style.text2vertical}>car</Text>
            <View style={style.count}>
            <TouchableHighlight style={style.view} onPress={carminusclick}>
                <Text>-</Text>
            </TouchableHighlight >
            <Text style={style.textver3}>{car}</Text>
            <TouchableHighlight style={style.view} onPress={carplusclick}>
                <Text>+</Text>
            </TouchableHighlight>
            </View>
        </View>

        <View style={style.container}>
            <Text style={style.text2vertical}>Bike</Text>
            <View style={style.container}>
            <TouchableHighlight  style={style.view} onPress={bikeminusclick}>
                <Text>-</Text>
            </TouchableHighlight>
            <Text style={style.textver3}>{bike}</Text>
            <TouchableHighlight  style={style.view} onPress={bikeplusclick}>
                <Text>+</Text>
            </TouchableHighlight>
            </View>
        </View>

        
    
     </View>

}


const style=StyleSheet.create({
    contain:{
        flexDirection:'column',
        paddingTop:20,
        paddingRight:20,
        paddingLeft:10,

    },
    container:{
        flexDirection:'row',
        justifyContent:'space-between',
    },
    text2vertical:{
        fontSize:20,
    },
    count:{
        flexDirection:'row'
    },
    view:{
        paddingLeft:5,
        paddingRight:5,
        backgroundColor:'#93ccfa'    
    }, 
    textver3:{
         fontSize:20,
         width:50,
         alignContent:'center',
         alignItems: 'center',
         
    },
})
export default Vechilefun;

