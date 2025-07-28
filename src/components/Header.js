import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext';

const Header = ({ navigation, coin, setPaused }) => {
  const fonts = useFont();
  const { coins } = useGame();

  return (
    <View style={styles.container}>
        <TouchableOpacity onPress={() =>  {
          setPaused();
          }
        }>
          <Image source={require('../../assets/header/paused.png')} />
        </TouchableOpacity>
        <View style={styles.wrapperCoins}>
          <Image style={styles.coins} source={require('../../assets/header/coins.png')} />
          <Text style={[styles.textCoins, {fontFamily: fonts.regular }]}>{coin}</Text>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // zIndex: 1,
    paddingHorizontal: 60,
    paddingTop: 60,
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
});

export default Header;
