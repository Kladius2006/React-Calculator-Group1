import React, { useState } from 'react';
import { StyleSheet, Text, View, useWindowDimensions, TextInput,TouchableOpacity,ScrollView } from 'react-native';
import {calculatet} from './calculateText';


export default function App()
{
  const {width, height} = useWindowDimensions();
  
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
    marginBottom: 40,
    justifyContent: 'space-between',
    gap: 20,
  },
  resultContainer:{
    width: '30%',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#000',
    backgroundColor: '#fff',
    padding: 15,
    alignContent: 'center',
  },
  RowBetweenContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: height * 0.005,
    marginTop: height * 0.005,
  },
  button: {
    backgroundColor: '#000000',
    padding: 10,
    borderRadius: 8,
    width: width * 0.2,
    alignItems: 'center',
    marginHorizontal: width * 0.02,
  },
  buttonText: {
    color: '#fff',
    fontSize: height * 0.01,
    fontWeight: 'bold',
  },
  });

  if(height>width){
    return (
      <View style={styles.containerPortrait}>
      <Text>Hello Idea</Text>

      <View style={styles.RowBetweenContainer}>
      <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>-</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>*</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>/</Text>
      </TouchableOpacity>
      </View>


    
      </View>
    );
  }
  if(width>height){
    return(
      <View style={styles.containerLandscape}>
      <Text>Hello everyone</Text>

      <View style={styles.RowBetweenContainer}>
      <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>-</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>*</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>/</Text>
      </TouchableOpacity>
      </View>

      </View>
    )
  }
}
