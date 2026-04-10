// Cart.js
import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function Cart() {
  const { cart, updateCartQuantity, removeFromCart, checkout, isDarkMode } = useContext(AppContext);

  // --- ERROR HANDLING & CHECKOUT ---
  const handleCheckout = () => {
    if (cart.length === 0) return; // Cegah checkout kalau kosong
    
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

  // Styling
  const bgColor = isDarkMode ? '#121212' : '#cfcfcf';
  const cardColor = isDarkMode ? '#1e1e1e' : '#ffffff';
  const textColor = isDarkMode ? '#ffffff' : '#000000';

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // --- RENDER ITEM DEPAN (Cart Item) ---
  const renderItem = (data) => (
    <View style={[styles.cartItem, { backgroundColor: cardColor }]}>
      <View style={styles.imagePlaceholder}>
        <Ionicons name="cube-outline" size={30} color="#888" />
      </View>
      
      <View style={styles.itemDetails}>
        <Text style={[styles.itemName, { color: textColor }]} numberOfLines={1}>
          {data.item.name}
        </Text>
        <Text style={styles.itemPrice}>Rp {data.item.price.toLocaleString('id-ID')}</Text>
      </View>

      <View style={[styles.quantityContainer, { backgroundColor: isDarkMode ? '#333' : '#f0f0f0' }]}>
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

  // --- RENDER TOMBOL BELAKANG (Hanya Hapus untuk Cart) ---
  const renderHiddenItem = (data) => (
    <View style={styles.rowBack}>
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => updateCartQuantity(data.item.id, -data.item.quantity)} // Set qty ke 0 untuk menghapus
      >
        <Ionicons name="trash" size={24} color="#fff" />
        <Text style={styles.deleteText}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );

  // --- RENDER BAGIAN BAWAH (Summary & Checkout) ---
  // Ini dimasukkan sebagai Footer agar ikut ter-scroll bersama list item
  const renderFooter = () => {
    if (cart.length === 0) return null;
    return (
      <View style={[styles.summaryCard, { backgroundColor: cardColor }]}>
        {cart.map((item) => (
          <View key={`summary-${item.id}`} style={styles.summaryRow}>
            <Text style={[styles.summaryText, { color: textColor }]}>
              {item.name} ({item.quantity}x)
            </Text>
            <Text style={[styles.summaryText, { color: textColor }]}>
              : Rp {(item.price * item.quantity).toLocaleString('id-ID')}
            </Text>
          </View>
        ))}
        <View style={[styles.divider, { borderBottomColor: isDarkMode ? '#444' : '#ccc' }]} />
        <Text style={[styles.totalText, { color: textColor }]}>
          Total : Rp {totalPrice.toLocaleString('id-ID')}
        </Text>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
          <Text style={styles.checkoutBtnText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    );
  };

  // --- JIKA KOSONG ---
  if (cart.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: bgColor }]}>
        <Ionicons name="cart-outline" size={80} color="#888" />
        <Text style={[styles.emptyText, { color: textColor }]}>Keranjang masih kosong</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={[styles.infoText, { color: isDarkMode ? '#aaa' : '#555' }]}>
        💡 Geser item ke kiri untuk menghapus
      </Text>
      
      <SwipeListView
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        renderHiddenItem={renderHiddenItem}
        rightOpenValue={-80} // Hanya bisa geser kiri untuk Cart
        disableRightSwipe={true} // Matikan geser kanan
        ListFooterComponent={renderFooter} // Masukkan summary ke bawah list
        contentContainerStyle={{ paddingBottom: 30, paddingTop: 10 }}
        useNativeDriver={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 18, marginTop: 10, fontWeight: 'bold' },
  infoText: { textAlign: 'center', fontSize: 12, marginTop: 10, marginBottom: 5 },
  
  // Style Cart Item
  cartItem: {
    flexDirection: 'row', padding: 15, marginHorizontal: 15, marginBottom: 10,
    borderRadius: 15, alignItems: 'center', elevation: 1,
  },
  imagePlaceholder: {
    width: 60, height: 60, backgroundColor: 'rgba(150,150,150,0.2)',
    borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15,
  },
  itemDetails: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: 'bold' },
  itemPrice: { fontSize: 14, color: '#02cc70', fontWeight: 'bold', marginTop: 4 },
  
  // Style Kontrol Qty
  quantityContainer: { flexDirection: 'row', alignItems: 'center', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  qtyBtn: { paddingHorizontal: 10 },
  qtyText: { fontSize: 18, fontWeight: 'bold' },
  qtyValue: { fontSize: 16, fontWeight: 'bold', marginHorizontal: 10 },

  // Style Hidden Item (Delete)
  rowBack: {
    alignItems: 'center', flex: 1, flexDirection: 'row', justifyContent: 'flex-end',
    marginHorizontal: 15, marginBottom: 10, paddingRight: 10,
  },
  deleteBtn: {
    backgroundColor: '#ff5252', width: 75, height: '100%',
    justifyContent: 'center', alignItems: 'center', borderRadius: 15,
  },
  deleteText: { color: '#FFF', fontSize: 12, marginTop: 4 },

  // Style Footer/Summary
  summaryCard: { margin: 15, padding: 20, borderRadius: 15, elevation: 2 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryText: { fontSize: 14, fontWeight: 'bold' },
  divider: { borderBottomWidth: 1, marginVertical: 15 },
  totalText: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  checkoutBtn: { backgroundColor: '#02f202', paddingVertical: 15, borderRadius: 30, alignItems: 'center' },
  checkoutBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});