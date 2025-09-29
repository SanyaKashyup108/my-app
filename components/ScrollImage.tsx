import { View, Text } from 'react-native'
import React from 'react'
import {  Image } from 'react-native'
import { StyleSheet } from 'react-native'

const ScrollImage = () => {
  return (
    <View>
      <View>
          <View style={styles.container1}>
             <Image
             style={styles.image}
               source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbnUheL6Gz4BOy-uR6-BZ8KFIYVVDn-18ciQ&s"}}
              />
                <Image
             style={styles.image}
               source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbnUheL6Gz4BOy-uR6-BZ8KFIYVVDn-18ciQ&s"}}
              />
               </View>
      
          <View style={styles.container2}>
                <Image
             style={styles.image}
               source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbnUheL6Gz4BOy-uR6-BZ8KFIYVVDn-18ciQ&s"}}
              />
          </View>
          <View style={styles.container3}>
        <Image
             style={styles.image}
               source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbnUheL6Gz4BOy-uR6-BZ8KFIYVVDn-18ciQ&s"}}
              />
                <Image
             style={styles.image}
               source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvV43iwYati0HglnFQYfMCKv_OqmU80ZIswQ&s"}}
              />
                <Image
             style={styles.image}
               source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvV43iwYati0HglnFQYfMCKv_OqmU80ZIswQ&s"}}
              />
          </View>
         </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container1: {
    aspectRatio:2,
    flexDirection: 'row',
    flex: 1,
    gap:6,
    paddingTop:2,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
    container2: {
    aspectRatio:1,
    flexDirection: 'row',
    flex: 1,
    gap:2,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
    container3: {
    aspectRatio:3,
    flexDirection: 'row',
    flex: 1,
    gap:6,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    flex: 1,
    width: '100%',
    height: 170,
    resizeMode: 'cover',    
    backgroundColor: '#0553',
    objectFit: 'cover',
    borderRadius: 10,
  },
});

export default ScrollImage