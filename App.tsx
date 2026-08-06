import React, { useState } from 'react';
import { StyleSheet, Text, View, useWindowDimensions, TextInput,TouchableOpacity,ScrollView } from 'react-native';
import {calculatet} from './calculateText';

export default function App() 
{
  const {width, height} = useWindowDimensions();
  
  if(height>width){
    return (
      <View style={styles.containerPortrait}>
      <Text>Hello Idea</Text>
      </View>
    );
  }
  if(width>height){
    return(
      <View style={styles.containerLandscape}>
      <Text>Hello everyone</Text>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  containerPortrait: {
    flexDirection: 'column',
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerLandscape: {
    flexDirection: 'row',
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
