import { StyleSheet, ScrollView, View, Image, TouchableOpacity } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import tuneImage1 from "../../assets/images/tuneImage1.png";
import tuneImage2 from "../../assets/images/tuneImage2.png";
import tuneImage3 from "../../assets/images/tuneImage3.png";
import tuneImage4 from "../../assets/images/tuneImage4.png";
import { colors } from '../config/styles';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TuneGallery = ({setSelectedTune}) => {
  const [selectedId, setSelectedId] = useState(null); // To track the selected image
  const [sound, setSound] = useState(null); // To manage sound playback

  const tuneImages = [
    { id: '1', image: tuneImage1, sound: 'bloom.wav' },
    { id: '2', image: tuneImage2, sound: 'bombay.wav'  },
    { id: '3', image: tuneImage3, sound: 'latika.wav'  },
    { id: '4', image: tuneImage4, sound: 'nilakaigirathu.wav'  },
  ];

  

  const handleImagePress = async(item) => {
    setSelectedId(item);
    setSelectedTune(item.sound); // Pass the selected sound to HomeScreen
    await AsyncStorage.setItem('selectedTune', item.sound);

  };

 
  
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {tuneImages.map((item) => (
        <TouchableOpacity
          onPress={() => handleImagePress(item)}
          key={item.id}
          style={[
            styles.imageContainer,
            selectedId?.id === item.id && styles.selectedImage, // Highlight selected image
          ]}
        >
          <Image source={item.image} style={styles.image} />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default TuneGallery;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap', // Wrap images to create rows
    justifyContent: 'space-between', // Evenly distribute items horizontally
    paddingHorizontal: 10,
  },
  imageContainer: {
    width: '48%', // Adjust to fit two images per row (48% for slight gap in between)
    aspectRatio: 152 / 96, // Maintain the aspect ratio of 152:96
    marginBottom: 10,
    borderWidth: 2, // Default border width
    borderColor: 'transparent', // Default border color
  },
  selectedImage: {
    borderColor: colors.secondary,
    borderRadius:14,
    borderWidth:6// Highlight color for selected image
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover', // Ensure the image fills its container
  },
});
