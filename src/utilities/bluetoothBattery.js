import { NativeModules, Platform } from 'react-native';

const { BluetoothBattery } = NativeModules;

export const getConnectedDeviceInfo = async () => {
  try {
    const deviceInfo = await BluetoothBattery.getConnectedDeviceInfo();
    return JSON.parse(deviceInfo);
  } catch (error) {
    console.log("error");
    throw error;
  }
};
