// AppNavigator.js
import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';
import AppSidebar from './AppSidebar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, Pattern, Rect } from 'react-native-svg';

// Import Screens
import Home from '../screens/Home';
import Wishlist from '../screens/Wishlist';
import Cart from '../screens/Cart';
import History from '../screens/History';
import Profile from '../screens/Profile';
import HistoryDetail from '../screens/HistoryDetail';

const Stack = createNativeStackNavigator();

// 1. Komponen Header 
// Komponen Header Kustom dengan Latar Belakang Garis (Stripe)
const CustomHeader = ({ navigation, toggleSidebar }) => {
  const { cart, theme } = useContext(AppContext);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const insets = useSafeAreaInsets(); 

  // Konfigurasi Lebar dan Warna Garis
  const STRIPE_WIDTH = 30; // Lebar 1 garis (putih atau biru)
  const COLOR_WHITE = '#FFFFFF';
  const COLOR_BLUE = '#B4C6D4'; // Warna biru muda sesuai gambarmu

  return (
    <View style={{
      paddingTop: insets.top, // Dorong ke bawah status bar
      height: 70 + insets.top, // Tinggi header total
      justifyContent: 'center',
      elevation: 4, 
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1 
    }}>
      
      {/* 1. LAYER BACKGROUND (SVG STRIPES) */}
      <View style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
        <Svg width="100%" height="100%">
          <Defs>
            {/* Membuat Pola (Pattern) Garis Berulang */}
            <Pattern id="stripes" width={STRIPE_WIDTH * 2} height="100%" patternUnits="userSpaceOnUse">
              <Rect width={STRIPE_WIDTH} height="100%" fill={COLOR_WHITE} />
              <Rect x={STRIPE_WIDTH} width={STRIPE_WIDTH} height="100%" fill={COLOR_BLUE} />
            </Pattern>
          </Defs>
          {/* Menerapkan pola ke seluruh area */}
          <Rect width="100%" height="100%" fill="url(#stripes)" />
        </Svg>
      </View>

      {/* 2. LAYER KONTEN (Tombol & Teks) */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
      }}>
        
        {/* Tombol Hamburger */}
        <TouchableOpacity onPress={toggleSidebar} style={styles.iconContainer}>
          <Ionicons name="menu" size={32} color={theme.accent} />
        </TouchableOpacity>

        {/* Judul Aplikasi dengan Shadow Teks */}
        <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
          <Text style={{
            fontFamily: 'PPNeuebit',
            fontSize: 34,
            color: theme.accent, 
            textShadowColor: 'rgba(0, 0, 0, 0.2)', // Efek bayangan seperti di gambarmu
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 2,
          }}>
            ✨ Pretty On Paper
          </Text>
          {/* Ikon Tanda Seru Kecil (!) */}
          <Text style={{
            fontFamily:'PPMondwest',
            color: theme.accent,
            fontSize: 14,
            fontWeight: 'bold',
            marginTop: 4,
            marginLeft: 2,
          }}>
            (!)
          </Text>
        </View>

        {/* Ikon Cart */}
        <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.iconContainer}>
          <Ionicons name="cart" size={28} color={theme.accent} />
          {totalItems > 0 && (
            <View style={{
              position: 'absolute', right: -5, top: -5, 
              backgroundColor: '#FF3B30', // Badge merah terang
              borderRadius: 10, width: 18, height: 18, 
              justifyContent: 'center', alignItems: 'center',
              borderWidth: 1, borderColor: '#fff' // Garis putih kecil di sekeliling badge
            }}>
              <Text style={{ color: 'white', fontSize: 10, fontWeight: 'bold' }}>{totalItems}</Text>
            </View>
          )}
        </TouchableOpacity>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    padding: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.7)', // Background blur putih
    borderRadius: 8,
  }
});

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