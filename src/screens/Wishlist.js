// Wishlist.js
import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart, isDarkMode, theme } = useContext(AppContext);

  const bgColor = theme.background;
  const cardColor = isDarkMode ? '#1E1E1E' : '#FFFFFF';
  const textColor = theme.text;
  const accentColor = theme.accent; 

  // --- RENDER ITEM DEPAN (Yang bisa digeser) ---
  const renderItem = (data) => (
    <View style={[styles.wishlistItem, { backgroundColor: cardColor, shadowColor: isDarkMode ? '#000' : '#ccc' }]}>
      <Image 
  source={data.item.image} 
  style={styles.imagePlaceholder} 
  resizeMode="contain"
/>
      
      <View style={styles.itemDetails}>
        {/* Menggunakan PPMondwest untuk Nama Barang */}
        <Text style={[styles.itemName, { color: textColor }]} numberOfLines={1}>
          {data.item.name}
        </Text>
        {/* Menggunakan PPNeuebit untuk Harga agar tebal dan stand-out */}
        <Text style={[styles.itemPrice, { color: accentColor }]}>
          Rp {data.item.price.toLocaleString('id-ID')}
        </Text>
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
        <Ionicons name="cart" size={24} color="#fff" />
        <Text style={styles.actionText}>Keranjang</Text>
      </TouchableOpacity>

      {/* Tombol Kanan (Hapus) */}
      <TouchableOpacity
        style={[styles.actionBtn, styles.deleteAction]}
        onPress={() => removeFromWishlist(data.item.id)}
      >
        <Ionicons name="trash-outline" size={24} color="#fff" />
        <Text style={styles.actionText}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );

  // --- JIKA WISHLIST KOSONG ---
  if (wishlist.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: bgColor }]}>
        <Ionicons name="heart-dislike-outline" size={80} color={isDarkMode ? '#444' : '#ccc'} />
        {/* Menggunakan PPNeuebit untuk judul kosong */}
        <Text style={[styles.emptyText, { color: textColor }]}>Belum ada barang impian nih</Text>
        {/* Menggunakan PPMondwest untuk sub-teks */}
        <Text style={{ fontFamily: 'PPMondwest', color: '#888', marginTop: 8, fontSize: 16 }}>
          Yuk, tandai barang favoritmu di Home!
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Teks petunjuk menggunakan PPMondwest */}
      <Text style={[styles.infoText, { color: isDarkMode ? '#888' : '#aaa' }]}>
        💡 Geser Kanan untuk Cart | Geser Kiri untuk Hapus
      </Text>
      
      <SwipeListView
        data={wishlist}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        renderHiddenItem={renderHiddenItem}
        leftOpenValue={85}   
        rightOpenValue={-85} 
        contentContainerStyle={{ paddingBottom: 40, paddingTop: 10 }}
        useNativeDriver={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { 
    fontFamily: 'PPNeuebit', // Font kustom
    fontSize: 26, 
    marginTop: 15, 
    letterSpacing: 1 
  },
  infoText: { 
    fontFamily: 'PPMondwest', // Font kustom
    textAlign: 'center', 
    fontSize: 14, 
    marginTop: 5, 
    marginBottom: 10 
  },
  
  wishlistItem: {
    flexDirection: 'row',
    padding: 15,
    marginHorizontal: 20, 
    marginBottom: 12,     
    borderRadius: 16,     
    alignItems: 'center',
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imagePlaceholder: {
  width: 60, 
  height: 80,  // sedikit portrait biar kartu keliatan
  borderRadius: 12, 
  marginRight: 15,
},
  itemDetails: { flex: 1 },
  itemName: { 
    fontFamily: 'PPMondwest', // Font kustom
    fontSize: 18, // Dibesarkan sedikit karena font pixel kadang terasa kecil
    marginBottom: 2 
  },
  itemPrice: { 
    fontFamily: 'PPNeuebit', // Font kustom
    fontSize: 22, 
    marginTop: 2 
  },

  rowBack: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between', 
    marginHorizontal: 20, 
    marginBottom: 12,     
  },
  actionBtn: {
    width: 85,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16, 
  },
  cartAction: { backgroundColor: '#34C759' }, 
  deleteAction: { backgroundColor: '#FF3B30' }, 
  actionText: { 
    fontFamily: 'PPMondwest', // Font kustom
    color: '#FFF', 
    fontSize: 14, 
    marginTop: 4 
  } 
});