/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import { requestPermission, setCategories } from './src/utilities/NotificationService';
const initializeApp = async () => {
    await requestPermission(); // Request notification permissions
    await setCategories(); // Set notification categories
  };
  initializeApp();

AppRegistry.registerComponent(appName, () => App);
