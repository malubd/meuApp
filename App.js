import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();


function loginScreen({navigation}){
return(
  <View>
    <Text>Tela de Login</Text>
    <TouchableOpacity onPress={() => navigation.navigate('Home')}> 
      <Text>Entrar</Text>
    </TouchableOpacity>
  </View>
)

}

function homeScreen(){
  return(
    <View>
    <Text> homeScreen </Text>
    </View>
  );
}



export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={loginScreen}/>
        <Stack.Screen name="Home" component={homeScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
