import React, { createContext, useState } from 'react';
import { Alert } from 'react-native';

export const AppContext = createContext();

const generateTransactionId = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  let id = '';
  for (let i = 0; i < 3; i++) id += letters.charAt(Math.floor(Math.random() * letters.length));
  for (let i = 0; i < 3; i++) id += numbers.charAt(Math.floor(Math.random() * numbers.length));
  return id;
};

export const AppProvider = ({ children }) => {
  // --- DATA PRODUK ---
  const [products, setProducts] = useState([
    { id: '1', name: 'Umbreon', price: 500000, image: require('../../assets/product1.webp') },
    { id: '2', name: 'Sylveon', price: 300000, image: require('../../assets/product2.webp') },
    { id: '3', name: 'Glaceon', price: 75000, image: require('../../assets/product3.webp') },
    { id: '4', name: 'Leafeon', price: 25000, image: require('../../assets/product4.webp') },
    { id: '5', name: 'Vaporeon', price: 25000, image: require('../../assets/product5.webp') },
    { id: '6', name: 'Espeon', price: 25000, image: require('../../assets/product6.webp') },
  ]);

  // --- DATA SLIDER BANNERS ---
  const [sliders] = useState([
    { id: 's1', image: require('../../assets/slider1.webp') },
    { id: 's2', image: require('../../assets/slider2.webp') },
    { id: 's3', image: require('../../assets/slider3.webp') },
  ]);

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [history, setHistory] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false); 

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  const theme = {
    background: isDarkMode ? '#2E1F24' : '#F5F2F3', 
    card: isDarkMode ? '#3D2A31' : '#FFFFFF',       
    text: isDarkMode ? '#F5F2F3' : '#2E1F24',
    secondary: isDarkMode ? '#A3BC80' : '#718C4A',  
    accent: isDarkMode ? '#E3B4B4' : '#943737',     
    mutedText: isDarkMode ? '#A3BC80' : '#718C4A',  
  };

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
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
      }).filter((item) => item.quantity > 0); 
    });
  };

  const clearCart = () => setCart([]);

  const addToWishlist = (product) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.find((item) => item.id === product.id)) {
        Alert.alert('Oops!', 'Produk ini sudah ada di dalam Wishlist kamu.');
        return prevWishlist; 
      }
      return [...prevWishlist, product];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== productId));
  };

  const checkout = () => {
    if (cart.length === 0) return;
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const newTransaction = {
      id: generateTransactionId(), 
      items: [...cart], 
      total: totalPrice,
      date: new Date().toISOString(),
    };
    setHistory((prevHistory) => [newTransaction, ...prevHistory]);
    clearCart(); 
  };

  const contextValue = {
    products,
    sliders, // <-- PENTING: Export sliders agar bisa dipakai di Home.js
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