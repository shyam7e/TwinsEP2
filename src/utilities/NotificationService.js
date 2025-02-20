import notifee, { EventType, TriggerType, AndroidImportance } from '@notifee/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import Sound from 'react-native-sound';

let alarmSound; // Declare alarmSound globally
const defaultAlarmSound="bloom.wav"
// Function to load the sound
const loadSound = async (soundFile) => {
  return new Promise((resolve, reject) => {
    let sound;

    // Handle iOS and Android differently
    if (Platform.OS === 'ios') {
      sound = new Sound(soundFile, Sound.MAIN_BUNDLE, (error) => {
        if (error) {
          console.error(`Failed to load the sound file (${soundFile}):`, error);
          reject(error);
        } else {
          resolve(sound);
        }
      });
    } else if (Platform.OS === 'android') {
      sound = new Sound(soundFile, Sound.RAW, (error) => {
        if (error) {
          console.error(`Failed to load the sound file (${soundFile}):`, error);
          reject(error);
        } else {
          resolve(sound);
        }
      });
    }
  });
};

export async function setCategories() {
  await notifee.setNotificationCategories([
    {
      id: 'alarm',
      actions: [
        {
          id: 'snooze',
          title: 'Snooze for 5 minutes',
        },
        {
          id: 'stop',
          title: 'Stop Alarm',
        },
      ],
    },
  ]);
}

export const playSound = async (soundFile=defaultAlarmSound) => {
    try {
      // If alarmSound is already playing, stop and release it before playing the new sound
      if (alarmSound) {
        alarmSound.stop(() => {
          console.log('Stopped current sound before playing the new one');
          alarmSound.release(); // Release resources
          alarmSound = null; // Reset the sound object
        });
      }
      
      // Load the new sound if not already loaded
      alarmSound = await loadSound(soundFile);
      
      if (alarmSound && alarmSound.isLoaded()) {
        alarmSound.setNumberOfLoops(-1); // Loop the sound indefinitely
        alarmSound.play((success) => {
          if (!success) {
            console.error('Failed to play sound');
            alarmSound.release(); // Release resources if playback fails
            alarmSound = null;  // Reset the sound object
          }
        });
      } else {
        console.log('Sound is not fully loaded yet or failed to load.');
      }
    } catch (error) {
      console.log('Error while playing the sound:', error);
    }
  };
  

// Function to stop the alarm sound
export const stopAlarmSound = () => {
  if (alarmSound) {
    alarmSound.stop(() => {
      console.log('Alarm sound stopped');
      alarmSound.release(); // Release the sound resources
      alarmSound = null; // Reset the sound object
    });
  } else {
    console.warn('No sound is currently playing.');
  }
};


// Function to request permission
export const requestPermission = async () => {
  const settings = await notifee.requestPermission();
  return settings;
};
const snoozeAlarm = async () => {
  const snoozeTime = new Date();
  snoozeTime.setMinutes(snoozeTime.getMinutes() + 5);

  await notifee.createTriggerNotification(
    {
      title: 'Snooze Alarm',
      body: 'Your alarm will go off in 5 minutes!',
      android: {
        channelId: 'alarm',
        sound: 'default',
        actions: [
          {
            title: '<b>Snooze</b>;',
            pressAction: { id: 'snooze_alarm' },
          },
          {
            title: '<b>Stop<b>',
            pressAction: { id: 'stop_alarm' },
          },
        ],
      },
      ios: {
        sound: 'default',
        categoryId: 'alarm',
        critical: true,
        interruptionLevel: 'critical',
      },
    },
    {
      type: TriggerType.TIMESTAMP,
      timestamp: snoozeTime.getTime(),
      repeatInterval: 'day',
    }
  );
};

// Function to create a daily repeating alarm notification
export const setAlarm = async (title, body, hour, minute, soundFile = defaultAlarmSound,isAlarmSet) => {

  if (!isAlarmSet) {
    console.log("Alarm is not set. Skipping notification creation.");
    return;
  }

  try {
    notifee.getNotificationSettings().then((settings) => {
      console.log("Notification Settings:", settings);
    });
    
    // Create a channel for Android (necessary for notifications to work on Android)
    if (Platform.OS === 'android') {
      await notifee.createChannel({
        id: 'alarm',
        name: 'Alarm Channel',
        sound: 'default', 
        vibration: true,
        lights: true,
      });
    }

    // Get the current time and calculate the next alarm time
    const now = new Date();
    const alarmTime = new Date(now.setHours(hour, minute, 0, 0)); // Set the alarm time to the provided hour and minute

    // If the alarm time has already passed for today, schedule it for tomorrow
    if (alarmTime <= new Date()) {
      alarmTime.setDate(alarmTime.getDate() + 1);
    }
   
    
    // Schedule a notification (alarm-like) for the specified time
    await notifee.createTriggerNotification(
      {
        title: title,
        body: body,
        android: {
          channelId: 'alarm',
          sound: 'default',
          importance: AndroidImportance.HIGH, // Make it prominent
        
          actions: [
            {
              title: '<b>Snooze</b>;',
              pressAction: { id: 'snooze_alarm' },
            },
            {
              title: '<b>Stop<b>',
              pressAction: { id: 'stop_alarm' },
            },
          ],
        },
        ios: {
          sound: defaultAlarmSound,
          categoryId: 'alarm',
          critical: true,
          interruptionLevel: 'critical',
         
          pressAction: {
            id: 'snooze_alarm',
            button1: {
              title: 'Snooze',
              action: 'snooze_alarm', // This will trigger the snooze function
            },
            button2: {
              title: 'Stop',
              action: 'stop_alarm', // This will trigger the stop function
            },
            
          },
          payload: {
            aps: {
              alert: {
                title: title,
                body: body,
              },
              contentAvailable: 1,
            },
            data: {
              type: 'alarm',
            },
          },
        },
      },
      {
        type: TriggerType.TIMESTAMP,
        timestamp: alarmTime.getTime(),
        repeatInterval: 'day',
      }
    );
    

    console.log('Alarm set for:', alarmTime);
  } catch (error) {
    console.error('Error setting alarm:', error);
  }
};

// Function to handle foreground notifications
export const handleNotificationEvents = (isAlarmSet) => {

  notifee.onForegroundEvent(async({ type, detail }) => {
    console.log("foreground")
    if (!isAlarmSet) {
      console.log("Alarm is not set, skipping notification.");
      return;
    }
    const selectedTune = await AsyncStorage.getItem('selectedTune') || defaultAlarmSound; // Default fallback

    if(type===EventType.DELIVERED)
    {
     playSound(selectedTune)
    }
    console.log("EventType.type",type)
    console.log("EventType.PRESS",EventType.PRESS)

      const action = detail.pressAction.id;
     
      if (action === 'snooze_alarm') {
        // Handle snooze functionality (e.g., reschedule the notification 5 minutes later)
        snoozeAlarm();
      } else if (action === 'stop_alarm') {
        // Stop the alarm sound
        stopAlarmSound();
      }
    
  });
  
  notifee.onBackgroundEvent(async({ type, detail }) => {
    console.log("background")
    if (!isAlarmSet) {
      console.log("Alarm is not set, skipping notification.");
      return;
    }
    const selectedTune = await AsyncStorage.getItem('selectedTune') || defaultAlarmSound; // Default fallback

    playSound(selectedTune)
    console.log("type",type)

      const action = detail.pressAction.id;
      
      if (action === 'snooze_alarm') {
        // Handle snooze functionality
        console.log("snooze Pressed")
        snoozeAlarm();
      } else if (action === 'stop_alarm') {
        // Stop the alarm sound
        console.log("stop Pressed")

        stopAlarmSound();
      }
    
  });

 
};
export const initializeSound = async () => {
  try {
    if (!alarmSound) {
      alarmSound = await loadSound(defaultAlarmSound); // Load sound once when the app is initialized
    }
  } catch (error) {
    console.log('Error initializing sound:', error);
  }
};