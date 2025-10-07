import React from "react";
import{View, StyleSheet, TextInput, Text, TouchableOpacity} from 'react-native'
import { timing } from "react-native/types_generated/Libraries/Animated/AnimatedExports";
import Arlistname from './Arlistname';

class AddList extends React.Component{

    constructor(props){
        super(props)

        this.state={
            name:'',
            listname:[],
        }
        this.addname=this.addname.bind(this);
        this.onaddname=this.onaddname.bind(this);
    }

    onaddname(value){
        this.setState({name:value})

    }


    addname(){
           console.log(this.state.name)
           var v={id:this.state.listname.length+1, name: this.state.name}

           if(this.state.name.length>0){
                this.setState({
                listname:[...this.state.listname,v]
           })
           }
           


    
          this.setState({name:''})
            
    }

    componentDidMount() {
        console.log("executing did mount")
    }

    render(){
        
        return <View style={style.containter}>
            <View style={style.box}>
                <TextInput placeholder='Name' />
                <TextInput placeholder='Name' onChangeText={this.onaddname} value={this.state.name} />
            <TouchableOpacity onPress={this.addname}>
                 <Text style={style.text1}>Add</Text>
            </TouchableOpacity>
            </View>

             <View>
                {
                    this.state.listname.map(item =>{
                      return <Arlistname names={item} />
                    })
                } 
            </View>
            
        
        </View>
    }
}

const style=StyleSheet.create({
    containter:{
        paddingTop:20,
        paddingRight:20,
        paddingLeft:10,
    },
    box:{
        flexDirection:'row',
        alignItems:'center',
        backgroundColor:'#ebe9e4',
        borderRadius:5,
        borderWidth:1,
        borderColor:'#f7da8f',
        justifyContent:'space-between',
        paddingLeft:10,
        paddingRight:20,
    },
    text1:{
        alignContent:'space-between'
    }
    
})
export default AddList;