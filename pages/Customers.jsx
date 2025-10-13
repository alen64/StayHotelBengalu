import axios from "axios";
import React from "react";
import { View, Text, StyleSheet, TouchableHighlight, TextInput, TouchableOpacity } from "react-native";
import { LoginContext } from "../context/MyContext";
import { encode as btoa } from 'base-64'
import { NativeModules } from "react-native";
import { BASE_URL } from "../constant/Utils";
import DatePicker from "react-native-date-picker";
import { Dropdown } from "react-native-element-dropdown";

class Customers extends React.Component {

    static contextType = LoginContext

    constructor(props) {
        super(props)
        console.log(props)
        this.state = {
            Customers: {},
            showPopup: false,
            HouseNo: '',
            Street: '',
            Pincode: '',
            buttonclick: false,
            Popup: false,


            enterhouse: '',
            enterstreet: '',
            enterpincode: '',
            date: new Date(),
            showPicker: false,
            Date: new Date(),
            picker: false,
            freebeds: [],
            filterfloors: [],
            value: null,
            froom: [],
            val: null,
            fbed: [],
            v: null,
            amount: '',
            bankd: [],

            showpop: false,
            open: false,
            joindate: new Date(),
            frbeds: [],
            litfloor: [],
            cvalue: null,
            litroom: [],
            cval: null,
            litbed: [],
            cbed: [],

            advance: '',
            rental: '',

            showup: false, rqdate:new Date(), checkpicker:false, datecheckout:new Date(),  datepick:false,  reasons:'',
        }


        this.click = this.click.bind(this)
        this.onclick = this.onclick.bind(this)
        this.onhouse = this.onhouse.bind(this)
        this.onstreet = this.onstreet.bind(this)
        this.onpincode = this.onpincode.bind(this)
        this.button = this.button.bind(this)
        this.addclick = this.addclick.bind(this)
        this.amounts = this.amounts.bind(this)
        this.clickenter = this.clickenter.bind(this)

        this.checkin = this.checkin.bind(this)
        this.advanceamount = this.advanceamount.bind(this)
        this.rentalamount = this.rentalamount.bind(this)
        this.checkinenter = this.checkinenter.bind(this)

        this.chout=this.chout.bind(this)
        this.checkoutcancel=this.checkoutcancel.bind(this)
        this.reasontext=this.reasontext.bind(this)
        this.applycheckout=this.applycheckout.bind(this)
    }

    click() {
        this.setState({ showPopup: true })
    }

    onclick() {
        console.log('enter')
        this.setState({ showPopup: false })
    }

    onhouse(value) {
        this.setState({ HouseNo: value })
    }

    onstreet(value) {
        this.setState({ Street: value })
    }

    onpincode(value) {
        this.setState({ Pincode: value })
    }

    addclick() {
        this.setState({ Popup: true })
    }

    amounts(value) {
        this.setState({ amount: value })
    }

    button() {
        if (this.state.HouseNo.length > 0) {
            if (this.state.Street.length > 0) {
                if (this.state.Pincode.length > 0) {
                    this.setState({ buttonclick: true, showPopup: false, enterhouse: this.state.HouseNo, enterstreet: this.state.Street, enterpincode: this.state.Pincode })


                    const payload = {
                        houseNo: this.state.HouseNo,
                        street: this.state.Street,
                        pincode: this.state.Pincode,
                    };

                    console.log(payload)

                    const formData = new FormData();

                    // Append JSON as a string (NOT Blob, simpler for Spring to parse)
                    // formData.append("payloads", JSON.stringify(payload), {type: 'application/json'});

                    // Encode JSON to base64 (without Buffer)
                    const jsonBase64 = btoa(JSON.stringify(payload));

                    formData.append("payloads", {
                        uri: "data:application/json;base64," + jsonBase64,
                        type: "application/json",
                        name: "payload.json",
                    });


                    // Optionally append file


                    axios.put(BASE_URL + '/v2/customers/update/' + this.props.route.params.customerid,
                        formData,
                        {
                            headers: {
                                Authorization: 'Bearer ' + this.context.tokenlog,
                                "Content-Type": "multipart/form-data", // important!
                            }
                        }
                    ).then(response => {
                        console.log(response);
                        if (response.status == 200) {
                            const { Toast } = NativeModules
                            Toast.showCustomToast("Address updated successfully")
                        }
                        this.setState({ HouseNo: null })
                        this.setState({ Street: null })
                        this.setState({ Pincode: null })
                        axios.get(BASE_URL + '/v2/customers/details/' + this.props.route.params.customerid, {

                            headers: {
                                Authorization: 'Bearer ' + this.context.tokenlog
                            }
                        }).then(r => {
                            console.log(r)

                            this.setState({ Customers: r.data })
                        })
                    }).catch(error => {
                        console.log(error);
                    });

                    // const payload = {
                    //     houseNo: this.state.enterhouse,
                    //     street: this.state.enterstreet
                    // }

                    // const formDate=new FormData();
                    // formDate.append("payloads", new Blob([JSON.stringify(payload)], {type: 'application/json'}))

                    // console.log(formDate)

                    // axios.put('http://192.168.1.38:8080/v2/customers/update/' +this.props.route.params.customerid, formDate, {
                    //     headers:{
                    //         Authorization: 'Bearer ' + this.context.tokenlog, 
                    //         "Content-Type": "multipart/form-data"

                    //     }
                    // }).then(response=>{
                    //     console.log(response)
                    // }).catch(error=>{
                    //     console.log(error)
                    // })
                    // this.setState({Pincode:null})
                }
            }
        }
    }

    advanceamount(value) {
        this.setState({ advance: value })
    }

    rentalamount(value) {
        this.setState({ rental: value })
    }


    onConfirm(dater) {
        console.log(dater)
        // const finalDate = date + "-" + month + "-" + year;
        //     console.log(finalDate) //dd-MM-yyyy
        axios.get(BASE_URL + '/v2/bed/initialize/' + this.context.hostelid, {
            headers: {
                Authorization: 'Bearer ' + this.context.tokenlog
            },
            params: {
                joiningDate: dater
            }
        }).then(res => {
            console.log(res)
            this.setState({ freebeds: res.data.listBeds })
            this.setState({ bankd: res.data.bankDetails })

            let floorMap = new Map();

            const filteredFloors = res.data.listBeds.map(item => {
                if (!floorMap.has(item.floorId)) {
                    floorMap.set(item.floorId)
                    return { label: item.floorName, value: item.floorId }
                }
            })
            console.log(filteredFloors)
            this.setState({ filterfloors: filteredFloors })

            console.log(res.data.listBeds)
        }).catch(error => {
            console.log(error.response)
            console.log(error.message)
        })
    }

    onChange(room) {
        // console.log(room)
        console.log(this.state.freebeds)

        const r = this.state.freebeds.filter((item) => {
            // console.log(item)
            return item.floorId == room
        })
        console.log(r)

        let roomMap = new Map()

        const data = r.map(i => {
            if (!roomMap.has(i.roomId)) {
                roomMap.set(i.roomId)

                return { label: i.roomName, value: i.roomId }
            }
        })
        this.setState({ froom: data })
    }

    rooms(beds) {
        console.log(beds)

        const re = this.state.freebeds.filter((it => {
            return it.roomId == beds
        }))
        console.log(re)
        const dat = re.map(item => {
            return { label: item.bedName, value: item.bedId }
        })
        this.setState({ fbed: dat })
    }

    clickenter() {

        const data = {
            joiningDate: this.state.Date,
            bookingDate: this.state.date,
            bookingAmount: this.state.amount,
            floorId: this.state.value,
            roomId: this.state.val,
            bedId: this.state.v,
            customerId: this.props.route.params.customerid,
            bankId: this.state.bankd[0].bankId,
        }
        axios.post(BASE_URL + '/v2/customers/booking/' + this.context.hostelid, data, {
            headers: {
                Authorization: 'Bearer ' + this.context.tokenlog
            }
        }).then(response => {
            console.log(response)
        }).catch(error => {
            console.log(error.response)
        })
    }

    checkin() {
        this.setState({ showpop: true })

        axios.get(BASE_URL + '/v2/bookings/initialize-check-in/' + this.context.hostelid + "/" + this.props.route.params.customerid, {
            headers: {
                Authorization: 'Bearer ' + this.context.tokenlog
            }
        }).then(re => {
            console.log(re)
        }).catch(error => {
            console.log(error)
        })
    }

    checkdate(d) {
        console.log(d)

        axios.get(BASE_URL + '/v2/bed/initialize/' + this.context.hostelid, {
            headers: {
                Authorization: 'Bearer ' + this.context.tokenlog
            },
            params: {
                joiningDate: d
            }
        }).then(res => {
            console.log(res)
            this.setState({ frbeds: res.data.listBeds })

            let floorm = new Map();

            const lit = []
            res.data.listBeds.map(item => {
                if (!floorm.has(item.floorId)) {
                    floorm.set(item.floorId)
                    lit.push({ label: item.floorName, value: item.floorId })
                    return { label: item.floorName, value: item.floorId }
                }
            })
            console.log(lit)
            this.setState({ litfloor: lit })
            console.log(this.state.frbeds)

        }).catch(error => {
            console.log(error)
        })
    }



    flor(rooms) {
        console.log(rooms)

        const roomss = this.state.frbeds.filter(item => {
            return item.floorId == rooms
        })
        console.log(roomss)

        let rmap = new Map();

        const lid = []
        roomss.map(i => {
            if (!rmap.has(i.roomId)) {
                rmap.set(i.roomId)

                lid.push({ label: i.roomName, value: i.roomId })
                return { label: i.roomName, value: i.roomId }
            }
        })
        console.log(lid)
        this.setState({ litroom: lid })
    }

    bedd(b) {

        const beddss = this.state.frbeds.filter(item => {
            return item.roomId == b
        })
        console.log(beddss)

        let bmap = new Map();

        const lidd = beddss.map(item => {
            return { label: item.bedName, value: item.bedId }
        })
        this.setState({ litbed: lidd })
    }

    checkinenter() {

        const checkindetails = {
            hostelId: this.context.hostelid,
            floorId: this.state.cvalue,
            bedId: this.state.cbed,
            roomId: this.state.cval,
            joiningDate: this.state.joindate,
            advanceAmount: this.state.advance,
            rentalAmount: this.state.rental,
            stayType: "long",
            deductions: [
                {
                    type: "Maintain",
                    amount: 100.0
                }
            ]
        }
        console.log(checkindetails)
        axios.post(BASE_URL + '/v2/customers/check-in/' + this.props.route.params.customerid, checkindetails, {
            headers: {
                Authorization: 'Bearer ' + this.context.tokenlog
            }
        }).then(response => {
            console.log(response)
        }).catch(error => {
            console.log(error.response)
            console.log(error.message)
        })
    }

    chout(){
        this.setState({showup:true})
    }
    checkoutcancel(){
        this.setState({showup:false})
    }
    reasontext(value){
        this.setState({reasons:value})
    }
    applycheckout(){

        const data={
           requestDate:this.state.rqdate,
            checkoutDate:this.state.datecheckout,
            customerId:this.props.route.params.customerid,
            reason:this.state.reasons,
        }
        axios.post( BASE_URL + '/v2/customers/notice/' + this.context.hostelid, data,{
            headers: {
                Authorization: 'Bearer ' + this.context.tokenlog
            }
        }).then(re=>{
            console.log(re)
        }).catch(error=>{
            console.log(error.response)
        })
    }


    componentDidMount() {
        console.log(this.props.route.params.customerid)
        axios.get(BASE_URL + '/v2/customers/details/' + this.props.route.params.customerid, {

            headers: {
                Authorization: 'Bearer ' + this.context.tokenlog
            }
        }).then(r => {
            console.log(r)
            this.setState({ Customers: r.data })

        })
    }



    render() {
        console.log(this.state.Customers)
        return <View style={style.mainview}>
            <View style={style.edit}>
                <View style={style.containter1}>
                    <View>
                        <Text style={{ fontSize: 15 }}>FirstName</Text>
                        <Text style={{ fontSize: 14, marginTop: 5 }}>{this.state.Customers.firstName}</Text>
                    </View>
                    <View>
                        <Text style={{ fontSize: 15 }}>MobileNo</Text>
                        <Text style={{ fontSize: 14, marginTop: 5 }}>{this.state.Customers.mobileNo}</Text>
                    </View>

                </View>
                <View style={{ marginTop: 10 }}>
                    <Text style={{ fontSize: 15 }}>Emailid</Text>
                    {this.state.Customers.emailId ? <Text style={{ fontSize: 14, marginTop: 5 }}>{this.state.Customers.emailId}</Text> : <Text>N/A</Text>}
                </View>
            </View>

            <View style={style.mainview1}>
                <View>
                    <Text style={{ fontSize: 16, fontWeight: '500' }}>Stay details</Text>
                </View>
                <View style={style.containter1}>
                    <View>
                        <Text style={{ fontSize: 15 }}>Bed</Text>
                        {this.state.Customers && this.state.Customers.hostelInfo ? <Text>{this.state.Customers.hostelInfo.bedName}</Text> : null}
                    </View>

                    <View>
                        <Text style={{ fontSize: 15 }}> Floor</Text>
                        {this.state.Customers && this.state.Customers.hostelInfo ? <Text>{this.state.Customers.hostelInfo.floorName}</Text> : null}
                    </View>
                    <View>
                        <Text style={{ fontSize: 15 }}>Joined Date</Text>
                        {this.state.Customers && this.state.Customers.hostelInfo ? <Text>{this.state.Customers.hostelInfo.joiningDate}</Text> : null}
                    </View>

                </View>
            </View>


            <View style={{ borderColor: 'blue', borderWidth: 1, padding: 10, marginTop: 10 }}>
                <View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text>Address</Text>
                        <TouchableHighlight onPress={this.click} style={{ width: 30, height: 30, justifyContent: 'center' }}>
                            <Text>+</Text>
                        </TouchableHighlight>
                    </View>

                    {
                        this.state.Customers.address ? <View>
                            <Text>House No</Text>
                            <Text>{this.state.Customers.address.houseNo}</Text>

                            <Text>Area/Street</Text>
                            <Text>{this.state.Customers.address.streetName}</Text>

                            <Text>Pincode</Text>
                            <Text>{this.state.Customers.address.pincode}</Text>
                        </View> : null
                    }



                </View>
            </View>
            {
                this.state.showPopup && <View style={{ width: '100%', height: '100%', position: 'absolute', flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#dbdbdbC7', zIndex: 100 }}>
                    <View style={{ width: 350, backgroundColor: 'white', borderColor: 'black', borderWidth: 1, borderRadius: 5, padding: 20 }}>
                        <View>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text style={{ fontWeight: '500', fontSize: 18 }}>Edit Address</Text>
                                <TouchableHighlight onPress={this.onclick} style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center' }}>
                                    <Text>x</Text>
                                </TouchableHighlight>
                            </View>

                            <Text style={{ fontSize: 15 }}>House No</Text>
                            <TextInput value={this.state.HouseNo} placeholder="Enter House No" onChangeText={this.onhouse} style={{ borderColor: 'black', borderWidth: 1, borderRadius: 5, margin: 10 }} />

                            <Text style={{ fontSize: 15 }}>Street Name</Text>
                            <TextInput value={this.state.Street} placeholder="Enter Street" onChangeText={this.onstreet} style={{ borderColor: 'black', borderWidth: 1, borderRadius: 5, margin: 10 }} />

                            <Text style={{ fontSize: 15 }}>Pincode</Text>
                            <TextInput value={this.state.Pincode} placeholder="Enter pincode" onChangeText={this.onpincode} style={{ borderColor: 'black', borderWidth: 1, borderRadius: 5, margin: 10 }} />

                            <TouchableHighlight onPress={this.button}>
                                <Text>Submit</Text>
                            </TouchableHighlight>
                        </View>
                    </View>
                </View>
            }

            <View style={{ borderColor: 'blue', borderWidth: 1, padding: 10, marginTop: 10, flexDirection: 'row', justifyContent: 'space-between', position: 'relative', zIndex: 0 }}>
                <Text>Add booking</Text>
                <TouchableHighlight onPress={this.addclick} style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center', marginRight: 10 }}>
                    <Text>+</Text>
                </TouchableHighlight>
            </View>


            {this.state.Popup && <View style={{ position: 'absolute', width: '100%', height: '100%', backgroundColor: '#dbdbdbC7', flex: 1, justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
                <View style={{ width: 400, backgroundColor: '#ffffff', borderWidth: 1, borderRadius: 5 }}>
                    <Text>Joining date</Text>
                    <TextInput placeholder="Date"
                        value={this.state.Date ? this.state.Date.toDateString() : ''}
                        onFocus={() => this.setState({ picker: true })} />

                    <DatePicker
                        modal={true}
                        open={this.state.picker}
                        date={this.state.Date}
                        mode="date"

                        onConfirm={(date) => {
                            console.log(date)
                            console.log("entered")
                            this.setState({ Date: date, picker: false })
                        }}
                        onCancel={() => this.setState({ picker: false })}
                    />

                    <Text>Booking date</Text>
                    <TextInput placeholder="Select date"
                        value={this.state.date ? this.state.date.toDateString() : ''}
                        onFocus={() => this.setState({ showPicker: true })} />


                    <DatePicker
                        modal={true}
                        open={this.state.showPicker}
                        date={this.state.date}
                        mode="date"
                        onConfirm={(d1) => {
                            this.onConfirm(d1.getDate() + "/" + d1.getMonth() + "/" + d1.getFullYear())
                            console.log(d1.getMonth())
                            this.setState({ date: d1, showPicker: false })
                        }}
                        onCancel={() => this.setState({ showPicker: false })}
                    />

                    <Text> Booking Amount</Text>
                    <TextInput value={this.state.amount} placeholder="Enter amount" onChangeText={this.amounts} />

                    <Text>Floor id</Text>
                    <Dropdown
                        data={this.state.filterfloors}
                        placeholder="Select floor"
                        labelField="label"
                        valueField="value"
                        value={this.state.value}

                        onChange={item => {
                            this.setState({ value: item.value });
                            this.onChange(item.value)
                        }} />

                    <Text>Room id</Text>
                    <Dropdown
                        data={this.state.froom}
                        placeholder="Select room"
                        labelField="label"
                        valueField="value"
                        value={this.state.val}
                        onChange={item => {
                            this.rooms(item.value)
                            this.setState({ val: item.value })
                        }}
                    />

                    <Text>Bed id</Text>
                    <Dropdown
                        data={this.state.fbed}
                        placeholder="Select bed"
                        labelField="label"
                        valueField="value"
                        value={this.state.v}
                        onChange={item => {
                            this.setState({ v: item.value })

                        }} />

                    <TouchableHighlight onPress={this.clickenter} style={{ marginTop: 10, margin: 10, borderRadius: 5, borderWidth: 1 }}>
                        <Text>Enter</Text>
                    </TouchableHighlight>


                </View>
            </View>}

            <View style={{ borderColor: 'blue', borderWidth: 1, padding: 10, marginTop: 10, flexDirection: 'row', justifyContent: 'space-between', position: 'relative', zIndex: 0 }}>
                <Text>Customer check-in</Text>
                <TouchableHighlight onPress={this.checkin} style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center', marginRight: 10 }}>
                    <Text>+</Text>
                </TouchableHighlight>
            </View>
            {
                this.state.showpop && <View style={{ position: 'absolute', backgroundColor: 'grey', width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>
                    <View style={{ width: 400, borderRadius: 5, borderWidth: 1, backgroundColor: '#ffffff', paddingTop: 15, paddingLeft: 10 }}>
                        <Text>Tenant Check-in</Text>
                        <Text>Joining Date</Text>
                        <TextInput placeholder="Select date" value={this.state.joindate ? this.state.joindate.toDateString() : ''}
                            onFocus={() => this.setState({ open: true })}
                        />
                        <DatePicker
                            modal={true}
                            open={this.state.open}
                            date={this.state.joindate}
                            mode="date"
                            onConfirm={(date) => {
                                this.setState({ joindate: date, open: false })
                                this.checkdate(date.getDate() + "/" + date.getMonth() + "/" + date.getFullYear())
                            }}
                            onCancel={() => { this.setState({ open: false }) }}
                        />

                        <Text>Floor name</Text>
                        <Dropdown data={this.state.litfloor}
                            placeholder="Select floor"
                            labelField="label"
                            valueField="value"
                            value={this.state.cvalue}

                            onChange={item => {
                                this.setState({ cvalue: item.value })
                                this.flor(item.value)
                            }}
                        />


                        <Text>Room Name</Text>
                        <Dropdown data={this.state.litroom}
                            placeholder="Select room"
                            labelField="label"
                            valueField="value"
                            value={this.state.cval}
                            onChange={item => {
                                this.setState({ cval: item.value })
                                this.bedd(item.value)
                            }}
                        />

                        <Text>Bed</Text>
                        <Dropdown data={this.state.litbed}
                            placeholder="Select bed"
                            labelField="label"
                            valueField="value"
                            value={this.state.cbed}
                            onChange={it => {
                                this.setState({ cbed: it.value })
                            }}
                        />

                        <Text>Advance amount</Text>
                        <TextInput value={this.state.advance} placeholder="Enter amount" onChangeText={this.advanceamount} />

                        <Text>Rental amount</Text>
                        <TextInput value={this.state.rental} placeholder="Enter amount" onChangeText={this.rentalamount} />

                        <TouchableHighlight onPress={this.checkinenter}>
                            <Text>Enter</Text>
                        </TouchableHighlight>


                    </View>
                </View>
            }

            <View style={{ borderColor: 'blue', borderWidth: 1, padding: 10, marginTop: 10, flexDirection: 'row', justifyContent: 'space-between', position: 'relative', zIndex: 0 }}>
                <TouchableOpacity onPress={this.chout}>
                    <Text>Check-out</Text>
                </TouchableOpacity>
            </View>
            {
                this.state.showup && <View style={{ position: 'absolute', width:'100%', height:'100%', justifyContent:'center', alignItems:'center', backgroundColor:'#dbdbdbC7' }}>
                    <View style={{width:350, backgroundColor:'#ffffff', borderWidth:1, borderRadius:5, padding:10}}>
                        <View style={{flexDirection:'row', justifyContent:'space-between'}}>
                            <Text>Check-out</Text>
                            <TouchableOpacity onPress={this.checkoutcancel} style={{width:20, height:20, borderRadius:10, borderWidth:1, justifyContent:'center', alignItems:'center'}}>
                                <Text>X</Text>
                            </TouchableOpacity>
                        </View>
                        
                        <Text>Request Date</Text>
                        <TextInput placeholder="Enter date" value={this.state.rqdate?this.state.rqdate.toDateString():''}
                        onFocus={()=>this.setState({checkpicker:true})} />
                        <DatePicker 
                        modal={true}
                        open={this.state.checkpicker}
                        date={this.state.rqdate}
                        mode="date"
                        onConfirm={(date)=>{
                            this.setState({rqdate:date, checkpicker:false})
                        }}
                        onCancel={()=>{this.setState({checkpicker:false})}}
                        />

                        <Text>Checkout date</Text>
                        <TextInput placeholder="Enter date" value={this.state.datecheckout?this.state.datecheckout.toDateString():''}
                        onFocus={()=>this.setState({datepick:true})}/>
                        <DatePicker modal={true}
                        open={this.state.datepick}
                        date={this.state.datecheckout}
                        mode="date"
                        onConfirm={(date)=>{
                            this.setState({datecheckout:date, datepick:false})
                        }}
                        onCancel={()=>{this.setState({datepick:false})}}
                        />
                        <Text>Reason</Text>
                        <View style={{borderWidth:1, borderRadius:5, width:300, height:80, marginLeft:10}}>
                            <TextInput value={this.state.reasons} placeholder="Add reason" onChangeText={this.reasontext}/>
                        </View>

                        <TouchableOpacity onPress={this.applycheckout} style={{width:80, height:50, borderWidth:1, borderRadius:5, justifyContent:'center', alignItems:'center', marginTop:10}}>
                            <Text>Check out</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            }
        </View>

    }

}
const style = StyleSheet.create({
    containter1: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    edit: {
        borderWidth: 1,
        borderRadius: 5,
        borderColor: 'blue',
        padding: 20,
    },
    mainview: {
        paddingTop: 10,
        position: 'relative',
        flex: 1,
        backgroundColor: '#ffffff'
    },
    mainview1: {
        marginTop: 10,
        borderWidth: 1,
        borderRadius: 5,
        borderColor: 'blue',
        padding: 20,
    },
    mainview1text: {
        fontSize: 15,
        fontWeight: 'bold'
    },



})
export default Customers;