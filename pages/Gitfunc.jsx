import axios from "axios";
import React, { useEffect, useState } from "react";
import { ScrollView, View, TouchableHighlight, Image, Text, TextInput } from "react-native";
import Gitmediate from './Gitmediate'

function Gitfunc(props) {

    const [gitUsers, setgit] = useState([]);
    const [search, setsearch]= useState();

    const [searchgit, setsearchgit]= useState([]);


    useEffect(() => {
        axios.get('https://api.github.com/users').then(r => {
            if (r.status == 200) {
                console.log(r)
                setgit(r.data)
                setsearchgit(r.data)
            }
        })

    }, [])

    function tsearch(value){
        setsearch(value)

        if (gitUsers.length > 0) {
            const sorted = gitUsers.filter((item) => {
               
            console.log(item)
            return item.login.includes(value)
        })
            setsearchgit(sorted)
        }
    }



    return <View>
        <TextInput  value={search} placeholder="Search" onChangeText={tsearch} />
        <ScrollView>
            {
                searchgit.map(i => {
                    return <View key={i.id}>
                        <Gitmediate item={i}/>
                    </View>
                })

            }

        </ScrollView>

    </View>
}



export default Gitfunc;