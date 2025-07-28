import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  FlatList,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useGame } from '../context/GameContext';

const { height, width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const { coins } = useGame();

  useEffect(() => {
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_LEFT);
  return () => {
  
      ScreenOrientation.unlockAsync(); 
  };
  }, []);

  return (
    <ImageBackground
      source={require('../../assets/home/background.png')}
      style={styles.backgroundImg}
    >
      <View style={styles.header}>
        <View style={styles.wrapperCoins}>
          <Image style={styles.coins} source={require('../../assets/header/coins.png')} />
           <Text style={[styles.textCoins, {fontFamily: fonts.regular }]}>{coins}</Text>
        </View>
          <TouchableOpacity onPress={() =>  {
            navigation.navigate('Settings');
          }
            }>
            <Image source={require('../../assets/header/settings.png')} />
          </TouchableOpacity>
      </View>
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.playButton} onPress={() =>  {
          navigation.navigate('Game');
          }
            }>
            <Image source={require('../../assets/home/play.png')} />
          </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
};


const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  header: {
    marginTop: 40,
    marginLeft: 60,
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    gap: 60,
  },
  wrapperCoins: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  coins: {
    position: 'absolute',
  },
  textCoins: {
    color: '#fff',
    fontSize: 24,
    marginLeft: 10,
  },
  playButton: {
    marginBottom: 40,
  },
  
});

export default HomeScreen;