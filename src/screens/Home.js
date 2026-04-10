import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Swiper from 'react-native-swiper';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

const { width } = Dimensions.get('window');

export default function Home() {
  // 1. Panggil data produk dan 'theme' dari otak aplikasi kita
  const { products, addToCart, addToWishlist, theme } = useContext(AppContext);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      
      {/* --- SECTION 1: HIGHLIGHTS (SWIPER) --- */}
      <View style={styles.sliderContainer}>
        <Swiper 
          autoplay 
          showsPagination={true} 
          dotColor="#ccc" 
          activeDotColor={theme.accent} // Titik aktif pakai warna Accent
        >
          {products.slice(0, 5).map((item) => (
            <View key={`slider-${item.id}`} style={[styles.slide, { backgroundColor: theme.card }]}>
              {/* Placeholder Gambar Slider */}
              <View style={styles.imagePlaceholder}>
                <Ionicons name="image-outline" size={60} color={theme.mutedText} />
              </View>
            </View>
          ))}
        </Swiper>
      </View>

      {/* --- SECTION 2: PRODUCT LIST (GRID) --- */}
      <View style={styles.gridContainer}>
        {products.map((item) => (
          <View key={item.id} style={[styles.card, { backgroundColor: theme.card }]}>
            
            {/* Placeholder Gambar Produk (Kotak Putih/Abu sesuai desain) */}
            <View style={styles.imagePlaceholderSmall} />
            
            {/* Teks dengan Custom Font */}
            <Text style={[styles.productName, { color: theme.text }]} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={[styles.productPrice, { color: theme.accent }]}>
              Rp {item.price.toLocaleString('id-ID')}
            </Text>
            
            {/* Action Row: Star & Plus (Sesuai posisi di mockup) */}
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => addToWishlist(item)}>
                {/* Pakai warna sekunder untuk ikon bintang */}
                <Ionicons name="star-outline" size={26} color={theme.secondary} />
              </TouchableOpacity>
              
              <TouchableOpacity onPress={() => addToCart(item)}>
                <Ionicons name="add" size={28} color={theme.text} />
              </TouchableOpacity>
            </View>

          </View>
        ))}
      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  sliderContainer: { 
    height: 250, // Ditinggikan sedikit biar proporsional
    marginTop: 15,
    marginBottom: 10,
  },
  slide: { 
    flex: 1, 
    marginHorizontal: 20, 
    marginBottom: 40, // Space untuk pagination dots
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 2, 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 5, 
    shadowOffset: { width: 0, height: 2 } 
  },
  imagePlaceholder: { 
    width: '100%', 
    height: '100%', 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(150,150,150,0.1)' 
  },
  gridContainer: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingBottom: 20 
  },
  card: { 
    width: (width / 2) - 28, 
    borderRadius: 15, 
    padding: 12, // Disesuaikan agar pas
    marginBottom: 15, 
    elevation: 1, 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 4, 
    shadowOffset: { width: 0, height: 2 } 
  },
  imagePlaceholderSmall: { 
    width: '100%', 
    height: 120, // Diperbesar supaya mirip card di mockup
    backgroundColor: '#FFFFFF', // Putih cerah untuk gambar
    borderRadius: 10, 
    marginBottom: 12 
  },
  productName: { 
    fontFamily: 'PPNeuebit', // CUSTOM FONT!
    fontSize: 24, 
    marginBottom: -4, // Mengurangi jarak bawaan font
  },
  productPrice: { 
    fontFamily: 'PPMondwest', // CUSTOM FONT!
    fontSize: 15, 
    marginBottom: 10 
  },
  actionRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
  }
});