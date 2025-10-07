import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import Hosteldetails from './Hosteldetails'
import HostelList from './HostelList'
import { NavigationContainer } from "@react-navigation/native";
import Home from "./Home";
import AddHostel from "./AddHostel"


 const Hostelmediater= () =>{

    const Navigation=createStackNavigator();


    return<NavigationContainer>
         <Navigation.Navigator screenOptions={{headerShown:true}}>
        <Navigation.Screen name="HostelList" component={HostelList}/>
        <Navigation.Screen name="AddHostel" component={AddHostel}/>
        <Navigation.Screen name="Home" component={Home} options={{headerShown:false}}/>
    </Navigation.Navigator>

    </NavigationContainer>
   

 }

 export default Hostelmediater;

    

