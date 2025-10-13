import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Swipeable } from 'react-native-gesture-handler';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { useAppContext } from '../context/CartContext';

const { width } = Dimensions.get('window');

export default function WishlistScreen({ navigation }: any) {
  const { wishlist, removeFromWishlist, clearWishlist, addToCart } = useAppContext();
  const [filterVisible, setFilterVisible] = useState(false);
  const swipeableRefs = useRef<{ [key: string]: Swipeable | null }>({});

  const handleFilter = () => {
    navigation.navigate('WishlistFilter', {
      onApply: (filters: any) => {
        // TODO: Apply filters to wishlist (implement logic in a future step)
        // Example: setWishlistFilters(filters);
      },
    });
  };

  const handleClearWishlist = () => {
    Alert.alert(
      'Delete Wishlist',
      'Are you sure you want to delete your entire wishlist?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: clearWishlist },
      ]
    );
  };

  const renderSwipeDelete = () => (
    <View style={styles.swipeDeleteBackground}>
      <Ionicons name="trash-outline" size={32} color="#fff" />
    </View>
  );

  const handleSwipeDelete = (itemId: string) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your wishlist?',
      [
        { text: 'Cancel', style: 'cancel', onPress: () => swipeableRefs.current[itemId]?.close() },
        { text: 'Remove', style: 'destructive', onPress: () => removeFromWishlist(itemId) },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wishlist</Text>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TouchableOpacity style={styles.iconButton} onPress={handleFilter}>
            <Ionicons name="filter" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={handleClearWishlist}>
            <Ionicons name="trash" size={24} color={COLORS.error} />
        </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {wishlist.length > 0 ? (
          <View style={styles.wishlistContainer}>
            {wishlist.map((item) => (
              <Swipeable
                key={item.id}
                ref={ref => { swipeableRefs.current[item.id] = ref; }}
                renderRightActions={renderSwipeDelete}
                renderLeftActions={renderSwipeDelete}
                onSwipeableOpen={() => handleSwipeDelete(item.id)}
                overshootRight={false}
                overshootLeft={false}
              >
                <View style={styles.wishlistItem}>
                <View style={styles.itemImagePlaceholder}>
                    {item.image ? (
                      <Image source={{ uri: item.image }} style={{ width: 48, height: 48, borderRadius: 8 }} />
                    ) : (
                  <Ionicons name="shirt-outline" size={32} color={COLORS.textLight} />
                    )}
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>{item.price}</Text>
                </View>
                <View style={styles.itemActions}>
                  <TouchableOpacity 
                    style={styles.addToCartButton} 
                    onPress={() => {
                      addToCart({
                        id: item.id,
                        name: item.name,
                        brand: item.brand,
                        price: item.price,
                        image: item.image,
                        size: 'M', // Default size
                        color: 'Black', // Default color
                        quantity: 1,
                      });
                      Alert.alert('Success', 'Added to cart!');
                    }}
                  >
                    <Text style={styles.addToCartText}>Add to Cart</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton} onPress={() => removeFromWishlist(item.id)}>
                    <Ionicons name="heart" size={20} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>
                </View>
              </Swipeable>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="heart-outline" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyStateTitle}>Your wishlist is empty</Text>
            <Text style={styles.emptyStateSubtitle}>
              Start adding items you love to your wishlist
            </Text>
            <TouchableOpacity 
              style={styles.shopButton}
              onPress={() => navigation.navigate('Shop')}
            >
              <Text style={styles.shopButtonText}>Start Shopping</Text>
            </TouchableOpacity>
          </View>
        )}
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
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wishlistContainer: {
    paddingHorizontal: SPACING.lg,
  },
  wishlistItem: {
    flexDirection: 'row',
    alignItems: 'center', // Ensure vertical centering
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
    height: 96, // Slightly increased for better padding
  },
  itemImagePlaceholder: {
    width: 64, // Reduced size for better alignment
    height: 64,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  itemInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  itemPrice: {
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.serif,
    fontWeight: FONTS.weights.bold,
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  outOfStockText: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
    color: COLORS.error,
  },
  itemActions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: '100%',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  addToCartButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    marginBottom: SPACING.sm,
  },
  addToCartText: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
    color: COLORS.background,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    marginTop: SPACING['4xl'],
  },
  emptyStateTitle: {
    fontSize: FONTS.sizes.xl,
    fontFamily: FONTS.families.serif,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  emptyStateSubtitle: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.normal,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  shopButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.xl,
  },
  shopButtonText: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.background,
  },
  swipeDeleteBackground: {
    height: 80, // match wishlistItem height
    width: '100%', // fill horizontally
    backgroundColor: 'rgba(220,38,38,0.7)', // semi-transparent red
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.lg, // match wishlistItem borderRadius
  },
});
