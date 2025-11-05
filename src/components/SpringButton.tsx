import { Animated, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native'
import React, { useRef } from 'react'
import { SpringButtonProps } from '../utils/types';
import colors from '../utils/colors';




const SpringButton = (props:SpringButtonProps) => {
    const scale = useRef(new Animated.Value(1)).current; // Initialize animation value
  
    const handlePressIn = () => {
      Animated.spring(scale, {
        toValue: 0.9, // Scale down
        useNativeDriver: true,
      }).start();
    };
  
    const handlePressOut = () => {
      Animated.spring(scale, {
        toValue: 1, // Scale back to original
        friction: 3, // Adjust spring friction
        tension: 40, // Adjust spring tension
        useNativeDriver: true,
      }).start();
    };
  
    return (
        <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={props.onPress} style={[props.mainViewStyle]} disabled={props.disabled}>
          <Animated.View style={[styles.button,props.styleView ,{ transform: [{ scale }] }]}>
            <Text style={[styles.buttonText,props.textStyle]}>{props.text}</Text>
          </Animated.View>
        </TouchableWithoutFeedback>
     
    );
  };
  
  export default SpringButton

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.whiteCode,
      },
      button: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        // elevation: 5,
      },
      buttonText: {
        color: colors.whiteCode,
        fontSize: 18,
        fontWeight: 'bold',
      },
})
