import React, {createContext, useState, useEffect} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";


export const LoginContext = createContext();

function MyContext(props) {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [token, settoken]= useState()
    const[hostelId, setselectedhostel]=useState()
    const[rolelist, setrolelist]=useState([])
    const[userdetails, setuserdetails]=useState()
    const[umodule, setumodule]=useState([])



    useEffect(() => {
           AsyncStorage.getItem('token').then(r=> {
                if(token!=null){
                    settoken(r)
                }
              return r != null ? setIsLogged(true) : setIsLogged(false)
             }) 
      }, [])

    function logoutFn() {
        setIsLoggedIn(false)
        setselectedhostel(null)
        setrolelist([])
        setuserdetails(null)
        setumodule([])

    }

    function loginFn() {
        setIsLoggedIn(true)
    }

    function tokenfn(token){
        settoken(token)
    }

    function hostelfn(hostelId){
        setselectedhostel(hostelId)
    }

    function rolefn(role){
        console.log(rolelist)
        setrolelist(role)
    }

    function userfn(user){
        console.log(userdetails)
        setuserdetails(user)
    }

    function usermodulefn(module){
        setumodule(module)
        console.log(umodule)
    }

   
    return <LoginContext.Provider value={{login: loginFn, logout: logoutFn, isLoggedIn: isLoggedIn, token:tokenfn, tokenlog:token, hostel:hostelfn, hostelid:hostelId, role:rolefn, roleList:rolelist, userid:userfn, userrole:userdetails, usermodule:usermodulefn, umoduleper:umodule}}>
        {props.children}
    </LoginContext.Provider>
}

export default MyContext;

