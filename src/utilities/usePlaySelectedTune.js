import { useEffect, useCallback, useState } from 'react';
import Sound from 'react-native-sound';

const usePlaySelectedTune = (selectedTune) => {
  const [currentSound, setCurrentSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playSelectedTune = useCallback(() => {
    if (!selectedTune) return;

    // Stop and release the current sound before playing a new one
    if (currentSound) {
      currentSound.stop(() => {
        currentSound.release();
        setCurrentSound(null);
      });
    }

    // Load and play the new sound
    const sound = new Sound(selectedTune, Sound.MAIN_BUNDLE, (error) => {
      if (error) {
        console.error('Failed to load sound:', error);
        return;
      }

      sound.play(() => {
        sound.release(); // Release resources after playback
        setCurrentSound(null);
        setIsPlaying(false);
      });
    });

    setCurrentSound(sound);
    setIsPlaying(true);
  }, [selectedTune, currentSound]);

  useEffect(() => {
    if (selectedTune) {
      playSelectedTune();
    }

    // Cleanup on component unmount or when `selectedTune` changes
    return () => {
      if (currentSound) {
        currentSound.stop(() => {
          currentSound.release();
          setCurrentSound(null);
        });
      }
    };
  }, [selectedTune]);

  return { isPlaying };
};

export default usePlaySelectedTune;
