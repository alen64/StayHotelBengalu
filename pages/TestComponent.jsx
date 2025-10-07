import React, {useEffect, useState, useContext} from "react";
import { Text } from "react-native";
import { View, TouchableHighlight, StyleSheet} from "react-native";
import Mediator from "./Mediator";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginContext } from "../context/MyContext";

function TestComponent(props) {

    console.log(props)
    const Navigaition=createStackNavigator();
    const context = useContext(LoginContext);

    const [name, setName] = useState()

    function click() {  
         props.navigation.navigate('General')
    }

    function adminclick(){
        props.navigation.navigate('AdminList')
    }

    function userclick(){
        props.navigation.navigate('Users')
    }
    function roleclick(){
        props.navigation.navigate('Role')
    }

    function bankclick(){
        props.navigation.navigate('Banking')
    }

    function billsclick(){
        props.navigation.navigate('Bills')
    }


    useEffect(() => {
        console.log("printing use effect")
        setName("ABC")
    }, [])

    function logout(){
        AsyncStorage.removeItem('token')
        //setIsLogged(false);
        context.logout();

    }

     return  <View style={{paddingTop:20}}>
        <TouchableHighlight style={style.container} onPress={click}>
                            <View>
                                <Text>General</Text>
                            </View>
                        </TouchableHighlight>
        
                        <TouchableHighlight style={style.container} onPress={adminclick}>
                            <View>
                                <Text>AdminList</Text>
                            </View>
                        </TouchableHighlight>

                        <TouchableHighlight style={style.container} onPress={userclick}>
                            <View>
                                <Text>Users</Text>
                            </View>
                        </TouchableHighlight>

                        <TouchableHighlight style={style.container} onPress={roleclick}>
                            <View>
                                <Text>Role</Text>
                            </View>
                        </TouchableHighlight>
        
                        <TouchableHighlight style={style.container}>
                            <View>
                                <Text>Subscription</Text>
                            </View>
                        </TouchableHighlight>

                        <TouchableHighlight style={style.container} onPress={bankclick}>
                            <View>
                                <Text>Banking</Text>
                            </View>
                        </TouchableHighlight>

                        <TouchableHighlight style={style.container} onPress={billsclick}>
                            <View>
                                <Text>Bills</Text>
                            </View>
                        </TouchableHighlight>
        
                        <TouchableHighlight style={style.container} onPress={logout}>
                            <View>
                                <Text>Logout</Text>
                            </View>
                        </TouchableHighlight>
    </View>

    
}

const style = StyleSheet.create({

    contain: {
        paddingLeft: 10,
        paddingRight: 10,
        paddingTop: 10,
        paddingBottom: 10,
    },
    container: {
        borderRadius: 5,
        borderColor: 'blue',
        borderWidth: 1,
        marginTop:5,
    }
})

export default TestComponent;