import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import * as ScreenOrientation from 'expo-screen-orientation';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  useEffect(() => {
       ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_LEFT);
  return () => {
  
      ScreenOrientation.unlockAsync(); 
  };
  }, []);

  return (
      <ImageBackground
        source={require('../../assets/welcome/background.png')}
        style={styles.backgroundImg}
      >
        <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{flex: 1,}}>
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapperText}>
          <Text style={[styles.text, {fontFamily: fonts.regular }]}>
            Hi there, pilot! {'\n\n'}
            Get ready to take off on an adrenaline-filled flight! 
            In this thrilling game, your mission is to pilot a sleek airplane, collect shiny coins, and dodge dangerous storm clouds as you soar through the skies.
            Stay sharp, react fast, and aim for the highest score — the sky’s not the limit, it's your runway!Are you ready to reach your goal and become a sky legend?
            Good luck, captain!
          </Text>
        </View>
          <TouchableOpacity style={styles.startButton} onPress={() =>  {
              navigation.navigate('Home');
          }
        }>
            <Image source={require('../../assets/welcome/next.png')} />
          </TouchableOpacity>
        
      </SafeAreaView>
        </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    padding: 30,
  },
  title: {
    fontSize: 32,
    color: '#fff',
    textAlign: 'center',
    marginBottom: -40,
    fontWeight: 900,
  },
  wrapperText: {

  },
  text: {
    fontSize: 22,
    color: '#fff',
    textAlign: 'left',
  },
  startButton: {
    marginTop: 20,
  },
});

export default WelcomeScreen;