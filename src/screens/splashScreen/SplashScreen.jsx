// SplashScreen.js

import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Logo from "../../../assets/images/logo.png"
import { colors } from '../../config/styles';
const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    // Navigate to HomeScreen after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('Home'); // Replace 'Home' with your home screen name
    }, 1000); // 3 seconds

    // Cleanup timeout on unmount
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image 
        source={Logo}  // Your logo or image for splash screen
        style={styles.logo}
        resizeMode="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary, // Customize background color
  },
  logo: {
    width: 360, // Adjust size of your logo
    height: 360,
    marginBottom: 20,
  },
 
});

export default SplashScreen;
