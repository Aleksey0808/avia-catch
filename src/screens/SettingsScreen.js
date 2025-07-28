import React, {useEffect} from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  Linking,
  Switch
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useSound } from '../context/SoundProvider'; 

const { width, height } = Dimensions.get('window');

const SettingsScreen = ({ navigation }) => {
  const fonts = useFont();
  const { isMusicOn, setIsMusicOn  } = useSound(); 

  const handlePolicy = () => {
    Linking.openURL('https://dxjashares.xyz/aviarush-policy');
  };

  const handleTerms = () => {
    Linking.openURL('https://dxjashares.xyz/aviarush-terms');
  };

  useEffect(() => {
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_LEFT);
  return () => {
  
      ScreenOrientation.unlockAsync(); 
  };
  }, []);

  return (
      <ImageBackground
        source={require('../../assets/settings/background.png')}
        style={styles.modalBackground}
      >
        <SafeAreaView style={styles.modalContent}>
          <TouchableOpacity onPress={() => {
              navigation.navigate('Home');
            }} 
            style={styles.buttonHome}>
              <Image source={require('../../assets/settings/home.png')} />
          </TouchableOpacity>
           <Image
              source={require('../../assets/settings/board.png')}
              style={styles.modalBoard}
            />
            <View style={styles.switchContainer}>
              <Image
              source={require('../../assets/settings/music.png')}
            />
            <Switch
              value={isMusicOn}
              onValueChange={(value) => setIsMusicOn(value)}
              trackColor={{ false: '#ff0202', true: '#81b0ff' }}
              thumbColor={isMusicOn ? '#f5dd4b' : '#c2cbca'}
            />
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={() => {
               handlePolicy()
            }} 
            style={styles.button}>
              <Text style={[styles.title, { fontFamily: fonts.regular }]}>Privacy policy</Text>
            </TouchableOpacity>
            <TouchableOpacity 
            onPress={() => {
               handleTerms()
            }} 
            style={styles.button}>
              <Text style={[styles.title, { fontFamily: fonts.regular }]}>Terms Of Use</Text>
            </TouchableOpacity>
       
          </View>
        </SafeAreaView>
      </ImageBackground>  
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
  },
  modalBoard: {
    position: 'absolute'
  },
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    zIndex: 10,
  },
  buttonHome: {
    position: 'absolute',
    top: 40,
    left: 40,
  },
  title: {
    textAlign: 'center',
    fontSize: 24,
    color: '#fff',
  },
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginTop: 40,
    // gap: 20,
  },
  button: {
    alignItems: 'center',
  },
  buttonImage: {
    resizeMode: 'contain',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: -20,
    gap: 80,

  },
});

export default SettingsScreen;
