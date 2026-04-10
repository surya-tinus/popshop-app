// Wishlist.js
import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart, isDarkMode } = useContext(AppContext);

  // Styling dinamis
  const bgColor = isDarkMode ? '#121212' : '#cfcfcf';
  const cardColor = isDarkMode ? '#1e1e1e' : '#ffffff';
  const textColor = isDarkMode ? '#ffffff' : '#000000';

  // --- RENDER ITEM DEPAN (Yang bisa digeser) ---
  const renderItem = (data) => (
    <View style={[styles.wishlistItem, { backgroundColor: cardColor }]}>
      <View style={styles.imagePlaceholder}>
        <Ionicons name="cube-outline" size={30} color="#888" />
      </View>
      <View style={styles.itemDetails}>
        <Text style={[styles.itemName, { color: textColor }]} numberOfLines={1}>
          {data.item.name}
        </Text>
        <Text style={styles.itemPrice}>Rp {data.item.price.toLocaleString('id-ID')}</Text>
      </View>
    </View>
  );

  // --- RENDER TOMBOL DI BELAKANG (Saat digeser) ---
  const renderHiddenItem = (data) => (
    <View style={styles.rowBack}>
      {/* Tombol Kiri (Add to Cart) */}
      <TouchableOpacity
        style={[styles.actionBtn, styles.cartAction]}
        onPress={() => {
          addToCart(data.item);
          removeFromWishlist(data.item.id);
        }}
      >
        <Ionicons name="cart" size={30} color="#fff" />
      </TouchableOpacity>

      {/* Tombol Kanan (Hapus) */}
      <TouchableOpacity
        style={[styles.actionBtn, styles.deleteAction]}
        onPress={() => removeFromWishlist(data.item.id)}
      >
        <Ionicons name="trash-outline" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );

  // --- JIKA WISHLIST KOSONG ---
  if (wishlist.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: bgColor }]}>
        <Ionicons name="heart-dislike-outline" size={80} color="#888" />
        <Text style={[styles.emptyText, { color: textColor }]}>Wishlist kamu masih kosong</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={[styles.infoText, { color: isDarkMode ? '#aaa' : '#555' }]}>
        💡 Geser Kanan untuk Cart | Geser Kiri untuk Hapus
      </Text>
      <SwipeListView
        data={wishlist}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        renderHiddenItem={renderHiddenItem}
        leftOpenValue={80}   // Seberapa jauh bisa digeser ke kanan (buka tombol kiri)
        rightOpenValue={-80} // Seberapa jauh bisa digeser ke kiri (buka tombol kanan)
        contentContainerStyle={{ paddingBottom: 20 }}
        // Untuk animasi yang lebih halus
        useNativeDriver={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 18, marginTop: 10, fontWeight: 'bold' },
  infoText: { textAlign: 'center', fontSize: 12, marginVertical: 10 },
  
  // Style Item Depan
  wishlistItem: {
    flexDirection: 'row',
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 2,
    alignItems: 'center',
    elevation: 2, // Tambah shadow
  },
  imagePlaceholder: {
    width: 60, height: 60, backgroundColor: 'rgba(150,150,150,0.2)',
    borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15,
  },
  itemDetails: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: 'bold' },
  itemPrice: { fontSize: 14, color: '#02cc70', fontWeight: 'bold', marginTop: 4 },

  // Style Latar Belakang (Tombol Aksi)
  rowBack: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between', // Pisahkan tombol ke ujung kiri & kanan
    marginHorizontal: 15,
    marginBottom: 2,
  },
  actionBtn: {
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartAction: { backgroundColor: '#02f202' }, // Hijau
  deleteAction: { backgroundColor: '#ff3b30' }, // Merah
});