import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react';
import BootSplash from "react-native-bootsplash";
import Draw from './src/screens/Draw';
import NavigationFile from './src/navigationFile/NavigationFile';

const App = () => {
  useEffect(() => {
    const init = async () => {
      
    };

    init().finally(async () => {
      await BootSplash.hide({ fade: true });
      console.log("BootSplash has been hidden successfully");
    });
  }, []);
  return (
    <>
    <StatusBar hidden={true}/>
    <NavigationFile/>
    </>
  )
}

export default App

const styles = StyleSheet.create({})