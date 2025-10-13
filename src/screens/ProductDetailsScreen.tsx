import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Modal,
  Image,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
// Removed: import ImageViewer from 'react-native-image-zoom-viewer';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { useAppContext } from '../context/CartContext';

const { width, height } = Dimensions.get('window');

interface ProductDetailsScreenProps {
  navigation: any;
  route: any;
}

export default function ProductDetailsScreen({ navigation, route }: ProductDetailsScreenProps) {
  const { addToCart, wishlist, addToWishlist, removeFromWishlist } = useAppContext();
  const { product } = route.params;
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Check if product is in wishlist
  const isWishlisted = wishlist.some(item => item.id === product.id);

  // Fallback mock data for fields not present in the passed product
  const mockProduct = {
    originalPrice: product?.price || '',
    description: 'A stunning product. Description coming soon.',
    images: product?.image ? [product.image] : [null],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Red'],
    material: '100% Silk',
    careInstructions: 'Dry clean only. Store in a cool, dry place.',
    stylingTips: 'Pair with statement jewelry and elegant heels for a complete look.',
    inStock: true,
    rating: 4.8,
    reviews: 124,
  };
  const displayProduct = {
    ...mockProduct,
    ...product,
    images: product?.image ? [product.image] : mockProduct.images,
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      Alert.alert('Error', 'Please select a size');
      return;
    }
    if (!selectedColor) {
      Alert.alert('Error', 'Please select a color');
      return;
    }
    addToCart({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    Alert.alert('Success', 'Added to cart!', [
      { text: 'Go to Cart', onPress: () => navigation.navigate('Main', { screen: 'Cart' }) },
      { text: 'Continue Shopping', style: 'cancel' },
    ]);
  };

  const handleAddToWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
      Alert.alert('Success', 'Removed from wishlist');
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
      });
      Alert.alert('Success', 'Added to wishlist');
    }
  };

  const handleImagePress = (index: number) => {
    setCurrentImageIndex(index);
    setImageModalVisible(true);
  };

  const imageUrls = displayProduct.images.filter((url: string | null) => url !== null).map((url: string) => ({ url: url! }));

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => navigation.navigate('Main', { screen: 'Wishlist' })}
          >
            <Ionicons name="heart-outline" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="share-outline" size={24} color={COLORS.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Images */}
        <View style={styles.imageContainer}>
          <TouchableOpacity
            style={styles.mainImage}
            onPress={() => handleImagePress(0)}
          >
            {displayProduct.images[0] ? (
              <Image source={{ uri: displayProduct.images[0] }} style={styles.image} />
            ) : (
              <View style={[styles.image, styles.placeholderImage]}>
                <Ionicons name="image-outline" size={48} color={COLORS.textLight} />
              </View>
            )}
            <View style={styles.zoomOverlay}>
              <Ionicons name="expand-outline" size={24} color={COLORS.background} />
            </View>
          </TouchableOpacity>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.thumbnailContainer}>
            {displayProduct.images.map((image: string | null, index: number) => (
              <TouchableOpacity
                key={index}
                style={styles.thumbnail}
                onPress={() => handleImagePress(index)}
              >
                {image ? (
                <Image source={{ uri: image }} style={styles.thumbnailImage} />
                ) : (
                  <View style={[styles.thumbnailImage, styles.placeholderImage]}>
                    <Ionicons name="image-outline" size={16} color={COLORS.textLight} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>{displayProduct.price}</Text>
            <Text style={styles.originalPrice}>{displayProduct.originalPrice}</Text>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color={COLORS.secondary} />
              <Text style={styles.rating}>{displayProduct.rating}</Text>
              <Text style={styles.reviews}>({displayProduct.reviews} reviews)</Text>
            </View>
          </View>

          <Text style={styles.productName}>{displayProduct.name}</Text>
          <Text style={styles.description}>{displayProduct.description}</Text>

          {/* Size Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Size</Text>
            <View style={styles.optionsContainer}>
              {displayProduct.sizes.map((size: string) => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.optionButton,
                    selectedSize === size && styles.optionButtonActive,
                  ]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text style={[
                    styles.optionText,
                    selectedSize === size && styles.optionTextActive,
                  ]}>
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Color Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Color</Text>
            <View style={styles.optionsContainer}>
              {displayProduct.colors.map((color: string) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.optionButton,
                    selectedColor === color && styles.optionButtonActive,
                  ]}
                  onPress={() => setSelectedColor(color)}
                >
                  <Text style={[
                    styles.optionText,
                    selectedColor === color && styles.optionTextActive,
                  ]}>
                    {color}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Quantity */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quantity</Text>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Ionicons name="remove" size={20} color={COLORS.text} />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Ionicons name="add" size={20} color={COLORS.text} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Product Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Product Details</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Material:</Text>
              <Text style={styles.detailValue}>{displayProduct.material}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Care Instructions:</Text>
              <Text style={styles.detailValue}>{displayProduct.careInstructions}</Text>
            </View>
          </View>

          {/* Styling Tips */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Styling Tips</Text>
            <Text style={styles.stylingTips}>{displayProduct.stylingTips}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity 
          style={styles.wishlistButton}
          onPress={handleAddToWishlist}
        >
          <Ionicons 
            name={isWishlisted ? 'heart' : 'heart-outline'} 
            size={24} 
            color={isWishlisted ? COLORS.primary : COLORS.text} 
          />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.addToCartButton}
          onPress={handleAddToCart}
        >
          <LinearGradient
            colors={COLORS.primaryGradient as [string, string]}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>Add to Cart</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Replace the Modal for image zoom with a simple Modal that just shows the image */}
      <Modal
        visible={imageModalVisible}
        transparent={true}
        onRequestClose={() => setImageModalVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', justifyContent: 'center', alignItems: 'center' }}>
          <TouchableOpacity
            style={{ position: 'absolute', top: 40, right: 20, zIndex: 2 }}
            onPress={() => setImageModalVisible(false)}
          >
            <Ionicons name="close" size={32} color={COLORS.background} />
          </TouchableOpacity>
          {displayProduct.images[currentImageIndex] ? (
            <Image
              source={{ uri: displayProduct.images[currentImageIndex] }}
              style={{ width: width * 0.9, height: height * 0.6, resizeMode: 'contain' }}
            />
          ) : (
            <View style={{ width: width * 0.9, height: height * 0.6, justifyContent: 'center', alignItems: 'center' }}>
              <Ionicons name="image-outline" size={64} color={COLORS.textLight} />
            </View>
          )}
        </View>
      </Modal>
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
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
  imageContainer: {
    marginBottom: SPACING.xl,
  },
  mainImage: {
    width: width,
    height: width,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  zoomOverlay: {
    position: 'absolute',
    top: SPACING.lg,
    right: SPACING.lg,
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnailContainer: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS.base,
    marginRight: SPACING.sm,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productInfo: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  price: {
    fontSize: FONTS.sizes['2xl'],
    fontFamily: FONTS.families.serif,
    fontWeight: FONTS.weights.bold,
    color: COLORS.primary,
    marginRight: SPACING.sm,
  },
  originalPrice: {
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.normal,
    color: COLORS.textLight,
    textDecorationLine: 'line-through',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  rating: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
    color: COLORS.text,
    marginLeft: SPACING.xs,
  },
  reviews: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.normal,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  productName: {
    fontSize: FONTS.sizes.xl,
    fontFamily: FONTS.families.serif,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  description: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.normal,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: SPACING.xl,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.serif,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  optionButton: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  optionButtonActive: {
    backgroundColor: COLORS.primary,
  },
  optionText: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
    color: COLORS.text,
  },
  optionTextActive: {
    color: COLORS.background,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    alignSelf: 'flex-start',
  },
  quantityButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
    color: COLORS.text,
    paddingHorizontal: SPACING.lg,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: SPACING.sm,
  },
  detailLabel: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
    color: COLORS.text,
    width: 120,
  },
  detailValue: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.normal,
    color: COLORS.textSecondary,
    flex: 1,
  },
  stylingTips: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.normal,
    color: COLORS.textSecondary,
    lineHeight: 24,
    fontStyle: 'italic',
  },
  bottomActions: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.surface,
  },
  wishlistButton: {
    width: 56,
    height: 56,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  addToCartButton: {
    flex: 1,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.background,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
  },
  modalCloseButton: {
    position: 'absolute',
    top: SPACING.xl,
    right: SPACING.lg,
    zIndex: 1,
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
