import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [coins, setCoins] = useState(0);

  useEffect(() => {
    const loadBestScore = async () => {
      try {
        const storedScore = await AsyncStorage.getItem('bestScore');
        if (storedScore !== null) {
          setCoins(parseInt(storedScore));
          console.log('Loaded bestScore:', parseInt(storedScore)); 
        }
      } catch (error) {
        console.error('Failed to load bestScore from AsyncStorage:', error);
      }
    };
    loadBestScore();
  }, []);

  const addCoins = async (score) => {
    try {
      const newBestScore = Math.max(coins, score);
      setCoins(newBestScore);
      await AsyncStorage.setItem('bestScore', newBestScore.toString());
      console.log('Updated bestScore:', newBestScore); 
    } catch (error) {
      console.error('Failed to save bestScore to AsyncStorage:', error);
    }
  };

  return (
    <GameContext.Provider value={{ coins, addCoins }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);