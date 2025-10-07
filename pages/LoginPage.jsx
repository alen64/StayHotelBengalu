import React from 'react'
import { View, TextInput, StyleSheet,Button, TouchableOpacity, Text } from 'react-native'

class LoginPage extends React.Component {

    constructor(props) {
        super(props)

        this.state = {
            userName: '',
            password: '',
            ismathching:false,
        }

        this.passwordChanged = this.passwordChanged.bind(this)
        this.onUserNameChanged = this.onUserNameChanged.bind(this);
        this.buttonClick = this.buttonClick.bind(this);
    }


    buttonClick() {
        if(this.state.userName == this.state.password){
          this.setState({ismathching:true})

        }
        else {
            this.setState({ismathching:false})
        }
        console.log(this.state.userName)


    }

    onUserNameChanged(value) {
        console.log(value)
        this.setState({userName: value})
    }

    passwordChanged(value) {
        console.log(value)
         this.setState({password: value})

    }


    //same as onResume
    render() {
        return <View style={styles.container}>
            <TextInput style={styles.textcontainer} placeholder='Username' onChangeText={this.onUserNameChanged} />
            <TextInput style={styles.textcontainer} placeholder='Password' onChangeText={this.passwordChanged} secureTextEntry />
            <Button
                title='Submit'
            />

            <TouchableOpacity style={styles.touchableButton} onPress={this.buttonClick}>
                <Text>Click me</Text>
            </TouchableOpacity>

            {this.state.ismathching == true ? <Text>Password Matching</Text> : <Text>Password not Matching</Text> }
            
        </View>
    }
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingLeft:5,
        paddingRight:5,
    },
    textcontainer:{
        width:"100%",
        backgroundColor:'white',
        marginTop:10,
    },
    button:{

    },
    touchableButton: {
        width: '100%',
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        paddingTop:8,
        paddingBottom:8,
        borderRadius: 500,
        borderWidth: 1,
        borderColor: 'green'
    }
})


export default LoginPage;