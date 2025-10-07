/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import LoginPage from './pages/LoginPage';
import Vechile from './pages/Vechile';
import Patient from './pages/Patient';
import MoviePage from './pages/MoviePage';
import AddList from './pages/AddList';
import GithubUsers from './pages/GithubUsers';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Hostelid from './pages/HostelList';
import Hosteldetails from './pages/Hosteldetails';
import Roomslist from './pages/Roomslist';
import TestComponent from './pages/TestComponent'
import Email from './pages/ResetPasswordEmail'

import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native'
import Home from './pages/Home'
import AsyncStorage from '@react-native-async-storage/async-storage';
import General from './pages/General';
import Mediator from './pages/Mediator';
import Vechilefun from './pages/Vechilefun';
import Loginfun from './pages/Loginfun';
import Gitfunc from './pages/Gitfunc'
import { useState, useEffect, useContext } from 'react';
import MyContext from './context/MyContext';
import { LoginContext } from './context/MyContext';
import HostelList from './pages/HostelList'
import Hostelmediater from './pages/Hostelmediater';

import {NativeModules} from 'react-native';
import ResetPasswordEmail from './pages/ResetPasswordEmail';
import ForgotPasswordCh from './pages/ForgotPasswordCh'


function MyComponent() {

    const context = useContext(LoginContext);

    console.log(NativeModules);
    const {Toast} = NativeModules;

    useEffect(() => {
      Toast.showToast();
    }, [])

    
    console.log(Toast)

    const isDarkMode = useColorScheme() === 'dark';

  const Navigation = createStackNavigator();

  // <Navigation.Screen name='login' component={Login}/>
  // <Login />

  console.log(context);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />


      {/* <NavigationContainer>
        <Navigation.Navigator>
          <Navigation.Screen name='Login' component={Loginfun}/>
          {/* <Navigation.Screen name='Vechilefun' component={Vechilefun}/> 
          <Navigation.Screen name='Gitfunc' component={Gitfunc}/>
        </Navigation.Navigator>
      </NavigationContainer> */}
      
      {/* <Mediator  /> */}
      

       {
        context.isLoggedIn == true ? <Hostelmediater /> : <NavigationContainer>
        <Navigation.Navigator>
          <Navigation.Screen name='Login' component={Login}/>
          <Navigation.Screen name='Email' component={ResetPasswordEmail}/>
          <Navigation.Screen name='ForgotPassword' component={ForgotPasswordCh}/>
        </Navigation.Navigator>
        </NavigationContainer>
      }

     
      
      {/* <NavigationContainer> 
        <Navigation.Navigator>
          <Navigation.Screen name='home' component={Home}></Navigation.Screen>
          <Navigation.Screen name='git' component={GithubUsers}/>
          <Navigation.Screen name='vechile' component={Vechile}/>
          <Navigation.Screen name='profile' component={Profile}/>
          <Navigation.Screen name='Hostelid' component={Hostelid}/>
          <Navigation.Screen name='Hosteldetails' component={Hosteldetails}/>
          <Navigation.Screen name='Roomslist' component={Roomslist}/>
          
        </Navigation.Navigator>
      </NavigationContainer> */}
      {/* <Vechile />
      <Patient /> */}
      {/* <MoviePage /> */}
      {/* <AddList/> */}
      {/* <GithubUsers/> */}
      {/* <Login/> */}
    </SafeAreaProvider>
  );
}

function App() {
  return <MyContext>
    <MyComponent />
  </MyContext>
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
