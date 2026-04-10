import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function HistoryDetail({ route }) {
  const { isDarkMode } = useContext(AppContext);
  
  // Menerima data transaksi yang dikirim dari halaman History sebelumnya
  const { transaction } = route.params; 

  const bgColor = isDarkMode ? '#121212' : '#cfcfcf';
  const cardColor = isDarkMode ? '#1e1e1e' : '#ffffff';
  const textColor = isDarkMode ? '#ffffff' : '#000000';

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        
        <Text style={[styles.codeText, { color: textColor }]}>Code: {transaction.id}</Text>
        
        <Text style={[styles.sectionTitle, { color: textColor }]}>Products:</Text>
        
        {/* Looping semua produk yang dibeli di transaksi ini */}
        {transaction.items.map((item, index) => (
          <Text key={item.id} style={[styles.itemText, { color: textColor }]}>
            {index + 1}. {item.name} ({item.quantity}x) = Rp {(item.price * item.quantity).toLocaleString('id-ID')}
          </Text>
        ))}

        <View style={[styles.divider, { borderBottomColor: isDarkMode ? '#444' : '#ccc' }]} />
        
        <Text style={[styles.totalText, { color: textColor }]}>
          Total : Rp {transaction.total.toLocaleString('id-ID')}
        </Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  card: {
    padding: 20,
    borderRadius: 15,
    elevation: 2,
  },
  codeText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  itemText: {
    fontSize: 14,
    marginBottom: 5,
    marginLeft: 5,
  },
  divider: {
    borderBottomWidth: 1,
    marginVertical: 15,
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
  }
}); 