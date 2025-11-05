import { ImageBackground, StyleSheet, Text, useWindowDimensions, View } from 'react-native'

import React from 'react'
import onboardingThreeNext from '../../assets/images/onboardingThreeNext.png';
import { useStyles } from '../../utils/styles';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import SpringButton from '../../components/SpringButton';
import { RootStackParamList } from '../../utils/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SCREEN_PATH } from '../../utils/constants';


const Twoonboardscreen = () => {
  const AppStyle = useStyles();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const {height,width} = useWindowDimensions();
  return (
    <ImageBackground source={onboardingThreeNext} style={[AppStyle.commonFlexOne]}>
      <SpringButton
        text=''
        onPress={async()=>{
          await AsyncStorage.setItem(SCREEN_PATH.DRAW,SCREEN_PATH.DRAW);
          navigation.replace('Draw');
        }}
        styleView={[{
          flex:1
        }]}
      />
    </ImageBackground>
  )
}

export default Twoonboardscreen

const styles = StyleSheet.create({})