import React, { useState } from 'react';
import { StyleSheet, Text, View, useWindowDimensions, TextInput,TouchableOpacity,ScrollView } from 'react-native';
import {calculatet} from './calculateText';


export default function App()
{
 const {width, height} = useWindowDimensions();
 const [num1 , setNUm1] = useState<string>('');
 const [num2 , setNUm2] = useState<string>('');
 const [operator , setOperator] = useState<string>('');
  if(height>width){
   return (
    <View style={styles.containerPortrait}>

     <Text style={styles.title}>Calculator</Text>
     <View style={styles.inputRow}>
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
      <View style={styles.resultContainer}>
      </View>

    </View>

     <StatusBar style="auto" />
    </View>
   );
 }
 if(width>height){
   return(
     <View style={styles.containerLandscape}>
       <Text style={styles.resultText}>Calculator</Text>
     <StatusBar style="auto" />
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
   justifyContent: 'flex-start',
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
 },
  inputRow:{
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
  resultText:{
    color:'#000',
    fontSize: 20,
    textAlign: 'center',
    alignSelf: 'center',
  },
  

});



