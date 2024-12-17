// App.js
import './gesture-handler';
import React,{useEffect} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from './src/screens/splashScreen/SplashScreen';
import HomeScreen from './src/screens/homeScreen/HomeScreen';
import {handleNotificationEvents, requestPermission,initializeSound,setCategories} from './src/utilities/NotificationService'
import { TuneProvider } from '../TwinsEarPlug/src/utilities/TuneContext';

const Stack = createStackNavigator();

const App = () => {
  useEffect(() => {
    setCategories();
    initializeSound();
    requestPermission(); // Request permission when the app starts
  }, []);

  useEffect(()=>{
    handleNotificationEvents();
  },[])
  return (
    <TuneProvider >
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }} // Hide header on SplashScreen
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen} // Your main screen
          options={{ title: 'Home' ,headerShown:false}}
        />
      </Stack.Navigator>
    </NavigationContainer>
    </TuneProvider>
  );
};

export default App;
