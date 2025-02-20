import React, { useEffect, useState, useCallback } from 'react';
import { SafeAreaView, StyleSheet, Text, Image, ScrollView, View, Linking, TouchableOpacity, Platform,Button, Dimensions } from 'react-native';
import Logo from '../../../assets/images/logo.png';
import { colors } from '../../config/styles';
import RoundedButton from '../../components/RoundedButton';
import AlarmSwitch from '../../components/AlarmSwitch';
import TuneGallery from '../../components/TuneGallery';
import DatePicker from 'react-native-date-picker';
import { playSound, setAlarm, stopAlarmSound } from '../../utilities/NotificationService'; // Updated import
import Donut from '../../components/CircularProgress';
import notifee, { EventType, TriggerType, AndroidImportance } from '@notifee/react-native';
import { getConnectedDeviceInfo } from '../../utilities/bluetoothBattery';

const HomeScreen = () => {
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [selectedTune, setSelectedTune] = useState(null); // Selected tune
  const [isPlaying, setIsPlaying] = useState(false); // Manage sound state
  const [isConnected,setIsConnected]=useState(false)
  const screenHeight = Dimensions.get('window').height; // Get screen height
  const [isAlarmSet, setIsAlarmSet] = useState(false);

  const radius = (screenHeight * 0.35) / 2.1; // 35% of height divided by 2 to get radius
  const [deviceInfo, setDeviceInfo] = useState(null);

  // Use the custom hook for sound management
  
  // Open Bluetooth settings
  const openBluetoothSettings = async () => {
    try {
      if (Platform.OS === 'ios') {
        await Linking.openURL('App-Prefs:root=Bluetooth');
      } else if (Platform.OS === 'android') {
        const result = await Linking.sendIntent("android.settings.BLUETOOTH_SETTINGS");

        if (result) {
          console.log('Bluetooth settings opened');
        } else {
          console.error('Failed to open Bluetooth settings on Android');
        }
      }
    } catch (error) {
      console.error('Error opening Bluetooth settings:', error);
    }
  };
  
  const fetchBluetoothDeviceInfo = async () => {
    try {
      const info = await getConnectedDeviceInfo();
      setDeviceInfo(info);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (selectedTune) {
      // Automatically stop the current sound and play the selected tune
      playSound(selectedTune);
      setIsPlaying(true); // Update the state to reflect the sound is playing
    }
  }, [selectedTune]);

  useEffect(() => {
    if (isAlarmSet) {
      // Use the onConfirm logic to set the alarm when enabling
      const selectedDate = date; // Use the currently selected date
      setDate(selectedDate);
      const hour = selectedDate.getHours();
      const minute = selectedDate.getMinutes();
  
      // Set the alarm
      setAlarm('Morning Alarm', 'Time to wake up!', hour, minute, selectedTune);
      setOpen(false);
      console.log('Alarm set for:', selectedDate);
    } else {
      // Cancel all notifications when disabling
      notifee.cancelAllNotifications().then(() => {
        console.log('All notifications canceled.');
      });
    }
  }, [isAlarmSet]); // Dependency array to watch changes in isAlarmSet

  
  // Handle play/stop button
  const handlePlayStop = () => {
   
      console.log("selectedTune",selectedTune)
      playSound(selectedTune || 'bloom.wav'); // Play selected tune or default sound
      setIsPlaying(true); // Update state when playing
    
  };

  // Handle alarm confirmation
  const onConfirm = (selectedDate) => {
    setDate(selectedDate);
    const hour = selectedDate.getHours();
    const minute = selectedDate.getMinutes();

    // Set the alarm
    setAlarm('Morning Alarm', 'Time to wake up!', hour, minute, selectedTune,isAlarmSet);
    setOpen(false);
  };

  const handleSetAlarm = () => {
    setAlarm('Morning Alarm', 'Time to wake up!', 7, 0);
  };

  useEffect(()=>{
console.log("isAlarmSet",isAlarmSet)
  },[isAlarmSet])
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.container}>
    
 {/* <View style={{ padding: 20 }}>
      <Button title="Get Bluetooth Device Info" onPress={fetchBluetoothDeviceInfo} />
      {deviceInfo && (
        <Text>
          Device Name: {deviceInfo.name}, Battery: {deviceInfo.battery}%
        </Text>
      )}
    </View> */}

        <DatePicker
          modal
          mode="time"
          open={open}
          date={date}
          onConfirm={onConfirm}
          onCancel={() => setOpen(false)}
          style={styles.datePicker}
          title={'Select Alarm'}
        />
       <View style={styles.imageContainer}>
       <Donut percentage={75} radius={radius} strokeWidth={8} color={colors.secondary} textColor="white" imageSource={Logo} style={styles.logo}/>
       </View>
        <RoundedButton title={!isConnected?'CONNECT':"CONNECTED"} onPress={openBluetoothSettings}/>
          <Text style={styles.setAlarmText}>Set alarm</Text>
        <AlarmSwitch setOpen={setOpen} date={date} isAlarmSet={isAlarmSet} setIsAlarmSet={setIsAlarmSet}/>

        <Text style={styles.setAlarmText}>
          Select a white noise option below for an enhanced sleep experience. Press play to start.
        </Text>
        <TuneGallery setSelectedTune={setSelectedTune} />
      </ScrollView>
      <RoundedButton disabled={selectedTune?false:true}  title={isPlaying ? 'Stop' : 'Play'} onPress={() => {
            if (isPlaying) {
              stopAlarmSound(); // Stop sound if it's playing
            } else {
             playSound(selectedTune); // Play sound if it's not playing
            }
            setIsPlaying(!isPlaying); // Toggle play state
          }} />
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  logo: {
    height: '35%',
  },
  setAlarmText: {
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
    fontFamily: 'Nunito-Regular',
    paddingHorizontal: 16,
  },
  progressBarContainer: {
    position: 'absolute',
  },
  datePicker: {
    backgroundColor: 'black',
    borderRadius: 10,
  },
  imageContainer:{
    marginVertical:5,
    
  }
});
