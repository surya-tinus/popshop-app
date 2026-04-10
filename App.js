import React, { useEffect } from 'react';
import { View } from 'react-native'; // <-- PENTING: Tambahkan import View ini
import { AppProvider } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';

// 1. Import library untuk font dan splash screen
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

// Tahan splash screen (layar awal) sampai font selesai dimuat
SplashScreen.preventAutoHideAsync();

export default function App() {
  // 2. Load font dari folder assets
  // Sesuaikan nama file .ttf / .otf dengan yang ada di foldermu ya!
  const [fontsLoaded, fontError] = useFonts({
    'PPNeuebit': require('./assets/fonts/ppneuebit-bold.otf'), 
    'PPMondwest': require('./assets/fonts/ppmondwest-regular.otf'),
  });

  // 3. Sembunyikan splash screen setelah font berhasil dimuat
  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Cegah aplikasi me-render UI sebelum font siap
  if (!fontsLoaded && !fontError) {
    return null; 
  }

  // 4. BUNGKUS DENGAN VIEW BIASA (BUKAN GestureHandlerRootView)
  return (
    <View style={{ flex: 1 }}> 
      <AppProvider>
        <AppNavigator />
      </AppProvider>
    </View>
  );
}