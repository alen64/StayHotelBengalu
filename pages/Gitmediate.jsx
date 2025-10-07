import React from "react";
import {View, TouchableHighlight, Text, StyleSheet, Image} from 'react-native'

class Gitmediate extends React.Component{

    constructor(props){
        super(props)

      
    }

    shouldComponentUpdate(previosProps) {
        return false;
    }


    render(){
          console.log(this.props)
         return <View>
        <TouchableHighlight>
            <View>
                <Image style={style.image} source={{ uri: this.props.item.avatar_url }} />
                <View>
                    <Text>{this.props.item.login}</Text>
                    <Text>{this.props.item.type}</Text>
                </View>
            </View>

        </TouchableHighlight>
    </View>

    }
}


  


const style = StyleSheet.create({
    container: {

    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 25,

    },
})
export default Gitmediate;