import { StyleSheet, View , Text, SafeAreaView, Platform } from 'react-native';
import CustomButton from './Components/Custombutton/Custombutton'; 


export default function App() {
 
 
  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
      <View style={[styles.box]}>
        <Text style={styles.text}>Welcome!</Text>
        <CustomButton title={'Press Me'} onPress={() => alert('Pressed')}/>
      </View>
    </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safeContainer:{
flex:1, 
backgroundColor: 'plum',
  },
  container: {
    flex: 1,
    backgroundColor: 'plum',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  box:{
    padding: 20,
  },
  text: {
    ...Platform.select({
      ios:{
        color: 'white',
        fontSize: 24,
        fontStyle: 'italic', 
        
      },
      android:{
        color: 'green',
        fontSize: 18,
      }
    }),
    fontWeight:"bold",
    textAlign:"center",
  },
});
