import axios from "axios";
import React, { useEffect, useContext, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native'
import { LoginContext } from "../context/MyContext";
import { Dropdown } from "react-native-element-dropdown";
import { BASE_URL } from "../constant/Utils";


function Users(props) {

    const context = useContext(LoginContext)

    const [showPopup, setshowPopup] = useState(false);
    const [showpop, setshowpop] = useState(false)
    const [pop, setpop] = useState(false)
    const [roleid, setroleid] = useState()

    const [username, setusername] = useState();
    const [emailid, setemailid] = useState();
    const [mobileNo, setMobileNo] = useState();
    const [password, setpassword] = useState();
    const [value, setvalue] = useState(null);
    const [users, setusers] = useState([]);

    const [userd, setid] = useState();
    console.log(userd)

    const[userper, setuserper]=useState([])


    const [usernam, setusernam] = useState();
    const [uemail, setuemail] = useState();
    const [umobile, setumobile] = useState();

    const [val, setval] = useState();

    const data = context.roleList.map(i => {
        return { label: i.name, value: i.id }
    })

    console.log(data)

    function adduser() {
        setshowPopup(true)
        axios.get(BASE_URL + '/v2/role/hostel/' + context.hostelid, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog
            }
        }).then(res => {
            console.log(res)
            setroleid(res.data.id)
        }).catch(error => {
            console.log(error)
        })
    }

    function uname(value) {
        setusername(value)
    }
    function mail(value) {
        setemailid(value)
    }
    function mNo(value) {
        setMobileNo(value)
    }
    function psword(value) {
        setpassword(value)
    }

    function edituser(user) {
        console.log(user)
        setshowpop(true)
        setid(user)
        setusernam(user.firstName)
        setuemail(user.mailId)
        setumobile(user.mobileNo)
        setval(user.roleId)
    }

    function edit(ID) {
        setpop(true)
        setshowpop(false)
    }

    function usern(value) {
        setusernam(value)
    }
    function umail(value) {
        setuemail(value)
    }
    function umob(value) {
        setumobile(value)
    }

    function createuser() {
        const data = {
            name: username,
            emailId: emailid,
            mobile: mobileNo,
            password: password,
            roleId: value,
        }

        axios.post( BASE_URL + '/v2/profile/add-user/' + context.hostelid, data, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog
            }
        }).then(r => {
            console.log(r)
        }).catch(error => {
            console.log(error.response)
        })
    }



    useEffect(() => {
        axios.get( BASE_URL + '/v2/profile/users-list/' + context.hostelid, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog
            }
        }).then(res => {
            console.log(res)
            setusers(res.data)
        }).catch(error => {
            console.log(error)
        })

        const user= context.umoduleper.filter((item)=>{
            return item.moduleId == 22;
        })

        console.log(user)
        if(user.length> 0){
           setuserper(user[0])
        }
    }, [])

   

    function change() {
        const dat = {
            name: usernam,
            emailId: uemail,
            mobile: umobile,
            role: val,
        }

        console.log(dat)

        console.log( BASE_URL + '/v2/profile/users/' + context.hostelid + "/" + userd.userId, dat)

        axios.put( BASE_URL + '/v2/profile/users/' + context.hostelid + "/" + userd.userId, dat, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog
            }
        }).then(res => {
            console.log(res)
        }).catch(error => {
            console.log(error.response)
        })
        setpop(false)
    }

    console.log(val)

    return <View style={{ flex: 1, backgroundColor: 'white', position:'relative', zIndex:0}}>

        <View style={{ justifyContent: 'center', alignItems: 'flex-end', margin: 20}}>
            <TouchableOpacity disabled={userper.canWrite==true ? false:true } style={{ borderWidth: 1, padding: 10, borderRadius: 5 }} onPress={adduser}>
                <Text> + Users</Text>
            </TouchableOpacity>
        </View>
        {showPopup && <View style={{ width: '100%', height: '100%', position: 'absolute', flex: 1, backgroundColor: '#dbdbdbC7', justifyContent: 'center', alignItems: 'center',zIndex:100 }}>
            <View style={{ borderWidth: 1, borderRadius: 5, backgroundColor: 'white', width: 400 }}>
                <View style={{ padding: 10 }}>

                    <Text>Add user</Text>
                    <Text>Username</Text>
                    <TextInput value={username} placeholder="Enter username" onChangeText={uname} />

                    <Text>EmailId</Text>
                    <TextInput value={emailid} placeholder="Enter Email Id" onChangeText={mail} />

                    <Text>Mobile No</Text>
                    <TextInput value={mobileNo} placeholder="Enter Mobile No" onChangeText={mNo} />

                    <Text>Role</Text>
                    <Dropdown style={{ height: 50, backgroundColor: 'transparent', borderBottomColor: 'grey', borderBottomWidth: 0.5 }}
                        data={data}
                        labelField="label"
                        valueField="value"
                        value={value}
                        placeholder="Select Role"
                        onChange={item => {
                            setvalue(item.value);
                        }} 
                        />

                    <Text>Password</Text>
                    <TextInput value={password} placeholder="Enter Password" onChangeText={psword} secureTextEntry />

                    <TouchableOpacity onPress={createuser} style={{ borderWidth: 1, borderRadius: 5, margin: 10, justifyContent: 'center', alignItems: 'center', padding: 10 }}>
                        <Text> + Create user</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>}

        <View style={{}}>
            <View style={{ flexDirection: 'row', paddingLeft: 20 }}>
                <View style={{flex: 1}}>
                    <Text style={{ fontSize: 15, fontWeight: '500' }}>Username</Text>
                </View>
                <View style={{ flex: 1, alignItems: 'flex-end', paddingRight: 70 }}>
                    <Text style={{ fontSize: 15, fontWeight: '500' }}>Roles</Text>
                </View>
            </View>

            <View style={{ flexDirection: 'column', width: '100%', marginTop: 10, zIndex:0 }}>
                {
                    users && users.map(i =>{
                        console.log(i)
                        return <View key={i.roleId} style={{ flexDirection: 'row', width: '100%', paddingTop:10 }}>
                            <View style={{ paddingLeft: 20}}>
                                <View>
                                    <Text>{i.firstName}</Text>
                                </View>
                                <View >
                                    <Text style={{ color: 'grey' }}>{i.mailId}</Text>
                                </View>
                            </View>

                            <View style={{flex:1, flexDirection:'row'}}>
                                <View style={{flex:1, alignItems: 'flex-end', paddingRight: 10}}>
                                    <Text style={{width:100, height:30, borderRadius:5, paddingTop: 5, paddingBottom: 5, paddingLeft: 10, paddingRight: 10, alignItems:'center',backgroundColor: '#d8ffe2', color: '#2cc05e', borderColor: '#d8ffe2' }}>{i.roleName}</Text>
                                </View>
                                <TouchableOpacity style={{ borderWidth: 1, width: 20, height: 20, borderRadius: 10, justifyContent: "center", alignItems: 'center', marginLeft: 5, marginRight:10 }} onPress={() => edituser(i)}>
                                    <Image source={require('../Images/dots.png')} style={{ width: 15, height: 15, flex: 1 }} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    })
                }
            </View>

        </View>

        {
            showpop && <View style={{ width: '100%', height: '100%', position: 'absolute', flex: 1, backgroundColor: '#dbdbdbC7', justifyContent: 'space-evenly', alignItems: "flex-end" }}>
                <View style={{ borderWidth: 1, borderRadius: 5, width: 100, marginRight: 20 }}>
                    <TouchableOpacity onPress={edit}>
                        <Text>Edit</Text>
                    </TouchableOpacity>
                </View>
            </View>
        }
        {
            pop && <View style={{ width: '100%', height: '100%', position: 'absolute', flex: 1, backgroundColor: '#dbdbdbC7', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ borderWidth: 1, borderRadius: 5, width: 400, backgroundColor: "#ffffff" }}>

                    <Text>username</Text>
                    <TextInput value={usernam} placeholder="username" onChangeText={usern} />
                    <Text>emailid</Text>
                    <TextInput value={uemail} placeholder="email Id" onChangeText={umail} />
                    <Text>mobile</Text>
                    <TextInput value={umobile} placeholder="Mobile No" onChangeText={umob} />
                    <Text>change role</Text>
                    <Dropdown style={{ height: 50, backgroundColor: 'transparent', borderBottomColor: 'grey', borderBottomWidth: 0.5 }}
                        data={data}
                        labelField="label"
                        valueField="value"
                        value={val}

                        placeholder="Select Role"
                        onChange={item => {
                            setval(item.value);
                        }} />
                    <TouchableOpacity style={{ borderWidth: 1, borderRadius: 5, marginBottom: 10, marginRight: 50 }} onPress={change}>
                        <Text>Change details</Text>
                    </TouchableOpacity>
                </View>
            </View>

        }

    </View>
}
export default Users;