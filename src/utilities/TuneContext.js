import { useState, useEffect, useContext, createContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


const TuneContext = createContext();

export const TuneProvider = ({ children }) => {
  const [selectedTune, setSelectedTune] = useState('bloom.wav'); // Default value

  // Load the selectedTune from MMKV on mount
  useEffect(() => {
    const loadTune = async () => {
      try {
        const storedTune = await AsyncStorage.getItem('selectedTune');
        if (storedTune) {
          setSelectedTune(storedTune);
        }
      } catch (error) {
        console.error("Failed to load selected tune from AsyncStorage:", error);
      }
    };
    loadTune();
  }, []);

  // Whenever selectedTune changes, save it in MMKV
  useEffect(() => {
    const saveTune = async () => {
      try {
        await AsyncStorage.setItem('selectedTune', selectedTune);
      } catch (error) {
        console.error("Failed to save selected tune to AsyncStorage:", error);
      }
    };
    saveTune();
  }, [selectedTune]);

  return (
    <TuneContext.Provider value={{ selectedTune, setSelectedTune }}>
      {children}
    </TuneContext.Provider>
  );
};

// Custom hook to access the context
export const useTune = () => useContext(TuneContext);
