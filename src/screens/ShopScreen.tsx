import React, { useState } from 'react';
import { useAppContext } from '../context/CartContext';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image, // <-- Add this import
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';

const { width } = Dimensions.get('window');

const categories = [
  { id: 1, name: 'Clothing', icon: 'shirt' },
  { id: 2, name: 'Watches', icon: 'watch' },
  { id: 3, name: 'Accessories', icon: 'rose' },
];

const clothingSubcategories = [
  'All', 'Dresses', 'Blazers', 'Skirts', 'Co-ords', 'Tops', 'Pants', 'Shirts', 'Veils'
];

const watchesSubcategories = [
  'All', 'Retro', 'Classic', 'Designer', 'Luxury'
];

const accessoriesSubcategories = [
  'All', 'Bags', 'Sunglasses', 'Jewelry', 'Belts', 'Shoes'
];

// Add a products array for the grid
const products = [
  {
    id: 1,
    name: 'Summer White',
    brand: 'Hérmes',
    price: '$199',
    image: 'https://images.unsplash.com/photo-1660036174586-6bfbf900269b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 2,
    name: 'Semaster II',
    brand: 'Omega',
    price: '$4,500',
    image: 'https://images.unsplash.com/photo-1691865179028-1729b766a5cd?q=80&w=1402&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 3,
    name: 'Tote Handbag',
    brand: 'Gucci',
    price: '$899',
    image: 'https://plus.unsplash.com/premium_photo-1664391658474-c5509d4fc003?q=80&w=1060&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 4,
    name: 'No.5 Eau de Parfum',
    brand: 'Chanel',
    price: '$299',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1004&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 5,
    name: 'Clubmaster SLK',
    brand: 'Ray-Ban',
    price: '$1,299',
    image: 'https://images.unsplash.com/photo-1566421966482-ad8076104d8e?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 6,
    name: 'Leather Women Belt',
    brand: 'Gucci',
    price: '$799',
    image: 'https://images.unsplash.com/photo-1608461864721-b8f50c91c147?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 7,
    name: 'Bralette & Jeans',
    brand: 'Calvin Klein',
    price: '$1,399',
    image: 'https://images.unsplash.com/photo-1542996966-2e31c00bae31?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 8,
    name: 'Handbag',
    brand: 'Prada',
    price: '$3,500',
    image: 'https://images.unsplash.com/photo-1594631407781-1ef11623a6a3?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];

export default function ShopScreen({ navigation }: any) {
  const [selectedCategory, setSelectedCategory] = useState('Clothing');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const { wishlist, addToWishlist, removeFromWishlist } = useAppContext();

  const isWishlisted = (productId: string | number) => wishlist.some(item => item.id === String(productId));

  const handleWishlistToggle = (product: any) => {
    if (isWishlisted(product.id)) {
      removeFromWishlist(String(product.id));
    } else {
      addToWishlist({
        id: String(product.id),
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
      });
    }
  };

  const getSubcategories = () => {
    switch (selectedCategory) {
      case 'Clothing':
        return clothingSubcategories;
      case 'Watches':
        return watchesSubcategories;
      case 'Accessories':
        return accessoriesSubcategories;
      default:
        return [];
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shop</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Search')}>
            <Ionicons name="search-outline" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Filter')}>
            <Ionicons name="filter-outline" size={24} color={COLORS.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Categories */}
        <View style={styles.categoriesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryButton,
                  selectedCategory === category.name && styles.categoryButtonActive,
                ]}
                onPress={() => setSelectedCategory(category.name)}
              >
                <Ionicons 
                  name={category.icon as any} 
                  size={20} 
                  color={selectedCategory === category.name ? COLORS.background : COLORS.text} 
                />
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category.name && styles.categoryTextActive,
                ]}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Subcategories */}
        <View style={styles.subcategoriesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {getSubcategories().map((subcategory, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.subcategoryButton,
                  selectedSubcategory === subcategory
                    ? { backgroundColor: '#9B7EBD' }
                    : { backgroundColor: '#E0E0E0' },
                ]}
                onPress={() => setSelectedSubcategory(subcategory)}
              >
                <Text
                  style={[
                    styles.subcategoryText,
                    selectedSubcategory === subcategory
                      ? { color: '#fff' }
                      : { color: '#000' },
                  ]}
                >
                  {subcategory}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Products Grid */}
        <View style={styles.productsContainer}>
          <View style={styles.productsGrid}>
            {products.map((product) => (
              <TouchableOpacity 
                key={product.id} 
                style={styles.productCard}
                onPress={() => navigation.navigate('ProductDetails', { product })}
              >
                <View style={styles.productImagePlaceholder}>
                  {product.image ? (
                    <Image
                      source={{ uri: product.image }}
                      style={{ width: '100%', height: '100%', borderRadius: 8 }}
                      resizeMode="contain"
                    />
                  ) : (
                    <Ionicons name="shirt-outline" size={32} color={COLORS.textLight} />
                  )}
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productBrand}>{product.brand}</Text>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productPrice}>{product.price}</Text>
                  <TouchableOpacity
                    style={styles.wishlistButton}
                    onPress={() => handleWishlistToggle(product)}
                  >
                    <Ionicons
                      name={isWishlisted(product.id) ? 'heart' : 'heart-outline'}
                      size={16}
                      color={isWishlisted(product.id) ? '#E63946' : COLORS.textLight}
                    />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
    marginTop: 20,
  },
  headerTitle: {
    fontSize: FONTS.sizes['2xl'],
    fontFamily: FONTS.families.serif,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
  },
  headerActions: {
    flexDirection: 'row',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.sm,
  },
  categoriesContainer: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    marginRight: SPACING.sm,
  },
  categoryButtonActive: {
    backgroundColor: COLORS.primary,
  },
  categoryText: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
    color: COLORS.text,
    marginLeft: SPACING.xs,
  },
  categoryTextActive: {
    color: COLORS.background,
  },
  subcategoriesContainer: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  subcategoryButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    marginRight: SPACING.sm,
    ...SHADOWS.sm,
  },
  subcategoryText: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.normal,
  },
  productsContainer: {
    paddingHorizontal: SPACING.lg,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    width: (width - SPACING.lg * 3) / 2,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: 0,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
    overflow: 'hidden',
    minHeight: 320,
  },
  productImagePlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderTopRightRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 0,
  },
  productInfo: {
    position: 'relative',
    padding: SPACING.base,
    flex: 1,
    justifyContent: 'flex-start',
  },
  productName: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  productPrice: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.serif,
    fontWeight: FONTS.weights.bold,
    color: COLORS.primary,
  },
  wishlistButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  productBrand: {
    fontSize: FONTS.sizes.xs,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textLight,
    marginBottom: 2,
  },
});
