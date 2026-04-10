// AppNavigator.js
import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';
import AppSidebar from './AppSidebar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Import Screens
import Home from '../screens/Home';
import Wishlist from '../screens/Wishlist';
import Cart from '../screens/Cart';
import History from '../screens/History';
import Profile from '../screens/Profile';
import HistoryDetail from '../screens/HistoryDetail';

const Stack = createNativeStackNavigator();

// 1. Komponen Header 
const CustomHeader = ({ navigation, toggleSidebar }) => {
  const { cart, theme } = useContext(AppContext);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  // Ambil ukuran tinggi status bar HP secara otomatis
  const insets = useSafeAreaInsets(); 

  return (
    <View style={{
      paddingTop: insets.top, // <-- INI KUNCINYA, dorong isi header ke bawah status bar
      paddingBottom: 10,      // Tambah sedikit ruang di bawah
      backgroundColor: theme.background,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 15,
      elevation: 2, 
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1 
    }}>
      {/* Tombol Hamburger */}
      <TouchableOpacity onPress={toggleSidebar}>
        <Ionicons name="menu" size={32} color={theme.text} />
      </TouchableOpacity>

      {/* Judul Aplikasi */}
      <Text style={{
        fontFamily: 'PPNeuebit',
        fontSize: 32,
        color: theme.accent, 
      }}>
        ✨ Pretty On Paper
      </Text>

      {/* Ikon Cart */}
      <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
        <Ionicons name="cart" size={28} color={theme.text} />
        {totalItems > 0 && (
          <View style={{
            position: 'absolute', right: -5, top: -5, 
            backgroundColor: theme.accent, 
            borderRadius: 10, width: 18, height: 18, 
            justifyContent: 'center', alignItems: 'center'
          }}>
            <Text style={{ color: 'white', fontSize: 10, fontWeight: 'bold' }}>{totalItems}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

// 2. Wrapper Utama Aplikasi (Menggabungkan Header, Sidebar, dan Stack)
const MainApp = ({ navigation }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <View style={{ flex: 1 }}>
      {/* Header Selalu Muncul */}
      <CustomHeader navigation={navigation} toggleSidebar={() => setSidebarOpen(true)} />
      
      {/* Area Konten (Navigasi Antar Tab) */}
      <View style={{ flex: 1 }}>
        <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Wishlist" component={Wishlist} />
          <Stack.Screen name="History" component={History} />
          <Stack.Screen name="Profile" component={Profile} />
        </Stack.Navigator>
      </View>

      {/* Sidebar Overlay */}
      <AppSidebar 
        isOpen={isSidebarOpen} 
        closeSidebar={() => setSidebarOpen(false)} 
        navigation={navigation}
      />
    </View>
  );
};

// 3. Setup App Navigator Utama (Stack)
export default function AppNavigator() {
  const { isDarkMode, theme } = useContext(AppContext); 
  const appTheme = isDarkMode ? DarkTheme : DefaultTheme;

  return (
    <NavigationContainer theme={appTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* MainApp menampung Home, Wishlist, dll yang punya Sidebar */}
        <Stack.Screen name="MainApp" component={MainApp} />
        
        {/* Cart Screen */}
        <Stack.Screen 
          name="Cart" 
          component={Cart} 
          options={{ 
            headerShown: true, 
            title: 'Keranjang', // Judul tengah
            headerBackTitleVisible: false, // <-- INI KUNCINYA: Menyembunyikan teks "< MainApp"
            headerTintColor: theme.text, // Warna tombol back
            headerStyle: { backgroundColor: theme.background },
            headerTitleAlign: 'center', // Biar teksnya persis di tengah
            headerTitleStyle: {
              fontFamily: 'PPNeuebit', // Menggunakan font kustom kamu
              fontSize: 32,
              color: theme.accent // Menggunakan warna merah/accent kamu
            }
          }} 
        />
        
        {/* History Detail Screen */}
        <Stack.Screen 
          name="HistoryDetail" 
          component={HistoryDetail} 
          options={{ 
            headerShown: true, 
            title: 'Detail Transaksi',
            headerBackTitleVisible: false, // Sembunyikan teks back
            headerTintColor: theme.text,
            headerStyle: { backgroundColor: theme.background },
            headerTitleAlign: 'center',
            headerTitleStyle: {
              fontFamily: 'PPNeuebit',
              fontSize: 32,
              color: theme.accent
            }
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}