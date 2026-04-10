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
const SIDEBAR_WIDTH = Math.min(width * 0.7, 300);

const AppSidebar = ({ isOpen, closeSidebar, navigation }) => {
  const { isDarkMode, toggleTheme, theme } = useContext(AppContext);
  const slideAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;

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
        
        // Cek apakah tujuannya Cart (yang ada di Stack Luar)
        if (route === 'Cart') {
          navigation.navigate('Cart');
        } else {
          // Jika tujuannya Home, Wishlist, dll (yang ada di Stack Dalam)
          navigation.navigate('MainApp', { screen: route });
        }
      }}
    >
      <Ionicons name={icon} size={24} color={theme.text} style={{ marginRight: 15 }} />
      <Text style={{ fontSize: 16, color: theme.text }}>{name}</Text>
    </TouchableOpacity>
  );

  return (
    <Modal transparent visible={isOpen} animationType="none" onRequestClose={closeSidebar}>
      <View style={styles.overlay}>
        <TouchableWithoutFeedback onPress={closeSidebar}>
          <View style={[styles.backdrop, { backgroundColor: 'rgba(0,0,0,0.5)' }]} />
        </TouchableWithoutFeedback>

        <Animated.View style={[styles.sidebar, { backgroundColor: theme.background, transform: [{ translateX: slideAnim }] }]}>
          
          {/* 2. BUNGKUS DENGAN SafeAreaView */}
          <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
            <View style={{ paddingTop: 20, paddingHorizontal: 20, flex: 1 }}>
              {navItem('Home', 'home', 'Home')}
              {navItem('Wishlist', 'heart', 'Wishlist')}
              {navItem('History', 'time', 'History')}
              {navItem('Profile', 'person', 'Profile')}
            </View>

            <View style={styles.bottomSection}>
              <Text style={{ color: theme.text, fontWeight: 'bold' }}>Dark Theme</Text>
              <Switch 
                value={isDarkMode} 
                onValueChange={toggleTheme} 
                trackColor={{ false: "#767577", true: theme.secondary }}
                thumbColor={isDarkMode ? "#fff" : "#f4f3f4"}
              />
            </View>
          </SafeAreaView>

        </Animated.View>
      </View>
    </Modal>
  );
};

// ... (styles tetap sama) ...
const styles = StyleSheet.create({
  overlay: { flex: 1, flexDirection: 'row' },
  backdrop: { ...StyleSheet.absoluteFillObject },
  sidebar: { width: SIDEBAR_WIDTH, height: '100%', elevation: 5, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 5 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15 },
  bottomSection: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center', borderTopWidth: 1, borderColor: '#eee' }
});

export default AppSidebar;