import { View, Text, TouchableOpacity,Image } from 'react-native'
import { Ionicons } from '@expo/vector-icons';
import React from 'react'

const Navbar = () => {
  return (
    <View>

        <View style={{height:1,backgroundColor:'black', padding: 40, flexDirection: 'row',justifyContent: 'space-between',alignItems: 'center',}}>
            <TouchableOpacity>
                <Ionicons name="arrow-back" size={20} color="white" />
            </TouchableOpacity>

            <Image
             style={{width:50,height:50,alignSelf:'center' , borderRadius: 100,}}
               source={{uri:"https://sm.ign.com/ign_pk/cover/a/avatar-gen/avatar-generations_rpge.jpg"}}
              />
              
        </View>
        <View style={{flexDirection:'row',justifyContent:'space-between',alignItems: 'center', backgroundColor:'black',paddingTop:40, paddingBottom:40, paddingHorizontal: 20,}}>
      
            <Text style={{color:'gray'}} >Following</Text>
      <Text style={{color:'white',fontSize:30,}} >SAVED</Text>
         <Text style={{color:'gray'}} >Following</Text>
      </View>
    </View>
  )
}

export default Navbar