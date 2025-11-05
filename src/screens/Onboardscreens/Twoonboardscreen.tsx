import { ImageBackground, StyleSheet, Text, useWindowDimensions, View } from 'react-native'

import React from 'react'
import onBoardtwoNext from '../../assets/images/onBoardtwoNext.png';
import { useStyles } from '../../utils/styles';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import SpringButton from '../../components/SpringButton';
import { RootStackParamList } from '../../utils/types';


const Twoonboardscreen = () => {
  const AppStyle = useStyles();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const {height,width} = useWindowDimensions();
  return (
    <ImageBackground source={onBoardtwoNext} style={[AppStyle.commonFlexOne]}>
      <SpringButton
        text=''
        onPress={()=>{
          navigation.navigate('Threeonboardscreen');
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