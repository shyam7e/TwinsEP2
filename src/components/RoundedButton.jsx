import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../config/styles';
const RoundedButton = ({
  title,
  onPress,
  backgroundColor = colors.secondary,
  textColor = '#FFFFFF',
  width = '40%',
  height = 35,
  fontSize = 14,
  disabled
}) => {
  return (
    <TouchableOpacity
    disabled={disabled}
      style={[
        styles.button,
        { backgroundColor, width, height, borderRadius: height / 2 },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: textColor, fontSize }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4, // For Android shadow
    marginBottom:16
  },
  text: {
    fontWeight: 500,
    fontSize:14,
    fontFamily:'Nunito-Medium'
  },
});

export default RoundedButton;
