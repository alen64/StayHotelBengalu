import React from 'react'
import { View, Text,StyleSheet, TouchableOpacity } from 'react-native'
import Counts from './Counts';

class Vechile extends React.Component{

    constructor(props){
        super(props)

        this.state={
            car:0,
            Bike:0,
            Truck:0,
        }

        this.carminusclick=this.carminusclick.bind(this)
        this.carplusclick=this.carplusclick.bind(this)
        this.Bikeminusclick=this.Bikeminusclick.bind(this)
        this.Bikeplusclick=this.Bikeplusclick.bind(this)
        this.Truckminusclick=this.Truckminusclick.bind(this)
        this.Truckplusclick=this.Truckplusclick.bind(this)
        
    }

    carminusclick(){
        var count=this.state.car
        if(count>0){
             count=count-1
             this.setState({car:count})
        }
       
    }
    carplusclick(){
        var count=this.state.car
        count=count+1
        this.setState({car:count})

    }
    Bikeminusclick(){
       var count= this.state.Bike
       if(count>0){
         count =count-1
         this.setState({Bike:count})
       }
         
    }
    Bikeplusclick(){
         var count= this.state.Bike
         count =count+1
         this.setState({Bike:count})

    }
    Truckminusclick(){
        var count=this.state.Truck
        if(count>0){
          count=count-1
          this.setState({Truck:count})
        }
      
    }
    Truckplusclick(){
        var count=this.state.Truck
        count=count+1
        this.setState({Truck:count})

    }
        

    render(){
        return<View style={styles.contain}>
            <View style={styles.text1vertical}>
                 <Text style={styles.text2vertical}>car</Text>
                 <View style={styles.view}> 
                    <TouchableOpacity style={styles.color} onPress={this.carminusclick}>
                    <Text style={styles.text2vertical}> - </Text>
                 </TouchableOpacity>
                 <Text style={styles.text3vertical}>{this.state.car}</Text>
                 <TouchableOpacity style={styles.color} onPress={this.carplusclick}>
                    <Text style={styles.text2vertical}>+</Text>
                 </TouchableOpacity>
                 </View>
                
            </View>

           <View style={styles.text1vertical}> 
                 <Text style={styles.text2vertical}>Bike</Text>
                  <View style={styles.view}> 
                    <TouchableOpacity style={styles.color} onPress={this.Bikeminusclick}>
                    <Text style={styles.text2vertical}> - </Text>
                 </TouchableOpacity>
                 <Text style={styles.text3vertical}>{this.state.Bike}</Text>
                 <TouchableOpacity style={styles.color} onPress={this.Bikeplusclick}>
                    <Text style={styles.text2vertical}>+</Text>
                 </TouchableOpacity>
                 </View>
           </View>

            <View style={styles.text1vertical}>
                    <Text style={styles.text2vertical}>Truck</Text>
                 <View style={styles.view}> 
                    <TouchableOpacity style={styles.color} onPress={this.Truckminusclick}>
                         <Text style={styles.text2vertical}> - </Text>
                    </TouchableOpacity>
                 <Text style={styles.text3vertical}>{this.state.Truck}</Text>
                 <TouchableOpacity style={styles.color} onPress={this.Truckplusclick}>
                    <Text style={styles.text2vertical}>+</Text>
                 </TouchableOpacity>
                 </View>
            </View>
           

          <Counts total={this.state.car+this.state.Bike+this.state.Truck} />
        </View>

    }
    

}

const styles = StyleSheet.create({
    contain:{
        flexDirection:'column',
        paddingTop:20,
        paddingRight:20,
        paddingLeft:10,
        
    },
    text1vertical:{
        flexDirection:'row',
        justifyContent:'space-between',
    },
    view:{
        flexDirection:'row'
        
    },
    text2vertical:{
        fontSize:20,
    },
    text3vertical:{
        fontSize:20,
         width:'50',
         alignContent:'center',
         alignItems: 'center'
    },
    color:{
        paddingLeft:5,
        paddingRight:5,
        backgroundColor:'red'
    }

    

})
export default Vechile;



