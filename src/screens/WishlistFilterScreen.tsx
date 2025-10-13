import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';

const brands = ['All', 'Dior', 'Valentino', 'Gucci', 'Ralph Lauren', 'Other'];
const categories = ['All', 'Clothing', 'Watches', 'Accessories'];

export default function WishlistFilterScreen({ navigation, route }: any) {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000);

  const handleApply = () => {
    navigation.goBack();
    if (route?.params?.onApply) {
      route.params.onApply({
        brand: selectedBrand,
        category: selectedCategory,
        minPrice,
        maxPrice,
      });
    }
  };

  const handleReset = () => {
    setSelectedBrand('All');
    setSelectedCategory('All');
    setMinPrice(0);
    setMaxPrice(5000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.title}>Wishlist Filter</Text>
      {/* Brand Filter */}
      <Text style={styles.sectionTitle}>Brand</Text>
      <View style={styles.chipGroup}>
        {brands.map((brand) => (
          <TouchableOpacity
            key={brand}
            style={[styles.chip, selectedBrand === brand && styles.chipSelected]}
            onPress={() => setSelectedBrand(brand)}
          >
            <Text style={[styles.chipText, selectedBrand === brand && styles.chipTextSelected]}>{brand}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {/* Category Filter */}
      <Text style={styles.sectionTitle}>Category</Text>
      <View style={styles.chipGroup}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, selectedCategory === cat && styles.chipSelected]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[styles.chipText, selectedCategory === cat && styles.chipTextSelected]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {/* Price Range Filter */}
      <Text style={styles.sectionTitle}>Price Range</Text>
      <View style={styles.priceRow}>
        <Text style={styles.priceLabel}>${minPrice}</Text>
        <Text style={styles.priceLabel}>${maxPrice}</Text>
      </View>
      <View style={styles.sliderRow}>
        <Text style={styles.sliderLabel}>Min</Text>
        <Slider
          style={{ flex: 1 }}
          minimumValue={0}
          maximumValue={maxPrice}
          value={minPrice}
          onValueChange={setMinPrice}
          minimumTrackTintColor={COLORS.primary}
          maximumTrackTintColor={COLORS.textLight}
        />
      </View>
      <View style={styles.sliderRow}>
        <Text style={styles.sliderLabel}>Max</Text>
        <Slider
          style={{ flex: 1 }}
          minimumValue={minPrice}
          maximumValue={5000}
          value={maxPrice}
          onValueChange={setMaxPrice}
          minimumTrackTintColor={COLORS.primary}
          maximumTrackTintColor={COLORS.textLight}
        />
      </View>
      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Ionicons name="refresh" size={20} color={COLORS.primary} />
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  title: {
    fontSize: FONTS.sizes.xl,
    color: COLORS.text,
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    marginBottom: SPACING.lg,
    marginTop: 40,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.base,
    color: COLORS.primary,
    fontFamily: FONTS.families.sans,
    fontWeight: '700',
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
  },
  chipGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.base,
  },
  chip: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
  },
  chipText: {
    color: COLORS.text,
    fontFamily: FONTS.families.sans,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: COLORS.background,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.base,
  },
  priceLabel: {
    fontSize: FONTS.sizes.base,
    color: COLORS.text,
    fontFamily: FONTS.families.sans,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  sliderLabel: {
    width: 40,
    color: COLORS.textSecondary,
    fontFamily: FONTS.families.sans,
    fontSize: FONTS.sizes.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.lg,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  resetButtonText: {
    color: COLORS.primary,
    fontFamily: FONTS.families.sans,
    fontWeight: '700',
    marginLeft: 8,
  },
  applyButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: 32,
    paddingVertical: 12,
  },
  applyButtonText: {
    color: COLORS.background,
    fontFamily: FONTS.families.sans,
    fontWeight: '700',
  },
}); 