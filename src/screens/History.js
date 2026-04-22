// History.js
import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import { AppContext } from '../context/AppContext';

export default function History({ navigation }) {
  const { history, isDarkMode, theme } = useContext(AppContext);
  const [search, setSearch] = useState('');

  const bgColor = theme.background;
  const cardColor = isDarkMode ? '#1E1E1E' : '#FFFFFF';
  const textColor = theme.text;
  const accentColor = theme.accent;

  const filteredHistory = history.filter((item) => 
    item.id.toLowerCase().includes(search.toLowerCase())
  );

  // --- RENDER CARD ITEM ---
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: cardColor, shadowColor: isDarkMode ? '#000' : '#ccc' }]} 
      onPress={() => navigation.navigate('HistoryDetail', { transaction: item })}
      activeOpacity={0.7}
    >
      <View style={[styles.iconBox, { backgroundColor: isDarkMode ? '#333' : '#F5F5F5' }]}>
        <Ionicons name="receipt-outline" size={24} color={accentColor} />
      </View>

      <View style={styles.cardDetails}>
        {/* Menggunakan PPMondwest untuk Kode agar terlihat seperti stempel */}
        <Text style={[styles.codeText, { color: textColor }]}>Kode: {item.id}</Text>
        <Text style={{ fontSize: 12, color: '#888', marginBottom: 2 }}>Berhasil Selesai</Text>
        
        {/* Menggunakan PPNeuebit untuk Total Harga agar stand-out */}
        <Text style={[styles.totalText, { color: accentColor }]}>
          Rp {item.total.toLocaleString('id-ID')}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#bbb" />
    </TouchableOpacity>
  );

  // --- RENDER HALAMAN KOSONG ---
  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="document-text-outline" size={80} color={isDarkMode ? '#444' : '#ccc'} />
      {/* Menggunakan PPNeuebit untuk judul kosong */}
      <Text style={[styles.emptyText, { color: textColor }]}>Belum ada riwayat transaksi</Text>
      {/* Menggunakan PPMondwest untuk sub-teks */}
      <Text style={{ fontFamily: 'PPMondwest', color: '#888', marginTop: 8, fontSize: 16 }}>
        Belanjaan yang kamu bayar akan muncul di sini.
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      
      {/* Kolom Pencarian */}
      <View style={styles.searchWrapper}>
        <View style={[styles.searchContainer, { backgroundColor: isDarkMode ? '#1E1E1E' : '#FFFFFF', shadowColor: isDarkMode ? '#000' : '#ccc' }]}>
          <Ionicons name="search" size={20} color="#888" style={{ marginRight: 10 }} />
          <TextInput
            style={[styles.searchInput, { color: textColor }]}
            placeholder="Cari kode transaksi..."
            placeholderTextColor="#888"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {/* List Riwayat */}
      {history.length === 0 ? (
        renderEmptyComponent()
      ) : (
        <FlatList
          data={filteredHistory}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={ 
            <View style={{ alignItems: 'center', marginTop: 50 }}>
              <Text style={{ fontFamily: 'PPMondwest', color: '#888', fontSize: 16 }}>
                Kode "{search}" tidak ditemukan.
              </Text>
            </View>
          }
          contentContainerStyle={{ paddingBottom: 40, paddingTop: 10 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  searchWrapper: { paddingHorizontal: 20, paddingTop: 15, paddingBottom: 10 },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 4, 
    elevation: 2, 
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  searchInput: {
    flex: 1,
    height: 45,
    fontFamily: 'PPMondwest', // Font kustom untuk input pencarian
    fontSize: 16,
    marginTop: 4, // Sedikit margin atas karena font custom kadang posisinya agak naik
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 15,
    borderRadius: 16,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  cardDetails: { flex: 1 },
  codeText: {
    fontFamily: 'PPMondwest', // Font kustom untuk Kode
    fontSize: 18, // Ukuran dibesarkan sedikit karena font pixel biasanya agak kecil
    marginBottom: 2,
  },
  totalText: {
    fontFamily: 'PPNeuebit', // Font kustom untuk Total
    fontSize: 24, // Ukuran dibesarkan agar sangat menonjol
    marginTop: 2,
  },
  
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },
  emptyText: { 
    fontFamily: 'PPNeuebit', // Font kustom untuk judul kosong
    fontSize: 28, 
    marginTop: 15, 
    letterSpacing: 1 
  }
});