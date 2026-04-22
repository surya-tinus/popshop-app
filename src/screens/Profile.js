import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function Profile() {
  const { theme, isDarkMode } = useContext(AppContext);
  const cardColor = isDarkMode ? '#1E1E1E' : '#FFFFFF';

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      
      {/* KARTU PROFIL (ID CARD STYLE) */}
      <View style={[styles.profileCard, { backgroundColor: cardColor, shadowColor: isDarkMode ? '#000' : '#ccc' }]}>
        
        {/* --- Bagian Avatar & Nama --- */}
        <View style={styles.headerSection}>
          <View style={[styles.avatarContainer, { backgroundColor: isDarkMode ? '#333' : '#F5F5F5' }]}>
            <Ionicons name="person" size={60} color={theme.accent} />
          </View>

          {/* Menggunakan PPNeuebit untuk Nama agar besar dan stand-out */}
          <Text style={[styles.nameText, { color: theme.accent }]}>
            Surya Novensky Tinus
          </Text>
          
          {/* Menggunakan PPMondwest untuk Role/Title */}
          <Text style={[styles.roleText, { color: theme.text }]}>
            00000108624
          </Text>
        </View>

      </View>
    </ScrollView>
  );
}

// Komponen bantuan untuk merender baris informasi agar rapi
const InfoRow = ({ icon, label, value, theme }) => (
  <View style={styles.infoRow}>
    <View style={styles.infoLabelContainer}>
      <Ionicons name={icon} size={20} color={theme.mutedText} style={{ marginRight: 10 }} />
      <Text style={[styles.infoLabel, { color: theme.mutedText }]}>{label}</Text>
    </View>
    <Text style={[styles.infoValue, { color: theme.text }]} numberOfLines={2}>
      {value}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingTop: 20,
  },
  
  // Style Kartu Profil (Sama dengan elevasi/shadow page lain)
  profileCard: {
    marginHorizontal: 20,
    marginTop: 10,
    padding: 25,
    borderRadius: 16,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  // Avatar & Nama
  headerSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 30, // Menggunakan rounded box alih-alih lingkaran penuh agar lebih unik
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  nameText: {
    fontFamily: 'PPNeuebit', // Font tebal
    fontSize: 36,
    textAlign: 'center',
    letterSpacing: 1,
    marginBottom: 5,
  },
  roleText: {
    fontFamily: 'PPMondwest', // Font mesin tik
    fontSize: 18,
    textAlign: 'center',
  },

  // Garis Pemisah (Divider)
  divider: {
    borderBottomWidth: 1,
    borderStyle: 'dashed', // Garis putus-putus ala jurnal
    marginVertical: 20,
  },

  // Bagian Informasi
  infoSection: {
    gap: 20, // Jarak vertikal antar baris info
  },
  infoRow: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  infoLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  infoLabel: {
    fontFamily: 'PPMondwest', // Label dengan font kustom
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  infoValue: {
    fontFamily: 'PPMondwest', // Value dengan font kustom
    fontSize: 18,
    marginLeft: 30, // Sejajar dengan teks label (melewati ikon)
  }
});