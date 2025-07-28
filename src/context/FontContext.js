import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts, BlackOpsOne_400Regular, BlackOpsOne_700Bold, BlackOpsOne_900Bold } from '@expo-google-fonts/black-ops-one';   

const FontContext = createContext();

export const FontProvider = ({ children }) => { 
  const [fontsLoaded] = useFonts({
    BlackOpsOne_400Regular,
    // BlackOpsOne_700Bold,
    // BlackOpsOne_900Bold
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <FontContext.Provider
      value={{
        regular: 'BlackOpsOne_400Regular', 
        medium: 'BlackOpsOne_700Bold', 
        bold: 'BlackOpsOne_900Bold', 
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);
