import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import colors from '../utils/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SCREEN_PATH } from '../utils/constants';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../utils/types';
import { StackNavigationProp } from '@react-navigation/stack';

const SplshScreen = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

    useEffect(() => {
      checknavigation();
    }, [])
    
    const checknavigation = async() => {
        const value_screen = await AsyncStorage.getItem(SCREEN_PATH.DRAW);
        console.log("value_screen",value_screen);
        if (String(value_screen) === SCREEN_PATH.DRAW) {
            navigation.replace('Draw')
            return
        }else{
            navigation.navigate('Oneonboardscreen')
            return
        }
    }
  return (
    <ActivityIndicator color={colors.darkViloite6200Color} size={20}/>
  )
}

export default SplshScreen

const styles = StyleSheet.create({})