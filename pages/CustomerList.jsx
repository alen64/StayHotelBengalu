import React, { useState, useEffect, useContext } from "react";
import { View, Text, StyleSheet, TouchableHighlight, ScrollView, Image, TextInput, TouchableOpacity } from "react-native";
import axios from "axios";
import { LoginContext } from "../context/MyContext";
import Customers from './Customers'
import Action from '../Images/action.png'
import { launchImageLibrary } from "react-native-image-picker";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { BASE_URL } from "../constant/Utils";



function CustomerList(props) {

    const [custumergit, setcust] = useState([])

    const [showPopup, setshowPopup] = useState(false)

    const context = useContext(LoginContext)

    const [firstName, setfirstName] = useState()
    const [emailId, setemailId] = useState()
    const [mobileNo, setMobileNo] = useState()
    const [houseNo, sethouseNo] = useState()
    const [street, setstreet] = useState()
    const [Pincode, setpincode] = useState()
    const [lastname, setlastname] = useState()
    const [imageUri, seturi] = useState()

    useEffect(() => {
        // console.log('http://192.168.1.38:8080/v2/customers/' + context.hostelid)
        axios.get( BASE_URL + '/v2/customers/' + context.hostelid, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog
            }
        }).then(r => {
            console.log(r.data)
            setcust(r.data)
        }).catch(error => {
            console.log(error)
        })

    }, [])

    function onclick(customerId) {
        props.navigation.navigate('Customerdetails', { customerid: customerId })
    }

    function pencilclick() {
        setshowPopup(true)
    }
    function outclick() {
        setshowPopup(false)
    }

    function fname(value) {
        setfirstName(value)
    }
    function addemail(value) {
        setemailId(value)
    }
    function addmno(value) {
        setMobileNo(value)
    }
    function addhouse(value) {
        sethouseNo(value)
    }
    function addst(value) {
        setstreet(value)
    }
    function addpin(value) {
        setpincode(value)
    }
    function lname(value) {
        setlastname(value)
    }

    async function imageclick() {

        try {
            const result = await launchImageLibrary({
                mediaTypes: 'photo',
                allowsEditing: 'true',
                aspect: [1, 1],
                quality: 1,
            });
            console.log(result)
            seturi({ uri: result.assets[0] })

        } catch (error) {
            console.log(error)
        }
    }

    function submitclick() {

        setshowPopup(false)
        console.log(imageUri)


        const customerInfo = {
            firstName: firstName,
            mobile: mobileNo,
            emailId: emailId,
            lastname: lastname,
        };
        console.log(customerInfo)

        const formData = new FormData();

        const jsonBase64 = btoa(JSON.stringify(customerInfo));

        formData.append("payloads", {
            uri: "data:application/json;base64," + jsonBase64,
            type: "application/json",
            name: "payload.json",
        });

        console.log(imageUri)
        if (imageUri) {
            formData.append("profilePic", {
                uri: imageUri.uri.uri, // e.g., "file:///data/user/0/.../image.jpg"
                type: imageUri.type || "image/jpeg", // fallback if not provided
                name: imageUri.fileName || "profile.jpg",
            });
        }

        console.log( BASE_URL + '/v2/customers/save/' + context.hostelid)

        axios.post( BASE_URL + '/v2/customers/save/' + context.hostelid, formData, {
            headers: {
                Authorization: 'Bearer ' + context.tokenlog,
                "Content-Type": "multipart/form-data", // important!
            }
        }).then(res => {
            console.log(res)

            axios.get( BASE_URL + '/v2/customers/' + context.hostelid, {
                headers: {
                    Authorization: 'Bearer ' + context.tokenlog
                }
            }).then(r => {
                console.log(r.data)
                setcust(r.data)
            }).catch(error => {
                console.log(error)
            })
        }).catch(error => {
            console.log(error.response)
            console.log(error.message)
        })
    }


    return <View style={{ position: "relative", flex: 1, backgroundColor:'#ffffff' }}>
        <ScrollView >
            {
                custumergit.map(i => {
                    console.log(i)
                    return <View style={style.firstview} key={i.customerId}>
                        <TouchableHighlight style={style.contain} onPress={() => onclick(i.customerId)}>
                            <View style={{ flexDirection: 'row' }}>
                                <View>
                                    <Image source={{ uri: i.profilePic }} style={{ width: 30, height: 30, borderRadius: 15 }}></Image>
                                </View>
                                <View style={{ paddingLeft: 15 }}>
                                    <Text>{i.firstName}</Text>
                                    <Text>{i.mobile}</Text>
                                    <Text>{i.lastName}</Text>
                                </View>

                            </View>
                        </TouchableHighlight>
                    </View>
                })

            }

        </ScrollView>

        <View style={{ position: 'absolute', bottom: 20, right: 20, width: 50, height: 50, borderRadius: 25, backgroundColor: 'lightblue', justifyContent: 'center', alignItems: 'center' }}>
            <TouchableHighlight underlayColor={'#ffffff05'} onPress={pencilclick}>
                <MaterialIcons name='edit' color={'black'} size={40}/>
            </TouchableHighlight>
        </View>

        {
            showPopup && <View style={{ width: '100%', height: '100%', position: 'absolute', flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#dbdbdbC7' }}>
                <View style={{ width: 400, borderWidth: 1, borderColor: 'blue', backgroundColor: 'white', borderRadius: 8 }}>
                    <View style={{ padding: 10 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={{ fontStyle: 'italic', fontSize: 18, fontWeight: 'bold' }}>Add customers</Text>

                            <TouchableOpacity onPress={outclick} style={{ width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center', borderWidth: 1 }}>
                                <Text>X</Text>
                            </TouchableOpacity>
                        </View>

                        <View>
                            <View>
                                <TouchableHighlight onPress={imageclick} style={{ width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', borderWidth: 1 }}>
                                    {imageUri != null ? <Image source={{ uri: imageUri.uri.uri }} style={{ height: 100, width: 100, borderRadius: 50 }} /> : <MaterialIcons name='person' color={'grey'} size={50} style={{ justifyContent: 'center', alignItems: 'center' }} />}
                                </TouchableHighlight>
                            </View>

                            <View style={{marginTop:10}}>
                                <Text>FirstName</Text>
                                <TextInput value={firstName} placeholder="firstname" onChangeText={fname} />

                                <Text>LastName</Text>
                                <TextInput value={lastname} placeholder="lastname" onChangeText={lname} />

                                <Text>Emailid</Text>
                                <TextInput value={emailId} placeholder="emailid" onChangeText={addemail} />

                                <Text>Mobile NO</Text>
                                <TextInput value={mobileNo} placeholder="mobileNo" onChangeText={addmno} />

                                <Text>House No</Text>
                                <TextInput value={houseNo} placeholder="houseNo" onChangeText={addhouse} />

                                <Text>Street Name</Text>
                                <TextInput value={street} placeholder="Street" onChangeText={addst} />

                                <Text>Pincode</Text>
                                <TextInput value={Pincode} placeholder="pincode" onChangeText={addpin} />
                            </View>

                            <View>
                                <TouchableHighlight onPress={submitclick}>
                                    <Text>Submit</Text>
                                </TouchableHighlight>
                            </View>

                        </View>
                    </View>

                </View>
            </View >

        }


    </View>

}

const style = StyleSheet.create({
    container: {
        flexDirection: 'row'
    },
    contain: {
        borderRadius: 5,
        borderWidth: 1,
        borderColor: 'green'
    },
    firstview: {
        paddingTop: 10,
        paddingLeft: 10,
        paddingRight: 10,
    }
})
export default CustomerList;

