
import { View, Image, StyleSheet, StatusBar, AppState } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { FontProvider } from "./src/context/FontContext";
import { SoundProvider } from "./src/context/SoundProvider";
import { GameProvider } from "./src/context/GameContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import GameScreen from "./src/screens/GameScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createStackNavigator();

export default function App() {

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <SoundProvider>
    <FontProvider>
      <GameProvider>
      <NavigationContainer>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />   
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
           <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
      </GameProvider>
      </FontProvider>
      </SoundProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#1B1B1B", 
    position: "absolute",
    bottom: 20,
    height: 80,
    marginHorizontal: 10,
    borderRadius: 20,
  },
  iconWrapper: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {

  },
  tabBarLabel: {
    // color: "#FFFFFF",
    fontSize: 12,
    marginTop: 10,
    marginBottom: 5,
  },
});
