import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import CustomerList from './CustomerList'
import Customers from "./Customers";


const CustomerMedit=()=>{

    const Navigation=createStackNavigator();

    return<Navigation.Navigator>
        <Navigation.Screen name="CustomerList" component={CustomerList}/>
        <Navigation.Screen name="Customerdetails" component={Customers}/>
    </Navigation.Navigator>
}
export default CustomerMedit;