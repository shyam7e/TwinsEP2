import React, { useEffect, useState, useCallback } from 'react';
import { SafeAreaView, StyleSheet, Text, Image, ScrollView, View, Linking, TouchableOpacity, Platform, Dimensions } from 'react-native';
import Logo from '../../../assets/images/logo.png';
import { colors } from '../../config/styles';
import RoundedButton from '../../components/RoundedButton';
import AlarmSwitch from '../../components/AlarmSwitch';
import TuneGallery from '../../components/TuneGallery';
import DatePicker from 'react-native-date-picker';
import { playSound, setAlarm, stopAlarmSound } from '../../utilities/NotificationService'; // Updated import
import Donut from '../../components/CircularProgress';
import notifee, { EventType, TriggerType, AndroidImportance } from '@notifee/react-native';

const HomeScreen = () => {
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [selectedTune, setSelectedTune] = useState(null); // Selected tune
  const [isPlaying, setIsPlaying] = useState(false); // Manage sound state
  const [isConnected,setIsConnected]=useState(false)
  const screenHeight = Dimensions.get('window').height; // Get screen height

  const radius = (screenHeight * 0.35) / 2.1; // 35% of height divided by 2 to get radius

  // Use the custom hook for sound management
  const doit=()=>{
    notifee.displayNotification({
      title: '<p style="color: #4caf50;"><b>Styled HTMLTitle</span></p></b></p> &#128576;',
      subtitle: '&#129395;',
      body:
        'The <p style="text-decoration: line-through">body can</p> also be <p style="color: #ffffff; background-color: #9c27b0"><i>styled too</i></p> &#127881;!',
      android: {
        channelId:"alarm",
        color: '#4caf50',
        actions: [
          {
            title: '<b>Dance</b> &#128111;',
            pressAction: { id: 'dance' },
          },
          {
            title: '<p style="color: #f44336;"><b>Cry</b> &#128557;</p>',
            pressAction: { id: 'cry' },
          },
        ],
      },
    });
  }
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
  

  useEffect(() => {
    if (selectedTune) {
      // Automatically stop the current sound and play the selected tune
      playSound(selectedTune);
      setIsPlaying(true); // Update the state to reflect the sound is playing
    }
  }, [selectedTune]);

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
    setAlarm('Morning Alarm', 'Time to wake up!', hour, minute, selectedTune);
    setOpen(false);
  };

  const handleSetAlarm = () => {
    setAlarm('Morning Alarm', 'Time to wake up!', 7, 0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.container}>
    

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
        <TouchableOpacity onPress={doit}>
          <Text style={styles.setAlarmText}>Set alarm</Text>
        </TouchableOpacity>
        <AlarmSwitch setOpen={setOpen} date={date} />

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
