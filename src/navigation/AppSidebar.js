// AppSidebar.js
import React, { useContext, useRef } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, Animated, 
  Dimensions, Modal, TouchableWithoutFeedback, Switch 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
// Lebar sidebar sedikit dilebarkan agar font custom terlihat lebih lega
const SIDEBAR_WIDTH = Math.min(width * 0.75, 320); 

const AppSidebar = ({ isOpen, closeSidebar, navigation }) => {
  const { isDarkMode, toggleTheme, theme } = useContext(AppContext);
  const slideAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;

  // Warna latar sidebar menyesuaikan mode gelap/terang (sedikit lebih kontras dari background utama)
  const sidebarBg = isDarkMode ? '#1E1E1E' : '#FFFFFF';
  const dividerColor = isDarkMode ? '#333' : '#E0E0E0';

  React.useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: isOpen ? 0 : -SIDEBAR_WIDTH,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [isOpen]);

  if (!isOpen) return null; 

  const navItem = (name, icon, route) => (
    <TouchableOpacity 
      style={styles.menuItem} 
      onPress={() => { 
        closeSidebar(); 
        if (route === 'Cart') {
          navigation.navigate('Cart');
        } else {
          navigation.navigate('MainApp', { screen: route });
        }
      }}
    >
      {/* Kotak Ikon Estetik */}
      <View style={[styles.iconBox, { backgroundColor: isDarkMode ? '#333' : '#F5F5F5' }]}>
        <Ionicons name={icon} size={20} color={theme.accent} />
      </View>
      
      {/* Teks Menu menggunakan font PPMondwest */}
      <Text style={[styles.menuText, { color: theme.text }]}>{name}</Text>
      
      {/* Panah kecil di ujung kanan */}
      <Ionicons name="chevron-forward" size={16} color="#bbb" style={{ marginLeft: 'auto' }} />
    </TouchableOpacity>
  );

  return (
    <Modal transparent visible={isOpen} animationType="none" onRequestClose={closeSidebar}>
      <View style={styles.overlay}>
        <TouchableWithoutFeedback onPress={closeSidebar}>
          <View style={[styles.backdrop, { backgroundColor: 'rgba(0,0,0,0.5)' }]} />
        </TouchableWithoutFeedback>

        <Animated.View style={[styles.sidebar, { backgroundColor: sidebarBg, transform: [{ translateX: slideAnim }] }]}>
          
          <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
            
            {/* --- HEADER SIDEBAR --- */}
            <View style={styles.headerSection}>
               <Text style={{
                                    fontFamily: 'PPNeuebit',
                                    fontSize: 48,
                                    color: theme.accent, 
                                    
                                  }}>
                                    ✨
                                  </Text>
              <Text style={[styles.headerTitle, { color: theme.accent }]}>Pretty On Paper</Text>
              <Text style={[styles.headerSubtitle, { color: theme.text }]}>Menu Navigasi</Text>
            </View>

            <View style={[styles.divider, { borderBottomColor: dividerColor }]} />

            {/* --- LIST MENU --- */}
            <View style={{ paddingHorizontal: 20, flex: 1, paddingTop: 10 }}>
              {navItem('Beranda', 'home-outline', 'Home')}
              {navItem('Wishlist', 'heart-outline', 'Wishlist')}
              {navItem('Riwayat', 'receipt-outline', 'History')}
              {navItem('Profil', 'person-outline', 'Profile')}
            </View>

            <View style={[styles.divider, { borderBottomColor: dividerColor }]} />

            {/* --- BOTTOM SECTION (DARK MODE TOGGLE) --- */}
            <View style={styles.bottomSection}>
              <View style={styles.darkModeLabel}>
                <Ionicons 
                  name={isDarkMode ? "moon-outline" : "sunny-outline"} 
                  size={22} 
                  color={theme.text} 
                  style={{ marginRight: 10 }} 
                />
                <Text style={[styles.darkModeText, { color: theme.text }]}>Tema Gelap</Text>
              </View>
              <Switch 
                value={isDarkMode} 
                onValueChange={toggleTheme} 
                trackColor={{ false: "#767577", true: theme.accent }}
                thumbColor={isDarkMode ? "#fff" : "#f4f3f4"}
              />
            </View>
            
          </SafeAreaView>

        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, flexDirection: 'row' },
  backdrop: { ...StyleSheet.absoluteFillObject },
  sidebar: { 
    width: SIDEBAR_WIDTH, 
    height: '100%', 
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.3, 
    shadowRadius: 5 
  },

  // Header Style
  headerSection: {
    paddingTop: 30,
    paddingHorizontal: 25,
    paddingBottom: 15,
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontFamily: 'PPNeuebit', // Font utama
    fontSize: 34,
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontFamily: 'PPMondwest', // Font pendukung
    fontSize: 16,
    marginTop: 2,
    opacity: 0.6,
  },

  // Divider Putus-putus
  divider: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    marginHorizontal: 20,
    marginBottom: 10,
  },

  // Menu Item Style
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 12,
    marginBottom: 8,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuText: { 
    fontFamily: 'PPMondwest', 
    fontSize: 18, 
  },

  // Bottom Section Style
  bottomSection: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingHorizontal: 25, 
    paddingVertical: 20, 
    alignItems: 'center',
  },
  darkModeLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  darkModeText: {
    fontFamily: 'PPMondwest',
    fontSize: 16,
  }
});

export default AppSidebar;