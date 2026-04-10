import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function Profile() {
  // 1. Panggil 'theme' dari AppContext
  const { theme } = useContext(AppContext);

  // Perhatikan: Kita tidak perlu lagi membuat variabel bgColor, cardColor, dll.
  // Kita langsung panggil theme.background, theme.card, dll di bagian style.

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.profileCard, { backgroundColor: theme.card }]}>
        
        <View style={styles.imageContainer}>
          {/* Ikon menggunakan warna secondary/muted */}
          <Ionicons name="person-circle" size={120} color={theme.mutedText} />
        </View>

        <Text style={[styles.nameText, { color: theme.text }]}>
          Surya Novensky Tinus
        </Text>
        
        <Text style={[styles.nimText, { color: theme.mutedText }]}>
          00000XXXXXX 
        </Text>
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20 
  },
  profileCard: {
    width: '100%',
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 4, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  imageContainer: {
    marginBottom: 20,
  },
  nameText: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  nimText: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '500',
  }
});