import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Oneonboardscreen from '../screens/Onboardscreens/Oneonboardscreen'
import Twoonboardscreen from '../screens/Onboardscreens/Twoonboardscreen'
import Threeonboardscreen from '../screens/Onboardscreens/Threeonboardscreen'
import Draw from '../screens/Draw'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createStaticNavigation } from '@react-navigation/native'
import SplshScreen from '../screens/SplshScreen'

const RootStack = createNativeStackNavigator({
  initialRouteName: 'SplshScreen',
  screenOptions: {
    headerShown:false
  },
  screens: {
    SplshScreen:{
      screen:SplshScreen,
    },
    Oneonboardscreen: {
      screen: Oneonboardscreen,
    },
    Twoonboardscreen: {
      screen: Twoonboardscreen,
    },
    Threeonboardscreen: {
      screen: Threeonboardscreen,
    },
    Draw: {
      screen: Draw,
    },
  },
});

const NavigationFile = createStaticNavigation(RootStack);



export default NavigationFile

const styles = StyleSheet.create({})