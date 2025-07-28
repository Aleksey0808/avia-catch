import React, {useEffect} from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';

const { width, height } = Dimensions.get('window');

const GameOverModal = ({ visible, onClose, onRestart }) => {
  const fonts = useFont();

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
     
      <ImageBackground
        source={require('../../assets/modal/bgOver.png')}
        style={styles.modalBackground}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalWrapper}>
          <Text style={[styles.title, { fontFamily: fonts.regular }]}>
           Game Over
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={onRestart} style={styles.button}>
              <Image
                source={require('../../assets/modal/retry.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={onClose} style={styles.button}>
              <Image
                source={require('../../assets/modal/home.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
          </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: -100, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 999,
    justifyContent: 'center',
    alignItems: 'center',

  },
  modalBackground: {
    width: '100%',
    height: '100%',
    zIndex: 999
  },
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: 40,
    zIndex: 10,
  },
  modalWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    fontSize: 38,
    color: '#fff',
    marginBottom: 20
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
  },
  button: {
    alignItems: 'center',
  },
  buttonImage: {
    resizeMode: 'contain',
  },
});

export default GameOverModal;
