import { ImageBackground, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native'

import React from 'react'
import onboardOneNext from '../../assets/images/onboardOneNext.png';
import { useStyles } from '../../utils/styles';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import SpringButton from '../../components/SpringButton';
import { RootStackParamList } from '../../utils/types';
import colors from '../../utils/colors';


const Oneonboardscreen = () => {
  const AppStyle = useStyles();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const {height,width} = useWindowDimensions();
  return (
    <ImageBackground source={onboardOneNext} style={[AppStyle.commonFlexOne]}>

      <SpringButton
        text=''
        onPress={()=>{
          navigation.navigate('Twoonboardscreen');
        }}
        styleView={[{
          flex:1
        }]}
      />
    </ImageBackground>
  )
}

export default Oneonboardscreen

const styles = StyleSheet.create({})