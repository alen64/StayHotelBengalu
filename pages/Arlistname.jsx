import React from "react";
import{View, Text} from 'react-native';



class Arlistname extends React.Component{

    constructor(props){
        super(props)
    }

    render(){
          return <View key={this.props.names.id}>
                    <Text>{this.props.names.id}-{this.props.names.name}</Text>
         </View>
    }
    
   

}
export default Arlistname;