import { useState } from 'react';
import { StyleSheet, Text,TextInput, View, useWindowDimensions, TouchableOpacity,ScrollView} from 'react-native';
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
   justifyContent: 'flex-start',
 },
 RowBetweenContainer: {
   flexDirection: 'row',
   justifyContent: 'space-between',
   marginBottom: height * 0.01,
   marginTop: height * 0.01,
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
 title: {
   fontSize: 20,
   fontWeight: 'bold',
   color: '#000',
   textAlign: 'center',
   marginBottom: 20,
   marginTop: 50,
 },
 containerLandscape: {
   flexDirection: 'row',
   flex: 1,
   backgroundColor: '#fff',
   justifyContent: 'center',
 },
 input:{
   width: '20%',
   backgroundColor: '#fff',
   borderWidth: 1,
   borderRadius: 8,
   borderColor: '#000',
   fontSize: 22,
   textAlign: 'center',
   padding: 10,
   marginHorizontal: width * 0.02,
  },
  resultContainer:{
    width: '30%',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#000',
    backgroundColor: '#fff',
    padding: 15,
    alignContent: 'center',
    marginHorizontal: width * 0.02,
  },
  resultText:{
    color:'#000',
    fontSize: 20,
    textAlign: 'center',
    alignSelf: 'center',
  },
  leftPanel:{
    flex: 1,
    paddingLeft: width * 0.01,
    paddingRight: width * 0.01,
    justifyContent: 'flex-start',
  }
  });

 const [num1 , setNUm1] = useState<string>('');
 const [num2 , setNUm2] = useState<string>('');
 const [operator , setOperator] = useState<string>('');
  if(height>width){
   return (
    <View style={styles.containerPortrait}>

     <Text style={styles.title}>Calculator</Text>
     <View style={styles.RowBetweenContainer}>
        <TextInput style={styles.input}
           keyboardType='numeric'
           onChangeText = {setNUm1}
           value = {num1}>
        </TextInput>

        <Text style={styles.resultText}>{operator}</Text>

       <TextInput style={styles.input}
           keyboardType='numeric'
           onChangeText = {setNUm2}
           value = {num2}>
       </TextInput>
       <Text style={styles.resultText}>=</Text>
      <View style={styles.resultContainer}></View>
      </View>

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
      
     <View style={styles.leftPanel}>
     <Text style={styles.title}>Calculator</Text>
     <View style={styles.RowBetweenContainer}>
        <TextInput style={styles.input}
           keyboardType='numeric'
           onChangeText = {setNUm1}
           value = {num1}>
        </TextInput>

        <Text style={styles.resultText}>{operator}</Text>

       <TextInput style={styles.input}
           keyboardType='numeric'
           onChangeText = {setNUm2}
           value = {num2}>
       </TextInput>
       <Text style={styles.resultText}>=</Text>
      <View style={styles.resultContainer}></View>
      </View>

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

     </View>
   )
 }
}



