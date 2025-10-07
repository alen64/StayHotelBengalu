import React from "react";
import { View, Text, TouchableHighlight, StyleSheet } from "react-native";
import Mediator from "./Mediator";
import AsyncStorage from "@react-native-async-storage/async-storage";

class Setting extends React.Component {

    constructor(props){
        super(props)
            console.log(props)
        this.click=this.click.bind(this);
        this.logout=this.logout.bind(this);
    }

    click(){

        this.props.navigation.navigate('General')
    }

    logout(){
        console.log('printing')
        AsyncStorage.removeItem('token')
        this.props.navigation.navigate('Login')
    }
    render() {
        return <View>
            <View style={style.contain}>
                <TouchableHighlight style={style.container} onPress={this.click}>
                    <View>
                        <Text>General</Text>
                    </View>
                </TouchableHighlight>

                <TouchableHighlight style={style.container}>
                    <View>
                        <Text>Admin</Text>
                    </View>
                </TouchableHighlight>

                <TouchableHighlight style={style.container}>
                    <View>
                        <Text>Subscription</Text>
                    </View>
                </TouchableHighlight>

                <TouchableHighlight style={style.container} onPress={this.logout}>
                    
                    <View>
                        <Text>Logout</Text>
                    </View>
                </TouchableHighlight>

            </View>

        </View>
    }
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
export default Setting;