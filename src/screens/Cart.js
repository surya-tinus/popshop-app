// Cart.js
import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform, Image } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function Cart() {
  const { cart, updateCartQuantity, checkout, isDarkMode, theme } = useContext(AppContext);

  const handleCheckout = () => {
    if (cart.length === 0) return; 
    
    if (Platform.OS === 'web') {
      const isConfirmed = window.confirm("Apakah kamu yakin ingin menyelesaikan pesanan ini?");
      if (isConfirmed) checkout();
    } else {
      Alert.alert(
        "Konfirmasi Checkout",
        "Apakah kamu yakin ingin menyelesaikan pesanan ini?",
        [
          { text: "Batal", style: "cancel" },
          { text: "Ya, Beli", onPress: () => checkout() }
        ]
      );
    }
  };

  const bgColor = theme.background; 
  const cardColor = isDarkMode ? '#1E1E1E' : '#FFFFFF'; 
  const textColor = theme.text;
  const accentColor = theme.accent; 

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // --- RENDER ITEM DEPAN (Cart Item) ---
  const renderItem = (data) => (
    <View style={[styles.cartItem, { backgroundColor: cardColor, shadowColor: isDarkMode ? '#000' : '#ccc' }]}>
      <Image 
  source={data.item.image} 
  style={styles.imagePlaceholder} 
  resizeMode="contain"
/>
      
      <View style={styles.itemDetails}>
        <Text style={[styles.itemName, { color: textColor }]} numberOfLines={1}>
          {data.item.name}
        </Text>
        <Text style={[styles.itemPrice, { color: accentColor }]}>
          Rp {data.item.price.toLocaleString('id-ID')}
        </Text>
      </View>

      <View style={[styles.quantityContainer, { backgroundColor: isDarkMode ? '#333' : '#F5F5F5' }]}>
        <TouchableOpacity onPress={() => updateCartQuantity(data.item.id, -1)} style={styles.qtyBtn}>
          <Text style={[styles.qtyText, { color: textColor }]}>-</Text>
        </TouchableOpacity>
        <Text style={[styles.qtyValue, { color: textColor }]}>{data.item.quantity}</Text>
        <TouchableOpacity onPress={() => updateCartQuantity(data.item.id, 1)} style={styles.qtyBtn}>
          <Text style={[styles.qtyText, { color: textColor }]}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // --- RENDER TOMBOL BELAKANG (Hapus) ---
  const renderHiddenItem = (data) => (
    <View style={styles.rowBack}>
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => updateCartQuantity(data.item.id, -data.item.quantity)} 
      >
        <Ionicons name="trash" size={24} color="#fff" />
        <Text style={styles.deleteText}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );

  // --- RENDER SUMMARY (Footer) ---
  const renderFooter = () => {
    if (cart.length === 0) return null;
    return (
      <View style={[styles.summaryCard, { backgroundColor: cardColor, shadowColor: isDarkMode ? '#000' : '#ccc' }]}>
        {cart.map((item) => (
          <View key={`summary-${item.id}`} style={styles.summaryRow}>
            <Text style={[styles.summaryTextLeft, { color: textColor }]}>
              {item.name} <Text style={{ color: '#888', fontFamily: 'PPMondwest', fontSize: 16 }}>x{item.quantity}</Text>
            </Text>
            <Text style={[styles.summaryTextRight, { color: textColor }]}>
              Rp {(item.price * item.quantity).toLocaleString('id-ID')}
            </Text>
          </View>
        ))}
        
        <View style={[styles.divider, { borderBottomColor: isDarkMode ? '#333' : '#E0E0E0' }]} />
        
        <View style={styles.totalRow}>
          <Text style={[styles.totalLabel, { color: textColor }]}>Total Pembayaran</Text>
          <Text style={[styles.totalValue, { color: accentColor }]}>
            Rp {totalPrice.toLocaleString('id-ID')}
          </Text>
        </View>

        <TouchableOpacity style={[styles.checkoutBtn, { backgroundColor: accentColor }]} onPress={handleCheckout}>
          <Text style={styles.checkoutBtnText}>Checkout </Text>
        </TouchableOpacity>
      </View>
    );
  };

  // --- JIKA KOSONG ---
  if (cart.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: bgColor }]}>
        <Ionicons name="cart-outline" size={80} color={isDarkMode ? '#444' : '#ccc'} />
        <Text style={[styles.emptyText, { color: textColor }]}>Keranjang kamu masih kosong</Text>
        <Text style={{ fontFamily:'PPMondwest', fontSize: 16, color: '#888', marginTop: 8 }}>Yuk, cari barang lucu di Home!</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={[styles.infoText, { color: isDarkMode ? '#888' : '#aaa' }]}>
        💡 Geser item ke kiri untuk menghapus
      </Text>
      
      <SwipeListView
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        renderHiddenItem={renderHiddenItem}
        rightOpenValue={-80} 
        disableRightSwipe={true} 
        ListFooterComponent={renderFooter} 
        contentContainerStyle={{ paddingBottom: 40, paddingTop: 10 }}
        useNativeDriver={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  // Neuebit dinaikkan agar proporsional sebagai judul
  emptyText: { fontFamily: 'PPNeuebit', fontSize: 28, marginTop: 15 },
  infoText: { fontFamily: 'PPNeuebit', textAlign: 'center', fontSize: 16, marginTop: 5, marginBottom: 10 },
  
  cartItem: {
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
  // Neuebit untuk nama (Size dibesarkan)
  itemName: { fontFamily: 'PPNeuebit', fontSize: 24, marginBottom: 2 },
  // Mondwest untuk harga (Size dikecilkan agar seimbang)
  itemPrice: { fontFamily: 'PPMondwest', fontSize: 15, paddingTop: 4 },
  
  quantityContainer: { 
    flexDirection: 'row', alignItems: 'center', 
    borderRadius: 20, paddingHorizontal: 8, paddingVertical: 4 
  },
  qtyBtn: { paddingHorizontal: 10, paddingVertical: 2 },
  // Mondwest untuk angka dan simbol (biar kerasa retro-nya)
  qtyText: { fontFamily: 'PPMondwest', fontSize: 20, paddingTop: 4 },
  qtyValue: { fontFamily: 'PPMondwest', fontSize: 18, marginHorizontal: 8, paddingTop: 4 },

  rowBack: {
    alignItems: 'center', flex: 1, flexDirection: 'row', justifyContent: 'flex-end',
    marginHorizontal: 20, 
    marginBottom: 12,    
    paddingRight: 10,
  },
  deleteBtn: {
    backgroundColor: '#FF3B30', 
    width: 70, height: '100%', 
    justifyContent: 'center', alignItems: 'center', 
    borderRadius: 16, 
  },
  // Neuebit untuk tombol delete
  deleteText: { fontFamily: 'PPNeuebit', color: '#FFF', fontSize: 18, marginTop: 4 },

  summaryCard: { 
    marginHorizontal: 20, marginTop: 10, padding: 20, 
    borderRadius: 16, elevation: 3,
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' },
  // Dipecah jadi dua style agar Neuebit dan Mondwest tidak tabrakan
  summaryTextLeft: { fontFamily: 'PPNeuebit', fontSize: 22 },
  summaryTextRight: { fontFamily: 'PPMondwest', fontSize: 15, paddingTop: 4 },
  divider: { borderBottomWidth: 1, marginVertical: 15 },
  
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  totalLabel: { fontFamily: 'PPNeuebit', fontSize: 26 },
  totalValue: { fontFamily: 'PPMondwest', fontSize: 18, paddingTop: 4 },
  
  checkoutBtn: { 
    paddingVertical: 16, borderRadius: 12, alignItems: 'center' 
  },
  // Neuebit untuk tombol checkout
  checkoutBtnText: { fontFamily: 'PPNeuebit', color: '#fff', fontSize: 26, letterSpacing: 0.5, paddingTop: 2 }
});