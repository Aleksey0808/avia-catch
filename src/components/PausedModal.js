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
import { useSound } from '../context/SoundProvider'; 

const { width, height } = Dimensions.get('window');

const PausedModal = ({ visible, onClose, goHome }) => {
  const fonts = useFont();
  const { isMusicOn, setIsMusicOn  } = useSound(); 

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <ImageBackground
        source={require('../../assets/modal/bgPaused.png')}
        style={styles.modalBackground}
      >
        <View style={styles.modalContent}>
           <Image
              source={require('../../assets/modal/boardPaused.png')}
              style={styles.modalBoard}
            />
          <Text style={[styles.title, { fontFamily: fonts.regular }]}>
           Pause
          </Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={() => {
              setIsMusicOn((prev) => !prev)
            }} style={styles.button}>
              <Image
                source={require('../../assets/modal/music.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={goHome} style={styles.button}>
              <Image
                source={require('../../assets/modal/home.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
                  <TouchableOpacity onPress={onClose} style={styles.button}>
              <Image
                source={require('../../assets/modal/continue.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
       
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
  modalBoard: {
    position: 'absolute'
  },
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    zIndex: 10,
  },
  title: {
    textAlign: 'center',
    fontSize: 38,
    color: '#fff',
    marginBlock: 20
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

export default PausedModal;
