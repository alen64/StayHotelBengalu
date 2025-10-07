import React from "react";
import {View, Text, StyleSheet} from 'react-native'

class Counts extends React.Component {

    constructor(props) {
        super(props)

        console.log(props)
    }
    
    render() {
        return <View style={a.parent}>
            <Text>Total Count</Text>
            <Text style={a.count}>{this.props.total}</Text>
        </View>
    }
}


const a = StyleSheet.create({
    parent: {
        width: '100%',
        backgroundColor: '#c2e7ed',
        marginTop: 50,
        padding: 10,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#7acaff'
    },
    count: {
       fontWeight: 'bold',
       fontSize: 25
    }
})


export default Counts;