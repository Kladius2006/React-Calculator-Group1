import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

export default function App() 
{
  const {width, height} = useWindowDimensions();
  
  if(height>width){
    return (
      <View style={styles.containerPortrait}>
      <Text>Hello everyone</Text>
      <StatusBar style="auto" />
      </View>
    );
  }
  if(width>height){
    return(
      <View style={styles.containerLandscape}>
      <Text>Hello everyone</Text>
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
