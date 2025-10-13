import React, { useEffect, useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import { LoginContext } from "../context/MyContext";
import axios from "axios";
import { BASE_URL } from "../constant/Utils";



function AddRole(Props) {

    console.log(Props)
    const context = useContext(LoginContext)

    const [module, setmodule] = useState([]);
    const [image, setimage] = useState(false);
    const [permissionList, setPermissionList] = useState([])
    const[rolename, setrolename]=useState()

    const [roleId, setRoleId] = useState([])

    console.log(permissionList)

    useEffect(() => {
        axios.get( BASE_URL + '/v2/role/modules', {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog
            }
        }).then(res => {
            console.log(res)
            setmodule(res.data)

        }).catch(error => {
            console.log(error)
        })
    }, [])

    function addroleclick() {

        const payload={
            roleName:rolename, 
            hostelId: context.hostelid,
            permissionList: permissionList
        }


        console.log(payload)
        axios.post( BASE_URL + '/v2/role', payload, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog         
            }
        }).then(res => {
            console.log(res)
        }).catch(error => {
            console.log(error.response)
        })
    }   

    function imageclick(id, tag) {
        let temp = {
            moduleId: id,
            canRead: false,
            canWrite: false,
            canUpdate: false,
            canDelete: false
        }

        // if (tag == 'read') {
        //      if (image == true) {
        //     setimage(false)
        //     let a = roleId.filter((item) => {
        //         return item != id;
        //     })
        //     temp = {...temp, canRead: false}
        //     setRoleId(a)
        // }
        // else {
        //     temp = {...temp, canRead: true}
        //     setimage(true)
        //     setRoleId([...roleId, id])
        // }
        // }

        // if(tag == 'add'){
        //     if(image == true){
        //         setimage(false)
        //         let a= roleId.filter((item)=>{
        //             return item !=id;
        //         })
        //         temp={...temp, canWrite:false}
        //         setRoleId(a)
        //     }
        //     else{
        //         temp={...temp, canWrite:true}
        //         setimage(true)
        //         setRoleId([...roleId, id])
        //     }
        // }

        // if(tag == 'edit'){
        //     if(image == true){
        //         setimage(false)
        //         let a= roleId.filter((item)=>{
        //             return item !=id;
        //         })
        //         temp={...temp, canUpdate:false}
        //         setRoleId(a)
        //     }
        //     else{
        //         temp={...temp, canUpdate:true}
        //         setimage(true)
        //         setRoleId([...roleId, id])
        //     }
        // }

        // if(tag == 'delete'){
        //     if(image == true){
        //         setimage(false)
        //         let a= roleId.((item)=>{
        //             return item !=id;
        //         })
        //         temp={...temp, canDelete:false}
        //         setRoleId(a)
        //     }
        //     else{
        //         temp={...temp, canDelete:true}
        //         setimage(true)

        //         setRoleId([...roleId, id])
        //     }
        // }

        console.log(permissionList)
        
        let list=permissionList.filter((item)=>{
           return item.moduleId == id;  
        })

        console.log(list)
        if (list.length >0) {
           if(tag == 'add'){
            console.log(tag)
                if(list[0].canWrite == true){
                   
                   let t = {...list[0], canWrite: false};
                   const map = permissionList.map(item => {
                    if (item.moduleId == id) {
                        return t;
                    }
                    return item;
                   })
                   setPermissionList(map);
                }
                else{
                    if(list[0].canWrite == false){
                        let ti={...list[0], canWrite:true}

                        const m=permissionList.map(item=>{
                            if(item.moduleId == id){
                                return ti;
                            }
                            return item;
                        })
                        setPermissionList(m);
                    }  
                }
           }

           if(tag == "read"){
            console.log(tag)
               if(list[0].canRead == true){
                let t={...list[0], canRead:false, canUpdate:false}
                const map= permissionList.map(item=>{
                    if(item.moduleId == id){
                        return t;
                    }
                    return item;
                })
                setPermissionList(map)
               }
               else{
                if(list[0].canRead == false){
                let t={...list[0], canRead:true}
                const m= permissionList.map(item=>{
                    if(item.moduleId == id){
                        return t;
                    }
                    return item;
                })
                setPermissionList(m)
               }
               }
           }

           if(tag == "edit"){
            console.log(tag)
               if(list[0].canUpdate == true){
                let t={...list[0], canUpdate:false}
                const map= permissionList.map(item=>{
                    if(item.moduleId == id){
                        return t;
                    }
                    return item;
                })
                setPermissionList(map)
               }
               else{
                if(list[0].canUpdate == false){
                let t={...list[0], canUpdate:true, canRead:true}
                const m= permissionList.map(item=>{
                    if(item.moduleId == id){
                        return t;
                    }
                    return item;
                })
                setPermissionList(m)
               }
               }
           }

           if(tag == "delete"){
            console.log(tag)
               if(list[0].canDelete == true){
                let t={...list[0], canDelete:false}
                const map= permissionList.map(item=>{
                    if(item.moduleId == id){
                        return t;
                    }
                    return item;
                })
                setPermissionList(map)
               }
               else{
                if(list[0].canDelete == false){
                let t={...list[0], canDelete:true}
                const m= permissionList.map(item=>{
                    if(item.moduleId == id){
                        return t;
                    }
                    return item;
                })
                setPermissionList(m)
               }
               }
           }
           
        }
        else{
            console.log(tag)
            if(tag == 'add'){
                let add={...temp, canWrite: true}
                console.log(add)
                    setPermissionList([...permissionList, add])        
            }
            if(tag == "read"){
                let read={...temp, canRead:true}
                setPermissionList([...permissionList, read])
            }
            if(tag == "edit"){
                let edit={...temp, canUpdate:true, canRead:true}
                setPermissionList([...permissionList, edit])
            }
             if(tag == "delete"){
                let del={...temp, canDelete:true}
                setPermissionList([...permissionList, del])
            }
        }   
    }

        


    function role(value){
        setrolename(value)
    }

    return <View>
        <View style={{ backgroundColor: 'white' }}>
            <View style={{ paddingTop: 10 }}>
                <Text>Create Role</Text>
                <TextInput value={rolename} placeholder="Enter Role" onChangeText={role} />

              

                <View style={{ borderWidth: 1, borderRadius: 5, margin: 20}}>
                    <View style={{ flexDirection: 'row' }}>

                        <View style={{ padding: 10, width: '40%' }}>
                            <Text style={{ fontSize: 15 }}>Permission</Text>
                        </View>

                        <View style={{ width: '60%', flexDirection: 'row'}}>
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

                    <View style={{ flexDirection: 'row', paddingLeft: 10 }}>
                        <ScrollView style={{height:580}}>
                            {
                                module.map(i => {
                                    const permission = permissionList.filter(item => item.moduleId == i.id)
                                    console.log(permission)

                                    return <View style={{ flexDirection: 'row',padding:5 }} key={i.id}>
                                        <View key={i.id} style={{ width: '40%' }} >
                                            <Text>{i.moduleName}</Text>
                                        </View>

                                        <View style={{ width: "60%", flexDirection: 'row' }}>
                                            <View style={{ flex: 1 }}>
                                                  <TouchableOpacity onPress={() => imageclick(i.id, "add")}>
                                                    <View style={{ borderWidth: 1, borderRadius: 5, width: 18, height: 18 }}>
                                                        <Image source={permission.length > 0 && permission[0].canWrite == true ? require('../Images/check.png') : null} style={{ width: 18, height: 18 }} />
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                            <View style={{ flex: 1 }}>
                                                <TouchableOpacity onPress={() => imageclick(i.id, "read")}>
                                                    <View style={{ borderWidth: 1, borderRadius: 5, width: 18, height: 18 }}>
                                                        <Image source={permission.length>0 && permission[0].canRead == true ? require('../Images/check.png') : null} style={{ width: 18, height: 18 }} />
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                            <View style={{ flex: 1 }}>
                                                <TouchableOpacity onPress={() => imageclick(i.id, "edit")}>
                                                    <View style={{ borderWidth: 1, borderRadius: 5, width: 18, height: 18 }}>
                                                        <Image source={permission.length>0 && permission[0]. canUpdate== true ? require('../Images/check.png') : null} style={{ width: 18, height: 18 }} />
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                            <View style={{ flex: 1 }}>
                                                <TouchableOpacity onPress={() => imageclick(i.id, "delete")}>
                                                    <View style={{ borderWidth: 1, borderRadius: 5, width: 18, height: 18 }}>
                                                        <Image source={permission.length>0 && permission[0].canDelete == true ? require('../Images/check.png') : null} style={{ width: 18, height: 18 }} />
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                    </View>

                                })
                            }


                        </ScrollView>

                    </View>

                </View>

                  <TouchableOpacity onPress={addroleclick}>
                    <Text>create</Text>
                </TouchableOpacity>

              
            </View>
        </View>
    </View>

}
export default AddRole;