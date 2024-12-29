import { PermissionsAndroid, Platform, Alert } from 'react-native';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';

// Global function to request Bluetooth permissions
export const requestBluetoothPermissions = async () => {
  if (Platform.OS === 'android') {
    try {
      // Request Bluetooth permissions on Android
      const bluetoothPermission = await request(PERMISSIONS.ANDROID.BLUETOOTH_CONNECT);
      const locationPermission = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
      
      if (
        bluetoothPermission === RESULTS.GRANTED &&
        locationPermission === RESULTS.GRANTED
      ) {
        console.log('Bluetooth and Location permissions granted');
      } else {
        Alert.alert('Permissions Denied', 'Bluetooth and Location permissions are required to use Bluetooth features.');
      }
    } catch (error) {
      console.error('Error requesting Bluetooth permissions', error);
      Alert.alert('Permission Error', 'Failed to request Bluetooth permissions.');
    }
  } else if (Platform.OS === 'ios') {
    // For iOS, request Bluetooth permissions
    try {
      const bluetoothPermission = await request(PERMISSIONS.IOS.BLUETOOTH_ALWAYS);
      if (bluetoothPermission === RESULTS.GRANTED) {
        console.log('Bluetooth permission granted on iOS');
      } else {
        Alert.alert('Permissions Denied', 'Bluetooth permission is required to use Bluetooth features.');
      }
    } catch (error) {
      console.error('Error requesting Bluetooth permission on iOS', error);
      Alert.alert('Permission Error', 'Failed to request Bluetooth permission on iOS.');
    }
  }
};

