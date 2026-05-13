import { View, Text } from 'react-native'
import React from 'react'
import { Slot } from 'expo-router'
import {useFonts} from 'expo-font'
import { Colors } from '@/constants/theme'
import { StatusBar } from 'expo-status-bar';
import { globalStyles } from '@/styles/global-styles'
const RootLayout = () => {
  // const [loaded]=useFonts({
  //   SpaceMono: require('../assets/fonts/')
  // })
  // if (!loaded) {
  //   return null
  // }
  return (
    <View style={globalStyles.background}>
      <Text style={{fontSize:30}}>_layout</Text>
      {/* renderizamos el index.tsx */}
      <Slot/>
      <Text style={{fontSize:30}}>Footer</Text>
      <StatusBar style='light'/>
    </View>
  )
}

export default RootLayout