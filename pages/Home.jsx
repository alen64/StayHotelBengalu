import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HostelList from './HostelList';
import Dashboard from './Dashboard';
import { NavigationContainer } from "@react-navigation/native";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'; 

import Setting from './Setting';
import Mediator from './Mediator';
import Hostelmediater from './Hostelmediater'
import CustomerList from './CustomerList'
import Hosteldetails from "./Hosteldetails";
import CustomerMedit from './CustomerMedit'


class Home extends React.Component {
    Navigation = createBottomTabNavigator();


    constructor(props){
        super(props)
         
        console.log(props)
    }

    render() {
        return <this.Navigation.Navigator  screenOptions={{headerShown:true}}>
                <this.Navigation.Screen name="Dashboard" component={Dashboard}
                options={{
                    tabBarLabel:'Dashboard',
                    tabBarIcon:({color, size})=>(
                       <MaterialIcons name='dashboard' color={color} size={size}/>
                    ), 
                }} />
                <this.Navigation.Screen name="Hostels" component={Hosteldetails}
                options={{
                    tabBarLabel:'Hostels',  
                    tabBarIcon:({color, size})=>(
                        <MaterialIcons name="gite" color={color} size={size}/>
                    ),
                }} />
                <this.Navigation.Screen name="Customers" component={CustomerMedit}
                options={{
                    tabBarLabel:'Customers',
                    headerShown:false,
                    tabBarIcon:({color, size})=>(
                        <MaterialIcons name='group' color={color} size={size} />
                    ),
                }}  /> 
                <this.Navigation.Screen name="Setting" component={Mediator} 
                options={{
                    tabBarLabel:'Setting',
                    headerShown: false,
                    tabBarIcon:({color, size})=>(
                        <MaterialIcons name='settings' color={color} size={size} />
                    ),
                }}/>
            </this.Navigation.Navigator>
        
    }
}

export default Home
