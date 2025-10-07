import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import Dashboard from './Dashboard'
import Setting from "./Setting";
import General from "./General";
import TestComponent from "./TestComponent";
import { NavigationContainer } from "@react-navigation/native";
import AdminList from './AdminList'
import AddAdmin from "./AddAdmin";
import AdminDetails from './AdminDetails'
import Users from './Users';
import Role from './Role'
import AddRole from './AddRole'
import Banking from './Banking'
import Bills from './Bills'
 
const Mediator = () => {

    const Navigation = createStackNavigator();

    return <Navigation.Navigator >
        <Navigation.Screen name='Setting' component={TestComponent}  />
        <Navigation.Screen name='General' component={General}/>
        <Navigation.Screen name="AdminList" component={AdminList}/>
        <Navigation.Screen name="AddAdmin" component={AddAdmin}/>
        <Navigation.Screen name="AdminDetails" component={AdminDetails}/>
        <Navigation.Screen name="Users" component={Users}/>
        <Navigation.Screen name="Role" component={Role}/>
        <Navigation.Screen name="AddRole" component={AddRole}/>
        <Navigation.Screen name="Banking" component={Banking}/>
        <Navigation.Screen name="Bills" component={Bills}/>
         </Navigation.Navigator>

       
}

export default Mediator;