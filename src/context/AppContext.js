import React, { createContext, useState } from 'react';
import { Alert } from 'react-native';
// 1. Inisialisasi Context
export const AppContext = createContext();

// 2. Data Dummy Produk (Minimal 6 produk sesuai soal)
const DUMMY_PRODUCTS = [
  { id: 'p1', name: 'Product 1', price: 19000 },
  { id: 'p2', name: 'Product 2', price: 29000 },
  { id: 'p3', name: 'Product 3', price: 70000 },
  { id: 'p4', name: 'Product 4', price: 19000 },
  { id: 'p5', name: 'Product 5', price: 19000 },
  { id: 'p6', name: 'Krim', price: 25000 },
];

// Fungsi Helper: Generate ID Transaksi (3 Huruf + 3 Angka)
const generateTransactionId = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  let id = '';
  for (let i = 0; i < 3; i++) id += letters.charAt(Math.floor(Math.random() * letters.length));
  for (let i = 0; i < 3; i++) id += numbers.charAt(Math.floor(Math.random() * numbers.length));
  return id;
};

// 3. Provider Component
export const AppProvider = ({ children }) => {
  // --- STATE ---
  const [products] = useState(DUMMY_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [history, setHistory] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false); // Default Light Mode

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  // --- CUSTOM COLOR PALETTE ---
  const theme = {
    background: isDarkMode ? '#2E1F24' : '#F5F2F3', // Primary
    card: isDarkMode ? '#3D2A31' : '#FFFFFF',       // Sedikit kontras dari background
    text: isDarkMode ? '#F5F2F3' : '#2E1F24',
    secondary: isDarkMode ? '#A3BC80' : '#718C4A',  // Tombol positif/Add
    accent: isDarkMode ? '#E3B4B4' : '#943737',     // Tombol negatif/Delete/Badge
    mutedText: isDarkMode ? '#A3BC80' : '#718C4A',  // Warna sekunder untuk icon/harga
  };

  // --- FUNGSI CART ---
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        // Jika sudah ada di cart, tambah quantity
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Jika belum ada, masukkan dengan quantity 1
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (productId, amount) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.id === productId) {
          return { ...item, quantity: item.quantity + amount };
        }
        return item;
      }).filter((item) => item.quantity > 0); // Hapus produk jika quantity mencapai 0
    });
  };

  const clearCart = () => setCart([]);

  // --- FUNGSI WISHLIST ---
  const addToWishlist = (product) => {
    setWishlist((prevWishlist) => {
      // ERROR HANDLING: Mencegah duplikasi data
      if (prevWishlist.find((item) => item.id === product.id)) {
        Alert.alert('Oops!', 'Produk ini sudah ada di dalam Wishlist kamu.');
        return prevWishlist; // Kembalikan state lama, jangan ditambah
      }
      return [...prevWishlist, product];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== productId));
  };

  // --- FUNGSI CHECKOUT & HISTORY ---
  const checkout = () => {
    if (cart.length === 0) return;

    // Hitung total harga
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    const newTransaction = {
      id: generateTransactionId(), // ID Otomatis
      items: [...cart], // Copy isi cart saat ini
      total: totalPrice,
      date: new Date().toISOString(),
    };

    setHistory((prevHistory) => [newTransaction, ...prevHistory]);
    clearCart(); // Kosongkan cart setelah checkout
  };

  // 4. Value yang akan dibagikan ke seluruh aplikasi
  const contextValue = {
    products,
    cart,
    wishlist,
    history,
    isDarkMode,
    toggleTheme,
    addToCart,
    updateCartQuantity,
    addToWishlist,
    removeFromWishlist,
    checkout,
    theme,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};