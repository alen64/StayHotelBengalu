import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableHighlight, FlatList } from 'react-native';
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Roomslist from "./Roomslist";
import { LoginContext } from "../context/MyContext";
import { NativeModules } from "react-native";
import { BASE_URL } from "../constant/Utils";

class Hosteldetails extends React.Component {

    static contextType = LoginContext;

    constructor(props) {
        super(props)
        console.log(props)

        this.state = {
            floor: [],
            selectedFloor: -1,
            rooms: [],
            beds: [],
            showPopup:false,
        }
        this.clicked = this.clicked.bind(this);
        this.roomclick = this.roomclick.bind(this);
    }

    clicked(id) {
        console.log('item clicked')
        this.setState({ selectedFloor: id })

        axios.get( BASE_URL + '/v2/room/all-rooms/' + id, {

            headers: {
                Authorization: 'Bearer ' + this.context.tokenlog
            }
        }).then(r => {
            console.log(r)
            this.setState({ rooms: r.data })

        }).catch(error => {
            console.log(error)
        })


        // this.props.navigation.navigate('Roomslist', {floorId:id})
    }

    roomclick(id) {
        console.log('room clicked' + id)
        AsyncStorage.getItem('token').then(res => {
            axios.get( BASE_URL + '/v2/bed/all-beds/' + id, {

                headers: {
                    Authorization: 'Bearer ' + this.context.tokenlog
                }
            }).then(r => {
                console.log(r)
                this.setState({ beds: r.data })
            }).catch(error => {
                console.log(error)
            })


        })
    }

    mapclicked(){
        const{MapModule}=NativeModules
        MapModule.moveToMap()

    }


    componentDidMount() {
        const url =  BASE_URL + '/v2/hostel/' + this.context.hostelid
        console.log(url)
        console.log(this.props.route.params)
        axios.get(url, {


            headers: {
                Authorization: 'Bearer ' + this.context.tokenlog
            }
        }).then(response => {
            console.log(response)
            this.setState({ floor: response.data.floorDetails })
            console.log(response.floorDetails)
        }).catch(error => {
            console.log(error)
        })
    }



    render() {
        console.log(this.state.selectedFloor)
        return <View style={{ width: '100%',position:'relative' }}>
            <ScrollView horizontal>
                <View style={style.horizontal}>
                    {
                        this.state.floor.map(i => {

                            console.log(i)
                            return <View style={style.floorv} key={i.floorId}>
                                <TouchableHighlight underlayColor={'#00000000'} style={style.touch} onPress={() => this.clicked(i.floorId)}>
                                    <View style={{
                                        backgroundColor: this.state.selectedFloor == i.floorId ? '#fc6d6d' : "#fce8e8",
                                        paddingLeft: 20,
                                        paddingRight: 20,
                                        paddingTop: 20,
                                        paddingBottom: 20,
                                        borderWidth: 1,
                                        borderRadius: 10,
                                        borderColor: '#fc6d6d'

                                    }} >
                                        <Text>{i.floorName}</Text>
                                    </View>
                                </TouchableHighlight>
                            </View>


                        })


                    }
                </View>


            </ScrollView>


            {this.state.rooms.length > 0 ? <FlatList
                horizontal
                style={{ marginTop: 10, width: '100%' }}
                keyExtractor={(item) => item.id}
                data={this.state.rooms}
                renderItem={({ item }) => {
                    console.log(item)
                    return <View key={item.id} style={{ flex: 1, backgroundColor: 'red', marginLeft: 20 }}>


                        <TouchableHighlight onPress={() => this.roomclick(item.id)}>
                            <View>
                                <View style={style.textr}>
                                    <Text style={{ color: 'black' }}>{item.name}</Text>
                                </View>
                            </View>
                        </TouchableHighlight>


                    </View>
                }}
            /> : null}


            {this.state.beds.length > 0 ? <View style={style.bed}><FlatList horizontal
                keyExtractor={(i) => i.id}
                data={this.state.beds}
                renderItem={({ item }) => {
                    console.log('***')
                    console.log(item)
                    return <View style={style.bedtxt}>
                        <View>
                            <Text>{item.bedName}</Text>
                        </View>
                    </View>
                }}
            /></View> : null}

            {
                this.state.showPopup && <View style={{width:'100%', height:'100%', position:'absolute'}}>
                    <View style={{borderWidth:1, borderRadius:5}}></View>
                    </View>}



            {/* {this.state.rooms.length > 0 ? <ScrollView horizontal style={style.roommain}>
                <View style={style.horizontal2}>

                    <View>
                        {
                            this.state.rooms.map(i => {
                                console.log(i)

                                return <View key={i.id} style={{flex: 1}}>


                                    <TouchableHighlight>
                                        <View>
                                            <View style={style.textr}>
                                                <Text style={{color:'black'}}>{i.name}</Text>
                                            </View>
                                        </View>
                                    </TouchableHighlight>


                                </View>
                            })

                        }

                    </View>

                </View>

            </ScrollView> : null} */}

            <View style={{marginTop:30,  justifyContent:'center', alignItems:'center', width: '100%'}}>
                <TouchableHighlight onPress={this.mapclicked} style={{borderWidth:1, borderRadius:1, padding:20 }}>
                    <Text>Map</Text>
                </TouchableHighlight>
            </View>
        </View>
    }




}

const style = StyleSheet.create({

    horizontal: {
        flexDirection: 'row',
        flex: 1,
    },
    horizontal2: {
        flexDirection: 'row',
        width: '100%',
        flex: 1,

    },
    floorv: {
        paddingRight: 10,
        paddingLeft: 10,
        marginTop: 20,
    },
    touch: {
    },
    roommain: {
        borderWidth: 1,
        borderRadius: 10,
        flexDirection: 'row',
        borderColor: 'darkblue',
        width: '100%',
        flex: 1,
    },
    textr: {
        padding: 20,
    },
    bed: {
        borderWidth: 5,
        borderColor: 'red',
        borderRadius: 10,
        flexDirection: 'row',
        width: '100%',
        marginTop: 20,
        padding: 10,
        paddingRight: 10,

    },
    bedtxt: {
        paddingLeft: 10,
        paddingRight: 10,
        borderWidth: 1,
        borderColor: 'blue',
        borderRadius: 10,
        marginLeft: 10,
        marginRight: 10,

    }
})
export default Hosteldetails;