import React from "react";
import{View, Text, TouchableOpacity, StyleSheet} from 'react-native'

class Patient extends React.Component{

    render(){
        return<View style={style.container}>
            <View style={style.txt1}>
                 <Text style={style.txt2}>General ward</Text>
                  <View style={style.view}>
                 <TouchableOpacity>
                    <Text style={style.txt2}>-</Text>
                 </TouchableOpacity>
                    <Text style={style.txt2}>10</Text>
                 <TouchableOpacity>
                    <Text style={style.txt2}>+</Text>
                 </TouchableOpacity>
                </View>
                 

            </View>
            <View style={style.txt1}>
                 <Text style={style.txt2}>Accident ward</Text>
                 <View style={style.view}>
                         <TouchableOpacity>
                    <Text style={style.txt2}>-</Text>
                  </TouchableOpacity>
                 <Text style={style.txt2}>10</Text>
                 <TouchableOpacity>
                    <Text style={style.txt2}>+</Text>
                 </TouchableOpacity>
                 </View>
                
            </View>

            <View style={style.txt1}>
                 <Text>ICU</Text>
                  <View style={style.view}>
                            <TouchableOpacity>
                    <Text>-</Text>
                 </TouchableOpacity>
                 <Text>10</Text>
                 <TouchableOpacity>
                    <Text>+</Text>
                 </TouchableOpacity>
                  </View>   
             </View>
           

        </View>
    }
}

const style=StyleSheet.create({
    container:{
        marginTop:50,
        flexDirection:'column',
        paddingTop:20,
        
    },
    txt1:{
        flexDirection:'row',
        justifyContent:'space-between'
    },
    txt2:{
         fontSize:20,
    },
    view:{
        flexDirection:'row'
    }
})
export default Patient;