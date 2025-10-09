    import React from "react";
    import { View, Text, StyleSheet, ScrollView, TouchableHighlight, FlatList, TouchableOpacity, TextInput } from 'react-native';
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
                
                popup: false,
                florname: '',

                showPopup: false,
                roomname:'',

                pop:false,
                roomid:'',
                bedname:'',
                bamount:''
            }
            this.clicked = this.clicked.bind(this);
            this.roomclick = this.roomclick.bind(this);
            this.floor = this.floor.bind(this)
            this.floorname = this.floorname.bind(this)
            this.Addfloor = this.Addfloor.bind(this)
            this.Cancel = this.Cancel.bind(this)
            this.aroom=this.aroom.bind(this)
            this.cancelroom=this.cancelroom.bind(this)
            this.roomnam=this.roomnam.bind(this)
            this.addroom=this.addroom.bind(this)
            this.enterbed=this.enterbed.bind(this)
            this.bedamount=this.bedamount.bind(this)
            this.addbed=this.addbed.bind(this)
            this.addbedcancel=this.addbedcancel.bind(this)
        }


        clicked(id) {
            console.log('item clicked')
            this.setState({ selectedFloor: id })

            axios.get(BASE_URL + '/v2/room/all-rooms/' + id, {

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
                axios.get(BASE_URL + '/v2/bed/all-beds/' + id, {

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

        mapclicked() {
            const { MapModule } = NativeModules
            MapModule.moveToMap()

        }

        floor() {
            this.setState({ popup: true })
        }
        floorname(value) {
            this.setState({ florname: value })
        }

        Addfloor() {
            const payload = {
                floorName: this.state.florname,
                hostelId: this.context.hostelid

            }
            axios.post(BASE_URL + '/v2/floor', payload, {
                headers: {
                    Authorization: 'Bearer ' + this.context.tokenlog
                }
            }).then(re => {
                console.log(re)
            }).catch(error => {
                console.log(error.response)
                console.log(error.message)
            })
        }

        Cancel() {
            this.setState({ popup: false })
        }

        aroom(id){
            console.log(id)
            this.setState({showPopup:true})
        }
        roomnam(value){
            this.setState({roomname:value})
        }
        addroom(){
            
            const data={
                roomName:this.state.roomname,
                floorId:this.state.selectedFloor,
                hostelId:this.context.hostelid,        
            }

            axios.post(BASE_URL + '/v2/room', data, {
                headers: {
                    Authorization: 'Bearer ' + this.context.tokenlog
                }
            }).then(res=>{
                console.log(res)
            }).catch(error=>{
                console.log(error)
            })

        }
        cancelroom(){
            this.setState({showPopup:false})
        }


    adclickbed(id){
        console.log(id)
        this.setState({roomid:id})
        this.setState({pop:true})
    }
    
    enterbed(value){
        this.setState({bedname:value})
    }
    bedamount(value){
        this.setState({bamount:value})
    }
    addbed(){
        const payload={
            bedName:this.state.bedname,
            roomId:this.state.roomid,
            hostelId:this.context.hostelid,
            amount:this.state.bamount
        }
        axios.post( BASE_URL + '/v2/bed', payload,{
            headers: {
                Authorization: 'Bearer ' + this.context.tokenlog
            }
        }).then(res=>{
            console.log(res)
        }).catch(error=>{
            console.log(error)
        })
        this.setState({pop:false})
    }
    addbedcancel(){
        this.setState({pop:false})
    }




        componentDidMount() {
            const url = BASE_URL + '/v2/hostel/' + this.context.hostelid
            console.log(url)
            console.log(this.props.route.params)
            axios.get(url, {
                headers: {
                    Authorization: 'Bearer ' + this.context.tokenlog
                }
            }).then(response => {
                console.log(response)
                this.setState({ floor: response.data.floorDetails })
                console.log(response.data.floorDetails)
            }).catch(error => {
                console.log(error)
            })
        }



        render() {
            console.log(this.state.selectedFloor)
            return <View style={{ position: 'relative', flex:1, backgroundColor:'#ffffff' }}>
                <View style={{ alignItems: 'flex-end', marginTop: 20,}}>
                    <TouchableOpacity onPress={this.floor} style={{ width: 70, height: 40, borderRadius: 5, backgroundColor: 'blue', justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ color: '#ffffff', fontSize: 15, fontWeight: '500' }}>+ Floor</Text>
                    </TouchableOpacity>
                </View>
                {
                    this.state.popup && <View style={{ position: 'absolute', width: '100%', height: '100%', backgroundColor: '#dbdbdbC7', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
                        <View style={{ width: 300, borderWidth: 1, borderRadius: 5, backgroundColor: '#ffffff', padding: 10 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text style={{ fontSize: 18, fontWeight: '500' }}>Add floor</Text>
                                <View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center', margin: 5 }}>
                                    <TouchableOpacity onPress={this.Cancel}>
                                        <Text>X</Text>
                                    </TouchableOpacity>

                                </View>
                            </View>

                            <Text >Floor Name</Text>
                            <View style={{ borderWidth: 1, borderRadius: 5, marginLeft: 10, marginRight: 5 }} >
                                <TextInput value={this.state.florname} placeholder="enter floor name" onChangeText={this.floorname} style={{ width: '100%' }} />
                            </View>
                            <TouchableOpacity onPress={this.Addfloor} style={{ borderWidth: 1, borderRadius: 5, width: 50, height: 35, justifyContent: 'center', alignItems: 'center', margin: 20 }} >
                                <Text>Add</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                }
                <FlatList horizontal
                showsHorizontalScrollIndicator={false}
                
                style={{marginTop:10, maxHeight: 100 }}  
                keyExtractor={(item)=>item.floorId}
                data={this.state.floor}
                renderItem={({item}) => { 
                    console.log(item)
                    return <View style={style.floorv} key={item.floorId}>
                                    <TouchableHighlight underlayColor={'#00000000'} onPress={() => this.clicked(item.floorId)}>
                                        <View style={{
                                            backgroundColor: this.state.selectedFloor == item.floorId ? '#fc6d6d' : "#fce8e8",
                                            paddingLeft: 20,
                                            paddingRight: 20,
                                            paddingTop: 20,
                                            paddingBottom: 20,
                                            borderWidth: 1,
                                            borderRadius: 10,
                                            borderColor: '#fc6d6d', 
                                            justifyContent: 'center',
                    
                                        }} >
                                            <Text>{item.floorName}</Text>
                                        </View>
                                    </TouchableHighlight>
                                </View>} }  />

                {this.state.rooms.length > 0 ? <FlatList
                    horizontal
                    style={{ width: '100%', maxHeight:110 }}
                    keyExtractor={(item) => item.id}
                    data={this.state.rooms}
                    renderItem={({ item }) => {
                        console.log(item)
                        return <View key={item.id} >
                            <View style={{  borderWidth:1, marginLeft: 20, borderRadius:5 }}>
                            <TouchableOpacity onPress={() => this.roomclick(item.id)}>                                    
                                        <Text style={{ color: 'black', paddingLeft:20, paddingRight:20, padding:10}}>{item.name}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={()=>this.adclickbed(item.id)} style={{flexDirection:'row', padding:10, alignItems:'flex-end', justifyContent:'flex-end'}}>
                                <View style={{width:20, height:20, borderRadius:1, borderWidth:1, justifyContent:'center', alignItems:'center'}}>
                                    <Text style={{ fontWeight:'800', justifyContent:'center'}}>+</Text>
                                </View>
                                 <Text style={{marginLeft:5}}>Add</Text>
                            </TouchableOpacity>
                           
                            </View>
                        </View>
                    }}
                /> : null}

                {
                    this.state.pop && <View style={{position:'absolute', width:'100%', height:'100%', backgroundColor:'#dbdbdbC7', justifyContent:'center', alignItems:'center', zIndex:100}}>
                        <View style={{width:300, backgroundColor:'#ffffff', borderWidth:1, borderRadius:5, padding:10}}>
                            <View style={{flexDirection:'row', justifyContent:'space-between'}}>
                                <Text>Add Bed </Text>
                                 <TouchableOpacity onPress={this.addbedcancel} style={{width:20, height:20, borderRadius:10, borderWidth:1, justifyContent:'center', alignItems:'center'}}>
                                    <Text>X</Text>
                                </TouchableOpacity>
                            </View>                           
                            <Text>Bed Name</Text>
                            <TextInput value={this.state.bedname} placeholder="Enter bed name" onChangeText={this.enterbed}/>
                            <Text>Amount</Text>
                            <TextInput value={this.state.bamount} placeholder="Enter amount" onChangeText={this.bedamount}/>
                            <TouchableOpacity onPress={this.addbed}>
                                <Text>Add bed</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                }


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

                  <View style={{ paddingLeft: 10, zIndex:0 }}>              
                    <TouchableOpacity  disabled={this.state.selectedFloor>0 ? false:true} onPress={()=>this.aroom(this.state.selectedFloor)}>
                        <Text style={{ fontSize: 18, fontWeight: '500' }}>+ Add Rooms</Text>
                    </TouchableOpacity>
                </View>
                {            
                    this.state.showPopup && <View style={{ position: 'absolute', width: '100%', height: '100%', backgroundColor: '#dbdbdbC7', justifyContent: 'center', alignItems: 'center', zIndex:100}}>
                        <View style={{ width: 300, borderWidth: 1, borderRadius: 5, backgroundColor: '#ffffff', padding: 10 }}>
                            
                            <Text>Add Rooms</Text>
                        <Text>Room Name</Text> 
                        <TextInput value={this.state.roomname} placeholder="Enter room name" onChangeText={this.roomnam}/>

                        <TouchableOpacity onPress={this.addroom} style={{ borderWidth: 1, borderRadius: 5, width: 50, height: 35, justifyContent: 'center', alignItems: 'center', margin: 20 }} >
                                <Text>Add</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={this.cancelroom}>
                                <Text>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    
                }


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

                {/* <View style={{ marginTop: 30, justifyContent: 'center', alignItems: 'center', zIndex:0, position:'relative' }}>
                    <TouchableHighlight onPress={this.mapclicked} style={{ borderWidth: 1, borderRadius: 1, padding: 20 }}>
                        <Text>Map</Text>
                    </TouchableHighlight>
                </View> */}
            </View>
        }
    }

    const style = StyleSheet.create({

        horizontal: {
            
            flexDirection: 'row',   
            backgroundColor:'grey',
            height:100,
            
        },

        floorv: {
            paddingRight: 10,
            paddingLeft: 10,
            // marginTop: 20,
            height:80,
            justifyContent:'center'
        
        },
        textr: {
            padding: 20,
            // height:100,
            
            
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