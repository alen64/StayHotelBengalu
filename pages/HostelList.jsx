import React from "react";
import { View, TextInput, Image, StyleSheet, TouchableHighlight } from 'react-native';
import axios from "axios";
import { Text } from "react-native-gesture-handler";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createStackNavigator } from "@react-navigation/stack";
import { LoginContext } from "../context/MyContext";
import { NavigationContainer } from "@react-navigation/native";
import Hosteldetails from "./Hosteldetails";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { BASE_URL } from "../constant/Utils";




class HostelList extends React.Component {

    static contextType=LoginContext;
    

    constructor(props) {
        super(props)

        this.state = {
            hostellist: [],
            hostelper:{},

        }

        this.clicked = this.clicked.bind(this);
        this.hostelclick=this.hostelclick.bind(this)
    }

    clicked(id) {
        console.log(id)
        this.context.hostel(id)
        this.props.navigation.navigate('Home')

        axios.get(BASE_URL + '/v2/role/hostel/' + id, {
                headers: {
                    Authorization: 'Bearer ' + this.context.tokenlog
                }
            }).then(r => {
                console.log(r)
                this.context.role(r.data)
            }).catch(error => {
                console.log(error.response)
            })
    }

    hostelclick(){
        
        this.props.navigation.navigate('AddHostel')
    }
    
    componentDidMount() {
       axios.get( BASE_URL + '/v2/hostel', {
                headers: {
                    Authorization: 'Bearer ' + this.context.tokenlog
                }
            }).then(response => {
                console.log(response)
                this.setState({ hostellist: response.data })
            }).catch(error => {
                console.log(error)
            })

         

//userrole set
            

//userrolewithpermission
            axios.get(BASE_URL + '/v2/profile', {
                headers: {
                    Authorization: "Bearer " + this.context.tokenlog
                }
            }).then(res => {
                console.log(res)
                this.context.userid(res.data)
    
                  axios.get(BASE_URL + '/v2/role/' + res.data.roleId,{
                    headers: {
                        Authorization: 'Bearer ' + this.context.tokenlog
                    }
                }).then(re => {
                    console.log(re)
                    console.log(re.data.rolesPermissionDetails)
                    this.context.usermodule(re.data.rolesPermissionDetails)

                     const host=re.data.rolesPermissionDetails.filter((item)=>{
                return item.moduleId== 4;
            })
            console.log(host)

            if(host.length>0){
                this.setState({hostelper:host[0]})

            } 
                                       
                }).catch(error => {
                    console.log(error.response)
                })
            }).catch(error => {
                console.log(error.response)
    
            })


              

            

              
    }

   

    render() {
        return <View style={{position:'relative', flex:1, backgroundColor:'#ffffff'}}>
            {
                this.state.hostellist.map(i => {
                    return <View style={style.container} key={i.hostelId}>
                        <TouchableHighlight onPress={() => this.clicked(i.hostelId)}>
                            <View style={style.row}>
                                {i.mainImage != null ? <Image source={{ uri: i.mainImage }} style={style.image} /> : <View style={style.dumimg}><Text>{i.initials}</Text></View>}
                                <View style={style.txt}>
                                    <Text>{i.name}</Text>
                                    <Text> {i.mobile} </Text>
                                    <Text>Address:{i.houseNO},{i.city},{i.pincode}</Text>
                                </View>
                            </View>
                        </TouchableHighlight>
                    </View>
                })
            }

            <View style={{position:'absolute', bottom:20, right:20, width:50, height:50, borderRadius:25, backgroundColor:'lightblue', justifyContent:'center', alignItems:'center'}}>
                <TouchableHighlight disabled={this.state.hostelper.canWrite==true ? false:true} onPress={this.hostelclick}>
                <MaterialIcons name='edit' color={'white'} size={35}/>
            </TouchableHighlight>
            </View>     
        </View>
    }
}

const style = StyleSheet.create({
    container: {
        flexDirection: 'column',
        marginLeft: 5,
        marginRight: 5,

    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 25,

    },
    dumimg: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'grey',
        alignItems: 'center',
        justifyContent: 'center',
        alignContent: 'center'
    },
    row: {
        flexDirection: 'row',
        padding: 20,
        backgroundColor: 'lightblue',
        marginTop: 10,
        borderWidth: 1,
        borderColor: 'darkblue',
        borderRadius: 10,
    },

    txt: {
        marginLeft: 10,
        alignContent: 'center'

    },
   


})
export default HostelList;