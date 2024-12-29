// App.js
import './gesture-handler';
import React,{useEffect,useState} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from './src/screens/splashScreen/SplashScreen';
import HomeScreen from './src/screens/homeScreen/HomeScreen';
import {handleNotificationEvents, requestPermission,initializeSound,setCategories} from './src/utilities/NotificationService'
import { TuneProvider } from '../TwinsEarPlug/src/utilities/TuneContext';
import { AppState } from 'react-native';
import notifee, { EventType } from '@notifee/react-native';


const Stack = createStackNavigator();

const App = () => {
  const [appState, setAppState] = useState(AppState.currentState);

  useEffect(() => {
    // Handle notification events
    handleNotificationEvents();

    // AppState change listener for background handling
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      setAppState(nextAppState);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    // Handle background notification events
    if (appState === 'background') {
      notifee.onBackgroundEvent(async ({ type, detail }) => {
        if (type === EventType.ACTION_PRESS) {
          console.log('User pressed a notification action:', detail.pressAction);
        }
      });
    }
  }, [appState]);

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

