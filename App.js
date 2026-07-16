
import { DrawerActions } from '@react-navigation/native';

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View ,TouchableOpacity,ScrollView} from 'react-native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './screens/HomeScreen';
import QuizOption from './screens/QuizOptionScreen';
import QuizScreen from './screens/QuizQuestionsScreen';
import OtherAppsScreen from './screens/OtherAppsScreen';

import Score from './screens/ScoreScreen';

import AboutScreen from './screens/AboutScreen';
const Stack = createNativeStackNavigator();

function Home( {navigation}) {
  return (
   


  


      <Stack.Navigator
      
         screenOptions={{
          headerShown: true, 
          headerTitleAlign: 'center',
          headerTitle: "Geography Quiz ",
          headerStyle: { backgroundColor: '#542f14' },
          headerTintColor: '#fff',

          headerRight: () => (
              <TouchableOpacity
                onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                style={{ marginRight: 15 }}
              >
                <Text style={{ fontSize: 30, color: '#fff' }}>☰</Text>
              </TouchableOpacity>
            ),
    
   
    // hides drawer header only
  }}
      

      >
        <Stack.Screen name='Home' component={HomeScreen}/>

        <Stack.Screen name='QuizOption' component={QuizOption}/>

        <Stack.Screen name='QuizScreen' component={QuizScreen}/>

        <Stack.Screen name='Score' component={Score}/>
        <Stack.Screen name='About' component={AboutScreen}/>





      </Stack.Navigator>





  
  );
}



function About({navigation}){

   return (
   


  


      <Stack.Navigator
      
         screenOptions={{
          headerShown: true, 
          headerTitleAlign: 'center',
          headerTitle: "Geography Quiz ",
          headerStyle: { backgroundColor: '#542f14' },
          headerTintColor: '#fff',

          headerRight: () => (
              <TouchableOpacity
                onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                style={{ marginRight: 15 }}
              >
                <Text style={{ fontSize: 30, color: '#fff' }}>☰</Text>
              </TouchableOpacity>
            ),
    
   
    // hides drawer header only
  }}
      

      >
       
        <Stack.Screen name='About' component={AboutScreen}/>





      </Stack.Navigator>





  
  );





}



function OtherApps({navigation}){

   return (
   


  


      <Stack.Navigator
      
         screenOptions={{
          headerShown: true, 
          headerTitleAlign: 'center',
          headerTitle: "Geography Quiz ",
          headerStyle: { backgroundColor: '#542f14' },
          headerTintColor: '#fff',

          headerRight: () => (
              <TouchableOpacity
                onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                style={{ marginRight: 15 }}
              >
                <Text style={{ fontSize: 30, color: '#fff' }}>☰</Text>
              </TouchableOpacity>
            ),
    
   
    // hides drawer header only
  }}
      

      >
       
        <Stack.Screen name='About' component={OtherAppsScreen}/>





      </Stack.Navigator>





  
  );





}



const Drawer = createDrawerNavigator()



export default function App() {
  return (
   


    <NavigationContainer

          

    
    >


      <Drawer.Navigator

         screenOptions={{
        headerTitle: "Life Sciences Quiz ",
        headerTitleAlign: "center",
        headerStyle: { backgroundColor: "#542f14" },
        headerTintColor: "#fff", // this controls the back arrow color
        headerShown:false,
        





      }}
      
      
      
      >


        <Drawer.Screen name='Home' component={Home}/>

        <Drawer.Screen name='About' component={About}/>

         <Drawer.Screen name='Other Apps' component={OtherApps}/>






      </Drawer.Navigator>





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
