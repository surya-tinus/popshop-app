import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function HistoryDetail({ route }) {
  // 1. Pastikan memanggil `theme` dari AppContext
  const { isDarkMode, theme } = useContext(AppContext);
  const { transaction } = route.params; 

  // 2. Styling mengikuti Theme Context
  const bgColor = theme.background;
  const cardColor = isDarkMode ? '#1E1E1E' : '#FFFFFF';
  const textColor = theme.text;
  const accentColor = theme.accent;

  // Render format tanggal (opsional, jika di transaction belum ada tanggalnya, bisa diabaikan)
  const dateStr = transaction.date ? new Date(transaction.date).toLocaleDateString('id-ID') : 'Selesai';

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]} contentContainerStyle={{ paddingBottom: 40, paddingTop: 10 }}>
      
      {/* KARTU NOTA (RECEIPT CARD) */}
      <View style={[styles.receiptCard, { backgroundColor: cardColor, shadowColor: isDarkMode ? '#000' : '#ccc' }]}>
        
        {/* Header Nota */}
        <View style={styles.headerReceipt}>
          <Text style={{
                      fontFamily: 'PPNeuebit',
                      fontSize: 48,
                      color: theme.accent, 
                      
                    }}>
                      ✨
                    </Text>
          <Text style={[styles.titleText, { color: textColor }]}>R E C E I P T</Text>
          {/* Menggunakan PPMondwest untuk kode transaksi agar terasa seperti ketikan mesin tik / stempel */}
          <Text style={[styles.codeText, { color: accentColor }]}>#{transaction.id}</Text>
          <Text style={{ color: '#888', fontSize: 12, marginTop: 5 }}>Status: {dateStr}</Text>
        </View>

        <View style={styles.dashedDivider} />

        {/* Daftar Produk */}
        <Text style={[styles.sectionTitle, { color: textColor }]}>Item yang dibeli:</Text>
        
        <View style={styles.itemsContainer}>
          {transaction.items.map((item, index) => (
            <View key={item.id} style={styles.itemRow}>
              {/* Kolom Kiri: Qty & Nama */}
              <View style={styles.itemLeft}>
                <Text style={[styles.itemQty, { color: accentColor }]}>{item.quantity}x</Text>
                <Text style={[styles.itemName, { color: textColor }]} numberOfLines={2}>
                  {item.name}
                </Text>
              </View>
              {/* Kolom Kanan: Subtotal */}
              <Text style={[styles.itemSubtotal, { color: textColor }]}>
                Rp {(item.price * item.quantity).toLocaleString('id-ID')}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.dashedDivider} />

        {/* Bagian Total */}
        <View style={styles.totalContainer}>
          <Text style={[styles.totalLabel, { color: textColor }]}>Total Pembayaran</Text>
          {/* Menggunakan PPNeuebit untuk angka total agar bold dan stand-out */}
          <Text style={[styles.totalAmount, { color: accentColor }]}>
            Rp {transaction.total.toLocaleString('id-ID')}
          </Text>
        </View>

        {/* Footer Nota */}
        <View style={styles.footerReceipt}>
          <Text style={{ fontFamily: 'PPMondwest', fontSize: 14, color: '#888', textAlign: 'center' }}>
            Terima kasih telah berbelanja di
          </Text>
          <Text style={{ fontFamily: 'PPNeuebit', fontSize: 24, color: textColor, textAlign: 'center', marginTop: 5 }}>
            Pretty On Paper
          </Text>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  // Style Kartu Nota (Sama dengan elevasi/shadow page lain)
  receiptCard: {
    marginHorizontal: 20,
    marginTop: 15,
    padding: 25,
    borderRadius: 16,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  // Bagian Atas Nota
  headerReceipt: {
    alignItems: 'center',
    marginBottom: 20,
  },
  titleText: {
    fontFamily: 'PPNeuebit', // Font unik untuk judul nota
    fontSize: 28,
    letterSpacing: 2,
  },
  codeText: {
    fontFamily: 'PPMondwest', // Font mesin tik untuk ID
    fontSize: 20,
    marginTop: 5,
  },

  // Garis Putus-putus ala struk
  dashedDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    borderStyle: 'dashed', // Kunci dari tampilan nota!
    marginVertical: 20,
  },

  // Daftar Item
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  itemsContainer: {
    gap: 15, // Jarak antar baris item
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemLeft: {
    flexDirection: 'row',
    flex: 1,
    paddingRight: 10,
  },
  itemQty: {
    fontWeight: 'bold',
    marginRight: 10,
    width: 25, // Agar rata (align) ke bawah
  },
  itemName: {
    flex: 1,
    fontSize: 14,
  },
  itemSubtotal: {
    fontWeight: '600',
    fontSize: 14,
  },

  // Bagian Total Akhir
  totalContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  totalLabel: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 5,
  },
  totalAmount: {
    fontFamily: 'PPNeuebit', // Font angka besar
    fontSize: 48, // Ukuran super besar
  },

  // Footer Nota
  footerReceipt: {
    marginTop: 40,
    alignItems: 'center',
  }
});