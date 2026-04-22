import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import Swiper from 'react-native-swiper';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function Home() {
  // 1. Panggil `sliders` dari context
  const { products, sliders, addToCart, addToWishlist, theme } = useContext(AppContext);
  
  const [starredItems, setStarredItems] = useState([]);

  const handleToggleStar = (item) => {
    addToWishlist(item);
    if (starredItems.includes(item.id)) {
      setStarredItems(starredItems.filter(id => id !== item.id));
    } else {
      setStarredItems([...starredItems, item.id]);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      
      {/* --- SECTION 1: HIGHLIGHTS (SWIPER) --- */}
      <View style={styles.sliderContainer}>
        <Swiper 
          autoplay 
          showsPagination={true} 
          dotColor="#ccc" 
          activeDotColor={theme.accent} 
        >
          {/* 2. Gunakan data `sliders` di sini, bukan `products` */}
          {sliders.map((item) => (
            <View key={item.id} style={[styles.slide, { backgroundColor: theme.card }]}>
              <Image 
                source={item.image} 
                style={styles.imagePlaceholder} 
                resizeMode="cover" // Slider biasanya lebih bagus pakai 'cover' agar full memenuhi kotak
              />
            </View>
          ))}
        </Swiper>
      </View>

      {/* --- SECTION 2: PRODUCT LIST (GRID) --- */}
      <View style={styles.gridContainer}>
        {products.map((item) => {
          const isStarred = starredItems.includes(item.id);

          return (
            <View key={item.id} style={[styles.card, { backgroundColor: theme.card }]}>
              
              {/* UBAH INI MENJADI "cover" */}
              <Image 
                source={item.image} 
                style={styles.imagePlaceholderSmall} 
                resizeMode="contain" // <-- INI YANG AKAN MEMBUAT GAMBAR FULL MENGISI KOTAK 3:4 TANPA SISA RUANG PUTIH
              />
              
              <Text style={[styles.productName, { color: theme.text }]} numberOfLines={1}>
                {item.name}
              </Text>

              <Text style={[styles.productPrice, { color: theme.accent}]}>
  Rp {item.price.toLocaleString('id-ID')}
</Text>
              
              <View style={styles.actionRow}>
                <TouchableOpacity onPress={() => handleToggleStar(item)}>
                  <Ionicons 
                    name={isStarred ? "star" : "star-outline"} 
                    size={26} 
                    color="#EEBB5D" 
                  />
                </TouchableOpacity>
                
                <TouchableOpacity onPress={() => addToCart(item)}>
                  <Ionicons name="add" size={28} color={theme.text} />
                </TouchableOpacity>
              </View>

            </View>
          );
        })}
      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sliderContainer: { 
    height: 250, 
    marginTop: 15,
    marginBottom: 10,
  },
  slide: { 
    flex: 1, 
    marginHorizontal: 20, 
    marginBottom: 40, 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 2, 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 5, 
    shadowOffset: { width: 0, height: 2 },
    overflow: 'hidden' // Memastikan gambar cover tidak keluar dari lengkungan radius
  },
  imagePlaceholder: { 
    width: '100%', 
    height: '100%', 
  },
  gridContainer: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingBottom: 20 
  },
  card: { 
    width: '47%', 
    borderRadius: 15, 
    padding: 12, 
    marginBottom: 15, 
    elevation: 1, 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 4, 
    shadowOffset: { width: 0, height: 2 } 
  },
  imagePlaceholderSmall: { 
    width: '100%',
    height: 180,
    aspectRatio: 63/88, 
    borderRadius: 10, 
    marginBottom: 12 
},
  productName: { 
    fontFamily: 'PPNeuebit', 
    fontSize: 24, 
    marginBottom: -4, 
  },
  productPrice: { 
    fontFamily: 'PPMondwest',
    paddingTop: 5,
    fontSize: 15, 
    marginBottom: 10 
  },
  actionRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
  }
});