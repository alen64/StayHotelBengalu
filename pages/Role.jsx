import axios from "axios";
import React, { useEffect, useContext, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import { LoginContext } from "../context/MyContext";
import { BASE_URL } from "../constant/Utils";

function Role(Props) {

    const context = useContext(LoginContext)
    const [role, setrole] = useState([]);
    const [showPopup, setshowPopup] = useState(false);
    const [roledetails, setroledetails] = useState();
    const [popup, setpopup] = useState(false);
    const [rolename, setrolename] = useState();
    const [rolepermission, setrolepermission] = useState();
    const [modules, setmodules] = useState();
    const[roleper, setrolper]=useState([])

    



    useEffect(() => {
        axios.get(BASE_URL + '/v2/role/hostel/' + context.hostelid, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog
            }
        }).then(r => {
            console.log(r)
            setrole(r.data)
            context.role(r.data)
        }).catch(error => {
            console.log(error)
        })

        const rolepe= context.umoduleper.filter((item)=>{
            return item.moduleId == 23;
        })
        console.log(rolepe)
        if(rolepe.length>0){
            setrolper(rolepe[0])
        }
    }, [])

    useEffect(() => {
        axios.get(BASE_URL + '/v2/role/modules', {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog
            }
        }).then(re => {
            console.log(re)
            setmodules(re.data)

        }).catch(error => {
            console.log(error)
        })
    }, [])

    function addrole() {
        Props.navigation.navigate('AddRole', { Module: module })
    }

    function editremoverole(role) {
        setshowPopup(true)
        console.log(role)
        setrolename(role.name)
        setrolepermission(role.rolesPermissionDetails)
        setroledetails(role)
    }

    console.log(roledetails)
    function removerole() {
        axios.delete(BASE_URL + '/v2/role/' + roledetails.id, {
            headers: {
                Authorization: "Bearer " + context.tokenlog
            }
        }).then(r => {
            console.log(r)
        }).catch(error => {
            console.log(error.response)
        })
        setshowPopup(false)
    }

    function editrole() {
        setpopup(true)
        setshowPopup(false)
    }

    function imageclick(id, tag){

        let temp = {
            moduleId: id,
            canRead: false,
            canWrite: false,
            canUpdate: false,
            canDelete: false
        }

         console.log(rolepermission)

        let list=rolepermission.filter((item)=>{
            return item.moduleId == id
        })
        

        if(tag == 'add' && list){
            console.log(tag)
            if(list[0].canWrite==true){
                let t= {... list[0], canWrite: false}
                const map =rolepermission.map(item=>{

                    if(item.moduleId == id){
                        return t;
                    }                  
                        return item;
                })
                setrolepermission(map)
            }
            else{
                if(list[0].canWrite==false){
                    let ti={...list[0], canWrite:true}
                    const mp=rolepermission.map(item=>{
                        if(item.moduleId == id){
                            return ti;
                        }
                        return item;
                    })
                    setrolepermission(mp)
                }
            }
        }

        if(tag == 'read' && list){
            console.log(tag)
            if(list[0]. canRead==true){
                let t= {... list[0], canRead: false}
                const map =rolepermission.map(item=>{

                    if(item.moduleId == id){
                        return t;
                    }                  
                        return item;
                })
                setrolepermission(map)
            }
            else{
                if(list[0]. canRead==false){
                    let ti={...list[0], canRead:true}
                    const mp=rolepermission.map(item=>{
                        if(item.moduleId == id){
                            return ti;
                        }
                        return item;
                    })
                    setrolepermission(mp)
                }
            }
        }

        if(tag == 'edit' && list){
            console.log(tag)
            if(list[0]. canUpdate==true){
                let t= {... list[0], canUpdate: false}
                const map =rolepermission.map(item=>{

                    if(item.moduleId == id){
                        return t;
                    }                  
                        return item;
                })
                setrolepermission(map)
            }
            else{
                if(list[0]. canUpdate==false){
                    let ti={...list[0], canUpdate:true}
                    const mp=rolepermission.map(item=>{
                        if(item.moduleId == id){
                            return ti
                        }
                        return item
                    })
                    setrolepermission(mp)
                }
            }
        }

        if(tag == 'delete' && list){
            console.log(tag)
            if(list[0]. canDelete==true){
                let t= {... list[0], canDelete: false}
                const map =rolepermission.map(item=>{

                    if(item.moduleId == id){
                        return t;
                    }                  
                        return item;
                })
                setrolepermission(map)
            }
            else{
                if(list[0]. canDelete==false){
                    let ti={...list[0], canDelete:true}
                    const mp=rolepermission.map(item=>{
                        if(item.moduleId == id){
                            return ti
                        }
                        return item
                    })
                    setrolepermission(mp)
                }
            }
        }
    }

function changerole(){

    const payload={
        roleName:rolename,
        permissionList: rolepermission,
    }
    console.log(payload)
    axios.put( BASE_URL + '/v2/role/' + roledetails.id, payload, {
        headers: {
            Authorization: 'Bearer ' + context.tokenlog
        }
    }).then(res=>{
        console.log(res)

        axios.get(BASE_URL + '/v2/role/hostel/' + context.hostelid, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog
            }
        }).then(r => {
            console.log(r)
            setrole(r.data)
            context.role(r.data)
        }).catch(error => {
            console.log(error)
        })
    }).catch(error=>{
        console.log(error.response)
        console.log(error.message)
    })

    setpopup(false)
}

    return <View style={{ position: 'relative', flex: 1 }}>
        <View style={{ justifyContent: 'flex-start', alignItems: 'flex-end', margin: 20, zIndex: 0 }}>
            <TouchableOpacity style={{ borderWidth: 1, borderRadius: 5, paddingTop: 10, paddingBottom: 10, paddingLeft: 20, paddingRight: 20 }} onPress={addrole}>
                <Text>+ Role</Text>
            </TouchableOpacity>
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginLeft: 20 }} >
            {
                role.map(i => {
                    console.log(i)
                    return <View style={{ flexDirection: 'row', padding: 10, borderWidth: 1, borderRadius: 5, margin: 10, width: '33.3%' }} key={i.id}>
                        <View style={{ flexDirection: 'row', flex: 1 }}>
                            <Text style={{ flex: 1 }}>{i.name}</Text>
                            <TouchableOpacity  disabled={roleper.canUpdate==true ? false:true} style={{ borderWidth: 1, width: 20, height: 20, borderRadius: 10, justifyContent: "center", alignItems: 'center', marginLeft: 5 }} onPress={() => editremoverole(i)}>
                                <Image source={require('../Images/dots.png')} style={{ width: 15, height: 15, flex: 1 }} />
                            </TouchableOpacity>
                        </View>
                    </View>
                })
            }
        </View>
        {
            showPopup && <View style={{ position: 'absolute', width: '100%', height: '100%', backgroundColor: 'grey', flex: 1 }}>
                <View style={{ backgroundColor: '#ffffff', width: 100, borderWidth: 1, borderRadius: 5 }}>
                    <View>
                        <TouchableOpacity style={{ borderWidth: 1 }} onPress={editrole}>
                            <Text>Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={removerole}>
                            <Text>Delete</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        }

        {
            popup && <View style={{ position: 'absolute', backgroundColor: "grey", width: "100%", height: '100%' }}>
                <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
                    <View>
                        <Text>Role</Text>
                        <Text>{rolename}</Text>
                    </View>

                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ padding: 10, width: '40%' }}>
                            <Text style={{ fontSize: 15 }}>Permission</Text>
                        </View>

                        <View style={{ width: '60%', flexDirection: 'row' }}>
                            <View style={{}}>
                                <Text style={{ fontSize: 15, padding: 10 }}>Add</Text>
                            </View>

                            <View style={{}}>
                                <Text style={{ fontSize: 15, padding: 10 }}>Read</Text>
                            </View>
                            <View style={{}}>
                                <Text style={{ fontSize: 15, padding: 10 }}>Edit</Text>
                            </View>
                            <View style={{}}>
                                <Text style={{ fontSize: 15, padding: 10 }}>Delete</Text>
                            </View>
                        </View>
                    </View>

                    <View>
                        <ScrollView style={{height:600}}>
                            {
                                modules.map(i => {

                                    const permission = rolepermission.filter(item => item.moduleId == i.id)
                                    // console.log(permission)
                                    // console.log(i)
                                    return <View style={{ paddingTop: 10, paddingLeft: 10, flexDirection: 'row' }} key={i.id}>
                                        <View key={i.id} style={{ width: '40%' }}>
                                            <Text>{i.moduleName}</Text>
                                        </View>

                                        <View style={{ flexDirection: 'row', width: '60%' }}>
                                            <View style={{ flex: 1 }}>
                                                <TouchableOpacity onPress={()=>imageclick(i.id, "add")}>
                                                    <View style={{ width: 19, height: 19, borderRadius: 5, borderWidth: 1 }} >
                                                        <Image source={ permission.length > 0 && permission[0].canWrite==true ? require('../Images/check.png'): null} style={{ width: 18, height: 18 }}/>
                                                    </View>
                                                </TouchableOpacity>

                                            </View>
                                            <View style={{ flex: 1 }}>
                                                <TouchableOpacity onPress={()=>imageclick(i.id, "read")} >
                                                    <View style={{ width: 19, height: 19, borderRadius: 5, borderWidth: 1 }} >
                                                        <Image source={ permission.length > 0 && permission[0].canRead==true ? require('../Images/check.png'): null} style={{ width: 18, height: 18 }} />
                                                    </View>
                                                </TouchableOpacity>
                                            </View>

                                            <View style={{ flex: 1 }}>
                                                <TouchableOpacity onPress={()=>imageclick(i.id, "edit")}>
                                                    <View style={{ width: 19, height: 19, borderRadius: 5, borderWidth: 1 }} >
                                                        <Image source={permission.length > 0 && permission[0]. canUpdate==true ? require('../Images/check.png'): null} style={{ width: 18, height: 18 }}/>
                                                    </View>
                                                </TouchableOpacity>
                                            </View>

                                            <View style={{ flex: 1 }}>
                                                <TouchableOpacity onPress={()=>imageclick(i.id, "delete")}>
                                                    <View style={{ width: 19, height: 19, borderRadius: 5, borderWidth: 1 }} >
                                                        <Image source={permission.length > 0 && permission[0].canDelete==true ? require('../Images/check.png'): null} style={{ width: 18, height: 18 }}/>
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                    </View>
                                })
                            }
                        </ScrollView>
                    </View>
                    <TouchableOpacity onPress={changerole} style={{width:80, height:30, borderWidth:1, borderRadius:10, justifyContent:'center', alignItems:'center', marginTop:20}}>
                        <Text>Change</Text>
                    </TouchableOpacity>


                </View>
            </View>
        }
    </View>

}
export default Role;
