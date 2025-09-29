import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import Navbar from '@/components/Navbar'
import ScrollImage from '@/components/ScrollImage'


const index = () => {
  return (
    <ScrollView>
      <Navbar/>
      <ScrollImage/>
      <ScrollImage/>
      <ScrollImage/>
    </ScrollView>
  )
}

export default index