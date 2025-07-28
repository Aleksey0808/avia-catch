import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  Animated
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';
import GameOverModal from '../components/GameOverModal';
import PausedModal from '../components/PausedModal';

const { height, width } = Dimensions.get('window');

const GameScreen = ({ navigation }) => {
  const fonts = useFont();
  const { coins, addCoins } = useGame();
  const [planePosition, setPlanePosition] = useState(height / 2);
  const [cloudX] = useState(new Animated.Value(width));
  const [cloud2X] = useState(new Animated.Value(width));
  const [coinX] = useState(new Animated.Value(width));
  const [coin2X] = useState(new Animated.Value(width));
  const [coin3X] = useState(new Animated.Value(width));
  const [modalVisible, setModalVisible] = useState(false);
  const [modalPausedVisible, setModalPausedVisible] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [currentCoins, setCurrentCoins] = useState(0);

  const maxPlanePosition = height - 200;

  const handleGoHome = () => {
    navigation.navigate('Home');
    setModalVisible(false);
  };

  const handleRestart = () => {
    setPlanePosition(height / 2);
    cloudX.setValue(width);
    cloud2X.setValue(width);
    coinX.setValue(width);
    coin2X.setValue(width);
    coin3X.setValue(width);
    setIsGameOver(false);
    setModalVisible(false);
    cloudAnim.reset();
    cloud2Anim.reset();
    coinAnim.reset();
    coin2Anim.reset();
    coin3Anim.reset();
    cloudAnim.start();
    cloud2Anim.start();
    coinAnim.start();
    coin2Anim.start();
    coin3Anim.start();
    setCurrentCoins(0);
  };

  useEffect(() => {
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_LEFT);
  return () => {
      ScreenOrientation.unlockAsync(); 
  };
  }, []);

  const cloudAnim = Animated.loop(
  Animated.timing(cloudX, {
    toValue: -80,
    duration: 18000,
    useNativeDriver: false,
  })
);

  const cloud2Anim = Animated.loop(
    Animated.timing(cloud2X, {
    toValue: -80,
    duration: 7000,
    useNativeDriver: false,
  })
);

const coinAnim = Animated.loop(
  Animated.timing(coinX, {
    toValue: -100,
    duration: 6000,
    useNativeDriver: false,
  })
);

const coin2Anim = Animated.loop(
  Animated.timing(coin2X, {
    toValue: -100,
    duration: 6500,
    useNativeDriver: false,
  })
);

const coin3Anim = Animated.loop(
  Animated.timing(coin3X, {
    toValue: -100,
    duration: 7000,
    useNativeDriver: false,
  })
);

useEffect(() => {
  cloudAnim.start();
  cloud2Anim.start();
  coinAnim.start();
  coin2Anim.start();
  coin3Anim.start();

  return () => {  
    cloudAnim.stop();
    cloud2Anim.stop();
    coinAnim.stop();
    coin2Anim.stop();
    coin3Anim.stop();
  };
}, []);



useEffect(() => {
  const interval = setInterval(() => {
    const cloudXValue = cloudX.__getValue();
    const cloud2XValue = cloud2X.__getValue();
    const coinXValue = coinX.__getValue();
    const coin2XValue = coin2X.__getValue();
    const coin3XValue = coin3X.__getValue();

    // console.log('CoinX:', coinXValue, 'Coin2X:', coin2XValue, 'Coin3X:', coin3XValue, 'PlanePosition:', planePosition); // Отладка

    if (
      (cloudXValue < 70 && Math.abs(planePosition - (-20)) < 50) ||
      (cloud2XValue < 70 && Math.abs(planePosition - 140) < 50)
    ) {
      // console.log('CRASH - GAME OVER');
      cloudAnim.stop();
      cloud2Anim.stop();
      coinAnim.stop();
      coin2Anim.stop();
      coin3Anim.stop();
      setIsGameOver(true);
      setModalVisible(true);
      addCoins(currentCoins);
    }

    if (modalPausedVisible) {
      cloudAnim.stop();
      cloud2Anim.stop();
      coinAnim.stop();
      coin2Anim.stop();
      coin3Anim.stop();
    }

    if (!isGameOver) {
      if (coinXValue < 70 && Math.abs(planePosition - 180) < 50) {
        // console.log('COIN 1 COLLECTED');
        setCurrentCoins((prev) => {
          const newCoins = prev + 1;
          if (newCoins > coins) {
            // console.log('add coin');
            addCoins(newCoins);
          }
          coinX.setValue(width);
          coinAnim.start();
          return newCoins;
        });
      }
      if (coin2XValue < 70 && Math.abs(planePosition - 60) < 50) {
        // console.log('COIN 2 COLLECTED');
        setCurrentCoins((prev) => {
          const newCoins = prev + 1;
          if (newCoins > coins) {
            // console.log('add coin');
            addCoins(newCoins);
          }
          coin2X.setValue(width);
          coin2Anim.start();
          return newCoins;
        });
      }
      if (coin3XValue < 70 && Math.abs(planePosition - (-20)) < 50) {
        // console.log('COIN 3 COLLECTED');
        setCurrentCoins((prev) => {
          const newCoins = prev + 1;
          if (newCoins > coins) {
            // console.log('add coin');
            addCoins(newCoins);
          }
          coin3X.setValue(width);
          coin3Anim.start();
          return newCoins;
        });
      }
    }
  }, 100);

  return () => clearInterval(interval);
}, [planePosition, coins, addCoins, isGameOver, modalPausedVisible]);


  return (
    <ImageBackground
      source={require('../../assets/game/background.png')}
      style={styles.backgroundImg}
    >
      <Header
        navigation={navigation}
        coin={currentCoins}
        setPaused={() => setModalPausedVisible(true)}
       />
      <SafeAreaView style={styles.container}>
        <Image 
          style={[styles.plane, { top: planePosition }]} 
          source={require('../../assets/game/plane.png')} />
          <Animated.Image
            source={require('../../assets/game/cloud.png')}
            style={[styles.cloud, { left: cloud2X, top: 140 }]}
          />
          <Animated.Image
            source={require('../../assets/game/cloud.png')}
            style={[styles.cloud, { left: cloudX, top: -20 }]}
          />

          <Animated.Image
            source={require('../../assets/game/coin.png')}
            style={[styles.coin, { left: coinX, top: 180 }]}
          />
          <Animated.Image
            source={require('../../assets/game/coin.png')}
            style={[styles.coin, { left: coin2X, top: 60 }]}
          />
          <Animated.Image
            source={require('../../assets/game/coin.png')}
            style={[styles.coin, { left: coin3X, top: -20 }]}
          />
        <View style={styles.wrapperArrow}>
          <TouchableOpacity onPress={() =>  {
            setPlanePosition((prev) => Math.max(prev - 20, 0));
          }
            }>
            <Image source={require('../../assets/game/arrowTop.png')} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() =>  {
            setPlanePosition((prev) => Math.min(prev + 20, maxPlanePosition));
          }
            }>
            <Image source={require('../../assets/game/arrowBottom.png')} />
          </TouchableOpacity>
        </View>
        <GameOverModal 
          visible={modalVisible}
          onClose={handleGoHome} 
          onRestart={handleRestart}
        />
        <PausedModal 
          visible={modalPausedVisible}
          goHome={() => {
            navigation.navigate('Home');
            setModalPausedVisible(false);
          }}
          onClose={() => {
          setModalPausedVisible(false);
          if (!isGameOver) {
            cloudAnim.reset();
            cloud2Anim.reset();
            coinAnim.reset();
            coin2Anim.reset();
            coin3Anim.reset();
            cloudAnim.start();
            cloud2Anim.start();
            coinAnim.start();
            coin2Anim.start();
            coin3Anim.start();
          }
        }}
        />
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
    justifyContent: 'center',
  },
  plane: {
    position: 'absolute',
    left: 20,
  },
  wrapperArrow: {
    position: 'absolute',
    right: 40,
  },
  cloud: {
    position: 'absolute',
  },

  coin: {
    position: 'absolute',
  },

});

export default GameScreen;