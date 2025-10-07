import React, { useState, useContext, useEffect } from "react";
import { Text, View, TouchableHighlight, StyleSheet, Image } from "react-native";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { LoginContext } from "../context/MyContext";
import axios from "axios";
import { BASE_URL } from '../constant/Utils'

const Dashboard = () => {

    const [image, setimage] = useState(false)

    const context = useContext(LoginContext)

    // console.log(context.userrole.roleId)




    function imageclick() {
        setimage(true);
        image == true ? setimage(false) : true

    }
    return <View style={{ backgroundColor: '#ffffff', flex: 1 }}>
        <View>
            <View style={{ padding: 20 }}>
                <View style={{ borderWidth: 1, borderRadius: 15, borderColor: '#e4e4e4', justifyContent: 'center', alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', padding: 5 }}>
                    <Image source={require('../Images/left-chevron.png')} style={{ width: 10, height: 20, marginLeft: 10 }} />
                    <Text>Jan10 - Jan18, 2025</Text>
                    <Image source={require('../Images/arrow.png')} style={{ width: 10, height: 15, marginRight: 10 }} />
                </View>

                <View style={{ padding: 10, flexDirection: 'row', justifyContent: 'space-between', paddingTop: 22 }}>
                    <View>
                        <Text style={{ fontWeight: 'bold', fontSize: 17, color: '#292929' }}>Logged Time sep 10 - sep 20</Text>
                        <Text style={{ color: '#9999a8', textDecorationStyle: 'solid', textDecorationLine: 'underline', marginTop: 6 }}>Pay period report</Text>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                        <View style={{ borderWidth: 1, width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' }}>
                            <MaterialIcons name='upload' color={'grey'} size={22} />
                        </View>
                        <View style={{ borderWidth: 1, width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginLeft: 15 }}>
                            <Image source={require('../Images/power.png')} style={{ width: 18, height: 15 }} />
                        </View>
                    </View>
                </View>

                <View >
                    <View style={{ flexDirection: 'row', width: '100%', marginTop: 14 }}>
                        <View style={{ backgroundColor: '#f3fafc', flex: 1, paddingTop: 18, paddingLeft: 20, paddingBottom: 18, borderRadius: 10, marginRight: 7 }}>
                            <Text style={{ fontSize: 18, margin: 3, fontWeight: '500', color: '#0c4b5f' }}>Regular</Text>
                            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>33.0 hrs</Text>
                        </View>

                        <View style={{ flex: 1, backgroundColor: '#fff6e7', paddingTop: 18, paddingLeft: 20, paddingBottom: 18, borderRadius: 10, marginLeft: 7 }}>
                            <Text style={{ fontSize: 18, margin: 3, fontWeight: '500', color: '#542f10' }}>Overtime</Text>
                            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>33.0 hrs</Text>
                        </View>
                    </View>

                    <View style={{ flexDirection: 'row', marginTop: 11 }}>
                        <View style={{ backgroundColor: '#f5f8fe', flex: 1, paddingTop: 18, paddingLeft: 20, paddingBottom: 18, borderRadius: 10, marginRight: 7 }}>
                            <Text style={{ fontSize: 18, margin: 3, fontWeight: '500', color: '#232e7b' }}>Total hours</Text>
                            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>330.0 hrs</Text>
                        </View>

                        <View style={{ flex: 1, backgroundColor: '#ecfbf2', paddingTop: 18, paddingLeft: 20, paddingBottom: 18, borderRadius: 10, marginLeft: 7 }}>
                            <Text style={{ fontSize: 18, margin: 3, fontWeight: '500', color: '#154515' }}>Total paid</Text>
                            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>$ 4550.00</Text>
                        </View>
                    </View>
                </View>

                <View style={{ paddingTop: 20 }}>
                    <View >
                        <Text style={{ fontWeight: '500', fontSize: 16 }}>Worker Details</Text>
                    </View>
                    <View style={{ borderWidth: 1, borderRadius: 10, marginTop: 10, padding: 12, borderColor: '#eaeaea' }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
                                    <Image source={require('../Images/down.png')} style={{ width: 25, height: 25, justifyContent: 'center', alignItems: 'center' }} />
                                    <View style={{ borderWidth: 1, borderRadius: 20, width: 40, height: 40, alignItems: 'center', justifyContent: 'center', marginLeft: 11 }}>
                                        <Image source={require('../Images/users.png')} style={{ width: 25, height: 25 }} />
                                    </View>
                                </View>

                                <View style={{ paddingLeft: 12 }}>
                                    <Text>Floyd Miles</Text>
                                    <Text style={{ marginTop: 6 }}>Designer</Text>
                                </View>
                            </View>

                            <View style={{ flexDirection: 'row' }}>
                                <Text style={{ fontSize: 20, color: '#6a6c6e' }}>+</Text>
                                <Text style={{ fontSize: 15, fontWeight: '500', marginTop: 5, marginLeft: 9, color: '#6a6c6e' }}>Add text</Text>
                            </View>
                        </View>

                        <View style={{ flexDirection: 'row', marginTop: 20, justifyContent: 'space-between' }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <View style={{ width: 22, height: 21, borderRadius: 11, borderWidth: 2, justifyContent: 'center', alignItems: 'center', borderColor: '#dd6366' }}>
                                    <Text style={{ color: '#dd6366', fontWeight: '500' }}>i</Text>
                                </View>
                                <View style={{ paddingLeft: 10 }}>
                                    <Text style={{ color: '#dd6366', fontWeight: '500' }}>1 Unapproved time logs</Text>
                                </View>
                            </View>

                            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                                <View style={{ borderWidth: 1, width: 18, height: 18, borderRadius: 5, justifyContent: 'center', alignItems: 'center' }}>
                                    <TouchableHighlight onPress={imageclick}>
                                        <Image source={image == true ? require('../Images/check.png') : null} style={{ width: 11, height: 11 }} />
                                    </TouchableHighlight>
                                </View>
                                <View style={{ paddingLeft: 10 }}>
                                    <Text style={{ color: '#6a6c6e', fontWeight: '500', fontSize: 15 }}>Approve All</Text>
                                </View>
                            </View>
                        </View>

                        <View style={{ flexDirection: 'row', paddingTop: 18 }}>
                            <View style={{ width: 18, height: 18, backgroundColor: '#25ad60', borderRadius: 9 }}></View>
                            {/* <Image source={require('../Images/button.png')} style={{ width: 20, height: 20 }} /> */}
                            <Text style={{ marginLeft: 10 }}>Approved total time </Text>
                        </View>

                        <View style={{ paddingTop: 15 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <View>
                                    <Text style={{ color: '#9ea1ae', fontWeight: '500' }}>Regular Hour</Text>
                                    <Text style={{ marginTop: 10 }}>33 hrs 50 mins</Text>
                                </View>
                                <View style={{ paddingRight: 43 }}>
                                    <Text style={{ color: '#9ea1ae', fontWeight: '500' }}>Over Time</Text>
                                    <Text style={{ marginTop: 10 }}>43 hrs 50 mins</Text>
                                </View>
                            </View>
                            <View style={{ marginTop: 20 }}>
                                <Text style={{ color: '#9ea1ae', fontWeight: '500' }}>Total Hour</Text>
                                <Text style={{ marginTop: 10 }}>79 hrs 50 mins</Text>
                            </View>
                        </View>

                        <View style={{ flexDirection: 'row', paddingTop: 21 }}>
                            <Image source={require('../Images/circle.png')} style={{ width: 20, height: 20 }} />
                            <Text style={{ paddingLeft: 10 }}>Unapproved total time</Text>
                        </View>
                    </View>

                </View>




            </View>

        </View>

    </View>
}



export default Dashboard;