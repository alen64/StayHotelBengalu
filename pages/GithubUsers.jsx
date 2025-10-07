import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableHighlight } from "react-native";
import axios from "axios";

import AsyncStorage from "@react-native-async-storage/async-storage";

class GithubUsers extends React.Component{

    constructor(props) {
        super(props)
        this.state = {
            gitUsers: []
        }
        this.gitItemSelected=this.gitItemSelected.bind(this);
    }

    componentDidMount() {

        AsyncStorage.getItem('token').then(respone => {
             console.log(respone)
        })
       

        axios.get('https://api.github.com/users').then(respone => {
            

            if (respone.status == 200) {
                console.log(respone.data)
                this.setState({gitUsers: respone.data})
            }   
        })
    }

    gitItemSelected() {
        console.log("item clicked")
        this.props.navigation.navigate('vechile')
    }

    render(){
        console.log(this.state.gitUsers)
        return<View style={style.container}>
            <ScrollView>
          {
              this.state.gitUsers.map(i=>{
                return  <View style={style.contian1} key={i.id}>

                    <TouchableHighlight style={style.width} onPress={this.gitItemSelected}>
                        <View style={style.contain2}>
                    <Image style={style.image} source={{uri: i.avatar_url}} />
                    <View style={style.contain}>
                         <Text>{i.login}</Text>
                         <Text>{i.type}</Text>
                    </View>
                    </View>
                </TouchableHighlight>
                </View>
            })
          }
          </ScrollView>
        </View>
    }
}

const style=StyleSheet.create({
    container:{

    },
    image:{
        width:50,
        height:50,
        borderRadius:25,

    },
    contain:{
        flexDirection:'column',
        paddingLeft:20,
        paddingRight:20,
        
    },
    contian1:{
        flexDirection:'row',
        
    },
    contain2:{
        marginTop:10,
        borderRadius:5,
        flexDirection:'row',
        borderWidth:1,
         backgroundColor:'#e6cfcf',
        borderColor:'#b53fa1',
        width:'100%',
        padding:5,
    },
    width:{
         width:'100%',
         paddingTop:10,
    }
})
export default GithubUsers;