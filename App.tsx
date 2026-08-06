import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

export default function App() 
{
  const {width, height} = useWindowDimensions();
  
  if(height>width){
    return (
      <View style={styles.containerPortrait}>
      <Text style={styles.title}>Calculator</Text>
      <StatusBar style="auto" />
      </View>
    );
  }
  if(width>height){
    return(
      <View style={styles.containerLandscape}>
        <View>
      <Text style={styles.title}>Calculator</Text>
        </View>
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
});
