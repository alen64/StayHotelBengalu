import React from "react";
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native'


class MoviePage extends React.Component {

    constructor(props) {
        super(props)
        
        this.state = {
            movie: [{id: 1, name: 'Coole', release: '2025', budget: '300', actor: 'Rajini'},
                {id: 2, name: 'Ganguva', release: '2025', budget: '300', actor: 'Surya'},
                {id: 3, name: 'Goat', release: '2025', budget: '290', actor: 'Vijay'},
                {id: 4, name: 'GBA', release: '2025', budget: '290', actor: 'Ajith'}]
        }

        this.addMovie = this.addMovie.bind(this);
    }

    addMovie() {
        var movieName = "Yaanai"
        var id = this.state.movie.length + 1
        var release = '2025'
        var budget = 150
        var actor = 'Arun Vijay'

        var obj = {id: id, name: movieName, release: release, budget: budget, actor: actor}

        this.setState({
            movie: [...this.state.movie, obj]
        })

        console.log("added item")

    }


    render() {
        return <View style={style.contain}>
            {
                this.state.movie.map(item => {
                    return <View key={item.id} style={style.container}>
                        <Text style={style.text}>{item.id} - {item.name}</Text>
                        <Text>{item.actor}</Text>
                    </View>
                })
            }

            <TouchableOpacity style={style.button} onPress={this.addMovie}>
                <Text style={style.buttonText}>Add Movie</Text>
            </TouchableOpacity>
        </View>
    }
}

const style=StyleSheet.create({
    container:{
        flexDirection:'row',
        justifyContent:'space-between',
        paddingLeft:5,
        paddingRight:10,
        paddingTop:2,
        width: '100%'
    },

    text: {
        fontSize: 18
    },

    contain:{
        paddingTop:20,
        alignItems: 'center',
    },
    button: {
        backgroundColor: '#00538a',
        marginTop: 15,
        paddingTop: 5,
        paddingBottom: 5,
        paddingLeft: 10,
        paddingRight: 10,
        borderRadius: 5
    },
    buttonText: {
        color: '#FFFFFF'
    }

})

export default MoviePage