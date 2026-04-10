import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function History({ navigation }) {
  const { history, isDarkMode } = useContext(AppContext);
  const [search, setSearch] = useState('');

  // Styling dinamis
  const bgColor = isDarkMode ? '#121212' : '#cfcfcf';
  const cardColor = isDarkMode ? '#1e1e1e' : '#ffffff';
  const textColor = isDarkMode ? '#ffffff' : '#000000';

  // Fitur Filter berdasarkan ID Transaksi
  const filteredHistory = history.filter((item) => 
    item.id.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity style={[styles.card, { backgroundColor: cardColor }]} onPress={() => navigation.navigate('HistoryDetail', { transaction: item })}>
      <View>
        <Text style={[styles.codeText, { color: textColor }]}>Code: {item.id}</Text>
        <Text style={[styles.totalText, { color: textColor }]}>Total : Rp {item.total.toLocaleString('id-ID')}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Kolom Pencarian / Filter */}
      <View style={[styles.searchContainer, { backgroundColor: isDarkMode ? '#333' : '#e0e0e0' }]}>
        <TextInput
          style={[styles.searchInput, { color: textColor }]}
          placeholder="Filter Code (ex: TRX123)"
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {filteredHistory.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: textColor }]}>Belum ada riwayat transaksi.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredHistory}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchContainer: {
    margin: 15,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  searchInput: {
    height: 40,
    fontSize: 16,
  },
  card: {
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 20,
    borderRadius: 15,
    elevation: 2,
  },
  codeText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  totalText: {
    fontSize: 14,
    marginBottom: 15,
  },
  
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16 }
});