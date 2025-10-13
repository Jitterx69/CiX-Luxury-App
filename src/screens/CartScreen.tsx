import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Swipeable } from 'react-native-gesture-handler';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { useAppContext, CartItem } from '../context/CartContext';

export default function CartScreen({ navigation }: any) {
  const { cart, clearCart, removeFromCart, updateCartItemQuantity } = useAppContext();

  const getTotalPrice = () => {
    return cart.reduce((total: number, item: CartItem) => {
      const price = typeof item.price === 'string' ? Number(item.price.replace(/[^\d.]/g, '')) : item.price;
      return total + (price * item.quantity);
    }, 0);
  };

  const getItemTotalPrice = (item: CartItem) => {
    const price = typeof item.price === 'string' ? Number(item.price.replace(/[^\d.]/g, '')) : item.price;
    return (price * item.quantity).toFixed(2);
  };

  const handleDeleteCart = () => {
    Alert.alert(
      'Delete Cart',
      'Are you sure you want to delete your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: clearCart },
      ]
    );
  };

  const renderSwipeDelete = (item: any) => (
    <View style={styles.swipeDeleteBackground}>
      <Ionicons name="trash-outline" size={32} color="#fff" />
      </View>
    );

  if (cart.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={64} color={COLORS.textLight} />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add some products to get started</Text>
          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => navigation.navigate('Shop')}
          >
            <Text style={styles.shopButtonText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
      <View style={styles.header}>
        <Text style={styles.title}>Shopping Cart</Text>
          <Text style={styles.itemCount}>{cart.length} items</Text>
        </View>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteCart}>
          <Ionicons name="trash-outline" size={28} color={COLORS.error} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.cartList}>
        {cart.map((item: CartItem) => {
          const swipeableRef = useRef<Swipeable>(null);
          const handleSwipeDelete = (item: CartItem) => {
            Alert.alert(
              'Remove Item',
              'Are you sure you want to remove this item from the cart?',
              [
                { text: 'Cancel', style: 'cancel', onPress: () => swipeableRef.current?.close() },
                { text: 'Remove', style: 'destructive', onPress: () => removeFromCart(item.id, item.size, item.color) },
              ]
            );
          };
          return (
            <Swipeable
              key={item.id + item.size + item.color}
              ref={swipeableRef}
              renderRightActions={() => renderSwipeDelete(item)}
              renderLeftActions={() => renderSwipeDelete(item)}
              onSwipeableOpen={() => handleSwipeDelete(item)}
              overshootRight={false}
              overshootLeft={false}
            >
              <View style={styles.cartItem}>
            <View style={styles.itemImage}>
                  {item.image ? (
                    <Image source={{ uri: item.image }} style={{ width: 80, height: 80, borderRadius: 12 }} />
                  ) : (
                    <Ionicons name="shirt-outline" size={48} color={COLORS.textLight} />
                  )}
                </View>
                <View style={styles.itemDetailsRow}>
                  <View style={styles.itemDetailsLeft}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemMeta}>Size: {item.size} | Color: {item.color}</Text>
                  </View>
                  <View style={styles.itemDetailsRight}>
                    <Text style={styles.itemPrice}>${getItemTotalPrice(item)}</Text>
                    <View style={styles.quantityContainer}>
                      <TouchableOpacity 
                        style={styles.quantityButton} 
                        onPress={() => updateCartItemQuantity(item.id, item.size, item.color, Math.max(1, item.quantity - 1))}
                      >
                        <Ionicons name="remove" size={16} color={COLORS.text} />
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{item.quantity}</Text>
                      <TouchableOpacity 
                        style={styles.quantityButton} 
                        onPress={() => updateCartItemQuantity(item.id, item.size, item.color, item.quantity + 1)}
                      >
                        <Ionicons name="add" size={16} color={COLORS.text} />
                      </TouchableOpacity>
                    </View>
                  </View>
            </View>
              </View>
            </Swipeable>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>${getTotalPrice().toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutButton} onPress={() => navigation.navigate('Address')}>
          <Text style={styles.checkoutButtonText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surface,
  },
  title: {
    fontSize: FONTS.sizes['2xl'],
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.text,
  },
  itemCount: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  cartList: {
    flex: 1,
  },
  cartItem: {
    flexDirection: 'row',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surface,
    alignItems: 'center',
  },
  itemImage: {
    width: 90,
    height: 90,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.sans,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  itemPrice: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    paddingHorizontal: SPACING.xs,
    paddingVertical: SPACING.xs,
    marginTop: SPACING.sm,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: '600',
    marginHorizontal: SPACING.sm,
    minWidth: 25,
    textAlign: 'center',
    color: COLORS.text,
  },
  removeButton: {
    padding: SPACING.sm,
  },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.surface,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  totalLabel: {
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.sans,
    color: COLORS.text,
  },
  totalPrice: {
    fontSize: FONTS.sizes.xl,
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.primary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  emptyTitle: {
    fontSize: FONTS.sizes.xl,
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  emptySubtitle: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  shopButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
  },
  shopButtonText: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: '600',
    color: COLORS.background,
  },
  loadingText: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING['4xl'],
  },
  itemMeta: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surface,
  },
  deleteButton: {
    padding: SPACING.sm,
  },
  itemDetailsRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemDetailsLeft: {
    flex: 1,
    justifyContent: 'center',
  },
  itemDetailsRight: {
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    minWidth: 70,
  },
  quantityBelowPrice: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    color: COLORS.textSecondary,
    marginTop: 2,
    textAlign: 'right',
  },
  swipeDeleteBackground: {
    flex: 1,
    backgroundColor: 'rgba(220,38,38,0.7)', // semi-transparent red
    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
  },
  checkoutButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    marginTop: SPACING.base,
  },
  checkoutButtonText: {
    color: COLORS.background,
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.sans,
    fontWeight: 'bold',
  },
}); 