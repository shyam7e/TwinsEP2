import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {colors} from '../config/styles';
import ToggleSwitch from 'toggle-switch-react-native';
import { formatTime,getAMPM } from '../utilities/helperFunctions';
const AlarmSwitch = ({setOpen,date,isAlarmSet,setIsAlarmSet}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.timeTextContainer} onPress={()=>{setOpen(true)}}>
        <Text style={styles.timeText}>{formatTime(date)||"07:30"}</Text>
        <Text style={styles.timeText2}>{getAMPM(date)}</Text>
      </TouchableOpacity>
      <View style={styles.switchContainer}>
        <Text
          pointerEvents="none"
          style={[
            styles.statusText,
            isAlarmSet ? styles.offPosition : styles.onPosition,
            !isAlarmSet && {color: colors.ternary},
          ]}>
          {!isAlarmSet ? 'ON' : 'OFF'}
        </Text>
        <ToggleSwitch
          trackOffStyle={{
            width: 80,
            borderWidth: 1,
            borderColor: colors.ternary,
          }}
          trackOnStyle={{width: 80}}
          thumbOnStyle={{marginLeft: 15}}
          thumbOffStyle={{backgroundColor: colors.ternary}}
          isOn={isAlarmSet}
          onColor={colors.ternary}
          offColor={'#BCAAA440'}
          size="large"
          onToggle={setIsAlarmSet}
          style={styles.toggleSwitchStyle}
        />
      </View>

    </View>
  );
};

export default AlarmSwitch;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#BCAAA440',
    borderRadius: 30,
    width: '80%',
    height: 60,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    marginBottom: 30,
    flexDirection: 'row',
  },
  timeTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    marginRight: 16,
  },
  timeText: {
    color: '#fff',
    fontSize: 24,
    marginRight: 8,
    fontFamily: 'Nunito-Regular',
  },
  timeText2: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'Nunito-Regular',
  },
 statusText: {
  position: 'absolute',
  color: '#fff',
  fontSize: 12,
  zIndex: 0,              // 👈 LOWER
  elevation: 0,           // 👈 ANDROID
  paddingHorizontal: 6,
  fontFamily: 'Nunito-Regular',
  pointerEvents: 'none',
}
,
  onPosition: {
    right: 15,
  },
  offPosition: {
    left: 15,
  },
  toggleSwitchStyle: {
  marginHorizontal: 10,
  width: 80,
  zIndex: 5,              // 👈 HIGHER
  elevation: 5,           // 👈 ANDROID
}

});
